/* =========================================================
   GIOCO — La linea del tempo
   Modalità: "un telefono solo" e "ognuno dal suo telefono"
   (con votazione degli altri giocatori, punteggi, timer,
   classifica sempre visibile, suoni e vibrazione).
   ========================================================= */
(function () {
  "use strict";

  var PUNTI = 100;     // per una risposta giusta/sbagliata
  var VOTO = 50;       // quanto perde chi prova a rubare e sbaglia (✋ Rubala)
  var TEMPO = 30;      // secondi per turno
  var MAX_GIOCATORI = 10;
  var RIPRESA = 5000;          // online: l'host ha ricaricato, "Partita ripresa!" e poi si riparte
  var ATTESA_MAX = 90000;      // online: chi deve ancora giocare è senza rete; dopo 90 secondi la partita finisce lì
  // "⚡ Tutti insieme" (online): tutti piazzano la stessa carta nello stesso momento
  var TEMPO_T = 25;            // secondi per piazzarla
  var VELOCE = 50;             // in più al più veloce di chi l'ha messa giusta
  var GRAZIA = 1200;           // online: quanto si aspettano ancora le mosse toccate in tempo ma in viaggio (27 dic 2026: valevano «tempo scaduto»)
  var INTRO_T = 2200;          // "Carta 3 di 10": il tempo parte dopo
  // (quanto resta il risultato: durataEsito e durataEsitoT, 14 dic 2026: 8 secondi da quando si è visto l'esito)
  // «🧍 Ognuno la sua linea» (26 ott 2026, come Hitster ma tutti insieme): ognuno ha la SUA linea, esce una carta per tutti e
  // ognuno la mette nella sua. Vince chi arriva per primo a VINCI carte messe bene (le carte di partenza non contano)
  var VINCI = 10, VINCI_MIN = 5, VINCI_MAX = 15;
  function vinciDi(imp) { var v = Math.round(+((imp && imp.vinci) || VINCI)); return isFinite(v) ? Math.max(VINCI_MIN, Math.min(VINCI_MAX, v)) : VINCI; }
  var MEDAGLIE = ["🥇", "🥈", "🥉"];
  // «📅 Dimmi l'anno»: dopo il posto, chi vuole dice anche l'anno
  var BONUS_ESATTO = 100, BONUS_VICINO = 30, VICINO = 2;   // anno esatto +100, sbagliato di 1-2 anni +30
  var PELO = 3;                // "Per un pelo!": sbagliato di 3 anni o meno
  // «✋ Rubala» (come in Hitster, dal 26 ott 2026 al posto dei voti 👍/👎): chi pensa che chi gioca sbagli tocca il posto giusto,
  // in segreto e anche in tanti sullo stesso posto. Se sbagliava davvero e il posto è giusto +PUNTI, se no −VOTO; «👍 Passo» = 0
  var TEMPO_RUBA = 20;         // secondi per decidere (online)
  // «📸 I nostri ricordi»: i fatti del gruppo con l'anno (al massimo 12 a testa, sul profilo di chi li scrive)
  var MAX_RICORDI = 12, LUNGO_RICORDO = 60, ANNO_RICORDI = 1900;

  // 🖥️ LA LINEA IN ORIZZONTALE SUL COMPUTER (7 dic 2026, il proprietario: «sul computer la linea al posto di scorrere in verticale
  // scorre in orizzontale»): l'interruttore. true = accesa per tutti sul computer (sul telefono non cambia niente comunque);
  // false = com'era. Per le foto e le prove: window.__pcLargo = true prima che arrivi il gioco
  var PC_LARGO = true;
  var SFONDO_PC = "carte/linea/sfondo-computer.webp";   // 🖼️ lo sfondo della linea larga (vedi sfondoPc)
  function pcLargo() { return PC_LARGO || window.__pcLargo === true; }

  // --- Aspetto (moderno: schermo intero, linea verticale con gli anni, carte colorate per categoria) ---
  var stile = document.createElement("style");
  stile.textContent = [
    ".schermata.tl-piena{padding:0!important;min-height:0;height:var(--alt,100dvh);overflow:hidden;",
      "background:radial-gradient(130% 55% at 50% 0%,#1d2347 0%,#12162b 50%,#0d1020 100%)}",
    ".schermata.tl-piena.tl-ferma{animation:none}",
    ".schermata.tl-piena>.testa{display:none}",
    ".schermata.tl-piena>.contenuto{flex:1;min-height:0;display:flex;flex-direction:column;padding:calc(8px + env(safe-area-inset-top)) 12px 0;margin:0}",
    ".schermata.tl-piena>.piede{flex:0 0 auto;margin:0;padding:10px 14px calc(12px + env(safe-area-inset-bottom));background:linear-gradient(rgba(13,16,32,0),rgba(13,16,32,.92) 35%)}",
    ".schermata.tl-piena>.piede:empty{padding:0 0 env(safe-area-inset-bottom)}",
    // barra in alto: indietro + giocatori con avatar e punti
    ".tl-barra{display:flex;align-items:center;gap:8px;flex:0 0 auto}",
    ".tl-esci{flex:0 0 auto;width:36px;height:36px;border-radius:50%;border:0;background:rgba(255,255,255,.1);color:#fff;font:inherit;font-size:1.25rem;font-weight:900;cursor:pointer}",
    ".tl-hud{flex:1;min-width:0;display:flex;gap:6px;overflow-x:auto;padding:4px 2px;scrollbar-width:none}",
    ".tl-hud::-webkit-scrollbar{display:none}",
    ".tl-pl{flex:0 0 auto;display:flex;align-items:center;gap:6px;padding:3px 10px 3px 3px;border-radius:99px;background:rgba(255,255,255,.08);border:2px solid transparent;transition:all .25s}",
    ".tl-pl .av{width:32px;height:32px;border-radius:50%;overflow:hidden;background:rgba(255,255,255,.12);flex:0 0 auto}",
    ".tl-pl .av svg{width:100%;height:100%;display:block}",
    ".tl-pl .n{font-size:.7rem;font-weight:800;color:var(--testo-tenue);max-width:8ch;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.1}",
    ".tl-pl .p{font-size:.95rem;font-weight:900;line-height:1.1}",
    ".tl-pl.me{border-color:rgba(255,255,255,.35)}",
    ".tl-pl.turno{background:linear-gradient(135deg,rgba(224,34,90,.35),rgba(224,34,90,.1));border-color:var(--accento);box-shadow:0 0 14px rgba(224,34,90,.35)}",
    ".tl-pl.turno .n{color:var(--accento)}",
    ".tl-pl.via{opacity:.45;filter:grayscale(1)}",   // scollegato: grigio finché non torna
    // timer calmo (il risultato: si riparte da soli, niente rosso)
    ".tl-timer.calmo{margin:0}",
    ".tl-timer.calmo .tl-timer-fill,.tl-timer.calmo.poco .tl-timer-fill{background:rgba(255,255,255,.55);box-shadow:none}",
    // voto tutti insieme (sullo stesso telefono): ognuno tocca il suo avatar
    ".tl-gvoto{flex:0 0 auto;margin-bottom:10px;padding:8px 10px 10px;border-radius:18px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12)}",
    ".tl-gvoto .tt{font-size:.8rem;font-weight:800;color:var(--testo-tenue);text-align:center;margin-bottom:7px}",
    ".tl-gvoto .gr{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}",
    ".tl-gv{flex:0 0 auto;display:flex;align-items:center;gap:6px;padding:3px 10px 3px 3px;border-radius:99px;border:2px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:#fff;font:inherit;font-weight:800;font-size:.85rem;cursor:pointer;max-width:48%}",
    ".tl-gv .av{width:30px;height:30px;border-radius:50%;overflow:hidden;background:rgba(255,255,255,.12);flex:0 0 auto}",
    ".tl-gv .av svg{width:100%;height:100%;display:block}",
    ".tl-gv .nm{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".tl-gv .v{font-size:1.05rem;flex:0 0 auto}",
    ".tl-gvoto:not(.molti) .gr>.tl-gv{max-width:100%}",   // (23 dic 2026: in pochi c'è posto, il nome si legge intero)
    ".tl-gv.si{border-color:var(--verde);background:rgba(55,212,126,.2)}",
    ".tl-gv.no{border-color:var(--rosso);background:rgba(255,93,108,.2)}",
    // ✋ Rubala sullo stesso telefono: l'avatar toccato aspetta il posto (giallo), chi ruba è rosso
    ".tl-gv.attivo{border-color:var(--accento);background:rgba(224,34,90,.24);box-shadow:0 0 12px rgba(224,34,90,.45)}",
    ".tl-gv.ruba{border-color:var(--rosso);background:rgba(255,93,108,.2)}",
    ".tl-gvoto .tt.ora{color:var(--accento)}",
    ".tl-slot.ha .lab{border-style:solid;border-color:var(--rosso);background:rgba(255,93,108,.18);color:#fff}",
    // la carta messa da chi gioca (tra le altre) e quella di chi ruba: chi l'ha messa lì
    ".tl-ev .chi{font-size:.72rem;font-weight:800;color:var(--accento);margin-top:3px}",
    ".tl-slot .fant.ruba .chi{color:#ffb3bb}",
    ".tl-slot.sel .fant.ruba .card{border-color:var(--rosso);background:rgba(255,93,108,.16)}",
    ".tl-slot .fant.ruba .anno{background:var(--rosso);color:#fff}",
    ".tl-gv:active{transform:scale(.96)}",
    // tanti giocatori: avatar più piccoli, tre per riga (la linea del tempo resta visibile)
    ".tl-gvoto.molti .tl-gv{max-width:32%;font-size:.75rem;padding:2px 7px 2px 2px;gap:4px}",
    ".tl-gvoto.molti .tl-gv .av{width:24px;height:24px}",
    ".tl-gvoto.molti .tl-gv.lungo{position:relative;padding-right:5px;gap:3px}.tl-gvoto.molti .tl-gv.lungo .nm{font-size:.63rem;line-height:1.08;white-space:normal;overflow-wrap:anywhere;text-align:left;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}",
    ".tl-gvoto.molti .tl-gv.lungo .v{position:absolute;right:-3px;top:-7px;font-size:.72rem}",   // (il segno nell'angolo: tutto il posto al nome)
    ".tl-gvoto.molti .tl-gv .v{font-size:.9rem}",
    ".tl-stato{flex:0 0 auto;text-align:center;font-weight:900;font-size:1.05rem;margin:6px 0 4px;letter-spacing:.01em}",
    ".tl-stato small{display:block;font-size:.78rem;font-weight:700;color:var(--testo-tenue);margin-top:1px}",
    ".tl-stato{display:flex;align-items:center;justify-content:center;gap:10px}",
    // (28 nov 2026, il proprietario: «Tocca a te» e «Dove va questa carta?» in alto ripetevano quello che si vede già:
    //  la scritta resta solo per chi usa la lettura dello schermo, nascosta, e lo spazio va alla linea)
    ".tl-stato.muto{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}",
    ".tl-chi{width:44px;height:44px;border-radius:50%;overflow:hidden;background:rgba(255,255,255,.1);box-shadow:0 0 0 2px var(--accento);flex:0 0 auto}",
    ".tl-chi svg,.tl-reaz svg{width:100%;height:100%;display:block}",
    ".tl-reaz-riga{display:flex;align-items:center;gap:12px}",
    ".tl-reaz{width:64px;height:64px;border-radius:50%;overflow:hidden;background:rgba(255,255,255,.1);flex:0 0 auto;animation:tlPop .45s ease 1.15s both}",
    // tempo
    ".tl-timer{flex:0 0 auto;height:6px;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden;margin:2px 0 10px;}",
    ".tl-timer-fill{height:100%;width:100%;border-radius:99px;transform-origin:0 50%;will-change:transform;background:linear-gradient(90deg,var(--verde),var(--accento));box-shadow:0 0 10px rgba(224,34,90,.6)}",
    ".tl-timer.poco .tl-timer-fill{background:linear-gradient(90deg,#ff8a3a,var(--rosso));box-shadow:0 0 10px rgba(255,93,108,.7)}",
    // la carta da piazzare (colore della categoria)
    ".tl-mano{flex:0 0 auto;position:relative;overflow:hidden;border-radius:20px;padding:12px 16px 14px;margin-bottom:10px;color:#fff;",
      "background:linear-gradient(145deg,var(--c1),var(--c2));box-shadow:0 10px 28px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,255,255,.35);animation:tlGalleggia 3.2s ease-in-out infinite}",
    ".tl-mano:after{content:'';position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.22) 45%,transparent 60%);transform:translateX(-100%);animation:tlLuce 3.8s ease-in-out infinite}",
    "@keyframes tlGalleggia{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}",
    "@keyframes tlLuce{0%,55%{transform:translateX(-100%)}85%,100%{transform:translateX(100%)}}",
    ".tl-mano .fil{position:absolute;right:-8px;bottom:-18px;font-size:5.5rem;opacity:.16;transform:rotate(-12deg);pointer-events:none}",
    ".tl-mano .testa{display:flex;justify-content:space-between;align-items:center;gap:8px;position:relative}",
    ".tl-mano .cat{font-size:.7rem;font-weight:900;text-transform:uppercase;letter-spacing:.1em;opacity:.9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".tl-mano .anno{flex:0 0 auto;background:rgba(0,0,0,.28);border-radius:99px;padding:2px 10px;font-weight:900;font-size:.85rem;letter-spacing:.12em}",
    // le foto vere: sulla carta in mano un quadrato a sinistra, sulle carte della linea una miniatura a destra
    ".tl-mano.con-foto{padding-left:98px;min-height:100px}",
    ".tl-mano.con-foto.con-cambia .cat .cn{display:none}",   // (foto e «🔄 Cambia» insieme: della categoria resta l'icona)
    ".tl-mano .ft{position:absolute;left:12px;top:12px;width:74px;height:74px;object-fit:cover;border-radius:12px;background:rgba(0,0,0,.22);box-shadow:0 2px 8px rgba(0,0,0,.35);z-index:1}",
    ".tl-ev .card .ft{float:right;width:46px;height:46px;margin:0 0 3px 8px;object-fit:cover;border-radius:9px;background:rgba(0,0,0,.22)}",
    // «🔄 Cambia carta» (una volta a partita): il tasto sulla carta, accanto ai ????; la luce che passa non lo copre
    ".tl-mano:after{pointer-events:none}",
    ".tl-mano .cambia{flex:0 0 auto;margin-left:auto;position:relative;z-index:1;border:0;border-radius:99px;padding:4px 11px;background:rgba(255,255,255,.24);color:#fff;font:inherit;font-weight:900;font-size:.78rem;cursor:pointer;box-shadow:inset 0 0 0 1px rgba(255,255,255,.35)}",
    ".tl-mano .cambia:active{transform:scale(.94)}.tl-mano .cambia:disabled{opacity:.5}",
    ".tl-mano .tit{position:relative;font-size:1.18rem;font-weight:900;line-height:1.2;margin-top:6px;text-shadow:0 1px 2px rgba(0,0,0,.25)}",
    ".tl-mano .desc{position:relative;font-size:.84rem;line-height:1.35;margin-top:6px;opacity:.92}",
    // (la spiegazione sulla carta in mano: sotto la foto, larga quanto la carta)
    ".tl-mano.con-foto .alto{min-height:74px}",
    ".tl-mano.con-foto .desc{margin-left:-86px}",
    ".tl-mano.con-desc .desc{font-size:.88rem;font-weight:600;line-height:1.32;opacity:1;color:var(--o-testo,#fff)}",
    // la linea del tempo verticale
    ".tl-scroll{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;margin:0 -12px;padding:4px 12px 16px;",
      "-webkit-mask:linear-gradient(transparent,#000 14px);mask:linear-gradient(transparent,#000 14px)}",
    ".tl-asse{position:relative;display:flex;flex-direction:column;gap:8px;padding:6px 0 10px}",
    // (21 nov 2026: con poche carte la linea sta al centro dello spazio libero; con tante riempie e scorre come prima)
    ".tl-scroll{display:flex;flex-direction:column}.tl-scroll>.tl-asse{margin-top:auto;margin-bottom:auto;flex:0 0 auto}",
    ".tl-asse:before{content:'';position:absolute;left:80px;top:0;bottom:0;width:3px;border-radius:3px;background:linear-gradient(rgba(255,255,255,.05),rgba(140,170,255,.55) 8%,rgba(140,170,255,.55) 92%,rgba(255,255,255,.05))}",
    ".tl-ev,.tl-slot{position:relative;display:grid;grid-template-columns:68px 26px 1fr;align-items:center}",
    ".tl-ev .anno{justify-self:end;font-weight:900;font-size:.95rem;color:#fff;background:linear-gradient(135deg,var(--c1),var(--c2));",
      "border-radius:10px;padding:4px 8px;box-shadow:0 3px 10px rgba(0,0,0,.35);white-space:nowrap;max-width:68px;overflow:hidden;text-overflow:ellipsis}",
    ".tl-ev .anno.ac{text-align:center;line-height:1.05;padding:3px 7px}.tl-ev .anno.ac small{display:block;font-size:.66rem;font-weight:800;letter-spacing:0}",
    ".tl-ev .punto{justify-self:center;width:13px;height:13px;border-radius:50%;background:var(--c1);box-shadow:0 0 0 3px #12162b,0 0 10px var(--c1)}",
    ".tl-ev .card{min-width:0;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.1);border-left:4px solid var(--c1);border-radius:14px;padding:9px 11px;",
      "box-shadow:0 4px 14px rgba(0,0,0,.25);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}",
    ".tl-ev .tit{font-size:.95rem;font-weight:800;line-height:1.25}",
    ".tl-ev .tit .ic{margin-right:5px}",
    ".tl-ev .desc{font-size:.78rem;color:var(--testo-tenue);line-height:1.3;margin-top:3px}",
    ".tl-ev.tent .anno{background:var(--o-oro-testo);color:#0d1124;animation:tlPulsa 1s ease-in-out infinite}",
    ".tl-ev.tent .card{border:2px dashed var(--accento);border-left-width:4px;background:rgba(224,34,90,.14)}",
    ".tl-ev.nuovo .card{animation:tlEntra .7s cubic-bezier(.2,1.4,.4,1) both;box-shadow:0 0 0 2px var(--verde),0 0 22px rgba(55,212,126,.5)}",
    "@keyframes tlPulsa{0%,100%{transform:scale(1)}50%{transform:scale(1.1)}}",
    "@keyframes tlEntra{from{opacity:0;transform:translateX(40px) scale(.9)}to{opacity:1;transform:none}}",
    // punti dove si può mettere la carta
    ".tl-slot{width:100%;border:0;background:none;padding:0;font:inherit;color:inherit;cursor:pointer;text-align:left;min-height:38px}",
    ".tl-slot .piu{grid-column:2;justify-self:center;width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;",
      "background:#12162b;border:2px dashed rgba(255,109,151,.75);color:var(--o-oro-testo);font-weight:900;font-size:.95rem;line-height:1;transition:all .2s}",
    ".tl-slot .lab{grid-column:3;justify-self:start;border:2px dashed rgba(255,109,151,.5);color:var(--o-testo);border-radius:99px;padding:5px 12px;",
      "font-size:.8rem;font-weight:800;transition:all .15s}",
    ".tl-slot:active .lab{transform:scale(.97)}",
    ".tl-slot .fant{display:none}",
    ".tl-slot.sel .lab,.tl-slot.sel .piu{display:none}",
    ".tl-slot.sel .fant{display:grid;grid-column:1/-1;width:100%}",
    // esito: la carta si gira e svela l'anno
    ".tl-esito{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;align-items:center;gap:8px;padding:6px 0 10px;text-align:center}",
    // (21 nov 2026: il risultato al centro dello spazio coi margini automatici, che se è più alto dello schermo lo lasciano partire dall'alto: con «center» la parte di sopra restava fuori, senza poterci scorrere)
    ".tl-esito:before{content:'';margin-top:auto;margin-bottom:-8px}.tl-esito:after{content:'';margin-bottom:auto;margin-top:-8px}.st-sch-in .tl-esito.tl-esito{justify-content:flex-start}",
    ".tl-flip{width:min(300px,86%);height:210px;perspective:900px;margin:4px auto 2px}",
    ".tl-flip-in{position:relative;width:100%;height:100%;transform-style:preserve-3d;animation:tlGira 1.1s cubic-bezier(.3,1.3,.5,1) .25s both}",
    "@keyframes tlGira{from{transform:rotateY(0)}to{transform:rotateY(180deg)}}",
    ".tl-flip-f{position:absolute;inset:0;border-radius:22px;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:14px;color:#fff;",
      "background:linear-gradient(145deg,var(--c1),var(--c2));box-shadow:0 14px 34px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.35);overflow:hidden}",
    ".tl-flip-f .q{font-size:5rem;font-weight:900;opacity:.9}",
    ".tl-flip-f.retro{transform:rotateY(180deg)}",
    ".tl-flip.fatto{perspective:none}",
    ".tl-flip.fatto .tl-flip-in{animation:none;transform:none;transform-style:flat}",
    ".tl-flip.fatto .tl-flip-f{display:none}",
    ".tl-flip.fatto .tl-flip-f.retro{display:flex;transform:none}",
    ".tl-flip.ok .retro{box-shadow:0 0 0 4px var(--verde),0 0 40px rgba(55,212,126,.55),0 14px 34px rgba(0,0,0,.45)}",
    ".tl-flip.ko .retro{background:linear-gradient(145deg,#5a5f78,#2b2f45);box-shadow:0 0 0 4px var(--rosso),0 0 40px rgba(255,93,108,.45)}",
    ".tl-flip.ko .tl-flip-in{animation:tlGira 1.1s cubic-bezier(.3,1.3,.5,1) .25s both,tlScuoti .5s ease 1.35s}",
    // (girata e sbagliata: anche qui piatta, se no l'animazione di sopra la lasciava girata e l'anno si leggeva allo specchio)
    ".tl-flip.fatto.ko .tl-flip-in{animation:none;transform:none;transform-style:flat}",
    "@keyframes tlScuoti{0%,100%{translate:0}20%{translate:-10px}40%{translate:9px}60%{translate:-6px}80%{translate:4px}}",
    ".tl-flip .grande{font-size:3.4rem;font-weight:900;line-height:1;text-shadow:0 3px 0 rgba(0,0,0,.2)}",
    ".tl-flip .tit{font-size:1rem;font-weight:800;line-height:1.25;margin-top:10px}",
    ".tl-flip .mist{font-size:.85rem;opacity:.85;margin-top:6px}",
    ".tl-verdetto{font-size:1.6rem;font-weight:900;animation:tlPop .4s ease 1.2s both}",
    ".tl-verdetto.giusto{color:var(--verde)} .tl-verdetto.sbagliato{color:var(--rosso)}",
    ".tl-delta{font-size:1.2rem;font-weight:900;padding:4px 14px;border-radius:99px;animation:tlPop .4s ease 1.4s both}",
    ".tl-delta-sub{margin-top:-4px;max-width:340px;font-size:.84rem;font-weight:700;line-height:1.25;color:var(--o-tenue,#a6acc8);animation:tlPop .4s ease 1.5s both}",   // (la spiegazione dello spareggio sotto la pillola)
    ".tl-delta.su{color:#04321c;background:var(--verde)} .tl-delta.giu{color:#fff;background:var(--rosso)}",
    // 📱 la linea compatta (14 dic 2026, il proprietario tramite il Cervello): SOLO quando le carte non entrano più nello schermo
    // senza scorrere. Carte piccole (anno, titolo, foto piccola), spiegazione e foto grande toccando la carta (.tl-zoom).
    // La carta in gioco (tent, fantasma) resta grande. Sul computer (linea in orizzontale) mai.
    ".tl-scroll.tl-compatta .tl-asse{gap:5px}",
    ".tl-scroll.tl-compatta .tl-ev:not(.fant):not(.tent) .desc{display:none}",
    ".tl-scroll.tl-compatta .tl-ev:not(.fant):not(.tent) .card{padding:5px 9px;border-radius:11px;cursor:pointer;min-height:36px;display:flex;align-items:center;gap:7px}",
    ".tl-scroll.tl-compatta .tl-ev:not(.fant):not(.tent) .card .ft{order:2;float:none;flex:0 0 auto;width:30px;height:30px;margin:0 0 0 auto;border-radius:7px}",
    ".tl-scroll.tl-compatta .tl-ev:not(.fant):not(.tent) .tit{font-size:.84rem;line-height:1.2;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
    ".tl-scroll.tl-compatta .tl-ev:not(.fant):not(.tent) .anno{font-size:.86rem}",
    ".tl-scroll.tl-compatta .tl-ev:not(.fant):not(.tent) .card:active{transform:scale(.98)}",
    ".tl-zoom{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(4,6,18,.74);animation:tlZoomF .18s ease both}",
    ".tl-zoom .in{position:relative;width:min(360px,94%);max-height:88%;overflow:auto;border-radius:20px;padding:14px;background:var(--o-carta-piena,#1b2140);border:1px solid rgba(255,255,255,.12);border-top:4px solid var(--c1);box-shadow:0 18px 50px rgba(0,0,0,.6);animation:tlZoomIn .22s cubic-bezier(.2,1.3,.4,1) both}",
    ".tl-zoom .fz{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:13px;margin-bottom:10px;background:rgba(0,0,0,.25)}",
    ".tl-zoom .an{display:inline-block;font-weight:900;font-size:1.25rem;padding:3px 12px;border-radius:99px;color:#fff;background:linear-gradient(135deg,var(--c1),var(--c2))}",
    ".tl-zoom .tz{font-size:1.08rem;font-weight:800;line-height:1.3;margin:8px 0 4px}.tl-zoom .dz{font-size:.92rem;line-height:1.4;color:var(--testo-tenue)}",
    ".tl-zoom .x{position:absolute;top:8px;right:8px;width:36px;height:36px;border-radius:50%;border:0;background:rgba(0,0,0,.45);color:#fff;font-size:1.1rem;cursor:pointer}",
    "@keyframes tlZoomF{from{opacity:0}to{opacity:1}}@keyframes tlZoomIn{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:none}}",
    ".tl-delta.zero{color:var(--o-tenue,#a6acc8);background:rgba(255,255,255,.08);font-size:1rem}",
    "@keyframes tlPop{from{transform:scale(.4);opacity:0}to{transform:scale(1);opacity:1}}",
    ".tl-desc-es{font-size:.86rem;color:var(--testo-tenue);line-height:1.4;max-width:34ch;animation:tlPop .4s ease 1.5s both}",
    ".tl-finito{font-size:1rem;font-weight:800;color:var(--verde);animation:tlPop .4s ease 1.6s both}",
    // voto e attesa
    // (30 nov 2026, il proprietario: «un "Passo" grande quanto quasi tutto lo schermo… due tasti, "Passo" oppure "Scegli tu
    //  l'anno", più piccoli, così si recupera spazio per la linea»)
    ".tl-vota{display:flex;gap:10px;}",
    ".st-barra .tl-vota .btn{flex:1 1 0;width:auto;min-width:0;font-size:1rem;min-height:46px;margin:0;padding:0 10px;white-space:nowrap}",
    ".st-barra .tl-vota .btn.passo{flex:0 0 auto;padding:0 16px}",
    ".tl-vota+.tl-nota-ruba{margin-top:6px}",
    ".tl-nota-ruba{font-size:.78rem;font-weight:700;color:var(--o-tenue);text-align:center;margin:0}",
    ".st-barra .btn.tl-nessuno{min-height:46px;font-size:1rem}",
    // «✋ Scegli tu l'anno» prima di aver toccato un posto: i posti liberi si accendono un attimo e la linea va su quello di chi gioca
    ".tl-scroll.tl-pulsa .tl-slot:not(.sel) .lab{border-style:solid;border-color:#ff6d97;background:rgba(255,109,151,.18);color:#fff}",
    ".tl-scroll.tl-pulsa .tl-slot:not(.sel) .lab,.tl-scroll.tl-pulsa .tl-slot:not(.sel) .piu{animation:tlPulsa .5s ease-in-out 3}",
    ".tl-attesa{color:var(--testo-tenue);text-align:center;font-weight:700;margin:0;text-wrap:balance}",
    // (30 nov 2026: chi aspetta legge al massimo una riga piccola; il punteggio di chi gioca, in alto, pulsa piano)
    ".tl-attesa.piccola{font-size:.82rem;line-height:1.25}",
    ".st-vista.tl-aspetta .stp-chip.acceso{animation:tlTurno 1.8s ease-in-out infinite}",
    "@keyframes tlTurno{0%,100%{opacity:1}50%{opacity:.55}}",
    ".tl-conferma:disabled{opacity:.55;filter:grayscale(.4)}",
    // classifica finale col podio
    ".tl-podio{display:flex;align-items:flex-end;justify-content:center;gap:8px;margin:8px 0 14px}",
    ".tl-gradino{flex:1;min-width:0;max-width:120px;display:flex;flex-direction:column;align-items:center;animation:tlPop .5s ease both}",
    ".tl-gradino .fac{width:70px;height:70px;border-radius:50%;overflow:hidden;background:rgba(255,255,255,.1)}",
    ".tl-gradino.p1 .fac{width:90px;height:90px;box-shadow:0 0 0 3px #ffd43b,0 0 26px rgba(255,212,59,.55)}",
    ".tl-gradino .fac svg{width:100%;height:100%;display:block}",
    ".tl-gradino .nm{font-weight:800;font-size:.85rem;margin-top:4px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".tl-gradino .pt{font-size:.78rem;color:var(--testo-tenue);font-weight:700;margin-bottom:4px}",
    ".tl-gradino .blocco{width:100%;border-radius:10px 10px 0 0;display:flex;justify-content:center;padding-top:6px;font-size:1.6rem}",
    ".tl-gradino.p1 .blocco{height:84px;background:linear-gradient(#ffd75a,#c99a10)}",
    ".tl-gradino.p2 .blocco{height:62px;background:linear-gradient(#e6ebf2,#98a3b3)}",
    ".tl-gradino.p3 .blocco{height:46px;background:linear-gradient(#e8a866,#a8662a)}",
    ".tl-riga{display:flex;align-items:center;gap:10px;padding:6px 12px 6px 6px;border-radius:14px;background:rgba(255,255,255,.06);animation:slideIn .45s ease both}",
    ".tl-riga .pos{width:28px;text-align:center;font-weight:900}",
    ".tl-riga .fac{width:38px;height:38px;border-radius:50%;overflow:hidden;background:rgba(255,255,255,.1);flex:0 0 auto}",
    ".tl-riga .fac svg{width:100%;height:100%;display:block}",
    ".tl-riga .nm{flex:1;font-weight:800;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".tl-riga .pt{font-weight:900;color:var(--accento)}",
    "@keyframes slideIn{from{opacity:0;transform:translateX(-16px)}to{opacity:1;transform:none}}",
    // la classifica finale sta in uno schermo: tanti giocatori = righe in due colonne
    ".tl-fila{display:flex;flex-direction:column;gap:6px}",
    ".tl-fine.molti .tl-fila{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}",   // (23 dic 2026: coi nomi lunghi la seconda colonna usciva dallo schermo)
    ".tl-fine.molti .tl-riga{gap:5px;padding:3px 8px 3px 3px}",
    ".tl-fine.molti .tl-riga .pos{width:auto;font-size:.8rem}",
    ".tl-fine.molti .tl-riga .fac{width:28px;height:28px}",
    ".tl-fine.molti .tl-riga .nm{font-size:.82rem}",
    ".tl-fine.molti .tl-riga .pt{font-size:.82rem}",
    ".tl-fine.molti .tl-podio{margin:2px 0 8px}",
    ".tl-fine.molti .tl-gradino .fac{width:56px;height:56px}.tl-fine.molti .tl-gradino.p1 .fac{width:70px;height:70px}",
    ".tl-fine.molti .tl-gradino.p1 .blocco{height:64px}.tl-fine.molti .tl-gradino.p2 .blocco{height:48px}.tl-fine.molti .tl-gradino.p3 .blocco{height:36px}",
    // (14 dic 2026) schermi bassi (360x640): podio e righe più compatti, la classifica sta in uno schermo senza scorrere
    "@media (max-height:700px){.tl-fine .tl-podio{margin:2px 0 8px}.tl-fine .tl-gradino .fac{width:56px;height:56px}.tl-fine .tl-gradino.p1 .fac{width:70px;height:70px}" +
      ".tl-fine .tl-gradino.p1 .blocco{height:60px}.tl-fine .tl-gradino.p2 .blocco{height:46px}.tl-fine .tl-gradino.p3 .blocco{height:34px}.tl-fine .tl-gradino .blocco{font-size:1.3rem;padding-top:3px}" +
      ".tl-fine .tl-fila{gap:4px}.tl-fine .tl-riga{padding:3px 10px 3px 4px}.tl-fine .tl-riga .fac{width:30px;height:30px}}",
    ".tl-nota-fine{text-align:center;margin:10px 0 0}",
    ".tl-faccine{margin-top:10px}",
    // chi guarda soltanto: la targhetta del core in basso (44 px + 10 di margine) ha il suo posto, sotto la barra e la classifica
    ".st-vista.st-con-targa .st-barra{padding-bottom:calc(64px + env(safe-area-inset-bottom))}",
    ".st-vista.st-con-targa.con-barra .st-sch-in{padding-bottom:152px}",
    ".tl-fine.tl-con-targa{padding-bottom:calc(58px + env(safe-area-inset-bottom))}",
    ".tl-lobby{display:flex;align-items:center;gap:10px;padding:6px 10px 6px 6px;border-radius:14px;background:rgba(255,255,255,.06);margin-bottom:6px;font-weight:800}",
    ".tl-lobby .fac{width:36px;height:36px;border-radius:50%;overflow:hidden;background:rgba(255,255,255,.1);flex:0 0 auto}",
    ".tl-lobby .fac svg{width:100%;height:100%;display:block}",
    // ⚡ tutti insieme: il risultato di tutti (carta più bassa, chi l'ha messa giusta in una griglia che sta nello schermo)
    ".tl-flip.corta{height:150px;margin-top:0}",
    ".tl-flip.corta .grande{font-size:2.8rem}",
    ".tl-esito-t{gap:6px;padding-top:2px}",
    ".tl-esito-t .tl-verdetto{font-size:1.35rem}",
    ".st-coriandoli.tl-cor{position:absolute;z-index:0}",
    ".tl-poi{visibility:hidden}.tl-poi.vedi{visibility:visible;animation:tlPoi .45s ease both}",
    "@keyframes tlPoi{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}",
    ".tl-tutti{list-style:none;padding:0;margin:2px auto 0;width:100%;max-width:380px;display:grid;grid-template-columns:1fr;gap:5px;animation:tlPop .4s ease 1.6s both}",
    ".tl-esito-t.molti .tl-tutti{grid-template-columns:1fr 1fr}",
    ".tl-tutti.due{grid-template-columns:1fr 1fr}",
    ".tl-tutti li{display:flex;align-items:center;gap:6px;min-width:0;background:rgba(255,255,255,.07);border-radius:12px;padding:3px 8px 3px 3px;font-weight:700;font-size:.82rem;text-align:left}",
    ".tl-tutti li.si{background:rgba(55,212,126,.16)}",
    ".tl-tutti .av{width:26px;height:26px;border-radius:50%;overflow:hidden;background:rgba(255,255,255,.1);flex:0 0 auto}",
    ".tl-tutti .av svg{width:100%;height:100%;display:block}",
    ".tl-tutti .nm{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    // (21 nov 2026: su due colonne il nome va a capo invece di tagliarsi: «Luca (tu)» non diventa «Luca …»)
    ".tl-tutti .nm{white-space:normal;line-height:1.15;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}",
    ".tl-tutti .d{flex:0 0 auto;font-weight:900;color:var(--verde)}",
    ".tl-tutti li.lungo{position:relative;gap:4px;padding-right:6px}.tl-tutti li.lungo .nm{font-size:.7rem;line-height:1.1}.tl-tutti li.lungo .d{font-size:.76rem}.tl-tutti li.si.lungo .an{position:absolute;right:7px;top:1px;font-size:.58rem;line-height:1}.tl-tutti li.si.lungo .an+.d{padding-top:8px}",
    // la barra in basso più alta (anno, Rubala): il maxischermo si stringe quanto serve
    ".st-vista.con-barra.tl-alta .st-sch-in{padding-bottom:var(--tl-barra,104px)}",
    // «📅 Dimmi l'anno»: − 10, − 1, l'anno, + 1, + 10 e la rotella (cursore) per i salti lunghi
    ".tl-anno{display:flex;flex-direction:column;gap:4px;transition:opacity .2s}",
    ".tl-anno.spento{opacity:.4;pointer-events:none}",
    ".tl-anno .riga{display:flex;align-items:center;gap:6px}",
    ".tl-anno .pa{flex:0 0 auto;min-width:40px;height:38px;border-radius:12px;border:0;background:rgba(255,255,255,.14);color:#fff;font:inherit;font-weight:900;font-size:.85rem;cursor:pointer;padding:0 6px}",
    ".tl-anno .pa:active{transform:scale(.94)}",
    ".tl-anno .v{flex:1;min-width:0;height:38px;border-radius:12px;border:2px solid rgba(255,109,151,.55);background:var(--o-carta-piena);color:#fff;font:inherit;font-weight:900;font-size:1.15rem;text-align:center;letter-spacing:.06em;padding:0 4px}",
    ".tl-anno .v::placeholder{color:var(--o-tenue);font-size:.86rem;letter-spacing:0;font-weight:800}",
    ".tl-anno.ha .v{border-color:var(--accento);background:rgba(224,34,90,.18)}",
    ".tl-anno .sl{width:100%;height:22px;margin:0;accent-color:#ff4f86;cursor:pointer}",
    ".tl-anno .tt{font-size:.78rem;font-weight:800;color:var(--o-tenue);text-align:center;line-height:1.2}",
    ".tl-ruba{min-height:44px!important;font-size:.95rem!important}",
    ".tl-ruba-tasti{display:flex;gap:8px;min-width:0}.tl-ruba-tasti .btn{flex:1 1 auto;width:auto;min-width:0;margin:0}",
    ".tl-ruba-tasti .btn.ind{flex:0 0 64px;width:64px;padding-left:0;padding-right:0}",
    ".tl-anno .riga .pa,.tl-anno .riga .v{margin:0}",
    // l'esito quando si sbaglia: la carta un po' più bassa, e sotto "dove andava"
    ".tl-flip.media{height:168px}",
    ".st-sch-in .tl-flip.media{height:172px}",
    ".tl-flip .err{font-size:.95rem;font-weight:900;margin-top:6px;padding:2px 10px;border-radius:99px;background:rgba(0,0,0,.3)}",
    // 🎰 LO SVELAMENTO COL CONTATORE (14 dic 2026, il Cervello col proprietario: «dobbiamo sempre creare suspense. Non momenti
    // morti, no spoiler»). La carta resta ferma col colore della sua categoria (uguale in ogni esito) e l'anno esce come un contatore:
    // quattro rulli che girano e si fermano uno alla volta da sinistra; SOLO all'ultima cifra il verde o il rosso, «Esatto» /
    // «Sbagliato», raggi, coriandoli, punti e suoni (svelaConta). Il resto del risultato aspetta nascosto e fermo (tl-sosp).
    ".tl-conta .tl-flip-in,.tl-conta.ok .tl-flip-in{animation:none;transform:none;transform-style:flat}",
    ".tl-conta .tl-flip-f.retro{transform:none;transition:box-shadow .3s ease}",
    ".tl-conta.ko .tl-flip-in{animation:tlScuoti .5s ease .05s}",
    ".tl-cifre{display:inline-flex;position:relative;justify-content:center;font-variant-numeric:tabular-nums;transition:transform .3s ease}",
    ".tl-cifre .c{display:inline-block;width:.64em;height:1em;overflow:hidden;line-height:1em;text-align:center}",
    ".tl-cifre .r{display:block;will-change:transform;animation:tlCifra .5s linear infinite}",
    ".tl-cifre .r i{display:block;height:1em;font-style:normal}.tl-cifre .r i:before{content:attr(data-d)}",
    ".tl-anno-tx{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}",
    ".tl-cifre .c.ferma .r{animation:none;transition:transform .3s cubic-bezier(.25,1.45,.5,1)}",
    ".tl-cifre .c.subito .r{transition:none}",
    "@keyframes tlCifra{from{transform:translateY(0)}to{transform:translateY(-10em)}}",
    ".tl-cifre .ac{position:absolute;left:100%;bottom:.12em;margin-left:.12em;font-size:.38em;opacity:0;transition:opacity .25s;white-space:nowrap}",
    ".tl-cifre .ac.su{opacity:1}",
    ".tl-conta .tl-dopo{opacity:0;transition:opacity .3s}.tl-conta.ok .tl-dopo,.tl-conta.ko .tl-dopo{opacity:1}",
    // (fino all'esito c'è SOLO la carta, sempre della stessa misura e nello stesso posto: quello che c'è sotto dipende da com'è andata)
    ".tl-esito.tl-sosp>*:not(.tl-flip){display:none}",
    // (il passaggio svelto del telefono per rubare, sullo stesso telefono: «📱 Passa a Luca» e basta)
    ".tl-passa{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;height:100%;text-align:center}",
    ".tl-passa .ic{font-size:3rem}.tl-passa .tx{font-size:1.7rem;font-weight:900}",
    ".tl-dove{width:calc(100% - 8px);max-width:340px;display:flex;flex-direction:column;gap:3px;animation:tlPop .4s ease 1.5s both}",
    ".tl-dove .tt{font-size:.75rem;font-weight:900;color:var(--testo-tenue);text-transform:uppercase;letter-spacing:.08em}",
    ".tl-dove .x{display:flex;align-items:center;gap:8px;padding:3px 8px;border-radius:10px;background:rgba(255,255,255,.07);font-size:.8rem;font-weight:700;text-align:left;min-width:0}",
    ".tl-dove .x b{flex:0 0 auto;min-width:46px;text-align:right;font-weight:900}",
    ".tl-dove .x span{min-width:0;overflow:hidden;line-height:1.2;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}",   // (21 nov 2026: i vicini su due righe al massimo, non tagliati a metà titolo)
    ".tl-dove .x.qui{background:rgba(224,34,90,.22);box-shadow:0 0 0 2px var(--accento);animation:tlQui .75s ease-in-out 1.9s 2 both}",
    "@keyframes tlQui{0%,100%{transform:scale(1)}50%{transform:scale(1.012);box-shadow:0 0 0 3px var(--accento),0 0 18px rgba(224,34,90,.6)}}",
    ".tl-righe{list-style:none;padding:0;margin:0 auto;width:100%;max-width:340px;display:flex;flex-direction:column;gap:3px;animation:tlPop .4s ease 1.6s both}",
    ".tl-righe li{display:flex;align-items:center;gap:6px;background:rgba(255,255,255,.07);border-radius:10px;padding:3px 8px;font-size:.8rem;font-weight:700;text-align:left}",
    ".tl-righe li .nm{flex:1;min-width:0;overflow-wrap:anywhere;line-height:1.25}",   // (14 dic 2026: va a capo, mai tagliata quando sono in tanti)
    ".tl-righe li .d{flex:0 0 auto;font-weight:900}",
    ".tl-righe li.si .d{color:var(--verde)} .tl-righe li.no .d{color:var(--rosso)}",
    ".tl-esito.stretto{gap:5px}.tl-esito.stretto .tl-reaz{width:48px;height:48px}.tl-esito.stretto .tl-verdetto{font-size:1.3rem}.tl-esito.stretto .tl-delta{font-size:1rem;padding:2px 12px}",
    ".tl-esito.stretto .tl-desc-es{font-size:.78rem;line-height:1.3}",
    ".tl-tutti .an{flex:0 0 auto;font-size:.72rem;font-weight:800;color:var(--testo-tenue)}",
    ".tl-ricordo{font-size:.72rem;font-weight:800;opacity:.92;margin-top:4px;position:relative}",
    // «📸 I nostri ricordi»: il tasto in saletta e il foglio per scriverli
    ".tl-ric-btn{width:100%;margin:6px 0 10px}",
    ".tl-ric-form{display:flex;gap:6px;align-items:stretch}",
    ".tl-ric-form .link-campo{margin:0}",
    ".tl-ric-form .t{flex:1;min-width:0}",
    ".tl-ric-form .a{flex:0 0 74px;width:74px;text-align:center}",
    ".tl-ric-lista{display:flex;flex-direction:column;gap:5px;margin-top:8px;max-height:34vh;overflow-y:auto}",
    ".tl-ric-voce{display:flex;align-items:center;gap:8px;padding:6px 6px 6px 10px;border-radius:12px;background:rgba(255,255,255,.07);font-weight:700;font-size:.88rem}",
    ".tl-ric-voce b{flex:0 0 auto;color:var(--accento)}",
    ".tl-ric-voce span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".tl-ric-voce button{flex:0 0 auto;width:30px;height:30px;border-radius:50%;border:0;background:rgba(255,255,255,.12);color:#fff;font:inherit;font-weight:900;cursor:pointer}",
    // «📆 Epoca» nelle impostazioni: le scelte in due colonne (l'ultima, "Scegli tu", larga) e la linea con due maniglie
    ".tl-ep-chips{display:grid;grid-template-columns:1fr 1fr;gap:8px}",
    ".tl-ep-chips .modo-chip{gap:8px;padding:10px;min-height:0}.tl-ep-chips .modo-chip .mi{font-size:1.4rem}.tl-ep-chips .modo-chip .mt{font-size:.95rem}.tl-ep-chips .modo-chip .ms{font-size:.78rem}",
    ".tl-ep-chips .modo-chip:last-child{grid-column:1/-1}.tl-ep-chips .modo-chip .ms.poche{color:var(--rosso);font-weight:800}",
    ".tl-ep{margin-top:10px;padding:12px 14px 10px;border-radius:16px;background:var(--carta)}",
    ".tl-ep-righe{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}",
    ".tl-ep-val{display:flex;align-items:center;gap:5px}.tl-ep-val .n{min-width:1.9em;font-size:.85rem;font-weight:700;color:var(--testo-tenue)}",
    ".tl-ep-val .v{min-width:4.6em;text-align:center;font-size:1.05rem;font-weight:900;color:var(--accento)}",
    ".tl-ep-val .pa{width:34px;height:34px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;font:inherit;font-size:1.2rem;font-weight:900;cursor:pointer;padding:0;line-height:1}",
    ".tl-ep-val .pa:active{transform:scale(.92)}",
    ".tl-ep-pista{position:relative;height:44px;margin:6px 12px 0;touch-action:none;cursor:pointer}",
    ".tl-ep-pista:before{content:'';position:absolute;left:0;right:0;top:20px;height:4px;border-radius:4px;background:rgba(255,255,255,.2)}",
    ".tl-ep-pieno{position:absolute;top:20px;height:4px;border-radius:4px;background:var(--accento)}",
    ".tl-ep-man{position:absolute;top:9px;width:26px;height:26px;margin-left:-13px;border-radius:50%;background:#fff;border:4px solid var(--accento);box-shadow:0 2px 6px rgba(0,0,0,.35);pointer-events:none}",
    ".tl-ep-tacche{position:relative;height:16px;margin:0 12px;font-size:.68rem;font-weight:700;color:var(--testo-tenue)}",
    ".tl-ep-tacche span{position:absolute;top:0;transform:translateX(-50%);white-space:nowrap}.tl-ep-tacche span.pri{transform:none}.tl-ep-tacche span.ult{transform:translateX(-100%)}",
    ".tl-ep-conta{margin-top:8px;text-align:center;font-size:.85rem;font-weight:700;color:var(--testo-tenue)}.tl-ep-conta.poche{color:var(--rosso)}",
    // «🧍 Ognuno la sua linea»: la lineetta delle carte per vincere (impostazioni), il numero grande accanto
    ".tl-vinci{display:flex;align-items:center;gap:14px;padding:10px 14px;border-radius:16px;background:var(--carta)}",
    ".tl-vinci .n{flex:0 0 auto;min-width:2.2ch;text-align:center;font-size:2.1rem;font-weight:900;color:var(--accento);line-height:1}",
    ".tl-vinci .sl{flex:1;min-width:0;height:34px;margin:0;accent-color:#ff4f86;cursor:pointer}",
    ".tl-vinci-tt{font-size:.8rem;font-weight:700;color:var(--testo-tenue);margin-top:6px}",
    ".tl-nasc[hidden]{display:none!important}",   // (le righe che col modo nuovo non servono: anche quelle con un display loro, es. il − / +)
    // chi guarda: la fila degli avatar di chi gioca ancora (si tocca per vedere la sua linea). Barra bassa: UNA riga di avatar che
    // scorre di lato (niente barra visibile), sotto la nota e il conto su una riga, poi le faccine: la linea che si guarda resta grande
    ".tl-spia{margin:0;padding:0;border:0;border-radius:0;background:none;display:flex;flex-direction:column;gap:4px}",
    ".tl-spia .gr{position:relative;display:flex;flex-wrap:nowrap;justify-content:flex-start;gap:6px;overflow-x:auto;padding:2px;scrollbar-width:none}",
    ".tl-spia .gr::-webkit-scrollbar{display:none}",
    ".tl-spia .tl-gv{justify-content:flex-start;max-width:none;font-size:.75rem;padding:1px 8px 1px 1px;gap:4px}",
    ".tl-spia .tl-gv .av{width:22px;height:22px}",
    ".tl-spia .tl-gv .nm{max-width:9ch}",
    ".tl-spia .tl-gv .v{font-size:.9rem}",
    ".tl-spia .tl-gv.attivo .nm{color:var(--accento)}",
    ".tl-spia .info{display:flex;align-items:center;gap:8px;font-size:.72rem;line-height:1.15;font-weight:800;color:var(--testo-tenue)}",
    ".tl-spia .nota{flex:1 1 0;min-width:0}",
    ".tl-spia .conta{flex:0 1 auto;max-width:42%;margin:0;text-align:right}",
    ".st-barra:has(.tl-spia){padding:6px 12px calc(8px + env(safe-area-inset-bottom));gap:4px}",
    ".st-barra:has(.tl-spia) .sl-faccine .sl-fa{height:30px;font-size:1.25rem}",
    // il risultato: «📍 Andava …» e chi è arrivato in fondo
    ".tl-esito-t .tl-andava{font-size:.82rem;font-weight:800;color:var(--o-oro-testo);max-width:36ch;animation:tlPop .4s ease 1.45s both}",
    ".tl-tutti .d.fin{color:var(--accento)}",
    // 🌙 Notte vivace: la classifica finale è una schermata vestita come l'app (la partita sul maxischermo resta com'è):
    // podio coi metalli dei trofei (oro, argento, bronzo) e righe di vetro, solo con i colori dell'app
    ".oro.tl-fine .tl-gradino .fac,.oro.tl-fine .tl-riga .fac{background:var(--o-fondo-2)}",
    ".oro.tl-fine .tl-gradino.p1 .fac{box-shadow:0 0 0 3px var(--o-m-oro-i),0 0 26px color-mix(in srgb,var(--o-m-oro-i) 45%,transparent)}",
    ".oro.tl-fine .tl-gradino .blocco{box-shadow:inset 0 1px 0 rgba(255,255,255,.12)}",
    ".oro.tl-fine .tl-gradino.p1 .blocco{background:linear-gradient(180deg,var(--o-m-oro-b),var(--o-m-oro-a));box-shadow:inset 0 0 0 1.5px var(--o-m-oro-f),inset 0 1px 0 rgba(255,255,255,.12)}",
    ".oro.tl-fine .tl-gradino.p2 .blocco{background:linear-gradient(180deg,var(--o-m-argento-b),var(--o-m-argento-a));box-shadow:inset 0 0 0 1.5px var(--o-m-argento-f),inset 0 1px 0 rgba(255,255,255,.12)}",
    ".oro.tl-fine .tl-gradino.p3 .blocco{background:linear-gradient(180deg,var(--o-m-bronzo-b),var(--o-m-bronzo-a));box-shadow:inset 0 0 0 1.5px var(--o-m-bronzo-f),inset 0 1px 0 rgba(255,255,255,.12)}",
    ".oro.tl-fine .tl-gradino.p1 .blocco .emo{--emo-col:var(--o-m-oro-i)}",
    ".oro.tl-fine .tl-gradino.p2 .blocco .emo{--emo-col:var(--o-m-argento-i)}",
    ".oro.tl-fine .tl-gradino.p3 .blocco .emo{--emo-col:var(--o-m-bronzo-i)}",
    // (con tanti giocatori i gradini sono bassi: il simbolo della medaglia ci sta intero)
    ".oro.tl-fine.molti .tl-gradino .blocco{padding-top:3px;font-size:1.3rem}",
    ".oro.tl-fine .tl-riga{background:linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,0)),var(--o-carta);box-shadow:inset 0 0 0 1px var(--o-filo),inset 0 1px 0 rgba(255,255,255,.06),0 10px 24px -14px rgba(0,0,0,.8)}",
    // 🌙 Notte vivace: le carte sono vetro scuro con un filo e un bagliore del colore della loro categoria (il colore resta di riconoscimento)
    ".tl-mano,.tl-flip-f{background:linear-gradient(145deg,color-mix(in srgb,var(--c1) 30%,transparent),color-mix(in srgb,var(--c2) 10%,transparent) 75%),var(--o-carta-piena);",
      "box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--c1) 75%,transparent),inset 0 1px 0 rgba(255,255,255,.12),0 0 28px -8px color-mix(in srgb,var(--c1) 65%,transparent),0 14px 30px -14px rgba(0,0,0,.85)}",
    ".tl-mano:after{background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.1) 45%,transparent 60%)}",
    ".tl-mano .tit,.tl-flip .grande{text-shadow:none}",
    ".tl-mano .cat{color:var(--o-testo);opacity:1}",
    ".tl-mano .anno{background:rgba(255,255,255,.1);box-shadow:inset 0 0 0 1px var(--o-filo)}",
    ".tl-mano .cambia{background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 1px var(--o-filo-oro)}",
    ".tl-mano .ft{background:var(--o-carta-piena)}",
    ".tl-ev .anno{background:linear-gradient(145deg,color-mix(in srgb,var(--c1) 30%,transparent),transparent),var(--o-carta-piena);box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--c1) 75%,transparent),0 3px 10px rgba(0,0,0,.35)}",
    ".tl-ev.tent .anno{background:var(--o-oro-testo);box-shadow:none}",
    ".tl-ev .card{background:linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,0)),var(--o-carta);border-color:var(--o-filo);border-left-color:var(--c1);box-shadow:var(--o-ombra);-webkit-backdrop-filter:none;backdrop-filter:none}",
    ".tl-ev.tent .card{border:2px dashed var(--o-oro-testo);border-left-width:4px;background:var(--o-crema)}",
    ".tl-asse:before{background:linear-gradient(rgba(255,255,255,.04),rgba(255,109,151,.5) 8%,rgba(255,109,151,.5) 92%,rgba(255,255,255,.04))}",
    ".oro .tl-conferma.btn:disabled,.st-vista .tl-conferma.btn:disabled{opacity:1;filter:none;background:rgba(255,255,255,.09);color:var(--o-tenue);box-shadow:inset 0 0 0 1px var(--o-filo-oro)}",
    // (21 nov 2026, scelta E: al posto del tasto spento l'istruzione in un riquadro tratteggiato. 28 nov 2026, il proprietario:
    //  «non serve neanche scriverlo, è scontato»: il tasto compare solo dopo aver toccato il posto, prima lì c'è la linea)
    ".tl-anno.spento{opacity:.7}",
    ".tl-pl.turno .n,.tl-gv.attivo .nm{color:var(--o-oro-testo)}",
    ".tl-timer-fill{background:linear-gradient(90deg,var(--o-oro),var(--o-oro-chiaro));box-shadow:0 0 10px rgba(224,34,90,.55)}",
    ".tl-timer.poco .tl-timer-fill{background:linear-gradient(90deg,var(--o-oro-chiaro),var(--o-rosso));box-shadow:0 0 10px rgba(214,60,74,.6)}",
    ".tl-ep,.tl-vinci{background:var(--o-carta)}",
    // (28 nov 2026, «più spazio alla linea»: niente scritte in alto; il tasto «✅ Mettila qui» e «✋ Rubala» compaiono solo dopo
    //  aver toccato un posto; l'ultima carta che vale doppio lo dice la carta stessa, «🔥 ×2» accanto ai ????)
    ".tl-stato.muto+.tl-timer{margin-top:6px}",
    ".tl-nascosto{display:none!important}",
    ".tl-mano .x2{flex:0 0 auto;font-weight:900;font-size:.76rem;letter-spacing:.02em;padding:2px 9px;border-radius:99px;background:linear-gradient(90deg,#ff8a3a,#e0225a);color:#fff;box-shadow:0 0 10px rgba(255,120,60,.45);position:relative;z-index:1}",
    ".tl-mano.con-x2 .cat .cn{display:none}.tl-mano .x2{margin-left:auto}.tl-mano .x2+.cambia{margin-left:0}",
    // (la riga dell'anno «unita»: l'anno e «✅ Mettila qui» sulla stessa riga, una proposta)
    ".tl-anno.unita .riga{gap:6px}",
    ".tl-anno.unita .pa,.tl-anno.unita .v{height:52px}",
    ".tl-anno.unita .pa{min-width:44px;font-size:.95rem}",
    ".tl-anno.unita .riga .tl-conferma{flex:0 0 auto;width:auto;min-height:52px;margin:0;padding:0 14px;font-size:1.02rem;white-space:nowrap}",
    // (29 nov 2026: l'anno di partenza è un suggerimento: grande come un anno vero ma spento, la casella tratteggiata)
    ".tl-anno.sugg .v{border-style:dashed}",
    ".tl-anno.sugg .v::placeholder{color:rgba(244,245,251,.46);font-size:1.15rem;letter-spacing:.04em;font-weight:900}",
    ".tl-anno.unita .v{font-size:1.08rem;letter-spacing:.02em}",
    ".tl-anno.unita.sugg .v::placeholder{font-size:1.08rem;letter-spacing:.02em}",
    ".tl-anno .pa{touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}",
    // (21 nov 2026, scelta A del proprietario: sui telefoni bassi, quando tocca a te o rubi, la linea restava stretta (una carta
    //  e mezza). La carta in mano più bassa (foto più piccola, la spiegazione resta intera) e niente rotella sotto l'anno:
    //  restano − 10, − 1, + 1, + 10)
    "@media (max-height:700px){" +
      ".tl-mano{padding:8px 12px 10px;margin-bottom:6px}.tl-mano.con-foto{padding-left:72px;min-height:66px}" +
      ".tl-mano .ft{left:10px;top:10px;width:52px;height:52px}.tl-mano.con-foto .alto{min-height:52px}.tl-mano.con-foto .desc{margin-left:-62px}" +
      ".tl-mano .tit{font-size:1.02rem;margin-top:3px}.tl-mano.con-desc .desc{font-size:.8rem;line-height:1.25;margin-top:4px}" +
      ".tl-mano .fil{font-size:4.2rem}.tl-anno .sl{display:none}.st-barra .tl-vota .btn{min-height:44px}}",
    // 🖥️ SUL COMPUTER (7 dic 2026): la linea scorre in ORIZZONTALE, da sinistra a destra, larga quanto lo schermo. Solo col mouse
    // su uno schermo largo in orizzontale (la stessa domanda di SG.computer() e del blocco «REVEL HOUSE SUL COMPUTER» in fondo a
    // css/styles.css): il telefono e il tablet non cambiano. Ogni carta in colonna: l'anno sopra, il punto sulla riga, la carta sotto;
    // tra una carta e l'altra il posto, col + sulla riga e «Tra il 1920 e il 2019» sotto. La carta da mettere e i tasti al centro
    (pcLargo() ? "@media (hover:hover) and (pointer:fine) and (min-width:900px) and (min-aspect-ratio:5/4){" +
      "#app:has(> .schermata.g-timeline .st-vista){max-width:var(--col-largo,1320px)}" +
      ".g-timeline .st-vista{max-width:none}" +
      // (lo sfondo di Gemini, quando c'è: dietro TUTTA la finestra, non solo dietro la colonna del gioco, con un velo scuro perché
      // le carte si leggano sempre. Sta nel fondo fisso della pagina, body::after, grande quanto la finestra; la schermata e la colonna
      // diventano trasparenti. Ancorato in basso: lo skyline, dalle piramidi al razzo, non si taglia mai. Più largo del 16:9 (2560x1080)
      // copre tutto e si taglia un po' di cielo in alto; più stretto (1440x1080) resta largo quanto la finestra e sopra continua il cielo)
      ".tl-sfondo-pc body:has(.schermata.g-timeline .st-vista)::after{content:\"\";position:fixed;inset:0;z-index:-1;pointer-events:none;" +
        "background:linear-gradient(rgba(8,10,24,.42),rgba(8,10,24,.42)),url(" + SFONDO_PC + ") center bottom/cover no-repeat,#0b0d1c}" +
      "@media (max-aspect-ratio:16/9){.tl-sfondo-pc body:has(.schermata.g-timeline .st-vista)::after{background-size:auto,100% auto}}" +
      ".tl-sfondo-pc .schermata.g-timeline,.tl-sfondo-pc .g-timeline .st-vista{background:transparent}" +
      ".g-timeline .st-sch-in>.tl-mano,.g-timeline .st-sch-in>.tl-timer{width:100%;max-width:680px;margin-left:auto;margin-right:auto}" +
      ".g-timeline .st-barra>*{width:100%;max-width:680px;margin-left:auto;margin-right:auto}" +
      ".g-timeline .tl-scroll{container-type:size;flex-direction:row;align-items:center;overflow-x:auto;overflow-y:hidden;margin:0 -12px;padding:4px 24px 10px;" +
        "scrollbar-width:thin;scrollbar-color:rgba(255,109,151,.45) transparent;" +
        "-webkit-mask:linear-gradient(90deg,transparent,#000 22px,#000 calc(100% - 22px),transparent);mask:linear-gradient(90deg,transparent,#000 22px,#000 calc(100% - 22px),transparent)}" +
      ".g-timeline .tl-scroll>.tl-asse{margin:auto}" +
      ".g-timeline .tl-asse{--ra:clamp(32px,6.2cqh,46px);--cw:clamp(214px,56cqh,360px);--sw:clamp(108px,22cqh,150px);flex-direction:row;align-items:flex-start;gap:clamp(6px,1.2cqh,12px);padding:6px 8px 4px}" +
      ".g-timeline .tl-asse:before{left:0;right:0;top:calc(var(--ra) + 17.5px);bottom:auto;width:auto;height:3px;background:linear-gradient(90deg,rgba(255,255,255,.04),rgba(255,109,151,.5) 3%,rgba(255,109,151,.5) 97%,rgba(255,255,255,.04))}" +
      ".g-timeline .tl-ev,.g-timeline .tl-slot{grid-template-columns:none;grid-template-rows:var(--ra) 26px auto;justify-items:center;align-items:center;flex:0 0 auto}" +
      ".g-timeline .tl-ev{width:var(--cw)}" +
      ".g-timeline .tl-ev .anno{grid-row:1;justify-self:center;max-width:none}" +
      ".g-timeline .tl-ev .punto{grid-row:2}" +
      ".g-timeline .tl-ev .card{grid-row:3;width:100%;align-self:start;margin-top:2px}" +
      ".g-timeline .tl-slot{width:var(--sw);min-height:0;text-align:center}" +
      ".g-timeline .tl-slot .piu{grid-row:2;grid-column:1}" +
      ".g-timeline .tl-slot .lab{grid-row:3;grid-column:1;justify-self:center;align-self:start;margin-top:4px;border-radius:12px;padding:6px 9px;font-size:clamp(12px,2.1cqh,15px);line-height:1.2;white-space:normal;max-width:100%}" +
      ".g-timeline .tl-slot:hover .lab{border-style:solid;border-color:#ff6d97;background:rgba(255,109,151,.16);color:#fff}" +
      ".g-timeline .tl-slot:hover .piu{background:#ff6d97;color:#fff;border-style:solid;transform:scale(1.15)}" +
      ".g-timeline .tl-slot.sel{width:var(--cw)}.g-timeline .tl-slot .fant{text-align:left}" +
      ".g-timeline .tl-slot.sel .fant{grid-row:1/-1;grid-column:1;width:var(--cw);align-self:start}" +
      // (le carte della linea un po' più grandi: sul computer lo spazio c'è; il risultato più grande, al centro)
      ".g-timeline .tl-ev .tit{font-size:clamp(15px,3.1cqh,22px);line-height:1.22}.g-timeline .tl-ev .desc{font-size:clamp(12.5px,2.4cqh,17px);line-height:1.32;margin-top:4px}" +
      ".g-timeline .tl-ev .anno{font-size:clamp(15px,3cqh,22px);padding:4px 12px}" +
      ".g-timeline .tl-ev .card{padding:clamp(8px,1.5cqh,13px) clamp(9px,1.7cqh,14px)}" +
      ".g-timeline .tl-ev .card .ft{float:none;display:block;width:100%;height:auto;aspect-ratio:16/10;margin:0 0 clamp(6px,1.2cqh,10px);border-radius:10px}" +
      // (14 dic 2026: il risultato in GRANDE, misurato sull altezza della finestra)
      ".g-timeline .tl-flip,.g-timeline .tl-flip.media{width:min(580px,62vw,86%);height:clamp(250px,34vh,380px)}.g-timeline .tl-flip .grande{font-size:clamp(4.2rem,9.5vh,7.4rem)}.g-timeline .tl-flip .tit{font-size:clamp(1.15rem,2.5vh,1.7rem)}" +
      ".g-timeline .tl-flip.corta{height:clamp(180px,25vh,290px)}.g-timeline .tl-flip.corta .grande{font-size:clamp(3.4rem,7.5vh,5.8rem)}" +
      ".g-timeline .tl-verdetto{font-size:clamp(1.9rem,4.4vh,3rem)}.g-timeline .tl-delta{font-size:clamp(1.35rem,2.9vh,2rem)}.g-timeline .tl-desc-es{font-size:clamp(.95rem,1.95vh,1.3rem);max-width:54ch}" +
      ".g-timeline .tl-righe{max-width:520px}.g-timeline .tl-righe li{font-size:clamp(.8rem,1.7vh,1.1rem);padding:5px 12px}" +
      ".g-timeline .tl-esito>*{max-width:760px}" +
      "@media (min-height:900px){" +
        ".g-timeline .tl-mano .tit{font-size:1.35rem}.g-timeline .tl-mano.con-desc .desc{font-size:.98rem}}" +
    "}" : ""),
    "@media (prefers-reduced-motion:reduce){.tl-mano,.tl-mano:after{animation:none}}"
  ].join("");
  document.head.appendChild(stile);

  // --- Suoni + vibrazione ---
  var AC = null;
  function ctx() { try { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume(); } catch (e) {} return AC; }
  function beep(freqs, dur, tipo) {
    var c = ctx(); if (!c) return;
    var t0 = c.currentTime;
    // un suono che non parte non deve mai fermare la partita
    try { freqs.forEach(function (f, i) {
      var o = c.createOscillator(), g = c.createGain();
      o.type = tipo || "sine"; o.frequency.value = f;
      var s = t0 + i * (dur * 0.6);
      g.gain.setValueAtTime(0.0001, s);
      g.gain.exponentialRampToValueAtTime(0.25, s + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, s + dur);
      o.connect(g); g.connect(c.destination); o.start(s); o.stop(s + dur);
    }); } catch (e) {}
  }
  function vibra(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }
  // la vibrazione solo quando si tocca per scegliere (il voto), mai da sola
  var FX = {
    giusto: function () { beep([660, 880, 1180], 0.18, "triangle"); },
    sbagliato: function () { beep([180, 120], 0.28, "sawtooth"); },
    turno: function () { beep([880, 1180], 0.12, "sine"); },
    voto: function () { beep([520], 0.1, "square"); vibra(30); },
    tic: function () { beep([1200], 0.05, "sine"); },
    vittoria: function () { beep([660, 880, 1046, 1318], 0.22, "triangle"); },
  };

  // lo studio del game show è condiviso con gli altri giochi (js/studio.js)
  var ST = window.SGStudio;
  var creaStudio = ST.crea, camera = ST.camera, suSchermo = ST.suSchermo, largo = ST.largo, suLeggio = ST.suLeggio, panFila = ST.panFila,
    terzo = ST.terzo, viaTerzo = ST.viaTerzo, barra = ST.barra, viaBarra = ST.viaBarra, aspettaTasto = ST.aspettaTasto, lampo = ST.lampo,
    accendiSolo = ST.accendiSolo, faccia = ST.faccia, tutteNormali = ST.tutteNormali, puntiLeggio = ST.puntiLeggio,
    cartello = ST.cartello, cartelliGiu = ST.cartelliGiu, pubblico = ST.pubblico, fermaTimer = ST.fermaTimer,
    apertura = ST.apertura, stacco = ST.stacco, avatarDi = ST.avatarDi, mioAvatar = ST.mioAvatar, avatarValido = ST.avatarValido,
    coriandoli = ST.coriandoli, dorme = ST.dorme, vuota = ST.vuota, durataApertura = ST.durataApertura, STACCO = ST.STACCO;
  FX.applauso = ST.FX.applauso; FX.ohh = ST.FX.ohh; FX.rullo = ST.FX.rullo;
  var OPZ_STUDIO = { titolo: "La Linea del Tempo", logo: ["LA LINEA", "DEL TEMPO"], punti: "riga" };   // (📺 senza studio: i punteggi su una riga sola che scorre di lato, come la vecchia barra: la linea resta alta anche in 10)

  function ordina(linea) { linea.sort(function (a, b) { return a.anno - b.anno; }); }
  // «📆 Scegli l'epoca» (26 ott 2026): gli anni delle carte in gioco. imp.epoca = "tutta", "antica", "900", "80" o "mia"
  // (gli anni a scelta: imp.da, imp.a); null = senza limite. Se in quegli anni ci sono meno di EPOCA_MIN carte, l'epoca non conta
  var ANNO_ORA = new Date().getFullYear(), ANNO_MIN = -3500, EPOCA_MIN = 12;
  var EPOCHE = { tutta: [null, null], antica: [null, 1899], "900": [1900, 1999], "80": [1980, null] };
  var EPOCHE_SCELTE = [["tutta", "🌍", "Tutta la storia"], ["antica", "🏛️", "Prima del 1900"], ["900", "📻", "Il Novecento"],
    ["80", "📱", "Dal 1980 a oggi"], ["mia", "✏️", "Scegli tu gli anni"]];
  function limitiEpoca(imp) {
    imp = imp || {};
    if (imp.epoca === "mia") return [imp.da != null && isFinite(+imp.da) && +imp.da > ANNO_MIN ? +imp.da : null, imp.a != null && isFinite(+imp.a) && +imp.a < ANNO_ORA ? +imp.a : null];
    return EPOCHE[imp.epoca] || [null, null];
  }
  function nellEpoca(lim, anno) { return (lim[0] == null || anno >= lim[0]) && (lim[1] == null || anno <= lim[1]); }
  // l'epoca che vale davvero: con meno di EPOCA_MIN carte (con queste categorie) non conta, e lo dicono anche le regole
  function epocaAttiva(imp) {
    var lim = limitiEpoca(imp);
    if (lim[0] == null && lim[1] == null) return lim;
    return contaCarte(imp && imp.categorie, lim) >= EPOCA_MIN ? lim : [null, null];
  }
  // "dal 1980 a oggi", "dal 452 a.C. al 1800", "prima del 1900", "il Novecento" (per la riga delle regole)
  function testoEpoca(imp) {
    var lim = epocaAttiva(imp);
    if (lim[0] == null && lim[1] == null) return "";
    if (imp.epoca === "900") return "il Novecento";
    if (lim[0] == null) return imp.epoca === "antica" ? "prima del 1900" : "fino al " + annoTesto(lim[1]);
    return (lim[0] === 0 ? "dall'anno 0" : "dal " + annoTesto(lim[0])) + (lim[1] == null ? " a oggi" : " al " + annoTesto(lim[1]));
  }
  function pescaDati(imp) {
    var cats = window.SG_CATEGORIE || [];
    var scelte = (imp && imp.categorie) || null;
    var attive = cats.filter(function (c) { return !scelte || scelte.indexOf(c.id) >= 0; });
    if (!attive.length) attive = cats;
    var d = []; attive.forEach(function (c) { (c.eventi || []).forEach(function (e) {
      var x = {}; for (var k in e) x[k] = e[k]; x._cat = c.id; d.push(x);   // la carta ricorda la sua categoria (trofei)
    }); });
    var lim = epocaAttiva(imp);
    if (lim[0] != null || lim[1] != null) d = d.filter(function (e) { return nellEpoca(lim, e.anno); });
    return d;
  }
  // quante carte ci sono con queste categorie in questi anni (per le impostazioni)
  function contaCarte(scelte, lim) {
    var n = 0;
    (window.SG_CATEGORIE || []).forEach(function (c) {
      if (scelte && scelte.indexOf(c.id) < 0) return;
      (c.eventi || []).forEach(function (e) { if (nellEpoca(lim, e.anno)) n++; });
    });
    return n;
  }
  // trofeo "tutte e 5 le categorie": le 5 storiche (le categorie nuove non lo rendono più difficile)
  var CINQUE = ["storia", "invenzioni", "calcio", "rap", "cinema"];
  function tutteLeCategorie(imp) {
    var scelte = imp && imp.categorie, e = epocaAttiva(imp);
    if (e[0] != null || e[1] != null) return false;   // (con un'epoca le categorie non sono più tutte intere)
    return !scelte || CINQUE.every(function (id) { return scelte.indexOf(id) >= 0; });
  }
  function quanteCategorie(imp) {
    var cats = window.SG_CATEGORIE || [], scelte = imp && imp.categorie;
    var n = cats.filter(function (c) { return !scelte || scelte.indexOf(c.id) >= 0; }).length;
    return n || cats.length;
  }
  // carte a testa: se il mazzo non basta per tutti, meno carte (sempre uguali per tutti)
  function carteGiuste(carte, mazzo, n) { return Math.max(1, Math.min(carte, Math.floor((mazzo - PARTENZA) / Math.max(1, n)))); }
  // 🃏🃏 16 nov 2026 (il proprietario): la linea parte con DUE carte (con una sola chi gioca per primo ha una scelta troppo facile).
  // Dal mazzo le prime due di anni diversi (se non ce ne sono, quello che c'è), già in ordine; le guarda come «viste»
  var PARTENZA = 2;
  function cartePartenza(mazzo) {
    var out = [];
    for (var i = mazzo.length - 1; i >= 0 && out.length < PARTENZA; i--) if (!out.some(function (e) { return e.anno === mazzo[i].anno; })) out.push(mazzo.splice(i, 1)[0]);
    while (out.length < PARTENZA && mazzo.length) out.push(mazzo.pop());
    out.forEach(segnaVista); ordina(out);
    return out;
  }
  // "⚡ Tutti insieme": le carte sono in comune (una per giro), basta che il mazzo ne abbia abbastanza
  function carteInsieme(carte, mazzo) { return Math.max(1, Math.min(carte, mazzo - PARTENZA)); }

  // ---- Statistiche per i trofei: conta SOLO le giocate di chi ha il profilo attivo ----
  // Tutto in memoria durante la partita; a fine partita un solo salvataggio sul profilo.
  function creaTraccia(opz) {
    if (!(window.SGNube && SGNube.disponibile() && SGNube.profilo())) return null;
    var s0 = SGNube.statGioco("timeline") || {};
    var T = { online: !!opz.online, carte: opz.carte || 5, tutteCat: !!opz.tutteCat, piazzate: 0, errori: 0, prima: true,
      serie: s0.serieOra || 0, serieV: s0.serieVotiOra || 0, inc: {}, salvato: false };   // le serie "di fila" continuano tra le partite
    T.serieMax = T.serie; T.serieVMax = T.serieV;
    return T;
  }
  function tInc(T, k) { T.inc[k] = (T.inc[k] || 0) + 1; }
  function tPiazza(T, ok, cat) {         // una mia carta messa nella linea
    if (!T) return;
    if (T.prima && !ok) tInc(T, "erroriPrimaCarta");
    T.prima = false; T.piazzate++;
    if (ok) { tInc(T, "giusteTot"); if (cat) tInc(T, "giuste_" + cat); T.serie++; if (T.serie > T.serieMax) T.serieMax = T.serie; }
    else { T.errori++; T.serie = 0; }
  }
  // sulla carta di un altro: «👍 Passo» conta come 👍 (giusto se aveva ragione lui), «✋ Rubala» come 👎 (giusto solo se presa)
  // (i trofei dei voti restano così finché il proprietario non decide quelli nuovi delle rubate)
  function tVoto(T, detto, giusto) {
    if (!T) return;
    if (giusto) { tInc(T, "votiGiusti"); tInc(T, detto ? "votiSiGiusti" : "votiNoGiusti"); T.serieV++; if (T.serieV > T.serieVMax) T.serieVMax = T.serieV; }
    else T.serieV = 0;
  }
  function tFine(T, classifica, sonoIo, tutteGiocate) {
    if (!T || T.salvato) return;
    T.salvato = true;
    tInc(T, "partite"); if (T.online) tInc(T, "partiteOnline");
    // vittoria solo se c'era almeno un avversario e si è primi da soli
    var vinto = classifica.length >= 2 && sonoIo(classifica[0]) && classifica[0].punti > classifica[1].punti;
    var distacco = vinto ? classifica[0].punti - classifica[1].punti : 0;
    if (vinto) { tInc(T, "vinte"); if (T.online) tInc(T, "vinteOnline"); if (T.tutteCat) tInc(T, "vinte5cat"); }
    if (tutteGiocate && T.piazzate > 0 && T.errori === 0) { tInc(T, "perfette"); if (T.carte >= 8) tInc(T, "perfette8"); }
    var incrs = []; for (var k in T.inc) incrs.push([k, T.inc[k]]);
    SGNube.salvaProgressi(null, "timeline", incrs,
      [["serieMax", T.serieMax], ["serieVotiMax", T.serieVMax], ["distaccoMax", distacco]],
      [["serieOra", T.serie], ["serieVotiOra", T.serieV]]);
  }
  function mischiaArr(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function annoTesto(a) { return a < 0 ? Math.abs(a) + " a.C." : String(a); }
  function fmtN(n) { n = Math.round(n || 0); return (n < 0 ? "−" : "") + String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }   // 1.000
  function gapGiusto(linea, gap, Y) {
    return ((gap === 0) || (linea[gap - 1].anno <= Y)) && ((gap === linea.length) || (Y <= linea[gap].anno));
  }
  // i posti dicono tra quali anni: "Prima del 1950", "Tra il 1982 e il 1994", "Dopo il 2010"
  function etichettaSlot(linea, i) {
    if (!linea.length) return "Metti qui";
    if (i === 0) return "Prima del " + annoTesto(linea[0].anno);
    if (i >= linea.length) return "Dopo il " + annoTesto(linea[linea.length - 1].anno);
    var a = linea[i - 1].anno, b = linea[i].anno;
    return a === b ? "Nel " + annoTesto(a) : "Tra il " + annoTesto(a) + " e il " + annoTesto(b);
  }
  // quanti anni di sbaglio (la distanza dal posto scelto), e i vicini del posto giusto ("dove andava")
  function erroreAnni(linea, gap, Y) {
    if (gap == null || gap < 0) return null;
    var a = gap > 0 ? linea[gap - 1].anno : null, b = gap < linea.length ? linea[gap].anno : null;
    if (a != null && Y < a) return a - Y;
    if (b != null && Y > b) return Y - b;
    return 0;
  }
  function viciniGiusti(linea, Y) {
    var i = 0; while (i < linea.length && linea[i].anno <= Y) i++;
    function x(e) { return e ? { anno: e.anno, titolo: e.titolo, cat: e._cat || e.cat || "" } : null; }
    return { prima: x(linea[i - 1]), dopo: x(linea[i]) };
  }
  // i limiti dell'anno da dire per un posto (le ends: gli anni più lontani della partita)
  function limitiPosto(linea, gap, anni) {
    var lo = anni ? anni[0] : -3000, hi = anni ? anni[1] : new Date().getFullYear();
    if (gap > 0 && linea[gap - 1]) lo = linea[gap - 1].anno;
    if (gap < linea.length && linea[gap]) hi = linea[gap].anno;
    if (hi < lo) hi = lo;
    return [lo, hi];
  }
  function anniDi(carte) {
    var lo = null, hi = null;
    (carte || []).forEach(function (e) { if (e && typeof e.anno === "number") { if (lo == null || e.anno < lo) lo = e.anno; if (hi == null || e.anno > hi) hi = e.anno; } });
    var ora = new Date().getFullYear();
    return [lo == null ? -3000 : lo, Math.max(hi == null ? ora : hi, ora)];
  }
  // «📅 Dimmi l'anno»: il bonus per quanto ci si è avvicinati (null = niente)
  function bonusAnno(detto, Y) {
    if (detto == null || typeof detto !== "number") return 0;
    var d = Math.abs(detto - Y);
    return d === 0 ? BONUS_ESATTO : (d <= VICINO ? BONUS_VICINO : 0);
  }
  function annoValido(v) { v = Math.round(+v); return isFinite(v) && v >= -10000 && v <= 3000 ? v : null; }

  // ---- «🧍 Ognuno la sua linea»: le regole, uguali sullo stesso telefono e online ----
  // P = { giocatori: [{ id, nome, ok, fin, punti }], lin: { id: [carte] }, spar: null | { ids, posto }, vinci }
  // (ok = carte messe bene, fin = il posto di chi ha finito, 0 = gioca ancora; punti = ok, per i leggii e la barra in alto)
  // chi gioca questa carta: chi non ha finito (durante lo spareggio solo chi lo gioca)
  function giocanoL(P) { return P.giocatori.filter(function (g) { return !g.fin && (!P.spar || P.spar.ids.indexOf(g.id) >= 0); }); }
  // quanti devono finire perché ci sia il podio: in 2 il vincitore, in 3 anche il secondo, da 4 in su i primi tre
  function podioL(n) { return Math.max(1, Math.min(3, n - 1)); }
  function finitiL(P) { return P.giocatori.filter(function (g) { return g.fin > 0; }).length; }
  // la carta si gira: chi l'ha messa giusta nella SUA linea se la tiene (per gli altri va via). Poi chi arriva a vinci prende
  // il suo posto, o c'è lo spareggio (solo per il primo posto). mosse = { id: posto scelto } (chi manca: tempo scaduto).
  // Restituisce { risultati: [{ id, giusto, scelto, gap, ok }], arrivi: [{ id, posto }], spar: null | { tipo, ids, … }, fine }
  function chiudiL(P, carta, mosse) {
    var gioc = giocanoL(P), risultati = [], giusti = [], arrivi = [], sp = null;
    gioc.forEach(function (g) {
      var lin = P.lin[g.id] || (P.lin[g.id] = []), gap = mosse[g.id], scelto = typeof gap === "number" && gap >= 0 && gap <= lin.length;
      var ok = scelto && gapGiusto(lin, gap, carta.anno);
      if (ok) { lin.push(carta); ordina(lin); g.ok = (g.ok || 0) + 1; giusti.push(g); }
      g.punti = g.ok || 0;
      risultati.push({ id: g.id, giusto: ok, scelto: scelto, gap: scelto ? gap : null, ok: g.ok || 0 });
    });
    function arriva(g, posto) { g.fin = posto; g.restano = 0; arrivi.push({ id: g.id, posto: posto }); }
    function ids(l) { return l.map(function (g) { return g.id; }); }
    if (!P.spar) {
      var arrivati = giusti.filter(function (g) { return g.ok >= P.vinci; }), posto = 1 + finitiL(P);
      // in tanti con la stessa carta: per il primo posto lo spareggio, per gli altri posti pari merito
      if (arrivati.length > 1 && posto === 1) { P.spar = { ids: ids(arrivati), posto: 1 }; sp = { tipo: "inizia", ids: ids(arrivati) }; }
      else arrivati.forEach(function (g) { arriva(g, posto); });
    } else if (giusti.length === 1) {
      // spareggio: l'ha messa giusta uno solo, vince lui; gli altri arrivano subito dopo (pari merito tra loro)
      var p0 = P.spar.posto;
      arriva(giusti[0], p0);
      gioc.forEach(function (g) { if (g !== giusti[0]) arriva(g, p0 + 1); });
      sp = { tipo: "vinto", id: giusti[0].id, ids: ids(gioc) }; P.spar = null;
    } else if (!giusti.length || giusti.length === gioc.length) {
      sp = { tipo: "ancora", ids: P.spar.ids.slice(), tutti: giusti.length > 0 };   // tutti giusti o tutti sbagliati: un'altra carta
    } else {
      // in 3 o più: chi ha sbagliato esce dallo spareggio (arriva dopo chi resta), si continua coi giusti
      var fuori = gioc.filter(function (g) { return giusti.indexOf(g) < 0; }), pF = P.spar.posto + giusti.length;
      fuori.forEach(function (g) { arriva(g, pF); });
      P.spar.ids = ids(giusti);
      sp = { tipo: "fuori", ids: ids(fuori), restano: ids(giusti) };
    }
    return { risultati: risultati, arrivi: arrivi, spar: sp, fine: !P.spar && finitiL(P) >= podioL(P.giocatori.length) };
  }
  // la classifica: prima chi ha finito (il suo posto), poi gli altri per carte messe bene (stesse carte = stesso posto)
  function classificaL(giocatori) {
    var nFin = giocatori.filter(function (g) { return g.fin > 0; }).length;
    var ord = giocatori.slice().sort(function (a, b) { return (a.fin || 99) - (b.fin || 99) || (b.ok || 0) - (a.ok || 0); });
    return ord.map(function (g) {
      var pos = g.fin > 0 ? g.fin : 1 + nFin + giocatori.filter(function (q) { return !(q.fin > 0) && (q.ok || 0) > (g.ok || 0); }).length;
      return { id: g.id, nome: g.nome, punti: g.ok || 0, fin: g.fin || 0, omino: g.omino || null, pos: pos };
    });
  }
  // per i trofei (che contano i punti): chi è più in alto ha "più punti"
  function perTrofei(cl) { return (cl || []).map(function (r) { return { id: r.id, nome: r.nome, punti: -r.pos }; }); }
  function carteTx(n) { return n === 1 ? "1 carta" : fmtN(n) + " carte"; }
  // "🥇", "🥈", "🥉", "4°"
  function medaglia(pos) { return MEDAGLIE[pos - 1] || pos + "°"; }
  // "🥇 1°", "🥈 2°", "4°" (il numero una volta sola)
  function postoL(pos) { return MEDAGLIE[pos - 1] ? MEDAGLIE[pos - 1] + " " + pos + "°" : pos + "°"; }
  // le carte messe bene da leggere: mai più di quelle per vincere. Chi è arrivato a vinci e non ha ancora finito è nello spareggio
  // (lì si va oltre): per lui «10/10 ⚔️»
  function okVista(ok, vinci) { return Math.min(ok || 0, vinci); }
  function inSparL(g, vinci) { return !(g.fin > 0) && (g.ok || 0) >= vinci; }
  function contaL(g, vinci) { return fmtN(okVista(g.ok, vinci)) + "/" + vinci + (inSparL(g, vinci) ? " ⚔️" : ""); }
  function suL(g, vinci) { return fmtN(okVista(g.ok, vinci)) + " su " + vinci + (inSparL(g, vinci) ? " ⚔️" : ""); }
  // sul display del leggio: le carte messe bene (mai più di vinci, S.vinciL), o la medaglia di chi ha finito
  function leggioL(S, i, g, delta) {
    if (!S.L[i]) return;
    if (g.fin > 0) ST.testoLeggio(S, i, postoL(g.fin));
    else {
      if (ST.piatto) S.L[i].dopo = S.vinciL ? "/" + S.vinciL + (inSparL(g, S.vinciL) ? " ⚔️" : "") : "";   // (📺 senza studio: «3/5» sul punteggio in alto)
      puntiLeggio(S, i, S.vinciL ? okVista(g.ok, S.vinciL) : g.ok || 0, delta || 0);
    }
  }
  function leggiiL(S, giocatori) { giocatori.forEach(function (g, i) { leggioL(S, i, g, 0); }); }
  // "Paky, Giulia e Luca"
  function nomiDi(giocatori, ids) { return elenco(ids.map(function (id) { var g = giocatori.filter(function (x) { return x.id === id; })[0]; return g ? g.nome : ""; }).filter(Boolean)); }
  // la scritta di chi è arrivato e dello spareggio (dopo il risultato): [testo, sotto, icona, id di chi si vede]
  function annunciL(es, giocatori, vinci) {
    var out = [], perPosto = {};
    (es.arrivi || []).forEach(function (a) { (perPosto[a.posto] = perPosto[a.posto] || []).push(a.id); });
    Object.keys(perPosto).sort(function (a, b) { return a - b; }).forEach(function (p) {
      var l = perPosto[p], nm = nomiDi(giocatori, l); p = +p;
      if (p === 1) out.push(["🏆 " + nm + (l.length > 1 ? " vincono!" : " vince!"), es.spar && es.spar.tipo === "vinto" ? "Spareggio vinto!" : "Primo a " + carteTx(vinci) + "!", "🏆", l.length === 1 ? l[0] : null]);
      else out.push([postoL(p) + " posto: " + nm, l.length > 1 ? "Pari merito" : "Ha finito!", medaglia(p), l.length === 1 ? l[0] : null]);
    });
    var sp = es.spar;
    if (sp && sp.tipo === "inizia") out.push(["⚔️ Spareggio!", nomiDi(giocatori, sp.ids) + " a " + carteTx(vinci) + ": la prossima carta la giocano solo loro", "⚔️", null]);
    else if (sp && sp.tipo === "ancora") out.push(["⚔️ Ancora spareggio!", sp.tutti ? "L'hanno messa giusta tutti: un'altra carta" : "Nessuno l'ha messa giusta: un'altra carta", "⚔️", null]);
    else if (sp && sp.tipo === "fuori") out.push(["⚔️ " + nomiDi(giocatori, sp.ids) + " fuori dallo spareggio", "Restano " + nomiDi(giocatori, sp.restano), "⚔️", null]);
    return out;
  }

  // ---- Niente carte già viste: sul telefono di chi tiene il mazzo (host o telefono solo) restano le carte uscite (60 giorni).
  // Si pescano prima quelle mai viste; quando una categoria è finita, la si ricomincia da capo.
  var VISTE = "sg-tl-viste", VITA_VISTE = 60 * 86400000;
  function leggiViste() {
    try { var v = JSON.parse(localStorage.getItem(VISTE) || "null"); if (v && typeof v === "object") return v; } catch (e) {}
    return {};
  }
  function scriviViste(v) { try { localStorage.setItem(VISTE, JSON.stringify(v)); } catch (e) {} }
  function segnaVista(carta) {
    if (!carta) return;
    var v = leggiViste(); v[chiaveEv(carta)] = Date.now(); scriviViste(v);
  }
  // 👥 (8 dic 2026, il proprietario: cambiando chi ospita tornavano le stesse domande) la memoria delle uscite la scriveva solo chi
  //   tiene la partita: ora ognuno segna quello che vede (anche da ospite), entrando manda le sue ultime VISTE_AMICI (solo le
  //   impronte, poche lettere) e chi tiene la partita pesca prima quello che non ha visto nessuno, poi quello visto solo dagli amici.
  //   Qui la chiave è «categoria|titolo» (i «📸 ricordi» no: non sono nel mazzo). Il mazzo si fa in saletta, prima che arrivino
  //   tutti: quando comincia la partita le carte viste solo dagli amici scendono sotto quelle mai viste (riordinaAmici).
  var VISTE_AMICI = 600, AMICI = {}, N_AMICI = 0, SEGNATE = {};
  function impronta(s) { s = String(s); var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function vistePerJoin() { var v = leggiViste(); return Object.keys(v).sort(function (a, b) { return v[b] - v[a]; }).slice(0, VISTE_AMICI).map(impronta); }
  function prendiViste(m) { if (m && Array.isArray(m.viste)) m.viste.slice(0, VISTE_AMICI).forEach(function (h) { if (typeof h === "string" && h.length <= 8 && !AMICI[h]) { AMICI[h] = 1; N_AMICI++; } }); }
  // (l'ospite: la carta in mano e quelle sulla linea, anche quelle di partenza, come le segna chi tiene il mazzo)
  function segnaVisteOspite(carte) {
    var nuove = (carte || []).filter(function (c) { return c && !c.autore && c.cat && c.cat !== "noi" && typeof c.titolo === "string" && !SEGNATE[c.cat + "|" + c.titolo]; });
    if (!nuove.length) return;
    var v = leggiViste(), ora = Date.now(); nuove.forEach(function (c) { var k = c.cat + "|" + c.titolo; SEGNATE[k] = 1; v[k] = ora; }); scriviViste(v);
  }
  // (si pesca dalla fine: sotto quelle già viste qui, poi quelle viste solo dagli amici, in cima quelle mai viste da nessuno)
  function riordinaAmici(m) {
    if (!N_AMICI || !m || !m.length) return m;
    var v = leggiViste(), propri = [], amici = [], nuove = [];
    m.forEach(function (c) { var k = chiaveEv(c); (v[k] ? propri : AMICI[impronta(k)] ? amici : nuove).push(c); });
    var r = propri.concat(amici, nuove); for (var i = 0; i < r.length; i++) m[i] = r[i];
    return m;
  }
  // il mazzo nuovo: in cima (in fondo all'array: si pesca con pop) quelle mai viste, sotto quelle già viste
  function mazzoNuovo(imp) {
    var tutte = pescaDati(imp), v = leggiViste(), ora = Date.now(), cambiato = false, k;
    for (k in v) if (!(ora - v[k] < VITA_VISTE)) { delete v[k]; cambiato = true; }
    var perCat = {};
    tutte.forEach(function (e) { (perCat[e._cat] = perCat[e._cat] || []).push(e); });
    for (var c in perCat) {   // categoria finita: si ricomincia (le sue carte tornano "mai viste")
      if (perCat[c].every(function (e) { return v[chiaveEv(e)]; })) { perCat[c].forEach(function (e) { delete v[chiaveEv(e)]; }); cambiato = true; }
    }
    if (cambiato) scriviViste(v);
    var nuove = [], viste = [];
    tutte.forEach(function (e) { (v[chiaveEv(e)] ? viste : nuove).push(e); });
    viste.sort(function (a, b) { return v[chiaveEv(b)] - v[chiaveEv(a)]; });   // le più vecchie più in alto
    return viste.concat(mischiaArr(nuove));
  }

  // ---- «📸 I nostri ricordi»: fatti del gruppo con l'anno ("2019|Il viaggio a Ibiza"), sul profilo di chi li scrive ----
  var LISTA_RIC = "timeline-ricordi", RIC_LOCALE = "sg-tl-ricordi";
  function pulisciRicordo(s) {
    var p = String(s || "").split("|"), anno = parseInt(p[0], 10), tit = p.slice(1).join("|").replace(/\s+/g, " ").trim();
    var ora = new Date().getFullYear();
    if (!(anno >= ANNO_RICORDI && anno <= ora) || tit.length < 3) return null;
    return anno + "|" + tit.slice(0, LUNGO_RICORDO);
  }
  function leggiRicordi(lista) {
    var out = [], visti = {};
    (Array.isArray(lista) ? lista : []).forEach(function (s) {
      var r = pulisciRicordo(s); if (!r || out.length >= MAX_RICORDI) return;
      var k = r.split("|").slice(1).join("|").toLowerCase(); if (visti[k]) return;
      visti[k] = 1; out.push(r);
    });
    return out;
  }
  function mieiRicordi() {
    var l = null;
    try { if (window.SG && SG.listaProfilo && window.SGNube && SGNube.profilo && SGNube.profilo()) l = SG.listaProfilo(LISTA_RIC); } catch (e) {}
    if (!l || !l.length) { try { var x = JSON.parse(localStorage.getItem(RIC_LOCALE) || "null"); if (Array.isArray(x) && (!l || !l.length)) l = x; } catch (e) {} }
    return leggiRicordi(l || []);
  }
  function salvaRicordi(lista) {
    lista = leggiRicordi(lista);
    try { if (window.SG && SG.salvaListaProfilo && window.SGNube && SGNube.profilo && SGNube.profilo()) SG.salvaListaProfilo(LISTA_RIC, lista.slice()); } catch (e) {}
    try { localStorage.setItem(RIC_LOCALE, JSON.stringify(lista)); } catch (e) {}
    return lista;
  }
  // da "2019|Il viaggio a Ibiza" a una carta della partita (categoria "Noi")
  function cartaRicordo(s, autoreId, autoreNome) {
    var p = String(s).split("|");
    return { anno: parseInt(p[0], 10), titolo: p.slice(1).join("|"), fatto: autoreNome ? "📸 Un ricordo di " + autoreNome : "📸 Un vostro ricordo",
      _cat: "noi", autore: autoreId || null, autoreNome: autoreNome || null };
  }
  // i ricordi entrano nel mazzo: al massimo una carta su 3 di quelle che si giocheranno, sparse (prima quelle mai viste)
  function mescolaRicordi(mazzo, ricordi, quante) {
    if (!ricordi || !ricordi.length || quante < 1) return mazzo;
    var v = leggiViste(), nuovi = [], visti = [];
    mischiaArr(ricordi).forEach(function (r) { (v[chiaveEv(r)] ? visti : nuovi).push(r); });
    var n = Math.min(ricordi.length, Math.max(1, Math.round(quante / 3)));
    var scelti = nuovi.concat(visti).slice(0, n);
    var resto = Math.max(0, quante - scelti.length);
    var cima = mazzo.splice(Math.max(0, mazzo.length - resto), resto);
    return mazzo.concat(mischiaArr(cima.concat(scelti)));
  }
  function testoBtnRicordi(miei, gruppo) {
    var t = "📸 I nostri ricordi";
    if (gruppo != null && gruppo > 0) t += ": " + fmtN(gruppo);
    else if (miei) t += " · " + (miei === 1 ? "1 tuo" : fmtN(miei) + " tuoi");
    else t += " · scrivine uno ✍️";
    return t;
  }
  // il foglio per scriverli: "Il viaggio a Ibiza" + 2019 → ➕; ognuno con la sua ✕. opz: { telefono, dopo(lista), vivo() }
  function foglioRicordi(el, opz) {
    if (document.querySelector(".sl-velo")) return;
    var lista = mieiRicordi(), velo, tic, ora = new Date().getFullYear();
    function chiudi() { clearInterval(tic); if (velo.parentNode) velo.parentNode.removeChild(velo); }
    var tit = el("input", { type: "text", class: "link-campo t", maxlength: String(LUNGO_RICORDO), placeholder: "Il viaggio a Ibiza", autocomplete: "off", enterkeyhint: "next" });
    var an = el("input", { type: "text", class: "link-campo a", inputmode: "numeric", maxlength: "4", placeholder: String(ora - 3), autocomplete: "off", enterkeyhint: "done" });
    var esito = el("p", { class: "modulo-nota" }), elenco = el("div", { class: "tl-ric-lista" }), conta = el("p", { class: "modulo-nota" });
    function disegna() {
      while (elenco.firstChild) elenco.removeChild(elenco.firstChild);
      lista.forEach(function (s, i) {
        var p = s.split("|");
        elenco.appendChild(el("div", { class: "tl-ric-voce" }, [ el("b", { text: p[0] }), el("span", { text: p.slice(1).join("|") }),
          el("button", { type: "button", "aria-label": "Cancella", text: "✕", onclick: function () { lista.splice(i, 1); lista = salvaRicordi(lista); disegna(); if (opz.dopo) opz.dopo(lista); } }) ]));
      });
      conta.textContent = lista.length ? (lista.length === 1 ? "1 ricordo" : fmtN(lista.length) + " ricordi") + " (al massimo " + MAX_RICORDI + ")" : "Ancora nessun ricordo.";
    }
    function aggiungi() {
      var a = parseInt(an.value, 10), t = String(tit.value || "").replace(/\s+/g, " ").trim();
      if (t.length < 3) { esito.textContent = "✍️ Scrivi cosa è successo (almeno 3 lettere)."; tit.focus(); return; }
      if (!(a >= ANNO_RICORDI && a <= ora)) { esito.textContent = "📅 Scrivi l'anno (dal " + ANNO_RICORDI + " al " + ora + ")."; an.focus(); return; }
      if (lista.length >= MAX_RICORDI) { esito.textContent = "Ne hai già " + MAX_RICORDI + ": cancellane uno con la ✕."; return; }
      var r = pulisciRicordo(a + "|" + t);
      if (!r) return;
      if (lista.some(function (x) { return x.split("|").slice(1).join("|").toLowerCase() === r.split("|").slice(1).join("|").toLowerCase(); })) { esito.textContent = "Questo c'è già."; return; }
      lista.unshift(r); lista = salvaRicordi(lista);
      tit.value = ""; an.value = ""; esito.textContent = "✅ Aggiunto: diventa una carta della partita!";
      try { if (navigator.vibrate) navigator.vibrate(15); } catch (e) {}
      disegna(); if (opz.dopo) opz.dopo(lista);
      tit.focus();
    }
    tit.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); an.focus(); } });
    an.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); aggiungi(); } });
    velo = el("div", { class: "sl-velo tl-ric-velo", onclick: function (e) { if (e.target === velo) chiudi(); } }, [
      el("div", { class: "sl-foglio" }, [
        el("div", { class: "sl-foglio-testa" }, [ el("b", { text: "📸 I nostri ricordi" }), el("button", { class: "sl-foglio-x", "aria-label": "Chiudi", text: "✕", onclick: chiudi }) ]),
        el("div", { class: "sl-foglio-corpo" }, [
          el("p", { class: "modulo-nota", text: opz.telefono
            ? "Fatti del vostro gruppo con l'anno («La prima asta del fanta», 2021). Diventano carte della partita, mescolate alle altre. 🤫 Chi scrive non li fa vedere!"
            : "Fatti del vostro gruppo con l'anno («Il viaggio a Ibiza», 2019). Diventano carte della partita: il tuo non lo giochi tu, lo giocano gli altri. Restano sul tuo profilo per le prossime sere." }),
          el("div", { class: "tl-ric-form" }, [ tit, an, el("button", { class: "btn btn-primario btn-piccolo", type: "button", text: "➕", "aria-label": "Aggiungi", onclick: aggiungi }) ]),
          esito, conta, elenco ]),
        el("button", { class: "btn btn-primario", text: "👍 Fatto", onclick: chiudi })
      ])
    ]);
    document.body.appendChild(velo);
    disegna();
    // la saletta se ne va (la partita parte): il foglio si chiude da solo
    if (opz.vivo) tic = setInterval(function () { if (!opz.vivo()) chiudi(); }, 400);
  }
  // a turno: il tuo ricordo non lo giochi tu (lo sai già): si scambia con la prima carta sotto che non è tua
  function evitaAutore(mazzo, id) {
    var top = mazzo.length - 1; if (top < 0 || !id || !mazzo[top] || mazzo[top].autore !== id) return;
    for (var j = top - 1; j >= Math.max(0, top - 30); j--) if (mazzo[j].autore !== id) { var x = mazzo[j]; mazzo[j] = mazzo[top]; mazzo[top] = x; return; }
  }

  // ---- Colori e icone delle categorie, avatar dei giocatori ----
  var COL_CAT = { storia: ["#f2a93b", "#9a560b"], calcio: ["#2fc071", "#0f6a3d"], cinema: ["#ff5b73", "#8e1c3c"],
    invenzioni: ["#48a2ff", "#1d4e9e"], rap: ["#c56bff", "#5b1f8d"],
    musica: ["#ff8a3d", "#a8410c"], tv: ["#36d1c4", "#0d6e66"], giochi: ["#9fd83a", "#41700c"], sport: ["#ff6fb5", "#8a1658"], italia: ["#e8484f", "#1f7a3c"],
    noi: ["#ff7eb6", "#6a2bb8"] };
  function colCat(id) { return COL_CAT[id] || ["#ffca3a", "#9a6b00"]; }
  function infoCat(id) {
    if (id === "noi") return { icona: "📸", nome: "I nostri ricordi" };
    var c = (window.SG_CATEGORIE || []).filter(function (x) { return x.id === id; })[0];
    return c ? { icona: c.icona || "📜", nome: c.nome } : { icona: "📜", nome: "Avvenimento" };
  }
  function stileCat(id) { var c = colCat(id); return "--c1:" + c[0] + ";--c2:" + c[1]; }

  // ---- Memoria tra un ridisegno e l'altro (online si ridisegna a ogni novità) ----
  // così la linea non torna in cima e il punto scelto resta scelto
  var memScroll = { k: null, top: 0 }, memSel = { k: null, gap: null }, memAnno = { k: null, v: null };
  function chiaveCarta(carta) { return carta ? carta.titolo : ""; }

  // La carta da piazzare
  // ---- Le foto vere delle carte (data/linea-foto.js: da Wikimedia Commons, foto libere guardate a occhio, 26 ott 2026) ----
  // "cat|titolo" → "percorso su Commons|larghezza dell'originale". Una misura sola (330 px, una di quelle fisse di Wikimedia):
  // la stessa foto serve alla carta in mano e alla linea, e il telefono la scarica una volta. Senza foto la carta resta com'era
  var COMMONS = "https://upload.wikimedia.org/wikipedia/commons/", FOTO_PX = 330, PRESE = {};
  function urlFoto(ev) {
    var f = ev && ev.titolo && (window.SG_TL_FOTO || {})[(ev._cat || ev.cat || "") + "|" + ev.titolo];
    if (!f) return null;
    var s = String(f).split("|"), path = s[0], w = +s[1] || 0, nome = path.split("/").pop();
    if (!/^[0-9a-f]\/[0-9a-f]{2}\/./.test(path)) return null;
    var enc = path.split("/").map(encodeURIComponent).join("/");
    return w && w <= FOTO_PX ? COMMONS + enc : COMMONS + "thumb/" + enc + "/" + FOTO_PX + "px-" + encodeURIComponent(nome);
  }
  // si scarica prima (la carta di adesso e quella dopo), così quando la carta compare la foto c'è già
  function precaricaFoto(ev) { var u = urlFoto(ev); if (u && !PRESE[u]) { PRESE[u] = new Image(); PRESE[u].src = u; } }
  // la foto (o niente); se non arriva si toglie e la carta resta solo scritta
  function nodoFoto(el, ev, cls) {
    var u = urlFoto(ev); if (!u) return null;
    var im = el("img", { class: cls, alt: "", draggable: "false", decoding: "async" });
    im.onerror = function () { var p = im.parentNode; if (p) { p.removeChild(im); p.classList.remove("con-foto"); } };
    im.src = u;
    return im;
  }
  // cambia: la funzione del tasto «🔄 Cambia» (una volta a partita, al proprio turno), o niente
  // doppio: l'ultima carta, che vale doppio («🔥 ×2» accanto ai ????: prima lo diceva una riga in alto)
  function nodoCartaMano(el, carta, occhiello, cambia, doppio) {
    var cat = carta._cat || carta.cat, ic = infoCat(cat), ft = nodoFoto(el, { cat: cat, titolo: carta.titolo }, "ft");
    // 📖 16 nov 2026 (il proprietario): la spiegazione si legge PRIMA di scegliere il posto (le spiegazioni non svelano l'anno:
    // controllate tutte). Online la carta viaggia senza: ogni telefono la prende dalle sue carte (fattoDi)
    var ds = cat === "noi" || !carta.titolo ? "" : fattoDi({ titolo: carta.titolo, cat: cat, fatto: carta.fatto });
    return el("div", { class: "tl-mano" + (ft ? " con-foto" : "") + (cambia ? " con-cambia" : "") + (ds ? " con-desc" : "") + (doppio ? " con-x2" : ""), style: stileCat(cat) }, [
      ft,
      el("div", { class: "fil", text: ic.icona }),
      el("div", { class: "alto" }, [
        el("div", { class: "testa" }, [ el("span", { class: "cat" }, [ ic.icona, el("span", { class: "cn", text: " " + ic.nome }) ]),
          doppio ? el("span", { class: "x2", text: "🔥 ×2", title: "Ultima carta: vale doppio" }) : null,
          cambia ? el("button", { class: "cambia", type: "button", text: "🔄 Cambia", "aria-label": "Cambia carta (una volta a partita)",
            onclick: function (e) { e.currentTarget.disabled = true; cambia(); } }) : null,
          el("span", { class: "anno", text: "????" }) ]),
        el("div", { class: "tit", text: carta.titolo }) ]),
      ds ? el("div", { class: "desc", text: ds }) : null,
      cat === "noi" ? el("div", { class: "tl-ricordo", text: carta.autoreNome ? "📸 Un ricordo di " + carta.autoreNome : "📸 Un vostro ricordo" }) : null
    ]);
  }
  // Un avvenimento sulla linea (tent = messo lì per prova, anno ancora segreto; chi = la riga "📍 L'ha messa qui Paky")
  function nodoEvento(el, ev, tent, cls, chi) {
    var cat = ev._cat || ev.cat, ic = infoCat(cat);
    var nodo = el("div", { class: "tl-ev" + (tent ? " tent" : "") + (cls ? " " + cls : ""), style: stileCat(cat) }, [
      tent || ev.anno >= 0 ? el("span", { class: "anno", text: tent ? "?" : annoTesto(ev.anno) })
        : el("span", { class: "anno ac" }, [ document.createTextNode(String(Math.abs(ev.anno))), el("small", { text: "a.C." }) ]),
      el("span", { class: "punto" }),
      el("div", { class: "card" }, [
        nodoFoto(el, ev, "ft"),
        el("div", { class: "tit" }, [ el("span", { class: "ic", text: ic.icona }), el("span", { text: ev.titolo }) ]),
        ((!tent || ev.conDesc) && ev.fatto) ? el("div", { class: "desc", text: ev.fatto }) : null,
        chi ? el("div", { class: "chi", text: chi }) : null
      ])
    ]);
    if (!tent) nodo._ev = ev;
    return nodo;
  }
  // 📱 la linea compatta: decisa appena la linea è sullo schermo (prima che si veda: niente lampeggio). Per la stessa schermata
  // (stessa chiave, ridisegnata) resta com'era, così il posto che si stava guardando non si sposta.
  var memComp = { k: null, on: false };
  function compattaSeServe(z, k, scegli) {
    if (orizz()) return;
    if (memComp.k === k && k != null) { if (memComp.on) z.classList.add("tl-compatta"); return; }
    memComp = { k: k, on: false };
    // (la misura vera arriva dopo che la schermata si è sistemata: la barra in basso, la carta in mano. Il ResizeObserver
    //  risponde dopo il calcolo delle misure e PRIMA del disegno: il cambio non si vede mai)
    if (typeof ResizeObserver === "undefined") return;
    var t0 = Date.now(), ro = new ResizeObserver(function () {
      if (!z.isConnected || Date.now() - t0 > 4000) { ro.disconnect(); return; }
      if (z.clientHeight < 120 || memComp.k !== k) return;
      var asse = z.querySelector(".tl-asse"), cs = getComputedStyle(z);   // (la linea corta sta al centro: scrollHeight = altezza del riquadro; conta l'asse)
      var serve = (asse ? asse.offsetHeight : z.scrollHeight) + (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
      var su = serve > z.clientHeight + 2;   // (solo le carte che ci sono: la carta che si apre al tocco del posto si vede scorrendo, come prima)
      if (su && !memComp.on) { memComp.on = true; z.classList.add("tl-compatta"); ro.disconnect(); }
    });
    ro.observe(z); ro.observe(z.firstChild || z);
  }
  // toccando una carta piccola: foto grande, anno, titolo e spiegazione; si chiude toccando ovunque (o ✕, o «indietro»)
  function zoomCarta(el, ev, z) {
    var cat = ev._cat || ev.cat, ic = infoCat(cat), ds = cat === "noi" ? "" : fattoDi({ titolo: ev.titolo, cat: cat, fatto: ev.fatto });
    var fg = el("div", { class: "tl-zoom sg-dal-gioco fig-si", role: "dialog" }), iv = null, chiudi = function () { clearInterval(iv); if (fg.parentNode) fg.parentNode.removeChild(fg); };
    iv = setInterval(function () { if (!z || !z.isConnected) chiudi(); }, 250);   // (la partita va avanti: la carta grande si chiude da sola)
    fg.appendChild(el("div", { class: "in", style: stileCat(cat) }, [
      el("button", { class: "x", type: "button", "aria-label": "Chiudi", text: "✕" }),
      nodoFoto(el, ev, "fz"),
      el("span", { class: "an", text: annoTesto(ev.anno) }),
      el("div", { class: "tz", text: ic.icona + " " + ev.titolo }),
      ds ? el("div", { class: "dz", text: ds }) : null
    ]));
    fg.addEventListener("click", chiudi);
    document.body.appendChild(fg);
    try { if (navigator.vibrate) navigator.vibrate(12); } catch (e) {}
  }
  function toccaCompatta(el, z) {
    z.addEventListener("click", function (e) {
      if (!z.classList.contains("tl-compatta")) return;
      var c = e.target.closest && e.target.closest(".tl-ev"); if (!c || !c._ev || c.closest(".tl-slot")) return;
      zoomCarta(el, c._ev, z);
    });
  }
  // La linea del tempo verticale.
  //  opts.scegli(gap)  -> mostra i punti "metti qui"; toccarne uno ci mette la carta (fantasma)
  //  opts.tent         -> la carta messa per prova in quel punto (✋ si ruba); con scegli: lì niente "metti qui"
  //  opts.tentChi      -> sotto la carta messa per prova: chi l'ha messa lì
  //  opts.fantChi      -> sotto il fantasma: "✋ Secondo te va qui" (il fantasma di chi ruba è rosso)
  //  opts.marca        -> false: toccare un punto non ci mette il fantasma (✋ sullo stesso telefono: il punto dice chi ruba)
  //  opts.carta        -> la carta in gioco (per il fantasma)
  //  opts.sel          -> punto già scelto (dopo un ridisegno)
  //  opts.nuovo        -> titolo dell'avvenimento appena entrato (si illumina)
  // Restituisce l'asse; asse.slots = i punti (per aggiornarli senza ridisegnare)
  function nodoLinea(el, linea, opts) {
    opts = opts || {};
    var asse = el("div", { class: "tl-asse" }), slots = [], marca = opts.marca !== false;
    var fantasma = opts.carta ? { titolo: opts.carta.titolo, cat: opts.carta._cat || opts.carta.cat } : null;
    function slot(i) {
      var lab = etichettaSlot(linea, i);
      var b = el("button", { class: "tl-slot", onclick: function () {
        if (marca) { slots.forEach(function (x) { if (x) x.classList.remove("sel"); }); b.classList.add("sel"); }
        try { if (navigator.vibrate) navigator.vibrate(12); } catch (e) {}
        opts.scegli(i);
      } }, [ el("span", { class: "piu", text: "+" }), el("span", { class: "lab", text: lab }),
        fantasma && marca ? nodoEvento(el, fantasma, true, "fant" + (opts.fantChi ? " ruba" : ""), opts.fantChi || null) : null ]);
      if (marca && opts.sel === i) b.classList.add("sel");
      slots[i] = b; return b;
    }
    // il posto i (prima della carta i): la carta messa per prova, o il punto da toccare
    function posto(i) {
      // (28 nov 2026: quando la carta è già sulla linea, «📍 L'ha messa qui», la carta in mano in alto non c'è più: era la stessa
      //  carta due volte. La spiegazione allora sta qui, sulla carta della linea)
      if (opts.tent === i && fantasma) asse.appendChild(nodoEvento(el, opts.descTent ? { titolo: fantasma.titolo, cat: fantasma.cat, conDesc: true,
        fatto: fantasma.cat === "noi" ? (opts.carta.autoreNome ? "📸 Un ricordo di " + opts.carta.autoreNome : "📸 Un vostro ricordo")
          : fattoDi({ titolo: opts.carta.titolo, cat: fantasma.cat, fatto: opts.carta.fatto }) } : fantasma, true, null, opts.tentChi || null));
      else if (opts.scegli) asse.appendChild(slot(i));
    }
    linea.forEach(function (ev, i) {
      posto(i);
      asse.appendChild(nodoEvento(el, ev, false, opts.nuovo && ev.titolo === opts.nuovo ? "nuovo" : ""));
    });
    posto(linea.length);
    asse.slots = slots;
    return asse;
  }
  // Classifica sempre visibile in cima: avatar + punti, chi gioca illuminato
  function nodoTop(el, giocatori, correnteId) {
    var ord = giocatori.slice().sort(function (a, b) { return b.punti - a.punti; });
    var top = el("div", { class: "tl-hud" });
    ord.forEach(function (g) {
      var turno = correnteId != null && (g.id != null ? g.id === correnteId : g.nome === correnteId);
      // (g.testo: al posto dei punti, es. «🧍 Ognuno la sua linea»: "3/10" o la medaglia di chi ha finito)
      top.appendChild(el("div", { class: "tl-pl" + (g._me ? " me" : "") + (turno ? " turno" : "") + (g.via ? " via" : ""), "data-id": g.id != null ? String(g.id) : null }, [
        el("span", { class: "av", html: avatarDi(g) }),
        el("div", {}, [ el("div", { class: "n", text: (g.via ? "💤 " : "") + g.nome }), el("div", { class: "p", text: g.testo != null ? g.testo : fmtN(g.punti) }) ])
      ]));
    });
    return top;
  }
  // Barra tempo. rimastiMs/totaliMs; onScaduto solo dove serve (telefono singolo / host)
  function barraTimer(el, rimastiMs, totaliMs, onScaduto) {
    var wrap = el("div", { class: "tl-timer" + (rimastiMs <= 8000 ? " poco" : "") });
    var fill = el("div", { class: "tl-timer-fill" });
    wrap.appendChild(fill);
    var frac = Math.max(0, Math.min(1, rimastiMs / totaliMs));
    // la barra si accorcia con una scala: la muove la scheda grafica, niente ridisegni a ogni fotogramma (neanche mentre la telecamera si muove)
    fill.style.transform = "scaleX(" + frac.toFixed(4) + ")";
    var anim = null;
    try { if (fill.animate && rimastiMs > 0) anim = fill.animate([{ transform: "scaleX(" + frac.toFixed(4) + ")" }, { transform: "scaleX(0)" }], { duration: rimastiMs, easing: "linear", fill: "forwards" }); } catch (e) {}
    // gli ultimi 8 secondi la barra diventa rossa
    var toPoco = rimastiMs > 8000 ? setTimeout(function () { wrap.classList.add("poco"); }, rimastiMs - 8000) : null;
    if (onScaduto && rimastiMs > 0) wrap._to = setTimeout(onScaduto, rimastiMs);
    else if (onScaduto) onScaduto();
    wrap._stop = function () { if (wrap._to) clearTimeout(wrap._to); if (toPoco) clearTimeout(toPoco); if (anim) try { anim.pause(); } catch (e) {} };
    return wrap;
  }
  // «📅 Dimmi l'anno»: [−10] [−1] [anno] [+1] [+10] e sotto il cursore per i salti lunghi (con la riga «unita», quella di
  // partenza dal 29 nov 2026, solo [−1] [anno] [+1] e il tasto).
  // 29 nov 2026 (idea del proprietario): scelto il posto, nella casella c'è già un anno di partenza, spento come un suggerimento:
  // il punto medio del posto (tra il 1940 e il 1950: 1945); nel posto aperto da un lato l'anno della carta vicina spostato di 1
  // verso quel lato («Prima del 1922»: 1921). NON è una risposta: vale solo se si tocca +1 o −1 (si parte da lì) o si scrive
  // l'anno; se no niente anno, come prima (chi non tocca niente non prende il bonus per fortuna). L'anno resta sempre dentro il
  // posto scelto. Tenendo premuto +1 o −1 l'anno corre sempre più veloce (i posti larghi, «tra il 776 a.C. e il 1922»); toccando
  // la casella si scrive con la tastiera dei numeri.
  // opz: { lo, hi, valore, spento, segnaposto, segni, onCambia(v) }. Restituisce il nodo con .imposta(lo, hi), .valore(), .accendi(si)
  function selettoreAnno(el, opz) {
    var lo = opz.lo, hi = opz.hi, val = null, verso = opz.verso || null;
    var box = el("div", { class: "tl-anno" + (opz.spento ? " spento" : "") });
    var inp = el("input", { class: "v", type: "text", inputmode: "numeric", maxlength: "9", autocomplete: "off", placeholder: opz.segnaposto || (opz.segni ? opz.segni[0] : "📅 L'anno? (facoltativo)"), "aria-label": "Anno" });
    var sl = el("input", { class: "sl", type: "range", step: "1", "aria-label": "Scorri gli anni" });
    // dove parte il cursore (l'anno non è ancora detto): a metà; prima della prima carta vicino a lei, dopo l'ultima vicino a lei
    function inizio() {
      if (hi - lo > 120 && verso === "giu") return Math.max(lo, hi - 20);
      if (hi - lo > 120 && verso === "su") return Math.min(hi, lo + 10);
      return Math.round((lo + hi) / 2);
    }
    // l'anno di partenza della casella (il suggerimento): il punto medio del posto, o la carta vicina ± 1 nel posto aperto
    function partenza() {
      if (verso === "giu") return Math.max(lo, hi - 1);
      if (verso === "su") return Math.min(hi, lo + 1);
      return Math.round((lo + hi) / 2);
    }
    // con il posto scelto e l'anno non ancora detto, la casella mostra la partenza, spenta (è solo la scritta di sfondo)
    var rimisura = null;
    function aggSugg() {
      var on = val == null && !box.classList.contains("spento");
      box.classList.toggle("sugg", on);
      if (on) { var tx = annoTesto(partenza()); if (inp.placeholder !== tx) inp.placeholder = tx; }
      else if (rimisura) rimisura();
      else { var ps = opz.segnaposto || (opz.segni ? opz.segni[0] : "📅 L'anno? (facoltativo)"); if (inp.placeholder !== ps) inp.placeholder = ps; }
    }
    function scriviInp() { var tx = val == null ? "" : annoTesto(val); if (document.activeElement !== inp && inp.value !== tx) inp.value = tx; }
    function metti(v, daCursore) {
      v = Math.max(lo, Math.min(hi, Math.round(v)));
      val = v; box.classList.add("ha");
      if (!daCursore) sl.value = String(v);
      scriviInp(); aggSugg();
      if (opz.onCambia) opz.onCambia(v);
    }
    function imposta(a, b, v) {
      lo = Math.min(a, b); hi = Math.max(a, b); verso = v || null;
      sl.min = String(lo); sl.max = String(hi);
      if (val != null && (val < lo || val > hi)) { val = null; box.classList.remove("ha"); if (opz.onCambia) opz.onCambia(null); }
      sl.value = String(val != null ? val : inizio());
      scriviInp(); aggSugg();
    }
    function leggi(s) {
      s = String(s || "").toLowerCase().replace(/\s+/g, "");
      var ac = /a\.?c/.test(s), n = parseInt(s.replace(/[^\d-]/g, ""), 10);
      if (!isFinite(n)) return null;
      return ac ? -Math.abs(n) : n;
    }
    sl.addEventListener("input", function () { metti(+sl.value, true); });
    inp.addEventListener("focus", function () { if (val != null) inp.value = String(val); try { inp.select(); } catch (e) {} });
    // mentre si scrive: appena l'anno è dentro i limiti vale già (il tasto lo dice)
    inp.addEventListener("input", function () {
      var v = leggi(inp.value);
      if (v != null && v >= lo && v <= hi && v !== val) { val = v; box.classList.add("ha"); sl.value = String(v); aggSugg(); if (opz.onCambia) opz.onCambia(v); }
    });
    inp.addEventListener("blur", function () { var v = leggi(inp.value); if (v != null) metti(v); else scriviInp(); });
    inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); inp.blur(); } });
    // +1 / −1: un tocco = un anno (dalla partenza, se l'anno non è ancora detto). Tenendo premuto l'anno corre: dopo 0,42 s parte,
    // sempre più veloce e a salti sempre più grandi (1, 2, 5, 10, 25, 50 anni), fino al bordo del posto. Niente vibrazione mentre corre
    function tasto(tx, d) {
      var b = el("button", { class: "pa", type: "button", text: tx }), premuto = false, n = 0, tAvvio = null, tPasso = null, finito = 0;
      function passo(salto) { metti((val == null ? partenza() : val) + d * salto); }
      function ferma() { premuto = false; clearTimeout(tAvvio); clearTimeout(tPasso); }
      function corri() {
        if (!premuto || !b.isConnected) return ferma();
        n++;
        passo(n < 12 ? 1 : n < 22 ? 2 : n < 32 ? 5 : n < 42 ? 10 : n < 52 ? 25 : 50);
        if ((d > 0 && val >= hi) || (d < 0 && val <= lo)) return ferma();
        tPasso = setTimeout(corri, Math.max(45, 170 - n * 9));
      }
      b.addEventListener("pointerdown", function (e) {
        if (e.button) return;
        premuto = true; n = 0; finito = 0; passo(1);
        tAvvio = setTimeout(corri, 420);
        try { b.setPointerCapture(e.pointerId); } catch (x) {}
      });
      ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (ev) { b.addEventListener(ev, function () { if (premuto) finito = Date.now(); ferma(); }); });
      // (il click che segue il dito l'ha già fatto pointerdown; quello senza dito, dalla tastiera o dalle prove, fa un passo)
      b.addEventListener("click", function () { if (finito && Date.now() - finito < 600) { finito = 0; return; } passo(1); });
      b.addEventListener("contextmenu", function (e) { e.preventDefault(); });
      return b;
    }
    var m10 = tasto("−10", -10), p10 = tasto("+10", 10), riga = el("div", { class: "riga" }, [ m10, tasto("−1", -1), inp, tasto("+1", 1), p10 ]);
    box.appendChild(riga);
    box.appendChild(sl);
    // la riga «unita» (una proposta, 28 nov 2026): −1, l'anno, +1 e il tasto sulla stessa riga; niente −10, +10 e rotella
    box.unisci = function (nodo) {
      box.classList.add("unita");
      [m10, p10, sl].forEach(function (x) { if (x.parentNode) x.parentNode.removeChild(x); });
      riga.appendChild(nodo);
    };
    imposta(lo, hi, verso);
    if (opz.valore != null) metti(opz.valore);
    box.imposta = imposta;
    // (mentre si scrive: l'anno scritto vale già, senza richiamare onCambia)
    box.valore = function () {
      if (inp.ownerDocument.activeElement === inp) { var v = leggi(inp.value); if (v != null) { val = Math.max(lo, Math.min(hi, Math.round(v))); box.classList.add("ha"); sl.value = String(val); } }
      return val;
    };
    box.accendi = function (si) { box.classList.toggle("spento", !si); aggSugg(); };
    // la scritta nella casella non si taglia mai (16 nov 2026: «L'anno? (facoltativo)» era tagliata): appena la casella è
    // nella pagina si misura e, se non ci sta, si prende la più corta che ci sta (si rifà se cambia la larghezza)
    if (!opz.segnaposto) {
      var SEGNI = opz.segni || ["📅 L'anno? (facoltativo)", "L'anno? (facoltativo)", "📅 L'anno? (se vuoi)", "L'anno? (se vuoi)", "📅 L'anno?", "L'anno?"], cv = null, largo = -1;
      var adatta = function () {
        if (!inp.isConnected || box.classList.contains("sugg")) return;
        var w = inp.clientWidth - 10; if (!(w > 0) || w === largo) return;
        largo = w;
        try {
          var cs = getComputedStyle(inp, "::placeholder"); cv = cv || document.createElement("canvas");
          var c = cv.getContext("2d"); c.font = cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
          var ok = SEGNI.filter(function (s) { return c.measureText(s).width <= w; })[0] || SEGNI[SEGNI.length - 1];
          if (inp.placeholder !== ok) inp.placeholder = ok;
        } catch (e) {}
      };
      rimisura = function () { largo = -1; adatta(); };
      requestAnimationFrame(function () { requestAnimationFrame(adatta); });
      if (window.ResizeObserver) { var ro = new ResizeObserver(function () { if (!inp.isConnected) { ro.disconnect(); return; } requestAnimationFrame(adatta); }); ro.observe(inp); }
    }
    return box;
  }
  // «📆 Scegli tu gli anni»: la linea con due maniglie (dal… al…), più ‹ › per gli aggiustamenti. Gli anni non sono larghi
  // uguali: le carte sono quasi tutte dal 1900 in poi, quindi lì ogni anno ha più spazio, e prima si va a salti
  // (50 anni prima di Cristo, 10 fino al 1500, 5 fino al 1900). SCALA = [da, a, posizione da, posizione a, salto]
  var SCALA = [[ANNO_MIN, 0, 0, 0.12, 50], [0, 1500, 0.12, 0.27, 10], [1500, 1900, 0.27, 0.45, 5], [1900, ANNO_ORA, 0.45, 1, 1]];
  function annoDaPos(p) {
    p = Math.max(0, Math.min(1, p));
    for (var i = 0; i < SCALA.length; i++) {
      var s = SCALA[i];
      if (p <= s[3] || i === SCALA.length - 1) return Math.max(ANNO_MIN, Math.min(ANNO_ORA, Math.round((s[0] + (p - s[2]) / (s[3] - s[2]) * (s[1] - s[0])) / s[4]) * s[4]));
    }
  }
  function posDaAnno(y) {
    for (var i = 0; i < SCALA.length; i++) { var s = SCALA[i]; if (y <= s[1] || i === SCALA.length - 1) return Math.max(0, Math.min(1, s[2] + (y - s[0]) / (s[1] - s[0]) * (s[3] - s[2]))); }
  }
  function saltoAnno(y, verso) { for (var i = 0; i < SCALA.length; i++) if (verso > 0 ? y < SCALA[i][1] : y <= SCALA[i][1]) return SCALA[i][4]; return 1; }
  // dove = le impostazioni (dove.da, dove.a, dove.categorie); restituisce il nodo con .aggiorna() (anche dopo un cambio di categorie)
  function pistaEpoca(el, dove) {
    var box = el("div", { class: "tl-ep" }), conta = el("div", { class: "tl-ep-conta" });
    var pista = el("div", { class: "tl-ep-pista" }), pieno = el("div", { class: "tl-ep-pieno" });
    var man = { da: el("span", { class: "tl-ep-man" }), a: el("span", { class: "tl-ep-man" }) }, val = {}, nome = {};
    pista.appendChild(pieno); pista.appendChild(man.da); pista.appendChild(man.a);
    function testo(k) { var y = dove[k]; return k === "a" && y >= ANNO_ORA ? "oggi" : annoTesto(y); }
    function metti(k, y) {
      y = Math.max(ANNO_MIN, Math.min(ANNO_ORA, y));
      if (k === "da") y = Math.min(y, dove.a); else y = Math.max(y, dove.da);   // (le maniglie non si scavalcano)
      dove[k] = y; aggiorna();
    }
    function riga(k, nome0) {
      val[k] = el("b", { class: "v" }); nome[k] = el("span", { class: "n", text: nome0 });
      return el("div", { class: "tl-ep-val" }, [ nome[k],
        el("button", { class: "pa", type: "button", text: "‹", "aria-label": nome0 + ": prima", onclick: function () { metti(k, dove[k] - saltoAnno(dove[k], -1)); } }), val[k],
        el("button", { class: "pa", type: "button", text: "›", "aria-label": nome0 + ": dopo", onclick: function () { metti(k, dove[k] + saltoAnno(dove[k], 1)); } }) ]);
    }
    function aggiorna() {
      if (dove.da == null) dove.da = ANNO_MIN;
      if (dove.a == null) dove.a = ANNO_ORA;
      var pDa = posDaAnno(dove.da), pA = posDaAnno(dove.a);
      man.da.style.left = (pDa * 100).toFixed(2) + "%"; man.a.style.left = (pA * 100).toFixed(2) + "%";
      pieno.style.left = (pDa * 100).toFixed(2) + "%"; pieno.style.width = ((pA - pDa) * 100).toFixed(2) + "%";
      ["da", "a"].forEach(function (k) { var tx = testo(k); if (val[k].textContent !== tx) val[k].textContent = tx; });
      var na = dove.a >= ANNO_ORA ? "a" : "al"; if (nome.a.textContent !== na) nome.a.textContent = na;   // ("a oggi", "al 1800")
      var n = contaCarte(dove.categorie, [dove.da > ANNO_MIN ? dove.da : null, dove.a < ANNO_ORA ? dove.a : null]);
      var tc = n < EPOCA_MIN ? "⚠️ Solo " + fmtN(n) + (n === 1 ? " carta" : " carte") + ": allarga gli anni (se no si gioca con tutti)" : "📜 " + fmtN(n) + " carte in questi anni";
      if (conta.textContent !== tc) conta.textContent = tc;
      conta.classList.toggle("poche", n < EPOCA_MIN);
    }
    // trascinare: si muove la maniglia più vicina al dito (niente vibrazione: si sta scorrendo)
    var tiro = null;
    function annoDi(e) { var r = pista.getBoundingClientRect(); return annoDaPos((e.clientX - r.left) / Math.max(1, r.width)); }
    pista.addEventListener("pointerdown", function (e) {
      var y = annoDi(e), r = pista.getBoundingClientRect(), x = (e.clientX - r.left) / Math.max(1, r.width);
      tiro = Math.abs(x - posDaAnno(dove.da)) <= Math.abs(x - posDaAnno(dove.a)) ? "da" : "a";
      if (dove.da === dove.a) tiro = y < dove.da ? "da" : "a";
      try { pista.setPointerCapture(e.pointerId); } catch (er) {}
      metti(tiro, y); e.preventDefault();
    });
    pista.addEventListener("pointermove", function (e) { if (tiro) metti(tiro, annoDi(e)); });
    function lascia() { tiro = null; }
    pista.addEventListener("pointerup", lascia); pista.addEventListener("pointercancel", lascia);
    var tacche = el("div", { class: "tl-ep-tacche" });
    [[ANNO_MIN, annoTesto(ANNO_MIN)], [1500, "1500"], [1900, "1900"], [1950, "1950"], [ANNO_ORA, "oggi"]].forEach(function (t, i, l) {
      tacche.appendChild(el("span", { class: i === 0 ? "pri" : i === l.length - 1 ? "ult" : "", text: t[1], style: "left:" + (posDaAnno(t[0]) * 100).toFixed(2) + "%" }));
    });
    box.appendChild(el("div", { class: "tl-ep-righe" }, [ riga("da", "Dal"), riga("a", "al") ]));
    box.appendChild(pista); box.appendChild(tacche); box.appendChild(conta);
    box.aggiorna = aggiorna;
    aggiorna();
    return box;
  }
  // la barra in basso dei comandi: il maxischermo le lascia solo il posto che prende davvero (28 nov 2026, «più spazio alla
  // linea»: prima una barra bassa, una riga sola, teneva sempre 104 px). Se nella barra non si vede niente (il tasto che
  // compare solo dopo aver toccato un posto) la barra resta giù e la linea arriva fino in fondo: i nodi restano lì, pronti
  function barraTL(S, nodi) {
    S.vista.classList.remove("tl-aspetta");
    barra(S, nodi);
    if (!nodi.some(function (n) { return n && !n.classList.contains("tl-nascosto"); })) { viaBarra(S); return; }
    misuraBarra(S); setTimeout(function () { misuraBarra(S); }, 60);
    // (la barra può cambiare altezza da sola: la riga del conto che va a capo, o i tasti dello studio come «📱 Sono Luca ▶»,
    //  che non passano di qui: si rimisura ogni volta, così il posto lasciato alla barra è sempre quello vero)
    if (!S.tlRo && window.ResizeObserver) {
      S.tlRo = new ResizeObserver(function () { if (!S.barraEl.isConnected) { S.tlRo.disconnect(); return; } misuraBarra(S); });
      S.tlRo.observe(S.barraEl);
    }
  }
  function misuraBarra(S) {
    if (!S.barraEl.classList.contains("on")) return;
    var h = S.barraEl.offsetHeight;
    // (con la targhetta di chi guarda in basso resta il posto della targhetta, tranne la barra alta e quella di chi guarda le linee)
    if (S.vista.classList.contains("st-con-targa") && !(h > 120) && !S.barraEl.querySelector(".tl-spia")) { S.vista.classList.remove("tl-alta"); return; }
    var v = Math.max(0, h - 8) + "px";
    if (S.vista.style.getPropertyValue("--tl-barra") !== v) S.vista.style.setProperty("--tl-barra", v);
    S.vista.classList.add("tl-alta");
  }
  // toccato un posto la barra sale col tasto: il posto scelto (con la carta per prova) resta in vista, la linea scorre quanto basta
  function vediScelto(S) {
    var fai = function () {
      var z = S.sch.querySelector(".tl-scroll"), s = z && z.querySelector(".tl-slot.sel"); if (!s) return;
      var zr = z.getBoundingClientRect(), r = s.getBoundingClientRect();
      if (orizz()) { if (r.left < zr.left + 24 || r.right > zr.right - 24) centraLinea(z, s, true); return; }
      if (r.bottom > zr.bottom - 10) z.scrollTop += Math.min(r.bottom - zr.bottom + 14, Math.max(0, r.top - zr.top - 16));
    };
    setTimeout(fai, 80); setTimeout(fai, 360);
  }
  // la riga dell'anno (28 nov 2026: tre proposte sulle foto). "sempre" = come prima, sopra il tasto e spenta finché non si sceglie
  // il posto; "dopo" = compare col tasto, dopo aver toccato il posto; "unita" = sulla stessa riga del tasto, dopo il tocco.
  // 29 nov 2026: il proprietario ha scelto «unita» (−1, l'anno, +1 e «✅ Mettila qui» su una riga; niente −10, +10 né rotella)
  var ANNO_RIGA = "unita";
  function annoRiga() { var v = window.__tlAnnoRiga; return v === "dopo" || v === "unita" || v === "sempre" ? v : ANNO_RIGA; }
  // la barra di chi mette la carta: prima del tocco solo la riga dell'anno (se si vede) e le righe in più; dopo il tocco anche il tasto
  // (o il tasto dentro la riga dell'anno). Restituisce la funzione da chiamare al tocco
  function barraMetti(S, sel, conf, altri) {
    var modo = sel ? annoRiga() : "sempre", fatto = false;
    if (modo === "unita") sel.unisci(conf);
    function metti(dopo) {
      var vedi = dopo || modo === "sempre";
      // (al tocco la barra sale e lo spazio della linea si accorcia: la linea corta, che sta al centro, salirebbe di colpo sotto
      //  il dito; la faccio scivolare su insieme alla barra, solo con transform)
      var asse = dopo && S.sch ? S.sch.querySelector(".tl-scroll>.tl-asse") : null, y0 = asse ? asse.getBoundingClientRect().top : 0;
      if (sel) sel.classList.toggle("tl-nascosto", !vedi);
      conf.classList.toggle("tl-nascosto", !dopo);
      barraTL(S, [modo === "unita" ? null : sel, modo === "unita" ? sel : conf].concat(altri || []));
      if (asse && asse.animate) {
        var d = y0 - asse.getBoundingClientRect().top;
        if (Math.abs(d) > 2) asse.animate([{ transform: "translateY(" + d + "px)" }, { transform: "none" }], { duration: 300, easing: "cubic-bezier(.2,.7,.2,1)" });
      }
    }
    metti(false);
    return function () { if (!fatto) { fatto = true; metti(true); } vediScelto(S); };
  }

  // Il risultato: la carta si gira e svela l'anno, poi i punti e chi ha provato a rubarla
  // es = { giusto, anno, titolo, fatto, cat, nome, delta, scaduto, finito, ladro, ladri, presa, rubate:[{ nome, giusto, delta }] }
  // "Il tuo posto era lontano 12 anni" / "😬 Per un pelo: il tuo posto era lontano 2 anni!"
  // (21 nov 2026, scelta D del proprietario: «Sbagliato di 6 anni!» accanto a «Andava tra il 1985 e il 2000» sembrava dire
  //  il contrario: è di quanto era lontano il POSTO scelto). chi = il nome di chi l'ha messa, se non sei tu
  function testoErrore(n, chi) {
    if (n == null) return "";
    var anni = fmtN(n) + (n === 1 ? " anno" : " anni"), posto = chi ? "il posto di " + chi : "il tuo posto";
    if (n <= PELO) return "😬 Per un pelo: " + posto + " era lontano " + anni + "!";
    return posto.charAt(0).toUpperCase() + posto.slice(1) + " era lontano " + anni;
  }
  // "Giulia", "Giulia e Luca", "Giulia, Luca e Sara"
  function elenco(nomi) { return nomi.length < 2 ? (nomi[0] || "") : nomi.slice(0, -1).join(", ") + " e " + nomi[nomi.length - 1]; }
  // le righe sotto il risultato: l'anno detto da chi giocava e chi ha provato a rubarla senza riuscirci
  // (chi l'ha presa ha la sua scritta grande: «✋ Rubata da Giulia!»). es.rubate = [{ nome, giusto, delta }]
  function righeEsito(el, es) {
    var r = [];
    if (es.detto != null) {
      var b = es.bonusAnno || 0, dd = Math.abs(es.detto - es.anno);
      r.push(el("li", { class: b ? "si" : "" }, [ el("span", { class: "nm", text: "📅 " + es.nome + " diceva " + annoTesto(es.detto) }),
        el("span", { class: "d", text: b ? (dd === 0 ? "🎯 Esatto! +" : "Quasi! +") + fmtN(b) : (es.giusto ? "a " + fmtN(dd) + " anni" : "") }) ]));
    }
    var no = (es.rubate || []).filter(function (x) { return !x.giusto; });
    // (28 dic 2026, un amico del proprietario: «anche quando faceva giusto toglieva i punti»: la riga dice PERCHÉ si perdono 50.
    //  x.pari = due carte dello stesso anno e l'altro posto giusto: 0 punti, deciso dal proprietario il 28 dic 2026)
    function rigaNo(l, testo) {
      if (l.length) r.push(el("li", { class: l[0].pari ? "" : "no" }, [ el("span", { class: "nm", text: "✋ " + testo(elenco(l.map(function (x) { return x.nome; })), l.length > 1) }),
        el("span", { class: "d", text: l[0].pari ? "0 punti" : "−" + fmtN(Math.abs(l[0].delta)) + (l.length > 1 ? " a testa" : "") }) ]));
    }
    rigaNo(no.filter(function (x) { return !x.pari; }), function (chi, tanti) {
      return chi + (tanti ? " volevano" : " voleva") + " rubarla, ma " + (es.giusto ? es.nome + " aveva ragione" : tanti ? "anche i loro posti erano sbagliati" : "anche il suo posto era sbagliato");
    });
    rigaNo(no.filter(function (x) { return x.pari; }), function (chi, tanti) { return "Anche " + (tanti ? "i posti di " + chi + " andavano" : "il posto di " + chi + " andava") + " bene"; });
    return r.length ? el("ul", { class: "tl-righe" }, r) : null;
  }
  // "📍 Andava qui": la carta tra i suoi vicini veri (si illumina un attimo)
  function nodoDove(el, es) {
    if (es.giusto || es.ladro || (!es.prima && !es.dopo)) return null;
    function riga(e, qui) { return el("div", { class: "x" + (qui ? " qui" : ""), style: stileCat(e.cat) }, [ el("b", { text: annoTesto(e.anno) }), el("span", { text: (qui ? "👉 " : "") + e.titolo }) ]); }
    return el("div", { class: "tl-dove" }, [ el("div", { class: "tt", text: "📍 Andava qui" }),
      es.prima ? riga(es.prima) : null, riga({ anno: es.anno, titolo: es.titolo, cat: es.cat }, true), es.dopo ? riga(es.dopo) : null ]);
  }
  // 🎰 LO SVELAMENTO COL CONTATORE (14 dic 2026): la carta del risultato. Quattro rulli di cifre (gli anni con meno di 4 cifre
  // hanno il primo rullo che si ferma VUOTO; gli avanti Cristo prendono «a.C.» solo all'ultima cifra: prima tutto è uguale), il
  // titolo e, sotto, la riga che compare con l'esito («Il tuo posto era lontano 12 anni»). Colore della categoria fino alla fine.
  var SV_STOP = [900, 1400, 1900, 2450], SV_REV = 2600;   // quando si ferma ogni cifra e quando si sa com'è andata (ms dal risultato a schermo)
  var LEGGI = 8000;   // il risultato resta da leggere 8 secondi da quando si è visto (il Cervello, 14 dic 2026: erano 15-22)
  function nodoCarta(el, o) {
    var ic = infoCat(o.cat), s = String(Math.abs(o.anno)), row = el("div", { class: "grande tl-cifre", "aria-hidden": "true" }), cif = [];
    var tx = el("span", { class: "tl-anno-tx" });   // (l'anno scritto, per la lettura dello schermo: solo col verdetto)
    while (s.length < 4) s = " " + s;
    for (var k = 0; k < 4; k++) {
      var r = el("span", { class: "r" });
      for (var d = 0; d < 21; d++) r.appendChild(el("i", { "data-d": String(d % 10) }));   // (la cifra la disegna il CSS: nel testo della pagina niente rulli)
      r.appendChild(el("i", { "data-d": " " }));   // (la casella vuota: il 22° posto)
      r.style.animationDuration = [0.46, 0.52, 0.41, 0.49][k] + "s"; r.style.animationDelay = (-0.11 * (k + 1) * (k + 2)) + "s";
      var c = el("span", { class: "c" }, [ r ]); row.appendChild(c); cif.push({ c: c, r: r, v: s.charAt(k) });
    }
    var ac = o.anno < 0 ? el("span", { class: "ac", text: "a.C." }) : null; if (ac) row.appendChild(ac);
    var box = el("div", { class: "tl-flip tl-conta" + (o.cls ? " " + o.cls : ""), style: stileCat(o.cat) }, [
      el("div", { class: "tl-flip-in" }, [ el("div", { class: "tl-flip-f retro" }, [ row, tx, el("div", { class: "tit", text: ic.icona + " " + o.titolo }),
        o.sotto ? el("div", { class: "err tl-dopo", text: o.sotto }) : null ]) ])
    ]);
    box._cif = cif; box._row = row; box._ac = ac; box._vuota = s.charAt(0) === " "; box._tx = tx; box._anno = o.anno;
    return box;
  }
  // un rullo si ferma: sempre in avanti (verso il basso), con un piccolo rimbalzo; subito = senza movimento (chi rientra)
  function fermaCifra(x, subito) {
    var fs = parseFloat(getComputedStyle(x.r).fontSize) || 50, m = getComputedStyle(x.r).transform, ty = 0;
    if (m && m !== "none") { var p = m.match(/matrix.*\((.+)\)/); if (p) { var v = p[1].split(","); ty = parseFloat(v[v.length === 6 ? 5 : 13]) || 0; } }
    var ora = -ty / fs, i = x.v === " " ? 21 : +x.v;
    if (x.v !== " " && i < ora + 0.4) i += 10;
    x.r.style.transform = "translateY(" + (-ora) + "em)";
    x.c.classList.add("ferma"); if (subito) x.c.classList.add("subito");
    void x.r.offsetWidth;
    x.r.style.transform = "translateY(" + (-i) + "em)";
  }
  // il resto del risultato (nascosto e fermo fino all'esito): compare adesso, con le sue entrate anticipate di quanto aspettavano
  function svelaBox(box) {
    if (!box || !box.classList.contains("tl-sosp")) return;
    [].forEach.call(box.querySelectorAll("*"), function (e) {
      if (e.closest(".tl-flip")) return;
      var cs = getComputedStyle(e); if (!cs.animationName || cs.animationName === "none") return;
      e.style.animationDelay = cs.animationDelay.split(",").map(function (d) { return Math.max(0, parseFloat(d) - 1.1).toFixed(2) + "s"; }).join(",");
    });
    // la carta va al suo posto nel risultato intero scivolando (solo transform), senza salti
    var card = box.querySelector(".tl-flip"), prima = card ? card.getBoundingClientRect().top : 0;
    box.classList.remove("tl-sosp"); if (box._poi) box.classList.add(box._poi);
    if (card) {
      var d = prima - card.getBoundingClientRect().top;
      if (Math.abs(d) > 1) {
        card.style.transition = "none"; card.style.transform = "translateY(" + d + "px)"; void card.offsetWidth;
        card.style.transition = "transform .35s cubic-bezier(.3,1.1,.5,1)"; card.style.transform = "";
      }
    }
  }
  // lo svelamento: le cifre si fermano una alla volta, poi (a SV_REV) il colore, il resto del risultato e i raggi.
  // gia = ms già passati (chi rientra a metà riparte dal punto giusto). Torna quando si sa com'è andata
  function svelaConta(S, box, ok, gia) {
    gia = gia || 0;
    var card = box && box.querySelector(".tl-conta"); if (!card) return Promise.resolve();
    card._cif.forEach(function (x, k) {
      var t = SV_STOP[k] - gia;
      if (t <= 0) fermaCifra(x, true);
      else setTimeout(function () { if (card.isConnected) { fermaCifra(x); FX.tic(); } }, t);
    });
    if (gia < SV_STOP[0]) FX.rullo((SV_REV - gia) / 1000);
    return new Promise(function (fatto) {
      setTimeout(function () {
        // (gli anni con 3 cifre: al centro; con «a.C.» si centra tutto insieme, «509 a.C.», non solo il numero)
        if (card._vuota || card._ac) card._row.style.transform = "translateX(calc(" + (card._vuota ? "-.32em" : "0em") + " - " + (card._ac ? Math.round(card._ac.offsetWidth / 2 + 4) : 0) + "px))";
        if (card._ac) card._ac.classList.add("su");
        if (card._tx) card._tx.textContent = annoTesto(card._anno) + " ";
        card.classList.add(ok ? "ok" : "ko");
        svelaBox(box);
        if (S && S.sch && box.parentNode === S.sch) { var rg = ST.raggi(S, !ok); rg.style.animationDelay = "0s,0s"; S.sch.insertBefore(rg, box); }
        fatto();
      }, Math.max(0, SV_REV - gia));
    });
  }
  // online: chi arriva sul risultato già cominciato (rientra, ricarica) riparte dal punto giusto. Chi lo riceve in tempo ha 0
  function giaPassati(vm) {
    if (!vm || !vm._fino || !vm.durata) return 0;
    var g = vm.durata - (vm._fino - Date.now()) - 700;
    return g > 1500 ? g : 0;
  }
  function nodoEsito(el, es, chi) {
    var ic = infoCat(es.cat), ok = !!es.giusto, preso = !!es.ladro;
    var righe = righeEsito(el, es), dove = nodoDove(el, es);
    var tanti = (dove ? 1 : 0) + (righe ? righe.childNodes.length : 0) + (es.finito ? 1 : 0);
    var delta = Math.abs(es.delta != null ? es.delta : PUNTI);
    var verd = es.scaduto ? "⏰ Tempo scaduto!" : (ok ? "✅ Esatto!" : "❌ Sbagliato");
    // (14 dic 2026: la carta col contatore, sempre della stessa misura; «stretto» e il resto solo dopo l'esito: svelaConta)
    var box = el("div", { class: "tl-esito tl-sosp" }, [
      nodoCarta(el, { anno: es.anno, titolo: es.titolo, cat: es.cat, cls: "media",
        sotto: !ok && es.errore != null && !es.scaduto ? testoErrore(es.errore, es.tuo === false ? es.nome : null) : null }),
      el("div", { class: "tl-reaz-riga" }, [
        chi ? el("span", { class: "tl-reaz", html: avatarDi(chi, ok ? "esulta" : "triste") }) : null,
        el("div", { class: "tl-verdetto " + (ok ? "giusto" : "sbagliato"), text: verd })
      ]),
      el("div", { class: "tl-delta " + (ok ? "su" : delta ? "giu" : "zero"), text: ok ? "+" + fmtN(delta) + " a " + es.nome + (es.doppio ? " 🔥" : "") : delta ? "−" + fmtN(delta) + " a " + es.nome : "Nessun punto a " + es.nome }),   // (sbagliata: 0, 14 dic 2026; «−» solo per le partite di prima)
      preso ? el("div", { class: "tl-delta su", text: "✋ Rubata da " + es.ladro + "! +" + fmtN(es.presa || PUNTI) + (es.ladri > 1 ? " a testa" : "") }) : null,
      dove,
      righe,
      (es.fatto && tanti < 3) ? el("div", { class: "tl-desc-es", text: es.fatto }) : null,
      es.finito ? el("div", { class: "tl-finito", text: "🎉 " + es.nome + " ha finito le sue carte!" }) : null
    ]);
    box._poi = tanti >= 2 ? "stretto" : "";
    return box;
  }

  // (21 nov 2026, scelta G del proprietario: i coriandoli passavano sopra punteggi, nomi e scritte. Ora cadono DENTRO la
  //  schermata e DIETRO quello che c'è scritto: mai sopra i punteggi in alto, i nomi e i tasti)
  function coriandoliDietro(dove) {
    if (!dove || !dove.isConnected) return;
    var prima = document.body.lastElementChild;
    coriandoli();
    var c = document.body.lastElementChild;
    if (!c || c === prima || !c.classList || !c.classList.contains("st-coriandoli")) return;   // («riduci movimento»: niente coriandoli)
    mettiDietro(c, dove);
  }
  function mettiDietro(c, dove) {
    if (getComputedStyle(dove).position === "static") dove.style.position = "relative";
    [].forEach.call(dove.children, function (ch) {
      if (ch.classList.contains("st-raggi") || ch.classList.contains("st-coriandoli")) return;
      var cs = getComputedStyle(ch);
      if (cs.position === "static") { ch.style.position = "relative"; ch.style.zIndex = "1"; } else if (cs.zIndex === "auto") ch.style.zIndex = "1";
    });
    c.classList.add("tl-cor"); dove.insertBefore(c, dove.firstChild);
  }
  // «… vince!» dello studio comune: i suoi coriandoli (dopo 0,45 s, sul body) vanno dietro le scritte come gli altri
  function finaleTL(S, vinc, sotto) {
    var k = 0, iv = setInterval(function () {   // (partono 0,45 s dopo il disegno della faccia: li cerco per 2,5 s)
      if (++k > 25 || (S.vivo && !S.vivo())) { clearInterval(iv); return; }
      [].forEach.call(document.querySelectorAll("body > .st-coriandoli"), function (c) { var dove = S.palcoEl && S.palcoEl.classList.contains("on") ? S.palcoEl : S.sch; if (dove && dove.isConnected) { mettiDietro(c, dove); clearInterval(iv); } });
    }, 100);
    return ST.finale(S, vinc, sotto);
  }
  // Schermata finale: podio con gli avatar, poi tutti in fila (usata da entrambe le modalità)
  // opz (online): { online: true, testoRigioca, nota (per chi non è l'host), esci (chiude anche il collegamento) }
  // Online niente "Cambia gioco" e "La sala" (portano alle schermate dello stesso telefono): l'host ha "Nuova partita
  // (stessi amici)", gli altri aspettano l'host; tutti hanno la fila delle faccine.
  var notaFine = null, NOTA_CHIUSA = "🚪 L'host ha chiuso la stanza.";
  // opz.linee: «🧍 Ognuno la sua linea» (sotto il nome le carte messe bene, non i punti; opz.vinci: mai più di quelle per vincere)
  function schermataFine(t, classifica, rigioca, opz) {
    var el = t.el; opz = opz || {};
    function carteL(r) { return opz.vinci ? okVista(r.punti, opz.vinci) : r.punti; }
    function pt(r, corto) { return opz.linee ? (corto ? fmtN(carteL(r)) + " 🃏" : (r.fin ? "🏁 " : "") + carteTx(carteL(r))) : (corto ? fmtN(r.punti) : fmtN(r.punti) + " punti"); }
    var esci = opz.esci || t.esci;
    [].forEach.call(document.querySelectorAll(".st-coriandoli"), function (c) { if (c.parentNode) c.parentNode.removeChild(c); });   // (quelli del «vince!»: qui cadrebbero sopra il podio)
    var s = t.schermata({ chiara: true, icona: "🏆", titolo: "Classifica finale", sotto: gioco.nome });
    s.classList.add("tl-fine");
    if (classifica.length > 6) s.classList.add("molti");
    var podio = el("div", { class: "tl-podio" }), MED = ["🥇", "🥈", "🥉"];
    [1, 0, 2].forEach(function (p) {
      var r = classifica[p]; if (!r) return;
      var g = el("div", { class: "tl-gradino p" + (p + 1) }, [
        el("div", { class: "fac", html: avatarDi(r) }),
        el("div", { class: "nm", text: r.nome }),
        el("div", { class: "pt", text: pt(r) }),
        el("div", { class: "blocco", text: MED[(r.pos || p + 1) - 1] || MED[p] })   // pari merito: stessa medaglia
      ]);
      g.style.animationDelay = ([0.3, 0.15, 0.45][p]) + "s";
      podio.appendChild(g);
    });
    s._contenuto.appendChild(podio);
    var box = el("div", { class: "tl-fila" });
    classifica.forEach(function (r, i) {
      if (i < 3) return;   // i primi tre sono già sul podio
      var riga = el("div", { class: "tl-riga" }, [
        el("span", { class: "pos", text: (r.pos || i + 1) + "°" }),
        el("span", { class: "fac", html: avatarDi(r) }),
        el("span", { class: "nm", text: r.nome }),
        el("span", { class: "pt", text: pt(r, true) })
      ]);
      riga.style.animationDelay = (0.5 + i * 0.08) + "s";
      box.appendChild(riga);
    });
    if (box.childNodes.length) s._contenuto.appendChild(box);
    // (23 dic 2026) i nomi lunghi sempre interi, mai coi puntini
    [0, 70, 420].forEach(function (ms) { setTimeout(function () { if (window.SGCuore && SGCuore.nomeIntero) [].forEach.call(s.querySelectorAll(".tl-podio .nm,.tl-riga .nm"), function (n) { SGCuore.nomeIntero(n, 11); }); }, ms); });
    notaFine = null;
    // online: i tasti di fine uguali per tutti (opz.tf), se li disegna il core: allora niente tasti nostri né "Aspetta l'host"
    // (la nota resta nascosta: serve solo se l'host chiude la stanza)
    var comuni = !!(opz.online && opz.tf && t.tastiFine && t.tastiFine(s._piede, opz.tf));
    var testoNota = comuni ? (opz.chiusa ? NOTA_CHIUSA : "") : opz.nota;
    if (testoNota || (comuni && !opz.tf.host)) s._contenuto.appendChild(notaFine = el("p", { class: "modulo-nota tl-nota-fine", text: testoNota || "" }));
    if (notaFine && !testoNota) notaFine.hidden = true;
    var targa = opz.online && conTarga(t);   // chi guarda soltanto: faccine e uscita le dà la targhetta del core
    var fa = opz.online && !targa && t.faccine ? t.faccine() : null;   // online: le faccine, mentre si guarda la classifica
    if (fa) { fa.classList.add("tl-faccine"); s._contenuto.appendChild(fa); }
    if (!targa) FX.vittoria();   // (chi guarda non ha vinto niente: niente fanfara)
    setTimeout(function () { coriandoliDietro(s); }, 300);
    // (14 dic 2026) anche quelli che arrivano dopo (il «vince!» appena finito) vanno DIETRO il titolo e il podio, mai sopra
    var kc = 0, ivc = setInterval(function () {
      if (++kc > 30 || !s.isConnected && kc > 5) { clearInterval(ivc); return; }
      if (s.isConnected) [].forEach.call(document.querySelectorAll("body > .st-coriandoli"), function (c) { mettiDietro(c, s); });
    }, 100);
    if (targa) s.classList.add("tl-con-targa");
    if (comuni || targa) { t.mostra(s); return; }
    if (rigioca) s._piede.appendChild(el("button", { class: "btn btn-primario", text: opz.testoRigioca || "↻ Rigioca", onclick: function () { (t.rigiocaRegole && t.rigiocaRegole()) || rigioca(); } }));   // (22 nov 2026: sullo stesso telefono prima le regole di prima)
    if (opz.online) {
      s._piede.appendChild(el("button", { class: "btn btn-fantasma", text: "🏠 Esci", onclick: function () { esci(); } }));
    } else {
      var azioni = el("div", { class: "home-azioni" });
      azioni.appendChild(el("button", { class: "azione", text: "🎮 Cambia gioco", onclick: function () { SG.cambiaGioco(); } }));
      azioni.appendChild(el("button", { class: "azione", text: "👥 La sala", onclick: function () { SG.sala(); } }));
      azioni.appendChild(el("button", { class: "azione", text: "🏠 Home", onclick: function () { esci(); } }));
      s._piede.appendChild(azioni);
    }
    t.mostra(s);
  }



  // ---------- il gioco sul maxischermo ----------
  // o: { giocatori, turnoId, stato, sotto, rimMs, onScaduto, carta, linea, scegli, sel, tent, tentChi, fantChi, marca, nuovo, chiave }
  // restituisce l'asse della linea (asse.slots: i punti da toccare)
  // 🖥️ sul computer la linea scorre in ORIZZONTALE, da sinistra a destra (7 dic 2026, il proprietario: «sul computer la linea al
  // posto di scorrere in verticale scorre in orizzontale»). Il disegno lo fa il blocco «🖥️ SUL COMPUTER» qui sopra (stessa domanda
  // di SG.computer()); qui solo lo scorrimento: la carta messa portata al centro, e la rotellina del mouse che va a destra e a sinistra
  function orizz() { return pcLargo() && !!(window.SG && SG.computer && SG.computer()); }
  // 🖼️ lo sfondo della linea larga sul computer (8 dic 2026: un'immagine ferma fatta con Gemini, carte/linea/sfondo-computer.webp, 1920 di
  // larghezza, la fascia di luce a metà altezza dove passa la linea). Si accende solo quando il file arriva davvero: finché manca, il fondo di sempre
  var sfondoProvato = false;   // (SFONDO_PC sta in cima, accanto a PC_LARGO: lo usa anche lo stile)
  function sfondoPc() {
    if (sfondoProvato || !orizz()) return; sfondoProvato = true;
    var im = new Image(); im.onload = function () { document.documentElement.classList.add("tl-sfondo-pc"); }; im.src = SFONDO_PC;
  }
  function centraLinea(z, e, liscio) {
    var zr = z.getBoundingClientRect(), r = e.getBoundingClientRect(), x = Math.max(0, z.scrollLeft + (r.left + r.width / 2) - (zr.left + zr.width / 2));
    if (liscio) { try { z.scrollTo({ left: x, behavior: "smooth" }); return; } catch (er) {} }
    z.scrollLeft = x;
  }
  function rotellaOrizz(z) {
    z.addEventListener("wheel", function (e) {
      if (e.ctrlKey || !orizz() || z.scrollWidth <= z.clientWidth + 1) return;
      var d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY; if (!d) return;
      if (e.deltaMode === 1) d *= 40; else if (e.deltaMode === 2) d *= z.clientWidth;
      e.preventDefault(); z.scrollLeft += d;
    }, { passive: false });
  }
  function schermoGioco(S, o) {
    var el = S.t.el, sch = S.sch;
    sfondoPc();
    fermaTimer(S); vuota(sch);
    if (!ST.piatto) sch.appendChild(nodoTop(el, o.giocatori, o.turnoId));   // (📺 senza studio i punteggi con le faccine stanno già in alto)
    // (28 nov 2026: la scritta in alto, «Tocca a te!» «Dove va questa carta?», ripeteva quello che si vede già: il punteggio
    //  acceso, la carta, i posti con il +. Resta solo per la lettura dello schermo, nascosta; lo spazio va alla linea)
    sch.appendChild(el("div", { class: "tl-stato muto", role: "status" }, [ el("div", {}, [ el("span", { text: o.stato }), o.sotto ? el("small", { text: o.sotto }) : null ]) ]));
    if (o.rimMs != null) { var tot = o.totMs || TEMPO * 1000; S.timer = barraTimer(el, Math.min(tot, Math.max(0, o.rimMs)), tot, o.onScaduto || null); sch.appendChild(S.timer); }
    // pannello: al posto della carta (si ruba tutti insieme). La carta già messa sulla linea (o.tent: si ruba, si aspetta) non si
    // ripete in alto: è giù, al suo posto, con la spiegazione (28 nov 2026)
    var sulla = o.tent != null && !!o.carta;
    if (o.pannello) sch.appendChild(o.pannello);
    else if (!sulla) sch.appendChild(nodoCartaMano(el, o.carta || { titolo: "" }, null, o.cambia || null, !!o.doppio));
    var z = el("div", { class: "tl-scroll" }), k = o.chiave;
    z.addEventListener("scroll", function () { memScroll = { k: k, top: z.scrollTop, left: z.scrollLeft }; }, { passive: true });
    rotellaOrizz(z);
    var asse = nodoLinea(el, o.linea || [], { carta: o.carta, scegli: o.scegli, sel: o.sel, tent: o.tent, tentChi: o.tentChi, fantChi: o.fantChi, marca: o.marca, nuovo: o.nuovo, descTent: sulla });
    z.appendChild(asse); sch.appendChild(z);
    compattaSeServe(z, k, !!o.scegli); toccaCompatta(el, z);
    if (memScroll.k === k) { z.scrollTop = memScroll.top; z.scrollLeft = memScroll.left || 0; }
    else {
      memScroll = { k: k, top: 0, left: 0 };
      if (o.tent != null) setTimeout(function () { var e = asse.querySelector(".tl-ev.tent:not(.fant)"); if (e) { if (orizz()) centraLinea(z, e); else z.scrollTop = Math.max(0, e.offsetTop - z.clientHeight / 2 + e.offsetHeight / 2); memScroll = { k: k, top: z.scrollTop, left: z.scrollLeft }; } }, 60);
    }
    return asse;
  }
  // chi gioca sceglie il punto: risolve col punto scelto, o null se scade il tempo
  function scegliSulloSchermo(S, o) {
    return new Promise(function (fine) {
      var scelto = null, finito = false, sel = null;
      function chiudi(v) { if (finito) return; finito = true; fermaTimer(S); viaBarra(S); fine({ gap: v, anno: v != null && sel ? sel.valore() : null }); }
      // (28 nov 2026: il tasto compare solo dopo aver toccato un posto; prima, al suo posto, c'è la linea)
      var conf = S.t.el("button", { class: "btn btn-primario tl-conferma", text: "✅ Mettila qui", onclick: function () { if (scelto != null) chiudi(scelto); } });
      // «📅 Dimmi l'anno»: si accende quando hai scelto il posto (solo gli anni di quel posto)
      if (o.anno) sel = selettoreAnno(S.t.el, { lo: o.anni[0], hi: o.anni[1], spento: true, onCambia: function (v) { if (scelto != null) conf.textContent = testoMetti(v); } });
      // (o.sotto e o.chiave: «🧍 Ognuno la sua linea», dove ognuno ha la sua linea e la sua memoria dello scorrimento)
      schermoGioco(S, { giocatori: o.giocatori, turnoId: o.turnoId, stato: "Tocca a te, " + o.nome + "!", sotto: o.sotto || (o.doppio ? "🔥 Ultima carta: vale doppio!" : "Dove va questa carta?"), rimMs: TEMPO * 1000,
        onScaduto: function () { chiudi(null); }, carta: o.carta, linea: o.linea, nuovo: o.nuovo, doppio: o.doppio, chiave: o.chiave || "loc|" + chiaveCarta(o.carta),
        // «🔄 Cambia carta»: risolve con { cambia: true } (la carta nuova la pesca chi chiama)
        cambia: o.cambia ? function () { if (finito) return; finito = true; FX.voto(); fermaTimer(S); viaBarra(S); fine({ cambia: true }); } : null,
        scegli: function (i) {
          scelto = i;
          if (sel) { var l = limitiPosto(o.linea, i, o.anni); sel.imposta(l[0], l[1], i === 0 ? "giu" : i >= o.linea.length ? "su" : null); sel.accendi(true); }
          conf.textContent = testoMetti(sel ? sel.valore() : null);
          tocco();
        } });
      var tocco = barraMetti(S, sel, conf);
    });
  }
  // la scritta del tasto: «✅ Mettila qui · 1990» (con la riga dell'anno unita al tasto l'anno si legge già lì accanto)
  function testoMetti(v) { return "✅ Mettila qui" + (v != null && annoRiga() !== "unita" ? " · " + annoTesto(v) : ""); }
  // la riga dei punti di «✋ Rubala»: SOLO la prima rubata della partita, in piccolo (30 nov 2026: poi i punti li dice il risultato;
  // prima c'era sempre «✋ Ha sbagliato? Tocca il posto giusto: +100, se sbagli tu −50»). null = già vista
  function notaRuba(S, el, doppio, chi) {
    if (S.tlNotaRuba) return null;
    S.tlNotaRuba = true;
    var p = fmtN(PUNTI * (doppio ? 2 : 1)), m = fmtN(VOTO * (doppio ? 2 : 1));
    return el("p", { class: "tl-nota-ruba", text: (chi ? chi + " ha sbagliato? " : "") + "Posto giusto +" + p + " · se\u00a0no\u00a0−" + m + (doppio ? " 🔥" : "") });
  }
  // i tasti di chi può rubare, su una riga e bassi: «👍 Passo» e «✋ Scegli tu l'anno», che dopo aver toccato un posto diventa
  // «✋ Rubala: va qui!» (30 nov 2026). Toccato prima del posto, «Scegli tu l'anno» fa vedere dove toccare (guidaRuba);
  // toccare un posto direttamente va bene lo stesso; «Passo» resta sempre lì
  function tastiRuba(el, passo, ruba, guida) {
    var fatto = false;
    var bRuba = el("button", { class: "btn btn-rosso", text: "✋ Scegli tu l'anno", onclick: function () { if (fatto) ruba(); else if (guida) guida(); } });
    var box = el("div", { class: "tl-vota" }, [ el("button", { class: "btn btn-verde passo", text: "👍 Passo", onclick: passo }), bRuba ]);
    box.scelto = function () { if (fatto) return; fatto = true; bRuba.textContent = "✋ Rubala: va qui!"; };
    return box;
  }
  // «✋ Scegli tu l'anno» prima del posto: la linea va sulla carta di chi gioca (i posti liberi accanto, sopra e sotto, si vedono) e
  // i posti si accendono un attimo (solo transform sull'animazione)
  function guidaRuba(S) {
    var z = S.sch && S.sch.querySelector(".tl-scroll"); if (!z) return;
    var t = z.querySelector(".tl-ev.tent");
    if (t && orizz()) centraLinea(z, t, true);
    else if (t) {
      var zr = z.getBoundingClientRect(), r = t.getBoundingClientRect(), d = (r.top + r.height / 2) - (zr.top + zr.height / 2);
      if (Math.abs(d) > 8) { try { z.scrollTo({ top: z.scrollTop + d, behavior: "smooth" }); } catch (e) { z.scrollTop += d; } }
    }
    z.classList.remove("tl-pulsa"); void z.offsetWidth; z.classList.add("tl-pulsa");
    clearTimeout(z.__pulsa); z.__pulsa = setTimeout(function () { z.classList.remove("tl-pulsa"); }, 1700);
  }
  // «✋ Rubala» uno alla volta (in segreto, col telefono in mano): tocca il posto giusto e «✋ Rubala», o «👍 Passo».
  // Risolve col posto scelto, o −1 (passo)
  function rubaSulloSchermo(S, o) {
    return new Promise(function (fine) {
      var el = S.t.el, scelto = null;
      var tasti = tastiRuba(el, function () { viaBarra(S); fine(-1); }, function () { if (scelto != null) { viaBarra(S); fine(scelto); } }, function () { guidaRuba(S); });
      schermoGioco(S, { giocatori: o.giocatori, turnoId: o.turnoId, stato: o.nome + ", la rubi?", sotto: o.chi + " l'ha messa qui. Sbaglia? Tocca il posto giusto",
        carta: o.carta, linea: o.linea, tent: o.gap, tentChi: "📍 L'ha messa qui " + o.chi, fantChi: "✋ Secondo te va qui", doppio: o.doppio, chiave: "locv|" + chiaveCarta(o.carta) + "|" + o.nome,
        scegli: function (i) { scelto = i; tasti.scelto(); vediScelto(S); } });
      barraTL(S, [ tasti, notaRuba(S, el, o.doppio, o.chi) ]);
    });
  }
  // «✋ Rubala» tutti insieme sullo stesso telefono: chi vuole tocca il suo avatar e poi il posto giusto (anche in tanti sullo stesso);
  // toccare di nuovo il proprio avatar cambia idea. Risolve con { indice: posto } (solo chi ruba)
  function rubaTuttiInsieme(S, o) {
    return new Promise(function (fine) {
      var el = S.t.el, rube = {}, attivo = null, chips = {}, asse = null;
      var fatto = el("button", { class: "btn btn-primario tl-nessuno", text: "Nessuno la ruba: avanti ▶", onclick: function () { viaBarra(S); fine(rube); } });
      var tt = el("div", { class: "tt" }), gr = el("div", { class: "gr" });
      function aggiorna(avviso) {
        o.votanti.forEach(function (vi) {
          var c = chips[vi], cl = "tl-gv" + (c.lungo ? " lungo" : "") + (vi === attivo ? " attivo" : rube[vi] != null ? " ruba" : ""), sg = vi === attivo ? "👆" : rube[vi] != null ? "✋" : "❔";
          if (c.b.className !== cl) c.b.className = cl;
          if (c.seg.textContent !== sg) c.seg.textContent = sg;
        });
        // sui punti della linea: chi ruba lì (si aggiornano solo le scritte, la linea resta ferma)
        if (asse) asse.slots.forEach(function (b, i) {
          if (!b) return;
          var nomi = o.votanti.filter(function (vi) { return rube[vi] === i; }).map(function (vi) { return o.giocatori[vi].nome; });
          var lab = b.querySelector(".lab"), tx = etichettaSlot(o.linea, i) + (nomi.length ? " · ✋ " + nomi.join(", ") : "");
          if (lab.textContent !== tx) lab.textContent = tx;
          b.classList.toggle("ha", nomi.length > 0);
        });
        var n = Object.keys(rube).length;
        fatto.textContent = n ? "✅ Fatto: " + (n === 1 ? "1 la ruba" : "in " + n + " la rubano") + " ▶" : "Nessuno la ruba: avanti ▶";
        tt.textContent = avviso || (attivo != null ? "👆 " + o.giocatori[attivo].nome + ", ora tocca il posto giusto sulla linea" : "✋ Chi vuole rubarla? Tocca il tuo avatar, poi il posto giusto");
        tt.className = "tt" + (avviso || attivo != null ? " ora" : "");
      }
      o.votanti.forEach(function (vi) {
        var g = o.giocatori[vi], seg = el("span", { class: "v", text: "❔" });
        var b = el("button", { class: "tl-gv" + (o.votanti.length > 4 && String(g.nome).length > 8 ? " lungo" : "") }, [ el("span", { class: "av", html: avatarDi(g) }), el("span", { class: "nm", text: g.nome }), seg ]);
        b.addEventListener("click", function () {
          FX.voto();
          if (attivo === vi) attivo = null;            // toccato di nuovo: non ruba
          else { delete rube[vi]; attivo = vi; }       // (chi aveva già scelto un posto lo cambia)
          aggiorna();
        });
        chips[vi] = { b: b, seg: seg, lungo: b.classList.contains("lungo") }; gr.appendChild(b);
      });
      var pann = el("div", { class: "tl-gvoto" + (o.votanti.length > 4 ? " molti" : "") }, [ tt, gr ]);
      asse = schermoGioco(S, { giocatori: o.giocatori, turnoId: o.turnoId, stato: "✋ La rubate?", sotto: o.chi + " l'ha messa qui. Sbaglia? Rubategliela",
        carta: o.carta, linea: o.linea, tent: o.gap, tentChi: "📍 L'ha messa qui " + o.chi, pannello: pann, marca: false, chiave: "locg|" + chiaveCarta(o.carta),
        scegli: function (i) {
          if (attivo == null) return aggiorna("👆 Prima tocca il tuo avatar, poi il posto");
          rube[attivo] = i; attivo = null; aggiorna();
        } });
      aggiorna();
      barraTL(S, [ fatto, notaRuba(S, el, o.doppio, o.chi) ]);
    });
  }

  // R = { gi, es: { giusto, anno, titolo, fatto, cat, scaduto, finito, nome, ladro, rubate }, voti: [{ i, d, giusto, delta, ruba }] (chi ha
  // provato a rubarla: d = presa, il cartellino diventa ✋ verde o rosso), dopo: [punti per indice] }
  async function rivelazione(S, R) {
    var el = S.t.el, es = R.es, ok = !!es.giusto;
    viaBarra(S); fermaTimer(S);
    cartelliGiu(S);   // giù i cartellini di chi ha passato: dopo si alzano solo quelli di chi ha provato a rubarla
    await suSchermo(S, 700);
    if (!S.vivo()) return;
    vuota(S.sch);
    var copia = {}; for (var kk in es) if (kk !== "voti") copia[kk] = es[kk];
    var box = nodoEsito(el, copia, null);
    S.sch.appendChild(box);
    // 🎰 il contatore (14 dic 2026): le cifre una alla volta, poi verde o rosso (anche quando la ruba qualcuno: verde)
    await svelaConta(S, box, ok || !!es.ladro, R.gia);
    if (!S.vivo()) return;
    ok ? FX.giusto() : FX.sbagliato();
    // i momenti che contano vibrano: l'esito (corto) e, di più, anno esatto e carta rubata
    vibra(es.bonusAnno === BONUS_ESATTO || es.ladro ? [30, 60, 30] : 35);
    if (ok) coriandoliDietro(S.sch);
    await dorme(es.errore != null || es.ladro || es.detto != null ? 1500 : 900);
    if (!S.vivo()) return;
    var fl = S.sch.querySelector(".tl-flip"); if (fl) fl.classList.add("fatto");   // carta girata: da qui in poi è piatta (niente 3D mentre la telecamera si muove)
    // la reazione di chi ha giocato, col pubblico
    lampo(S); accendiSolo(S, R.gi);
    await suLeggio(S, R.gi, 650);
    faccia(S, R.gi, ok ? "esulta" : "triste");
    pubblico(S, ok ? "applauso" : "ohh");
    puntiLeggio(S, R.gi, R.dopo[R.gi], (ok ? 1 : -1) * Math.abs(es.delta != null ? es.delta : PUNTI) + (es.bonusAnno || 0));
    await dorme(1300);
    // i cartellini di chi ha provato a rubarla si girano
    if (R.voti && R.voti.length) {
      R.voti.forEach(function (v) { cartello(S, v.i, "su"); });
      await largo(S, 900); await dorme(350);
      function gira(v) {
        cartello(S, v.i, "gira", v.pari ? null : v.d);
        if (v.ruba) { var f = S.L[v.i] && S.L[v.i].cart && S.L[v.i].cart.querySelector(".f.r"); if (f) f.textContent = "✋"; }
        if (!v.pari) faccia(S, v.i, v.giusto || v.presa ? "esulta" : "triste");
        puntiLeggio(S, v.i, R.dopo[v.i], v.delta);
      }
      if (S.file === 1) {
        for (var k = 0; k < R.voti.length; k++) { if (!S.vivo()) return; gira(R.voti[k]); await dorme(420); }
        await dorme(1300);
      } else {
        var perIdx = {}; R.voti.forEach(function (v) { perIdx[v.i] = v; });
        for (var f = 0; f < S.file; f++) await panFila(S, f, 1800, function (i) { if (perIdx[i]) gira(perIdx[i]); });
        await dorme(900); await largo(S, 800);
      }
    }
    // tutti i punti giusti (anche chi non ha votato)
    R.dopo.forEach(function (p, i) { if (S.L[i] && S.L[i].valore !== p) puntiLeggio(S, i, p, 0); });
    cartelliGiu(S); tutteNormali(S); accendiSolo(S, -1);
  }
  var gioco = {
    id: "timeline",
    riprende: true,   // se l'host ricarica a metà partita, la partita riprende da dove era (il core lo dice agli amici)
    riserva: true,   // online: se l'host sparisce del tutto (telefono spento), un amico porta avanti la partita
    nome: "La Linea del Tempo",
    icona: "📜",
    descrizione: "Metti gli avvenimenti nell'ordine giusto e sfida gli amici a punti.",
    giocatoriMin: 1,
    modi: [{ modo: "telefono", icona: "📱", nome: "Su questo telefono", sotto: "Vi passate il telefono, uno alla volta", amici: true }],
    giocatoriMax: MAX_GIOCATORI,
    postiOnline: MAX_GIOCATORI,   // posti online (10)
    ritardatari: "turno",   // chi arriva a partita cominciata entra al giro dopo (⚡ tutti insieme: alla carta dopo), con 0 punti
    // le regole in una riga, per la saletta: "5 carte a testa · Storia, Cinema" (o "· tutte le categorie")
    riassunto: function (imp) {
      imp = imp || {};
      var cats = window.SG_CATEGORIE || [], scelte = imp.categorie;
      var nomi = cats.filter(function (c) { return !scelte || scelte.indexOf(c.id) >= 0; }).map(function (c) { return c.nome; });
      var testo = imp.gara === "insieme" ? "⚡ Tutti insieme · " + (imp.carte || 10) + " carte"
        : (imp.carte || 5) + " carte a testa";
      // «🧍 Ognuno la sua linea»: niente anno né ricordi
      if (imp.linee) testo = "🧍 Ognuno la sua linea · vince chi arriva a " + vinciDi(imp) + " carte";
      if (imp.anno !== false && !imp.linee) testo += " · 📅\u00a0l'anno";
      if (testoEpoca(imp)) testo += " · 📆 " + testoEpoca(imp);
      if (imp.ricordi === "no" && !imp.linee) testo += " · 📸 senza ricordi";
      if (tutteLeCategorie(imp) || !nomi.length) return testo + " · tutte le categorie";
      return testo + " · " + (nomi.length > 3 ? nomi.slice(0, 3).join(", ") + " e altre " + (nomi.length - 3) : nomi.join(", "));
    },
    difficolta: 2,   // Media — quanto vale vincerlo nel torneo (1 facile, 2 media, 3 difficile)

    regole: [
      "Al tuo turno esce un avvenimento <b>senza data</b>: hai <b>30 secondi</b> per decidere dove va nella linea del tempo.",
      "I posti dicono tra quali anni stanno: <b>«Tra il 1982 e il 1994»</b>, «Prima del 1950», «Dopo il 2010».",
      "Se indovini vinci <b>100 punti</b> e la carta entra nella linea. Se sbagli <b>non prendi punti</b> (ma non ne perdi): la carta si gira, vedi l'<b>anno vero</b> («Il tuo posto era lontano 12 anni») e dove andava, poi esce dal gioco.",
      "📅 <b>Dimmi l'anno</b>: dopo il posto, se vuoi, scegli anche l'anno. <b>Anno esatto +100</b>, sbagliato di 1 o 2 anni <b>+30</b>.",
      "✋ <b>Rubala</b>: quando scegli, gli altri vedono dove l'hai messa. Chi pensa che hai sbagliato tocca il <b>posto giusto</b>, anche in tanti sullo stesso posto (online e uno alla volta si ruba <b>in segreto</b>). Se hai sbagliato davvero, chi ha indovinato il posto prende <b>100 punti</b> e la carta entra nella linea; chi ruba e sbaglia perde <b>50 punti</b> (se le carte sono dello stesso anno e andava bene anche il suo posto, <b>0</b>). Chi non è sicuro non ruba («<b>👍 Passo</b>») e non rischia niente.",
      "🔥 <b>Ultimo giro doppio</b>: l'ultima carta di ognuno vale doppio (anche per chi la ruba).",
      "🔄 <b>Cambia carta</b>: una volta a partita, al tuo turno, puoi cambiare la carta che ti è uscita col tasto sulla carta (e il tempo riparte). Solo a turno: in «⚡ Tutti insieme» la carta è la stessa per tutti.",
      "📸 <b>I nostri ricordi</b>: scrivete fatti del gruppo con l'anno («Il viaggio a Ibiza», 2019): online ognuno nella saletta, sullo stesso telefono nelle regole prima di cominciare. Diventano carte della partita (online il tuo non lo giochi tu) e restano per le prossime sere.",
      "📆 <b>Epoca</b>: prima di cominciare scegli gli anni delle carte: tutta la storia, prima del 1900, il Novecento, dal 1980 a oggi, oppure <b>«Scegli tu gli anni»</b> e muovi la linea (per esempio dal 476 al 1800).",
      "🌍 Per film, serie, dischi e videogiochi conta la <b>prima uscita</b>, nel loro Paese: in Italia a volte sono arrivati l'anno dopo. Se conta un altro Paese, lo dice la carta.",
      "Le carte già uscite non tornano per un bel po': prima escono quelle che non avete mai visto.",
      "Sullo stesso telefono si ruba <b>tutti insieme</b> (chi vuole tocca il suo avatar e poi il posto), <b>uno alla volta</b> (in segreto, passandosi il telefono) o si gioca <b>senza</b>: si sceglie prima di cominciare.",
      "La <b>classifica</b> è sempre in alto. Vince chi ha più punti quando tutti hanno finito le carte.",
      "Online c'è anche <b>⚡ Tutti insieme</b> (si sceglie nelle regole, prima di cominciare): esce una carta e la piazzate <b>tutti nello stesso momento</b>, ognuno dal suo telefono (" + TEMPO_T + " secondi). Chi la mette giusta prende <b>100 punti</b>, il più veloce dei giusti <b>50 in più</b>, e il bonus dell'anno va a chi ci va più vicino; chi sbaglia non perde niente. Poi la carta entra nella linea per tutti. L'<b>ultima carta vale doppio</b>!",
      "🧍 <b>Ognuno la sua linea</b> (si sceglie in «🎲 Che partita?»): ognuno parte con <b>due carte sue</b>, già girate. A ogni giro esce una carta, <b>la stessa per tutti</b>, e ognuno la mette nella <b>sua</b> linea, in segreto (online tutti insieme, ognuno dal suo telefono; sullo stesso telefono ve lo passate). Poi la carta si gira: se è al posto giusto entra nella tua linea, se no per te va via.",
      "🏁 Vince chi arriva per primo a <b>10 carte</b> messe bene (le 2 carte di partenza non contano; nelle regole scegli da " + VINCI_MIN + " a " + VINCI_MAX + " con la lineetta). La partita continua finché c'è il <b>podio</b>. Se in tanti arrivano insieme al primo posto c'è lo <b>⚔️ spareggio</b>: le carte dopo le giocano solo loro, finché uno solo la mette giusta.",
      "👀 Chi ha finito (e chi guarda) tocca gli avatar di chi gioca ancora e vede la <b>sua linea</b> e dove mette la carta. Niente suggerimenti! 🤫"
    ],

    impostazioni: function (box, dove, aiuti) {
      var el = aiuti.el;
      var categorie = window.SG_CATEGORIE || [];
      var link = SG.parametriLink();

      // «🎲 Che partita?» (in cima): la linea per tutti (il gioco di sempre) o «🧍 Ognuno la sua linea» (vince chi arriva prima a
      // N carte, N con la lineetta). Col modo nuovo le righe che non servono si nascondono (nascondiL, vedi aggiornaL)
      dove.linee = false; dove.vinci = VINCI;
      var nascondiL = [], bLin = {}, msL = el("div", { class: "ms" });
      box.appendChild(el("div", { class: "etichetta", text: "🎲 Che partita?" }));
      var gLin = el("div", { class: "modo-griglia tl-linee-chips" });
      [[false, "🤝", "Una linea per tutti", el("div", { class: "ms", text: "La stessa linea per tutti, a punti" })], [true, "🧍", "Ognuno la sua linea", msL]].forEach(function (o) {
        bLin[o[0]] = el("button", { class: "modo-chip" + (o[0] === dove.linee ? " attiva" : ""), type: "button", onclick: function () { dove.linee = o[0]; aggiornaL(); } },
          [ el("span", { class: "mi", text: o[1] }), el("div", {}, [ el("div", { class: "mt", text: o[2] }), o[3] ]) ]);
        gLin.appendChild(bLin[o[0]]);
      });
      box.appendChild(gLin);
      // «🏁 Carte per vincere»: la lineetta da trascinare (mai il numero scritto a mano), il numero grande accanto
      var nV = el("b", { class: "n" }), slV = el("input", { class: "sl", type: "range", min: String(VINCI_MIN), max: String(VINCI_MAX), step: "1", value: String(dove.vinci), "aria-label": "Carte per vincere" });
      slV.addEventListener("input", function () { dove.vinci = vinciDi({ vinci: +slV.value }); scriviV(); });
      var boxV = el("div", { class: "tl-vinci-box", hidden: "hidden" }, [ el("div", { class: "etichetta", text: "🏁 Carte per vincere" }),
        el("div", { class: "tl-vinci" }, [ nV, slV ]),
        el("div", { class: "tl-vinci-tt", text: "Sposta la lineetta: da " + VINCI_MIN + " a " + VINCI_MAX + " carte (le 2 carte di partenza non contano)" }) ]);
      box.appendChild(boxV);
      function scriviV() {
        var tx = String(dove.vinci), ms = "Vince chi arriva prima a " + dove.vinci + " carte";
        if (nV.textContent !== tx) nV.textContent = tx;
        if (msL.textContent !== ms) msL.textContent = ms;
      }
      scriviV();
      function aggiornaL() {
        for (var k in bLin) bLin[k].className = "modo-chip" + (String(dove.linee) === k ? " attiva" : "");
        boxV.hidden = !dove.linee;
        // (la scelta «Come si gioca online» c'è solo online)
        nascondiL.forEach(function (n) { if (!n) return; n.classList.add("tl-nasc"); n.hidden = !!dove.linee || (!!n._soloOnline && dove.modo !== "online"); });
      }

      dove.modo = "telefono";
      var dopoModo = null;   // (la scelta "a turno / tutti insieme" si vede solo online)
      if (aiuti.modo) dove.modo = aiuti.modo;   // come giocare l'avete già scelto prima
      else if (!aiuti.torneo) {
      box.appendChild(el("div", { class: "etichetta", text: "Come si gioca" }));
      var notaOnline = el("div", { class: "link-avviso", hidden: "hidden" });
      var bTel, bOnl;
      function scegliModo(m) {
        dove.modo = m;
        bTel.className = "modo-chip" + (m === "telefono" ? " attiva" : "");
        bOnl.className = "modo-chip" + (m === "online" ? " attiva" : "");
        notaOnline.hidden = (m !== "online");
        if (dopoModo) dopoModo(m);
        notaOnline.textContent = SGNet && SGNet.disponibile()
          ? "Gli altri entrano dai loro telefoni con un codice. Qui scrivi solo il TUO nome."
          : "Attenzione: qui il collegamento non è disponibile. Funziona quando il gioco è pubblicato su un sito.";
      }
      bTel = el("button", { class: "modo-chip attiva", onclick: function () { scegliModo("telefono"); } }, [
        el("span", { class: "mi", text: "📱" }), el("div", {}, [
          el("div", { class: "mt", text: "Un telefono solo" }), el("div", { class: "ms", text: "Si passa di mano in mano" })])]);
      bOnl = el("button", { class: "modo-chip", onclick: function () { scegliModo("online"); } }, [
        el("span", { class: "mi", text: "🔗" }), el("div", {}, [
          el("div", { class: "mt", text: "Ognuno dal suo telefono" }), el("div", { class: "ms", text: "Con punti e ✋ rubate" })])]);
      box.appendChild(el("div", { class: "modo-griglia" }, [bTel, bOnl]));
      box.appendChild(notaOnline);
      }

      var idValidi = categorie.map(function (c) { return c.id; });
      var diPartenza = (link.cat && link.cat.filter(function (id) { return idValidi.indexOf(id) >= 0; })) || null;
      dove.categorie = (diPartenza && diPartenza.length) ? diPartenza.slice() : idValidi.slice();
      box.appendChild(el("div", { class: "etichetta", text: "Categorie in gioco" }));
      var griglia = el("div", { class: "cat-griglia" });
      var notaCat = el("div", { class: "link-avviso", hidden: "hidden", text: "Serve almeno una categoria: scegline un'altra prima di togliere questa." });
      categorie.forEach(function (c) {
        var chip = el("button", { class: "cat-chip" + (dove.categorie.indexOf(c.id) >= 0 ? " attiva" : ""),
          onclick: function () {
            var i = dove.categorie.indexOf(c.id);
            if (i >= 0 && dove.categorie.length === 1) { notaCat.hidden = false; return; }   // l'ultima non si toglie
            notaCat.hidden = true;
            if (i >= 0) dove.categorie.splice(i, 1); else dove.categorie.push(c.id);
            chip.className = "cat-chip" + (dove.categorie.indexOf(c.id) >= 0 ? " attiva" : "");
            contaEpoca();   // (quante carte ci sono negli anni scelti cambia con le categorie)
          } }, [ el("span", { class: "ci", text: c.icona || "🎲" }), el("span", { text: c.nome }), el("span", { class: "spunta", text: "✓" }) ]);
        griglia.appendChild(chip);
      });
      box.appendChild(griglia);
      box.appendChild(notaCat);

      // «📆 Epoca»: tutta la storia, prima del 1900, il Novecento, dal 1980 a oggi, o gli anni a scelta (la linea da muovere)
      dove.epoca = "tutta"; dove.da = null; dove.a = null;
      box.appendChild(el("div", { class: "etichetta", text: "📆 Epoca" }));
      var epChips = el("div", { class: "modo-griglia tl-ep-chips" }), epB = {}, epMs = {};
      var pista = pistaEpoca(el, dove);
      pista.hidden = true;
      EPOCHE_SCELTE.forEach(function (o) {
        epMs[o[0]] = el("div", { class: "ms" });
        epB[o[0]] = el("button", { class: "modo-chip" + (o[0] === dove.epoca ? " attiva" : ""), type: "button", onclick: function () {
          dove.epoca = o[0];
          for (var k in epB) epB[k].className = "modo-chip" + (k === o[0] ? " attiva" : "");
          pista.hidden = o[0] !== "mia";
          if (o[0] === "mia") pista.aggiorna();
        } }, [ el("span", { class: "mi", text: o[1] }), el("div", {}, [ el("div", { class: "mt", text: o[2] }), epMs[o[0]] ]) ]);
        epChips.appendChild(epB[o[0]]);
      });
      box.appendChild(epChips); box.appendChild(pista);
      function contaEpoca() {
        EPOCHE_SCELTE.forEach(function (o) {
          var n = o[0] === "mia" ? null : contaCarte(dove.categorie, EPOCHE[o[0]]), poche = n != null && n < EPOCA_MIN && o[0] !== "tutta";
          var tx = n == null ? "Muovi tu la linea degli anni" : poche ? "⚠️ " + fmtN(n) + (n === 1 ? " carta" : " carte") + ": si gioca con tutte" : fmtN(n) + (n === 1 ? " carta" : " carte");
          if (epMs[o[0]].textContent !== tx) epMs[o[0]].textContent = tx;
          epMs[o[0]].classList.toggle("poche", poche);
        });
        pista.aggiorna();
      }
      contaEpoca();

      // online: a turno (di partenza SEMPRE, in qualsiasi numero: 26 dic 2026, il proprietario «tra amici bisogna giocarlo così»)
      // o, a scelta, tutti insieme (la stessa carta per tutti; servirà anche quando ci sarà «Trova la partita»)
      dove.gara = "turno";
      var garaBox = el("div"), bottoniGara = {};
      garaBox.hidden = dove.modo !== "online";
      garaBox.appendChild(el("div", { class: "etichetta", text: "Come si gioca online" }));
      var mg = el("div", { class: "modo-griglia" });
      function scegliGara(g) {
        if (dove.gara === g) return;
        var prima = dove.gara;
        dove.gara = g; for (var k in bottoniGara) bottoniGara[k].className = "modo-chip" + (k === g ? " attiva" : "");
        // le carte: "a testa" (3-8) a turno, "in tutto" (5-15) tutti insieme
        if (g === "insieme" && prima !== "insieme" && dove.carte === 5) dove.carte = 10;
        else if (g !== "insieme" && prima === "insieme" && dove.carte === 10) dove.carte = 5;
        agg(0);
        if (dopoGara) dopoGara();
      }
      [["turno", "🎯", "A turno", "Uno piazza, gli altri possono rubargliela"],
       ["insieme", "⚡", "Tutti insieme", "La stessa carta per tutti: nessuno aspetta"]].forEach(function (o) {
        var b = bottoniGara[o[0]] = el("button", { class: "modo-chip" + (o[0] === dove.gara ? " attiva" : ""), onclick: function () { scegliGara(o[0]); } },
          [ el("span", { class: "mi", text: o[1] }), el("div", {}, [ el("div", { class: "mt", text: o[2] }), el("div", { class: "ms", text: o[3] }) ]) ]);
        mg.appendChild(b);
      });
      garaBox.appendChild(mg);
      box.appendChild(garaBox);
      garaBox._soloOnline = true; nascondiL.push(garaBox);
      var dopoGara = null;
      dopoModo = function (m) { if (m !== "online") scegliGara("turno"); aggiornaL(); if (dopoOnline) dopoOnline(m); };
      var dopoOnline = null;

      dove.carte = link.carte ? Math.max(3, Math.min(8, link.carte)) : 5;
      var etCarte = el("div", { class: "etichetta", text: "Carte da piazzare a testa" });
      box.appendChild(etCarte); nascondiL.push(etCarte);
      var valore = el("span", { class: "valore", text: dove.carte });
      function limiti() { return dove.gara === "insieme" ? [5, 15] : [3, 8]; }
      function agg(d) {
        var lm = limiti(); dove.carte = Math.max(lm[0], Math.min(lm[1], dove.carte + d)); valore.textContent = dove.carte;
        var et = dove.gara === "insieme" ? "Carte in tutto (le giocate tutti)" : "Carte da piazzare a testa";
        if (etCarte.textContent !== et) etCarte.textContent = et;
      }
      var stepCarte = el("div", { class: "stepper" }, [
        el("button", { text: "−", onclick: function () { agg(-1); } }), valore,
        el("button", { text: "+", onclick: function () { agg(1); } }) ]);
      box.appendChild(stepCarte); nascondiL.push(stepCarte);

      // sullo stesso telefono: come si ruba la carta (online ognuno ruba dal suo telefono)
      if (dove.modo !== "online") {
        dove.voti = "insieme";
        var etVoti = el("div", { class: "etichetta", text: "✋ Rubare la carta" });
        box.appendChild(etVoti); nascondiL.push(etVoti);
        var mv = el("div", { class: "modo-griglia" }); nascondiL.push(mv);
        [["insieme", "👥", "Tutti insieme", "Chi vuole tocca il suo avatar e poi il posto"],
         ["turno", "🤫", "Uno alla volta", "In segreto: si passa il telefono"],
         ["no", "🚫", "Senza", "Gioca solo chi ha la carta"]].forEach(function (o) {
          var b = el("button", { class: "modo-chip" + (o[0] === dove.voti ? " attiva" : ""), onclick: function () {
            dove.voti = o[0]; [].forEach.call(mv.children, function (x) { x.className = "modo-chip"; }); b.className = "modo-chip attiva";
          } }, [ el("span", { class: "mi", text: o[1] }), el("div", {}, [ el("div", { class: "mt", text: o[2] }), el("div", { class: "ms", text: o[3] }) ]) ]);
          mv.appendChild(b);
        });
        box.appendChild(mv);
      }

      // le regole nuove: una riga di due scelte ciascuna (si aggiorna solo la scelta toccata)
      function riga2(titolo, chiave, opz) {
        var et = el("div", { class: "etichetta", text: titolo }), mgr = el("div", { class: "modo-griglia" }), bb = [];
        opz.forEach(function (o) {
          var b = el("button", { class: "modo-chip" + (dove[chiave] === o[0] ? " attiva" : ""), onclick: function () {
            dove[chiave] = o[0]; bb.forEach(function (x, k) { x.className = "modo-chip" + (opz[k][0] === o[0] ? " attiva" : ""); });
          } }, [ el("span", { class: "mi", text: o[1] }), el("div", {}, [ el("div", { class: "mt", text: o[2] }), el("div", { class: "ms", text: o[3] }) ]) ]);
          bb.push(b); mgr.appendChild(b);
        });
        var wrap = el("div", {}, [et, mgr]); box.appendChild(wrap); return wrap;
      }
      dove.anno = true;
      nascondiL.push(riga2("📅 Dimmi l'anno", "anno", [[true, "📅", "Sì", "Anno esatto +100, a 1-2 anni +30"], [false, "🚫", "No", "Conta solo il posto"]]));
      // «📸 I nostri ricordi»: le carte del gruppo, mescolate alle altre
      dove.ricordi = "mix";
      var wrapRic = riga2("📸 I nostri ricordi", "ricordi", [["mix", "📸", "Mescolati", "I fatti vostri tra le carte"], ["no", "🚫", "Senza", "Solo le carte del gioco"]]);
      nascondiL.push(wrapRic);
      // sullo stesso telefono si scrivono qui (online ognuno li scrive dalla sua saletta)
      if (dove.modo !== "online") {
        var bRic = el("button", { class: "btn btn-fantasma tl-ric-btn", type: "button", onclick: function () {
          foglioRicordi(el, { telefono: true, dopo: function (l) { bRic.textContent = testoBtnRicordi(l.length, null); } });
        } });
        bRic.textContent = testoBtnRicordi(mieiRicordi().length, null);
        // (nella schermata nuova il tasto sta nel riquadro dei ricordi, con la scelta: insieme vanno in «⚙️ Altre regole»)
        if (aiuti.prepara) wrapRic.appendChild(bRic); else { box.appendChild(bRic); nascondiL.push(bRic); }
      }
      aggiornaL();
    },

    avvia: function (t) {
      if (t.linkParams && t.linkParams.stanza) return ospiteEntra(t, t.linkParams.stanza);
      if (t.impostazioni && t.impostazioni.modo === "online") return hostCrea(t);
      return partenzaTelefono(t);
    }
  };

  // =========================================================
  //  MODALITÀ "UN TELEFONO SOLO"
  // =========================================================
  // (23 dic 2026) il gettone scelto in «Prepariamo la partita»: prima in partita ne compariva un altro
  function gettonePre(n, i) { var PR = window.SGCuore && SGCuore.prepara; return (PR && PR.gettoneScelto && PR.gettoneScelto(n, i)) || null; }
  function partenzaTelefono(t) {
    var imp = t.impostazioni || {};
    if (imp.linee) return partenzaLinee(t);   // «🧍 Ognuno la sua linea»
    var mazzo = mazzoNuovo(imp);   // prima le carte mai viste su questo telefono
    var carte = carteGiuste(imp.carte || 5, mazzo.length, t.giocatori.length);
    var linea = cartePartenza(mazzo);
    // «📸 I nostri ricordi» scritti su questo telefono, sparsi tra le carte
    // (anche i ricordi stanno negli anni scelti: «📆 Epoca»)
    if (imp.ricordi !== "no") mazzo = mescolaRicordi(mazzo, mieiRicordi().map(function (s) { return cartaRicordo(s, null, null); })
      .filter(function (c) { return nellEpoca(epocaAttiva(imp), c.anno); }), carte * t.giocatori.length);
    var stato = {
      mazzo: mazzo, linea: linea, turno: 0, carta: null, voti: imp.voti || "insieme", carte: carte,
      anno: imp.anno !== false, anni: anniDi(mazzo.concat(linea)),
      giocatori: t.giocatori.map(function (n, i) { return { nome: n, omino: gettonePre(n, i), restano: carte, punti: 0 }; })
    };
    // chi ha il profilo su questo telefono (i trofei contano solo le sue giocate)
    var prof = window.SGNube && SGNube.disponibile() && SGNube.profilo();
    stato._io = -1;
    if (prof) stato.giocatori.forEach(function (g, i) { if (stato._io < 0 && g.nome === prof.nome) stato._io = i; });
    stato._T = stato._io >= 0 ? creaTraccia({ online: false, carte: carte, tutteCat: tutteLeCategorie(t.impostazioni) }) : null;
    ordina(stato.linea);
    // lo studio: tutti sullo stesso telefono, quindi nessun "TU"
    stato.S = creaStudio(t, stato.giocatori, { io: -1, esci: t.esci, titolo: OPZ_STUDIO.titolo, logo: OPZ_STUDIO.logo, punti: OPZ_STUDIO.punti });
    apertura(stato.S).then(function () { turnoTel(t, stato); });
  }
  // chi gioca ancora: ha carte e non è scollegato (online)
  function attivi(stato) { var n = 0; stato.giocatori.forEach(function (g) { if (g.restano > 0 && !g.via) n++; }); return n; }
  function saltaFiniti(stato) { var giri = 0, N = stato.giocatori.length; while (N && giri < N && (stato.giocatori[stato.turno % N].restano <= 0 || stato.giocatori[stato.turno % N].via)) { stato.turno++; giri++; } }

  async function turnoTel(t, stato) {
    var S = stato.S;
    if (!S.vivo()) return;
    if (attivi(stato) === 0 || stato.mazzo.length === 0) return fineTel(t, stato);
    saltaFiniti(stato);
    var N = stato.giocatori.length, gi = stato.turno % N, g = stato.giocatori[gi], uno = N === 1;
    var carta = stato.carta = stato.mazzo.pop();
    segnaVista(carta);
    precaricaFoto(carta); precaricaFoto(stato.mazzo[stato.mazzo.length - 1]);   // (le foto vere: già pronte quando servono)
    // 🔥 l'ultima carta di ognuno vale doppio (anche per chi la ruba)
    var doppio = g.restano === 1 && stato.carte > 1, molt = doppio ? 2 : 1;
    // 1) stacco su chi gioca (e il telefono passa a lui)
    ST.logoSchermo(S);   // fra un turno e l'altro sul maxischermo torna il logo
    await stacco(S, gi, doppio ? "🔥 Ultima carta: vale doppio!" : (uno ? "Dove va questa carta?" : "Passa il telefono a " + g.nome));
    if (!uno) await aspettaTasto(S, "📱 Sono " + g.nome + (g.nome.length > 11 ? " ▶" : ", tocca a me ▶"));
    if (!S.vivo()) return;
    FX.turno();
    // 2) si gioca sul maxischermo («🔄 Cambia carta»: una volta a partita la carta torna in fondo al mazzo e se ne pesca un'altra)
    await suSchermo(S, 900);
    var scelta;
    while (true) {
      scelta = await scegliSulloSchermo(S, { giocatori: stato.giocatori, turnoId: g.nome, nome: g.nome, carta: carta, linea: stato.linea, nuovo: stato._nuovo,
        anno: stato.anno, anni: stato.anni, doppio: doppio, cambia: !g.cambio && stato.mazzo.length > 0 });
      if (!scelta.cambia || !S.vivo()) break;
      g.cambio = true; stato.mazzo.unshift(carta);
      carta = stato.carta = stato.mazzo.pop(); segnaVista(carta); precaricaFoto(carta);
      terzo(S, null, "🔄 Carta cambiata!", "Ecco la carta nuova", "🔄");
      setTimeout(function () { if (S.vivo()) viaTerzo(S); }, 1300);   // (intanto la carta nuova è già sul maxischermo)
    }
    var gap = scelta.gap, detto = scelta.anno;
    stato._nuovo = null;
    if (!S.vivo()) return;
    // 3) ✋ gli altri possono rubarla: tutti insieme (ognuno tocca il suo avatar e poi il posto) o uno alla volta col telefono
    //    in mano (in segreto: il cartellino resta coperto). rube = { indice: posto scelto, −1 = «👍 Passo» }
    var votanti = [], rube = {};
    if (gap != null && stato.voti !== "no") stato.giocatori.forEach(function (x, i) { if (i !== gi) votanti.push(i); });
    if (votanti.length && stato.voti === "turno") {
      // passaggio di mano svelto (14 dic 2026): sullo schermo solo «📱 Passa a Luca» e il tasto, niente schermata grande col titolo
      for (var j = 0; j < votanti.length; j++) {
        var vi = votanti[j], v = stato.giocatori[vi], elP = S.t.el;
        vuota(S.sch);
        S.sch.appendChild(elP("div", { class: "tl-passa" }, [ elP("div", { class: "ic", text: "📱" }), elP("div", { class: "tx", text: "Passa a " + v.nome }) ]));
        accendiSolo(S, vi);
        await aspettaTasto(S, "📱 Sono " + v.nome + " ▶");
        if (!S.vivo()) return;
        rube[vi] = await rubaSulloSchermo(S, { giocatori: stato.giocatori, turnoId: g.nome, nome: v.nome, chi: g.nome, carta: carta, linea: stato.linea, gap: gap, doppio: doppio });
        ST.logoSchermo(S);   // via subito la sua scelta dal maxischermo: chi viene dopo non deve vederla
        FX.voto(); cartello(S, vi, "su", null);
      }
    } else if (votanti.length) {
      rube = await rubaTuttiInsieme(S, { giocatori: stato.giocatori, votanti: votanti, turnoId: g.nome, chi: g.nome, carta: carta, linea: stato.linea, gap: gap, doppio: doppio });
      if (!S.vivo()) return;
      Object.keys(rube).forEach(function (i) { cartello(S, +i, "su", null); });
    }
    var nRube = Object.keys(rube).filter(function (k) { return rube[k] >= 0; }).length;
    accendiSolo(S, -1);   // (sempre: se no, quando nessuno ruba, durante il risultato restava acceso l'ultimo che aveva deciso)
    // (21 nov 2026, scelta C del proprietario: «uno alla volta» si ruba in segreto, quindi la scritta prima del risultato è
    //  SEMPRE la stessa, senza dire quanti hanno rubato, e c'è anche quando nessuno ruba; «tutti insieme» si vede già chi ruba)
    if (votanti.length && stato.voti === "turno") {
      await largo(S, 900);
      terzo(S, null, "🔎 Vediamo com'è andata…", "Si gira la carta!", "🔎");
      await dorme(1500); viaTerzo(S);
    } else if (nRube) {
      await largo(S, 900);
      terzo(S, null, nRube === 1 ? "✋ Qualcuno vuole rubarla!" : "✋ In " + nRube + " vogliono rubarla!", "Vediamo chi ha ragione…", "✋");
      await dorme(1500); viaTerzo(S);
    }
    // 4) risultato: punti e trofei, poi lo spettacolo
    var ok = gap != null && gapGiusto(stato.linea, gap, carta.anno), voti = [], rubate = [], ladri = [];
    if (gi === stato._io) tPiazza(stato._T, ok, carta._cat === "noi" ? null : carta._cat);
    Object.keys(rube).forEach(function (k) {
      var xi = +k, x = stato.giocatori[xi], r = rube[k];
      if (r < 0) { if (xi === stato._io) tVoto(stato._T, true, ok); return; }   // «👍 Passo»: niente punti
      // presa se chi gioca ha sbagliato e il posto è quello giusto (in tanti sullo stesso posto: tutti)
      // (due carte dello stesso anno e l'altro posto giusto = pari: 0 punti, e per i trofei non conta né giusto né sbagliato; 28 dic 2026,
      //  il proprietario: «non facciamogli perdere punti e diamogli 0»)
      var bene = gapGiusto(stato.linea, r, carta.anno), presa = !ok && bene, pari = ok && bene, dv = pari ? 0 : (presa ? PUNTI : -VOTO) * molt;
      if (xi === stato._io && !pari) tVoto(stato._T, false, presa);
      x.punti += dv;
      if (presa) ladri.push(x.nome);
      voti.push({ i: xi, d: presa, giusto: presa, delta: dv, ruba: true, presa: presa, pari: pari });
      rubate.push({ nome: x.nome, giusto: presa, delta: dv, pari: pari });
    });
    // l'anno vero si vede sempre: di quanto si è sbagliato e dove andava (prima di mettere la carta nella linea)
    var errore = ok ? null : erroreAnni(stato.linea, gap, carta.anno), vic = ok ? {} : viciniGiusti(stato.linea, carta.anno);
    var bonus = ok ? bonusAnno(detto, carta.anno) * molt : 0;
    if (ok) { g.punti += PUNTI * molt + bonus; }   // (14 dic 2026, il proprietario: chi sbaglia la sua carta prende 0, non −100)
    if (ok || ladri.length) { stato.linea.push(carta); ordina(stato.linea); stato._nuovo = carta.titolo; }   // (rubata: entra anche lei)
    g.restano -= 1;
    try { window.SGCuore.numeriManche("timeline", stato.carte - Math.max.apply(null, stato.giocatori.map(function (x) { return x.restano; })), 10); } catch (e) {}   // 📊 (la carta che hanno giocato tutti)
    await rivelazione(S, { gi: gi, voti: voti, dopo: stato.giocatori.map(function (x) { return x.punti; }),
      es: { giusto: ok, anno: carta.anno, titolo: carta.titolo, fatto: carta.fatto, cat: carta._cat, nome: g.nome, scaduto: gap == null, finito: g.restano === 0,
        delta: (ok ? PUNTI : 0) * molt, doppio: doppio, errore: errore, prima: vic.prima || null, dopo: vic.dopo || null,
        detto: gap != null && detto != null ? detto : null, bonusAnno: bonus,
        rubate: rubate, ladro: ladri.length ? elenco(ladri) : null, ladri: ladri.length, presa: PUNTI * molt } });
    if (!S.vivo()) return;
    // («… ha finito le sue carte!» sta già nel risultato: niente cartello con la stessa cosa sopra, 22 dic 2026)
    var finita = attivi(stato) === 0 || stato.mazzo.length === 0;
    // (22 dic 2026: in più persone il risultato spariva da solo dopo 2 secondi, prima di averlo letto: ora aspetta il tocco come negli altri modi)
    if (finita) { await aspettaTasto(S, "🏁 La classifica ▶"); return S.vivo() ? fineTel(t, stato) : null; }
    await aspettaTasto(S, "Avanti ▶");
    if (!S.vivo()) return;
    stato.turno += 1;
    turnoTel(t, stato);
  }
  // classifica coi posti: stessi punti = stesso posto (serve anche al torneo)
  function classificaPunti(giocatori) {
    var ord = giocatori.slice().sort(function (a, b) { return b.punti - a.punti; });
    return ord.map(function (g) {
      return { id: g.id, nome: g.nome, punti: g.punti, omino: g.omino || null, pos: 1 + ord.filter(function (q) { return q.punti > g.punti; }).length };
    });
  }
  async function fineTel(t, stato) {
    var cl = classificaPunti(stato.giocatori), io = stato.giocatori[stato._io];
    if (io) tFine(stato._T, cl, function (r) { return r.nome === io.nome; }, io.restano === 0);
    var vinc = -1; stato.giocatori.forEach(function (g, i) { if (vinc < 0 && cl[0] && g.nome === cl[0].nome) vinc = i; });
    if (stato.S && stato.S.vivo()) await finaleTL(stato.S, vinc, fmtN(cl[0] ? cl[0].punti : 0) + " punti");
    if (stato.S && !stato.S.vivo()) return;
    schermataFine(t, cl, function () { partenzaTelefono(t); });
  }

  // ---------- «🧍 Ognuno la sua linea» sullo stesso telefono ----------
  // Ognuno parte con due carte sue (già girate). A ogni giro esce una carta: il telefono passa di mano e ognuno la mette nella
  // SUA linea (vede solo la sua), poi tutti insieme si vede il risultato. Vince chi arriva prima a vinci carte messe bene
  function partenzaLinee(t) {
    var imp = t.impostazioni || {}, vinci = vinciDi(imp);
    var stato = { mazzo: mazzoNuovo(imp), linee: true, vinci: vinci, lin: {}, spar: null, giro: 0, carta: null,
      giocatori: t.giocatori.map(function (n, i) { return { id: "p" + i, nome: n, omino: gettonePre(n, i), ok: 0, fin: 0, punti: 0, restano: 1 }; }) };
    // le carte di partenza: due a testa, diverse per ognuno
    stato.giocatori.forEach(function (g) { stato.lin[g.id] = cartePartenza(stato.mazzo); });
    var prof = window.SGNube && SGNube.disponibile() && SGNube.profilo();
    stato._io = -1;
    if (prof) stato.giocatori.forEach(function (g, i) { if (stato._io < 0 && g.nome === prof.nome) stato._io = i; });
    stato._T = stato._io >= 0 ? creaTraccia({ online: false, carte: vinci, tutteCat: tutteLeCategorie(imp) }) : null;
    stato.S = creaStudio(t, stato.giocatori, { io: -1, esci: t.esci, titolo: OPZ_STUDIO.titolo, logo: OPZ_STUDIO.logo, punti: OPZ_STUDIO.punti });
    stato.S.vinciL = vinci;   // (i leggii non leggono mai più carte di quelle per vincere)
    leggiiL(stato.S, stato.giocatori);
    apertura(stato.S).then(function () { cartaTel(t, stato); });
  }
  // la barra in alto: le carte messe bene ("3/10") o la medaglia di chi ha finito
  function hudL(giocatori, vinci, meId) {
    return giocatori.map(function (g) {
      return { id: g.id, nome: g.nome, omino: g.omino || null, via: !!g.via, _me: g.id === meId, punti: g.fin > 0 ? 1000 - g.fin : (g.ok || 0),
        testo: g.fin > 0 ? medaglia(g.fin) : contaL(g, vinci) };
    });
  }
  async function cartaTel(t, stato) {
    var S = stato.S;
    if (!S.vivo()) return;
    var gioc = giocanoL(stato);
    if (!gioc.length || !stato.mazzo.length) return fineLinee(t, stato);
    var carta = stato.carta = stato.mazzo.pop();
    segnaVista(carta); precaricaFoto(carta); precaricaFoto(stato.mazzo[stato.mazzo.length - 1]);
    stato.giro++;
    var solo = stato.giocatori.length === 1;   // (da solo: niente telefono da passare)
    ST.logoSchermo(S); leggiiL(S, stato.giocatori); cartelliGiu(S); tutteNormali(S); accendiSolo(S, -1);
    if (stato.spar) terzo(S, null, "⚔️ Spareggio!", "La giocano solo " + nomiDi(stato.giocatori, stato.spar.ids), "⚔️");
    else terzo(S, null, "🃏 Carta " + stato.giro, solo ? "Mettila nella tua linea!" : "Ognuno la mette nella sua linea", "🃏");
    await dorme(1500); viaTerzo(S);
    // uno alla volta, in segreto: ognuno vede SOLO la sua linea
    var mosse = {};
    for (var k = 0; k < gioc.length; k++) {
      var g = gioc[k], gi = stato.giocatori.indexOf(g);
      if (!S.vivo()) return;
      if (!solo) {   // (come il furto uno alla volta: i cartellini di chi ha già scelto restano su)
        accendiSolo(S, gi); await suLeggio(S, gi, 800); faccia(S, gi, "pensa");
        terzo(S, gi, "Passa il telefono a " + g.nome, "🃏 La mette nella sua linea", "📱");
        await aspettaTasto(S, "📱 Sono " + g.nome + (g.nome.length > 11 ? " ▶" : ", tocca a me ▶"));
        viaTerzo(S); faccia(S, gi, null);
      }
      if (!S.vivo()) return;
      FX.turno();
      await suSchermo(S, 800);
      var sc = await scegliSulloSchermo(S, { giocatori: hudL(stato.giocatori, stato.vinci), turnoId: g.id, nome: g.nome, carta: carta, linea: stato.lin[g.id] || [],
        sotto: stato.spar ? "⚔️ Spareggio: mettila giusta da solo!" : "Messe bene: " + fmtN(okVista(g.ok, stato.vinci)) + " su " + stato.vinci, chiave: "locL|" + chiaveCarta(carta) + "|" + g.id });
      if (!S.vivo()) return;
      mosse[g.id] = sc.gap;
      ST.logoSchermo(S);   // via subito la sua linea dal maxischermo: chi viene dopo non deve vederla
      FX.voto(); cartello(S, gi, "su", null);
    }
    // tutti insieme: la carta si gira
    var r = chiudiL(stato, carta, mosse);
    try { window.SGCuore.numeriManche("timeline", stato.giro, 10); } catch (e) {}   // 📊 (a quale carta si arriva)
    var mio = stato._io >= 0 ? r.risultati.filter(function (x) { return x.id === stato.giocatori[stato._io].id; })[0] : null;
    if (mio) tPiazza(stato._T, mio.giusto, carta._cat);
    var V = { giocatori: stato.giocatori, lin: stato.lin, vinci: stato.vinci, spar: stato.spar,
      esitoL: { anno: carta.anno, titolo: carta.titolo, fatto: carta.fatto || "", cat: carta._cat, risultati: r.risultati, arrivi: r.arrivi, spar: r.spar, fine: r.fine, giro: stato.giro } };
    accendiSolo(S, -1);
    await rivelazioneL(S, V, null);
    if (!S.vivo()) return;
    if (r.fine || !stato.mazzo.length) { await aspettaTasto(S, "🏁 La classifica ▶"); return fineLinee(t, stato); }
    await aspettaTasto(S, "Prossima carta ▶");
    cartaTel(t, stato);
  }
  async function fineLinee(t, stato) {
    var cl = classificaL(stato.giocatori), io = stato.giocatori[stato._io];
    if (io) tFine(stato._T, perTrofei(cl), function (r) { return r.nome === io.nome; }, io.fin > 0);
    var vinc = -1; stato.giocatori.forEach(function (g, i) { if (vinc < 0 && cl[0] && g.id === cl[0].id) vinc = i; });
    if (stato.S && stato.S.vivo()) await finaleTL(stato.S, vinc, finaleL(cl, stato.vinci));
    if (stato.S && !stato.S.vivo()) return;
    schermataFine(t, cl, function () { partenzaTelefono(t); }, { linee: true, vinci: stato.vinci });
  }
  // sotto "… vince!": "Primo a 10 carte!" (o le carte, se è finito il mazzo)
  function finaleL(cl, vinci) { return cl[0] && cl[0].fin === 1 ? "Primo a " + carteTx(vinci) + "!" : carteTx(okVista(cl[0] ? cl[0].punti : 0, vinci)) + " messe bene"; }
  // il risultato: la carta si gira e svela l'anno; per me (myId) se è entrata nella mia linea o dove andava; poi tutti in fila con
  // le carte messe bene ("7/10"). V = { esitoL, giocatori, lin, vinci }
  function nodoEsitoL(el, V, myId) {
    var es = V.esitoL || {}, ic = infoCat(es.cat), ris = (es.risultati || []).slice(), mio = null;
    ris.forEach(function (r) { if (r.id === myId) mio = r; });
    var molti = ris.length > 6, lin = myId != null && V.lin ? V.lin[myId] || [] : [];
    function gDi(id) { return V.giocatori.filter(function (g) { return g.id === id; })[0] || null; }
    var gMio = mio ? gDi(mio.id) : null;
    // (chi non ha un risultato suo, chi guarda e lo stesso telefono: verde e festa solo se qualcuno l'ha messa giusta; prima era sempre verde col «📅 anno» ripetuto)
    var nGiusti = ris.filter(function (r) { return r.giusto; }).length, festa = mio ? mio.giusto : nGiusti > 0;
    var verd = mio ? (mio.giusto ? "✅ Giusta! Ne hai " + (gMio ? suL(gMio, V.vinci) : fmtN(okVista(mio.ok, V.vinci)) + " su " + V.vinci) : mio.scelto ? "❌ Sbagliata: per te va via" : "⏰ Tempo scaduto: va via")
      : !nGiusti ? "❌ Nessuno l'ha messa giusta" : ris.length === 1 ? "✅ Giusta!" : nGiusti === ris.length ? "✅ Giusta per tutti!" : "✅ Giusta per " + fmtN(nGiusti) + " su " + fmtN(ris.length);
    // sbagliata: dove andava nella MIA linea (che è rimasta com'era) e di quanto ho sbagliato
    var andava = null;
    if (mio && !mio.giusto && lin.length) {
      var gg = lin.filter(function (e) { return e.anno < es.anno; }).length, err = mio.scelto ? erroreAnni(lin, mio.gap, es.anno) : null;
      andava = "📍 Andava «" + primaMinuscola(etichettaSlot(lin, gg)) + "»" + (err ? " · " + testoErrore(err) : "");
    }
    var an = annunciL(es, V.giocatori, V.vinci).slice(0, 2);
    var box = el("div", { class: "tl-esito tl-esito-t tl-sosp" + (molti ? " molti" : "") }, [
      nodoCarta(el, { anno: es.anno, titolo: es.titolo, cat: es.cat, cls: "corta" }),   // (🎰 il contatore, 14 dic 2026)
      el("div", { class: "tl-verdetto " + (festa ? "giusto" : "sbagliato"), text: verd }),
      andava ? el("div", { class: "tl-andava", text: andava }) : null
    ]);
    // (lo spareggio con la sua spiegazione sotto: «la prossima carta la giocano solo loro», «un'altra carta»…)
    // (21 nov 2026, scelta F del proprietario: annunci ed elenco dicevano già chi l'aveva messa giusta prima che si girassero i
    //  cartellini in alto. Ora restano al loro posto ma nascosti, «tl-poi», e compaiono dopo i cartellini: li accende rivelazioneL)
    an.forEach(function (a) { box.appendChild(el("div", { class: "tl-delta su tl-poi", text: a[0] })); if (a[2] === "⚔️" && a[1]) box.appendChild(el("div", { class: "tl-delta-sub tl-poi", text: a[1] })); });
    if (!molti && !andava && !an.length && es.fatto) box.appendChild(el("div", { class: "tl-desc-es", text: es.fatto }));
    // prima chi l'ha messa giusta, poi chi ha sbagliato, poi chi non ha scelto
    function ordine(r) { return r.giusto ? 0 : r.scelto ? 1 : 2; }
    ris.sort(function (a, b) { return ordine(a) - ordine(b) || b.ok - a.ok; });
    var ul = el("ul", { class: "tl-tutti tl-poi" + (ris.length >= 4 ? " due" : "") });
    ris.forEach(function (r) {
      var g = gDi(r.id); if (!g) return;
      ul.appendChild(el("li", { class: r.giusto ? "si" : "no" }, [
        el("span", { class: "av", html: avatarDi(g, r.giusto ? "esulta" : null) }),
        el("span", { class: "nm", text: (r.giusto ? "✅ " : r.scelto ? "❌ " : "⏰ ") + g.nome + (r.id === myId ? " (tu)" : "") }),
        el("span", { class: "d" + (g.fin > 0 ? " fin" : ""), text: g.fin > 0 ? medaglia(g.fin) + " " + fmtN(okVista(r.ok, V.vinci)) : contaL(g, V.vinci) })
      ]));
    });
    box.appendChild(ul);
    box._poi = an.length && andava ? "stretto" : "";
    return box;
  }
  function vediPoi(S) { [].forEach.call(S.sch.querySelectorAll(".tl-poi"), function (e) { e.classList.add("vedi"); }); }
  async function rivelazioneL(S, V, myId, gia) {
    var el = S.t.el, es = V.esitoL || {}, mio = null;
    function idx(id) { for (var i = 0; i < V.giocatori.length; i++) if (V.giocatori[i].id === id) return i; return -1; }
    (es.risultati || []).forEach(function (r) { if (r.id === myId) mio = r; });
    var festa = mio ? mio.giusto : (es.risultati || []).some(function (r) { return r.giusto; });   // (come nel risultato: per chi non ha un risultato suo, festa solo se qualcuno l'ha messa giusta)
    viaBarra(S); fermaTimer(S);
    await suSchermo(S, 700);
    if (!S.vivo()) return;
    vuota(S.sch);
    var box = nodoEsitoL(el, V, myId);
    S.sch.appendChild(box);
    await svelaConta(S, box, festa, gia);   // 🎰 il contatore (14 dic 2026)
    if (!S.vivo()) return;
    if (festa) { FX.giusto(); coriandoliDietro(S.sch); } else FX.sbagliato();
    vibra(35);
    await dorme(1100);
    if (!S.vivo()) return;
    var fl = S.sch.querySelector(".tl-flip"); if (fl) fl.classList.add("fatto");   // carta girata: piatta (niente 3D mentre la telecamera si muove)
    // sui leggii si girano i cartellini: ✅ chi l'ha messa giusta nella sua linea, ❌ chi ha sbagliato, ⏰ chi non ha scelto
    var gir = [];
    (es.risultati || []).forEach(function (r) { var i = idx(r.id); if (i >= 0) gir.push({ i: i, r: r }); });
    if (gir.length) {
      gir.forEach(function (x) { cartello(S, x.i, "su"); });
      await largo(S, 900); await dorme(300);
      var gira = function (x) {
        cartello(S, x.i, "gira", x.r.giusto);
        var f = S.L[x.i] && S.L[x.i].cart && S.L[x.i].cart.querySelector(".f.r"); if (f) f.textContent = x.r.giusto ? "✅" : x.r.scelto ? "❌" : "⏰";
        // (nello spareggio il leggio resta a vinci: niente «+1» che non si vede)
        faccia(S, x.i, x.r.giusto ? "esulta" : "triste"); puntiLeggio(S, x.i, okVista(x.r.ok, V.vinci), x.r.giusto && x.r.ok <= V.vinci ? 1 : 0);
      };
      if (S.file === 1) {
        for (var k = 0; k < gir.length; k++) { if (!S.vivo()) return; gira(gir[k]); await dorme(300); }
        pubblico(S, mio && !mio.giusto ? "ohh" : "applauso");
        await dorme(1300);
      } else {
        var perIdx = {}; gir.forEach(function (x) { perIdx[x.i] = x; });
        for (var f2 = 0; f2 < S.file; f2++) await panFila(S, f2, 1500, function (i) { if (perIdx[i]) gira(perIdx[i]); });
        await dorme(600);
      }
    }
    if (!S.vivo()) return;
    vediPoi(S);   // (girati i cartellini: ora annunci ed elenco)
    // chi è arrivato in fondo (il suo posto) e lo spareggio. Il momento che conta, se sono arrivato io, vibra
    var an = annunciL(es, V.giocatori, V.vinci);
    if (myId != null && (es.arrivi || []).some(function (x) { return x.id === myId; })) setTimeout(function () { vibra([30, 60, 30]); }, 900);
    for (var a = 0; a < an.length; a++) {
      if (!S.vivo()) return;
      var ia = an[a][3] != null ? idx(an[a][3]) : -1;
      cartelliGiu(S); tutteNormali(S);
      if (ia >= 0) { lampo(S); accendiSolo(S, ia); await suLeggio(S, ia, 800); faccia(S, ia, "esulta"); leggioL(S, ia, V.giocatori[ia], 0); }
      else { accendiSolo(S, -1); await largo(S, 700); }
      terzo(S, ia >= 0 ? ia : null, an[a][0], an[a][1], an[a][2]);
      pubblico(S, an[a][2] === "🏆" ? "ovazione" : "applauso");
      if (an[a][2] === "🏆") coriandoliDietro(S.sch);
      await dorme(1900); viaTerzo(S);
    }
    leggiiL(S, V.giocatori);
    cartelliGiu(S); tutteNormali(S); accendiSolo(S, -1);
    if (S.vivo()) await suSchermo(S, 700);   // di nuovo sul maxischermo: chi l'ha messa giusta, da leggere
  }

  // =========================================================
  //  MODALITÀ ONLINE (host-authoritative, con votazione)
  // =========================================================
  function indexById(st, id) { for (var i = 0; i < st.giocatori.length; i++) if (st.giocatori[i].id === id) return i; return -1; }
  function trovaG(vm, id) { for (var i = 0; i < vm.giocatori.length; i++) if (vm.giocatori[i].id === id) return vm.giocatori[i]; return null; }
  // quanto dura il risultato prima di ripartire da soli: la rivelazione (più lunga se ci sono voti) e qualche secondo per leggere
  // (14 dic 2026, il Cervello: il risultato resta LEGGI = 8 secondi da quando si è visto l'esito, non 15-22. Prima dell'esito: 0,7 s per
  //  arrivare sul risultato e il contatore; dopo, l'esito resta almeno 8 s e comunque 2,5 s dopo che hanno finito di girarsi i cartellini)
  function durataEsito(nVoti, finito, nGioc, lungo) {
    var dopo = (lungo ? 1500 : 900) + 650 + 1300 + (nVoti ? (nGioc > 4 ? 2 * 1800 + 900 + 800 : 900 + 350 + 420 * nVoti + 1300) : 0);
    return 700 + SV_REV + Math.max(LEGGI, dopo + 2500);
  }
  // «⚡ Tutti insieme» e «🧍 Ognuno la sua linea»: dopo l'esito i cartellini di tutti (e gli annunci di chi arriva in fondo)
  function durataEsitoT(n, annunci) {
    var dopo = 1100 + (n > 4 ? 2 * 1500 + 600 : 900 + 300 + 300 * n + 1300) + (annunci || 0) * 2600 + 700;
    return 700 + SV_REV + Math.max(LEGGI, dopo + 2500);
  }
  function vmDa(st) {
    var g = st.giocatori, c = g.length ? g[st.turno % g.length] : null;
    return {
      fase: st.fase, codice: st.codice, pronta: !!st.pronta, n: st.n, partita: st.partita,
      // il tempo che resta (non l'ora dell'host: gli orologi dei telefoni possono essere diversi)
      resta: st.scadenza ? Math.max(0, st.scadenza - Date.now()) : null, durata: st.durata || null,
      scelta: st.scelta != null ? st.scelta : null,
      // («🧍 Ognuno la sua linea»: ok = carte messe bene, fin = il posto di chi ha finito)
      giocatori: g.map(function (x) { return { id: x.id, nome: x.nome, restano: x.restano, punti: x.punti, omino: x.omino || null, via: !!x.via, cambio: !!x.cambio, ok: x.ok || 0, fin: x.fin || 0 }; }),
      turnoId: c ? c.id : null, turnoNome: c ? c.nome : "",
      linea: st.linea.map(function (e) { return { anno: e.anno, titolo: e.titolo, fatto: e.fatto || "", cat: e._cat }; }),
      // la spiegazione no (si vede nel risultato); per i ricordi chi l'ha scritto (non lo gioca e non vota)
      carta: st.carta ? { titolo: st.carta.titolo, cat: st.carta._cat, autore: st.carta.autore || null, autoreNome: st.carta.autoreNome || null } : null,
      // «✋ Rubala»: chi ha già deciso (SOLO gli id: chi ruba e dove resta segreto fino al risultato)
      hannoVotato: Object.keys(st.voti || {}), esito: st.esito || null, classifica: st.classifica || null,
      // le regole nuove: l'anno (📅), l'ultima carta doppia, gli anni della partita
      annoOn: !!st.annoOn && !st.linee, doppio: !!st.doppio, anni: st.anni || null,
      // «🔄 Cambia carta» (una volta a partita, solo a turno): cambi = quante volte è cambiata la carta in questo turno
      cambiOn: !st.linee && !insiemeOra(st) && st.mazzo.length > 0, cambi: st.cambi || 0,
      // «📸 I nostri ricordi» in saletta: quanti e di chi (i fatti e gli anni restano sull'host)
      ricordiOn: st.ricordiOn !== false && !st.linee, nRic: contaRicordi(st), ricDa: daChiRicordi(st),
      guarda: (st.guarda || []).slice(),   // nella Sala: chi questa volta guarda soltanto
      prossimi: (st.prossimi || []).map(function (x) { return { id: x.id, nome: x.nome }; }),   // chi entra al giro dopo (con l'id: sa di essere dentro)
      // "⚡ Tutti insieme": la carta numero giro (di carte); chi ha già scelto (SOLO gli id: dove l'ha messa resta segreto
      // fino al risultato), il risultato di tutti e chi ha già toccato "⏩ Avanti"
      insieme: insiemeOra(st), giro: st.giro || 0, hannoScelto: Object.keys(st.mosse || {}),
      esitoT: st.esitoT || null, avanti: Object.keys(st.avanti || {}),
      // «🧍 Ognuno la sua linea»: le linee di tutti (le carte girate, si vedono: dove mettono la carta di adesso invece NO,
      // va solo a chi guarda col messaggio "spia"), lo spareggio e il risultato della carta
      linee: !!st.linee, vinci: st.vinci || VINCI, lin: st.linee ? linVm(st.lin) : null,
      spar: st.spar ? { ids: st.spar.ids.slice(), posto: st.spar.posto } : null, esitoL: st.esitoL || null,
      // servono agli ospiti per i trofei e alla saletta (in saletta: le carte vere, se il mazzo non basta per tutti)
      carte: st.linee ? st.vinci : st.iniziata ? st.carte : (insiemeOra(st) ? carteInsieme(st.carte, st.mazzo.length) : carteGiuste(st.carte, st.mazzo.length, g.length)), tutteCat: st.tutteCat, nCat: st.nCat
    };
  }
  // le linee nella foto: anno, titolo e categoria (la spiegazione la ritrova ogni telefono da sé: la foto resta piccola)
  function linVm(lin) {
    var out = {}; Object.keys(lin || {}).forEach(function (id) { out[id] = lin[id].map(function (e) { return { anno: e.anno, titolo: e.titolo, cat: e._cat || e.cat }; }); });
    return out;
  }
  // la spiegazione di una carta ("fatto"), dalle carte del gioco che ogni telefono ha già
  var FATTI = null;
  function fattoDi(e) {
    if (e.fatto != null) return e.fatto;
    if (!FATTI) { FATTI = {}; pescaDati(null).forEach(function (x) { FATTI[chiaveEv(x)] = x.fatto || ""; }); }
    return FATTI[(e.cat || e._cat || "") + "|" + e.titolo] || "";
  }
  // «⚡ Tutti insieme» solo se è stato scelto nelle regole (il vecchio «✨ Decide il gioco», "auto", ora vale a turno)
  // («🧍 Ognuno la sua linea» non è mai tutti insieme: ha le sue fasi)
  function insiemeOra(st) { return st.linee ? false : st.iniziata ? !!st.insieme : st.gara === "insieme"; }
  function contaRicordi(st) {
    if (st.ricordiOn === false) return 0;
    var n = 0, k; for (k in (st.ricordi || {})) n += st.ricordi[k].length;
    return n;
  }
  function daChiRicordi(st) {
    var out = [], k; if (st.ricordiOn === false || st.iniziata) return out;
    for (k in (st.ricordi || {})) if (st.ricordi[k].length && st.ricNomi[k]) out.push(st.ricNomi[k]);
    return out.slice(0, 10);
  }

  // ---- la partita dell'host si ricorda col modo comune (t.ricorda / t.ripresa): se ricarica la pagina la riprende ----
  // (il mazzo si ricorda come chiavi delle carte e si rifà alla ripresa)
  function chiaveEv(e) { return (e._cat || "") + "|" + e.titolo; }
  // (il mazzo si ricorda come numeri: il posto della carta nell'elenco di tutte le carte, uguale su ogni telefono.
  // Così la copia per l'host di riserva resta piccola: con le chiavi intere erano più di 60 KB. I «📸 ricordi» del
  // gruppo non sono nell'elenco: restano come chiave e si ritrovano tra i ricordi della partita, salvati interi)
  function rifaiMazzo(chiavi, ricordi) {
    var lista = pescaDati(null), tutte = {}; lista.forEach(function (e) { tutte[chiaveEv(e)] = e; });
    (ricordi || []).forEach(function (e) { tutte[chiaveEv(e)] = e; });
    return (chiavi || []).map(function (k) { return typeof k === "number" ? lista[k] : tutte[k]; }).filter(Boolean);
  }
  var POS_CARTE = null, POS_N = -1;
  function mazzoInNumeri(mazzo) {
    var n = 0; (window.SG_CATEGORIE || []).forEach(function (c) { n += (c.eventi || []).length; });
    if (!POS_CARTE || POS_N !== n) { POS_CARTE = {}; POS_N = n; pescaDati(null).forEach(function (e, i) { POS_CARTE[chiaveEv(e)] = i; }); }
    var pos = POS_CARTE;
    return mazzo.map(function (e) { var k = chiaveEv(e); return pos[k] != null ? pos[k] : e._cat === "noi" ? k : null; }).filter(function (n) { return n != null; });
  }
  function idPartita() { return Math.random().toString(36).slice(2, 8); }

  // la partita lasciata a metà (pagina ricaricata, app chiusa) riparte da sola quando l'app riapre la STESSA stanza
  // (lo fa il core, con lo stesso codice, e la passa in t.ripresa): punti, linea e carte restano, gli amici rientrano da soli.
  function hostCrea(t) {
    if (!(window.SGNet && SGNet.disponibile())) return schermataNoNet(t);
    try { localStorage.removeItem("sg-tl-host"); } catch (e) {}   // (il salvataggio di prima, fatto in casa: non serve più)
    var R0 = t.ripresa && t.ripresa.stato;
    hostAvvia(t, R0 && R0.st ? { st: R0.st, T: R0.T || null } : null);
  }
  function hostAvvia(t, sv) {
    REG = null;
    var IO = t.mioId || "host";   // io che tengo la partita ("host", o l'amico che ha preso il posto dell'host)
    var carte = (t.impostazioni && t.impostazioni.carte) || 5, imp = t.impostazioni || {};
    var nomeHost = (t.giocatori && t.giocatori[0]) || "Host";
    var st = {
      mazzo: mazzoNuovo(imp), linea: [], turno: 0, n: 0, carta: null, esito: null, classifica: null,
      fase: "lobby", iniziata: false, carte: carte, codice: "…", scelta: null, voti: {}, scadenza: null, durata: null, _to: null,
      tutteCat: tutteLeCategorie(imp), nCat: quanteCategorie(imp), T: null, partita: idPartita(), pronta: false,
      gara: imp.gara || "turno", insieme: imp.gara === "insieme", giro: 0, mosse: {}, avanti: {}, esitoT: null, inizio: 0,   // "⚡ Tutti insieme"
      // le regole nuove: «📅 Dimmi l'anno», l'ultima carta doppia, «📸 I nostri ricordi»
      // (st.voti = chi ha deciso nel «✋ Rubala»: id → il posto scelto, −1 = «👍 Passo»)
      annoOn: imp.anno !== false, ricordiOn: imp.ricordi !== "no", anni: null,
      annoDetto: null, doppio: false,
      ricordi: {}, ricNomi: {}, ricPool: [],   // i ricordi di chi è entrato (per id) e quelli entrati nel mazzo di questa partita
      giocatori: [{ id: IO, nome: nomeHost, restano: carte, punti: 0, omino: mioAvatar(nomeHost) }],
      guarda: [],   // nella Sala: chi non è stato scelto per giocare (guarda soltanto; con l'id, così sa di essere entrato)
      prossimi: [],   // chi è arrivato a partita cominciata: { id, nome, omino }, entra all'inizio del giro dopo (non si salva: rimanda il join)
      // «🧍 Ognuno la sua linea»: le linee per id, lo spareggio, il risultato della carta; pubblico = chi guarda col link (cb.onGuarda)
      linee: imp.linee === true, vinci: vinciDi(imp), lin: {}, spar: null, esitoL: null, pubblico: {}
    };
    st.ricordi[IO] = mieiRicordi(); st.ricNomi[IO] = nomeHost;
    // i ricordi che arrivano da un amico: puliti e al massimo 12 (al massimo 16 amici li portano)
    function prendiRicordi(id, nome, l) {
      if (!Array.isArray(l)) return false;
      if (!st.ricordi[id] && Object.keys(st.ricordi).length >= 16) return false;
      var p = leggiRicordi(l.slice(0, MAX_RICORDI * 2)), prima = JSON.stringify(st.ricordi[id] || []);
      st.ricordi[id] = p; st.ricNomi[id] = nome;
      return JSON.stringify(p) !== prima;
    }
    function corr() { return st.giocatori[st.turno % st.giocatori.length]; }
    function gDi(id) { var i = indexById(st, id); return i >= 0 ? st.giocatori[i] : null; }
    function clearTo() { if (st._to) { clearTimeout(st._to); st._to = null; } }
    // (grazia: il tempo che si vede finisce a ms, ma le mosse ancora in viaggio si aspettano un attimo in più)
    function arma(ms, fn, grazia) { clearTo(); st.durata = ms; st.scadenza = Date.now() + ms; st._to = setTimeout(fn, ms + (grazia || 0)); }
    var visti = {};   // chi è arrivato a partita cominciata (gli rimando la foto una volta)
    // "⚙️ Regole" in saletta: categorie e carte a testa nuove (il mazzo si rifà con le categorie scelte)
    t.onRegole = function (im) {
      if (st.iniziata) return;
      imp = im || {};
      st.gara = imp.gara || "turno"; st.insieme = imp.gara === "insieme";
      st.annoOn = imp.anno !== false; st.ricordiOn = imp.ricordi !== "no";
      st.linee = imp.linee === true; st.vinci = vinciDi(imp);   // «🧍 Ognuno la sua linea»
      st.carte = imp.carte || (st.insieme ? 10 : 5); st.mazzo = mazzoNuovo(imp); st.tutteCat = tutteLeCategorie(imp); st.nCat = quanteCategorie(imp);
      st.giocatori.forEach(function (g) { g.restano = st.carte; });
      bd();
    };

    // la partita di prima (t.ripresa): si riprende anche sulla classifica finale (gli XP non si ridanno: lo controlla il core)
    var ripresa = !!(sv && sv.st && sv.st.fase !== "lobby");
    var rete = SGNet.ospita("timeline", {
      onCodice: function (c) { st.codice = c; bd(); },
      onConnesso: function () { st.pronta = true; bd(); },
      // chi guarda soltanto col link (il core non lo fa vedere al gioco): «🧍 Ognuno la sua linea», può guardare le linee
      onGuarda: function (id) {
        if (!id || st.pubblico[id]) return;
        if (Object.keys(st.pubblico).length >= 30) return;
        st.pubblico[id] = 1; spia(true);
      },
      onAddio: function (id) {
        if (!st.iniziata && st.ricordi[id]) { delete st.ricordi[id]; delete st.ricNomi[id]; }   // (in saletta i suoi ricordi se ne vanno con lui)
        var kG = st.guarda.indexOf(id); if (kG >= 0) { st.guarda.splice(kG, 1); bd(); return; }
        var kP = st.prossimi.map(function (x) { return x.id; }).indexOf(id); if (kP >= 0) { st.prossimi.splice(kP, 1); bd(); return; }
        var g = gDi(id); if (!g) { if (!st.iniziata) bd(); return; }
        // nella saletta si toglie e basta; a partita iniziata resta al suo posto (grigio): se torna riprende con punti e carte
        if (!st.iniziata) { st.giocatori.splice(indexById(st, id), 1); bd(); return; }
        if (g.via || g.id === IO) return;
        g.via = true;   // (se aveva già deciso se rubarla, la decisione vale: 27 dic 2026, come in «Tutti insieme»)
        dopoUscita(id);
        bd();
      },
      onMsg: function (id, m) {
        if (!m || !m.t) return;
        var g = gDi(id);
        // «📸 I nostri ricordi»: chi entra li porta (anche chi guarda), e li riscrive dalla saletta
        if (m.t === "ricordi") { if (!st.iniziata && prendiRicordi(id, g ? g.nome : String(m.nome || "Amico").slice(0, 16), m.l)) bd(); return; }
        if (m.t === "join" && !st.iniziata && m.ricordi) prendiRicordi(id, g ? g.nome : String(m.nome || "Amico").slice(0, 16), m.ricordi);
        if (m.t === "join") {
          prendiViste(m);
          if (g) { torna(g); return; }   // c'era già (rientra, o si ricollega): stesso posto, rimando la foto
          var nomeJ = String(m.nome || "Amico").slice(0, 16);
          // nella Sala gioca solo chi è stato scelto: gli altri guardano (il loro id nella foto: sanno di essere entrati)
          if (st.guarda.indexOf(id) >= 0 || (t.puoSedersi && !t.puoSedersi(id, nomeJ))) {
            if (st.guarda.indexOf(id) < 0) st.guarda.push(id);
            bd(); return;
          }
          if (!st.iniziata && st.giocatori.length < MAX_GIOCATORI) {
            st.giocatori.push({ id: id, nome: nomeJ, restano: st.carte, punti: 0, omino: avatarValido(m.omino) });
            bd(); return;
          }
          // partita già cominciata: aspetta in «prossimi» (il suo id nella foto: sa di essere dentro) ed entra all'inizio del
          // giro dopo (⚡ tutti insieme: alla carta dopo), con 0 punti e le carte che restano agli altri. MAI subito tra i
          // giocatori: a metà giro cambierebbe a chi tocca
          if (st.iniziata && st.giocatori.length + st.prossimi.length < MAX_GIOCATORI) {
            if (!st.prossimi.some(function (x) { return x.id === id; })) st.prossimi.push({ id: id, nome: nomeJ, omino: avatarValido(m.omino) });
            bd(); return;
          }
          // (stanza piena a partita cominciata: guarda e basta)
          if (st.iniziata) { if (!visti[id]) { visti[id] = 1; invia(); } return; }
          rete.inviaVeloce({ t: "pieno", to: id, vm: vmDa(st) });   // stanza piena: glielo dico una volta sola
          return;
        }
        // «🧍 Ognuno la sua linea»: chi guarda (anche chi aspetta o guarda nella Sala) chiede dove l'hanno messa (ha ricaricato)
        if (m.t === "spiami") { if (Date.now() - (st.tSpiami || 0) > 800) { st.tSpiami = Date.now(); spia(true); } return; }
        if (!g) return;
        if (g.via) torna(g);   // si è rifatto vivo
        if (m.n != null && m.n !== st.n) return;   // mossa di un turno vecchio (arrivata in ritardo): non vale
        if (m.t === "scelta" && m.c != null && m.c !== (st.cambi || 0)) return;   // (il posto era per la carta di prima di «🔄 Cambia carta»)
        if (m.t === "scelta") scelta(id, m.gap, m.anno);
        else if (m.t === "ruba") ruba(id, m.gap);
        else if (m.t === "cambia") cambiaCarta(id);
        else if (m.t === "voto") ruba(id, null);   // (un telefono con l'app di prima: il suo 👍/👎 vale «👍 Passo»)
        else if (m.t === "posa") posa(id, m.gap, m.anno);
        else if (m.t === "avanti") { if (st.linee) avantiL(id); else if (st.insieme) avantiT(id); else if (st.fase === "esito" && corr().id === id) prossimo(); }
      },
      // (arriva solo se il primo collegamento non riesce: a partita cominciata la rete si ricollega da sola)
      onErrore: function (e) { clearTo(); t.ricorda(null); schermataErrore(t, "Non riesco ad aprire la stanza. " + codiceErrore(e)); }
    }, { ripresa: ripresa });   // (gli amici non tornano in saletta: la partita riprende)
    if (!rete) return schermataNoNet(t);
    // la stanza riaperta è quella della partita ricordata: la partita riprende da dove era
    if (ripresa) {
      var o = sv.st;
      ["linea", "turno", "n", "carta", "esito", "fase", "carte", "scelta", "voti", "tutteCat", "nCat", "giocatori", "partita", "riprEsito",
       "insieme", "giro", "mosse", "avanti", "esitoT", "classifica", "gara", "annoOn", "ricordiOn", "anni", "annoDetto", "doppio",
       "ricPool", "ricordi", "ricNomi", "linee", "vinci", "spar", "esitoL"].forEach(function (k) { if (o[k] !== undefined) st[k] = o[k]; });
      st.mazzo = rifaiMazzo(o.mazzo, o.ricPool); st.iniziata = true; st.codice = rete.codice || st.codice; st.T = sv.T || null;
      // «🧍 Ognuno la sua linea»: le linee si ricordano come numeri (come il mazzo) e si rifanno qui
      if (o.lin) { st.lin = {}; Object.keys(o.lin).forEach(function (id) { st.lin[id] = rifaiMazzo(o.lin[id]); }); }
      // ho preso il posto dell'host sparito (host di riserva): i trofei sono i miei (quelli contati da ospite), non i suoi
      if (t.ripresa && t.ripresa.daRiserva) st.T = caricaT(chiaveT(st.codice, st, IO)) || creaTraccia({ online: true, carte: st.carte, tutteCat: st.tutteCat });
      st.giocatori.forEach(function (g) { if (g.id !== IO) g.via = true; });   // gli amici tornano "dentro" appena si rifanno vivi
      if (st.fase !== "fine") riprendi();   // (sulla classifica finale si resta lì)
    }
    function invia() { rete.invia({ t: "vm", vm: vmDa(st) }); }
    function bd() { invia(); spia(); salva(); disegna(); vici(); }
    // «🧍 Ognuno la sua linea»: chi può guardare le linee degli altri mentre piazzano (chi ha finito, chi non gioca lo spareggio,
    // chi guarda nella Sala o col link, chi aspetta di entrare). Mai chi gioca questa carta
    function guardoni() {
      var gioc = giocanoL(st).map(function (g) { return g.id; }), per = [];
      function metti(id) { if (id && per.indexOf(id) < 0 && gioc.indexOf(id) < 0) per.push(id); }
      st.giocatori.forEach(function (g) { metti(g.id); });
      st.guarda.forEach(metti); st.prossimi.forEach(function (x) { metti(x.id); });
      Object.keys(st.pubblico || {}).forEach(metti); Object.keys(visti).forEach(metti);
      return per;
    }
    // dove hanno messo la carta quelli che giocano: SOLO a chi guarda (messaggio a parte, mai nella foto che va a tutti; niente anni)
    var spiaK = "";
    function mosseGap() { var o = {}; Object.keys(st.mosse || {}).forEach(function (id) { o[id] = st.mosse[id].gap; }); return o; }
    function spia(forza) {
      if (!st.linee || st.fase !== "lp") { spiaK = ""; return; }
      var per = guardoni().filter(function (id) { return id !== IO; });   // (io lo so già: lo vedo da qui)
      if (!per.length) return;
      var mosse = mosseGap(), k = st.n + "|" + JSON.stringify(mosse) + "|" + per.join(",");
      if (!forza && k === spiaK) return;
      spiaK = k;
      rete.inviaVeloce({ t: "spia", per: per, n: st.n, mosse: mosse });
    }
    // (host di riserva) chi porta avanti la partita se sparisco: prima chi guarda (non gioca: non ha niente da perdere)
    var viciK = "";
    function vici() {
      var l = st.guarda.concat(Object.keys(visti).filter(function (id) { return !gDi(id); })), k = l.join(",");
      if (k !== viciK && t.vici) { viciK = k; t.vici(l.length ? l : null); }
    }
    // la partita com'è adesso, per riprenderla (niente in saletta: lì non c'è niente da riprendere)
    function salva() {
      if (!st.iniziata || st.fase === "lobby") return t.ricorda(null);
      // (fase: a ogni momento nuovo la copia va SUBITO a chi prenderebbe il posto di chi ospita; prima poteva mancare l'ultimo risultato)
      t.ricorda({ fase: st.fase + "|" + st.n, T: st.T, st: {
        linea: st.linea, turno: st.turno, n: st.n, carta: st.carta, esito: st.esito, fase: st.fase, carte: st.carte, scelta: st.scelta,
        voti: st.voti, tutteCat: st.tutteCat, nCat: st.nCat, partita: st.partita, riprEsito: !!st.riprEsito, mazzo: mazzoInNumeri(st.mazzo),
        // («🧍 Ognuno la sua linea»: dove l'hanno messa non si ricorda, né va al vice: alla ripresa la carta si rigioca da capo)
        insieme: !!st.insieme, giro: st.giro || 0, mosse: st.linee ? {} : st.mosse || {}, avanti: st.avanti || {}, esitoT: st.esitoT || null, classifica: st.classifica || null,
        gara: st.gara, annoOn: !!st.annoOn, ricordiOn: st.ricordiOn !== false, anni: st.anni, annoDetto: st.annoDetto,
        doppio: !!st.doppio, ricPool: st.ricPool || [], ricordi: st.ricordi || {}, ricNomi: st.ricNomi || {},
        linee: !!st.linee, vinci: st.vinci, spar: st.spar, esitoL: st.esitoL, lin: linInNumeri(st.lin),
        giocatori: st.giocatori.map(function (g) { return { id: g.id, nome: g.nome, restano: g.restano, punti: g.punti, omino: g.omino || null, via: !!g.via, cambio: !!g.cambio, ok: g.ok || 0, fin: g.fin || 0 }; }) } });
    }
    function linInNumeri(lin) { var o = {}; Object.keys(lin || {}).forEach(function (id) { o[id] = mazzoInNumeri(lin[id]); }); return o; }

    // qualcuno è sparito: se toccava a lui si passa al prossimo (la carta torna nel mazzo), se votava non lo si aspetta
    function dopoUscita(id) {
      if (st.linee) { delete st.avanti[id]; verificaL(); verificaAvantiL(); return; }   // non lo si aspetta
      if (st.insieme) { delete st.avanti[id]; verificaTutti(); verificaAvanti(); return; }   // non lo si aspetta
      var c = corr();
      if ((st.fase === "turno" || st.fase === "votazione") && c && c.id === id) return salta();
      if (st.fase === "votazione") verificaVoti();
    }
    function salta() { clearTo(); if (st.carta) st.mazzo.unshift(st.carta); st.carta = null; st.turno += 1; iniziaTurno(); }
    function comincia() {
      if (st.iniziata || st.giocatori.length < 1) return;
      if (st.linee) return cominciaL();
      st.insieme = insiemeOra(st);
      st.iniziata = true; st.giro = 0; st.mosse = {}; st.avanti = {}; st.esitoT = null;
      st.annoDetto = null; st.doppio = false;
      st.carte = st.insieme ? carteInsieme(st.carte, st.mazzo.length) : carteGiuste(st.carte, st.mazzo.length, st.giocatori.length);
      st.giocatori.forEach(function (g) { g.restano = st.carte; g.punti = 0; g.via = false; g.cambio = false; });
      riordinaAmici(st.mazzo);   // 👥 quelle viste dagli amici sotto
      st.linea = cartePartenza(st.mazzo);
      // «📸 I nostri ricordi» di chi c'è (anche di chi guarda), sparsi tra le carte che si giocheranno
      st.ricPool = [];
      if (st.ricordiOn && st.giocatori.length >= 2) {   // (da soli i propri ricordi non si giocano: l'anno lo sai già)
        var giaR = {};
        Object.keys(st.ricordi).forEach(function (id) {
          if (id !== IO && !gDi(id) && st.guarda.indexOf(id) < 0) return;   // (se n'è andato)
          var nome = (gDi(id) || {}).nome || st.ricNomi[id] || "un amico";
          st.ricordi[id].forEach(function (s) {
            var c = cartaRicordo(s, id, nome), k = c.titolo.toLowerCase();
            if (!giaR[k] && nellEpoca(epocaAttiva(imp), c.anno)) { giaR[k] = 1; st.ricPool.push(c); }   // (negli anni scelti: «📆 Epoca»)
          });
        });
        if (st.ricPool.length) st.mazzo = mescolaRicordi(st.mazzo, st.ricPool, st.insieme ? st.carte : st.carte * st.giocatori.length);
      }
      st.anni = anniDi(st.mazzo.concat(st.linea));
      st.T = creaTraccia({ online: true, carte: st.carte, tutteCat: st.tutteCat });
      // prima la sigla dello studio (uguale su tutti i telefoni), poi il primo turno
      st.fase = "apertura"; st.scadenza = null; st.durata = null; bd();
      clearTo(); st._to = setTimeout(iniziaTurno, durataApertura(st.giocatori.length));
    }
    // chi aspettava in «prossimi» entra, con 0 punti e le carte che restano agli altri (così la partita non si allunga)
    function entrano(restano) {
      var entrati = false;
      st.prossimi.forEach(function (x) {
        if (gDi(x.id) || st.giocatori.length >= MAX_GIOCATORI || !(restano > 0)) return;
        st.giocatori.push({ id: x.id, nome: x.nome, restano: restano, punti: 0, omino: x.omino || null, cambio: false });
        entrati = true;
      });
      st.prossimi = [];
      return entrati;
    }
    // qualcuno ha ancora carte (anche se adesso è scollegato)?
    function restanoCarte() { return st.giocatori.some(function (g) { return g.restano > 0; }); }
    function iniziaTurno() {
      clearTo();
      if (st.linee) return iniziaCartaL();
      if (st.insieme) return iniziaCarta();
      if (!restanoCarte() || st.mazzo.length === 0) return finisci();
      // all'inizio di un giro (tocca di nuovo al primo) chi aspettava entra, con le carte che restano agli altri: gioca dopo di loro
      var resta = 0; st.giocatori.forEach(function (g) { if (!g.via && g.restano > resta) resta = g.restano; });
      if (st.turno % st.giocatori.length === 0 && st.prossimi.length && entrano(resta)) st.turno = 0;
      if (t.aCheSiamo) t.aCheSiamo("Giro " + Math.max(1, st.carte - resta + 1) + " di " + st.carte);   // (nella Sala, per chi è fuori)
      // chi ha ancora carte è tutto scollegato: non si chiude la partita, si aspetta che torni (l'host può chiuderla)
      // (se non torna entro 90 secondi, la partita finisce lì con i punti fatti)
      if (attivi(st) === 0) {
        st.carta = null; st.scelta = null; st.voti = {}; st.esito = null; st.fase = "attesa";
        arma(ATTESA_MAX, function () { if (st.fase === "attesa") finisci(); });
        bd(); return;
      }
      saltaFiniti(st);
      st.n++;
      evitaAutore(st.mazzo, corr().id);   // (il tuo ricordo non lo giochi tu)
      st.carta = st.mazzo.pop(); segnaVista(st.carta); precaricaFoto(st.carta); precaricaFoto(st.mazzo[st.mazzo.length - 1]);
      st.scelta = null; st.voti = {}; st.esito = null; st.fase = "turno"; st.annoDetto = null; st.cambi = 0;
      st.doppio = corr().restano === 1 && st.carte > 1;   // 🔥 l'ultima carta di ognuno vale doppio
      // il tempo parte dopo lo stacco della telecamera su chi gioca; tempo scaduto = niente scelta
      var n = st.n;
      arma(TEMPO * 1000 + STACCO, function () { if (st.n === n) scelta(corr().id, null); }, GRAZIA);
      bd();
    }
    // ---------- "⚡ Tutti insieme": la stessa carta per tutti, nello stesso momento ----------
    function presenti() { return st.giocatori.filter(function (x) { return !x.via; }); }
    function iniziaCarta() {
      clearTo();
      if (st.giro >= st.carte || st.mazzo.length === 0) return finisci();
      if (st.prossimi.length) entrano(st.carte - st.giro);   // (⚡ ogni carta è un giro: chi aspettava entra con le carte che restano)
      st.n++; st.giro++;
      if (t.aCheSiamo) t.aCheSiamo("Carta " + st.giro + " di " + st.carte);
      st.carta = st.mazzo.pop(); segnaVista(st.carta); precaricaFoto(st.carta); precaricaFoto(st.mazzo[st.mazzo.length - 1]);
      st.mosse = {}; st.avanti = {}; st.esitoT = null; st.scelta = null; st.voti = {}; st.esito = null;
      st.fase = "tutti"; st.inizio = Date.now() + INTRO_T;   // il tempo (e la gara a chi è più veloce) parte dopo "Carta 3 di 10"
      var n = st.n;
      arma(INTRO_T + TEMPO_T * 1000, function () { if (st.n === n && st.fase === "tutti") chiudiCarta(); }, GRAZIA);
      bd();
    }
    // chi ha scritto il ricordo in gioco (non lo gioca e non vota: l'anno lo sa)
    function autoreCarta() { return st.carta && st.carta.autore ? st.carta.autore : null; }
    // una scelta: vale la prima (niente ripensamenti: conta anche la velocità). Con «📅 Dimmi l'anno» anche l'anno (facoltativo)
    function posa(id, gap, anno) {
      if (st.linee) return posaL(id, gap);
      if (st.fase !== "tutti" || st.mosse[id]) return;
      var g = gDi(id); if (!g || g.via || id === autoreCarta()) return;
      gap = Math.floor(+gap); if (!(gap >= 0 && gap <= st.linea.length)) return;
      st.mosse[id] = { gap: gap, ms: Math.max(0, Date.now() - st.inizio), anno: st.annoOn && anno != null ? annoValido(anno) : null };
      bd(); verificaTutti();
    }
    // hanno scelto tutti quelli collegati: si scopre subito (chi è senza rete non lo si aspetta)
    function verificaTutti() {
      if (st.fase !== "tutti") return;
      var au = autoreCarta(), pr = presenti().filter(function (x) { return x.id !== au; });
      if (pr.length && pr.every(function (x) { return st.mosse[x.id]; })) chiudiCarta();
    }
    function chiudiCarta() {
      if (st.fase !== "tutti") return;
      clearTo();
      var carta = st.carta, doppio = st.giro === st.carte && st.carte > 1, molt = doppio ? 2 : 1, veloce = null, au = autoreCarta();
      st.giocatori.forEach(function (x) {
        var m = st.mosse[x.id];
        if (m && gapGiusto(st.linea, m.gap, carta.anno) && (!veloce || m.ms < st.mosse[veloce].ms)) veloce = x.id;
      });
      // «📅 Dimmi l'anno»: il bonus va a chi si avvicina di più (tra chi l'ha messa giusta), se è entro 2 anni
      var piuVicino = null;
      st.giocatori.forEach(function (x) {
        var m = st.mosse[x.id];
        if (m && m.anno != null && gapGiusto(st.linea, m.gap, carta.anno)) { var d = Math.abs(m.anno - carta.anno); if (d <= VICINO && (piuVicino == null || d < piuVicino)) piuVicino = d; }
      });
      var risultati = st.giocatori.map(function (x) {
        var m = st.mosse[x.id], ok = !!m && gapGiusto(st.linea, m.gap, carta.anno);
        var bonus = ok && m.anno != null && piuVicino != null && Math.abs(m.anno - carta.anno) === piuVicino ? bonusAnno(m.anno, carta.anno) * molt : 0;
        var delta = ok ? (PUNTI + (x.id === veloce ? VELOCE : 0)) * molt + bonus : 0;
        x.punti += delta; x.restano = Math.max(0, x.restano - 1);
        if (x.id === IO && x.id !== au) tPiazza(st.T, ok, carta._cat === "noi" ? null : carta._cat);
        return { id: x.id, giusto: ok, delta: delta, veloce: x.id === veloce, scelto: !!m, sec: m ? Math.round(m.ms / 100) / 10 : null,
          anno: m && m.anno != null ? m.anno : null, bonus: bonus, suo: x.id === au };
      });
      st.linea.push(carta); ordina(st.linea);   // la carta entra nella linea per tutti (si impara la data)
      st.esitoT = { anno: carta.anno, titolo: carta.titolo, fatto: carta.fatto || "", cat: carta._cat, doppio: doppio, risultati: risultati, ultima: st.giro >= st.carte };
      st.fase = "tEsito"; st.avanti = {};
      var n = st.n, conAnni = risultati.some(function (r) { return r.anno != null; });
      arma(durataEsitoT(st.giocatori.length) + (conAnni ? 600 : 0), function () { if (st.n === n && st.fase === "tEsito") prossimo(); });
      bd();
    }
    // "⏩ Avanti": se lo toccano tutti quelli che giocano, si va avanti subito (se no, quando finisce il tempo)
    function avantiT(id) {
      if (st.fase !== "tEsito") return;
      var g = gDi(id); if (!g || g.via || st.avanti[id]) return;
      st.avanti[id] = true; bd(); verificaAvanti();
    }
    function verificaAvanti() {
      if (st.fase !== "tEsito") return;
      var pr = presenti(), si = pr.filter(function (x) { return st.avanti[x.id]; }).length;
      if (pr.length && si >= pr.length) prossimo();
    }
    // ---------- «🧍 Ognuno la sua linea»: una carta per tutti, ognuno la mette nella SUA linea ----------
    function cominciaL() {
      st.insieme = false; st.iniziata = true; st.giro = 0; st.mosse = {}; st.avanti = {}; st.esitoT = null; st.esitoL = null;
      st.spar = null; st.lin = {}; st.linea = []; st.ricPool = []; st.annoOn = false; st.annoDetto = null; st.doppio = false;
      st.vinci = vinciDi(imp); st.carte = st.vinci;
      riordinaAmici(st.mazzo);   // 👥 quelle viste dagli amici sotto
      // le carte di partenza: due a testa, già girate, diverse per ognuno (non contano per vincere)
      st.giocatori.forEach(function (g) {
        g.ok = 0; g.punti = 0; g.fin = 0; g.restano = 1; g.via = false; g.cambio = false;
        st.lin[g.id] = cartePartenza(st.mazzo);
      });
      st.anni = null;
      st.T = creaTraccia({ online: true, carte: st.vinci, tutteCat: st.tutteCat });
      st.fase = "apertura"; st.scadenza = null; st.durata = null; bd();
      clearTo(); st._to = setTimeout(iniziaTurno, durataApertura(st.giocatori.length));
    }
    // chi aspettava in «prossimi» entra alla carta dopo: con le sue carte di partenza e 0 carte messe bene
    function entranoL() {
      st.prossimi.forEach(function (x) {
        if (gDi(x.id) || st.giocatori.length >= MAX_GIOCATORI || !st.mazzo.length) return;
        st.lin[x.id] = cartePartenza(st.mazzo);
        st.giocatori.push({ id: x.id, nome: x.nome, restano: 1, punti: 0, ok: 0, fin: 0, omino: x.omino || null, cambio: false });
      });
      st.prossimi = [];
    }
    function iniziaCartaL() {
      clearTo();
      if (st.prossimi.length) entranoL();
      var gioc = giocanoL(st);
      if (!gioc.length || !st.mazzo.length) return finisci();   // (finito il mazzo: la classifica per carte)
      // chi deve giocare è tutto scollegato: si aspetta che torni (al massimo 90 secondi, poi la partita finisce lì)
      if (!gioc.some(function (g) { return !g.via; })) {
        st.carta = null; st.mosse = {}; st.esitoL = null; st.fase = "attesa";
        arma(ATTESA_MAX, function () { if (st.fase === "attesa") finisci(); });
        bd(); return;
      }
      st.n++; st.giro++;
      if (t.aCheSiamo) {   // (nella Sala, per chi è fuori): "Carta 5 · il primo è a 4 su 10"
        var piu = 0; st.giocatori.forEach(function (g) { if (!g.fin && (g.ok || 0) > piu) piu = g.ok; });
        t.aCheSiamo(st.spar ? "Carta " + st.giro + " · ⚔️ spareggio" : "Carta " + st.giro + " · il primo è a " + piu + " su " + st.vinci);
      }
      st.carta = st.mazzo.pop(); segnaVista(st.carta); precaricaFoto(st.carta); precaricaFoto(st.mazzo[st.mazzo.length - 1]);
      st.mosse = {}; st.avanti = {}; st.esitoL = null; st.scelta = null; st.voti = {}; st.esito = null;
      st.fase = "lp"; st.inizio = Date.now() + INTRO_T;   // il tempo parte dopo "Carta 3"
      var n = st.n;
      arma(INTRO_T + TEMPO_T * 1000, function () { if (st.n === n && st.fase === "lp") chiudiCartaL(); }, GRAZIA);
      bd();
    }
    // una scelta: vale la prima (niente ripensamenti), solo per chi gioca questa carta e solo nella sua linea
    function posaL(id, gap) {
      if (st.fase !== "lp" || st.mosse[id]) return;
      var g = gDi(id); if (!g || g.via || giocanoL(st).indexOf(g) < 0) return;
      var lin = st.lin[id] || [];
      gap = Math.floor(+gap); if (!(gap >= 0 && gap <= lin.length)) return;
      st.mosse[id] = { gap: gap, ms: Math.max(0, Date.now() - st.inizio) };
      bd(); verificaL();
    }
    // hanno scelto tutti quelli collegati che giocano questa carta: si scopre subito
    function verificaL() {
      if (st.fase !== "lp") return;
      var pr = giocanoL(st).filter(function (x) { return !x.via; });
      if (pr.length && pr.every(function (x) { return st.mosse[x.id]; })) chiudiCartaL();
    }
    function chiudiCartaL() {
      if (st.fase !== "lp") return;
      clearTo();
      var carta = st.carta, io = gDi(IO), gioca = !!io && giocanoL(st).indexOf(io) >= 0;
      var r = chiudiL(st, carta, mosseGap());
      if (gioca) r.risultati.forEach(function (x) { if (x.id === IO) tPiazza(st.T, x.giusto, carta._cat); });
      st.esitoL = { anno: carta.anno, titolo: carta.titolo, fatto: carta.fatto || "", cat: carta._cat, giro: st.giro,
        risultati: r.risultati, arrivi: r.arrivi, spar: r.spar, fine: r.fine };
      st.mosse = {}; st.fase = "lEsito"; st.avanti = {};
      // il risultato: la rivelazione (più lunga con chi arriva e lo spareggio) e qualche secondo per leggere, poi da soli
      var n = st.n, nAn = annunciL(st.esitoL, st.giocatori, st.vinci).length;
      arma(durataEsitoT(st.giocatori.length, nAn), function () { if (st.n === n && st.fase === "lEsito") prossimoL(); });
      bd();
    }
    function prossimoL() {
      clearTo();
      if ((st.esitoL && st.esitoL.fine) || !st.mazzo.length) return finisci();
      iniziaCartaL();
    }
    // "⏩ Avanti": se lo toccano tutti quelli che hanno giocato la carta (collegati), si va avanti subito
    function avantiL(id) {
      if (st.fase !== "lEsito") return;
      // l'host che non ha giocato questa carta (ha finito, o guarda) può sempre andare avanti: come negli altri modi, il suo tasto salta l'attesa
      if (id === IO && st.esitoL && !st.esitoL.risultati.some(function (r) { return r.id === IO; })) return prossimoL();
      var g = gDi(id); if (!g || g.via || st.avanti[id]) return;
      st.avanti[id] = true; bd(); verificaAvantiL();
    }
    function verificaAvantiL() {
      if (st.fase !== "lEsito" || !st.esitoL) return;
      var chi = st.esitoL.risultati.map(function (r) { return r.id; });
      var pr = st.giocatori.filter(function (x) { return !x.via && chi.indexOf(x.id) >= 0; });
      if (pr.length && pr.every(function (x) { return st.avanti[x.id]; })) prossimoL();
    }
    // chi può rubarla: gli altri collegati (non chi gioca, e non chi ha scritto il ricordo in gioco)
    function votanti() { var c = corr(), au = autoreCarta(); return st.giocatori.filter(function (x) { return x.id !== c.id && !x.via && x.id !== au; }); }
    function scelta(playerId, gap, anno) {
      if (st.fase !== "turno" || corr().id !== playerId) return;
      clearTo();
      st.scelta = (gap == null ? -1 : gap); // -1 = tempo scaduto senza scegliere
      st.annoDetto = st.annoOn && gap != null && anno != null ? annoValido(anno) : null;   // (segreto fino al risultato)
      if (st.scelta === -1 || votanti().length === 0) return risolvi(); // nessuno che possa rubarla
      st.fase = "votazione"; st.voti = {};
      arma(TEMPO_RUBA * 1000, risolvi, GRAZIA);
      bd();
    }
    // «🔄 Cambia carta»: chi gioca, una volta a partita, rimette la carta in fondo al mazzo e ne pesca un'altra (il tempo riparte)
    function cambiaCarta(id) {
      if (st.fase !== "turno" || st.insieme || corr().id !== id) return;
      var g = gDi(id); if (!g || g.cambio || !st.mazzo.length) return;
      g.cambio = true; st.mazzo.unshift(st.carta);
      evitaAutore(st.mazzo, id);   // (il tuo ricordo non lo giochi tu)
      st.carta = st.mazzo.pop(); segnaVista(st.carta); precaricaFoto(st.carta); st.cambi = (st.cambi || 0) + 1;
      var n = st.n;
      arma(TEMPO * 1000, function () { if (st.n === n && st.fase === "turno") scelta(corr().id, null); }, GRAZIA);
      bd();
    }
    // «✋ Rubala»: il posto che secondo lui è giusto (diverso da quello di chi gioca), o null = «👍 Passo». Vale la prima decisione
    function ruba(id, gap) {
      if (st.fase !== "votazione" || id === corr().id) return;
      var g = gDi(id); if (!g || g.via || id === autoreCarta()) return;
      if (st.voti[id] != null) return;
      var x = gap == null ? -1 : Math.floor(+gap);
      if (x !== -1 && !(x >= 0 && x <= st.linea.length && x !== st.scelta)) return;
      st.voti[id] = x;
      bd(); verificaVoti();
    }
    function verificaVoti() {
      if (st.fase !== "votazione") return;
      if (votanti().every(function (x) { return st.voti[x.id] != null; })) risolvi();
    }
    function risolvi() {
      clearTo();
      var g = corr(), carta = st.carta, gap = st.scelta, molt = st.doppio ? 2 : 1;
      var ok = gap != null && gap >= 0 && gapGiusto(st.linea, gap, carta.anno);
      // «✋ Rubala»: se chi gioca ha sbagliato, la prende chi ha toccato il posto giusto (anche in tanti: tutti); chi sbaglia −50
      var voti = [], rubate = [], ladri = [], passo = [];
      st.giocatori.forEach(function (x) {
        if (x.id === g.id) return;
        var r = st.voti[x.id];
        if (r == null) return;   // non ha deciso in tempo: 0
        if (!(typeof r === "number" && r >= 0)) { passo.push(x.id); if (x.id === IO) tVoto(st.T, true, ok); return; }   // «👍 Passo»: 0
        var bene = gapGiusto(st.linea, r, carta.anno), presa = !ok && bene, pari = ok && bene, dv = pari ? 0 : (presa ? PUNTI : -VOTO) * molt;   // (pari: come sullo stesso telefono)
        x.punti += dv;
        if (presa) ladri.push(x.nome);
        if (x.id === IO && !pari) tVoto(st.T, false, presa);
        voti.push({ id: x.id, giusto: presa, delta: dv, nome: x.nome, d: presa, pari: pari });   // (nome e d: per i telefoni con l'app di prima)
        rubate.push({ nome: x.nome, giusto: presa, delta: dv, pari: pari });
      });
      if (g.id === IO) tPiazza(st.T, ok, carta._cat === "noi" ? null : carta._cat);
      var errore = ok ? null : erroreAnni(st.linea, gap, carta.anno), vic = ok ? {} : viciniGiusti(st.linea, carta.anno);
      var bonus = ok ? bonusAnno(st.annoDetto, carta.anno) * molt : 0;
      if (ok) g.punti += PUNTI * molt + bonus;   // (14 dic 2026: chi sbaglia la sua carta prende 0, non −100)
      if (ok || ladri.length) { st.linea.push(carta); ordina(st.linea); }   // (rubata: entra nella linea anche lei)
      g.restano -= 1;
      st.esito = { giusto: ok, anno: carta.anno, titolo: carta.titolo, fatto: carta.fatto || "", nome: g.nome, cat: carta._cat,
        delta: (ok ? PUNTI : 0) * molt, scaduto: gap === -1, voti: voti, passo: passo, finito: g.restano === 0, doppio: !!st.doppio,
        errore: errore, prima: vic.prima || null, dopo: vic.dopo || null, detto: st.annoDetto, bonusAnno: bonus,
        rubate: rubate, ladro: ladri.length ? elenco(ladri) : null, ladri: ladri.length, presa: PUNTI * molt };
      st.scelta = null; st.fase = "esito";
      // il risultato non aspetta per sempre il tasto Avanti: dopo la rivelazione si riparte da soli
      var n = st.n, lungo = errore != null || ladri.length || st.annoDetto != null;
      arma(durataEsito(voti.length, st.esito.finito, st.giocatori.length, lungo), function () { if (st.n === n && st.fase === "esito") prossimo(); });
      bd();
    }
    function prossimo() {
      clearTo();
      if (st.linee) return prossimoL();
      if (!restanoCarte() || st.mazzo.length === 0) return finisci();
      st.turno += 1; iniziaTurno();
    }
    // uno scollegato si è rifatto vivo: se la partita aspettava lui, riparte
    function torna(g) {
      g.via = false;
      // («🧍 Ognuno la sua linea»: se si aspettava chi gioca la carta, riparte solo se è tornato uno di loro; chi guarda no)
      if (st.fase === "attesa" && (!st.linee || giocanoL(st).indexOf(g) >= 0)) iniziaTurno(); else bd();
    }
    function finisci() {
      clearTo(); st.fase = "fine"; st.scadenza = null; st.durata = null;
      // («🧍 Ognuno la sua linea»: prima chi ha finito, col suo posto; poi gli altri per carte messe bene)
      st.classifica = st.linee ? classificaL(st.giocatori) : classificaPunti(st.giocatori);
      if (st.linee) { st.carta = null; st.mosse = {}; }
      // torneo online: i nomi coi posti (pari merito = stesso posto)
      if (t.risultato) t.risultato(st.classifica.map(function (r) { return { nome: r.nome, pos: r.pos, punti: r.punti }; }));
      var io = gDi(IO);
      if (io && st.linee) tFine(st.T, perTrofei(st.classifica), function (r) { return r.id === IO; }, io.fin > 0);
      else if (io) tFine(st.T, st.classifica, function (r) { return r.id === IO; }, io.restano === 0);
      bd();   // (si ricorda anche la classifica: se l'host ricarica qui, la ritrova)
    }
    // "Rigioca": stessa stanza, stessi amici (chi era sparito resta fuori), tutti di nuovo nella saletta
    function nuova() {
      clearTo();
      st.giocatori = st.giocatori.filter(function (g) { return !g.via; });
      entrano(1);   // (chi aspettava il giro dopo gioca la partita nuova)
      // chi tiene la partita è il primo (in saletta ha la corona); se l'ha presa guardando (host di riserva), si siede
      if (!gDi(IO)) { st.guarda = st.guarda.filter(function (x) { return x !== IO; }); st.giocatori.push({ id: IO, nome: nomeHost, restano: 0, punti: 0, omino: mioAvatar(nomeHost) }); }
      st.giocatori.sort(function (a, b) { return (b.id === IO) - (a.id === IO); });
      st.carte = imp.carte || (st.gara === "insieme" ? 10 : 5);
      st.linee = imp.linee === true; st.vinci = vinciDi(imp); st.lin = {}; st.spar = null; st.esitoL = null;   // «🧍 Ognuno la sua linea»
      st.giocatori.forEach(function (g) { g.punti = 0; g.restano = st.carte; g.cambio = false; g.ok = 0; g.fin = 0; });
      st.annoDetto = null; st.doppio = false; st.ricPool = [];
      st.mazzo = mazzoNuovo(imp); st.linea = []; st.turno = 0; st.carta = null; st.esito = null; st.classifica = null;
      st.scelta = null; st.voti = {}; st.scadenza = null; st.durata = null; st.T = null; st.iniziata = false; st.fase = "lobby"; st.partita = idPartita();
      st.insieme = imp.gara === "insieme"; st.giro = 0; st.mosse = {}; st.avanti = {}; st.esitoT = null;
      bd();
    }
    // partita ripresa dopo che l'host ha ricaricato la pagina: "🔁 Partita ripresa!" per qualche secondo (gli amici
    // intanto rientrano da soli), poi il turno riparte da capo con la stessa carta (o si passa al turno dopo, se il risultato c'era già)
    function riprendi() {
      var eraEsito = st.fase === "esito" || st.fase === "tEsito" || st.fase === "lEsito" || (st.fase === "ripresa" && !!st.riprEsito);
      st.riprEsito = eraEsito;   // (se la pagina si ricarica ancora durante la ripresa)
      if (!eraEsito && st.carta && (st.fase === "turno" || st.fase === "votazione")) st.mazzo.push(st.carta);   // la stessa carta torna in cima
      // tutti insieme (e «🧍 Ognuno la sua linea»): la carta a metà si rigioca da capo (stessa carta, scelte azzerate)
      if (!eraEsito && st.carta && (st.fase === "tutti" || st.fase === "lp")) { st.mazzo.push(st.carta); st.giro = Math.max(0, (st.giro || 1) - 1); }
      st.mosse = {}; st.avanti = {}; st.annoDetto = null;
      st.carta = null; st.scelta = null; st.voti = {}; st.fase = "ripresa";
      arma(RIPRESA, function () {
        if (st.fase !== "ripresa") return;
        if (eraEsito) prossimo(); else iniziaTurno();
      });
    }
    var cb = { myId: IO, sonoHost: true,
      onGap: function (g, a) { scelta(IO, g, a); }, onRuba: function (gap) { ruba(IO, gap); }, onCambia: function () { cambiaCarta(IO); },
      onPosa: function (g, a) { posa(IO, g, a); },
      // «📸 I nostri ricordi» dell'host, cambiati dalla saletta
      onRicordi: function (l) { if (!st.iniziata && prendiRicordi(IO, nomeHost, l)) bd(); },
      // a turno l'host può sempre andare avanti (anche al posto di chi si è distratto); tutti insieme conta come un voto
      onAvanti: function () { if (st.linee) avantiL(IO); else if (st.insieme) avantiT(IO); else if (st.fase === "esito") prossimo(); },
      onComincia: comincia, onNuova: function () { if (st.fase === "fine") nuova(); },
      onFinisci: function () { if (st.fase === "attesa") finisci(); },   // chi manca non torna più: si chiude qui
      onEsci: function (soloRete) {
        clearTo();
        if (soloRete !== true && passa()) return t.esci();
        t.ricorda(null); rete.chiudi(); if (soloRete !== true) t.esci();
      } };
    // (29 dic 2026) esco io che tengo la partita, ma a metà gli altri continuano: la copia di adesso al primo vice e il tavolo passa
    // a lui (t.passaTavolo: il core). false = niente da passare (saletta, classifica finale, nessun altro): si chiude come prima
    function passa() {
      if (!st.iniziata || st.fase === "lobby" || st.fase === "fine" || !t.passaTavolo) return false;
      salva();
      var C = rete.codice; if (!t.passaTavolo()) return false;
      if (SGNet.ricordaId && C) SGNet.ricordaId(C, IO);   // (se rientra è la stessa persona: il suo posto e i suoi punti)
      return true;
    }
    // la Rivincita dei tasti di fine comuni: tutti di nuovo nella saletta, stessi amici (il core fa il 3-2-1)
    t.onRivincita = cb.onNuova;
    function disegna() {
      var v = vmDa(st); v._fino = st.scadenza;
      // «🧍 Ognuno la sua linea»: se guardo (ho finito, non gioco lo spareggio) vedo dove l'hanno messa (solo sul mio telefono)
      if (st.linee && st.fase === "lp" && guardoni().indexOf(IO) >= 0) v._spia = { n: st.n, mosse: mosseGap() };
      disegnaVM(t, v, cb);
    }
    disegna();
  }

  function ospiteEntra(t, codice) {
    if (!(window.SGNet && SGNet.disponibile())) return schermataNoNet(t);
    // chi tiene la partita sparisce: 6 secondi (se ricarica fa in tempo a tornare), 15 se ha chiuso l'app o risponde a un messaggio
    if (t.subentro) t.subentro({ ms: 6000, pausa: 15000, testo: "⏳ Un attimo: la partita continua…" });
    REG = null;
    var el = t.el, S = { myId: null, vm: null, rete: null, nome: "", msg: null, T: null, tFatto: false, tVia: null };
    function invia(m) { if (S.rete) { if (S.vm) { m.n = S.vm.n; if (m.t === "scelta") m.c = S.vm.cambi || 0; } S.rete.invia(m); } }
    var cb = { myId: null, sonoHost: false,
      onGap: function (g, a) { invia({ t: "scelta", gap: g, anno: a != null ? a : null }); },
      onRuba: function (gap) { invia({ t: "ruba", gap: gap != null && gap >= 0 ? gap : null }); },
      onCambia: function () { invia({ t: "cambia" }); },
      onPosa: function (g, a) { invia({ t: "posa", gap: g, anno: a != null ? a : null }); },
      onAvanti: function () { invia({ t: "avanti" }); },
      onRicordi: function (l) { if (S.rete) S.rete.invia({ t: "ricordi", l: l, nome: S.nome }); },
      onEsci: function (soloRete) {
        if (S.tVia) { clearInterval(S.tVia); S.tVia = null; }
        if (S.rete) S.rete.chiudi();
        if (soloRete !== true) t.esci();
      } };
    function disegna() { if (S.vm) { cb.myId = S.myId; disegnaVM(t, S.vm, cb); } }
    schermaNome();
    function schermaNome() {
      var s = t.schermata({ chiara: true, icona: "🔗", titolo: "Entra nella partita", sotto: "Stanza " + codice.toUpperCase(), indietro: t.esci });
      var input = el("input", { type: "text", placeholder: "Il tuo nome", maxlength: "16", class: "link-campo" });
      S.msg = el("div", { class: "link-avviso" });
      s._contenuto.appendChild(input); s._contenuto.appendChild(S.msg);
      var bEntra = el("button", { class: "btn btn-primario", text: "Entra ▶", onclick: function () {
        if (S.rete) return;
        ctx(); S.nome = (input.value || "Amico").trim().slice(0, 16) || "Amico"; S.msg.textContent = "Collegamento in corso…"; collega();
      } });
      s._piede.appendChild(bEntra);
      t.mostra(s);
      if (t.nomeProfilo && t.nomeProfilo()) { input.value = t.nomeProfilo(); bEntra.click(); }   // entra da solo col nome del profilo di questo telefono
    }
    // chi entra porta i suoi «📸 ricordi» (fatti e anni li vede solo l'host)
    function entrata() { var r = mieiRicordi(), m = { t: "join", nome: S.nome, omino: mioAvatar(S.nome), viste: vistePerJoin() }; if (r.length) m.ricordi = r; return m; }
    // se l'host mi vede "scollegato" (il mio rientro si è perso) glielo ripeto ogni 3 secondi finché non torno dentro
    // (in saletta senza di me ci pensa il collegamento: ripete da solo "sono entrato")
    function controllaVia(vm) {
      var io = trovaG(vm, S.myId), via = !!(io && io.via && vm.fase !== "lobby" && vm.fase !== "fine");
      if (!via) { if (S.tVia) { clearInterval(S.tVia); S.tVia = null; } return; }
      if (S.tVia) return;
      S.rete.invia(entrata()); var k = 0;
      S.tVia = setInterval(function () { if (++k > 40 || !S.rete) { clearInterval(S.tVia); S.tVia = null; return; } S.rete.invia(entrata()); }, 3000);
    }
    function collega() {
      S.rete = SGNet.entra(codice, {
        onAperto: function (id) { S.myId = id; S.rete.invia(entrata());
          setTimeout(function () { if (!S.vm && S.msg) S.msg.textContent = "Non trovo la partita. Controlla il codice o aspetta che l'host apra la stanza…"; }, 8000); },
        onMsg: function (m) {
          if (!m || !m.t) return;
          if (m.to && m.to !== S.myId) return;   // era per un altro telefono
          if (m.t === "pieno") { if (S.tVia) { clearInterval(S.tVia); S.tVia = null; } return schermaErr("La stanza è piena: ci sono già " + MAX_GIOCATORI + " giocatori."); }
          // «🧍 Ognuno la sua linea»: dove hanno messo la carta quelli che giocano, solo per chi può guardare (gli altri lo ignorano)
          if (m.t === "spia") {
            if (!S.myId || !Array.isArray(m.per) || m.per.indexOf(S.myId) < 0 || !m.mosse) return;
            S.spia = { n: m.n, mosse: m.mosse };
            if (S.vm && S.vm.n === m.n && S.vm.fase === "lp") { S.vm._spia = S.spia; disegna(); }
            return;
          }
          if (m.t === "vm" && m.vm) {
            var vm = m.vm, primo = !S.vm;
            if (vm.fase !== "lobby") segnaVisteOspite([vm.carta].concat(vm.linea || []));
            vm._fino = vm.resta != null ? Date.now() + vm.resta : null;   // l'ora di fine col MIO orologio
            vm._spia = S.spia && S.spia.n === vm.n ? S.spia : null;
            tracciaOspite(S, vm, codice); S.vm = vm; controllaVia(vm); disegna();
            if (primo) bentornato(vm);
            chiediSpia(vm);
          }
        },
        // l'host ha chiuso la stanza apposta (se sparisce e non torna, "La stanza è chiusa" lo dice il core):
        // sulla classifica finale resta la classifica, con la scritta giusta
        onChiuso: function () {
          if (S.tVia) { clearInterval(S.tVia); S.tVia = null; }
          if (S.vm && S.vm.fase === "fine") { cb.chiusa = true; if (notaFine) { notaFine.textContent = NOTA_CHIUSA; notaFine.hidden = false; } return; }
          schermaErr("🚪 L'host ha chiuso la partita.");
        },
        // (solo se il primo collegamento non riesce)
        onErrore: function (e) { schermaErr(codiceErrore(e)); }
      });
    }
    // «🧍 Ognuno la sua linea»: chi guarda e non sa ancora dove l'hanno messa (ha appena ricaricato, è appena entrato) lo chiede
    // all'host, una volta per carta (chi guarda col link non può: glielo manda l'host quando arriva)
    function chiediSpia(vm) {
      if (!vm.linee || vm.fase !== "lp" || !S.myId || (S.spia && S.spia.n === vm.n) || S.chiestoSpia === vm.n) return;
      if (!(vm.hannoScelto || []).length || !guardaL(vm, S.myId)) return;   // (nessuno ha ancora scelto: arriva da sé)
      S.chiestoSpia = vm.n; invia({ t: "spiami" });
    }
    // chi rientra a partita in corso (pagina ricaricata): un saluto e quante carte gli restano
    function bentornato(vm) {
      var io = trovaG(vm, S.myId);
      if (!io || ["turno", "votazione", "esito", "tutti", "tEsito", "lp", "lEsito"].indexOf(vm.fase) < 0) return;
      setTimeout(function () {
        if (!REG || !REG.S.vivo()) return;
        var i = idxDi(S.vm, S.myId); if (i < 0) return;
        var sotto = vm.linee ? (io.fin ? "Hai finito: " + postoL(io.fin) + " posto" : "Hai " + carteTx(okVista(io.ok, vm.vinci)) + " su " + vm.vinci + (inSparL(io, vm.vinci) ? " ⚔️" : ""))
          : vm.insieme ? (io.restano === 1 ? "Manca 1 carta" : "Mancano " + io.restano + " carte")
          : io.restano > 0 ? (io.restano === 1 ? "Ti resta 1 carta" : "Ti restano " + io.restano + " carte") : "Hai finito le carte: ora puoi rubare";
        terzo(REG.S, i, "Bentornato, " + io.nome + "!", sotto, "👋");
        setTimeout(function () { if (REG && REG.S.vivo()) viaTerzo(REG.S); }, 2600);
      }, 400);
    }
    function schermaErr(txt) {
      var s = t.schermata({ chiara: true, icona: "⚠️", titolo: "Ops" });
      s._contenuto.appendChild(el("p", { text: txt, style: "font-size:1.05rem;line-height:1.5" }));
      s._piede.appendChild(el("button", { class: "btn btn-primario", text: "🏠 Torna all'inizio", onclick: function () { if (S.rete) S.rete.chiudi(); t.esci(); } }));
      t.mostra(s);
    }
  }

  // L'ospite conta i suoi trofei guardando i risultati che arrivano dall'host.
  // Si ricorda (sul telefono) cosa ha già contato: chi ricarica la pagina non conta due volte la stessa carta o la stessa partita.
  function chiaveT(codice, vm, id) { return "sg-tl-T-" + String(codice).toUpperCase() + "-" + (vm.partita || "") + "-" + id; }
  function caricaT(k) { try { var v = JSON.parse(localStorage.getItem(k) || "null"); if (v && v.T && Date.now() - v.t < 6 * 3600000) return v.T; } catch (e) {} return null; }
  function salvaT(k, T) {
    try {
      localStorage.setItem(k, JSON.stringify({ t: Date.now(), T: T }));
      for (var i = localStorage.length - 1; i >= 0; i--) {   // pulizia: via quelli vecchi
        var kk = localStorage.key(i);
        if (kk && kk.indexOf("sg-tl-T-") === 0 && kk !== k) { var v = null; try { v = JSON.parse(localStorage.getItem(kk)); } catch (e) {} if (!v || Date.now() - v.t > 6 * 3600000) localStorage.removeItem(kk); }
      }
    } catch (e) {}
  }
  function tracciaOspite(S, vm, codice) {
    if (vm.fase === "lobby") { S.T = null; S.tFatto = false; return; }   // nuova partita nella stessa stanza
    var io = trovaG(vm, S.myId); if (!io) return;   // chi guarda soltanto non prende trofei
    var k = chiaveT(codice, vm, S.myId);
    if (!S.T && !S.tFatto) {
      S.tFatto = true;
      S.T = caricaT(k) || creaTraccia({ online: true, carte: vm.carte, tutteCat: vm.tutteCat });
      if (S.T && !S.T.visti) S.T.visti = [];
    }
    if (!S.T) return;
    var cambiato = false;
    if (vm.fase === "tEsito" && vm.esitoT && S.T.visti.indexOf(vm.n) < 0) {   // tutti insieme: la mia carta di questo giro
      S.T.visti.push(vm.n); cambiato = true;
      (vm.esitoT.risultati || []).forEach(function (r) { if (r.id === S.myId) tPiazza(S.T, r.giusto, vm.esitoT.cat); });
    }
    if (vm.fase === "lEsito" && vm.esitoL && S.T.visti.indexOf(vm.n) < 0) {   // «🧍 Ognuno la sua linea»: la carta nella mia linea
      S.T.visti.push(vm.n); cambiato = true;
      (vm.esitoL.risultati || []).forEach(function (r) { if (r.id === S.myId) tPiazza(S.T, r.giusto, vm.esitoL.cat); });
    }
    if (vm.fase === "esito" && vm.esito && S.T.visti.indexOf(vm.n) < 0) {
      S.T.visti.push(vm.n); cambiato = true;
      if (vm.turnoId === S.myId) tPiazza(S.T, vm.esito.giusto, vm.esito.cat);
      // «✋ Rubala»: chi ha provato a rubarla (voti) e chi ha passato
      (vm.esito.voti || []).forEach(function (v) { if (v.id === S.myId && !v.pari) tVoto(S.T, false, v.giusto); });
      if ((vm.esito.passo || []).indexOf(S.myId) >= 0) tVoto(S.T, true, vm.esito.giusto);
    }
    if (vm.fase === "fine" && !S.T.salvato) {
      if (vm.linee) tFine(S.T, perTrofei(vm.classifica), function (r) { return r.id === S.myId; }, io.fin > 0);
      else tFine(S.T, vm.classifica || [], function (r) { return r.id === S.myId; }, io.restano === 0);
      cambiato = true;
    }
    if (cambiato) salvaT(k, S.T);
  }

  // Ricordo dell'ultima fase (per la lobby e la classifica)
  var ultimaFase = null;

  // ---- ONLINE: ogni telefono ha il suo studio e la sua "regia" ----
  // Le novità dall'host arrivano in qualsiasi momento: la regia le mette in fila
  // e fa partire i momenti dello spettacolo uno dopo l'altro, senza saltarne.
  var REG = null;
  // chi guarda soltanto (link con guarda=1): in basso c'è la targhetta del core "👀 Guardi · 😂 · ✕" (le faccine e l'uscita
  // le dà lei: niente fila delle faccine né "🏠 Esci" del gioco, e la barra lascia il suo posto)
  // chi non gioca questa carta: aspetta il giro dopo (vm.prossimi), guarda nella Sala, o guarda fino alla prossima partita
  function testoFuori(vm, myId) {
    if ((vm.prossimi || []).some(function (x) { return x.id === myId; })) return vm.insieme || vm.linee ? "✋ Entri dalla prossima carta: intanto guarda!" : "✋ Entri al prossimo giro: intanto guarda!";
    // (28 nov 2026: con la targhetta in basso, «👀 Guardi», non si ripete «Stai guardando»)
    var targa = REG && conTarga(REG.t);
    return (vm.guarda || []).indexOf(myId) >= 0 ? (targa ? "🎮 Questa volta gioca chi è stato scelto." : "👀 Questa volta guardi: gioca chi è stato scelto.")
      : targa ? "🎮 Alla prossima partita giochi anche tu!" : "👀 Stai guardando: alla prossima partita giochi anche tu!";
  }
  function conTarga(t) { return !!(t && t.guarda && !t.eliminazione); }
  // (30 nov 2026, il proprietario: «le reaction possiamo anche toglierle, così si recupera tutto lo spazio»: durante la partita
  //  niente tasto delle faccine; restano nella classifica finale e nella saletta del core. Il resto dell'app non cambia)
  function faccineDi(t) { return null; }
  function idxDi(vm, id) { for (var i = 0; i < vm.giocatori.length; i++) if (vm.giocatori[i].id === id) return i; return -1; }
  function giocHUD(vm, meId) {
    if (vm.linee) return hudL(vm.giocatori, vm.vinci, meId);   // («🧍 Ognuno la sua linea»: "3/10" o la medaglia)
    return vm.giocatori.map(function (g) { return { id: g.id, nome: g.nome, punti: g.punti, omino: g.omino, via: g.via, _me: g.id === meId }; });
  }
  // «🧍 Ognuno la sua linea»: chi gioca questa carta (chi non ha finito; nello spareggio solo chi lo gioca) e chi invece guarda
  function giocanoVm(vm) { return vm.giocatori.filter(function (g) { return !g.fin && (!vm.spar || vm.spar.ids.indexOf(g.id) >= 0); }); }
  function guardaL(vm, id) { return !giocanoVm(vm).some(function (g) { return g.id === id; }); }
  // la linea di un giocatore dalla foto, con la spiegazione di ogni carta (ritrovata sul telefono)
  function linDi(vm, id) { return ((vm.lin || {})[id] || []).map(function (e) { return { anno: e.anno, titolo: e.titolo, cat: e.cat, fatto: fattoDi(e) }; }); }
  // 📊 (28 dic 2026) i conti anonimi: a quale carta arriva chi gioca (a turno la SUA carta; tutti insieme e «Ognuno la sua linea» quella del giro)
  function contaCarta(vm, mioId) {
    try {
      var io = trovaG(vm, mioId); if (!io) return;
      var n = vm.fase === "esito" ? (vm.turnoId === mioId ? vm.carte - io.restano : 0) : vm.fase === "tEsito" || vm.fase === "lEsito" ? vm.giro : 0;
      if (n >= 1) window.SGCuore.numeriManche("timeline", n, 10);
    } catch (e) {}
  }
  function disegnaVM(t, vm, cb) {
    if (vm.fase === "lobby") { ultimaFase = "lobby"; REG = null; return disegnaLobby(t, vm, cb); }
    contaCarta(vm, cb.myId);
    var ids = vm.giocatori.map(function (g) { return g.id; }).join("|");
    // regia nuova: la prima volta, in un'altra stanza o in una partita nuova (la regia vecchia non serve più)
    if (!REG || REG.codice !== vm.codice || REG.partita !== vm.partita || (!REG.S.vivo() && !REG.fineFatta)) {
      REG = { t: t, cb: cb, vm: vm, ids: ids, codice: vm.codice, partita: vm.partita };
      REG.S = creaStudio(t, vm.giocatori, { io: idxDi(vm, cb.myId), esci: function () { cb.onEsci(); }, titolo: OPZ_STUDIO.titolo, logo: OPZ_STUDIO.logo, punti: OPZ_STUDIO.punti });
      if (conTarga(t)) REG.S.vista.classList.add("st-con-targa");   // (il posto della targhetta di chi guarda)
      if (vm.linee) REG.S.vinciL = vm.vinci;   // (i leggii non leggono mai più carte di quelle per vincere)
      if (vm.linee) leggiiL(REG.S, vm.giocatori); else vm.giocatori.forEach(function (g, i) { puntiLeggio(REG.S, i, g.punti, 0); });
    } else if (REG.ids !== ids && REG.S.vivo()) {   // i giocatori sono cambiati: rifaccio i leggii
      REG.ids = ids; REG.S.impostaGiocatori(vm.giocatori, idxDi(vm, cb.myId));
      if (vm.linee) leggiiL(REG.S, vm.giocatori); else vm.giocatori.forEach(function (g, i) { puntiLeggio(REG.S, i, g.punti, 0); });
      camera(REG.S, REG.S.shot(), 0);
    }
    // chi è scollegato ha il leggio in bianco e nero finché non torna
    if (REG.S.vivo()) vm.giocatori.forEach(function (g, i) { ST.fuori(REG.S, i, !!g.via); });
    REG.cb = cb; REG.vm = vm;
    regiaTick(REG);
  }
  async function regiaTick(R) {
    if (R.corre) { R.ancora = true; return; }
    R.corre = true;
    try {
      for (var giri = 0; giri < 30; giri++) {
        R.ancora = false;
        var fatto = await regiaPasso(R);
        if (!fatto && !R.ancora) break;
      }
    } catch (e) { try { console.error("Linea del tempo:", e); } catch (x) {} } finally { R.corre = false; }
  }
  // un passo della regia: true se ha fatto uno spettacolo (poi si ricontrolla la situazione più recente)
  async function regiaPasso(R) {
    var vm = R.vm, S = R.S, cb = R.cb, el = R.t.el;
    if (!S.vivo()) return false;
    if (vm.carta) precaricaFoto(vm.carta);   // (la foto vera si scarica mentre la telecamera fa lo stacco)
    var io = idxDi(vm, cb.myId), gi = idxDi(vm, vm.turnoId), mioTurno = gi >= 0 && gi === io;
    var kT = (vm.turnoId || "") + "|" + chiaveCarta(vm.carta) + "|" + (vm.n || 0), nomeT = vm.turnoNome || "";
    if (vm.fase === "apertura") {
      if (R.aperturaFatta) return false;
      R.aperturaFatta = true; ultimaFase = "apertura";
      await apertura(S); return true;
    }
    if (vm.fase === "fine") {
      if (R.fineFatta) return false;
      R.fineFatta = true; ultimaFase = "fine";
      var cl = vm.classifica || [], vinc = cl[0] ? idxDi(vm, cl[0].id) : -1;
      await finaleTL(S, vinc, vm.linee ? finaleL(cl, vm.vinci) : fmtN(cl[0] ? cl[0].punti : 0) + " punti");
      // i tasti di fine comuni: all'host e a chi ha giocato (chi ha solo guardato tiene i suoi)
      var tf = cb.sonoHost ? { host: true, nuova: cb.onNuova, esci: cb.onEsci } : (io >= 0 || conTarga(R.t) ? { host: false, esci: cb.onEsci } : null);   // (chi guarda col link: se c'è, la fine del core)
      schermataFine(R.t, cl, cb.sonoHost ? cb.onNuova : null, cb.sonoHost
        ? { online: true, testoRigioca: "↻ Nuova partita (stessi amici)", esci: cb.onEsci, tf: tf, linee: !!vm.linee, vinci: vm.vinci }
        : { online: true, esci: cb.onEsci, tf: tf, linee: !!vm.linee, vinci: vm.vinci, chiusa: !!cb.chiusa, nota: cb.chiusa ? NOTA_CHIUSA
          : io >= 0 ? "⏳ Aspetta l'host: se fa un'altra partita, torni da solo nella saletta."
          : (vm.guarda || []).indexOf(cb.myId) >= 0 ? "👀 Questa volta hai guardato." : conTarga(R.t) ? "👀 Hai guardato: se l'host fa un'altra partita, entri anche tu." : "⏳ Aspetta l'host: alla prossima partita giochi anche tu." });
      return true;
    }
    if (vm.fase === "attesa") {   // chi ha ancora carte è scollegato: si aspetta che torni (al massimo 90 secondi)
      var kA = "attesa|" + vm.giocatori.map(function (g) { return g.via ? 1 : 0; }).join("");
      if (R.mostrato === kA) return false;
      R.mostrato = kA; R.aperturaFatta = true; ultimaFase = "attesa";
      var assenti = vm.giocatori.filter(function (g) { return g.via && g.restano > 0; }).map(function (g) { return g.nome; });
      ST.logoSchermo(S); largo(S, 900);
      var secA = vm._fino ? Math.max(1, Math.round((vm._fino - Date.now()) / 1000)) : 90, kFin = "tl-attesa|" + vm.partita + "|" + vm.n;
      var bFin = cb.sonoHost ? el("button", { class: "btn btn-fantasma", text: "🏁 Finisci qui la partita", onclick: function () { viaBarra(S); cb.onFinisci(); } }) : null;
      var pFin = cb.sonoHost ? null : el("p", { class: "tl-attesa" });
      barraTL(S, [ el("p", { class: "tl-attesa", text: "💤 Aspettiamo che torni " + (assenti.join(", ") || "chi manca") + ": deve ancora giocare le sue carte." }), bFin, pFin, faccineDi(R.t) ]);
      R.t.contoAvanti(bFin || pFin, secA, bFin ? function () { viaBarra(S); cb.onFinisci(); } : null, kFin);
      return false;
    }
    if (vm.fase === "ripresa") {   // l'host ha ricaricato la pagina: la partita riprende da dove era
      if (R.mostrato === "ripresa|" + vm.n) return false;
      R.mostrato = "ripresa|" + vm.n; R.aperturaFatta = true; R.kTurno = null; R.kEsito = null; R.kTutti = null; R.kEsitoT = null; R.kLp = null; R.kEsitoL = null; ultimaFase = "ripresa";
      if (vm.linee) leggiiL(S, vm.giocatori); else vm.giocatori.forEach(function (g, i) { puntiLeggio(S, i, g.punti, 0); });
      ST.logoSchermo(S); largo(S, 900);
      terzo(S, null, "🔁 Partita ripresa!", "Si continua da dove eravamo", "🔁");
      var pR = el("p", { class: "tl-attesa" });
      barraTL(S, [ pR ]);
      R.t.contoAvanti(pR, vm._fino ? Math.max(1, Math.round((vm._fino - Date.now()) / 1000)) : RIPRESA / 1000, null, "tl-ripresa|" + vm.partita + "|" + vm.n);
      setTimeout(function () { if (S.vivo()) viaTerzo(S); }, 2600);
      return false;
    }
    if (vm.fase === "lp") {   // «🧍 Ognuno la sua linea»: la stessa carta per tutti, ognuno nella sua linea
      var kL = "L|" + vm.n;
      if (R.kLp !== kL) {
        R.kLp = kL; R.aperturaFatta = true; R.mostrato = null; R.mioPosa = null; R.alzati = {}; ultimaFase = "lp";
        memSel = { k: chiaveCarta(vm.carta), gap: null };
        leggiiL(S, vm.giocatori);
        viaBarra(S); cartelliGiu(S); tutteNormali(S); accendiSolo(S, -1);   // (via il «⏩ Avanti» della carta di prima)
        // "Carta 3" (o lo spareggio), poi la carta sul maxischermo. Chi rientra a carta già cominciata salta l'annuncio
        var giaViaL = vm._fino && vm._fino - Date.now() < TEMPO_T * 1000 - 400;
        if (!giaViaL) {
          var ioGioco = !guardaL(vm, cb.myId);
          ST.logoSchermo(S);
          if (vm.spar) terzo(S, null, "⚔️ Spareggio!", ioGioco ? "La giocate solo voi: mettila giusta da solo!" : "La giocano solo " + nomiDi(vm.giocatori, vm.spar.ids), "⚔️");
          else terzo(S, null, "🃏 Carta " + vm.giro, ioGioco ? "Mettila nella tua linea!" : "Guarda dove la mettono gli altri", "🃏");
          if (ioGioco) FX.turno();
          await dorme(1400); viaTerzo(S);
          if (S.vivo()) await suSchermo(S, 700);
        } else if (S.shot && S.shot() !== S.R.schermo) await suSchermo(S, 500);
        return true;
      }
      mostraLinee(R, vm, io);
      return false;
    }
    if (vm.fase === "lEsito") {
      var kE3 = "LE|" + vm.n;
      if (R.kEsitoL !== kE3) {
        R.kEsitoL = kE3; R.kLp = "L|" + vm.n; R.aperturaFatta = true; R.mostrato = null; ultimaFase = "lEsito";
        await rivelazioneL(S, vm, cb.myId, giaPassati(vm));
        return true;
      }
      if (R.mostrato !== kE3) { R.mostrato = kE3; mostraDopoTutti(R, vm, io); }
      else aggiornaAvanti(R, vm, io);
      return false;
    }
    if (vm.fase === "tutti") {   // ⚡ tutti insieme: la stessa carta per tutti
      var kC = "T|" + vm.n;
      if (R.kTutti !== kC) {
        R.kTutti = kC; R.aperturaFatta = true; R.mostrato = null; R.mioPosa = null; R.mioAnnoT = null; R.alzati = {}; ultimaFase = "tutti";
        memSel = { k: chiaveCarta(vm.carta), gap: null };
        vm.giocatori.forEach(function (g, i) { puntiLeggio(S, i, g.punti, 0); });
        viaBarra(S); cartelliGiu(S); tutteNormali(S); accendiSolo(S, -1);   // (via il «⏩ Avanti» della carta di prima)
        // "Carta 3 di 10" (l'ultima vale doppio), poi la carta sul maxischermo. Chi rientra a carta già cominciata salta l'annuncio
        var giaVia = vm._fino && vm._fino - Date.now() < TEMPO_T * 1000 - 400;
        if (!giaVia) {
          ST.logoSchermo(S);
          var ultimaC = vm.giro >= vm.carte && vm.carte > 1;
          terzo(S, null, ultimaC ? "🔥 Ultima carta: vale doppio!" : "⚡ Carta " + vm.giro + " di " + vm.carte, "Tutti insieme: piazzala giusta, e prima degli altri!", ultimaC ? "🔥" : "⚡");
          if (io >= 0) FX.turno();
          await dorme(1400); viaTerzo(S);
          if (S.vivo()) await suSchermo(S, 700);
        } else if (S.shot && S.shot() !== S.R.schermo) await suSchermo(S, 500);
        return true;
      }
      mostraTutti(R, vm, io);
      return false;
    }
    if (vm.fase === "tEsito") {
      var kE2 = "TE|" + vm.n;
      if (R.kEsitoT !== kE2) {
        R.kEsitoT = kE2; R.kTutti = "T|" + vm.n; R.aperturaFatta = true; R.mostrato = null; ultimaFase = "tEsito";
        R.nuovoT = vm.esitoT ? vm.esitoT.titolo : null;
        await rivelazioneTutti(S, R, vm, giaPassati(vm));
        return true;
      }
      if (R.mostrato !== kE2) { R.mostrato = kE2; mostraDopoTutti(R, vm, io); }
      else aggiornaAvanti(R, vm, io);
      return false;
    }
    if (vm.fase === "turno" || vm.fase === "votazione") {
      // «🔄 Cambia carta»: stesso turno, carta nuova (niente stacco: solo la scritta, e la carta nuova sul maxischermo)
      if (R.kTurno !== kT && vm.fase === "turno" && vm.cambi && R.nTurno === vm.n && R.tTurno === vm.turnoId) {
        R.kTurno = kT; R.mostrato = null; memSel = { k: chiaveCarta(vm.carta), gap: null }; memAnno = { k: null, v: null };
        terzo(S, null, mioTurno ? "🔄 Carta cambiata!" : "🔄 " + nomeT + " cambia carta!", mioTurno ? "Ecco la carta nuova" : "Vediamo questa…", "🔄");
        setTimeout(function () { if (S.vivo()) viaTerzo(S); }, 1300);
      }
      if (R.kTurno !== kT) {   // turno nuovo: stacco su chi gioca, poi sul maxischermo
        R.kTurno = kT; R.nTurno = vm.n; R.tTurno = vm.turnoId; R.aperturaFatta = true; R.mioVoto = null; R.mostrato = null; R.alzati = {};
        memSel = { k: chiaveCarta(vm.carta), gap: null };
        vm.giocatori.forEach(function (g, i) { puntiLeggio(S, i, g.punti, 0); });
        if (vm.fase === "turno") {
          ultimaFase = "turno";
          if (mioTurno) FX.turno();
          ST.logoSchermo(S);
          await stacco(S, gi, vm.doppio ? "🔥 Ultima carta: vale doppio!" : (mioTurno ? "Tocca a te!" : "Sta per scegliere…"));
          if (S.vivo()) await suSchermo(S, 900);
          return true;
        }
      }
      if (vm.fase === "turno") mostraTurno(R, vm, gi, io, mioTurno, nomeT, kT);
      else mostraVoto(R, vm, gi, io, mioTurno, nomeT, kT);
      return false;
    }
    if (vm.fase === "esito") {
      var kE = kT + "|esito";
      if (R.kEsito !== kE) {
        R.kEsito = kE; R.kTurno = kT; ultimaFase = "esito";
        var es = vm.esito || {}, voti = [];
        // chi ha provato a rubarla: il suo cartellino si gira ✋ (verde se l'ha presa, rosso se no)
        (es.voti || []).forEach(function (v) { var i = idxDi(vm, v.id); if (i >= 0) voti.push({ i: i, d: !!v.giusto, giusto: !!v.giusto, delta: v.delta, ruba: true, presa: !!v.giusto, pari: !!v.pari }); });
        await rivelazione(S, { gi: gi, voti: voti, dopo: vm.giocatori.map(function (g) { return g.punti; }), es: Object.assign({}, es, { tuo: !!mioTurno }), gia: giaPassati(vm) });   // (tuo: «Il tuo posto…» o «Il posto di Paky…»)
        return true;
      }
      if (R.mostrato !== kE) {
        R.mostrato = kE;
        mostraDopoEsito(R, vm, mioTurno, nomeT);
      }
      return false;
    }
    return false;
  }
  // dopo il risultato: "Avanti ▶ 8" per chi ha giocato e per l'host (conta e a zero si va avanti da soli,
  // il tempo lo tiene l'host), "Si va avanti tra 8…" per gli altri
  function mostraDopoEsito(R, vm, mioTurno, nomeT) {
    var S = R.S, el = R.t.el, cb = R.cb, nE = vm.n;
    var sec = vm._fino ? Math.max(1, Math.round((vm._fino - Date.now()) / 1000)) : 12, kE = "tl-esito|" + vm.partita + "|" + vm.n;
    if (mioTurno || cb.sonoHost) {
      var b = el("button", { class: "btn btn-primario", text: "Avanti ▶", onclick: function () {
        viaBarra(S); cb.onAvanti();
        if (cb.sonoHost) return;
        // l'"avanti" può perdersi (host via un attimo): lo ripeto finché non si passa oltre
        var k = 0, iv = setInterval(function () {
          if (++k > 5 || !S.vivo() || R.vm.n !== nE || R.vm.fase !== "esito") { clearInterval(iv); return; }
          cb.onAvanti();
        }, 2000);
      } });
      barraTL(S, [ b ]);
      R.t.contoAvanti(b, sec, cb.sonoHost ? function () { viaBarra(S); cb.onAvanti(); } : null, kE);
    } else {
      var p = el("p", { class: "tl-attesa" });
      // (chi è arrivato tardi e aspetta di entrare lo legge anche qui, non solo mentre si gioca la carta)
      var fuori = (vm.prossimi || []).some(function (x) { return x.id === cb.myId; }) ? el("p", { class: "tl-attesa", text: testoFuori(vm, cb.myId) }) : null;
      barraTL(S, fuori ? [ fuori, p ] : [ p ]);
      R.t.contoAvanti(p, sec, null, kE);
    }
  }
  function mostraTurno(R, vm, gi, io, mioTurno, nomeT, kT) {
    var S = R.S, el = R.t.el, cb = R.cb, kCarta = chiaveCarta(vm.carta);
    var chiave = "t|" + kT + "|" + vm.giocatori.length;
    if (R.mostrato === chiave) return;
    R.mostrato = chiave;
    if (S.shot && S.shot() !== S.R.schermo) suSchermo(S, 700);
    var conf = null, sel = null, tocco = null;
    if (mioTurno) {
      var testoConf = function () { return testoMetti(sel ? sel.valore() : null); };
      // (28 nov 2026: il tasto compare solo dopo aver toccato un posto)
      conf = el("button", { class: "btn btn-primario tl-conferma",
        onclick: function () { if (memSel.gap != null) { var a = sel ? sel.valore() : null, gT = memSel.gap, nT = vm.n, cT = vm.cambi || 0; viaBarra(S); fermaTimer(S); cb.onGap(gT, a);
          // la mossa può perdersi (rete che salta): la ripeto finché chi ospita non la vede (27 dic 2026: qui mancava, e risultava «tempo scaduto»)
          if (!cb.sonoHost) { var kG = 0, ivG = setInterval(function () {
            if (++kG > 15 || !S.vivo() || R.vm.n !== nT || R.vm.fase !== "turno" || (R.vm.cambi || 0) !== cT) { clearInterval(ivG); return; }
            cb.onGap(gT, a);
          }, 2000); }
        } } });
      // «📅 Dimmi l'anno»: si accende col posto scelto, solo con gli anni di quel posto (resta anche se la schermata si ridisegna)
      if (vm.annoOn) {
        sel = selettoreAnno(el, { lo: (vm.anni || [-3000, 2026])[0], hi: (vm.anni || [-3000, 2026])[1], spento: memSel.gap == null,
          valore: memAnno.k === kT ? memAnno.v : null,
          onCambia: function (v) { memAnno = { k: kT, v: v }; conf.textContent = testoConf(); } });
        if (memSel.gap != null) { var l0 = limitiPosto(vm.linea, memSel.gap, vm.anni); sel.imposta(l0[0], l0[1], memSel.gap === 0 ? "giu" : memSel.gap >= vm.linea.length ? "su" : null); }
      }
      conf.textContent = testoConf();
    }
    var ioG = trovaG(vm, cb.myId);   // («🔄 Cambia carta»: una volta a partita, solo a turno)
    schermoGioco(S, { giocatori: giocHUD(vm, cb.myId), turnoId: vm.turnoId, stato: mioTurno ? "Tocca a te!" : "Tocca a " + nomeT,
      cambia: mioTurno && vm.cambiOn && ioG && !ioG.cambio && cb.onCambia ? function () { FX.voto(); cb.onCambia(); } : null,
      sotto: vm.doppio ? "🔥 Ultima carta: vale doppio!" : (mioTurno ? "Dove va questa carta?" : "Sta scegliendo dove metterla…"), rimMs: vm._fino ? vm._fino - Date.now() : null,
      carta: vm.carta, linea: vm.linea, sel: mioTurno ? memSel.gap : null, doppio: vm.doppio, chiave: "vm-t|" + kT,
      scegli: mioTurno ? function (i) {
        memSel = { k: kCarta, gap: i };
        if (sel) { var l = limitiPosto(vm.linea, i, vm.anni); sel.imposta(l[0], l[1], i === 0 ? "giu" : i >= vm.linea.length ? "su" : null); sel.accendi(true); }
        conf.textContent = testoConf();
        tocco();
      } : null });
    if (conf) { tocco = barraMetti(S, sel, conf); if (memSel.gap != null) tocco(); }
    // chi aspetta (30 nov 2026, il proprietario: «due righe per dirmi che il mio avversario sta scegliendo: non mettiamo neanche una
    // riga, tanto c'è il suo nome lampeggiante in alto»): niente riga, il punteggio di chi gioca pulsa piano e la linea arriva in
    // fondo. Una riga piccola solo per quello che in alto non si legge: chi guarda o entra dopo, il proprio ricordo
    else {
      var txA = io < 0 ? testoFuori(vm, cb.myId) : vm.carta && vm.carta.autore === cb.myId ? "📸 È un tuo ricordo: " + nomeT + " sceglie dove metterlo" : null;
      barraTL(S, [ txA ? el("p", { class: "tl-attesa piccola", text: txA }) : null ]);
      S.vista.classList.add("tl-aspetta");
    }
  }
  // «✋ Rubala» online: chi gioca ha scelto il posto; gli altri toccano il posto giusto e «✋ Rubala: va qui!», o «👍 Passo».
  // In segreto: sui leggii si alza un cartellino coperto per chi ha deciso, chi ruba e dove si scopre col risultato.
  // R.mioVoto: il posto che ho scelto, −1 = passo (null = non ancora); il posto toccato resta anche se la schermata si ridisegna
  var memRuba = { k: null, gap: null };
  function primaMinuscola(s) { return s ? s.charAt(0).toLowerCase() + s.slice(1) : ""; }
  function mostraVoto(R, vm, gi, io, mioTurno, nomeT, kT) {
    var S = R.S, el = R.t.el, cb = R.cb;
    var hoDeciso = vm.hannoVotato.indexOf(cb.myId) >= 0 || R.mioVoto != null;
    vm.hannoVotato.forEach(function (id) { var i = idxDi(vm, id); if (i >= 0 && !R.alzati[id]) { R.alzati[id] = true; cartello(S, i, "su", null); } });
    var mioRicordo = vm.carta && vm.carta.autore === cb.myId;
    var devo = !mioTurno && !hoDeciso && io >= 0 && !mioRicordo;
    var chiave = "v|" + kT + "|" + vm.giocatori.length + "|" + (devo ? "ruba" : "guarda");
    if (R.mostrato === chiave) return;
    R.mostrato = chiave;
    var guardo = io < 0;   // spettatore: non ruba
    var o = { giocatori: giocHUD(vm, cb.myId), turnoId: vm.turnoId, rimMs: vm._fino ? vm._fino - Date.now() : null, totMs: TEMPO_RUBA * 1000,
      carta: vm.carta, linea: vm.linea, tent: vm.scelta, tentChi: mioTurno ? "📍 L'hai messa qui tu" : "📍 L'ha messa qui " + nomeT, chiave: "vm-v|" + kT };
    if (devo) {
      if (S.shot && S.shot() !== S.R.schermo) suSchermo(S, 700);
      var n = vm.n, scelto = memRuba.k === kT ? memRuba.gap : null;
      var decidi = function (gap) {
        FX.voto(); R.mioVoto = gap; viaBarra(S); cb.onRuba(gap);
        // la decisione può perdersi (rete che salta): la ripeto finché l'host non la vede
        if (!cb.sonoHost) { var k = 0, iv = setInterval(function () {
          if (++k > 5 || !S.vivo() || R.vm.n !== n || R.vm.fase !== "votazione" || R.vm.hannoVotato.indexOf(cb.myId) >= 0) { clearInterval(iv); return; }
          cb.onRuba(gap);
        }, 2000); }
        regiaTick(R);
      };
      // (30 nov 2026: due tasti piccoli, «👍 Passo» e «✋ Scegli tu l'anno» → «✋ Rubala: va qui!»; niente riga di spiegazione)
      var tasti = tastiRuba(el, function () { decidi(-1); }, function () { if (scelto != null) decidi(scelto); }, function () { guidaRuba(S); });
      if (scelto != null) tasti.scelto();
      o.stato = "✋ La rubi?"; o.sotto = nomeT + " l'ha messa qui. Sbaglia? Tocca il posto giusto";
      o.fantChi = "✋ Secondo te va qui"; o.sel = scelto; o.doppio = vm.doppio;
      o.scegli = function (i) { scelto = i; memRuba = { k: kT, gap: i }; tasti.scelto(); vediScelto(S); };
      schermoGioco(S, o);
      barraTL(S, [ tasti, notaRuba(S, el, vm.doppio, nomeT) ]);
      return;
    }
    // niente da fare: la telecamera va sui concorrenti a vedere i cartellini che si alzano. Una riga sola in basso (prima la
    // stessa cosa si leggeva anche in alto: «✋ Te la rubano? Gli altri decidono se rubartela…»)
    var mio = R.mioVoto;
    o.stato = mioTurno ? "✋ Te la rubano?" : guardo ? "✋ Si ruba…" : mioRicordo ? "📸 È il tuo ricordo" : mio != null && mio >= 0 ? "✋ Hai provato a rubarla" : mio === -1 ? "👍 Hai passato" : "✅ Hai deciso";
    o.sotto = mioTurno ? "Gli altri decidono se rubartela…" : nomeT + " l'ha messa qui";
    o.doppio = vm.doppio;
    schermoGioco(S, o);
    // (chi guarda con la targhetta «👀 Guardi» in basso non legge di nuovo «Stai guardando»; chi guarda senza la targhetta sì)
    barraTL(S, [ el("p", { class: "tl-attesa piccola", text: mioTurno ? "🤞 Gli altri decidono se rubartela…" : (guardo ? ((vm.prossimi || []).some(function (x) { return x.id === cb.myId; }) ? testoFuori(vm, cb.myId) : (conTarga(R.t) ? "👀 " : "👀 Stai guardando: ") + (conTarga(R.t) ? "Gli" : "gli") + " altri decidono se rubare la carta di " + nomeT)
      : mioRicordo ? "📸 L'hai scritto tu: questa volta non rubi." : mio != null && mio >= 0 ? "✋ Secondo te va «" + primaMinuscola(etichettaSlot(vm.linea, mio)) + "»: aspetta gli altri…"
      : mio === -1 ? "👍 Hai passato: aspetta gli altri…" : "✅ Hai deciso: aspetta gli altri…") }), faccineDi(R.t) ]);
    largo(S, 900);
    if (mio != null && io >= 0) cartello(S, io, "su", null);
  }

  // ---------- ⚡ TUTTI INSIEME: la stessa carta per tutti ----------
  // "⚡ Carta 2 di 5 · ✅ 2 su 5 hanno scelto": si aggiorna solo questa riga (e i cartellini coperti sui leggii), il resto resta fermo
  // (28 nov 2026: a che carta siamo e «+50 al più veloce» stavano in una riga in alto: ora sono qui, in fondo, e la linea prende
  //  il posto; il premio dell'anno lo dice la casella dell'anno)
  // sceglie = questo telefono deve ancora scegliere: allora la riga dice anche il premio a chi è più veloce («+50 al più veloce»)
  function testoContaT(vm, guardo, sceglie) {
    var au = vm.carta && vm.carta.autore, pr = vm.giocatori.filter(function (g) { return !g.via && g.id !== au; }).length, n = vm.hannoScelto.length;
    // («×2» qui solo per chi non ha la carta in mano: a chi sceglie lo dice già la carta, «🔥 ×2»)
    var c = vm.giro >= vm.carte && vm.carte > 1 ? "🔥 Ultima carta" + (sceglie ? "" : " ×2") : "⚡ Carta " + vm.giro + " di " + vm.carte;
    // (29 nov 2026: la casella dell'anno ora mostra l'anno di partenza: il premio dell'anno lo dice questa riga. Chi ha già scelto
    //  lo dicono i cartellini alzati in alto)
    if (sceglie) return c + " · più veloce +" + VELOCE + (vm.annoOn ? " · anno esatto +" + BONUS_ESATTO : "");
    return c + " · " + (n ? "✅ " + n + " su " + pr + (n === 1 ? " ha scelto" : " hanno scelto") : "nessuno ha scelto");
  }
  function mostraTutti(R, vm, io) {
    var S = R.S, el = R.t.el, cb = R.cb, kCarta = chiaveCarta(vm.carta), n = vm.n;
    var hoScelto = io >= 0 && (R.mioPosa != null || vm.hannoScelto.indexOf(cb.myId) >= 0);
    var sceglie = io >= 0 && !hoScelto && !(vm.carta && vm.carta.autore === cb.myId);
    vm.hannoScelto.forEach(function (id) { var i = idxDi(vm, id); if (i >= 0 && !R.alzati[id]) { R.alzati[id] = true; cartello(S, i, "su", null); } });
    var chiave = "tt|" + n + "|" + (io < 0 ? "guarda" : hoScelto ? "fatto" : "scegli") + "|" + vm.giocatori.length;
    if (R.mostrato === chiave) { if (R.contaT) { var tc = testoContaT(vm, io < 0, sceglie); if (R.contaT.textContent !== tc) R.contaT.textContent = tc; } return; }
    R.mostrato = chiave;
    var ultimaC = vm.giro >= vm.carte && vm.carte > 1;
    var stato = ultimaC ? "🔥 Ultima carta: vale doppio!" : "⚡ Carta " + vm.giro + " di " + vm.carte;
    R.contaT = el("p", { class: "tl-attesa", text: testoContaT(vm, io < 0, sceglie) });
    var o = { giocatori: giocHUD(vm, cb.myId), turnoId: null, stato: stato, rimMs: vm._fino ? vm._fino - Date.now() : null, totMs: TEMPO_T * 1000,
      carta: vm.carta, linea: vm.linea, nuovo: R.nuovoT, doppio: ultimaC, chiave: "vm-tt|" + n };
    if (io < 0) {
      o.sotto = "Tutti piazzano questa carta…";
      schermoGioco(S, o);
      barraTL(S, [ R.contaT, el("p", { class: "tl-attesa piccola", text: testoFuori(vm, cb.myId) }), faccineDi(R.t) ]);
      return;
    }
    // il mio ricordo: lo giocano gli altri, io guardo
    if (vm.carta && vm.carta.autore === cb.myId) {
      o.sotto = "📸 È un tuo ricordo: lo giocano gli altri!";
      schermoGioco(S, o);
      barraTL(S, [ el("p", { class: "tl-attesa piccola", text: o.sotto }), R.contaT, faccineDi(R.t) ]);
      return;
    }
    if (hoScelto) {
      // (dove l'hai messa lo dice la carta sulla linea, «📍 L'hai messa qui · 1990»: prima anche una riga in alto)
      o.sotto = R.mioPosa != null ? "✅ Fatta! L'hai messa qui" + (R.mioAnnoT != null ? " (" + annoTesto(R.mioAnnoT) + ")" : "") + ": aspetta gli altri…" : "✅ Hai già scelto: aspetta gli altri…";
      if (R.mioPosa != null) { o.tent = R.mioPosa; o.tentChi = "📍 L'hai messa qui" + (R.mioAnnoT != null ? " · " + annoTesto(R.mioAnnoT) : ""); }
      schermoGioco(S, o);
      barraTL(S, [ R.contaT, faccineDi(R.t) ]);
      return;
    }
    // da scegliere: tocca il punto, (se vuoi) l'anno, poi "✅ Mettila qui" (vale la prima: conta anche chi è più veloce).
    // Il tasto compare dopo aver toccato il posto (28 nov 2026)
    var sel = null, kA = "T|" + n, tocco = null;
    function testoConf() { return testoMetti(sel ? sel.valore() : null); }
    var conf = el("button", { class: "btn btn-primario tl-conferma", onclick: function () {
      if (memSel.gap == null || R.mioPosa != null) return;
      var gap = memSel.gap, anno = sel ? sel.valore() : null; R.mioPosa = gap; R.mioAnnoT = anno; FX.voto();
      cb.onPosa(gap, anno);
      // la scelta può perdersi (rete che salta): la ripeto finché l'host non la vede
      var k = 0, iv = setInterval(function () {
        if (++k > 6 || !S.vivo() || R.vm.n !== n || R.vm.fase !== "tutti" || R.vm.hannoScelto.indexOf(cb.myId) >= 0) { clearInterval(iv); return; }
        cb.onPosa(gap, anno);
      }, 2000);
      regiaTick(R);
    } });
    if (vm.annoOn) {
      // (la casella dice quanto vale l'anno: prima lo diceva la riga in alto «l'anno più vicino +100»)
      sel = selettoreAnno(el, { lo: (vm.anni || [-3000, 2026])[0], hi: (vm.anni || [-3000, 2026])[1], spento: memSel.gap == null,
        segni: ["📅 L'anno? Esatto +" + BONUS_ESATTO, "L'anno? Esatto +" + BONUS_ESATTO, "📅 L'anno? +" + BONUS_ESATTO, "L'anno? +" + BONUS_ESATTO, "L'anno?"],
        valore: memAnno.k === kA ? memAnno.v : null, onCambia: function (v) { memAnno = { k: kA, v: v }; conf.textContent = testoConf(); } });
      if (memSel.gap != null) { var l0 = limitiPosto(vm.linea, memSel.gap, vm.anni); sel.imposta(l0[0], l0[1], memSel.gap === 0 ? "giu" : memSel.gap >= vm.linea.length ? "su" : null); }
    }
    conf.textContent = testoConf();
    o.sotto = vm.annoOn ? "Dove va? +50 al più veloce, l'anno più vicino +100" : "Dove va? Al più veloce dei giusti 50 punti in più"; o.sel = memSel.gap;
    o.scegli = function (i) {
      memSel = { k: kCarta, gap: i };
      if (sel) { var l = limitiPosto(vm.linea, i, vm.anni); sel.imposta(l[0], l[1], i === 0 ? "giu" : i >= vm.linea.length ? "su" : null); sel.accendi(true); }
      conf.textContent = testoConf();
      tocco();
    };
    schermoGioco(S, o);
    tocco = barraMetti(S, sel, conf, [ R.contaT ]);
    if (memSel.gap != null) tocco();
  }
  // ---------- «🧍 Ognuno la sua linea»: ognuno mette la carta nella SUA linea; chi non gioca guarda le linee degli altri ----------
  // "✅ 2 su 3 hanno scelto" (contano solo quelli che giocano questa carta)
  function testoContaL(vm) {
    var gi = giocanoVm(vm), pr = gi.filter(function (g) { return !g.via; }).length;
    var n = vm.hannoScelto.filter(function (id) { return gi.some(function (g) { return g.id === id; }); }).length;
    // (28 nov 2026: «🃏 Carta 3» e lo spareggio stavano in una riga in alto: ora qui, in fondo)
    return (vm.spar ? "⚔️ Spareggio" : "🃏 Carta " + vm.giro) + " · " + (n ? "✅ " + n + " su " + pr + (n === 1 ? " ha scelto" : " hanno scelto") : "nessuno ha scelto");
  }
  function mostraLinee(R, vm, io) {
    var S = R.S, el = R.t.el, cb = R.cb, n = vm.n, kCarta = chiaveCarta(vm.carta);
    vm.hannoScelto.forEach(function (id) { var i = idxDi(vm, id); if (i >= 0 && !R.alzati[id]) { R.alzati[id] = true; cartello(S, i, "su", null); } });
    if (guardaL(vm, cb.myId)) return mostraSpia(R, vm);   // non gioco questa carta: guardo
    var me = trovaG(vm, cb.myId), lin = linDi(vm, cb.myId);
    var hoScelto = R.mioPosa != null || vm.hannoScelto.indexOf(cb.myId) >= 0;
    var chiave = "lp|" + n + "|" + (hoScelto ? "fatto" : "scegli") + "|" + vm.giocatori.length;
    if (R.mostrato === chiave) { if (R.contaT) { var tc = testoContaL(vm); if (R.contaT.textContent !== tc) R.contaT.textContent = tc; } return; }
    R.mostrato = chiave;
    R.contaT = el("p", { class: "tl-attesa", text: testoContaL(vm) });
    var o = { giocatori: giocHUD(vm, cb.myId), turnoId: null, stato: vm.spar ? "⚔️ Spareggio · carta " + vm.giro : "🃏 Carta " + vm.giro,
      rimMs: vm._fino ? vm._fino - Date.now() : null, totMs: TEMPO_T * 1000, carta: vm.carta, linea: lin, chiave: "vm-lp|" + n };
    if (hoScelto) {
      o.sotto = R.mioPosa != null ? "✅ Fatta! L'hai messa qui: aspetta gli altri…" : "✅ Hai già scelto: aspetta gli altri…";
      if (R.mioPosa != null) { o.tent = R.mioPosa; o.tentChi = "📍 L'hai messa qui"; }
      schermoGioco(S, o);
      barraTL(S, [ R.contaT, faccineDi(R.t) ]);
      return;
    }
    // da scegliere: tocca il posto nella TUA linea, poi «✅ Mettila qui» (vale la prima; il tasto compare dopo il tocco)
    var conf = el("button", { class: "btn btn-primario tl-conferma", text: "✅ Mettila qui", onclick: function () {
      if (memSel.gap == null || R.mioPosa != null) return;
      var gap = memSel.gap; R.mioPosa = gap; FX.voto();
      cb.onPosa(gap, null);
      // la scelta può perdersi (rete che salta): la ripeto finché l'host non la vede
      var k = 0, iv = setInterval(function () {
        if (++k > 6 || !S.vivo() || R.vm.n !== n || R.vm.fase !== "lp" || R.vm.hannoScelto.indexOf(cb.myId) >= 0) { clearInterval(iv); return; }
        cb.onPosa(gap, null);
      }, 2000);
      regiaTick(R);
    } });
    // (le carte messe bene le dice il tuo punteggio in alto, «2/5»: prima anche una riga «Messe bene: 2 su 5»)
    o.sotto = vm.spar ? "Mettila giusta da solo e vinci!" : "Messe bene: " + fmtN(okVista(me ? me.ok : 0, vm.vinci)) + " su " + vm.vinci;
    o.sel = memSel.gap;
    o.scegli = function (i) { memSel = { k: kCarta, gap: i }; tocco(); };
    schermoGioco(S, o);
    var tocco = barraMetti(S, null, conf, [ R.contaT ]);
    if (memSel.gap != null) tocco();
  }
  // chi guarda (ha finito, non gioca lo spareggio, guarda soltanto, aspetta di entrare): in basso la fila degli avatar di chi gioca.
  // Toccandone uno si vede la SUA linea e, appena ha scelto, dove ha messo la carta. Cambia solo la linea (niente lampeggio)
  function mostraSpia(R, vm) {
    var S = R.S, el = R.t.el, cb = R.cb, n = vm.n, gi = giocanoVm(vm);
    if (!gi.length) return;
    if (!R.spiaId || !gi.some(function (g) { return g.id === R.spiaId; })) R.spiaId = gi[0].id;
    var chiave = "spia|" + n + "|" + gi.map(function (g) { return g.id; }).join(",") + "|" + vm.giocatori.length;
    if (R.mostrato !== chiave) {
      R.mostrato = chiave; R.spiaK = null;
      var me = trovaG(vm, cb.myId);
      schermoGioco(S, { giocatori: giocHUD(vm, cb.myId), turnoId: R.spiaId, stato: "👀", sotto: "…", rimMs: vm._fino ? vm._fino - Date.now() : null, totMs: TEMPO_T * 1000,
        carta: vm.carta, linea: [], chiave: "vm-spia|" + n });
      R.spiaZ = S.sch.querySelector(".tl-scroll"); R.spiaTx = S.sch.querySelector(".tl-stato span"); R.spiaSm = S.sch.querySelector(".tl-stato small");
      R.spiaChip = {}; R.spiaVisto = null;
      var gr = el("div", { class: "gr" });   // (una riga sola: se sono tanti scorre di lato)
      gi.forEach(function (g) {
        var seg = el("span", { class: "v", text: "🤔" });
        var b = el("button", { class: "tl-gv", type: "button", "data-id": g.id, onclick: function () {
          if (R.spiaId === g.id) return;
          R.spiaId = g.id;
          try { if (navigator.vibrate) navigator.vibrate(12); } catch (e) {}
          aggiornaSpia(R, R.vm);
        } }, [ el("span", { class: "av", html: avatarDi(g) }), el("span", { class: "nm", text: g.nome }), seg ]);
        R.spiaChip[g.id] = { b: b, seg: seg }; gr.appendChild(b);
      });
      // (sotto gli avatar, su una riga: perché guardo e a che punto sono, corti)
      var nota = me && me.fin ? "🏁 Hai finito! Tocca chi vuoi guardare 🤫"
        : me && vm.spar ? "Lo giocano loro: guarda 🤫" : testoFuori(vm, cb.myId);   // («⚔️ Spareggio» lo dice la riga del conto)
      R.contaT = el("p", { class: "tl-attesa conta", text: testoContaL(vm) });
      barraTL(S, [ el("div", { class: "tl-gvoto tl-spia" }, [ gr, el("div", { class: "info" }, [ el("div", { class: "nota", text: nota }), R.contaT ]) ]), faccineDi(R.t) ]);
    }
    aggiornaSpia(R, vm);
  }
  function aggiornaSpia(R, vm) {
    var S = R.S, el = R.t.el;
    if (!R.spiaZ || !S.vivo() || !vm || vm.fase !== "lp") return;
    var mosse = vm._spia && vm._spia.n === vm.n ? vm._spia.mosse || {} : {}, id = R.spiaId, g = trovaG(vm, id);
    if (!g) return;
    // la fila: chi si guarda (acceso) e chi ha già scelto (✅)
    Object.keys(R.spiaChip).forEach(function (k) {
      var c = R.spiaChip[k], ha = vm.hannoScelto.indexOf(k) >= 0, cl = "tl-gv" + (k === id ? " attivo" : ha ? " si" : ""), sg = ha ? "✅" : "🤔";
      if (c.b.className !== cl) c.b.className = cl;
      if (c.seg.textContent !== sg) c.seg.textContent = sg;
      // la fila scorre di lato: l'avatar che si guarda resta in vista (si sposta solo la fila, mai la pagina)
      if (k === id && R.spiaVisto !== id) {
        R.spiaVisto = id; var fila = c.b.parentNode, da = c.b.offsetLeft, a = da + c.b.offsetWidth;
        if (fila && (da < fila.scrollLeft || a > fila.scrollLeft + fila.clientWidth)) fila.scrollLeft = Math.max(0, da - (fila.clientWidth - c.b.offsetWidth) / 2);
      }
    });
    var tc = testoContaL(vm); if (R.contaT && R.contaT.textContent !== tc) R.contaT.textContent = tc;
    [].forEach.call(S.sch.querySelectorAll(".tl-hud .tl-pl"), function (p) { p.classList.toggle("turno", p.getAttribute("data-id") === id); });
    var lin = linDi(vm, id), gap = typeof mosse[id] === "number" ? mosse[id] : null, ha = vm.hannoScelto.indexOf(id) >= 0;
    var tx = "👀 La linea di " + g.nome, sm = ha ? (gap != null ? "✅ Ha scelto: l'ha messa qui" : "✅ Ha scelto") : "🤔 Sta scegliendo… · messe bene " + suL(g, vm.vinci);   // (prima «(4 su 5)» sembrava il conto di chi ha scelto)
    if (R.spiaTx && R.spiaTx.textContent !== tx) R.spiaTx.textContent = tx;
    if (R.spiaSm && R.spiaSm.textContent !== sm) R.spiaSm.textContent = sm;
    // la linea si rifà solo se cambia chi guardo o dove l'ha messa
    var k = id + "|" + gap + "|" + lin.length + "|" + vm.n;
    if (R.spiaK === k) return;
    var cambiaChi = !R.spiaK || R.spiaK.split("|")[0] !== id;
    R.spiaK = k;
    var z = R.spiaZ, asse = nodoLinea(el, lin, { carta: vm.carta, tent: gap, tentChi: gap != null ? "📍 L'ha messa qui " + g.nome : null });
    vuota(z); z.appendChild(asse);
    if (gap != null) setTimeout(function () { var e = asse.querySelector(".tl-ev.tent"); if (e) { if (orizz()) centraLinea(z, e); else z.scrollTop = Math.max(0, e.offsetTop - z.clientHeight / 2 + e.offsetHeight / 2); } }, 30);
    else if (cambiaChi) { z.scrollTop = 0; z.scrollLeft = 0; }
  }
  // il risultato: la carta si gira e svela l'anno, poi chi l'ha messa giusta (sul maxischermo e sui cartellini dei leggii)
  function nodoEsitoTutti(el, vm, myId) {
    var es = vm.esitoT || {}, ic = infoCat(es.cat), ris = (es.risultati || []).slice(), mio = null;
    ris.forEach(function (r) { if (r.id === myId) mio = r; });
    var molti = ris.length > 6;
    // (chi guarda soltanto: verde e festa solo se qualcuno l'ha messa giusta, come in «Ognuno la sua linea»)
    var nGiustiT = ris.filter(function (r) { return r.giusto; }).length, festaT = mio ? !!(mio.giusto || mio.suo) : nGiustiT > 0;
    var nTot = ris.filter(function (r) { return !r.suo; }).length;   // (chi ha scritto il ricordo non la gioca)
    var verd = mio ? (mio.suo ? "📸 Il tuo ricordo!" : mio.giusto ? "✅ Giusta! +" + fmtN(mio.delta) + (mio.veloce ? " ⚡" : "") + (mio.bonus ? " 🎯" : "") : mio.scelto ? "❌ Sbagliata" : "⏰ Tempo scaduto")
      : !nGiustiT ? "❌ Nessuno l'ha messa giusta" : nGiustiT === nTot ? "✅ Giusta per tutti!" : "✅ Giusta per " + fmtN(nGiustiT) + " su " + fmtN(nTot);
    // «📅 Dimmi l'anno»: chi ci è andato più vicino
    var vicini = ris.filter(function (r) { return r.bonus; }).map(function (r) { var g = trovaG(vm, r.id); return g ? g.nome : ""; }).filter(Boolean);
    var box = el("div", { class: "tl-esito tl-esito-t tl-sosp" + (molti ? " molti" : "") }, [
      nodoCarta(el, { anno: es.anno, titolo: es.titolo, cat: es.cat, cls: "corta" }),   // (🎰 il contatore, 14 dic 2026: verde o rossa solo alla fine)
      el("div", { class: "tl-verdetto " + (festaT ? "giusto" : "sbagliato"), text: verd }),
      es.doppio && festaT ? el("div", { class: "tl-delta su", text: "🔥 Punti doppi!" }) : null,   // (a chi ha sbagliato no: non ha preso niente)
      vicini.length ? el("div", { class: "tl-delta su", text: "🎯 Il più vicino: " + vicini.join(", ") }) : null,
      (!molti && !vicini.length && es.fatto) ? el("div", { class: "tl-desc-es", text: es.fatto }) : null
    ]);
    // prima i giusti (dal più veloce), poi chi ha sbagliato, poi chi non ha scelto
    function ordine(r) { return r.suo ? 3 : r.giusto ? 0 : r.scelto ? 1 : 2; }
    ris.sort(function (a, b) { return ordine(a) - ordine(b) || ((a.sec || 0) - (b.sec || 0)); });
    var ul = el("ul", { class: "tl-tutti tl-poi" + (ris.length >= 4 ? " due" : "") });   // (come in «Ognuno la sua linea»: dopo i cartellini)
    ris.forEach(function (r) {
      var g = trovaG(vm, r.id); if (!g) return;
      var lungo = ris.length >= 4 && String(g.nome).length > 9;   // (23 dic 2026: «Mari…» e basta: il nome lungo in piccolo su due righe, l'anno sopra i punti)
      ul.appendChild(el("li", { class: (r.giusto ? "si" : "no") + (lungo ? " lungo" : "") }, [
        el("span", { class: "av", html: avatarDi(g, r.giusto ? "esulta" : null) }),
        el("span", { class: "nm", text: (r.suo ? "📸 " : r.giusto ? "✅ " : r.scelto ? "❌ " : "⏰ ") + g.nome + (r.id === myId ? " (tu)" : "") }),
        r.anno != null ? el("span", { class: "an", text: annoTesto(r.anno) }) : null,
        el("span", { class: "d", text: r.giusto ? "+" + fmtN(r.delta) + (r.veloce ? " ⚡" : "") + (r.bonus ? " 🎯" : "") : "" })
      ]));
    });
    box.appendChild(ul);
    return box;
  }
  async function rivelazioneTutti(S, R, vm, gia) {
    var el = S.t.el, es = vm.esitoT || {}, mio = null;
    (es.risultati || []).forEach(function (r) { if (r.id === R.cb.myId) mio = r; });
    var festa = mio ? !!(mio.giusto || mio.suo) : (es.risultati || []).some(function (r) { return r.giusto; });   // (come nel risultato)
    viaBarra(S); fermaTimer(S);
    await suSchermo(S, 700);
    if (!S.vivo()) return;
    vuota(S.sch);
    var box = nodoEsitoTutti(el, vm, R.cb.myId);
    S.sch.appendChild(box);
    await svelaConta(S, box, festa, gia);   // 🎰 il contatore (14 dic 2026)
    if (!S.vivo()) return;
    if (festa) { FX.giusto(); coriandoliDietro(S.sch); } else FX.sbagliato();
    vibra(mio && mio.bonus ? [30, 60, 30] : 35);
    await dorme(1100);
    if (!S.vivo()) return;
    var fl = S.sch.querySelector(".tl-flip"); if (fl) fl.classList.add("fatto");   // carta girata: piatta (niente 3D mentre la telecamera si muove)
    // sui leggii si girano i cartellini: ✅ chi l'ha messa giusta, ❌ chi ha sbagliato
    var gir = [];
    (es.risultati || []).forEach(function (r) { var i = idxDi(vm, r.id); if (i >= 0 && r.scelto) gir.push({ i: i, r: r }); });
    var dopo = vm.giocatori.map(function (g) { return g.punti; });
    if (gir.length) {
      gir.forEach(function (x) { cartello(S, x.i, "su"); });
      await largo(S, 900); await dorme(300);
      var gira = function (x) {
        cartello(S, x.i, "gira", x.r.giusto);
        var f = S.L[x.i] && S.L[x.i].cart && S.L[x.i].cart.querySelector(".f.r"); if (f) f.textContent = x.r.giusto ? "✅" : "❌";
        faccia(S, x.i, x.r.giusto ? "esulta" : "triste"); puntiLeggio(S, x.i, dopo[x.i], x.r.delta);
      };
      if (S.file === 1) {
        for (var k = 0; k < gir.length; k++) { if (!S.vivo()) return; gira(gir[k]); await dorme(300); }
        pubblico(S, mio && !mio.giusto ? "ohh" : "applauso");
        await dorme(1300);
      } else {
        var perIdx = {}; gir.forEach(function (x) { perIdx[x.i] = x; });
        for (var f2 = 0; f2 < S.file; f2++) await panFila(S, f2, 1500, function (i) { if (perIdx[i]) gira(perIdx[i]); });
        await dorme(600);
      }
    }
    if (!S.vivo()) return;
    vediPoi(S);   // (girati i cartellini: ora l'elenco)
    dopo.forEach(function (p, i) { if (S.L[i] && S.L[i].valore !== p) puntiLeggio(S, i, p, 0); });
    cartelliGiu(S); tutteNormali(S); accendiSolo(S, -1);
    if (S.vivo()) await suSchermo(S, 700);   // di nuovo sul maxischermo: la lista di chi l'ha messa giusta, da leggere col conto
  }
  // dopo il risultato: "⏩ Avanti" (se lo tocca più di metà di chi gioca si parte subito) e "Si va avanti tra 8…"
  // («🧍 Ognuno la sua linea»: il tasto lo ha chi ha giocato la carta, e contano solo loro)
  function chiAvanti(vm) { return vm.linee && vm.esitoL ? (vm.esitoL.risultati || []).map(function (r) { return r.id; }) : null; }
  function mostraDopoTutti(R, vm, io) {
    var S = R.S, el = R.t.el, cb = R.cb, n = vm.n, fE = vm.fase, chi = chiAvanti(vm);
    var sec = vm._fino ? Math.max(1, Math.round((vm._fino - Date.now()) / 1000)) : 10;
    var p = el("p", { class: "tl-attesa" }), nodi = [];
    R.avBtn = null;
    if ((io >= 0 && (!chi || chi.indexOf(cb.myId) >= 0)) || (chi && cb.sonoHost)) {   // («🧍 Ognuno la sua linea»: l'host ha sempre il tasto)
      R.avTxt = el("span", { text: "⏩ Avanti" });
      R.avBtn = el("button", { class: "btn btn-primario", onclick: function () {
        if (R.avMio === n) return;
        R.avMio = n; cb.onAvanti(); aggiornaAvanti(R, R.vm, io);
        if (cb.sonoHost) return;
        var k = 0, iv = setInterval(function () {   // l'"avanti" può perdersi: lo ripeto finché l'host non lo vede
          if (++k > 5 || !S.vivo() || R.vm.n !== n || R.vm.fase !== fE || (R.vm.avanti || []).indexOf(cb.myId) >= 0) { clearInterval(iv); return; }
          cb.onAvanti();
        }, 2000);
      } }, [ R.avTxt ]);
      nodi.push(R.avBtn);
    }
    nodi.push(p);
    if (chi && chi.indexOf(cb.myId) < 0) nodi.push(faccineDi(R.t));   // (chi ha guardato: le faccine)
    barraTL(S, nodi);
    R.t.contoAvanti(p, sec, null, "tl-tesito|" + vm.partita + "|" + n);
    aggiornaAvanti(R, vm, io);
  }
  function aggiornaAvanti(R, vm, io) {
    if (!R.avBtn || io < 0) return;
    var chi = chiAvanti(vm), dentro = function (id) { return !chi || chi.indexOf(id) >= 0; };
    var pr = vm.giocatori.filter(function (g) { return !g.via && dentro(g.id); }).length, si = (vm.avanti || []).filter(dentro).length;
    var mio = R.avMio === vm.n || (vm.avanti || []).indexOf(R.cb.myId) >= 0;
    var tx = (mio ? "✅ Pronto" : "⏩ Avanti") + (si ? " · " + si + " su " + pr : "");
    if (R.avTxt.textContent !== tx) R.avTxt.textContent = tx;
    if (R.avBtn.disabled !== mio) R.avBtn.disabled = mio;
  }

  // «📸 I nostri ricordi» in saletta: un tasto (sempre lo stesso nodo: la saletta non lampeggia) che apre il foglio per scriverli
  var LR = null;
  function nodoRicordiLobby(t, vm, cb) {
    if (vm.ricordiOn === false || !cb.onRicordi) return null;
    if (!LR || LR.t !== t) {
      LR = { t: t };
      LR.btn = t.el("button", { class: "btn btn-fantasma tl-ric-btn", type: "button", onclick: function () {
        // (7 nov 2026) il tasto sta dentro il foglio delle regole della saletta: prima si chiude quello (se no il foglio dei ricordi non si apre)
        var v = document.querySelector(".sl-velo"); if (v) { if (v._chiudi) v._chiudi(); else if (v.parentNode) v.parentNode.removeChild(v); }
        foglioRicordi(t.el, { dopo: function (l) { cb.onRicordi(l); LR.miei = l.length; scriviLR(); }, vivo: function () { return !!document.querySelector(".saletta-schermo"); } });
      } });
    }
    LR.miei = mieiRicordi().length; LR.vm = vm;
    scriviLR();
    return LR.btn;
  }
  function scriviLR() {
    if (!LR) return;
    var vm = LR.vm || {}, da = vm.ricDa || [];
    var tx = testoBtnRicordi(LR.miei, vm.nRic) + (da.length ? " (" + (da.length > 3 ? da.slice(0, 3).join(", ") + "…" : da.join(", ")) + ") ✍️" : "");
    if (LR.btn.textContent !== tx) LR.btn.textContent = tx;
  }
  // la saletta d'attesa (uguale per tutti i giochi)
  function disegnaLobby(t, vm, cb) {
    t.lobby({ host: cb.sonoHost, codice: vm.codice, pronta: vm.pronta, min: 2, puoiDaSolo: true,
      giocatori: vm.giocatori.map(function (g, i) { return { id: g.id, nome: g.nome, omino: g.omino || null, host: i === 0, tu: g.id === cb.myId }; }),
      nota: cb.sonoHost && vm.giocatori.length < 2 ? "Si gioca meglio in 2 o più: invita gli amici col tasto 📤." : null,
      // «📸 I nostri ricordi»: dentro il foglio delle regole della saletta (7 nov 2026, il proprietario: «lo mettiamo nel regolamento»)
      regoleExtra: [ nodoRicordiLobby(t, vm, cb) ],
      // nella Sala: chi non è stato scelto guarda soltanto
      spettatore: !cb.sonoHost && (vm.guarda || []).indexOf(cb.myId) >= 0 ? "👀 Questa volta guardi" : null,
      onComincia: cb.onComincia, onEsci: cb.onEsci });   // (l'attesa la scrive la saletta: «Aspetta che Paky faccia partire la partita…»)
  }

  function schermataNoNet(t) {
    var s = t.schermata({ chiara: true, icona: "🔗", titolo: "Serve il sito pubblicato", indietro: t.esci });
    s._contenuto.appendChild(t.el("p", { style: "font-size:1.05rem;line-height:1.5",
      text: "La modalità \"ognuno dal suo telefono\" funziona quando il gioco è aperto dal sito pubblicato. Da un file locale o da un'anteprima non è disponibile: intanto usa \"Un telefono solo\"." }));
    s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "Ok", onclick: t.esci }));
    t.mostra(s);
  }
  function schermataErrore(t, txt) {
    var s = t.schermata({ chiara: true, icona: "⚠️", titolo: "Ops" });
    s._contenuto.appendChild(t.el("p", { text: txt, style: "font-size:1.05rem;line-height:1.5" }));
    s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "🏠 Torna all'inizio", onclick: t.esci }));
    t.mostra(s);
  }
  function codiceErrore(e) { var ty = e && e.type; if (ty === "no-mqtt") return "Il collegamento non è disponibile qui."; return "Problema di collegamento. Controlla la connessione e riprova."; }

  SG.registra(gioco);
})();
