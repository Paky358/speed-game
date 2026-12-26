/* =========================================================
   💡 Il Quiz (id «quiz»; fino al 4 dic 2026 sera «Lo Sapevo!») — 🧰 nato il 4 dic 2026 con .agents/skills/nuovo-gioco/crea-gioco.js, poi il gioco vero
   (le decisioni: docs/giochi/quiz.md). Solo online, 2-10, niente Bot.
   - Prima di ogni giro escono 3 CATEGORIE e tutti votano (8 s): vince la più votata (a pari voti la luce salta e sceglie).
     Una categoria giocata non torna nella partita. (La versione con la ruota è messa da parte: D:/SG-quiz-prove/gioco/quiz-con-ruota.js)
   - Arrivano 3 domande della categoria. Rispondono TUTTI insieme, ognuno dal suo telefono, un tocco solo.
   - I punti: il valore resta FERMO a 500 per i primi secondi, poi scende (si vede il numero d'oro che scende, niente barra:
     il proprietario, 5 dic 2026 sera). Giusta = + il valore, SBAGLIATA = − il valore. Il totale può andare sotto zero.
     ½ Dal 13 dic 2026 (META) il valore scende fino alla METÀ, non a 0, e chi non risponde perde la metà: vedi META qui sotto.
   - I MALUS (per chi gioca «i poteri»): dal 26 dic 2026 (MANO_L) POCHI, a caso e diversi da persona a persona, per tutta la partita: 4 nella
     Normale, 3 nella Corta, 5 nella Lunga (dal 13 al 26 dic 2026 tutti e 8); se ne tira UNO PER CATEGORIA (UNO_PER_CAT). Si tirano nella SCHERMATA DEI POTERI (5 dic 2026 sera, il
     proprietario: «facciamo vedere bene in grande i poteri con una descrizione»): 8 s prima di ogni domanda tranne la prima della partita, una
     fila di riquadri uguali (i poteri che ho ancora e «Non tiro»), grandi uguali dall'inizio alla fine; chi ha già tirato nella categoria guarda in grande chi manda cosa; si va avanti prima se
     hanno deciso tutti, e se nessuno può più tirare non c'è. Sulla stessa persona al massimo 3 insieme, tutti diversi. Niente poteri per
     sé stessi (niente scudi né punti doppi: il proprietario, 13 dic 2026). Restano nei riquadri delle risposte e un malus non fa MAI
     toccare una risposta per sbaglio: la bomba presa scoppia (fumo, niente risposte per 1,5 s), al Buio vale solo il tocco secco.
   - 🧪 PROVA DA SOLO (5 dic 2026, il proprietario: «l'account IL PAPPONE può giocare anche da solo, così lo provo»): solo IL PAPPONE
     vede «Prova da solo» (modi, soloPer). Si gioca sul suo telefono, senza rete, contro 3 Bot di SG.bot con le regole vere e 15 domande
     (la Normale): i Bot votano, rispondono (a volte giusto, a volte no, con tempi diversi) e tirano i malus, soprattutto a lui (melma,
     bombe e ghiaccio per primi); lui li tira a loro. Niente classifica della serata, XP, trofei né ripresa.
   Le domande: data/quiz-domande.js (SG_QUIZ_ARG, SG_QUIZ_DOM), fatte da D:/SG-quiz-prove/domande/fai-dati.js.
   Prove: .agents/skills/prova-nel-browser/quiz/prove.js. Per le prove: window.__QUIZ_TEMPI (tempi più corti), __QUIZ_GIRI, __quizOpz, __quizForza.
   ========================================================= */
(function () {
  "use strict";

  var ID = "quiz";
  var MIN = 2, MAX = 10;
  var RESPIRO = 5;                     // i secondi di respiro quando la partita riprende (gli amici intanto rientrano)
  var RITARDATARI = "turno";           // chi arriva tardi entra alla categoria dopo, con 0 punti
  var DOM_GIRO = 3, PUNTI = 500, COLPI_MAX = 3, OPZ = 3;
  // ⭐ FACILE, MEDIA, DIFFICILE (6 dic 2026, il proprietario tramite il Cervello: «cerchiamo di renderlo un po' competitivo, se no scoccia»):
  //    in ogni categoria la 1ª domanda è facile, la 2ª media, la 3ª difficile (il primo campo di ogni domanda, 1-3: pesca). Valgono 400, 500 e
  //    600; il valore scende SEMPRE alla stessa velocità (500 in T.scende), quindi la difficile ha più tempo per pensare e la facile meno:
  //    ferma 3, 4 o 5 s, poi giù in 9,6, 12 o 14,4 s (tDom). La Fretta resta com'è per qualunque domanda (2 s ferma, poi a 0 in 8 s).
  //    Sbagliata = meno il valore di quel momento, come sempre. Le stelline sulla categoria e sulla domanda (stelle).
  var PUNTI_D = { 1: 400, 2: 500, 3: 600 };
  // ½ SE NON RISPONDI PERDI LA METÀ (13 dic 2026, il proprietario tramite il Cervello: «se magari qualcuno è primo e non vuole perdere punti,
  //    alla domanda difficile gli basta non rispondere perché non gli vengono sottratti punti»; il sotto zero resta: «ti porta a non sbagliare e a
  //    giocare seria la partita»; i punti fissi no: «il fatto che il numero là scende ti mette fretta e a me piace»). Il valore resta fermo come
  //    prima, poi scende senza fermarsi fino alla METÀ del valore pieno (400→200, 500→250, 600→300), proprio quando finisce il tempo (anche con
  //    la Fretta, solo più in fretta). Giusta = + il valore, sbagliata = − il valore, NESSUNA RISPOSTA = − la metà (quanto perde chi sbaglia
  //    all'ultimo secondo). Paga chi c'era quando è uscita la domanda o alla fine (H.cerano): chi era già fuori e non torna no; chi esce a
  //    metà sì (se no uscire sarebbe un modo per non pagare). Chi guarda e chi arriva tardi come prima.
  //    INTERRUTTORE: false = la regola di prima (fino a 0, nessuna risposta 0 punti). Lo decide chi tiene la partita (nella foto, T.meta).
  var META = true;
  // ⚡ IL PREMIO AL PIÙ VELOCE (13 dic 2026, il proprietario: «l'idea di dare dei bonus al primo che risponde mi piace tantissimo e controbilancia
  //    un po' questa cosa che abbiamo messo, che si scende da 500 a 250 punti»): a ogni domanda, tra chi ha risposto GIUSTO, il più veloce
  //    (il tempo misurato dal suo telefono, come i punti) prende questi punti in più; a pari tempo tutti quelli pari; nessuna giusta = niente.
  //    Vale anche se la giusta è di uno solo, e coi Bot nella prova. 0 = niente premio (l'interruttore).
  var PREMIO_VELOCE = 100;
  // 👀 LO SVELAMENTO IN DUE TEMPI (13 dic 2026, il proprietario: «i primi nomi sono sempre quelli che hanno dato la risposta sbagliata. Quindi fa
  //    già capire che era sbagliata… facciamo uscire prima tutte le emoticon di chi ha votato cosa e alla fine si accendono tutte insieme»):
  //    1° tempo tutti i gettoni insieme, senza segni; dopo T.rivAcc si accende tutto insieme (giusta verde, sbagliate rosse) coi punti.
  //    false = lo svelamento a passi di prima (le sbagliate una alla volta, la giusta per ultima).
  var SVELA_INSIEME = true;
  // 👀 LA FILA DEI GETTONI (13 dic 2026 sera, il proprietario: «vorrei che le persone che hanno risposto a una determinata domanda escano una
  //    alla volta e non tutto insieme… Vedrei chi ha risposto alla stessa, dobbiamo sempre creare suspense. Non momenti morti, no spoiler, ma
  //    suspense sì»): nel 1° tempo i gettoni escono UNO ALLA VOLTA, nell'ordine in cui le risposte sono arrivate a chi tiene la partita (chi
  //    ha risposto prima esce prima), senza segni; poi si accende tutto insieme come prima. Un passo di 0,45 s a testa fino a 6, poi si stringe
  //    (la fila dura al massimo 2,7 s); i tempi dipendono SOLO da quanti hanno risposto. Lo decide chi tiene la partita e va nella foto
  //    (ris.fila, ris.fPasso). false = tutti i gettoni insieme (la v601-v604).
  var SVELA_FILA = true, FILA_PASSO = 450, FILA_MAX = 2700, FILA_ATTESA = 900;
  function livDi(d) { d = +d; return d === 1 || d === 3 ? d : 2; }   // (una domanda senza livello, o un host con l'app di prima: media)
  function tDom(T, d) {
    d = livDi(d); var max = PUNTI_D[d];
    return { fermo: Math.round(T.fermo * (d + 2) / 4), scende: Math.round(T.scende * max / PUNTI), fermoF: T.fermoF, scendeF: T.scendeF, fumo: T.fumo, max: max, d: d, meta: T.meta === true };   // (½ meta: un host con l'app di prima non la manda = regola di prima)
  }
  var LUNGHEZZE = { corta: 4, normale: 5, lunga: 7 };   // quante categorie (da 3 domande)
  // 🖐️ POCHI POTERI A TESTA (26 dic 2026, il proprietario dopo una partita con la fidanzata: «sono fastidiosi perché sono troppi. Uno che ci gioca
  //    per la prima volta e legge tutte quelle cose impazzisce, quindi facciamo che tu hai solo 4 poteri da lanciare per 5 round. I poteri che ti
  //    escono sono casuali per tutti»): sempre meno delle categorie (4 per 5; Corta 3 per 4, Lunga 5 per 7), di tipi diversi, e mai la stessa
  //    mano di un altro. INTERRUTTORE: TUTTI_IN_MANO true = tutti e 8 a testa (dal 13 al 26 dic 2026).
  var MANO_L = { corta: 3, normale: 4, lunga: 5 }, TUTTI_IN_MANO = false;
  // ⚡ UN POTERE PER CATEGORIA (13 dic 2026, il proprietario dopo una partita in 7: «io avevo chiesto che si poteva mandare un malus per categoria…
  //    ho notato che io potevo lanciare i poteri più volte nella stessa categoria»; poi «mi piacciono le regole che hai detto tu»). Ognuno ha in
  //    mano i suoi poteri per tutta la partita (ognuno si usa una volta) e ne tira UNO SOLO per categoria: decide lui a quale domanda e a chi.
  //    «Non tiro» vale per quella domanda: alla domanda dopo della stessa categoria può ancora tirare. La schermata dei poteri c'è prima di ogni
  //    domanda (tranne la prima della partita) solo se qualcuno può ancora tirare; chi ha già tirato vede in grande chi ha mandato cosa a chi.
  //    Il limite «la stessa persona una volta per categoria» non serve più (un tiro solo); resta il massimo di 3 poteri diversi sulla stessa persona.
  //    Un potere che torna indietro (chi doveva riceverlo è uscito) ridà anche il tiro della categoria. Lo controlla chi tiene la partita.
  //    🙅 NIENTE POTERI PER SÉ (deciso apposta: «è più figo che uno lancia i poteri all'altro… così sei quasi obbligato a lanciarlo»): niente
  //    scudi, doppi punti o simili. INTERRUTTORE: false = come prima (uno a domanda).
  var UNO_PER_CAT = true;
  function manoN(lung) { return TUTTI_IN_MANO ? TIPI.length : MANO_L[lung] || 4; }
  var NOMI_L = { corta: "Corta", normale: "Normale", lunga: "Lunga" };
  // i tempi in ms (le prove li accorciano con window.__QUIZ_TEMPI sul telefono di chi tiene la partita)
  //   fermo = i secondi in cui la domanda MEDIA vale 500 (il tempo di leggere), scende = poi da 500 a 0 (la facile e la difficile: tDom); F = con la Fretta
  // ✍️ LA DOMANDA CHE SI SCRIVE (5 dic 2026 sera, il proprietario: «la domanda non compare subito insieme alle risposte e il tempo, ma si
  //    scrive pian piano; appena finisce la domanda escono le 4 risposte e parte il tempo»; «diamo un tempo fisso di lettere»): ogni carattere,
  //    spazi compresi, esce ogni SCRIVI_MS, uguale per tutte le domande. Le risposte escono a inizio + lunghezza × SCRIVI_MS: lo calcola chi
  //    tiene la partita, lo mette nella foto e ogni telefono lo mostra all’orologio di chi tiene la partita (come la Mini Asta). Prima: niente
  //    risposte, niente 500, niente malus, e i tocchi non valgono.
  var SCRIVI_MS = 60;
  var T_BASE = { voto: 8000, tutti: 900, luce: 1600, vince: 1100, arg: 3200, arg1: 3200, fermo: 4000, scende: 12000, fermoF: 2000, scendeF: 8000,   // (500 fermi per 4 s, non più 6: il proprietario, 5 dic 2026; con la Fretta 2 + 8, non più 2 + 6: «la metà del tempo mi sembra eccessivo», 5 dic sera)
    grazia: 1200, ris: 3500, ris3: 3500, fumo: 1500,   // (💣 fumo: 1,5 s dal 13 dic 2026, il proprietario: «il fumo lo facciamo durare 1,5 secondi»)
      // (ris: dopo i punti; prima 4,5 s dall'inizio del risultato, ora c'è la rivelazione a passi davanti)
    rivVia: 600, rivPasso: 900, rivPausa: 600, rivPunti: 800, rivAcc: 1500, filaPasso: FILA_PASSO, filaMax: FILA_MAX, filaAttesa: FILA_ATTESA,   // (👀 rivAcc: dai gettoni a quando si accende tutto, con lo svelamento in due tempi)   // 👀 la rivelazione a passi: la partenza, una sbagliata ogni 0,9 s, la pausa prima della giusta, poi i punti
    poteri: 8000, poteriTutti: 1200,
    smIntro: 7000, smRis: 9000, smSec: 0,
    abIntro: 7000, abRis: 9000, abSec: 0,   // 🔗 lo stesso per l'Abbinamento   // 🔀 lo stacco della sfida a sorpresa (col 3-2-1) e i suoi risultati; smSec: quanto dura (0 = i secondi del tema; le prove la accorciano)
    scrivi: 0 };   // ✍️ ogni quanto esce una lettera della domanda (0 = SCRIVI_MS; le prove la accorciano)   // ⚡ la schermata dei poteri (8 s; quando hanno deciso tutti, ancora 1,2 s per vedere l'ultimo tiro)
  function tempi() { var o = {}, x = window.__QUIZ_TEMPI || {}; Object.keys(T_BASE).forEach(function (k) { o[k] = x[k] != null ? +x[k] : T_BASE[k]; }); if (!(o.scrivi > 0)) o.scrivi = SCRIVI_MS; return o; }
  // 📐 LA REGOLA DEI MALUS (5 dic 2026 sera, il proprietario: «solo i rettangoli… devono avere il ghiaccio… le bombe devono girare solo
  //    attorno alle domande, non pure sopra, sotto… se no che senso ha? Perché dovrei cliccare sopra?»). Vale per tutti e 6 e per ogni malus nuovo:
  //    - un malus agisce SOLO dentro i 4 riquadri delle risposte (la melma, il ghiaccio, le bombe e il loro fumo, i morsi del tarlo, la giostra);
  //    - non tocca MAI le parti vuote dello schermo, la domanda, i punteggi o il numero dei punti (il 500);
  //    - la domanda resta sempre pulita e leggibile (niente tarlo sulla domanda);
  //    - un malus non fa MAI toccare una risposta per sbaglio.
  //    (La Fretta non ha un posto: cambia solo il tempo e il colore del numero.) Prova quiz-b8.
  var MALUS = {
  //    (c: la riga corta accanto all'immagine nella schermata dei poteri, UNA riga sola anche a 360 px: al massimo 35 lettere; desc: la frase intera, quando lo scegli e nelle regole)
    melma: { e: "🟢", f: "1f7e2", art: "la", nome: "Melma", c: "Copre le risposte: si strofina via", desc: "Una chiazza su ogni risposta: strofina il centro di un riquadro per leggerla." },
    bombe: { e: "💣", f: "1f4a3", art: "le", nome: "Bombe", c: "Se ne tocca una, fermo 1,5 secondi", desc: "Bombe velocissime rimbalzano su tutte le risposte: se ne prendi una scoppia, e col fumo niente risposte per 1,5 secondi." },
    ghiaccio: { e: "🧊", f: "1f9ca", art: "il", nome: "Ghiaccio", c: "Risposte gelate: 4 colpi l'una", desc: "Ogni risposta ha la sua lastra di ghiaccio: 4 tocchi la rompono, solo quella." },
    giostra: { e: "🎠", f: "1f3a0", art: "la", nome: "Giostra", c: "Le risposte cambiano sempre posto", desc: "Le risposte girano come su una giostra: ogni 2 secondi cambiano posto." },
    tarlo: { e: "🐛", f: "1f41b", art: "il", nome: "Tarlo", c: "Mangia le lettere delle risposte", desc: "Il tarlo morde le risposte: qualche lettera si vede solo a metà." },
    // (🪞 lo Specchio non c'è più dal 5 dic 2026 sera, il proprietario: «l'unica cosa che toglierei è lo specchio»)
    fretta: { e: "⏱️", f: "23f1", art: "la", nome: "Fretta", c: "I suoi punti scendono più in fretta", desc: "I tuoi punti scendono molto più in fretta: corri!" },
    // 🔦👻 (13 dic 2026, il proprietario: «buio e una alla volta mi piacciono come malus»)
    buio: { e: "🔦", f: "1f526", art: "il", nome: "Buio", c: "Risposte al buio: vede una lucina", desc: "Le risposte sono al buio: una piccola luce segue il dito. Per rispondere, un tocco secco." },
    fantasma: { e: "👻", f: "1f47b", art: "", nome: "Una alla volta", c: "Vede una risposta sola per volta", desc: "Si vede una risposta sola per volta e cambia veloce: le altre sono vuote, ma si toccano lo stesso." }
  };
  function conArt(tipo) { var M = MALUS[tipo]; return (M.art ? M.art + " " : "") + M.nome; }   // «la Melma», «Una alla volta»
  var TIPI = Object.keys(MALUS);
  var BOMBE_N = 4, GIOSTRA_OGNI = 2000;   // 💣 quante bombe (dal 13 dic 2026 4, piccole e velocissime: mettiBombe); 🎠 ogni quanto la giostra cambia di posto le risposte
  var FANTASMA_OGNI = 650;               // 👻 Una alla volta: quanto resta accesa ogni risposta (a giro, dall'alto in basso)
  // 🧪 la prova da solo: quanti Bot, quanto sanno (uno a testa), i malus che il proprietario deve vedere su di sé per primi
  var BOT_N = 3, BOT_BRAVI = [0.72, 0.6, 0.48], BOT_VISTOSI = ["melma", "bombe", "ghiaccio"], BOT_TIRA = 0.45, BOT_A_TE = 0.7;

  function fmtN(n) { var s = String(Math.round(Math.abs(n || 0))).replace(/\B(?=(\d{3})+(?!\d))/g, "."); return (n < 0 ? "−" : "") + s; }   // 1.000, −380
  function conSegno(n) { return n > 0 ? "+" + fmtN(n) : n < 0 ? fmtN(n) : "0"; }
  function avatarValido(o) { return o && typeof o === "object" && JSON.stringify(o).length < 3000 ? o : null; }
  function classificaDa(lista) {
    var ord = lista.slice().sort(function (a, b) { return b.punti - a.punti; });
    return ord.map(function (p) { return { id: p.id, nome: p.nome, punti: p.punti, giuste: p.giuste || 0, pos: 1 + ord.filter(function (q) { return q.punti > p.punti; }).length }; });
  }
  // quanto vale la domanda dopo ms: fermo al suo valore (T.max: 400, 500 o 600) per i primi secondi, poi giù a passi di 10 fino a 0
  // (½ con T.meta fino alla metà: minimo())
  function minimo(T) { return T && T.meta ? Math.round((T.max || PUNTI) / 2) : 0; }
  function valore(ms, T, fretta) {
    var f = fretta ? T.fermoF : T.fermo, s = fretta ? T.scendeF : T.scende, M = T.max || PUNTI, m = minimo(T);
    if (!(ms >= 0)) ms = f + s;
    if (ms <= f) return M;
    return Math.max(m, m + Math.ceil((M - m) / 10 * (1 - Math.min(ms - f, s) / s)) * 10);
  }
  function limDi(T, fretta) { return fretta ? T.fermoF + T.scendeF : T.fermo + T.scende; }
  function rivFine(R) { return R.acc != null ? R.parte + R.acc + R.punti : R.parte + (R.ord || []).length * R.passo + R.pausa + R.punti; }   // 👀 quando la rivelazione arriva ai punti (ora di chi tiene la partita)
  function mescola(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  // un caso col seme: gli effetti dei malus (lettere mangiate, giostra, bombe, melma)
  function semeDi(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rndDa(seed) { var a = seed || 1; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function ARG() { return window.SG_QUIZ_ARG || []; }
  function argDi(id) { var a = ARG(); for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return { id: id, nome: String(id || "?"), corto: String(id || "?"), icona: "💡", em: "1f4a1", colore: "#7a5be0" }; }
  // 🎨 (5 dic 2026 sera) le coppie di categorie coi colori più simili (colore pieno, luce della scena o tasto: D:/SG-quiz-prove/grafica-c/vicini-nuovi.js):
  //    nel voto non escono mai insieme, così le tre carte non si somigliano mai. Se cambia un colore in data/quiz-domande.js, si rifà la lista.
  var VICINI = ("calcio-musicaita motori-libri sport-cucina sport-storia cucina-cartoni cucina-famosi musicamondo-natura musicamondo-miti " +
    "natura-videogiochi natura-italia natura-geografia natura-miti geografia-numeri geografia-videogiochi geografia-italia numeri-scienza " +
    "numeri-parole numeri-anni80 scienza-tecnologia tecnologia-spazio tecnologia-serietv spazio-cinema cinema-arte cinema-giochi " +
    "videogiochi-parole videogiochi-italia arte-musicaita cartoni-storia parole-anni80 diritto-serietv giochi-moda storia-libri").split(" ");
  function vicini(a, b) { return VICINI.indexOf(a + "-" + b) >= 0 || VICINI.indexOf(b + "-" + a) >= 0; }
  function hashQ(s) { var h = 0; s = String(s); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  // la memoria delle domande uscite, sul telefono di chi tiene la partita (prima le mai uscite, poi quelle uscite da più tempo)
  var MEM_K = "sg-quiz-uscite";
  function memLeggi() { try { var a = JSON.parse(localStorage.getItem(MEM_K) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function memSegna(k) { try { var a = memLeggi().filter(function (x) { return x !== k; }); a.push(k); if (a.length > 5000) a = a.slice(-5000); localStorage.setItem(MEM_K, JSON.stringify(a)); } catch (e) {} }
  // 👥 LE DOMANDE GIÀ VISTE DA TUTTI (8 dic 2026, il proprietario: prima ha ospitato lui, poi la sua fidanzata, «sono riapparse alcune delle
  //   stesse domande… c'è un ordine fisso?»). Nessun ordine fisso (si pesca a caso): la memoria stava solo sul telefono di chi ospita. Ora
  //   ognuno segna le domande che vede (anche chi gioca da ospite e chi guarda: segnaVista) e quando entra manda a chi tiene la partita le
  //   sue ultime VISTE_AMICI (solo l'impronta, memHash); chi tiene la partita le evita tutte (pesca), come la Ruota.
  var VISTE_AMICI = 800;
  function memHash(k) { k = String(k); var i = k.indexOf("|"); return i >= 0 ? k.slice(i + 1) : k; }
  function vistePerJoin() { return memLeggi().slice(-VISTE_AMICI).map(memHash); }
  var ULTIMA_VISTA = null;
  function segnaVista(vm) { var k = vm && vm.dom && vm.dom.k; if (k && k !== ULTIMA_VISTA && (vm.passo === "domanda" || vm.passo === "risultato")) { ULTIMA_VISTA = k; memSegna(k); } }

  // =========================================================
  //  🔀 LO SMISTAMENTO (8 dic 2026, il proprietario tramite il Cervello, come in «Sapere è Potere»): la sfida a sorpresa a metà partita.
  //  Una parola alla volta al centro, le due categorie ai lati, la si butta col dito (swipe vero) dalla sua parte: giusta +100, sbagliata
  //  −100, niente bonus per la velocità (chi è veloce fa più parole). Il TEMA è uguale per tutti e anche le 20 parole, ma ognuno le vede in
  //  un ORDINE DIVERSO («se no uno sbircia il telefono dell'altro e vede in che direzione fa lo swipe»). I temi: data/quiz-smista.js
  //  (SG_QUIZ_SMISTA: { id, nome, icona, em, colore, sx, dx, sec, p: [[parola, 0 = sinistra / 1 = destra, sotto]] }); a ogni sfida se ne
  //  pescano SM_N, prima quelle che non ha visto nessuno (come le domande: ognuno ricorda le parole che ha visto e le manda nel join).
  //  Esce SEMPRE, una volta a partita, a metà: Corta dopo la 2ª categoria, Normale dopo la 3ª, Lunga dopo la 4ª (smDopo). Lo stesso gruppo
  //  non ha due volte di fila lo stesso tema (ognuno ricorda i suoi ultimi temi e li manda nel join). Niente poteri durante la sfida
  //  (quelli già mandati restano in arrivo). L'ordine di ognuno e i punti li tiene chi tiene la partita (si ricordano con la partita:
  //  chi ricarica riprende dalla sua parola, la sfida sopravvive a chi tiene la partita che ricarica e al vice).
  // =========================================================
  // nel riassunto della saletta solo quello che è spento
  function niente(imp) { var sm = regolaSfida(imp, "sm"), ab = regolaSfida(imp, "ab"); return !sm && !ab ? " · niente sfide" : !sm ? " · niente Smistamento" : !ab ? " · niente Abbinamento" : ""; }
  var SM_N = 20, SM_PUNTI = 100, SM_SEC = 25, SM_GRAZIA = 700;   // (SM_GRAZIA: una parola smistata all'ultimo istante arriva lo stesso)
  var SM_MEM = "sg-quiz-smista-viste", SM_ULT = "sg-quiz-smista-temi", SM_AMICI = 800;
  function TEMI() { return (window.SG_QUIZ_SMISTA || []).filter(function (x) { return x && x.id && Array.isArray(x.p) && x.p.length >= 8; }); }
  function temaDi(id) { var a = TEMI(); for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function smChiave(tema, i) { var w = tema && tema.p[i]; return w ? hashQ(tema.id + "|" + w[0]) : ""; }
  function smLeggi(k) { try { var a = JSON.parse(localStorage.getItem(k) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function smScrivi(k, a) { try { localStorage.setItem(k, JSON.stringify(a)); } catch (e) {} }
  function smSegnaParola(h) { if (!h) return; var a = smLeggi(SM_MEM).filter(function (x) { return x !== h; }); a.push(h); smScrivi(SM_MEM, a.slice(-3000)); }
  function smSegnaTema(id) { if (!id) return; var a = smLeggi(SM_ULT); if (a[a.length - 1] === id) return; a.push(id); smScrivi(SM_ULT, a.slice(-6)); }
  function smPerJoin() { return { v: smLeggi(SM_MEM).slice(-SM_AMICI), u: smLeggi(SM_ULT).slice(-3) }; }
  function smGiusto(tema, i) { var w = tema && tema.p[i]; return w && w[1] ? 1 : 0; }

  // =========================================================
  //  🔗 L'ABBINAMENTO (9 dic 2026, il proprietario tramite il Cervello): la seconda sfida a sorpresa. Due colonne da 5 pezzi: si tocca un
  //  pezzo a sinistra e il suo compagno a destra (o il contrario) e la coppia si unisce con una linea. Giusta +100, sbagliata −100 (si
  //  accende di rosso e si scioglie: si può riprovare). Finite le 5 ne arrivano altre 5: chi è veloce ne fa di più. Il TEMA e le AB_N coppie
  //  sono uguali per tutti, ma ognuno le vede in un ORDINE DIVERSO, anche dentro le colonne. I temi: data/quiz-abbina.js (SG_QUIZ_ABBINA:
  //  { id, nome, icona, em, colore, sx, dx, sec, p: [[sinistra, destra]] }); in una partita mai due coppie con lo stesso pezzo (Chievo e
  //  Hellas Verona: tutte e due «Verona»). Come lo Smistamento: ognuno ricorda le coppie viste e i temi; ordine e punti li tiene chi tiene
  //  la partita. Le mosse { a: "ab", k, x, y }: x e y sono i posti (nel SUO ordine) del pezzo di sinistra e di quello di destra, giusta se
  //  x === y; k = il numero della mossa (1, 2, 3…): chi tiene la partita le prende in fila (una mossa persa si rimanda, mai contata due volte).
  // =========================================================
  var AB_N = 25, AB_G = 5, AB_SEC = 30, AB_GRAZIA = 700;
  var AB_MEM = "sg-quiz-abbina-viste", AB_ULT = "sg-quiz-abbina-temi", SF_ULT = "sg-quiz-sfida-ult";
  function TEMI_AB() { return (window.SG_QUIZ_ABBINA || []).filter(function (x) { return x && x.id && Array.isArray(x.p) && x.p.length >= 10; }); }
  function temaAbDi(id) { var a = TEMI_AB(); for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function abChiave(tema, i) { var w = tema && tema.p[i]; return w ? hashQ(tema.id + "|" + w[0] + "|" + w[1]) : ""; }
  function abSegna(h) { if (!h) return; var a = smLeggi(AB_MEM).filter(function (x) { return x !== h; }); a.push(h); smScrivi(AB_MEM, a.slice(-3000)); }
  function abSegnaTema(id) { if (!id) return; var a = smLeggi(AB_ULT); if (a[a.length - 1] === id) return; a.push(id); smScrivi(AB_ULT, a.slice(-6)); }
  function abPerJoin() { return { v: smLeggi(AB_MEM).slice(-SM_AMICI), u: smLeggi(AB_ULT).slice(-3) }; }
  function abGruppo(n, g) { var o = []; for (var i = g * AB_G; i < Math.min(n, (g + 1) * AB_G); i++) o.push(i); return o; }
  function abGruppoDi(r) { var i = r.indexOf("."); return i < 0 ? -1 : Math.floor(i / AB_G); }
  // l'ordine di una colonna di un gruppo: uguale a ogni disegno (anche dopo una ricarica), diverso per ognuno e per colonna
  function abColonna(pos, seme) {
    var o = pos.slice(), h = 0; for (var i = 0; i < seme.length; i++) h = (h * 31 + seme.charCodeAt(i)) | 0;
    for (var j = o.length - 1; j > 0; j--) { h = (h * 1103515245 + 12345) | 0; var r = ((h >>> 16) & 0x7fff) % (j + 1); var tt = o[j]; o[j] = o[r]; o[r] = tt; }
    return o;
  }
  // 🔀🔗 le sfide nel ⚙️: una riga per sfida; una regola di prima con «Sfide speciali» (sfide) le accende o spegne tutte e due
  function regolaSfida(imp, k) { imp = imp || {}; if (imp[k] === true || imp[k] === false) return imp[k]; return imp.sfide !== false; }

  // =========================================================
  //  HOST: tiene la partita vera e manda a tutti la "foto" (vm)
  // =========================================================
  function host(t) {
    var imp = t.impostazioni || {}, prova = imp.modo === "prova";   // 🧪 prova da solo (solo IL PAPPONE): coi Bot, senza rete
    if (!prova && !(window.SGNet && SGNet.disponibile())) return senzaRete(t);
    if (!window.SG_QUIZ_DOM || !ARG().length) return errore(t, "Le domande non sono arrivate: riprova tra un attimo.");
    var TM = tempi(); TM.meta = META;   // (½ la regola dei punti la decide chi tiene la partita)
    var nomeHost = (t.giocatori && t.giocatori[0]) || t.nomeProfilo() || "Host";
    var IO = t.mioId || "host";   // chi tiene la partita (dopo un subentro è il vice, col suo id da amico): MAI "host" fisso
    var lung0 = !prova && LUNGHEZZE[imp.lung] ? imp.lung : "normale";   // (la prova: 15 domande, come la Normale)
    var H = { fase: "lobby", codice: "…", pronta: false, lung: lung0, giri: LUNGHEZZE[lung0], giro: 0, nd: 0, nq: 0, partita: 0, passo: "voto", prima: null,
      classifica: null, scadenza: 0, avvio: 0, esce: 0, to: null, rip: 0, visteAmici: {},
      players: [{ id: IO, nome: nomeHost, omino: t.mioOmino(nomeHost), punti: 0, giuste: 0 }],
      guarda: [], prossimi: [],
      opz: [], voti: {}, offerte: [], usate: [], luce: null, luceFine: 0, cat: null,
      dom: null, qui: [], risp: {}, ris: null,
      mani: {}, colpi: [], colpiOra: [], tirato: {}, colpitiCat: {}, passa: {}, ndP: 0, mani0: {},
      sm: null, smFatto: false, smAmici: {}, smUlt: {}, sfide: imp.sfide !== false, sfSm: regolaSfida(imp, "sm"), sfAb: regolaSfida(imp, "ab"),
      ab: null, abAmici: {}, abUlt: {}, sfPiano: null, sfFatte: {}, sfUlt: null };   // (🔗 l'Abbinamento; sfPiano: le sfide della partita, sfFatte: quelle già uscite)   // (🔀 sfide: le sfide speciali, accese di partenza: chi ospita le spegne nel ⚙️)   // 🔀 lo Smistamento (smAmici: le parole viste dagli amici; smUlt: i loro ultimi temi)
    var R = prova ? null : t.ripresa, riprendo = !!(R && R.stato && R.stato.fase && R.stato.fase !== "lobby" && R.stato.players), respiroMs = 0, attesi = [];
    if (riprendo) {
      H = R.stato;
      H.to = null; H.pronta = false; H.rip = H.rip || 0; H.prossimi = [];
      H.visteAmici = (R.soloQui && R.soloQui.visteAmici) || H.visteAmici || {};
      H.smAmici = (R.soloQui && R.soloQui.smAmici) || H.smAmici || {}; if (!H.smUlt || typeof H.smUlt !== "object") H.smUlt = {};
      H.abAmici = (R.soloQui && R.soloQui.abAmici) || H.abAmici || {}; if (!H.abUlt || typeof H.abUlt !== "object") H.abUlt = {}; if (!H.sfFatte) H.sfFatte = {};   // 🔗   // 🔀   // 👥 (chi porta avanti la partita da vice: solo le sue; gli amici che rientrano le rimandano)
      ["opz", "offerte", "usate", "qui", "colpi", "colpiOra"].forEach(function (k) { if (!Array.isArray(H[k])) H[k] = []; });
      ["voti", "mani", "risp", "tirato", "colpitiCat", "passa", "mani0"].forEach(function (k) { if (!H[k] || typeof H[k] !== "object") H[k] = {}; });
      // 🪞 (5 dic 2026 sera) lo Specchio non c'è più: chi l'aveva in mano (una copia di prima) ne ha un altro che non aveva, quello in arrivo sparisce
      Object.keys(H.mani).concat(Object.keys(H.mani0)).forEach(function (id) {
        var m = Array.isArray(H.mani[id]) ? H.mani[id] : [], m0 = Array.isArray(H.mani0[id]) ? H.mani0[id] : [];
        var altro = TIPI.filter(function (x) { return m.indexOf(x) < 0 && m0.indexOf(x) < 0; })[0];
        function pulisci(l) { return l.map(function (x) { return MALUS[x] ? x : altro; }).filter(function (x, i, a) { return x && a.indexOf(x) === i; }); }
        H.mani[id] = pulisci(m); H.mani0[id] = pulisci(m0);
        // 🖐️ (26 dic 2026) una partita cominciata con l'app di prima (8 poteri a testa): ne restano quanti ne avrebbe adesso, quelli già usati contano
        var nM = manoN(H.lung);
        if (H.mani0[id].length > nM && H.mani[id].length) { var usati = Math.max(0, H.mani0[id].length - H.mani[id].length); H.mani[id] = mescola(H.mani[id]).slice(0, Math.max(0, nM - usati)); H.mani0[id] = H.mani[id].slice(); }
      });
      H.colpi = H.colpi.filter(function (c) { return c && MALUS[c.m]; }); H.colpiOra = H.colpiOra.filter(function (c) { return c && MALUS[c.m]; });
      H.players.forEach(function (p) {
        if (p.id !== IO && !p.via && p.id !== (R.daRiserva && R.vecchioHost)) attesi.push(p.id);
        p.forse = false; p.via = p.id !== IO; p.giuste = p.giuste || 0; if (p.id === IO) p.omino = t.mioOmino(p.nome);
      });
      // si riprende dal passo di prima (riparti): la domanda a metà si rifà con una domanda nuova, MAI punti dati due volte
      if (H.fase === "gioco") { if (H.passo !== "ripresa") H.prima = H.passo; H.passo = "ripresa"; respiroMs = RESPIRO * 1000; }
    }
    if (prova) {   // i Bot fissi del gruppo (SG.bot), ognuno con quanto sa
      var cast = window.SG && SG.bot && SG.bot.prendi ? SG.bot.prendi(BOT_N, { escludi: [nomeHost] }) : [];
      for (var bi = 0; bi < BOT_N; bi++) {
        var bb = cast[bi] || { nome: "Bot " + (bi + 1), omino: null };
        H.players.push({ id: "bot" + (bi + 1), nome: String(bb.nome || "Bot").slice(0, 16), omino: avatarValido(bb.omino), punti: 0, giuste: 0, bot: true, sa: BOT_BRAVI[bi % BOT_BRAVI.length] });
      }
    }
    function pById(id) { for (var i = 0; i < H.players.length; i++) if (H.players[i].id === id) return H.players[i]; return null; }
    function presenti() { return H.players.filter(function (p) { return !p.via; }); }
    function inProssimi(id) { return H.prossimi.some(function (x) { return x.id === id; }); }
    function entrano(conMano) {
      H.prossimi.forEach(function (x) {
        if (pById(x.id) || presenti().length >= MAX) return;
        H.players.push({ id: x.id, nome: x.nome, omino: x.omino, punti: 0, giuste: 0 });
        if (conMano) daiMano(x.id);   // chi arriva tardi riceve i malus come gli altri
      });
      H.prossimi = [];
    }
    function ferma() { if (H.to) { clearTimeout(H.to); H.to = null; } }
    function nomeDi(id) { var p = pById(id); return p ? p.nome : "?"; }

    t.onRegole = function (im) { if (H.fase !== "lobby") return; H.lung = LUNGHEZZE[im.lung] ? im.lung : "normale"; H.giri = LUNGHEZZE[H.lung]; H.sfSm = regolaSfida(im, "sm"); H.sfAb = regolaSfida(im, "ab"); H.sfide = H.sfSm || H.sfAb; bd(); };

    var rete = prova ? { invia: function () {}, inviaVeloce: function () {}, chiudi: function () {}, codice: null } : SGNet.ospita(ID, {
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
        if (H.guarda.some(function (x) { return x.id === id; })) { H.guarda = H.guarda.filter(function (x) { return x.id !== id; }); bd(); return; }
        if (inProssimi(id)) { H.prossimi = H.prossimi.filter(function (x) { return x.id !== id; }); bd(); return; }
        var p = pById(id); if (!p) return;
        p.forse = false;
        if (H.fase === "lobby") { H.players = H.players.filter(function (x) { return x.id !== id; }); bd(); return; }
        p.via = true;
        if (H.fase === "gioco" && H.passo !== "ripresa" && presenti().length < MIN) return fine();
        bd();
        if (H.fase === "gioco" && H.passo === "domanda") controllaTutti();   // era l'ultimo che mancava
        if (H.fase === "gioco" && H.passo === "voto") controllaVoti();
        if (H.fase === "gioco" && H.passo === "poteri") controllaPoteri();   // (era l'ultimo che doveva decidere)
        if (H.fase === "gioco" && H.passo === "smista") smControlla();   // 🔀 (era l'ultimo che smistava)
        if (H.fase === "gioco" && H.passo === "abbina") abControlla();   // 🔗
      },
      onMsg: function (id, m) {
        if (!m || !m.t) return;
        if (m.t === "ora") { rete.inviaVeloce({ t: "ora", to: id, c: m.c, h: Date.now(), nf: H.nf || 0 }); return; }   // ✍️⏱️ il botta e risposta dell'orologio (📸 col numero dell'ultima foto)
        // 📸 (6 dic 2026) un ospite ha perso una foto (rete che singhiozza, app un attimo in secondo piano): gliela rimando, solo a lui, coi suoi poteri
        if (m.t === "foto") { if (H.fase !== "lobby") { rete.inviaVeloce({ t: "vm", vm: vm(), to: id }); if (H.fase === "gioco" && pById(id)) privato(id, manoMsg(id)); } return; }
        if (m.t === "join") {
          var p = pById(id), nome = String(m.nome || "Amico").slice(0, 16);
          if (Array.isArray(m.viste)) m.viste.slice(-VISTE_AMICI).forEach(function (h) { if (typeof h === "string" && h.length <= 8) H.visteAmici[h] = 1; });   // 👥
          if (m.sm && typeof m.sm === "object") {   // 🔀 le parole dello Smistamento che ha già visto e i suoi ultimi temi
            if (Array.isArray(m.sm.v)) m.sm.v.slice(-SM_AMICI).forEach(function (h) { if (typeof h === "string" && h.length <= 8) H.smAmici[h] = 1; });
            if (Array.isArray(m.sm.u)) H.smUlt[id] = m.sm.u.filter(function (x) { return typeof x === "string" && x.length < 30; }).slice(-3);
          }
          if (m.ab && typeof m.ab === "object") {   // 🔗 le coppie dell'Abbinamento che ha già visto e i suoi ultimi temi
            if (Array.isArray(m.ab.v)) m.ab.v.slice(-SM_AMICI).forEach(function (h) { if (typeof h === "string" && h.length <= 8) H.abAmici[h] = 1; });
            if (Array.isArray(m.ab.u)) H.abUlt[id] = m.ab.u.filter(function (x) { return typeof x === "string" && x.length < 30; }).slice(-3);
          }
          if (!p && !t.puoSedersi(id, nome)) {
            if (!H.guarda.some(function (x) { return x.id === id; })) H.guarda.push({ id: id, nome: nome });
            bd(); return;
          }
          if (!p && H.fase === "gioco") {
            if (!inProssimi(id) && presenti().length + H.prossimi.length < MAX) H.prossimi.push({ id: id, nome: nome, omino: avatarValido(m.omino) });
            bd(); return;
          }
          if (!p && H.fase === "lobby" && H.players.length < MAX)
            H.players.push({ id: id, nome: nome, omino: avatarValido(m.omino), punti: 0, giuste: 0 });
          if (p) { p.forse = false; if (p.via && H.fase !== "lobby") p.via = false; if (!p.omino) p.omino = avatarValido(m.omino); }
          if (p && H.fase === "gioco" && H.sm && (H.passo === "smIntro" || H.passo === "smista")) smAggiungi(id, true);   // 🔀 (tornato durante la sfida: gioca col tempo che resta)
          if (p && H.fase === "gioco" && H.ab && (H.passo === "abIntro" || H.passo === "abbina")) abAggiungi(id, true);   // 🔗
          bd();
          if (p && H.fase === "gioco") privato(id, manoMsg(id));   // chi rientra ritrova i suoi malus
          return;
        }
        if (H.fase !== "gioco" || H.passo === "ripresa") return;
        var pm = pById(id); if (!pm || pm.via) return;
        if (m.t === "mossa") mossa(pm, m);
      }
    }, { ripresa: riprendo });
    if (!rete) return senzaRete(t);
    if (riprendo && rete.codice) H.codice = rete.codice;

    // ⚡ i poteri si tirano SOLO nella loro schermata, prima di ogni domanda tranne la prima della partita
    function puoTirare() { return H.fase === "gioco" && H.passo === "poteri"; }
    // p ha ancora un potere da mandare e qualcuno a cui mandarlo (non già colpito in questa categoria, non pieno, che non ha già quel potere)
    function puoColpire(p) {
      var mano = H.mani[p.id] || []; if (!mano.length) return false;
      var gia = H.colpitiCat[p.id] || [];
      if (UNO_PER_CAT && gia.length) return false;   // ⚡ ha già tirato in questa categoria
      return presenti().some(function (q) {
        if (q.id === p.id || gia.indexOf(q.id) >= 0) return false;
        var su = H.colpi.filter(function (c) { return c.a === q.id; }).map(function (c) { return c.m; });
        return su.length < COLPI_MAX && mano.some(function (m) { return su.indexOf(m) < 0; });
      });
    }
    // chi deve ancora decidere (tirare o «Non tiro»): gli altri non si aspettano
    function chiSceglie() { return presenti().filter(function (p) { return !H.tirato[p.id] && !H.passa[p.id] && puoColpire(p); }); }
    // i gettoni piccoli di chi gioca, per «A chi lo mandi?» (un avatar vecchio e pesante no: lì l'iniziale)
    function ominiPiccoli() {
      var o = {};
      H.players.forEach(function (p) { if (p.omino && JSON.stringify(p.omino).length < 400) o[p.id] = p.omino; });
      return o;
    }
    function haFretta(id) { return H.colpiOra.some(function (c) { return c.a === id && c.m === "fretta"; }); }
    // la "foto" per tutti: MAI la risposta giusta prima del risultato, MAI le mani degli altri; chi ha tirato a chi si vede nella
    //   schermata dei poteri (5 dic 2026 sera: prima era segreto fino alla domanda)
    function vm() {
      var ora = Date.now(), inDom = H.passo === "domanda" || H.passo === "risultato", inVoto = H.passo === "voto" || H.passo === "scelta", inPot = H.passo === "poteri", pieni = [], tipiIn = {};
      if (puoTirare()) H.colpi.forEach(function (c) { (tipiIn[c.a] = tipiIn[c.a] || []).push(c.m); });
      Object.keys(tipiIn).forEach(function (id) { if (tipiIn[id].length >= COLPI_MAX) pieni.push(id); });
      return { fase: H.fase, codice: H.codice, pronta: H.pronta, lung: H.lung, giri: H.giri, giro: H.giro, nd: H.nd, nq: H.nq, partita: H.partita,
        passo: H.passo, classifica: H.classifica, tiene: IO, rip: H.rip, nf: H.nf || 0,
        resta: Math.max(0, H.scadenza - ora),   // i ms che mancano (mai l'ora: gli orologi dei telefoni sono diversi)
        opz: inVoto ? H.opz : [], voti: inVoto ? H.voti : {},
        luce: H.passo === "scelta" && H.luce ? { seq: H.luce.seq, dur: H.luce.dur, resta: Math.max(0, H.luceFine - ora) } : null,
        usate: H.usate, cat: inVoto ? null : H.cat,
        dom: inDom && H.dom ? { k: H.dom.k, q: H.dom.q, r: H.dom.r, d: livDi(H.dom.d) } : null,   // (⭐ d: il livello)
        dopo: H.passo === "domanda" ? ora - H.esce : 0,   // da quanti ms sono uscite le risposte (negativo: la domanda si sta scrivendo; per l'app di prima)
        // ✍️ quando ha cominciato a scriversi la domanda e quando escono le risposte, sull'orologio di chi tiene la partita, e l'ora di questa foto
        //    (ogni telefono le mostra all'ora di chi tiene la partita: oraH)
        h0: H.passo === "domanda" || H.passo === "risultato" ? H.avvio : 0, esce: H.passo === "domanda" || H.passo === "risultato" ? H.esce : 0, ora: ora,
        T: { fermo: TM.fermo, scende: TM.scende, fermoF: TM.fermoF, scendeF: TM.scendeF, fumo: TM.fumo, meta: !!TM.meta },
        risposto: H.passo === "domanda" ? Object.keys(H.risp) : [],
        ris: H.passo === "risultato" ? H.ris : null,
        colpi: inDom ? H.colpiOra : inPot ? H.colpi : [],
        pieni: pieni, tipiIn: tipiIn, puo: puoTirare(), mano: manoN(H.lung), uno: UNO_PER_CAT,   // (⚡ uno: un potere per categoria)
        ndP: inPot ? H.ndP : 0, tirato: inPot ? Object.keys(H.tirato) : [], passa: inPot ? Object.keys(H.passa) : [],
        scelgono: inPot ? chiSceglie().map(function (p) { return p.id; }) : [], om: inPot || H.passo === "risultato" ? ominiPiccoli() : null,   // (👀 al risultato i gettoni sulle risposte)
        players: H.players.map(function (p) { return { id: p.id, nome: p.nome, punti: p.punti, giuste: p.giuste || 0, via: !!p.via, forse: !!p.forse, omino: H.fase === "lobby" ? (p.omino || null) : undefined }; }),
        guarda: H.guarda,
        stat: H.fase === "fine" ? H.statFine : null, pid: H.fase === "fine" ? H.pid : null,
        sm: smVm(),   // 🔀
        ab: abVm(),   // 🔗
        prossimi: H.prossimi.map(function (x) { return { id: x.id, nome: x.nome }; }) };
    }
    // un messaggio per un telefono solo (i malus in mano, un avviso): inviaVeloce con "to", così non resta in stanza
    function privato(id, m) {
      if (id === IO) { riceviPriv(m); return; }
      m.to = id; rete.inviaVeloce(m);
    }
    function manoMsg(id) {
      var chi = H.tirato[id];
      return { t: "mano", mano: (H.mani[id] || []).slice(), tutte: (H.mani0[id] || []).slice(), per: chi && puoTirare() ? H.nq + 1 : 0, chi: chi ? nomeDi(chi) : null,
        colpiti: (H.colpitiCat[id] || []).slice(), giro: H.giro, partita: H.partita };
    }
    function daiMano(id) {
      var n = manoN(H.lung), m, b = pById(id);
      function chiave(l) { return l.slice().sort().join(","); }
      var altre = Object.keys(H.mani0).filter(function (x) { return x !== id; }).map(function (x) { return chiave(H.mani0[x] || []); });
      for (var giri = 0; giri < 30; giri++) {   // 🖐️ (26 dic 2026) mai gli stessi poteri di un altro
        m = mescola(TIPI).slice(0, n);
        if (b && b.bot) {   // 🧪 ogni Bot ha uno dei malus che si vedono di più (melma, bombe, ghiaccio), così tra tutti ci sono tutti e tre
          var forte = BOT_VISTOSI[(+String(id).slice(3) - 1) % BOT_VISTOSI.length] || BOT_VISTOSI[0];
          m = [forte].concat(mescola(TIPI.filter(function (x) { return x !== forte; })).slice(0, n - 1));
        }
        if (n >= TIPI.length || altre.indexOf(chiave(m)) < 0) break;
      }
      H.mani[id] = m; H.mani0[id] = m.slice(); privato(id, manoMsg(id));
    }
    function ricorda() {
      if (prova) return;   // (la prova da solo non riprende)
      if (H.fase === "lobby") return t.ricorda(null);
      if (H.passo === "smista" && H.sm) H.sm.resta = Math.max(0, H.sm.fine - Date.now());
      if (H.passo === "abbina" && H.ab) H.ab.resta = Math.max(0, H.ab.fine - Date.now());   // 🔗   // 🔀 (se chi tiene la partita ricarica, la sfida riprende con questo tempo)
      var s = {};
      Object.keys(H).forEach(function (k) { if (k !== "to" && k !== "prossimi" && k !== "visteAmici" && k !== "smAmici" && k !== "abAmici") s[k] = H[k]; });
      s.players = H.players.map(function (p) { return { id: p.id, nome: p.nome, punti: p.punti, giuste: p.giuste || 0, via: !!p.via }; });
      t.ricorda(s, { visteAmici: H.visteAmici, smAmici: H.smAmici, abAmici: H.abAmici });   // (👥 le viste degli amici: solo qui, la copia per il vice resta leggera)
    }
    // 📸 (6 dic 2026) ogni foto ha il suo numero (nf): l'ospite che ne ha persa una se ne accorge dalla risposta all'ora e la richiede (foto)
    function bd() { H.nf = (H.nf || 0) + 1; var v = vm(); rete.invia({ t: "vm", vm: v }); ricorda(); disegna(t, v, cbHost); if (prova) pianificaBot(); }

    // ----- 🧪 i Bot della prova da solo: votano, rispondono e tirano i malus (decide il loro telefono finto, qui) -----
    var TB = [], kBot = "", uscito = false;
    function fermaBot() { TB.forEach(function (x) { clearTimeout(x); }); TB = []; }
    function dopo(ms, fn) { TB.push(setTimeout(function () { if (H.fase === "gioco" && !spento()) fn(); }, Math.max(150, ms))); }
    function spento() { return uscito; }
    function pianificaBot() {
      var k = H.fase + "|" + H.partita + "|" + H.giro + "|" + H.nd + "|" + H.nq + "|" + H.passo;
      if (k === kBot) return;
      kBot = k; fermaBot();
      if (H.fase !== "gioco") return;
      var bots = presenti().filter(function (p) { return p.bot; }), resta = Math.max(0, H.scadenza - Date.now());
      if (H.passo === "voto") bots.forEach(function (b) {
        dopo(700 + Math.random() * Math.max(300, Math.min(5000, resta - 1500)), function () {
          if (H.passo === "voto" && H.opz.length) vota(b, H.opz[Math.floor(Math.random() * H.opz.length)]);
        });
      });
      else if (H.passo === "domanda" && H.dom) bots.forEach(function (b) { botRisponde(b, H.dom); });
      else if (H.passo === "smista") bots.forEach(function (b) { botSmista(b); });   // 🔀
      else if (H.passo === "abbina") bots.forEach(function (b) { botAbbina(b); });   // 🔗
      else if (H.passo === "poteri") bots.forEach(function (b) {   // ⚡ tira o «Non tiro», tra 0,9 e 4,4 s
        if (H.tirato[b.id] || H.passa[b.id] || !puoColpire(b)) return;
        dopo(900 + Math.random() * Math.min(3500, Math.max(300, resta - 1500)), function () {
          if (H.passo !== "poteri" || H.tirato[b.id] || H.passa[b.id]) return;
          if (!(Math.random() < BOT_TIRA && botTira(b))) passa(b);
        });
      });
    }
    // sa giusto più o meno spesso (BOT_BRAVI); a volte non risponde; i malus lo rallentano un po'
    function botRisponde(b, D) {
      if (!TM.meta && Math.random() < 0.1) return;   // (½ con la regola della metà non rispondere costa: i Bot rispondono sempre)
      var td = TD(), lim = limDi(td, haFretta(b.id)), colpito = H.colpiOra.some(function (c) { return c.a === b.id; });
      var ms = 1400 + Math.random() * (td.fermo + 4000) + (colpito ? 1500 + Math.random() * 2500 : 0);
      ms = Math.max(300, Math.min(ms, lim - 500));   // (dall'uscita delle risposte: prima i Bot leggono la domanda come tutti)
      var giusta = Math.random() < (b.sa || 0.6) + (2 - td.d) * 0.12, altre = [0, 1, 2, 3].filter(function (x) { return x !== D.g; });
      var i = giusta ? D.g : altre[Math.floor(Math.random() * altre.length)];
      dopo(Math.max(0, H.esce - Date.now()) + ms, function () { if (H.passo === "domanda" && H.dom === D) risponde(b, { k: D.k, i: i, ms: ms }); });
    }
    // 🔀 il Bot smista: tra 1,2 e 2 s a parola (un po' a caso), giusto più spesso di quanto sa le domande (smistare è più facile; almeno 3 su 4)
    function botSmista(b) {
      var S = H.sm, tema = S && temaDi(S.tema); if (!tema || !S.ord[b.id]) return;
      var vel = 1150 + Math.random() * 850, sa = Math.max(0.75, Math.min(0.95, (b.sa || 0.6) + 0.15)), t0 = Math.max(0, S.fine - Date.now() - S.sec * 1000);
      S.ord[b.id].forEach(function (pi, n) {
        t0 += vel + (Math.random() - 0.5) * 700;
        if (t0 > S.fine - Date.now() - 150) return;
        var g = smGiusto(tema, S.par[pi]), l = Math.random() < sa ? g : 1 - g;
        dopo(t0, function () { if (H.passo === "smista") smMossa(b, { n: n, l: l }); });
      });
    }
    // 🔗 il Bot abbina: una coppia ogni 1,7-2,7 s circa, giusta almeno 3 volte su 4 (se sbaglia, la riprova)
    function botAbbina(b) {
      var S = H.ab; if (!S || !S.ord[b.id]) return;
      var vel = 1700 + Math.random() * 1000, sa = Math.max(0.75, Math.min(0.95, (b.sa || 0.6) + 0.15)), t0 = 0, k = S.k[b.id] || 0, lim = S.fine - Date.now() - 150;
      var r = S.r[b.id], n = r.length;
      for (var g = 0; g * AB_G < n; g++) {
        var rem = abGruppo(n, g).filter(function (i) { return r.charAt(i) === "."; });
        while (rem.length) {
          t0 += vel + (Math.random() - 0.5) * 800; if (t0 > lim) return;
          var x = rem[Math.floor(Math.random() * rem.length)], y = x;
          if (rem.length > 1 && Math.random() >= sa) { var altri = rem.filter(function (z) { return z !== x; }); y = altri[Math.floor(Math.random() * altri.length)]; }
          else rem = rem.filter(function (z) { return z !== x; });
          (function (m) { dopo(t0, function () { if (H.passo === "abbina") abMossa(b, m); }); })({ k: ++k, x: x, y: y });
        }
      }
    }
    // il malus per q: con lui prima quelli che si vedono (melma, bombe, ghiaccio); mai uno che q ha già in arrivo
    function tipoPer(b, q) {
      var su = H.colpi.filter(function (c) { return c.a === q.id; }).map(function (c) { return c.m; });
      var ok = (H.mani[b.id] || []).filter(function (m) { return su.indexOf(m) < 0; });
      if (!ok.length) return null;
      var v = ok.filter(function (m) { return BOT_VISTOSI.indexOf(m) >= 0; });
      return q.id === IO && v.length ? v[0] : ok[Math.floor(Math.random() * ok.length)];
    }
    function botTira(b) {
      if (!puoTirare() || H.tirato[b.id] || !(H.mani[b.id] || []).length || !puoColpire(b)) return;
      var gia = H.colpitiCat[b.id] || [];
      var cand = presenti().filter(function (q) { return q.id !== b.id && gia.indexOf(q.id) < 0 && H.colpi.filter(function (c) { return c.a === q.id; }).length < COLPI_MAX && tipoPer(b, q); });
      if (!cand.length) return;
      var io = cand.filter(function (q) { return q.id === IO; })[0];
      var q = io && Math.random() < BOT_A_TE ? io : cand[Math.floor(Math.random() * cand.length)];
      tira(b, tipoPer(b, q), q.id);
      return !!H.tirato[b.id];
    }

    // ----- la ripresa -----
    var nRespiri = 0;
    function respiro(ms) { ferma(); H.rip++; H.passo = "ripresa"; H.scadenza = Date.now() + ms; bd(); H.to = setTimeout(dopoRespiro, ms); }
    function dopoRespiro() {
      H.to = null;
      var tutti = attesi.every(function (id) { var p = pById(id); return !p || !p.via; });
      if (tutti && presenti().length >= MIN) return riparti();
      if (++nRespiri < 4) return respiro(RESPIRO * 1000);
      if (presenti().length >= MIN) return riparti();
      fine();
    }
    function riparti() {
      var pr = H.prima; H.prima = null;
      t.aCheSiamo("Categoria " + H.giro + " di " + H.giri);
      if (pr === "argomento") return annuncio();
      if (pr === "poteri") return vaiPoteri(H.ndP || 1);   // (la schermata dei poteri si rifà: chi aveva già tirato ha tirato)
      if (pr === "domanda") {   // la domanda a metà: i malus tornano in arrivo e si rifà con una domanda nuova
        H.colpi = H.colpiOra.concat(H.colpi); H.colpiOra = [];
        H.tirato = {}; H.colpi.forEach(function (c) { H.tirato[c.da] = c.a; });
        H.nq = Math.max(0, H.nq - 1);
        return domanda(H.nd || 1);
      }
      if (pr === "risultato") return dopoRis();
      if (pr === "smIntro" && H.sm) return smIntroVai();   // 🔀 lo stacco si rifà
      if (pr === "smista" && H.sm) return smVia(Math.max(8000, H.sm.resta || 0));   // 🔀 la sfida riprende: ognuno dalla sua parola, col tempo che restava (almeno 8 s)
      if (pr === "smRis") return smPoi();
      if (pr === "abIntro" && H.ab) return abIntroVai();   // 🔗 come lo Smistamento
      if (pr === "abbina" && H.ab) return abVia(Math.max(8000, H.ab.resta || 0));
      if (pr === "abRis") return dopoSfida();
      votazione();   // il voto (o la luce) si rifà da capo
    }

    // ----- la partita -----
    function comincia() {
      if (H.fase !== "lobby" || presenti().length < MIN) return;
      ferma();
      H.fase = "gioco"; H.giro = 0; H.nd = 0; H.nq = 0; H.partita++; H.classifica = null;
      if (window.__QUIZ_GIRI) H.giri = +window.__QUIZ_GIRI;   // (prove: partite più corte)
      entrano(false);
      H.players.forEach(function (p) { p.punti = 0; p.giuste = 0; });
      H.usate = []; H.offerte = []; H.cat = null; H.luce = null; H.opz = []; H.voti = {};
      H.qui = []; H.mani = {}; H.colpi = []; H.colpiOra = []; H.tirato = {}; H.colpitiCat = {}; H.dom = null; H.ris = null; H.risp = {};
      H.passa = {}; H.mani0 = {}; H.ndP = 0; H.sm = null; H.smFatto = false; H.ab = null; H.sfFatte = {}; H.sfPiano = pianoSfide();   // 🔀🔗
      H.stat = {}; H.gCat = {}; H.statFine = null; H.pid = (H.codice || "q") + "-" + H.partita + "-" + Date.now().toString(36);   // 🏆 i numeri dei trofei
      presenti().forEach(function (p) { daiMano(p.id); });   // 4 malus a testa (3 nella Corta, 5 nella Lunga), a caso e diversi, per tutta la partita
      nuovoGiro();
    }
    function nuovoGiro() {
      ferma();
      H.giro++; H.nd = 0;
      entrano(true);
      H.colpitiCat = {};   // ognuno può colpire di nuovo tutti
      H.gCat = {};         // (le giuste della categoria, per «3 su 3»)
      votazione();
    }
    // le 3 categorie: mai una già giocata in questa partita, e meglio una mai proposta prima (cambiano ogni volta)
    function votazione() {
      ferma();
      var tutte = ARG().map(function (a) { return a.id; }).filter(function (id) { return H.usate.indexOf(id) < 0; });
      if (tutte.length < OPZ) tutte = ARG().map(function (a) { return a.id; });
      // (🎨 mai due categorie coi colori simili tra le tre: prima le mai proposte, poi le altre; se proprio non basta, come capita)
      var prendi3 = function (lista, gia, regola) { lista.forEach(function (id) { if (gia.length < OPZ && gia.indexOf(id) < 0 && (!regola || !gia.some(function (g) { return vicini(g, id); }))) gia.push(id); }); return gia; };
      var nuove = mescola(tutte.filter(function (id) { return H.offerte.indexOf(id) < 0; })), altre = mescola(tutte.filter(function (id) { return H.offerte.indexOf(id) >= 0; }));
      var opz = prendi3(nuove, [], true); prendi3(altre, opz, true); prendi3(nuove.concat(altre), opz, false);
      if (window.__quizOpz && window.__quizOpz.length) opz = window.__quizOpz.shift().slice(0, OPZ);   // (prove e foto)
      H.opz = opz; opz.forEach(function (id) { if (H.offerte.indexOf(id) < 0) H.offerte.push(id); });
      H.voti = {}; H.cat = null; H.luce = null; H.ris = null; H.dom = null;
      H.passo = "voto"; H.scadenza = Date.now() + TM.voto;
      t.aCheSiamo("Categoria " + H.giro + " di " + H.giri);
      bd();
      H.to = setTimeout(function () { H.to = null; scegli(); }, TM.voto);
    }
    function vota(p, c) {
      if (H.passo !== "voto" || H.opz.indexOf(c) < 0 || H.voti[p.id] === c) return;
      H.voti[p.id] = c; bd();
      controllaVoti();
    }
    function controllaVoti() {
      if (H.passo !== "voto") return;
      var pr = presenti(); if (!pr.length) return;
      if (pr.every(function (p) { return H.voti[p.id]; })) { ferma(); H.to = setTimeout(function () { H.to = null; scegli(); }, TM.tutti); }
    }
    // vince la più votata; a pari voti (o nessun voto) la luce salta tra le pari e si ferma su una a caso
    function scegli() {
      if (H.passo !== "voto") return;
      ferma();
      var pr = presenti(), conta = H.opz.map(function (c) { return pr.filter(function (p) { return H.voti[p.id] === c; }).length; });
      var max = Math.max.apply(null, conta), cand = [];
      conta.forEach(function (n, i) { if (n === max) cand.push(i); });
      var vince = cand[Math.floor(Math.random() * cand.length)], seq = [vince], dur = 0;
      if (cand.length > 1) {
        var n = 9 + Math.floor(Math.random() * 4), s = cand.indexOf(vince) - (n - 1);
        seq = []; for (var k = 0; k < n; k++) seq.push(cand[((s + k) % cand.length + cand.length) % cand.length]);
        dur = TM.luce;
      }
      H.cat = H.opz[vince]; H.luce = { seq: seq, dur: dur }; H.luceFine = Date.now() + dur;
      H.passo = "scelta"; H.scadenza = Date.now() + dur + TM.vince;
      bd();
      H.to = setTimeout(function () { H.to = null; annuncio(); }, dur + TM.vince);
    }
    function annuncio() {
      ferma();
      if (H.usate.indexOf(H.cat) < 0) H.usate.push(H.cat);
      H.luce = null; H.passo = "argomento";
      var ms = H.giro === 1 ? TM.arg1 : TM.arg;
      H.scadenza = Date.now() + ms;
      t.aCheSiamo(("Categoria " + H.giro + " di " + H.giri + " · " + argDi(H.cat).corto).slice(0, 40));
      bd();
      H.to = setTimeout(function () { H.to = null; if (H.giro > 1) vaiPoteri(1); else domanda(1); }, ms);   // (alla prima della partita niente poteri)
    }
    // una domanda della categoria: mai uscita in questa partita, del livello della domanda (⭐ la 1ª, ⭐⭐ la 2ª, ⭐⭐⭐ la 3ª); dentro il livello
    //   prima le mai uscite su questo telefono, se no quella uscita da più tempo (la memoria vale per ogni livello); se nella categoria quel
    //   livello non c'è più, il livello più vicino (la partita non si ferma mai)
    var ORDINE_D = { 1: [1, 2, 3], 2: [2, 1, 3], 3: [3, 2, 1] };
    function pesca(cat, nd) {
      var lista = (window.SG_QUIZ_DOM || {})[cat] || [], mem = memLeggi(), pos = {}, amici = H.visteAmici || {};
      mem.forEach(function (k, i) { pos[k] = i; });
      var pool = lista.map(function (q) { return { q: q, k: cat + "|" + hashQ(q[1]) }; }).filter(function (x) { return H.qui.indexOf(x.k) < 0; });
      if (!pool.length) pool = lista.map(function (q) { return { q: q, k: cat + "|" + hashQ(q[1]) }; });
      var scelta = null, ord = ORDINE_D[nd] || ORDINE_D[2];
      for (var j = 0; j < ord.length && !scelta; j++) {
        var c = pool.filter(function (x) { return livDi(x.q[0]) === ord[j]; });
        if (!c.length) continue;
        // 👥 il «quando»: mai vista da nessuno = null; vista solo da un amico = −1 (come la più vecchia); vista qui = il suo posto nella memoria
        var quando = function (x) { return pos[x.k] != null ? pos[x.k] : amici[memHash(x.k)] ? -1 : null; };
        var mai = c.filter(function (x) { return quando(x) == null; });
        if (mai.length) scelta = mai[Math.floor(Math.random() * mai.length)];
        else {   // (tutte già viste: la vista da più tempo, dello stesso livello; a pari, a caso)
          var meno = Math.min.apply(null, c.map(quando)), pari = c.filter(function (x) { return quando(x) === meno; });
          scelta = pari[Math.floor(Math.random() * pari.length)];
        }
      }
      if (!scelta) { pool.sort(function (a, b) { return (pos[a.k] || 0) - (pos[b.k] || 0); }); scelta = pool[0]; }   // la uscita da più tempo
      if (window.__quizForza && window.__quizForza.length) {   // (prove e foto: le domande scelte per testo)
        var f = String(window.__quizForza.shift()).toLowerCase();
        Object.keys(window.SG_QUIZ_DOM).forEach(function (c2) { window.SG_QUIZ_DOM[c2].forEach(function (q) { if (String(q[1]).toLowerCase().indexOf(f) >= 0) scelta = { q: q, k: c2 + "|" + hashQ(q[1]) }; }); });
      }
      H.qui.push(scelta.k);
      var r = mescola([0, 1, 2, 3]);
      if (window.__quizG && window.__quizG.length) { var gg = +window.__quizG.shift(), gi = r.indexOf(0); r[gi] = r[gg]; r[gg] = 0; }   // (prove: la giusta in quel posto)
      return { k: scelta.k, q: scelta.q[1], r: r.map(function (j2) { return scelta.q[2 + j2]; }), g: r.indexOf(0), d: livDi(scelta.q[0]) };
    }
    // ✍️ la domanda si scrive (SCRIVI_MS a carattere), poi arrivano risposte e malus insieme e parte il 500
    function TD() { return tDom(TM, H.dom && H.dom.d); }   // ⭐ i tempi e il valore della domanda di adesso (una copia di prima senza livello: media)
    function domanda(nd) {
      ferma();
      H.nd = nd; H.nq++;
      H.dom = pesca(H.cat, nd);
      // i malus tirati prima arrivano adesso; quelli su chi è uscito tornano a chi li aveva tirati
      var ok = [], rimandati = {};
      H.colpi.forEach(function (c) {
        var q = pById(c.a);
        if (q && !q.via) ok.push(c);
        else {
          (H.mani[c.da] = H.mani[c.da] || []).push(c.m); rimandati[c.da] = 1;
          var cc = H.colpitiCat[c.da] || [], ic = cc.lastIndexOf(c.a); if (ic >= 0) { cc.splice(ic, 1); H.colpitiCat[c.da] = cc; }   // ⚡ ridà anche il tiro della categoria
        }
      });
      H.colpiOra = ok; H.colpi = []; H.tirato = {}; H.passa = {};
      ok.forEach(function (c) { piu(c.da, "tiri", 1); });   // 🏆 un malus conta quando arriva davvero
      H.risp = {}; H.ris = null; H.avvio = Date.now(); H.passo = "domanda";
      H.cerano = {}; presenti().forEach(function (p) { H.cerano[p.id] = 1; });   // ½ chi c'era quando è uscita la domanda (paga se non risponde)
      H.esce = H.avvio + String(H.dom.q || "").length * TM.scrivi;   // ✍️ quando escono le risposte (uguale per tutti: lo dice la foto)
      H.scadenza = H.esce + limDi(TD(), false);
      bd();
      Object.keys(rimandati).forEach(function (id) { if (pById(id) && !pById(id).via) privato(id, manoMsg(id)); });
      H.to = setTimeout(function () { H.to = null; risultato(); }, Math.max(0, H.esce - Date.now()) + limDi(TD(), false) + TM.grazia);
    }
    function risponde(p, m) {
      if (H.passo !== "domanda" || !H.dom || m.k !== H.dom.k || H.risp[p.id]) return;
      if (Date.now() < H.esce - 250) return;   // ✍️ un tocco arrivato prima che escano le risposte non vale (250 ms per gli orologi stimati)
      var i = +m.i; if (!(i >= 0 && i < 4)) return;
      var lim = limDi(TD(), haFretta(p.id));
      H.risp[p.id] = { i: i, ms: Math.max(0, Math.min(lim, +m.ms || 0)), at: Date.now() };   // il tempo lo misura il suo telefono (la rete non pesa); 👀 at: quando è arrivata (la fila dei gettoni)
      bd();
      controllaTutti();
    }
    function controllaTutti() {
      if (H.passo !== "domanda") return;
      var pr = presenti(); if (!pr.length) return;
      if (pr.every(function (p) { return H.risp[p.id]; })) { ferma(); H.to = setTimeout(function () { H.to = null; risultato(); }, TM.tutti); }
    }
    // giusta = + il valore in quel momento, sbagliata = − il valore in quel momento, nessuna risposta = 0 (½ con META: − la metà)
    function risultato() {
      if (H.passo !== "domanda") return;
      ferma();
      var sc = {}, pr = {}, td = TD(), cerano = H.cerano || {};
      H.players.forEach(function (p) {
        var r = H.risp[p.id];
        if (!r) {   // ½ paga chi c'era quando è uscita la domanda o c'è adesso; chi era fuori e non è tornato no
          var m = minimo(td);
          if (m && (cerano[p.id] || !p.via)) { pr[p.id] = -m; p.punti -= m; }
          return;
        }
        sc[p.id] = r.i;
        var v = valore(r.ms, td, haFretta(p.id));
        if (r.i === H.dom.g) {
          pr[p.id] = v; p.punti += v; p.giuste = (p.giuste || 0) + 1;
          piu(p.id, "giuste", 1); if (v === td.max) piu(p.id, "a500", 1);   // 🏆 (giusta quando vale ancora tutti i suoi punti: 400, 500 o 600)
          if (H.colpiOra.some(function (c) { return c.a === p.id; })) piu(p.id, "sottoMalus", 1);
          H.gCat = H.gCat || {}; H.gCat[p.id] = (H.gCat[p.id] || 0) + 1;
        }
        else { pr[p.id] = v ? -v : 0; p.punti -= v; }
      });
      // ⚡ il premio al più veloce tra chi ha risposto giusto (a pari tempo tutti e due)
      var bonus = {};
      if (PREMIO_VELOCE > 0) {
        var giusti = H.players.filter(function (p) { var r = H.risp[p.id]; return r && r.i === H.dom.g; });
        var tMin = Math.min.apply(null, giusti.map(function (p) { return H.risp[p.id].ms; }));
        giusti.forEach(function (p) { if (H.risp[p.id].ms === tMin) { bonus[p.id] = PREMIO_VELOCE; pr[p.id] += PREMIO_VELOCE; p.punti += PREMIO_VELOCE; } });
      }
      if (H.nd === DOM_GIRO) Object.keys(H.gCat || {}).forEach(function (id) { if (H.gCat[id] >= DOM_GIRO) piu(id, "catPerfette", 1); });
      // 👀 la rivelazione a passi (6 dic 2026, il proprietario: «escono i puntini di quello che le persone hanno risposto, a partire da chi
      //   ha sbagliato fino a chi ha fatto giusto… non tutto insieme»): le sbagliate scelte da qualcuno una alla volta, in ordine a caso
      //   (mai dalla più votata: lo decide chi tiene la partita e va nella foto, uguale per tutti), poi la giusta, poi i punti. I tempi
      //   dipendono SOLO da quante sbagliate sono state scelte (il ritmo non svela niente); l'ora di partenza è quella di chi tiene la partita.
      var sbagl = [];
      Object.keys(sc).forEach(function (id) { if (sc[id] !== H.dom.g && sbagl.indexOf(sc[id]) < 0) sbagl.push(sc[id]); });
      sbagl.sort();
      H.ris = { g: H.dom.g, scelte: sc, presi: pr, veloce: bonus, ord: mescola(sbagl), parte: Date.now() + TM.rivVia, passo: TM.rivPasso, pausa: TM.rivPausa, punti: TM.rivPunti };
      if (window.__QUIZ_SVELA !== undefined ? window.__QUIZ_SVELA : SVELA_INSIEME) {
        H.ris.acc = TM.rivAcc; H.ris.punti = 0;   // 👀 i punti escono nello stesso momento in cui si accende tutto
        if (window.__QUIZ_FILA !== undefined ? window.__QUIZ_FILA : SVELA_FILA) {   // 👀 la fila: chi ha risposto prima esce prima (a pari ora, l'ordine d'arrivo)
          var ids = Object.keys(sc), ordK = Object.keys(H.risp);
          ids.sort(function (a, b) { return ((H.risp[a].at || 0) - (H.risp[b].at || 0)) || (ordK.indexOf(a) - ordK.indexOf(b)); });
          var fp = TM.filaPasso, fm = TM.filaMax;
          var passoF = ids.length ? Math.min(fp, Math.round(fm / ids.length)) : 0;
          H.ris.fila = ids; H.ris.fPasso = passoF;
          H.ris.acc = Math.max(TM.rivAcc, (ids.length - 1) * passoF + TM.filaAttesa);
        }
      }
      memSegna(H.dom.k);
      H.passo = "risultato";
      H.scadenza = rivFine(H.ris) + (H.nd < DOM_GIRO ? TM.ris : TM.ris3);
      bd();
      H.to = setTimeout(function () { H.to = null; dopoRis(); }, Math.max(0, H.scadenza - Date.now()));
    }
    function dopoRis() {
      if (H.nd < DOM_GIRO) return vaiPoteri(H.nd + 1);
      if (H.giro >= H.giri) return fine();
      var sf = sfidaQui(); if (sf) return sf === "ab" ? abIntro() : smIntro();   // 🔀🔗 a metà partita
      nuovoGiro();
    }

    // ----- 🔀 lo Smistamento -----
    // 🔀🔗 le sfide della partita (una riga per sfida nel ⚙️, accese di partenza): Corta dopo la 2ª categoria, Normale dopo la 3ª, Lunga
    // dopo la 4ª; con più sfide accese ne esce UNA a caso (meglio non quella della partita prima); nella Lunga con tutte e due accese due sfide,
    // una per tipo, dopo la 2ª e dopo la 5ª. (Prove: window.__QUIZ_SMISTA / __QUIZ_ABBINA = dopo quale categoria, false o nulla = mai)
    function accesa(k) { var v = H["sf" + k]; return v == null ? H.sfide !== false : v !== false; }
    function pianoSfide() {
      var xs = window.__QUIZ_SMISTA, xa = window.__QUIZ_ABBINA, out = [];
      var ok = { sm: accesa("Sm") && TEMI().length > 0, ab: accesa("Ab") && TEMI_AB().length > 0 };
      if (xs !== undefined || xa !== undefined) {
        if (typeof xs === "number" && ok.sm) out.push({ dopo: xs, tipo: "sm" });
        if (typeof xa === "number" && ok.ab) out.push({ dopo: xa, tipo: "ab" });
        return out;
      }
      var tipi = ["sm", "ab"].filter(function (x) { return ok[x]; });
      if (!tipi.length || H.giri < 3) return out;
      var ult = H.sfUlt; if (!ult) { try { ult = localStorage.getItem(SF_ULT); } catch (e) {} }
      if (tipi.length === 2) tipi = ult === "sm" ? ["ab", "sm"] : ult === "ab" ? ["sm", "ab"] : mescola(tipi);
      if (H.giri >= 7 && tipi.length === 2) return [{ dopo: 2, tipo: tipi[0] }, { dopo: 5, tipo: tipi[1] }];
      return [{ dopo: Math.ceil(H.giri / 2), tipo: tipi[0] }];
    }
    // la sfida dopo questa categoria (o nulla)
    function sfidaQui() {
      if (!H.sfPiano) H.sfPiano = H.smFatto ? [] : pianoSfide();   // (una partita ripresa da una copia di prima)
      if (!H.sfFatte) H.sfFatte = {};
      for (var i = 0; i < H.sfPiano.length; i++) { var x = H.sfPiano[i]; if (x.dopo === H.giro && !H.sfFatte[x.dopo + x.tipo]) return x.tipo; }
      return null;
    }
    function sfidaVia(tipo) { if (!H.sfFatte) H.sfFatte = {}; H.sfFatte[H.giro + tipo] = 1; H.sfUlt = tipo; try { localStorage.setItem(SF_ULT, tipo); } catch (e) {} }
    // finita una sfida: un'altra sfida qui (le prove), la classifica o la categoria dopo
    function dopoSfida() { ferma(); var sf = sfidaQui(); if (sf) return sf === "ab" ? abIntro() : smIntro(); if (H.giro >= H.giri) return fine(); nuovoGiro(); }
    // il tema: mai l'ultimo di chi c'è (nessuno ha lo stesso tema due volte di fila); meglio uno che nessuno ha avuto di recente
    function smTema() {
      var temi = TEMI(), f = window.__quizSmTema && temaDi(window.__quizSmTema);
      if (f) return f;
      var ult = {}, rec = {};
      [smLeggi(SM_ULT).slice(-3)].concat(presenti().map(function (p) { return p.id === IO ? [] : (H.smUlt[p.id] || []); })).forEach(function (l) {
        if (l.length) ult[l[l.length - 1]] = 1;
        l.forEach(function (x) { rec[x] = 1; });
      });
      var a = temi.filter(function (x) { return !rec[x.id]; });
      if (!a.length) a = temi.filter(function (x) { return !ult[x.id]; });
      if (!a.length) a = temi;
      return a[Math.floor(Math.random() * a.length)];
    }
    // le 20 parole: tra 9 e 11 per parte; prima quelle che non ha visto nessuno, poi quelle viste solo dagli amici, poi le mie più vecchie
    function smPesca(tema) {
      var mie = smLeggi(SM_MEM), pos = {}; mie.forEach(function (h, i) { pos[h] = i + 1; });
      function ordina(l) {
        return mescola(l).map(function (i) { var h = smChiave(tema, i); return { i: i, v: pos[h] ? 2 + pos[h] / 1e5 : H.smAmici[h] ? 1 : 0 }; })
          .sort(function (a, b) { return a.v - b.v; }).map(function (x) { return x.i; });
      }
      var sx = [], dx = []; tema.p.forEach(function (w, i) { (w[1] ? dx : sx).push(i); });
      var n = Math.min(SM_N, tema.p.length), nSx = Math.round(n / 2) - 1 + Math.floor(Math.random() * 3);
      nSx = Math.max(n - dx.length, Math.min(sx.length, nSx));
      return mescola(ordina(sx).slice(0, nSx).concat(ordina(dx).slice(0, n - nSx)));
    }
    function smIntro() {
      ferma();
      sfidaVia("sm");
      var tema = smTema(); if (!tema) return dopoSfida();
      H.smFatto = true;
      H.sm = { tema: tema.id, par: smPesca(tema), ord: {}, r: {}, sec: TM.smSec > 0 ? TM.smSec / 1000 : Math.max(10, +tema.sec || SM_SEC), fine: 0, resta: 0, ris: null };
      presenti().forEach(function (p) { smAggiungi(p.id, true); });
      smIntroVai();
    }
    function smIntroVai() {
      ferma();
      H.passo = "smIntro"; H.scadenza = Date.now() + TM.smIntro;
      t.aCheSiamo("🔀 Sfida a sorpresa");
      bd();
      H.to = setTimeout(function () { H.to = null; smVia(H.sm.sec * 1000); }, TM.smIntro);
    }
    // l'ordine di ognuno (a caso, diverso per ognuno) e le sue risposte: «.» = non ancora, «0» = a sinistra, «1» = a destra
    function smAggiungi(id, zitto) {
      var S = H.sm; if (!S || S.ord[id]) return;
      var o = []; for (var i = 0; i < S.par.length; i++) o.push(i);
      S.ord[id] = mescola(o); S.r[id] = new Array(S.par.length + 1).join(".");
      if (!zitto) bd();
    }
    var smT = null;
    function smVia(ms) {
      ferma();
      H.passo = "smista"; H.sm.fine = Date.now() + ms; H.scadenza = H.sm.fine;
      bd();
      H.to = setTimeout(function () { H.to = null; smChiudi(); }, ms + SM_GRAZIA);
    }
    // una parola smistata { a: "sm", n: il posto nel SUO ordine, l: 0 sinistra / 1 destra }: vale la prima volta, mai dopo il tempo
    function smMossa(p, m) {
      var S = H.sm; if (H.passo !== "smista" || !S || !S.r[p.id]) return;
      if (Date.now() > S.fine + SM_GRAZIA) return;
      var n = +m.n, l = +m.l, r = S.r[p.id]; if (!(n >= 0 && n < r.length) || (l !== 0 && l !== 1) || r.charAt(n) !== ".") return;
      S.r[p.id] = r.slice(0, n) + l + r.slice(n + 1);
      if (!smT) smT = setTimeout(function () { smT = null; if (H.passo === "smista") bd(); }, 350);   // (la foto al massimo ~3 volte al secondo: ognuno vede già le sue)
      smControlla();
    }
    // hanno finito tutti (chi c'è): un attimo e i risultati
    function smControlla() {
      var S = H.sm; if (H.passo !== "smista" || !S || H.smTutti) return;
      var pr = presenti().filter(function (p) { return S.r[p.id]; }); if (!pr.length) return;
      if (pr.every(function (p) { return S.r[p.id].indexOf(".") < 0; })) { ferma(); H.smTutti = true; H.to = setTimeout(function () { H.to = null; H.smTutti = false; smChiudi(); }, TM.tutti); }
    }
    function smChiudi() {
      if (H.passo !== "smista") return;
      ferma(); if (smT) { clearTimeout(smT); smT = null; }
      var S = H.sm, tema = temaDi(S.tema), righe = [], sbagliate = {}, viste = {};
      Object.keys(S.r).forEach(function (id) {
        var p = pById(id); if (!p) return;
        var r = S.r[id], g = 0, f = 0;
        for (var i = 0; i < r.length; i++) {
          var c = r.charAt(i); if (c === ".") continue;
          var pi = S.ord[id][i]; f++; viste[pi] = (viste[pi] || 0) + 1;
          if (+c === smGiusto(tema, S.par[pi])) g++; else sbagliate[pi] = (sbagliate[pi] || 0) + 1;
        }
        var pt = (g - (f - g)) * SM_PUNTI;
        p.punti += pt;
        righe.push({ id: id, g: g, f: f, pt: pt });
      });
      righe.sort(function (a, b) { return b.pt - a.pt || b.f - a.f; });
      var top = righe[0] && righe[0].pt > 0 && !(righe[1] && righe[1].pt === righe[0].pt) ? righe[0].id : null;
      var piuF = righe.slice().sort(function (a, b) { return b.f - a.f; }), veloce = piuF[0] && piuF[0].f > 0 && !(piuF[1] && piuF[1].f === piuF[0].f) ? piuF[0].id : null;
      var trap = null;   // 😈 la parola sbagliata da più persone (almeno 2)
      Object.keys(sbagliate).forEach(function (pi) { if (sbagliate[pi] >= 2 && (!trap || sbagliate[pi] > trap.n)) trap = { i: S.par[+pi], n: sbagliate[pi], di: viste[pi] }; });
      S.ris = { righe: righe, top: top, veloce: veloce !== top ? veloce : null, trap: trap };
      H.passo = "smRis"; H.scadenza = Date.now() + TM.smRis;
      bd();
      H.to = setTimeout(function () { H.to = null; smPoi(); }, TM.smRis);
    }
    function smPoi() { dopoSfida(); }
    // nella foto: il tema, le parole (i numeri del tema), l'ordine e le risposte di ognuno; ai risultati i punti
    function smVm() {
      var S = H.sm; if (!S || !(H.passo === "smIntro" || H.passo === "smista" || H.passo === "smRis")) return null;
      return { tema: S.tema, par: S.par, ord: S.ord, r: S.r, sec: S.sec, ris: H.passo === "smRis" ? S.ris : null };
    }

    // ----- 🔗 l'Abbinamento -----
    // il tema: come lo Smistamento (mai l'ultimo di chi c'è, meglio uno che nessuno ha avuto di recente)
    function abTema() {
      var temi = TEMI_AB(), f = window.__quizAbTema && temaAbDi(window.__quizAbTema);
      if (f) return f;
      var ult = {}, rec = {};
      [smLeggi(AB_ULT).slice(-3)].concat(presenti().map(function (p) { return p.id === IO ? [] : (H.abUlt[p.id] || []); })).forEach(function (l) {
        if (l.length) ult[l[l.length - 1]] = 1;
        l.forEach(function (x) { rec[x] = 1; });
      });
      var a = temi.filter(function (x) { return !rec[x.id]; });
      if (!a.length) a = temi.filter(function (x) { return !ult[x.id]; });
      if (!a.length) a = temi;
      return a.length ? a[Math.floor(Math.random() * a.length)] : null;
    }
    // le AB_N coppie: prima quelle che non ha visto nessuno, poi quelle viste solo dagli amici, poi le mie più vecchie. Lo stesso pezzo
    // (Sicilia, Van Gogh) al massimo AB_RIP volte: tante coppie hanno lo stesso compagno, ma mai due nelle stesse 5 (abOrdina)
    var AB_RIP = 3;
    function abK(tema, i, l) { return String(tema.p[i][l]).toLowerCase().trim(); }
    function abPesca(tema) {
      var mie = smLeggi(AB_MEM), pos = {}; mie.forEach(function (h, i) { pos[h] = i + 1; });
      var lista = mescola(tema.p.map(function (w, i) { return i; })).map(function (i) { var h = abChiave(tema, i); return { i: i, v: pos[h] ? 2 + pos[h] / 1e5 : H.abAmici[h] ? 1 : 0 }; })
        .sort(function (a, b) { return a.v - b.v; });
      var na = {}, nb = {}, out = [];
      lista.forEach(function (x) {
        if (out.length >= AB_N) return;
        var ka = abK(tema, x.i, 0), kb = abK(tema, x.i, 1);
        if ((na[ka] || 0) >= AB_RIP || (nb[kb] || 0) >= AB_RIP) return;
        na[ka] = (na[ka] || 0) + 1; nb[kb] = (nb[kb] || 0) + 1; out.push(x.i);
      });
      return out.slice(0, Math.floor(out.length / AB_G) * AB_G);
    }
    // l'ordine di uno: a caso, ma nelle stesse 5 mai due pezzi uguali (né a sinistra né a destra: sarebbe una coppia con due risposte)
    function abOrdina(S, tema) {
      var base = []; for (var i = 0; i < S.par.length; i++) base.push(i);
      var o = base;
      function urta(i, p) {
        var ka = abK(tema, S.par[i], 0), kb = abK(tema, S.par[i], 1);
        for (var q = Math.floor(p / AB_G) * AB_G; q < p; q++) if (abK(tema, S.par[o[q]], 0) === ka || abK(tema, S.par[o[q]], 1) === kb) return true;
        return false;
      }
      // (si mescola e si sistema in avanti; se nelle ultime 5 resta un doppione si riprova da capo: con al massimo AB_RIP uguali va quasi sempre al primo colpo)
      for (var giro = 0; giro < 40; giro++) {
        o = mescola(base); var ok = true;
        for (var p = 0; p < o.length; p++) {
          if (!urta(o[p], p)) continue;
          for (var q = p + 1; q < o.length; q++) if (!urta(o[q], p)) { var tt = o[p]; o[p] = o[q]; o[q] = tt; break; }
          if (urta(o[p], p)) ok = false;
        }
        if (ok) break;
      }
      return o;
    }
    function abIntro() {
      ferma(); sfidaVia("ab");
      var tema = abTema(), par = tema ? abPesca(tema) : [];
      if (par.length < AB_G) return dopoSfida();
      H.ab = { tema: tema.id, par: par, ord: {}, r: {}, e: {}, k: {}, sb: {}, sec: TM.abSec > 0 ? TM.abSec / 1000 : Math.max(10, +tema.sec || AB_SEC), fine: 0, resta: 0, ris: null };
      presenti().forEach(function (p) { abAggiungi(p.id, true); });
      abIntroVai();
    }
    function abIntroVai() {
      ferma();
      H.passo = "abIntro"; H.scadenza = Date.now() + TM.abIntro;
      t.aCheSiamo("🔗 Sfida a sorpresa");
      bd();
      H.to = setTimeout(function () { H.to = null; abVia(H.ab.sec * 1000); }, TM.abIntro);
    }
    // l'ordine di ognuno (a caso, diverso per ognuno); r: «.» = da fare, «1» = abbinata; e: le coppie sbagliate; k: l'ultima mossa presa
    function abAggiungi(id, zitto) {
      var S = H.ab; if (!S || S.ord[id]) return;
      S.ord[id] = abOrdina(S, temaAbDi(S.tema)); S.r[id] = new Array(S.par.length + 1).join("."); S.e[id] = 0; S.k[id] = 0;
      if (!zitto) bd();
    }
    var abT = null;
    function abVia(ms) {
      ferma();
      H.passo = "abbina"; H.ab.fine = Date.now() + ms; H.scadenza = H.ab.fine;
      bd();
      H.to = setTimeout(function () { H.to = null; abChiudi(); }, ms + AB_GRAZIA);
    }
    // una coppia { a: "ab", k, x, y }: in fila (k = l'ultima + 1), mai dopo il tempo, solo nel gruppo dove sta
    function abMossa(p, m) {
      var S = H.ab; if (H.passo !== "abbina" || !S || !S.r[p.id]) return;
      if (Date.now() > S.fine + AB_GRAZIA) return;
      var k = +m.k; if (k !== (S.k[p.id] || 0) + 1) return;
      S.k[p.id] = k;
      var r = S.r[p.id], x = +m.x, y = +m.y, g = abGruppoDi(r);
      if (!(x >= 0 && x < r.length && y >= 0 && y < r.length) || r.charAt(x) !== "." || r.charAt(y) !== "." || Math.floor(x / AB_G) !== g || Math.floor(y / AB_G) !== g) return;
      if (x === y) S.r[p.id] = r.slice(0, x) + "1" + r.slice(x + 1);
      else {
        S.e[p.id] = (S.e[p.id] || 0) + 1;
        var kk = S.par[S.ord[p.id][x]] + "-" + S.par[S.ord[p.id][y]]; if (!S.sb[kk]) S.sb[kk] = {}; S.sb[kk][p.id] = 1;   // (😈 per «la trappola»)
      }
      if (!abT) abT = setTimeout(function () { abT = null; if (H.passo === "abbina") bd(); }, 350);
      abControlla();
    }
    function abControlla() {
      var S = H.ab; if (H.passo !== "abbina" || !S || H.abTutti) return;
      var pr = presenti().filter(function (p) { return S.r[p.id]; }); if (!pr.length) return;
      if (pr.every(function (p) { return S.r[p.id].indexOf(".") < 0; })) { ferma(); H.abTutti = true; H.to = setTimeout(function () { H.to = null; H.abTutti = false; abChiudi(); }, TM.tutti); }
    }
    function abChiudi() {
      if (H.passo !== "abbina") return;
      ferma(); if (abT) { clearTimeout(abT); abT = null; }
      var S = H.ab, righe = [];
      Object.keys(S.r).forEach(function (id) {
        var p = pById(id); if (!p) return;
        var g = S.r[id].replace(/[^1]/g, "").length, e = S.e[id] || 0, pt = (g - e) * SM_PUNTI;
        p.punti += pt;
        righe.push({ id: id, g: g, e: e, pt: pt });
      });
      righe.sort(function (a, b) { return b.pt - a.pt || b.g - a.g; });
      var top = righe[0] && righe[0].pt > 0 && !(righe[1] && righe[1].pt === righe[0].pt) ? righe[0].id : null;
      var piuG = righe.slice().sort(function (a, b) { return b.g - a.g; }), veloce = piuG[0] && piuG[0].g > 0 && !(piuG[1] && piuG[1].g === piuG[0].g) ? piuG[0].id : null;
      var trap = null;   // 😈 la coppia sbagliata da più persone (almeno 2)
      Object.keys(S.sb).forEach(function (kk) { var n = Object.keys(S.sb[kk]).length, ab = kk.split("-"); if (n >= 2 && (!trap || n > trap.n)) trap = { a: +ab[0], b: +ab[1], n: n }; });
      S.ris = { righe: righe, top: top, veloce: veloce !== top ? veloce : null, trap: trap };
      H.passo = "abRis"; H.scadenza = Date.now() + TM.abRis;
      bd();
      H.to = setTimeout(function () { H.to = null; dopoSfida(); }, TM.abRis);
    }
    // nella foto: il tema, le coppie (i numeri del tema), l'ordine, le coppie fatte, gli sbagli e l'ultima mossa presa di ognuno; ai risultati i punti
    function abVm() {
      var S = H.ab; if (!S || !(H.passo === "abIntro" || H.passo === "abbina" || H.passo === "abRis")) return null;
      return { tema: S.tema, par: S.par, ord: S.ord, r: S.r, e: S.e, k: S.k, sec: S.sec, ris: H.passo === "abRis" ? S.ris : null };
    }
    function tira(p, tipo, chi) {
      if (!MALUS[tipo]) return;
      if (!puoTirare()) return privato(p.id, { t: "avv", testo: "⏰ Troppo tardi: la domanda è partita. Il potere resta tuo" });
      var mano = H.mani[p.id] || [], i = mano.indexOf(tipo);
      if (i < 0) return privato(p.id, manoMsg(p.id));
      if (H.tirato[p.id] || H.passa[p.id]) return privato(p.id, { t: "avv", testo: "Un potere a domanda: il prossimo alla domanda dopo" });
      if (UNO_PER_CAT && (H.colpitiCat[p.id] || []).length) return privato(p.id, { t: "avv", testo: "Un potere per categoria: il prossimo alla categoria dopo" });
      var q = pById(chi);
      if (!q || q.via || q.id === p.id) return;
      var gia = H.colpitiCat[p.id] || [];
      if (gia.indexOf(chi) >= 0) return privato(p.id, { t: "avv", testo: q.nome + " l'hai già colpito: alla prossima categoria" });
      var su = H.colpi.filter(function (c) { return c.a === chi; });
      if (su.length >= COLPI_MAX) return privato(p.id, { t: "avv", testo: q.nome + " ha già 3 poteri in arrivo: scegli un altro" });
      if (su.some(function (c) { return c.m === tipo; })) return privato(p.id, { t: "avv", testo: q.nome + " ha già " + conArt(tipo) + " in arrivo: manda un altro potere" });
      mano.splice(i, 1); H.mani[p.id] = mano;
      H.colpi.push({ m: tipo, da: p.id, a: chi }); H.tirato[p.id] = chi; H.colpitiCat[p.id] = gia.concat([chi]);
      privato(p.id, manoMsg(p.id));
      bd();
      controllaPoteri();
    }
    // ⚡ la schermata dei poteri prima della domanda nd: 8 s, o finché hanno deciso tutti; se nessuno può tirare, niente schermata
    function vaiPoteri(nd) {
      ferma();
      H.ndP = nd; H.passa = {}; H.pChiude = false;
      if (!chiSceglie().length) return domanda(nd);
      H.passo = "poteri"; H.scadenza = Date.now() + TM.poteri;
      bd();
      H.to = setTimeout(function () { H.to = null; domanda(nd); }, TM.poteri);
    }
    function controllaPoteri() {
      if (H.passo !== "poteri" || H.pChiude || chiSceglie().length) return;
      ferma(); H.pChiude = true;
      H.scadenza = Math.min(H.scadenza, Date.now() + TM.poteriTutti); bd();
      H.to = setTimeout(function () { H.to = null; domanda(H.ndP); }, Math.max(0, H.scadenza - Date.now()));
    }
    function passa(p) {   // «Non tiro»
      if (H.passo !== "poteri" || H.tirato[p.id] || H.passa[p.id]) return;
      H.passa[p.id] = 1; bd(); controllaPoteri();
    }
    function mossa(p, m) {
      if (m.a === "voto") return vota(p, String(m.c || ""));
      if (m.a === "risp") return risponde(p, m);
      if (m.a === "tira") return tira(p, String(m.m || ""), String(m.chi || ""));
      if (m.a === "passo") return passa(p);
      if (m.a === "sm") return smMossa(p, m);   // 🔀
      if (m.a === "ab") return abMossa(p, m);   // 🔗
    }
    function fine() {
      if (H.fase !== "gioco") return;
      ferma();
      H.classifica = classificaDa(H.players);
      H.statFine = prova ? null : statDellaFine();
      H.fase = "fine"; bd();
      if (prova) return;   // 🧪 la prova da solo non conta: niente classifica della serata, XP né trofei
      if (t.risultato) t.risultato(H.classifica.map(function (r) { return { nome: r.nome, pos: r.pos }; }));
    }
    // 🏆 i numeri dei trofei, contati da chi tiene la partita; nella foto SOLO a fine partita (ognuno salva i suoi sulla classifica)
    function piu(id, k, n) { if (!n || !id) return; H.stat = H.stat || {}; var s = H.stat[id] = H.stat[id] || {}; s[k] = (s[k] || 0) + n; }
    function statDellaFine() {
      if (H.players.length < MIN) return null;
      var out = {};
      H.classifica.forEach(function (c) {
        var s = H.stat && H.stat[c.id] || {};
        out[c.id] = { giuste: s.giuste || 0, a500: s.a500 || 0, tiri: s.tiri || 0, catPerfette: s.catPerfette || 0, sottoMalus: s.sottoMalus || 0,
          vittorie: c.pos === 1 && H.players.length >= 3 ? 1 : 0 };   // (vincere in due non conta)
      });
      return out;
    }
    function nuova() {
      if (H.fase !== "fine") return;
      ferma(); H.fase = "lobby"; H.passo = "voto"; H.classifica = null; H.players = presenti(); entrano(false);
      H.players.forEach(function (p) { p.punti = 0; p.giuste = 0; });
      H.mani = {}; H.colpi = []; H.colpiOra = []; H.tirato = {}; H.colpitiCat = {}; H.dom = null; H.ris = null; H.passa = {}; H.mani0 = {}; H.sm = null; H.ab = null;
      if (prova) return comincia();   // 🧪 «Un'altra prova»: si ricomincia subito, coi stessi Bot
      bd();
    }
    t.onRivincita = nuova;
    // (solo per le prove: lo stato di chi tiene la partita, e i malus in mano scelti)
    window.__quizH = function () { return H; };
    window.__quizMani = function (id, tipi) { H.mani[id] = tipi.slice(); H.mani0[id] = tipi.slice(); privato(id, manoMsg(id)); bd(); };
    window.__quizMossa = function (id, m) { var p = pById(id); if (p && !p.via && H.fase === "gioco") mossa(p, m); };   // (una mossa come se arrivasse da quel telefono)

    var cbHost = { sonoHost: true, myId: IO, prova: prova, onComincia: comincia, onNuova: nuova,
      onMossa: function (m) { var p = pById(IO); if (p && !p.via && H.fase === "gioco" && H.passo !== "ripresa") mossa(p, m); },
      onEsci: function () {
        function via() { uscito = true; ferma(); fermaBot(); if (!prova) t.ricorda(null); rete.chiudi(); t.esci(); }
        if (H.fase === "gioco") return prova ? t.conferma("Uscire dalla prova?", null, "Esci", via) : t.conferma("Chiudere la partita per tutti?", "Gli amici tornano alla home.", "Chiudi", via);
        via();
      } };
    if (prova) { H.codice = "PROVA"; H.pronta = true; comincia(); }   // 🧪 niente saletta: si comincia subito
    else if (riprendo) { if (H.fase === "gioco") respiro(respiroMs); else bd(); } else bd();
  }

  // =========================================================
  //  ⏱️ L'OROLOGIO DI CHI TIENE LA PARTITA (5 dic 2026 sera, per la domanda che si scrive: le risposte escono nello stesso momento
  //  su tutti i telefoni). Come la Mini Asta: ogni ospite chiede l'ora a chi tiene la partita ({ t: "ora", c } → { t: "ora", to, c, h })
  //  e tiene il viaggio più corto (il più preciso); in più ogni foto porta la sua ora (vm.ora): chi la riceve sa che l'ora di chi tiene
  //  la partita è almeno quella (chi guarda soltanto non può chiedere: usa solo questa). Si rifà tutto quando cambia chi tiene la
  //  partita e quando l'orologio del telefono salta (Date.now confrontato con performance.now, che non salta). MAI l'ora del
  //  telefono presa così com'è.
  // =========================================================
  var QO = { off: 0, cam: [], stima: null, di: null, base: null, ping: null };
  function oraH(cb) { if (!cb || cb.sonoHost) return Date.now(); saltoQO(); return Date.now() + QO.off; }
  function azzeraQO(di) { QO.cam = []; QO.stima = null; QO.off = 0; QO.di = di; QO.base = window.performance && performance.now ? Date.now() - performance.now() : null; }
  function contaQO() {
    var b = null; QO.cam.forEach(function (c) { if (!b || c.rtt < b.rtt) b = c; });
    var o = b ? b.off : null;
    if (QO.stima != null && (o == null || QO.stima > o)) o = QO.stima;   // (la foto dice che l'ora di là è ALMENO quella)
    QO.off = o == null ? 0 : o;
  }
  function campioneQO(c, h) {
    var adesso = Date.now(), rtt = adesso - c;
    if (!(rtt >= 0 && rtt < 20000) || !(h > 0)) return;
    QO.cam.push({ rtt: rtt, off: h + rtt / 2 - adesso }); if (QO.cam.length > 16) QO.cam.shift();
    contaQO();
  }
  function stimaQO(h) { if (!(h > 0)) return; var x = h - Date.now(); if (QO.stima == null || x > QO.stima) { QO.stima = x; contaQO(); } }
  function saltoQO() {
    if (!(window.performance && performance.now)) return;
    var b = Date.now() - performance.now();
    if (QO.base == null) { QO.base = b; return; }
    if (Math.abs(b - QO.base) > 300) { azzeraQO(QO.di); if (QO.ping) QO.ping(5); }   // l'orologio del telefono è saltato: si rimisura
  }

  // =========================================================
  //  OSPITE: disegna le foto dell'host e manda solo le sue mosse
  // =========================================================
  function ospite(t, codice) {
    if (!(window.SGNet && SGNet.disponibile())) return senzaRete(t);
    var S = { rete: null, myId: null, nome: "", vm: null, chiuso: false };
    azzeraQO(null);
    // ⏱️ l'ora a chi tiene la partita: 5 subito (e quando cambia chi la tiene), una ogni 4 s durante la partita, 3 al ritorno in primo piano
    function chiediOra(n) {
      if (t.guarda) return;   // (chi guarda soltanto non può mandare niente: usa l'ora delle foto)
      for (var k = 0; k < n; k++) setTimeout(function () { if (!S.chiuso && S.rete && S.myId) S.rete.invia({ t: "ora", c: Date.now() }); }, k * 150);
    }
    QO.ping = chiediOra;
    var ivOra = setInterval(function () {
      if (S.chiuso) return clearInterval(ivOra);
      if (S.vm && S.vm.fase === "gioco" && UI && UI.s && document.body.contains(UI.s)) chiediOra(1);
    }, 4000);
    function sveglia() { if (!document.hidden && !S.chiuso) { saltoQO(); chiediOra(3); } }
    document.addEventListener("visibilitychange", sveglia);
    // 📸 (6 dic 2026, il proprietario: «dal 2° giro l'ospite non vedeva più il voto dell'host») una foto persa per strada (la rete che
    //    singhiozza, l'app un attimo in secondo piano proprio quando si apre il voto) NON si aspetta più fino alla foto dopo, che nel voto può
    //    non arrivare mai: la risposta all'ora (ogni 4 s, e 3 volte appena si torna nell'app) dice il numero dell'ultima foto di chi tiene la
    //    partita; se è più avanti della mia, la chiedo (foto, solo a me). E un mio voto o una mia risposta che non risulta nella foto dopo
    //    1,5 s si rimanda uguale (chi tiene la partita tiene il primo e scarta i doppioni): prima il tasto restava acceso ma non contava.
    function chiediFoto() { var ora = Date.now(); if (S.chiuso || !S.rete || !S.myId || t.guarda || ora - (S.chiesta || 0) < 1500) return; S.chiesta = ora; S.rete.invia({ t: "foto" }); }
    var ivRim = setInterval(function () {
      if (S.chiuso) return clearInterval(ivRim);
      var v = S.vm, ora = Date.now(); if (!v || v.fase !== "gioco" || !UI || !S.myId || t.guarda) return;
      var vv = UI.vVoto;
      if (v.passo === "voto" && vv && vv.mio && !(v.voti || {})[S.myId] && ora - (vv.mioT || 0) > 1500 && ora - (S.rimV || 0) > 1500) { S.rimV = ora; cb.onMossa({ a: "voto", c: vv.mio }); }
      var D = UI.D;
      if (v.passo === "domanda" && D && D.risposto != null && v.dom && D.k === v.dom.k && (v.risposto || []).indexOf(S.myId) < 0 && ora - (D.rispT || 0) > 1500 && ora - (S.rimR || 0) > 1500) { S.rimR = ora; cb.onMossa({ a: "risp", k: D.k, i: D.risposto, ms: Math.round(D.ms) }); }
      var Vs = UI.vSm, hr = v.passo === "smista" && v.sm && v.sm.r && v.sm.r[S.myId];   // 🔀 una parola smistata che nella foto non c'è dopo 1,5 s si rimanda (chi tiene la partita tiene la prima)
      if (hr && Vs && Vs.inv) Object.keys(Vs.inv).forEach(function (n) { var x = Vs.inv[n]; if (hr.charAt(+n) !== ".") { delete Vs.inv[n]; return; } if (ora - x.t > 1500) { x.t = ora; cb.onMossa({ a: "sm", n: +n, l: x.l }); } });
      // 🔗 le coppie che chi tiene la partita non ha ancora preso (anche dopo che ha ricaricato): si rimandano tutte, in fila
      var Va = UI.vAb, ha = v.passo === "abbina" && v.ab && v.ab.r && v.ab.r[S.myId];
      if (ha && Va && Va.mosse && Va.mosse.length) {
        var hk = (v.ab.k || {})[S.myId] || 0, pend = Va.mosse.filter(function (x) { return x.k > hk; });
        if (pend.length && ora - pend[0].t > 1500 && ora - (S.rimA || 0) > 1500) { S.rimA = ora; pend.forEach(function (x) { x.t = ora; cb.onMossa({ a: "ab", k: x.k, x: x.x, y: x.y }); }); }
      }
    }, 1500);
    function chiusa() { S.chiuso = true; clearInterval(ivOra); clearInterval(ivRim); document.removeEventListener("visibilitychange", sveglia); if (QO.ping === chiediOra) QO.ping = null; }
    var cb = { sonoHost: false, myId: null,
      onMossa: function (m) { if (S.rete) S.rete.invia(Object.assign({ t: "mossa" }, m)); },
      onEsci: function () {
        function via() { chiusa(); if (S.rete) S.rete.chiudi(); t.esci(); }
        if (t.guarda) return t.conferma("Smetti di guardare?", null, "Esci", via);
        if (S.vm && S.vm.fase === "gioco") return t.conferma("Uscire dalla partita?", null, "Esci", via);
        via();
      } };
    if (t.nomeProfilo()) { S.nome = t.nomeProfilo(); collega(); } else chiediNome();
    function chiediNome() {
      var s = t.schermata({ icona: "💡", titolo: "Entra nella partita", sotto: "Stanza " + String(codice).toUpperCase(), indietro: t.esci });
      var input = t.el("input", { type: "text", placeholder: "Il tuo nome", maxlength: "16", class: "link-campo" });
      s._contenuto.appendChild(input);
      s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "Entra ▶", onclick: function () {
        try { SG.audioCtx && SG.audioCtx(); } catch (e) {}
        S.nome = (input.value || "").trim().slice(0, 16) || "Amico"; collega();
      } }));
      t.mostra(s);
    }
    function collega() {
      attesa();
      S.rete = SGNet.entra(codice, {
        onAperto: function (id) { S.myId = id; cb.myId = id; S.rete.invia({ t: "join", nome: S.nome, omino: t.mioOmino(S.nome), viste: vistePerJoin(), sm: smPerJoin(), ab: abPerJoin() }); chiediOra(5); },   // (👥 le domande che ho già visto)
        onMsg: function (m) {
          if (!m || !m.t) return;
          if (m.to && m.to !== S.myId) return;
          if (m.t === "ora") { if (+m.nf > (S.nf || 0)) chiediFoto(); return campioneQO(+m.c, +m.h); }   // (📸 chi tiene la partita ha mandato una foto che non ho visto)
          if (m.t === "vm") {
            if (m.vm && m.vm.tiene !== QO.di) { azzeraQO(m.vm.tiene); chiediOra(5); }   // (chi tiene la partita è cambiato: un altro orologio)
            if (m.vm) stimaQO(+m.vm.ora);
            if (m.vm && m.vm.tiene !== S.nfDi) S.nf = 0;   // (📸 un altro tiene la partita: contano i suoi numeri)
            if (m.vm) { S.nfDi = m.vm.tiene; if (+m.vm.nf > (S.nf || 0)) S.nf = +m.vm.nf; }
            S.vm = m.vm; disegna(t, m.vm, cb);
          }
          else riceviPriv(m);
        },
        onChiuso: function (perche) { chiusa(); errore(t, perche && perche.sparito ? "L'host non è tornato: la stanza è chiusa." : "L'host ha chiuso la partita."); },
        onErrore: function () { if (S.rete) S.rete.chiudi(); erroreRete(t, "Non riesco a entrare nella stanza.", collega); }
      });
      if (!S.rete) senzaRete(t);
    }
    function attesa() {
      var s = t.schermata({ icona: "💡", titolo: "Entro nella partita…", sotto: "Stanza " + String(codice).toUpperCase(), indietro: t.esci });
      s._contenuto.appendChild(t.el("p", { class: "modulo-nota", style: "text-align:center;margin-top:24px", text: "Collegamento in corso…" }));
      t.mostra(s);
    }
  }

  // ----- i messaggi solo per me: i miei malus in mano, gli avvisi -----
  var MIA = { mano: [], per: 0, chi: null, colpiti: [], giro: 0, partita: -1 };
  function riceviPriv(m) {
    if (!m) return;
    if (m.t === "avv" || m.t === "priv") { avviso(m.testo); if (UI) { UI.inviando = false; UI.kVas = null; vassoio(UI); potRidisegna(UI); } return; }
    if (m.t !== "mano") return;
    var prima = MIA;
    MIA = { mano: Array.isArray(m.mano) ? m.mano.filter(function (x) { return MALUS[x]; }) : [], tutte: Array.isArray(m.tutte) ? m.tutte.filter(function (x) { return MALUS[x]; }) : [], per: +m.per || 0, chi: m.chi || null,
      colpiti: Array.isArray(m.colpiti) ? m.colpiti : [], giro: +m.giro || 0, partita: m.partita };
    if (UI) {
      UI.inviando = false;
      if (UI.selP && MIA.mano.indexOf(UI.selP) < 0) UI.selP = null;
      UI.kVas = null; vassoio(UI); potRidisegna(UI);
    }
  }

  // =========================================================
  //  DISEGNO
  // =========================================================
  var UI = null, FIN = null;
  function disegna(t, vm, cb) {
    segnaVista(vm);   // 👥 la domanda che vedo: la ricordo anche da ospite e da chi guarda
    if (vm.fase === "lobby") { UI = FIN = null; return lobby(t, vm, cb); }
    if (vm.fase === "fine") {
      if (UI) { UI.loopOn = false; if (UI.D) togliEffetti(UI, UI.D); UI = null; }
      var kf = "fine|" + vm.partita;
      if (FIN && FIN.k === kf && FIN.t === t && document.body.contains(FIN.s)) return;
      FIN = { k: kf, t: t, s: finale(t, vm, cb) };
      return;
    }
    FIN = null;
    if (!UI || UI.t !== t || !document.body.contains(UI.s)) UI = creaSchermo(t, cb);
    aggiorna(UI, vm, cb);
  }
  function lobby(t, vm, cb) {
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
  // un'emoji 3D (carte/emoji); se l'immagine non arriva, l'emoji del telefono
  function ico(el, f, ch, cls, grande) { return immagine(el, (grande ? "carte/emoji-grandi/" : "carte/emoji/") + f + ".webp", ch, cls); }
  // (5 dic 2026 sera, dalla foto del proprietario: sull'annuncio della categoria Giostra, Melma e Fretta erano riquadri vuoti, solo il
  //  Ghiaccio si vedeva: un'immagine che non arriva — la rete lenta, una richiesta che resta appesa — non deve MAI lasciare il buco.
  //  Se dopo 1,5 s non c'è ancora, al suo posto l'emoji del telefono; se poi arriva, torna l'immagine. E le immagini dei poteri si
  //  chiedono appena si apre la partita.)
  var PRONTE = {};   // src → 1 arrivata, 2 non arriva
  function immagine(el, src, ch, cls) {
    var i = el("img", { class: cls || "", alt: ch || "", draggable: "false" }), s = null;
    function aEmoji() { if (s) return; s = el("span", { class: (cls || "") + " quiz-emo", text: ch || "" }); if (i.parentNode) i.parentNode.replaceChild(s, i); }
    i.onload = function () { PRONTE[src] = 1; if (s) { if (s.parentNode) s.parentNode.replaceChild(i, s); s = null; } };
    i.onerror = function () { PRONTE[src] = 2; aEmoji(); };
    i.src = src;
    if (PRONTE[src] === 1 || (i.complete && i.naturalWidth)) return i;
    if (PRONTE[src] === 2) { aEmoji(); return s; }
    var gia = PARTITE[src] ? Date.now() - PARTITE[src] : 0;
    if (gia >= 1500) { aEmoji(); return s; }   // (è in viaggio da un pezzo: non arriverà subito)
    if (!PARTITE[src]) PARTITE[src] = Date.now();
    setTimeout(function () { if (!(i.complete && i.naturalWidth)) aEmoji(); }, 1500 - gia);
    return i;
  }
  var PARTITE = {};   // quando ogni immagine ha cominciato ad arrivare
  function precarica(src) {
    if (PRONTE[src] || PARTITE[src]) return;
    PARTITE[src] = Date.now();
    var i = new Image(); i.onload = function () { PRONTE[src] = 1; }; i.onerror = function () { PRONTE[src] = 2; }; i.src = src;
  }
  function vuota(n) { while (n.firstChild) n.removeChild(n.firstChild); }
  function nomeIn(vm, id, myId) { if (id === myId) return "te"; var p = vm.players.filter(function (x) { return x.id === id; })[0]; return p ? p.nome : "?"; }
  
  // ─── 🎨 LA GRAFICA C (5 dic 2026 sera, il proprietario: «la C con le risposte in rilievo della B e il display della A… vogliamo fare
  //     che c'è un colore per ogni categoria?»). La scena prende il colore della categoria (29 colori diversi in data/quiz-domande.js) con
  //     la sua emoji 3D grande e leggera nell'angolo; il voto, l'attesa e la classifica hanno la scena neutra (nel voto ogni carta ha già
  //     il suo colore). I colori si calcolano qui (niente color-mix: i telefoni vecchi non lo conoscono); il fondo dietro le scritte resta
  //     scuro abbastanza perché si leggano (bianco almeno 4,5:1: luminanza del fondo fino a 0,12). Il cambio di categoria è una
  //     dissolvenza: il fondo nuovo sale sopra il vecchio in 0,6 s (solo opacity), mai un lampo.
  var NOTTE = [17, 20, 46], COLORI_CAT = {};
  function rgbDi(h) { h = String(h || "#7a5be0").replace("#", ""); if (h.length === 3) h = h.replace(/./g, "$&$&"); var n = parseInt(h, 16) || 0; return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function aLin(c) { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
  function daLin(x) { x = x <= 0.0031308 ? x * 12.92 : 1.055 * Math.pow(x, 1 / 2.4) - 0.055; return Math.max(0, Math.min(255, Math.round(x * 255))); }
  function lumDi(c) { return 0.2126 * aLin(c[0]) + 0.7152 * aLin(c[1]) + 0.0722 * aLin(c[2]); }
  function aLum(c, L) { var l = lumDi(c) || 0.001; return c.map(function (x) { return daLin(aLin(x) * L / l); }); }   // la stessa tinta alla luminanza L
  function mescolaC(a, b, t) { return a.map(function (x, i) { return Math.round(x + (b[i] - x) * t); }); }
  function rgbaC(c, a) { return a == null ? "rgb(" + c.join(",") + ")" : "rgba(" + c.join(",") + "," + a + ")"; }
  function coloriCat(hex) {
    if (COLORI_CAT[hex]) return COLORI_CAT[hex];
    var c = rgbDi(hex), tx = c, l = lumDi(c);   // (la luce della scena tiene un po' della chiarezza del colore: le 29 si distinguono anche scurite, grafica-c/scene.js)
    for (var i = 0; i < 20 && lumDi(tx) < 0.5; i++) tx = mescolaC(tx, [255, 255, 255], 0.12);   // (il nome sul fondo scuro: schiarito finché si legge)
    return (COLORI_CAT[hex] = { qc: rgbaC(c), qtx: rgbaC(tx), qa: rgbaC(c, 0.36), qb: rgbaC(c, 0.72), qg: rgbaC(c, 0.32),
      s1: aLum(c, Math.min(0.125, 0.045 + 0.1 * Math.pow(l, 0.75))), s2: aLum(mescolaC(NOTTE, c, 0.5), Math.min(0.045, 0.018 + 0.03 * Math.pow(l, 0.75))) });
  }
  function varsCat(n, hex) { var k = coloriCat(hex); ["qc", "qtx", "qa", "qb", "qg"].forEach(function (x) { n.style.setProperty("--" + x, k[x]); }); }
  var FONDO_NEUTRO = "radial-gradient(110% 55% at 88% 4%,rgba(122,91,224,.34),rgba(122,91,224,0) 70%),radial-gradient(90% 45% at 0% 104%,rgba(224,34,90,.2),rgba(224,34,90,0) 72%),linear-gradient(180deg,#1c1942 0%,#11142e 78%)";
  function fondoCat(hex) {
    if (!hex) return FONDO_NEUTRO;
    var k = coloriCat(hex);
    return "radial-gradient(110% 55% at 88% 4%," + rgbaC(k.s1, 0.95) + "," + rgbaC(k.s1, 0) + " 70%),radial-gradient(90% 45% at 0% 104%," + rgbaC(k.s1, 0.4) + "," + rgbaC(k.s1, 0) + " 72%),linear-gradient(180deg," + rgbaC(k.s2) + " 0%,#11142e 78%)";
  }
  // la scena della categoria a (null = neutra): un fondo nuovo che sale sopra il vecchio; i vecchi si tolgono quando è arrivato
  function tingi(ui, a, subito) {
    var k = a ? String(a.id) : "";
    if (ui.tinta === k) return;
    ui.tinta = k;
    var L = ui.el("div", { class: "quiz-fl" + (subito ? " su" : "") });
    L.style.background = fondoCat(a && a.colore);
    if (a) L.appendChild(ico(ui.el, a.em, a.icona, "quiz-wm", true));
    varsCat(ui.scena, a ? a.colore : "#7a5be0");
    ui.fondo.appendChild(L);
    if (!subito) { void L.offsetWidth; L.classList.add("su"); }
    setTimeout(function () { while (ui.fondo.firstChild && ui.fondo.firstChild !== L) ui.fondo.removeChild(ui.fondo.firstChild); }, subito ? 0 : 700);
  }

  function creaSchermo(t, cb) {
    stile();
    var el = t.el, s = t.schermata({}); s.classList.add("quiz-piena");
    var ui = { t: t, el: el, s: s, chip: {}, vista: null, guardo: false, aspetto: false, faccine: null, loopOn: false, selP: null, inviando: false, kVas: null, D: null, fine: 0, volati: {}, passato: null };
    TIPI.forEach(function (tp) { precarica("carte/emoji/" + MALUS[tp].f + ".webp"); precarica(POTERI_IMG[tp] ? "carte/quiz/poteri/" + tp + ".webp" : "carte/emoji-grandi/" + MALUS[tp].f + ".webp"); });
    ui.info = el("div", { class: "quiz-info" });
    var esci = el("button", { class: "quiz-esci", "aria-label": "Esci", text: "‹", onclick: function () { if (ui.cb) ui.cb.onEsci(); } });
    ui.punti = el("div", { class: "quiz-punti" });
    ui.centro = el("div", { class: "quiz-centro" });
    ui.vVoto = vistaVoto(ui); ui.vArg = vistaArg(ui); ui.vDom = vistaDom(ui); ui.vPot = vistaPot(ui); ui.vSm = vistaSm(ui); ui.vAb = vistaAb(ui);
    ui.vAttesa = { box: el("div", { class: "quiz-v quiz-vattesa" }) };
    [ui.vVoto, ui.vArg, ui.vDom, ui.vPot, ui.vSm, ui.vAb, ui.vAttesa].forEach(function (v) { ui.centro.appendChild(v.box); });
    ui.vas = el("div", { class: "quiz-vassoio via" });
    ui.avviso = el("div", { class: "quiz-avviso" });
    ui.targa = !!t.guarda && !t.eliminazione;
    ui.fondo = el("div", { class: "quiz-fondi" });   // 🎨 il fondo della scena (la grafica C)
    ui.scena = el("div", { class: "quiz-scena" + (ui.targa ? " quiz-con-targa" : "") }, [ui.fondo, el("div", { class: "quiz-barra" }, [esci, ui.info]), ui.punti, ui.centro, ui.vas, ui.avviso]);
    tingi(ui, null, true);
    s._contenuto.appendChild(ui.scena);
    t.mostra(s);
    return ui;
  }

  function aggiorna(ui, vm, cb) {
    if (vm.colpi) vm.colpi = vm.colpi.filter(function (c) { return c && MALUS[c.m]; });   // (🪞 un potere che non c'è più, da chi ha ancora l'app di prima)
    ui.vm = vm; ui.cb = cb;
    var io = null; vm.players.forEach(function (p) { if (p.id === cb.myId) io = p; });
    ui.guardo = !io || io.via;
    ui.aspetto = (vm.prossimi || []).some(function (p) { return p.id === cb.myId; });
    if (MIA.partita !== vm.partita) { MIA = { mano: [], tutte: [], per: 0, chi: null, colpiti: [], giro: 0, partita: vm.partita }; ui.selP = null; }
    ui.fine = Date.now() + (vm.resta || 0);
    // la riga in alto (5 dic 2026: la domanda la dice già la riga della categoria, «Domanda 1 di 3»; «Guardi» la targhetta di chi guarda col link)
    var inSm = vm.passo === "smIntro" || vm.passo === "smista" || vm.passo === "smRis";   // 🔀
    var inAb = vm.passo === "abIntro" || vm.passo === "abbina" || vm.passo === "abRis";   // 🔗
    var base = inSm ? "🔀 Sfida a sorpresa" : inAb ? "🔗 Sfida a sorpresa" : "Categoria " + vm.giro + " di " + vm.giri;
    var info = vm.passo === "ripresa" ? "🔁 Si riprende" : (ui.aspetto ? "✋ Entri alla prossima categoria · " : ui.guardo && !ui.targa ? "👀 Guardi · " : "") + base;
    if (ui.info.textContent !== info) ui.info.textContent = info;
    chips(ui, vm, cb);
    var vista = vm.passo === "ripresa" ? "attesa" : (vm.passo === "voto" || vm.passo === "scelta") ? "voto" : vm.passo === "argomento" ? "arg" : vm.passo === "poteri" ? "pot" : inSm ? "sm" : inAb ? "ab" : "dom";
    if (ui.vista !== vista) {
      ui.vista = vista; ui.scena.setAttribute("data-v", vista);
      ui.vVoto.box.classList.toggle("on", vista === "voto");
      ui.vArg.box.classList.toggle("on", vista === "arg");
      ui.vDom.box.classList.toggle("on", vista === "dom");
      ui.vPot.box.classList.toggle("on", vista === "pot");
      ui.vSm.box.classList.toggle("on", vista === "sm");
      ui.vAb.box.classList.toggle("on", vista === "ab");
      ui.vAttesa.box.classList.toggle("on", vista === "attesa");
      if (vista !== "dom" && ui.D) { togliEffetti(ui, ui.D); ui.D = null; }
    }
    // 🎨 la scena: neutra nel voto (finché la luce non ha scelto) e nell'attesa, del colore della categoria nel resto
    var tSm = inSm && vm.sm && temaDi(vm.sm.tema), tAb = inAb && vm.ab && temaAbDi(vm.ab.tema);
    tingi(ui, vista === "attesa" ? null : vista === "voto" ? (vm.passo === "scelta" && ui.vVoto.vinto && ui.vVoto.vintoId ? argDi(ui.vVoto.vintoId) : null) : vista === "sm" ? (tSm ? { id: "sm-" + tSm.id, colore: tSm.colore || "#ff9a4a", em: tSm.em, icona: tSm.icona } : null) : vista === "ab" ? (tAb ? { id: "ab-" + tAb.id, colore: tAb.colore || "#4fd8ff", em: tAb.em, icona: tAb.icona } : null) : argDi(vm.cat));
    if (vista === "voto") aggiornaVoto(ui, vm, cb);
    else if (vista === "arg") aggiornaArg(ui, vm);
    else if (vista === "dom") aggiornaDom(ui, vm, cb);
    else if (vista === "pot") aggiornaPot(ui, vm, cb);
    else if (vista === "sm") aggiornaSm(ui, vm, cb);
    else if (vista === "ab") aggiornaAb(ui, vm, cb);
    else attesaRipresa(ui, vm);
    vassoio(ui);
    if (ui.guardo && !ui.targa && !ui.faccine) { ui.faccine = ui.t.faccine(); if (ui.faccine) ui.scena.insertBefore(ui.faccine, ui.avviso); }
    if (ui.faccine) ui.faccine.style.display = ui.guardo ? "" : "none";
    avviaLoop(ui);
  }

  // ----- i punteggi in alto: nome, punti, ✓ chi ha votato o risposto, i malus ricevuti in questa domanda -----
  function chips(ui, vm, cb) {
    ui.punti.classList.toggle("tanti", vm.players.length > 6);
    ui.punti.classList.toggle("guardo", !!ui.guardo);   // 👀 chi guarda vede la ✓ di chi ha già risposto (mai cosa: le risposte solo al risultato)
    var kc = vm.dom ? vm.dom.k : "";
    var scriveOra = vm.passo === "domanda" && vm.dom && (!ui.D || ui.D.k !== vm.dom.k || ui.D.scrive);   // ✍️ mentre si scrive la domanda i poteri non si vedono
    var fatti = vm.passo === "domanda" ? (vm.risposto || []) : vm.passo === "voto" ? Object.keys(vm.voti || {}) : vm.passo === "poteri" ? (vm.tirato || []).concat(vm.passa || []) :
      vm.passo === "smista" && vm.sm ? Object.keys(vm.sm.r || {}).filter(function (id) { return vm.sm.r[id].indexOf(".") < 0; }) :
      vm.passo === "abbina" && vm.ab ? Object.keys(vm.ab.r || {}).filter(function (id) { return vm.ab.r[id].indexOf(".") < 0; }) : [];   // (🔗 chi ha unito tutte le coppie)   // (🔀 chi ha smistato tutte le sue parole)
    // 👀 al risultato i punti in alto cambiano solo quando la rivelazione arriva ai punti (prima si vedrebbe chi ha fatto giusto)
    var Dr = ui.D, rivOk = !!(Dr && Dr.riv && Dr.riv.pOk && vm.dom && Dr.k === vm.dom.k && Dr.kRis === Dr.k + "|" + vm.nq);
    var primaDeiPunti = vm.passo === "risultato" && !!vm.ris && !rivOk;
    vm.players.forEach(function (p) {
      var c = ui.chip[p.id];
      if (!c) {
        c = ui.chip[p.id] = { box: ui.el("div", { class: "quiz-chip" }), mal: ui.el("span", { class: "mal" }), ok: ui.el("i", { class: "ok", text: "✓" }), nome: ui.el("span", { class: "nm" }), pt: ui.el("b"), bolla: ui.el("span", { class: "quiz-bolla" }), km: null, kb: null };
        c.box.appendChild(c.ok); c.box.appendChild(c.mal); c.box.appendChild(c.nome); c.box.appendChild(c.pt); c.box.appendChild(c.bolla);
        ui.punti.appendChild(c.box);
      }
      var nm = (p.forse ? "📶 " : "") + p.nome;
      if (c.nome.textContent !== nm) c.nome.textContent = nm;
      var punti = primaDeiPunti ? p.punti - (vm.ris.presi[p.id] || 0) : p.punti;
      var pt = fmtN(punti); if (c.pt.textContent !== pt) c.pt.textContent = pt;
      // 👀 (13 dic 2026) per tutto il risultato il numero tiene lo spazio del più lungo tra prima e dopo: quando escono i punti la riga in alto
      //    non va a capo e niente si sposta sotto (prima una riga in più spingeva giù domanda e risposte)
      //    (13 dic 2026 sera) lo spazio non dipende da come è andata (né giusta né sbagliata: niente spoiler) e c'entra anche la bolla «+500» che
      //    sale sopra il numero: prima, col numero corto («0»), la bolla copriva la fine del nome («Sar»). Ai risultati delle sfide lo stesso.
      var sfR0 = vm.passo === "smRis" ? vm.sm && vm.sm.ris : vm.passo === "abRis" ? vm.ab && vm.ab.ris : null, mw = "";
      if (vm.passo === "risultato" && vm.ris) {
        var p0 = p.punti - (vm.ris.presi[p.id] || 0), MX = 600 + PREMIO_VELOCE;   // (il massimo che si vince o si perde a una domanda)
        mw = Math.max(fmtN(p0).length, fmtN(p0 + MX).length, fmtN(p0 - MX).length, conSegno(MX).length + 0.8) + 0.3 + "ch";
      } else if (sfR0) {
        var sx0 = (sfR0.righe || []).filter(function (x) { return x.id === p.id; })[0];
        if (sx0 && sx0.pt) mw = Math.max(fmtN(p.punti).length, conSegno(sx0.pt).length + 0.8) + 0.3 + "ch";
      }
      // (22 dic 2026: la bolla dei punti si toglie finita la rivelazione. Restava «su» e ripartiva da capo quando i punteggi, nascosti nella
      //  schermata dei poteri, tornavano: alla domanda dopo si rivedeva «+380» di prima, sopra i nomi)
      if (vm.passo !== "risultato" && !sfR0) c.bolla.classList.remove("su");
      if (c.pt.style.minWidth !== mw) { c.pt.style.minWidth = mw; c.pt.style.textAlign = mw ? "right" : ""; }
      c.pt.classList.toggle("neg", punti < 0);
      c.box.classList.toggle("io", p.id === cb.myId);
      c.box.classList.toggle("via", !!p.via || !!p.forse);
      c.box.classList.toggle("fatto", fatti.indexOf(p.id) >= 0);
      var miei = scriveOra ? [] : (vm.colpi || []).filter(function (x) { return x.a === p.id; });
      var km = kc + "|" + miei.map(function (x) { return x.m; }).join(",");
      if (c.km !== km) { c.km = km; vuota(c.mal); miei.forEach(function (x) { c.mal.appendChild(icoP(ui.el, x.m)); }); c.box.classList.toggle("colpito", miei.length > 0); }
      // 🔀 ai risultati della sfida: il suo «+700» o «−200»
      var sfR = vm.passo === "smRis" ? vm.sm && vm.sm.ris : vm.passo === "abRis" ? vm.ab && vm.ab.ris : null;   // (🔗 anche l'Abbinamento)
      var smx = sfR && (sfR.righe || []).filter(function (x) { return x.id === p.id; })[0];
      if (smx && smx.pt) {
        var kbs = vm.passo + "|" + vm.partita + "|" + vm.giro;
        if (c.kb !== kbs) {
          c.kb = kbs; c.bolla.textContent = conSegno(smx.pt); c.bolla.classList.toggle("neg", smx.pt < 0);
          c.bolla.style.minWidth = (c.pt.offsetWidth + 4) + "px";
          c.bolla.classList.remove("su"); void c.bolla.offsetWidth; c.bolla.classList.add("su");
        }
      }
      // a risultato: «+420» verde o «−380» rosso che sale
      if (vm.passo === "risultato" && vm.ris && vm.ris.presi[p.id] && !primaDeiPunti) {
        var kb = kc + "|" + vm.nq;
        if (c.kb !== kb) {
          c.kb = kb; var n = vm.ris.presi[p.id];
          c.bolla.textContent = conSegno(n); c.bolla.classList.toggle("neg", n < 0);
          c.bolla.style.minWidth = (c.pt.offsetWidth + 4) + "px";   // (copre tutto il numero dei punti)
          c.bolla.classList.remove("su"); void c.bolla.offsetWidth; c.bolla.classList.add("su");
        }
      }
    });
    Object.keys(ui.chip).forEach(function (id) { if (!vm.players.some(function (p) { return p.id === id; })) { ui.punti.removeChild(ui.chip[id].box); delete ui.chip[id]; } });
  }

  // ----- il VOTO: tre categorie, ognuno tocca la sua (si può cambiare finché c'è tempo) -----
  function vistaVoto(ui) {
    var el = ui.el, box = el("div", { class: "quiz-v quiz-vvoto" });
    var v = { box: box, tit: el("div", { class: "quiz-vtitolo", text: "Che categoria giochiamo?" }), sotto: el("div", { class: "quiz-vsotto" }),
      bar: el("i"), opz: el("div", { class: "quiz-opzs" }), card: [], k: null, kLuce: null, luce: null, lit: -1, vinto: false, mio: null };
    v.barra = el("div", { class: "quiz-vbar" }, [v.bar]);
    [v.tit, v.barra, v.opz, v.sotto].forEach(function (n) { box.appendChild(n); });
    if (window.ResizeObserver) new ResizeObserver(function () { strettoVoto(ui); }).observe(box);   // (anche quando la schermata compare)
    return v;
  }
  function aggiornaVoto(ui, vm, cb) {
    var v = ui.vVoto, k = vm.partita + "|" + vm.giro + "|" + (vm.opz || []).join(",") + "|" + (vm.rip || 0);
    if (v.k !== k) {   // tre carte nuove
      v.k = k; vuota(v.opz); v.card = []; v.kLuce = null; v.luce = null; v.lit = -1; v.vinto = false; v.mio = null;
      (vm.opz || []).forEach(function (id) {
        var a = argDi(id);
        var n = ui.el("b", { class: "n" }), vt = ui.el("span", { class: "vt" });
        var b = ui.el("button", { class: "quiz-opz", onclick: function () {
          if (ui.guardo || !ui.vm || ui.vm.passo !== "voto" || v.mio === id) return;
          v.mio = id; v.mioT = Date.now(); segnaVoto(ui);
          ui.cb.onMossa({ a: "voto", c: id });
          suona("voto");
        } }, [ui.el("span", { class: "tt" }, [ico(ui.el, a.em, a.icona, "", true), ui.el("span", { class: "nm", text: a.nome }), n]), vt]);
        varsCat(b, a.colore);   // (🎨 ogni carta col colore della sua categoria)
        v.opz.appendChild(b); v.card.push({ b: b, n: n, vt: vt, id: id, k: "" });
      });
      v.box.classList.remove("entra"); void v.box.offsetWidth; v.box.classList.add("entra");
      strettoVoto(ui);
    }
    if (vm.voti && vm.voti[cb.myId]) v.mio = vm.voti[cb.myId];
    // chi ha votato cosa (i voti sono a vista)
    v.card.forEach(function (c) {
      var chi = vm.players.filter(function (p) { return !p.via && vm.voti && vm.voti[p.id] === c.id; });
      var n = chi.length ? String(chi.length) : "";
      if (c.n.textContent !== n) c.n.textContent = n;
      // 👥 (21 dic 2026) ogni nome nella sua etichetta, prima il mio; si ridisegna solo la scheda dove è cambiato qualcosa
      chi.sort(function (x, y) { return (y.id === cb.myId) - (x.id === cb.myId); });
      var kn = chi.map(function (p) { return p.id + ":" + p.nome; }).join("|");
      if (c.k !== kn) {
        c.k = kn; vuota(c.vt);
        chi.forEach(function (p) { c.vt.appendChild(ui.el("span", { class: "v" + (p.id === cb.myId ? " io" : ""), text: p.id === cb.myId ? "tu" : p.nome })); });
        nomiVoto(c, ui.el);
      }
      c.b.disabled = ui.guardo || vm.passo !== "voto";
    });
    segnaVoto(ui);
    var sotto = vm.passo === "scelta" ? (vm.luce && vm.luce.seq.length > 1 ? "Pari! Decide la luce…" : "") :
      ui.guardo ? "👀 Votano gli altri" : v.mio ? "Hai votato: puoi cambiare finché c'è tempo" : "Tocca la categoria che vuoi giocare";
    if (v.sotto.textContent !== sotto) v.sotto.textContent = sotto;
    v.barra.style.visibility = vm.passo === "voto" ? "" : "hidden";
    if (vm.passo === "scelta" && vm.luce) {
      var kl = k + "|" + vm.nq;
      if (v.kLuce !== kl) { v.kLuce = kl; v.luce = { seq: vm.luce.seq, dur: vm.luce.dur, t0: Date.now() - Math.max(0, vm.luce.dur - (vm.luce.resta || 0)) }; v.lit = -1; v.vinto = false; }
    }
  }
  // 👥 (21 dic 2026, il proprietario: «quando molte persone scelgono una categoria si bugga graficamente e i nomi e la categoria vanno fuori
  //    scala») la scheda è sempre alta uguale, in 2 come in 10: sotto il nome della categoria due righe per chi l'ha votata. I nomi che non ci
  //    stanno diventano «+3» (quanti sono in tutto lo dice il numero a destra); il mio c'è sempre.
  function nomiVoto(c, el) {
    var vt = c.vt, L = [].filter.call(vt.children, function (x) { return !x.classList.contains("piu"); }), piu = vt.querySelector(".piu");
    if (piu) vt.removeChild(piu);
    L.forEach(function (x) { x.style.display = ""; });
    if (!vt.clientHeight || vt.scrollHeight <= vt.clientHeight + 1) return;
    piu = el("span", { class: "v piu" }); vt.appendChild(piu);
    for (var i = L.length - 1, n = 0; i > 0 && vt.scrollHeight > vt.clientHeight + 1; i--) { L[i].style.display = "none"; piu.textContent = "+" + (++n); }
  }
  // sui telefoni molto bassi (le barre del browser aperte) la riga dei nomi è una sola; se lo schermo cambia misura si rifà tutto
  function strettoVoto(ui) {
    var v = ui.vVoto, b = v.box; if (!b.classList.contains("on")) return;
    // (lo decide l'altezza dello schermo, non quanti si è: in 2 le schede sono alte come in 10; la misura vera è solo la riserva)
    b.classList.toggle("stretta", window.innerHeight < 620);
    if (b.scrollHeight > b.clientHeight + 1) b.classList.add("stretta");
    v.card.forEach(function (c) { nomiVoto(c, ui.el); });
  }
  function segnaVoto(ui) { var v = ui.vVoto; v.card.forEach(function (c) { c.b.classList.toggle("mio", !!v.mio && c.id === v.mio); }); }
  function tempoVoto(ui) {
    var v = ui.vVoto, vm = ui.vm; if (!vm) return false;
    if (vm.passo === "voto") {
      var f = Math.max(0, Math.min(1, (ui.fine - Date.now()) / 8000));
      v.bar.style.transform = "scaleX(" + f.toFixed(4) + ")";
      return f > 0;
    }
    if (vm.passo !== "scelta" || !v.luce || v.vinto) return false;
    var L = v.luce, el = Date.now() - L.t0, n = L.seq.length;
    if (L.dur > 0 && el < L.dur) {
      var i = L.seq[Math.min(n - 1, Math.floor(el / (L.dur / n)))];
      if (i !== v.lit) { v.lit = i; v.card.forEach(function (c, j) { c.b.classList.toggle("luce", j === i); }); if (!ui.guardo) suona("luce"); }
      return true;
    }
    v.vinto = true;
    var w = L.seq[n - 1];
    v.vintoId = v.card[w] ? v.card[w].id : null;
    if (v.vintoId) tingi(ui, argDi(v.vintoId));   // (🎨 la scena prende il colore della categoria che ha vinto)
    v.card.forEach(function (c, j) { c.b.classList.remove("luce"); c.b.classList.toggle("vince", j === w); c.b.classList.toggle("spenta", j !== w); });
    suona("vince");
    return false;
  }

  // ----- l'annuncio della categoria col conto (qui si tirano i malus per la domanda 1) -----
  function vistaArg(ui) {
    var el = ui.el, box = el("div", { class: "quiz-v quiz-varg" });
    var v = { box: box, ico: el("div", { class: "quiz-aico" }), nome: el("div", { class: "quiz-anome" }), dn: el("div", { class: "quiz-adn" }), conto: el("div", { class: "quiz-aconto" }), k: null, ultimo: null };
    box.appendChild(v.ico); box.appendChild(v.nome); box.appendChild(v.dn); box.appendChild(v.conto);
    return v;
  }
  function aggiornaArg(ui, vm) {
    var v = ui.vArg, a = argDi(vm.cat), k = vm.partita + "|" + vm.giro + "|" + (vm.rip || 0) + "|" + ui.guardo;
    if (v.k === k) return;
    v.k = k;
    vuota(v.ico); v.ico.appendChild(ico(ui.el, a.em, a.icona, "", true));
    v.nome.textContent = a.nome; v.box.style.setProperty("--qc", a.colore);
    // (chi gioca ha il vassoio, che dice già dei malus: qui solo «3 domande», 5 dic 2026)
    // ⭐ (6 dic 2026) al posto di «3 domande» la scala delle tre: ⭐ 400 · ⭐⭐ 500 · ⭐⭐⭐ 600 (i poteri hanno la loro schermata: qui non si dice niente)
    vuota(v.dn);
    [1, 2, 3].forEach(function (d) { var c = ui.el("span", { class: "quiz-ascala" }); stelle(ui.el, c, d); c.appendChild(ui.el("b", { text: fmtN(PUNTI_D[d]) })); c.setAttribute("aria-label", NOMI_D[d] + " " + PUNTI_D[d]); v.dn.appendChild(c); });
    v.ultimo = null;
    v.box.classList.remove("entra"); void v.box.offsetWidth; v.box.classList.add("entra");
    if (!ui.guardo) suona("arg");
  }
  function contoArg(ui) {
    var v = ui.vArg, s = Math.max(0, Math.ceil((ui.fine - Date.now()) / 1000));
    if (s !== v.ultimo) { v.ultimo = s; v.conto.textContent = s > 0 ? String(s) : "Via!"; if (!ui.guardo && s > 0 && s <= 3) suona("conto"); }
    return s > 0;
  }

  // ----- la DOMANDA -----
  function vistaDom(ui) {
    var el = ui.el, box = el("div", { class: "quiz-v quiz-vdom" });
    var v = { box: box };
    v.cat = el("span", { class: "quiz-dcat" }); v.lato = el("span", { class: "quiz-dlato" }); v.stelle = el("span", { class: "quiz-dstelle" });
    v.testa = el("div", { class: "quiz-dtesta" }, [v.cat, el("span", { class: "sp" }), v.stelle, v.lato]);
    v.colpi = el("div", { class: "quiz-colpi" });
    // ✍️ la domanda che si scrive: la parte scritta e il resto invisibile (occupa già il suo posto: il riquadro ha subito l'altezza giusta)
    v.qa = el("span"); v.qb = el("span", { class: "qb" });
    v.qtx = el("span", { class: "tx" }, [v.qa, v.qb]);
    v.q = el("div", { class: "quiz-q" }, [v.qtx]);
    // 🪙 (5 dic 2026 sera, il proprietario: «non voglio la lineetta, voglio il 500 che parte e scorre»): il numero d'oro grande, fermo a 500,
    //    poi giù a passi di 10 come dice valore(); con la Fretta rosso e di corsa; quando rispondi si ferma col ✓; sopra i malus (si legge sempre)
    v.pt = el("span", { class: "quiz-pt" }); v.rok = el("span", { class: "quiz-rok", text: "✓" });
    v.riga = el("div", { class: "quiz-riga" }, [icoP(el, "fretta", "quiz-rfr"), v.rok, v.pt, el("span", { class: "quiz-ptu", text: "punti" })]);
    v.esito = el("div", { class: "quiz-esito" });
    v.tiri = el("div", { class: "quiz-tiri" });
    v.risp = el("div", { class: "quiz-risp" });
    v.btn = []; v.tx = []; v.chi = [];
    for (var i = 0; i < 4; i++) (function (i) {
      var tx = el("span", { class: "tx" }), chi = el("span", { class: "quiz-chi" });
      var b = el("button", { class: "quiz-r", onclick: function () { rispondi(ui, i); } }, [tx, chi]);
      v.btn.push(b); v.tx.push(tx); v.chi.push(chi); v.risp.appendChild(b);
    })(i);
    v.fx = el("div", { class: "quiz-fx" });   // le bombe e il fumo: sopra a tutto
    [v.testa, v.colpi, v.q, v.riga, v.esito, v.tiri, v.risp, v.fx].forEach(function (n) { box.appendChild(n); });
    // 💣 le bombe si prendono quando il dito scende (in cattura: prima della melma, del ghiaccio e delle risposte); 🔦 il buio segue il dito
    box.addEventListener("pointerdown", function (e) { if (!colpoBomba(ui, e)) buioGiu(ui, e); }, true);
    box.addEventListener("pointermove", function (e) { buioMuovi(ui, e); }, true);
    box.addEventListener("pointerup", function (e) { buioSu(ui, e); }, true);
    box.addEventListener("pointercancel", function (e) { buioSu(ui, e, true); }, true);
    // se lo schermo cambia misura a metà domanda (la barra del browser che sparisce, il telefono girato) si rimisura tutto
    if (window.ResizeObserver) new ResizeObserver(function () { rimisura(ui); }).observe(box);
    return v;
  }
  function aggiornaDom(ui, vm, cb) {
    var v = ui.vDom; if (!vm.dom) return;
    var D = ui.D;
    if (!D || D.k !== vm.dom.k) {   // una domanda nuova: si prepara una volta
      if (D) togliEffetti(ui, D);
      var miei = vm.passo === "domanda" && !ui.guardo ? (vm.colpi || []).filter(function (c) { return c.a === cb.myId; }) : [];
      var tipi = {}; miei.forEach(function (c) { tipi[c.m] = c; });
      var T = tDom(vm.T || T_BASE, vm.dom.d), fr = !!tipi.fretta;   // ⭐ i tempi e il valore del suo livello (un host con l'app di prima: media)
      // ✍️ quando ha cominciato a scriversi e quando escono le risposte, sull'orologio di chi tiene la partita (un host con l'app di prima: subito)
      var esce = vm.esce > 0 ? +vm.esce : oraH(cb) - (vm.dopo || 0), h0 = vm.h0 > 0 && vm.h0 <= esce ? +vm.h0 : esce;
      D = ui.D = { k: vm.dom.k, r: vm.dom.r.slice(), q: vm.dom.q, tipi: tipi, miei: miei, h0: h0, esce: esce, scrive: true, pronto: false, nScr: -1, tick: 0, T: T, fretta: fr, lim: limDi(T, fr),
        risposto: null, ms: 0, scaduto: false, pos: [0, 1, 2, 3], giostraN: 0, gelo: null, melma: null, bombe: null, fumo: null, morsi: null, buio: null, fanta: null, blocco: 0, kRis: null, ultimoPt: null, ultimoLato: null };
      var a = argDi(vm.cat);
      vuota(v.cat); v.cat.appendChild(ico(ui.el, a.em, a.icona)); v.cat.appendChild(ui.el("span", { text: a.nome }));
      v.box.style.setProperty("--qc", a.colore);
      v.qa.textContent = ""; v.qb.textContent = vm.dom.q;   // (la domanda è sempre pulita: il tarlo morde solo le risposte)
      v.box.classList.add("scrive");
      v.btn.forEach(function (b, i) {
        b.className = "quiz-r"; b.disabled = false; b.style.order = i;
        v.tx[i].textContent = D.r[i]; v.tx[i].className = "tx";   // (🐛 il tarlo non cambia le lettere: ci mette sopra i morsi, mettiMorsi)
        v.chi[i].textContent = "";
      });
      v.risp.className = "quiz-risp" + (ui.guardo ? " guardo" : "");
      v.box.classList.remove("ris", "stretta", "strettissima", "ra", "rb", "rc", "rd");
      v.riga.className = "quiz-riga" + (fr ? " fretta" : ""); D.liv = ""; D.corre = false;
      v.pt.textContent = fmtN(T.max);
      stelle(ui.el, v.stelle, T.d); v.stelle.setAttribute("aria-label", NOMI_D[T.d]);
      vuota(v.tiri); v.esito.textContent = "";
      // chi mi ha colpito, coi nomi: «🟢 Melma · Paky» (il posto c'è da subito, così la domanda non si sposta; si vede quando escono le risposte)
      vuota(v.colpi);
      if (ui.guardo && vm.passo === "domanda") tiriGuarda(ui, vm).forEach(function (n) { v.colpi.appendChild(n); });
      else miei.forEach(function (c) {
        v.colpi.appendChild(ui.el("span", { class: "quiz-colpo" }, [icoP(ui.el, c.m), ui.el("span", { text: MALUS[c.m].nome + " da " + nomeIn(vm, c.da, cb.myId) })]));
      });
      v.colpi.classList.toggle("guarda", !!ui.guardo);
      v.colpi.classList.toggle("on", v.colpi.childNodes.length > 0);
      scriviDom(ui);   // ✍️ subito la parte già scritta (chi arriva tardi o ricarica la vede già scritta)
      requestAnimationFrame(function () {
        if (ui.D !== D) return;
        adattaDom(ui);
        D.misW = v.box.clientWidth; D.misH = v.box.clientHeight;
        D.pronto = true; scriviDom(ui);   // (se il momento è già passato le risposte escono adesso, coi malus)
      });
    }
    else if (D.scrive && D.pronto) scriviDom(ui);
    if (vm.passo === "risultato" && vm.ris) mostraRisultato(ui, vm, cb);
  }
  // ✍️ la domanda che si scrive: ogni carattere al suo momento (a ogni fotogramma), un tic leggero ogni 4 lettere; al momento giusto
  //    escono le risposte. Chi arriva in ritardo (più di 0,4 s) le trova già fuori, senza animazione né suoni.
  function scriviDom(ui) {
    var D = ui.D, v = ui.vDom, vm = ui.vm; if (!D || !D.scrive || !vm) return;
    var ora = oraH(ui.cb), L = D.q.length;
    if (D.pronto && (ora >= D.esce || vm.passo !== "domanda")) return esciRisposte(ui, vm.passo === "domanda" && ora - D.esce < 400);
    var per = L ? (D.esce - D.h0) / L : 0, n = per > 0 ? Math.max(0, Math.min(L, Math.floor((ora - D.h0) / per))) : L;
    if (n === D.nScr) return;
    if (D.nScr < 0) D.tick = n;   // (la prima volta: niente tic per le lettere già scritte)
    else if (n >= D.tick + 4 && !ui.guardo) { D.tick = n; suona("scrivi"); }
    D.nScr = n; v.qa.textContent = D.q.slice(0, n); v.qb.textContent = D.q.slice(n);
  }
  function esciRisposte(ui, anima) {
    var D = ui.D, v = ui.vDom, vm = ui.vm, cb = ui.cb; if (!D || !D.scrive) return;
    D.scrive = false; D.nScr = D.q.length;
    v.qa.textContent = D.q; v.qb.textContent = "";
    v.box.classList.remove("scrive");
    chips(ui, vm, cb);   // (i poteri sui punteggi escono con le risposte)
    var inDom = vm.passo === "domanda", miei = D.miei;
    // (👀 chi guarda: chi ha tirato cosa a chi sta nella riga dei poteri sopra la domanda, per tutta la domanda: aggiornaDom, tiriGuarda)
    v.colpi.classList.toggle("on", inDom && v.colpi.childNodes.length > 0);
    // dopo una ricarica il mio telefono non sa quale avevo toccato: la risposta c'è già (e niente malus)
    var giaRisposto = inDom && !ui.guardo && (vm.risposto || []).indexOf(cb.myId) >= 0;
    if (giaRisposto && D.risposto == null) { D.risposto = -1; chiudi(ui); v.riga.classList.add("preso"); v.pt.textContent = ""; }
    if (inDom && !ui.guardo && !giaRisposto && anima) suona("tac");
    // i malus si mettono coi riquadri già al loro posto (le misure giuste), poi i riquadri si accendono uno dopo l'altro (il riquadro solo
    //   opacità: così i malus, i morsi e il ghiaccio restano esattamente sopra le loro scritte)
    adattaDom(ui); D.misW = v.box.clientWidth; D.misH = v.box.clientHeight;   // (le etichette dei colpi sono appena comparse: si rimisura prima dei malus)
    if (inDom && miei.length && !giaRisposto && !ui.guardo) {
      // (chi e cosa lo dicono già le etichette sopra la domanda: qui solo il colpo; niente emoji del telefono, sui telefoni vecchi certe non ci sono)
      //  💥 (6 dic 2026) dopo adattaDom: l'avviso si mette sulla riga della categoria, coi posti già giusti (posAvviso)
      avviso(miei.length === 1 ? "💥 Ti hanno colpito!" : "💥 Ti hanno colpito " + miei.length + " volte!");
      setTimeout(function () { if (ui.D === D) { suona("colpo"); vibra([60, 40, 60]); } }, anima ? 140 : 0);
    }
    if (inDom && !ui.guardo && D.risposto == null) mettiEffetti(ui);
    if (anima && v.btn[0].animate) {
      v.btn.forEach(function (b, i) {
        var o = { duration: 190, delay: (D.pos[i] || 0) * 45, easing: "cubic-bezier(.2,.8,.3,1)", fill: "backwards" };
        b.animate([{ opacity: 0.16 }, { opacity: 1 }], o);
        if (v.tx[i].animate) v.tx[i].animate([{ opacity: 0 }, { opacity: 1 }], o);
      });
      // (la melma NO: c'è già piena, se no per un attimo si leggerebbero le risposte sotto)
      if (v.fx.animate) v.fx.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 120, fill: "backwards" });
      v.riga.animate([{ opacity: 0, transform: "scale(.7)" }, { opacity: 1, transform: "none" }], { duration: 230, easing: "cubic-bezier(.2,.9,.3,1.25)" });
    }
  }
  function adattaDom(ui) {
    var b = ui.vDom.box; if (!b.classList.contains("on")) return;
    b.classList.remove("stretta", "strettissima", "ra", "rb", "rc", "rd");
    if (b.scrollHeight > b.clientHeight + 4) { b.classList.add("stretta"); if (b.scrollHeight > b.clientHeight + 4) { b.classList.remove("stretta"); b.classList.add("strettissima"); } }
    if (b.classList.contains("ris")) adattaRis(ui);
  }
  // 👀 (6 dic 2026, il proprietario: dal secondo giro l ospite non vedeva più cosa aveva scelto lui) al risultato i nomi sulle risposte
  //   devono vedersi SEMPRE interi: il riquadro della risposta taglia quello che non ci sta, e dal secondo giro la riga di chi ha tirato
  //   cosa a chi toglie spazio. Se un nome non ci sta: le risposte si dividono lo spazio secondo quello che hanno dentro (ra), poi
  //   scritte e gettoni più piccoli (rb), poi via la riga dei tiri e la domanda più piccola (rc), poi i nomi senza gettone (rd). Si
  //   misura all inizio del risultato, quando i nomi ci sono già ma nascosti: durante la rivelazione niente si sposta.
  var LIV_RIS = ["ra", "rb", "rc", "rd"];
  function risTaglia(ui) {
    var v = ui.vDom, b = v.box;
    if (b.scrollHeight > b.clientHeight + 2 || v.risp.scrollHeight > v.risp.clientHeight + 2) return true;
    return v.btn.some(function (x, i) {
      var c = v.chi[i]; if (!c.firstChild) return false;
      var cs = getComputedStyle(x), dentro = x.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      return v.tx[i].offsetHeight + c.offsetHeight + 2 > dentro + 1 || c.scrollWidth > c.clientWidth + 1;
    });
  }
  function adattaRis(ui) {
    var b = ui.vDom.box;
    for (var k = 0; k < LIV_RIS.length && risTaglia(ui); k++) b.classList.add(LIV_RIS[k]);
  }
  // lo schermo ha cambiato misura: le scritte si rifanno, le chiazze di melma tornano sopra i loro riquadri, le bombe restano dentro
  function rimisura(ui) {
    var D = ui.D, v = ui.vDom; if (!D || !v.box.classList.contains("on")) return;
    var W = v.box.clientWidth, Hh = v.box.clientHeight;
    if (!W || (D.misW === W && D.misH === Hh)) return;
    D.misW = W; D.misH = Hh;
    var M = D.melma;   // (le gocce escono sotto il riquadro: mentre si misura non ci sono)
    if (M) M.ch.forEach(function (K) { K.box.style.display = "none"; });
    adattaDom(ui);
    if (M) { M.ch.forEach(function (K) { K.box.style.display = ""; }); posMelma(ui); }
    if (D.bombe) D.bombe.Z = zonaBombe(ui);
    if (D.morsi) mettiMorsi(ui, true);   // (i morsi tornano sulle loro lettere, senza il crunch)
    if (D.buio) posBuio(ui);
    if (D.fumo) { var Zf = zonaBombe(ui), fs = D.fumo.el.style; fs.left = Zf.x0 + "px"; fs.top = Zf.y0 + "px"; fs.width = (Zf.x1 - Zf.x0) + "px"; fs.height = (Zf.y1 - Zf.y0) + "px"; }
  }
  function mettiEffetti(ui) {
    var D = ui.D; if (!D) return;
    if (D.tipi.ghiaccio) mettiGhiaccio(ui);
    if (D.tipi.melma) mettiMelma(ui);
    if (D.tipi.buio) mettiBuio(ui);   // (prima delle bombe: le bombe si vedono sopra il buio)
    if (D.tipi.bombe) mettiBombe(ui);
    if (D.tipi.tarlo) mettiMorsi(ui);
    if (D.tipi.fantasma) mettiFantasma(ui);
  }
  function tempoDom(ui) {
    var D = ui.D, v = ui.vDom, vm = ui.vm; if (!D || !vm) return false;
    if (vm.passo === "risultato") {   // (dopo il risultato vengono i poteri: niente conto alla domanda dopo)
      var lato = vm.nd < DOM_GIRO ? "Domanda " + vm.nd + " di " + DOM_GIRO : vm.giro >= vm.giri ? "Ultima domanda" : "Fine categoria";
      if (lato !== D.ultimoLato) { D.ultimoLato = lato; v.lato.textContent = lato; }
      return rivela(ui);   // 👀 i passi della rivelazione
    }
    if (vm.passo !== "domanda") return false;
    var ora = Date.now(), dt = D.ultimoT ? Math.min(60, ora - D.ultimoT) : 16; D.ultimoT = ora;
    var lato2 = "Domanda " + vm.nd + " di " + DOM_GIRO; if (lato2 !== D.ultimoLato) { D.ultimoLato = lato2; v.lato.textContent = lato2; }
    if (D.scrive) { scriviDom(ui); if (D.scrive) return true; }   // ✍️ la domanda si sta scrivendo: niente 500, niente malus
    var el = oraH(ui.cb) - D.esce;   // (dall'uscita delle risposte, sull'orologio di chi tiene la partita)
    var f = D.fretta ? D.T.fermoF : D.T.fermo, sc = D.fretta ? D.T.scendeF : D.T.scende;
    if (D.risposto == null && !D.scaduto) {   // (si cambia solo il numero, e i colori quando passa una soglia)
      var pt = valore(el, D.T, D.fretta);
      if (pt !== D.ultimoPt) {
        D.ultimoPt = pt; v.pt.textContent = fmtN(pt);
        var mn = minimo(D.T), fr = (pt - mn) / Math.max(1, D.T.max - mn);   // (½ con la metà: la strada che resta tra il pieno e la metà)
        var liv = fr >= 0.6 ? "" : fr >= 0.24 ? "medio" : "basso";   // (come prima con 500: 300 e 120)
        if (liv !== D.liv) { D.liv = liv; v.riga.classList.toggle("medio", liv === "medio"); v.riga.classList.toggle("basso", liv === "basso"); }
      }
      var corre = el > f && pt > minimo(D.T);
      if (corre !== D.corre) { D.corre = corre; v.riga.classList.toggle("corre", corre); }
      if (el >= D.lim) {
        D.scaduto = true; v.riga.classList.remove("corre"); v.riga.classList.add("zero"); v.pt.textContent = minimo(D.T) ? "−" + fmtN(minimo(D.T)) : "0";   // (½ tempo scaduto: quanto perde chi non ha risposto)
        if (!ui.guardo) { chiudi(ui); togliEffetti(ui, D); }
      }
    }
    if (D.tipi.giostra && D.risposto == null && !D.scaduto && el >= GIOSTRA_OGNI * (D.giostraN + 1)) giostra(ui);
    if (D.bombe && !D.scaduto && D.risposto == null) muoviBombe(ui, dt);
    if (D.fanta && !D.scaduto && D.risposto == null) passoFantasma(ui, el);
    if (D.fumo && ora >= D.fumo.fine) togliFumo(ui);
    return !D.scaduto || !!D.fumo;
  }
  function chiudi(ui) { ui.vDom.risp.classList.add("chiuse"); ui.vDom.btn.forEach(function (b) { b.disabled = true; }); }
  function rispondi(ui, i) {
    var D = ui.D, v = ui.vDom;
    if (!D || D.scrive || D.risposto != null || ui.guardo || !ui.vm || ui.vm.passo !== "domanda") return;   // (✍️ prima che escano le risposte niente)
    var ora = Date.now(), el = oraH(ui.cb) - D.esce;
    if (el < 0 || el > D.lim) return;
    // un malus non fa MAI toccare una risposta per sbaglio: col fumo, col ghiaccio o un attimo dopo un cambio niente risposte
    if (D.fumo || ora < D.blocco || (D.gelo && D.gelo[i] && D.gelo[i].n > 0)) return;
    if (D.buio) { var tc = D.buio.tocco; D.buio.tocco = false; if (!tc) return; }   // 🔦 col buio risponde solo il tocco secco (il dito che cerca non risponde)
    D.risposto = i; D.ms = el; D.rispT = Date.now();
    v.btn[i].classList.add("scelta"); chiudi(ui);
    v.pt.textContent = fmtN(valore(el, D.T, D.fretta)); v.riga.classList.remove("corre"); v.riga.classList.add("preso");   // (si ferma sul valore preso)
    togliEffetti(ui, D);
    ui.cb.onMossa({ a: "risp", k: D.k, i: i, ms: Math.round(el) });
    suona("tocco");
  }
  // 🧊 il ghiaccio (5 dic 2026 sera, il proprietario: «solo i rettangoli delle domande devono avere il ghiaccio»): una lastra DENTRO ogni
  //   riquadro delle risposte (niente sopra il resto dello schermo); ognuna si rompe con 4 tocchi, solo quella che tocchi (le altre restano
  //   chiuse, ognuna col suo conto), poi si risponde. I tocchi li prende la lastra, mai la risposta (anche il click dopo il tocco si ferma lì).
  //   Dal 5 dic 2026 sera (il proprietario: «il ghiaccio deve coprire un po' la risposta, non essere così visibile») la lastra COPRE:
  //   ghiaccio smerigliato fitto e la scritta sotto sfocata (classe «gelo» sul riquadro), si intuisce la forma delle parole ma non si legge.
  //   Ferma non si muove niente; a ogni tocco il colpo (un lampo dove tocchi e la lastra che trema) e le crepe; alla rottura i cocci
  //   cadono e svaniscono dentro il riquadro (solo spostamenti e dissolvenze) e la scritta torna nitida.
  //   ❄️ A PASSI (8 dic 2026, il proprietario: «appena messo il ghiaccio renda illeggibile quasi tutte le risposte. Con un colpo più o meno
  //   riesce a leggere qualcosina. Quando manca l'ultimo colpo da dare, la parola comunque deve essere leggibile, sfocata ma leggibile»):
  //   lo smeriglio sta in un velo suo (.quiz-gvel) che a ogni colpo si fa più chiaro (solo opacity), e la scritta sotto è un po' meno
  //   sfocata (classi g0-g3 sul riquadro: la sfocatura cambia una volta per colpo, non si anima). Uguale su ogni telefono (solo CSS).
  var COCCI = [   // i pezzi della lastra (in % del riquadro) intorno al punto della rottura
    [[0, 0], [38, 0], [46, 52], [0, 40]], [[38, 0], [72, 0], [46, 52]], [[72, 0], [100, 0], [100, 45], [46, 52]],
    [[100, 45], [100, 100], [64, 100], [46, 52]], [[64, 100], [28, 100], [46, 52]], [[28, 100], [0, 100], [0, 40], [46, 52]]];
  function mettiGhiaccio(ui) {
    var D = ui.D, v = ui.vDom, el = ui.el;
    D.gelo = v.btn.map(function (b, i) {
      var badge = el("span", { class: "quiz-gb" }, [icoP(el, "ghiaccio"), el("b", { text: "4" })]);
      var lampo = el("span", { class: "quiz-gfl" });
      var g = el("div", { class: "quiz-ghiaccio c0", "data-i": String(i) }, [el("span", { class: "quiz-gvel" }), lampo, badge]);
      g.addEventListener("pointerdown", function (e) { e.preventDefault(); e.stopPropagation(); colpoGhiaccio(ui, i, e.clientX, e.clientY); });
      g.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); });
      b.appendChild(g); b.classList.add("gelo", "g0");
      return { el: g, bt: b, fl: lampo, b: badge.querySelector("b") || badge, n: 4, cz: null };
    });
  }
  function colpoGhiaccio(ui, i, x, y) {
    var D = ui.D, G = D && D.gelo && D.gelo[i]; if (!G || G.n <= 0 || D.fumo || D.risposto != null) return;
    G.n--;
    suona(G.n > 0 ? "crack" : "rompi"); vibra(12);
    if (G.n <= 0) {
      cocciGhiaccio(ui, G, x, y);
      G.el.className = "quiz-ghiaccio rotto"; G.bt.classList.remove("gelo", "g0", "g1", "g2", "g3");
      var tx = G.bt.querySelector(".tx"); if (tx && tx.animate) tx.animate([{ opacity: 0.35 }, { opacity: 1 }], { duration: 320, easing: "ease-out" });
      D.blocco = Date.now() + 320;   // il tocco che lo rompe non diventa una risposta
      setTimeout(function () { if (G.el.parentNode) G.el.parentNode.removeChild(G.el); }, 60);
      return;
    }
    G.el.className = "quiz-ghiaccio c" + (4 - G.n);
    G.bt.classList.remove("g0", "g1", "g2", "g3"); G.bt.classList.add("g" + (4 - G.n));   // ❄️ la scritta un po' meno sfocata a ogni colpo
    if (G.b) G.b.textContent = String(G.n);
    // il colpo: un lampo bianco dove tocchi, che svanisce
    var r = G.el.getBoundingClientRect();
    var px = x != null && r.width ? Math.max(0, Math.min(100, (x - r.left) / r.width * 100)) : 50, py = y != null && r.height ? Math.max(0, Math.min(100, (y - r.top) / r.height * 100)) : 50;
    G.fl.style.setProperty("--x", px.toFixed(1) + "%"); G.fl.style.setProperty("--y", py.toFixed(1) + "%");
    if (G.fl.animate) G.fl.animate([{ opacity: 0.9 }, { opacity: 0 }], { duration: 260, easing: "ease-out" });
  }
  // i cocci: sei pezzi della lastra (stessa tinta, ognuno ritagliato fermo) che si staccano, cadono e svaniscono DENTRO il riquadro
  function cocciGhiaccio(ui, G, x, y) {
    var el = ui.el, wrap = el("div", { class: "quiz-gcocci" });
    COCCI.forEach(function (p, k) {
      var cx = 0, cy = 0; p.forEach(function (q) { cx += q[0]; cy += q[1]; }); cx /= p.length; cy /= p.length;
      var pz = el("i", { class: "quiz-gpz" });
      pz.style.clipPath = "polygon(" + p.map(function (q) { return q[0] + "% " + q[1] + "%"; }).join(",") + ")";
      pz.style.transformOrigin = cx.toFixed(1) + "% " + cy.toFixed(1) + "%";
      wrap.appendChild(pz);
      if (pz.animate) {
        var dx = (cx - 46) * 0.28, rot = (k % 2 ? 1 : -1) * (8 + k * 3);
        pz.animate([{ transform: "none", opacity: 1 }, { transform: "translate(" + dx.toFixed(1) + "px," + (34 + k * 4) + "px) rotate(" + rot + "deg)", opacity: 0 }],
          { duration: 480 + k * 25, easing: "cubic-bezier(.45,0,.85,.55)", fill: "forwards" });
      }
    });
    G.bt.appendChild(wrap); G.cz = wrap;
    setTimeout(function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); if (G.cz === wrap) G.cz = null; }, 700);
  }
  // 🐛 il tarlo (5 dic 2026 sera, il proprietario: «non riusciamo a mettere tipo una spaccatura in mezzo alla parola, che magari una
  //   sola spaccatura ti spezza 2 lettere, però non del tutto… fai tipo 2 tarli per risposta… a seconda della lunghezza»): le lettere
  //   restano scritte; sopra ci sono i MORSI, buchi irregolari col bordo di legno scuro e qualche briciola, ognuno a cavallo di 2 lettere
  //   della stessa parola, che restano mezze visibili (la parte di fuori e quella sopra o sotto). 1 morso fino a 6 lettere, 2 fino a 16,
  //   3 oltre; mai sulla prima lettera della risposta, mai due attaccati, mai una parola coperta tutta. Dove cadono lo decide il seme
  //   (uguale su tutti i telefoni). Ognuno arriva col suo «crunch» (il tarlo spunta dal buco e rientra: spostamenti e dissolvenze), poi
  //   fermo, sempre quelli. I morsi non prendono il dito (pointer-events:none): toccarli è toccare la risposta.
  var LETTERA = /[A-Za-zÀ-ÿ0-9]/;
  function quantiMorsi(s) { var n = (String(s).match(/[A-Za-zÀ-ÿ0-9]/g) || []).length; return n <= 6 ? 1 : n <= 16 ? 2 : 3; }
  function postiMorsi(s, seme) {
    var parole = [], w = null, cand = [];
    for (var i = 0; i < s.length; i++) { if (LETTERA.test(s[i])) { if (!w) { w = { a: i, b: i }; parole.push(w); } w.b = i; } else w = null; }
    // le coppie di lettere (j, j+1) della stessa parola da almeno 3 lettere; mai la prima della risposta; nelle parole lunghe mai la prima della parola
    parole.forEach(function (p) { var n = p.b - p.a + 1; if (n < 3) return; for (var j = Math.max(1, p.a + (n >= 4 ? 1 : 0)); j < p.b; j++) cand.push(j); });
    var n = Math.min(quantiMorsi(s), cand.length), r = rndDa(seme), scelti = [];
    for (var k = 0; k < n; k++) {   // uno in ogni pezzo della risposta, mai attaccati (almeno una lettera intera in mezzo)
      var pezzo = cand.slice(Math.floor(cand.length * k / n), Math.floor(cand.length * (k + 1) / n)).filter(function (j) { return scelti.every(function (x) { return Math.abs(x - j) >= 3; }); });
      if (pezzo.length) scelti.push(pezzo[Math.floor(r() * pezzo.length)]);
    }
    return scelti;
  }
  // 🐛 un buco mangiato (fatto di numeri): il bordo seghettato dai denti del tarlo, sottile e di legno chiaro; dentro scuro ma trasparente
  //   (6 dic 2026, il Cervello: «le lettere sotto si intravedono a metà»), più scuro verso il fondo, e qualche briciola intorno
  function svgMorso(r) {
    var k, pt = function (a, R) { return (50 + Math.cos(a) * R).toFixed(1) + " " + (50 + Math.sin(a) * R).toFixed(1); };
    var o = [], n = 18, a0 = r() * 6.3;
    for (k = 0; k < n; k++) o.push(pt(a0 + k / n * Math.PI * 2, (k % 2 ? 41 : 48) * (0.92 + r() * 0.1)));   // il bordo seghettato
    var b = [], m = 10;
    for (k = 0; k < m; k++) b.push(pt(a0 + k / m * Math.PI * 2, 27 * (0.82 + r() * 0.26)));
    var c = [];
    for (k = 0; k < m; k++) c.push(pt(a0 + (k + 0.5) / m * Math.PI * 2, 13 * (0.8 + r() * 0.35)));
    var br = "";
    for (k = 0; k < 4; k++) { var a2 = (k / 4 + r() * 0.18) * Math.PI * 2, R = 56 + r() * 8, z = 4 + r() * 3.5;
      br += "<path d=\"M" + pt(a2, R + z) + "L" + pt(a2 + z / R * 1.4, R - z * 0.6) + "L" + pt(a2 - z / R * 1.4, R - z * 0.4) + "Z\"/>"; }
    return "<svg viewBox=\"0 0 100 100\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><path class=\"o\" d=\"M" + o.join("L") + "Z\"/><path class=\"b\" d=\"M" + b.join("L") +
      "Z\"/><path class=\"f\" d=\"M" + c.join("L") + "Z\"/><g class=\"c\">" + br + "</g></svg>";
  }
  function togliMorsi(D) { if (D && D.morsi) { D.morsi.forEach(function (s) { if (s.parentNode) s.parentNode.removeChild(s); }); D.morsi = null; } }
  function mettiMorsi(ui, subito) {
    var D = ui.D, v = ui.vDom, el = ui.el; if (!D) return;
    togliMorsi(D); D.morsi = [];
    var rg = document.createRange(), dopo = 0;
    v.btn.forEach(function (b, i) {
      var nodo = v.tx[i].firstChild; if (!nodo || nodo.nodeType !== 3) return;
      var s = nodo.data, posti = postiMorsi(s, semeDi(D.k + "|tarlo|" + i + "|" + s)); if (!posti.length) return;
      var strato = el("div", { class: "quiz-morsi" }); b.appendChild(strato); D.morsi.push(strato);
      var rb = strato.getBoundingClientRect(), r = rndDa(semeDi(D.k + "|morsi|" + i)), prec = null;
      rg.setStart(nodo, 0); rg.setEnd(nodo, 1); var p0 = rg.getBoundingClientRect();   // (la prima lettera: un morso non la tocca MAI)
      posti.forEach(function (j) {
        rg.setStart(nodo, j); rg.setEnd(nodo, j + 1); var a = rg.getBoundingClientRect();
        rg.setStart(nodo, j + 1); rg.setEnd(nodo, j + 2); var c = rg.getBoundingClientRect();
        var su = r() < 0.5 ? -1 : 1, forma = svgMorso(r);
        if (!a.width || !c.width || Math.abs(a.top - c.top) > 2) return;   // (le due lettere su due righe: niente morso lì)
        // 🐛 (6 dic 2026, il Cervello: «sembrano anellini sopra le lettere… il morso copre circa 2 lettere per l'altezza della scritta e le
        //    lettere sotto si intravedono a metà»): largo quanto le 2 lettere, alto quanto la scritta; dentro il buco le lettere si intravedono
        var h = Math.max(a.height, c.height) * 1.04, w = Math.max((a.width + c.width) * 1.02, h * 0.72);   // (sulle lettere strette, «ll» o «rr», resta un morso vero)
        var x0 = a.right - rb.left - w / 2;
        if (Math.abs(a.top - p0.top) < 2) x0 = Math.max(x0, p0.right - rb.left + 0.8);   // (sulla riga della prima lettera: il morso si sposta a destra, mai sopra di lei)
        if (prec && Math.abs(prec.top - a.top) < 2 && x0 < prec.right + 3) { var dx = prec.right + 3 - x0; x0 += dx; w -= dx; }   // (mai due morsi attaccati)
        if (x0 + w > rb.width - 1) w = rb.width - 1 - x0;
        if (w < h * 0.45) return;
        prec = { top: a.top, right: x0 + w };
        var m = el("div", { class: "quiz-morso" });
        m.style.left = x0.toFixed(1) + "px"; m.style.top = ((a.top + a.bottom) / 2 - rb.top - h / 2 + su * h * 0.04).toFixed(1) + "px";
        m.style.width = w.toFixed(1) + "px"; m.style.height = h.toFixed(1) + "px";
        m.innerHTML = forma;
        strato.appendChild(m);
        if (subito || !m.animate) return;
        // il crunch: il buco si apre e il tarlo spunta dal buco e rientra (solo transform e opacity)
        var t = ico(el, MALUS.tarlo.f, MALUS.tarlo.e, "quiz-tarlo-su"), th = Math.round(h * 1.25);
        t.style.width = t.style.height = th + "px"; t.style.fontSize = Math.round(th * 0.8) + "px";
        t.style.left = (a.right - rb.left - th / 2).toFixed(1) + "px"; t.style.top = ((a.top + a.bottom) / 2 - rb.top - th / 2).toFixed(1) + "px";
        strato.appendChild(t);
        m.animate([{ transform: "scale(.15)", opacity: 0 }, { transform: "scale(1.18)", opacity: 1, offset: 0.6 }, { transform: "none", opacity: 1 }], { duration: 280, delay: dopo, easing: "ease-out", fill: "backwards" });
        var ta = t.animate([{ transform: "translateY(35%) scale(.6)", opacity: 0 }, { transform: "translateY(-55%) scale(1)", opacity: 1, offset: 0.45 }, { transform: "translateY(-45%) scale(1)", opacity: 1, offset: 0.7 }, { transform: "translateY(30%) scale(.6)", opacity: 0 }],
          { duration: 620, delay: dopo, easing: "ease-in-out", fill: "both" });
        ta.onfinish = function () { if (t.parentNode) t.parentNode.removeChild(t); };
        (function (ms) { setTimeout(function () { if (ui.D === D && D.morsi) suona("morso"); }, ms); })(dopo);
        dopo += 150;
      });
    });
  }
  // 🎠 la giostra (5 dic 2026 sera, il proprietario tramite il Cervello: «il movimento deve essere da giostra»): ogni 2 secondi
  //   (GIOSTRA_OGNI), per tutta la domanda, tutte e 4 le risposte fanno UN passo in giro: ognuna scende di un posto e l'ultima torna in
  //   cima passando DIETRO le altre (più piccola e velata). Solo transform e opacity. Il tocco vale per la risposta che si vede davvero
  //   sotto il dito anche mentre gira (il telefono guarda dove si vede il riquadro, e quella che passa dietro sta sotto le altre); se il
  //   dito si appoggia su una e si alza su un'altra non vale niente: mai una per sbaglio.
  var GIRO_MS = 430;
  function giostra(ui) {
    var D = ui.D, v = ui.vDom;
    D.giostraN++;
    var nuova = D.pos.map(function (p) { return (p + 1) % 4; });
    var prima = v.btn.map(function (b) { return b.getBoundingClientRect().top; });
    D.pos = nuova; v.btn.forEach(function (b, i) { b.style.order = nuova[i]; });
    posMelma(ui, prima);   // le chiazze di melma girano coi loro riquadri
    v.btn.forEach(function (b, i) {
      var dy = prima[i] - b.getBoundingClientRect().top;
      if (!dy || !b.animate) return;
      if (nuova[i] === 0) {   // l'ultima torna in cima dietro le altre
        b.style.zIndex = "1";
        var a = b.animate(giroDietro(dy), { duration: GIRO_MS, easing: "cubic-bezier(.45,.05,.4,1)" });
        a.onfinish = a.oncancel = function () { b.style.zIndex = ""; };
      } else {
        b.style.zIndex = "2";
        var a2 = b.animate([{ transform: "translateY(" + dy + "px)" }, { transform: "none" }], { duration: GIRO_MS, easing: "cubic-bezier(.3,.8,.3,1)" });
        a2.onfinish = a2.oncancel = function () { b.style.zIndex = ""; };
      }
    });
    suona("giostra");
  }
  function giroDietro(dy) {
    return [{ transform: "translateY(" + dy + "px)", opacity: 1 }, { transform: "translateY(" + (dy * 0.82) + "px) scale(.88)", opacity: 0.5, offset: 0.18 },
      { transform: "translateY(" + (dy * 0.18) + "px) scale(.88)", opacity: 0.5, offset: 0.82 }, { transform: "none", opacity: 1 }];
  }
  // 🟢 la melma (5 dic 2026, il proprietario: «non vorrei che la melma coprisse tutto lo schermo… copre solamente i riquadri, così
  //   puoi pulire la parte centrale per vedere subito le risposte»): UNA CHIAZZA PER RISPOSTA, col bordo irregolare e qualche goccia
  //   che cola; la domanda si legge. Si toglie strofinando: quando il centro di un riquadro (dove c'è la scritta) è pulito, quella
  //   chiazza se ne va con lo «splat». Un tocco fermo dove ERA già pulito vale come tocco lì sotto (sul ghiaccio o sulla risposta):
  //   mai un tocco per sbaglio. Le chiazze stanno sopra i riquadri (anche quando la giostra li sposta o lo schermo cambia misura).
  var MELMA = { fuori: 10, gocce: 22, pennello: 24, cella: 9, basta: 0.8 };
  function mettiMelma(ui) {
    var D = ui.D, v = ui.vDom, M = { ch: [] };
    v.btn.forEach(function (b, i) { var K = chiazza(ui, b, i); if (K) M.ch.push(K); });
    if (M.ch.length) D.melma = M;
  }
  function chiazza(ui, b, i) {
    var D = ui.D, v = ui.vDom, bw = b.offsetWidth, bh = b.offsetHeight;
    if (!bw || bh < 20) return null;
    var F = MELMA.fuori, G = MELMA.gocce, W = bw + 2 * F, H = bh + F + G, dpr = Math.min(2, window.devicePixelRatio || 1);
    var box = document.createElement("div"); box.className = "quiz-melma";
    var c = document.createElement("canvas"); c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
    box.appendChild(c);
    var x = c.getContext("2d"); x.scale(dpr, dpr);
    disegnaChiazza(x, F, bw, bh, G, rndDa(semeDi(D.k + "|melma|" + i)));
    // il centro da pulire: dove c'è la scritta (un po' più largo), almeno metà del riquadro per lungo e per largo
    var br = b.getBoundingClientRect(), rg = document.createRange(); rg.selectNodeContents(v.tx[i]);
    var tr = rg.getBoundingClientRect(); if (!tr.width) tr = { left: br.left + bw * 0.25, right: br.left + bw * 0.75, top: br.top + bh * 0.3, bottom: br.top + bh * 0.7 };
    var x0 = Math.max(4, Math.min(tr.left - br.left - 6, bw * 0.25)), x1 = Math.min(bw - 4, Math.max(tr.right - br.left + 6, bw * 0.75));
    var y0 = Math.max(3, Math.min(tr.top - br.top - 3, bh * 0.25)), y1 = Math.min(bh - 3, Math.max(tr.bottom - br.top + 3, bh * 0.75));
    var nx = Math.max(2, Math.ceil((x1 - x0) / MELMA.cella)), ny = Math.max(2, Math.ceil((y1 - y0) / MELMA.cella));
    var K = { i: i, box: box, c: c, x: x, dpr: dpr, bw: bw, bh: bh, F: F, G: G, z: { x0: x0 + F, y0: y0 + F, cw: (x1 - x0) / nx, ch: (y1 - y0) / ny, nx: nx, ny: ny },
      puliti: {}, n: 0, d: null, via: false };
    v.risp.appendChild(box);
    posChiazza(ui, K);
    function pos(e) { var r = box.getBoundingClientRect(); return { x: (e.clientX - r.left) * (bw / (r.width || bw)) + F, y: (e.clientY - r.top) * (bh / (r.height || bh)) + F }; }
    box.addEventListener("pointerdown", function (e) {
      e.preventDefault(); e.stopPropagation();
      if (D.fumo || K.via || D.risposto != null) return;
      var p = pos(e);
      K.d = { p: p, mosso: 0, era: pulitoIn(K, p) };   // se lì era GIÀ pulito il tocco fermo passa sotto (si guarda prima di pulire)
      pulisci(ui, K, p);
      try { box.setPointerCapture(e.pointerId); } catch (er) {}
    });
    box.addEventListener("pointermove", function (e) {
      if (!K.d || K.via) return;
      var p = pos(e), dx = p.x - K.d.p.x, dy = p.y - K.d.p.y, d = Math.hypot(dx, dy), passi = Math.max(1, Math.ceil(d / 8));
      for (var k = 1; k <= passi && !K.via; k++) pulisci(ui, K, { x: K.d.p.x + dx * k / passi, y: K.d.p.y + dy * k / passi });
      if (K.d) { K.d.mosso += d; K.d.p = p; }   // (se la chiazza è appena andata via col suo «splat», il dito non c'è più)
    });
    function su(e) {
      var d = K.d; K.d = null;
      if (!d || d.mosso > 10 || !d.era || K.via || e.type !== "pointerup") return;
      // un tocco fermo dove si vedeva già sotto: vale come tocco lì (sul ghiaccio o sulla risposta)
      box.style.pointerEvents = "none";
      var sotto = document.elementFromPoint(e.clientX, e.clientY);
      box.style.pointerEvents = "";
      if (!sotto || !sotto.closest) return;
      var gh = sotto.closest(".quiz-ghiaccio"); if (gh) return colpoGhiaccio(ui, +gh.getAttribute("data-i"));
      var bt = sotto.closest(".quiz-r"); if (bt) { var j = ui.vDom.btn.indexOf(bt); if (j >= 0) rispondi(ui, j); }
    }
    box.addEventListener("pointerup", su); box.addEventListener("pointercancel", su);
    return K;
  }
  // il disegno: la chiazza intorno al riquadro (bordo che si gonfia e rientra), le gocce che colano sotto, macchie, bolle e un filo di luce
  function disegnaChiazza(x, F, bw, bh, G, rnd) {
    var r = Math.min(20, bh / 2 - 1), ox = F, oy = F;
    var lati = [[bw - 2 * r, 0], [Math.PI * r / 2, 1], [bh - 2 * r, 0], [Math.PI * r / 2, 1], [bw - 2 * r, 0], [Math.PI * r / 2, 1], [bh - 2 * r, 0], [Math.PI * r / 2, 1]];
    var P = lati.reduce(function (s, l) { return s + Math.max(0, l[0]); }, 0);
    function base(s) {   // il punto del riquadro (angoli tondi) a distanza s lungo il bordo, e la sua normale verso fuori
      var cx = [ox + bw - r, ox + bw - r, ox + r, ox + r], cy = [oy + r, oy + bh - r, oy + bh - r, oy + r];
      for (var k = 0; k < 8; k++) {
        var L = Math.max(0, lati[k][0]);
        if (s <= L || k === 7) {
          var t = L ? Math.min(1, s / L) : 0, q = k >> 1;
          if (!lati[k][1]) {
            if (q === 0) return [ox + r + t * (bw - 2 * r), oy, 0, -1];
            if (q === 1) return [ox + bw, oy + r + t * (bh - 2 * r), 1, 0];
            if (q === 2) return [ox + bw - r - t * (bw - 2 * r), oy + bh, 0, 1];
            return [ox, oy + bh - r - t * (bh - 2 * r), -1, 0];
          }
          var a = -Math.PI / 2 + (q * Math.PI / 2) + t * Math.PI / 2;
          return [cx[q] + Math.cos(a) * r, cy[q] + Math.sin(a) * r, Math.cos(a), Math.sin(a)];
        }
        s -= L;
      }
    }
    // il bordo: onde grandi e lente (bozzi e rientri) più onde piccole; rientra al massimo di 4 px (si vede un pezzo di riquadro, mai la scritta)
    var n = Math.max(28, Math.round(P / 7)), k1 = 2 + Math.floor(rnd() * 3), k2 = 6 + Math.floor(rnd() * 4), f1 = rnd() * 6.3, f2 = rnd() * 6.3, pts = [];
    for (var j = 0; j < n; j++) {
      var p = base(j / n * P), t = j / n;
      var o = 3 + 3.6 * Math.sin(t * 6.283 * k1 + f1) + 1.7 * Math.sin(t * 6.283 * k2 + f2) + (rnd() - 0.5) * 1.6;
      o = Math.max(-4, Math.min(F - 1, o));
      pts.push([p[0] + p[2] * o, p[1] + p[3] * o]);
    }
    function bordo() {   // la curva morbida che passa per i punti
      x.beginPath();
      var m0 = [(pts[n - 1][0] + pts[0][0]) / 2, (pts[n - 1][1] + pts[0][1]) / 2]; x.moveTo(m0[0], m0[1]);
      for (var j = 0; j < n; j++) { var a = pts[j], b = pts[(j + 1) % n]; x.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
      x.closePath();
    }
    var g = x.createLinearGradient(0, oy - F, 0, oy + bh + G);
    g.addColorStop(0, "#7ee352"); g.addColorStop(0.5, "#43b02c"); g.addColorStop(1, "#227f18");
    x.fillStyle = g;
    // le gocce che colano dal bordo di sotto (2 o 3, mai negli angoli)
    var ng = bw > 220 ? 3 : 2, yb = oy + bh;
    for (var d = 0; d < ng; d++) {
      var xd = ox + r + 12 + (bw - 2 * r - 24) * ((d + 0.2 + rnd() * 0.6) / ng), w = 4 + rnd() * 4, L = 9 + rnd() * (G - 12), rb = w * 0.6;
      x.beginPath(); x.moveTo(xd - w - 3, yb - 3);
      x.bezierCurveTo(xd - w * 0.5, yb + 1, xd - rb, yb + L * 0.45, xd - rb, yb + L);
      x.arc(xd, yb + L, rb, Math.PI, 0, true);
      x.bezierCurveTo(xd + rb, yb + L * 0.45, xd + w * 0.5, yb + 1, xd + w + 3, yb - 3);
      x.closePath(); x.fill();
      x.beginPath(); x.arc(xd - rb * 0.35, yb + L - rb * 0.2, rb * 0.3, 0, Math.PI * 2); x.fillStyle = "rgba(230,255,210,.7)"; x.fill(); x.fillStyle = g;
    }
    bordo(); x.fill();
    for (var e = 0, ne = 2 + Math.floor(rnd() * 3); e < ne; e++) {   // qualche schizzo staccato, sopra e ai lati
      var lato = rnd(), ex, ey, er = 1.5 + rnd() * 2;
      if (lato < 0.6) { ex = ox + r + rnd() * (bw - 2 * r); ey = 2 + er + rnd() * 2; }
      else { ex = lato < 0.8 ? 2 + er : ox + bw + F - 2 - er; ey = oy + r + rnd() * Math.max(1, bh - 2 * r); }
      x.beginPath(); x.arc(ex, ey, er, 0, Math.PI * 2); x.fill();
    }
    x.save(); bordo(); x.clip();
    var area = bw * bh;
    for (var s = 0, ns = Math.round(area / 900); s < ns; s++) {   // macchie più chiare e più scure
      var sx = ox + rnd() * bw, sy = oy + rnd() * bh, sw = 8 + rnd() * Math.min(34, bh * 0.6);
      x.beginPath(); x.ellipse(sx, sy, sw, sw * (0.45 + rnd() * 0.45), rnd() * 3, 0, Math.PI * 2);
      x.fillStyle = rnd() < 0.5 ? "rgba(160,245,100," + (0.22 + rnd() * 0.3).toFixed(2) + ")" : "rgba(20,90,20," + (0.18 + rnd() * 0.25).toFixed(2) + ")";
      x.fill();
    }
    for (var u = 0, nu = Math.round(area / 1400); u < nu; u++) {   // le bolle
      var ux = ox + rnd() * bw, uy = oy + rnd() * bh, ur = 2 + rnd() * Math.min(6, bh * 0.08);
      x.beginPath(); x.arc(ux, uy, ur, 0, Math.PI * 2); x.fillStyle = "rgba(190,255,150,.35)"; x.fill();
      x.lineWidth = 1; x.strokeStyle = "rgba(225,255,200,.7)"; x.stroke();
      x.beginPath(); x.arc(ux - ur * 0.35, uy - ur * 0.35, ur * 0.28, 0, Math.PI * 2); x.fillStyle = "rgba(255,255,255,.85)"; x.fill();
    }
    bordo(); x.lineWidth = 6; x.strokeStyle = "rgba(205,255,170,.28)"; x.stroke();   // la luce appena dentro il bordo
    x.restore();
    bordo(); x.lineWidth = 1.6; x.strokeStyle = "rgba(18,80,16,.6)"; x.stroke();
  }
  // la chiazza sopra il suo riquadro (stessa misura; la tela esce un po' ai lati e sotto per il bordo e le gocce)
  function posChiazza(ui, K) {
    var b = ui.vDom.btn[K.i], bw = b.offsetWidth, bh = b.offsetHeight, sx = bw / K.bw, sy = bh / K.bh, s = K.box.style, cs = K.c.style;
    s.left = b.offsetLeft + "px"; s.top = b.offsetTop + "px"; s.width = bw + "px"; s.height = bh + "px";
    s.zIndex = 7 - (ui.D.pos[K.i] || 0);   // quella più in alto sopra: le sue gocce colano sulla chiazza di sotto
    cs.left = (-K.F * sx).toFixed(1) + "px"; cs.top = (-K.F * sy).toFixed(1) + "px";
    cs.width = ((K.bw + 2 * K.F) * sx).toFixed(1) + "px"; cs.height = ((K.bh + K.F + K.G) * sy).toFixed(1) + "px";
  }
  // tutte le chiazze al loro posto; con prima (le altezze di prima, per riquadro) scivolano come i riquadri della giostra
  function posMelma(ui, prima) {
    var M = ui.D && ui.D.melma; if (!M) return;
    M.ch.forEach(function (K) {
      if (K.via) return;
      posChiazza(ui, K);
      if (prima && K.box.animate) {
        var dy = prima[K.i] - K.box.getBoundingClientRect().top;
        if (!dy) return;
        if (ui.D.pos[K.i] === 0 && dy > 0) {   // torna in cima dietro le altre, come il suo riquadro
          var z = K.box.style.zIndex; K.box.style.zIndex = "3";
          var a = K.box.animate(giroDietro(dy), { duration: GIRO_MS, easing: "cubic-bezier(.45,.05,.4,1)" });
          a.onfinish = a.oncancel = function () { K.box.style.zIndex = z; };
        } else K.box.animate([{ transform: "translateY(" + dy + "px)" }, { transform: "none" }], { duration: GIRO_MS, easing: "cubic-bezier(.3,.8,.3,1)" });
      }
    });
  }
  function pulitoIn(K, p) {   // in quel punto la melma è già tolta?
    if (p.x < 0 || p.y < 0 || p.x >= K.bw + 2 * K.F || p.y >= K.bh + K.F + K.G) return true;
    try { return K.x.getImageData(Math.floor(p.x * K.dpr), Math.floor(p.y * K.dpr), 1, 1).data[3] < 60; } catch (e) { return false; }
  }
  function pulisci(ui, K, p) {
    if (K.via) return;
    var R = MELMA.pennello, x = K.x, z = K.z;
    x.globalCompositeOperation = "destination-out"; x.beginPath(); x.arc(p.x, p.y, R, 0, Math.PI * 2); x.fill(); x.globalCompositeOperation = "source-over";
    var c0 = Math.max(0, Math.floor((p.x - R - z.x0) / z.cw)), c1 = Math.min(z.nx - 1, Math.floor((p.x + R - z.x0) / z.cw));
    var r0 = Math.max(0, Math.floor((p.y - R - z.y0) / z.ch)), r1 = Math.min(z.ny - 1, Math.floor((p.y + R - z.y0) / z.ch));
    for (var cx = c0; cx <= c1; cx++) for (var cy = r0; cy <= r1; cy++) {
      var mx = z.x0 + (cx + 0.5) * z.cw, my = z.y0 + (cy + 0.5) * z.ch;
      if (Math.hypot(mx - p.x, my - p.y) < R && !K.puliti[cx + "," + cy]) { K.puliti[cx + "," + cy] = 1; K.n++; }
    }
    if (K.n >= z.nx * z.ny * MELMA.basta) { togliChiazza(K); suona("splat"); }
  }
  function togliChiazza(K) {
    if (K.via) return; K.via = true; K.d = null;
    K.box.classList.add("via");
    setTimeout(function () { if (K.box.parentNode) K.box.parentNode.removeChild(K.box); }, 360);
  }
  function togliMelma(D) {
    var M = D.melma; if (!M) return; D.melma = null;
    M.ch.forEach(togliChiazza);
  }
  // 💣 le bombe che camminano (5 dic 2026 sera, il proprietario: «devono girare solo attorno alle domande, non pure sopra, sotto»): SOLO
  //   sopra e tra i 4 riquadri delle risposte, mai sulla domanda, sul numero o sotto l'ultima risposta; il tocco prende la bomba (mai la
  //   risposta sotto): botto e fumo per 2 s, anche loro solo sulle risposte. Dal 5 dic 2026 sera più cattive: 5 (BOMBE_N), grandi più di
  //   metà riquadro, camminano piano avanti e indietro lungo le righe delle risposte, proprio sopra le scritte (una riga ne ha due)
  function zonaBombe(ui) {   // il rettangolo delle 4 risposte, nelle misure dello strato delle bombe (.quiz-fx)
    var v = ui.vDom, rr = v.risp.getBoundingClientRect(), rf = v.fx.getBoundingClientRect(), y0 = Infinity, y1 = -Infinity, x0 = Infinity, x1 = -Infinity, cy = [];
    v.btn.forEach(function (b) { var r = b.getBoundingClientRect(); if (r.height) { y0 = Math.min(y0, r.top); y1 = Math.max(y1, r.bottom); x0 = Math.min(x0, r.left); x1 = Math.max(x1, r.right); cy.push((r.top + r.bottom) / 2 - rf.top); } });
    if (!(y1 > y0)) { y0 = rr.top; y1 = rr.bottom; }
    if (!(x1 > x0)) { x0 = rr.left; x1 = rr.right; }   // (i lati dei riquadri, non della loro scatola: il botto vicino al bordo resta sopra un riquadro)
    cy.sort(function (a, b) { return a - b; });
    var bh = cy.length > 1 ? (cy[cy.length - 1] - cy[0]) / (cy.length - 1) - 8 : (y1 - y0) / 4;   // (quanto è alto un riquadro)
    return { x0: x0 - rf.left, x1: x1 - rf.left, y0: y0 - rf.top, y1: y1 - rf.top, cy: cy, bh: bh };
  }
  // 💣 LE BOMBE NUOVE (13 dic 2026, il proprietario: «le bombe devono rimbalzare su tutte le risposte… salgono sopra, sotto, vanno su tutte le
  //   risposte in maniera molto veloce, così c'è il rischio che tu mentre clicchi la risposta prendi la bomba… la bomba che sta sulla risposta 1
  //   va pure sull'ultima»; «quando scoppiano devono fare fumo su tutta la risposta e quindi non puoi cliccare nessuna… il fumo lo facciamo
  //   durare 1,5 secondi»). BOMBE_N bombe piccole (si legge tra una e l'altra) corrono veloci in diagonale e rimbalzano sui bordi della zona
  //   delle 4 risposte, passando da una risposta all'altra. Il tocco si giudica su dove la bomba SI VEDE in quel momento (colpoBomba, quando
  //   il dito scende): presa = scoppia, il tocco NON vale come risposta, fumo su tutte e 4 le risposte per T.fumo (1,5 s) e nessun tocco vale;
  //   il valore intanto scende. La bomba scoppiata sparisce, le altre continuano. Solo transform (prova quiz-b19).
  function mettiBombe(ui) {
    var D = ui.D, v = ui.vDom, el = ui.el, Z = zonaBombe(ui), W = Z.x1 - Z.x0, Hz = Z.y1 - Z.y0;
    var rnd = rndDa(semeDi(D.k + "|bombe")), L = Math.round(Math.max(34, Math.min(48, Z.bh * 0.62, W * 0.14)));   // (piccole: la scritta si legge tra una e l'altra)
    D.bombe = { L: L, Z: Z, b: [] };
    for (var k = 0; k < BOMBE_N; k++) {
      var sp = Math.max(190, Math.min(340, Hz * (0.82 + rnd() * 0.3))), an = (0.25 + rnd() * 0.5) * Math.PI / 2 + Math.floor(rnd() * 4) * Math.PI / 2;   // (px al secondo; mai troppo dritte)
      var B = { u: (k + 0.2 + rnd() * 0.6) / BOMBE_N, w: rnd(), vx: Math.cos(an) * sp, vy: Math.sin(an) * sp, x: 0, y: 0, f: rnd() * 6, vivo: true };
      B.el = el("div", { class: "quiz-bomba" }, [icoP(el, "bombe")]); B.el.style.width = B.el.style.height = L + "px";
      v.fx.appendChild(B.el); D.bombe.b.push(B);
    }
    muoviBombe(ui, 0);
  }
  function muoviBombe(ui, dt) {
    var Q = ui.D.bombe, Z = Q.Z, s = Math.min(0.05, dt / 1000), xa = Z.x0, xb = Math.max(Z.x0, Z.x1 - Q.L), ya = Z.y0, yb = Math.max(Z.y0, Z.y1 - Q.L);
    Q.b.forEach(function (B) {
      if (!B.vivo) return;
      if (B.u != null) { B.x = xa + B.u * (xb - xa); B.y = ya + B.w * (yb - ya); B.u = null; }   // (la prima volta: sparse su tutta la zona)
      B.x += B.vx * s; B.y += B.vy * s; B.f += s * 9;
      if (B.x < xa) { B.x = xa + (xa - B.x); B.vx = Math.abs(B.vx); } if (B.x > xb) { B.x = xb - (B.x - xb); B.vx = -Math.abs(B.vx); }
      if (B.y < ya) { B.y = ya + (ya - B.y); B.vy = Math.abs(B.vy); } if (B.y > yb) { B.y = yb - (B.y - yb); B.vy = -Math.abs(B.vy); }
      B.x = Math.max(xa, Math.min(xb, B.x)); B.y = Math.max(ya, Math.min(yb, B.y));
      B.el.style.transform = "translate(" + B.x.toFixed(1) + "px," + B.y.toFixed(1) + "px) rotate(" + (B.f * 40 % 360).toFixed(0) + "deg)";
    });
  }
  // il dito (o il mouse) scende: se è sopra una bomba, dove si vede adesso, la bomba scoppia e il tocco non va a nessuna risposta
  function colpoBomba(ui, e) {
    var D = ui.D, Q = D && D.bombe; if (!Q || D.fumo || D.risposto != null || D.scaduto) return false;
    var rf = ui.vDom.fx.getBoundingClientRect(), x = e.clientX - rf.left, y = e.clientY - rf.top, R = Q.L * 0.42 + 4;   // (la bomba disegnata è il 77% del suo quadrato, più un filo per il dito)
    var presa = null, dm = Infinity;
    Q.b.forEach(function (B) { if (!B.vivo) return; var d = Math.hypot(x - (B.x + Q.L / 2), y - (B.y + Q.L / 2)); if (d <= R && d < dm) { dm = d; presa = B; } });
    if (!presa) return false;
    e.preventDefault(); e.stopPropagation();
    scoppia(ui, presa);
    return true;
  }
  function scoppia(ui, B) {
    var D = ui.D; if (!D || !B.vivo || D.risposto != null || D.scaduto) return;
    B.vivo = false;
    if (B.el.parentNode) B.el.parentNode.removeChild(B.el);
    var v = ui.vDom, L = D.bombe.L, Z = zonaBombe(ui), bs = Math.min(110, Z.y1 - Z.y0, Z.x1 - Z.x0);
    var boom = ui.el("div", { class: "quiz-boom" }, [ico(ui.el, "1f4a5", "💥", "", true)]);   // (il botto resta dentro le risposte)
    boom.style.width = boom.style.height = bs + "px";
    var bx = Math.max(Z.x0, Math.min(Z.x1 - bs, B.x + L / 2 - bs / 2)), by = Math.max(Z.y0, Math.min(Z.y1 - bs, B.y + L / 2 - bs / 2));
    boom.style.left = bx.toFixed(0) + "px"; boom.style.top = by.toFixed(0) + "px";   // (il posto con left/top: l’ingrandimento del botto, «scale», si fa intorno al suo centro, lì)
    var fumo = ui.el("div", { class: "quiz-fumo" }, [ui.el("span", { text: "💨 Bum! Aspetta il fumo…" })]);   // il fumo copre solo le risposte
    fumo.style.left = Z.x0 + "px"; fumo.style.top = Z.y0 + "px"; fumo.style.width = (Z.x1 - Z.x0) + "px"; fumo.style.height = (Z.y1 - Z.y0) + "px";
    v.fx.appendChild(fumo); v.fx.appendChild(boom);
    if (D.fumo) togliFumo(ui);
    D.fumo = { el: fumo, boom: boom, fine: Date.now() + (D.T.fumo || 2000) };
    suona("boom"); vibra(70);
    avviaLoop(ui);
  }
  function togliFumo(ui) {
    var D = ui.D; if (!D || !D.fumo) return;
    var F = D.fumo; D.fumo = null;
    D.blocco = Math.max(D.blocco, Date.now() + 300);   // il tocco dopo il fumo non è una risposta per sbaglio
    F.el.classList.add("via"); if (F.boom.parentNode) F.boom.parentNode.removeChild(F.boom);
    setTimeout(function () { if (F.el.parentNode) F.el.parentNode.removeChild(F.el); }, 350);
  }
  // 🔦 IL BUIO (13 dic 2026, il proprietario: «buio e una alla volta mi piacciono come malus»): i 4 riquadri delle risposte al buio (solo
  //   loro: domanda, numero e punteggi si vedono), una piccola luce tonda segue il dito (sul computer il mouse, anche senza cliccare) e fa
  //   leggere solo lì sotto; dove il dito si alza la luce resta. Il dito che cerca NON risponde: si risponde solo con un TOCCO SECCO (giù e su
  //   in meno di BUIO_TOCCO ms, quasi fermo); strisciare o tenere premuto per leggere non vale. Il ghiaccio si rompe e la melma si strofina
  //   come sempre (anche loro si vedono solo sotto la luce). La luce è un cerchio col bordo morbido e un'ombra enorme intorno: si sposta solo
  //   con transform. Dura tutta la domanda.
  var BUIO_TOCCO = 320, BUIO_TOCCO_MOUSE = 700, BUIO_FERMO = 12;
  function mettiBuio(ui) {
    var D = ui.D, v = ui.vDom, el = ui.el, Z = zonaBombe(ui), W = Z.x1 - Z.x0;
    var R = Math.round(Math.max(40, Math.min(62, W * 0.16))), luce = el("div", { class: "quiz-luce" });
    luce.style.width = luce.style.height = (2 * R) + "px";
    var box = el("div", { class: "quiz-buio" }, [luce]);
    v.fx.appendChild(box); v.box.classList.add("buio");
    D.buio = { el: box, luce: luce, R: R, x: -4 * R, y: -4 * R, giu: null, tocco: false };   // (all'inizio tutto buio: la luce arriva col dito)
    posBuio(ui);
  }
  function posBuio(ui) {
    var B = ui.D.buio, Z = zonaBombe(ui), s = B.el.style;
    s.left = Z.x0 + "px"; s.top = Z.y0 + "px"; s.width = (Z.x1 - Z.x0) + "px"; s.height = (Z.y1 - Z.y0) + "px";
    luceA(ui, B.x, B.y);
  }
  function luceA(ui, x, y) {   // (x, y nelle misure della zona delle risposte)
    var B = ui.D.buio; B.x = x; B.y = y;
    B.luce.style.transform = "translate(" + (x - B.R).toFixed(1) + "px," + (y - B.R).toFixed(1) + "px)";
  }
  function luceDito(ui, e) { var r = ui.D.buio.el.getBoundingClientRect(); luceA(ui, e.clientX - r.left, e.clientY - r.top); }
  function buioGiu(ui, e) {
    var D = ui.D, B = D && D.buio; if (!B || D.risposto != null || D.scaduto) return;
    B.giu = { x: e.clientX, y: e.clientY, t: Date.now(), mosso: 0, mouse: e.pointerType === "mouse" }; B.tocco = false;
    luceDito(ui, e);
  }
  function buioMuovi(ui, e) {
    var D = ui.D, B = D && D.buio; if (!B || D.risposto != null || D.scaduto) return;
    if (B.giu) { B.giu.mosso = Math.max(B.giu.mosso, Math.hypot(e.clientX - B.giu.x, e.clientY - B.giu.y)); luceDito(ui, e); }
    else if (e.pointerType === "mouse") luceDito(ui, e);   // (sul computer la luce segue il mouse anche senza cliccare)
  }
  function buioSu(ui, e, annullato) {
    var D = ui.D, B = D && D.buio; if (!B || !B.giu) return;
    var g = B.giu; B.giu = null;
    B.tocco = !annullato && g.mosso <= BUIO_FERMO && Date.now() - g.t <= (g.mouse ? BUIO_TOCCO_MOUSE : BUIO_TOCCO);
  }
  // 👻 UNA ALLA VOLTA (13 dic 2026, con il Buio): si vede UNA risposta sola per volta, le altre tre sono riquadri vuoti; ogni FANTASMA_OGNI ms
  //   tocca alla risposta dopo, dall'alto in basso e poi da capo (col giro della Giostra: quella che è in quel posto). Si tocca anche un
  //   riquadro vuoto: vale la risposta che c'è dentro (te la devi ricordare). Il tempo è quello della domanda (uguale per tutti); cambia solo
  //   una classe (la scritta visibile o no: il riquadro resta fermo).
  function mettiFantasma(ui) {
    var D = ui.D; D.fanta = { p: -1 }; ui.vDom.risp.classList.add("fanta");
    passoFantasma(ui, Math.max(0, oraH(ui.cb) - D.esce));
  }
  function passoFantasma(ui, ms) {
    var D = ui.D, F = D.fanta, p = Math.floor(Math.max(0, ms) / FANTASMA_OGNI) % 4, k = p + "|" + D.pos.join("");
    if (F.p === k) return;
    F.p = k;
    ui.vDom.btn.forEach(function (b, i) { b.classList.toggle("vede", D.pos[i] === p); });
  }
  function togliEffetti(ui, D) {
    if (D.melma) togliMelma(D);
    if (D.gelo) D.gelo.forEach(function (G) { if (G.el.parentNode) G.el.parentNode.removeChild(G.el); if (G.cz && G.cz.parentNode) G.cz.parentNode.removeChild(G.cz); if (G.bt) G.bt.classList.remove("gelo", "g0", "g1", "g2", "g3"); });
    D.gelo = null;
    if (D.bombe) { D.bombe.b.forEach(function (B) { B.vivo = false; if (B.el.parentNode) B.el.parentNode.removeChild(B.el); }); D.bombe = null; }
    togliMorsi(D);
    if (D.buio) { D.buio = null; ui.vDom.box.classList.remove("buio"); }   // (l'elemento sta nello strato .quiz-fx: va via con lui qui sotto)
    if (D.fanta) { D.fanta = null; ui.vDom.risp.classList.remove("fanta"); ui.vDom.btn.forEach(function (b) { b.classList.remove("vede"); }); }
    if (D.fumo) { var F = D.fumo; D.fumo = null; if (F.el.parentNode) F.el.parentNode.removeChild(F.el); if (F.boom.parentNode) F.boom.parentNode.removeChild(F.boom); }
    vuota(ui.vDom.fx);
  }
  // 👀 IL RISULTATO A PASSI (6 dic 2026, il proprietario: «escono i puntini di quello che le persone hanno risposto, a partire da chi ha
  //   sbagliato fino a chi ha fatto giusto… se siamo in 5 e tutti votano una cosa diversa, si vede chi ha votato cosa e infine chi ha votato
  //   la risposta giusta. Non tutto insieme»). Sotto ogni risposta i gettoni di chi l'ha scelta, col nome (e i punti, nascosti fino alla fine):
  //   sono già al loro posto, nascosti, così quando escono non si sposta niente. Le sbagliate che nessuno ha scelto si spengono subito;
  //   poi le sbagliate scelte da qualcuno, una alla volta nell'ordine deciso da chi tiene la partita (a caso), si spengono rosse coi loro
  //   gettoni; per ultima la giusta, verde, coi suoi gettoni e la festa; poi i punti (sui gettoni, in alto e nella riga dell'esito) e chi
  //   non ha risposto. Ogni passo all'ora di chi tiene la partita (oraH): tutti vedono lo stesso momento; chi arriva dopo trova i passi già
  //   fatti, senza suoni. Un host con l'app di prima (niente ora nella foto): tutto insieme, come prima.
  function mostraRisultato(ui, vm, cb) {
    var D = ui.D, v = ui.vDom, kr = D.k + "|" + vm.nq, el = ui.el;
    if (D.kRis === kr) return;
    D.kRis = kr;
    togliEffetti(ui, D);
    var ris = vm.ris, mia = ris.scelte[cb.myId], om = vm.om || {};
    if (D.scrive) esciRisposte(ui, false);   // (✍️ non succede, ma la domanda dev'essere scritta tutta)
    v.qa.textContent = D.q; v.qb.textContent = "";
    var per = [[], [], [], []], senza = [];
    var insieme = ris.acc != null, senzaPt = [], fila = insieme && Array.isArray(ris.fila) && ris.fPasso > 0;   // 👀 la fila: i gettoni uno alla volta
    D.tkFila = {};
    vm.players.forEach(function (p) { var i = ris.scelte[p.id]; if (i >= 0 && i < 4) per[i].push(p); else if ((!p.via || ris.presi[p.id]) && p.id !== cb.myId) { senza.push(p.nome); senzaPt.push(p.nome + (ris.presi[p.id] ? " " + conSegno(ris.presi[p.id]) : "")); } });   // (½ chi non risponde e paga: col meno, ai punti)
    D.tkP = [];
    v.btn.forEach(function (b, i) {
      v.tx[i].textContent = D.r[i]; v.tx[i].className = "tx";
      b.disabled = true; b.classList.remove("giusta", "sbagliata", "rossa", "spenta", "festa");
      vuota(v.chi[i]); v.chi[i].className = "quiz-chi" + (per[i].length && !fila ? " nasc" : "");
      per[i].forEach(function (p) {
        var g = el("i", { class: "g" }); gettone(g, om[p.id], p.nome);
        var pb = el("b", { class: "p" }); D.tkP.push({ b: pb, id: p.id });   // (i punti si scrivono solo quando escono: prima la schermata è uguale qualunque sia la giusta)
        var tk = el("span", { class: "quiz-tk" + (p.id === cb.myId ? " io" : "") + (fila ? " nasc" : "") }, [g, el("span", { class: "n", text: p.id === cb.myId ? "tu" : p.nome }), pb]);
        v.chi[i].appendChild(tk); if (fila) D.tkFila[p.id] = tk;
      });
      if (!insieme && i !== ris.g && !per[i].length) b.classList.add("spenta");   // (a passi: le sbagliate che nessuno ha scelto, subito, insieme)
    });
    v.risp.classList.add("chiuse"); v.risp.classList.remove("punti");
    v.box.classList.add("ris");
    v.colpi.classList.remove("on");
    v.esito.textContent = ""; v.esito.className = "quiz-esito";
    // chi ha tirato cosa a chi; chi non ha risposto (al suo posto ma nascosto fino ai punti)
    vuota(v.tiri);
    var colpi = vm.colpi || [];
    if (colpi.length) {
      var max = 4;
      colpi.slice(0, max).forEach(function (c) {
        v.tiri.appendChild(el("span", { class: "t" }, [icoP(el, c.m), el("span", { text: nomeIn(vm, c.da, cb.myId) + " → " + nomeIn(vm, c.a, cb.myId) })]));
      });
      if (colpi.length > max) v.tiri.appendChild(el("span", { class: "t", text: "e altri " + (colpi.length - max) }));
    }
    D.senza = senza.length ? el("span", { class: "t" + (insieme ? "" : " nasc"), text: "⏰ Senza risposta: " + senza.join(", ") }) : null;   // (👀 in due tempi: subito, senza punti; i punti ai punti)
    D.senzaPt = senzaPt.length ? "⏰ Senza risposta: " + senzaPt.join(", ") : "";
    // ⚡ chi ha preso il premio: il ⚡ accanto ai suoi punti sotto la risposta e nella riga dell'esito (tutto ai punti: prima niente, nemmeno
    //    uno spazio tenuto, che direbbe se qualcuno l'ha indovinata)
    var vel = Object.keys(ris.veloce || {}).filter(function (id) { return ris.veloce[id] > 0; });
    D.velNomi = vel.length ? "⚡ " + vel.map(function (id) { return nomeIn(vm, id, cb.myId); }).join(" e ") + " " + conSegno(ris.veloce[vel[0]]) : "";
    if (D.senza) v.tiri.appendChild(D.senza);
    var ord = Array.isArray(ris.ord) ? ris.ord.filter(function (i) { return i !== ris.g && per[i] && per[i].length; }) : [0, 1, 2, 3].filter(function (i) { return i !== ris.g && per[i].length; });
    D.riv = { ris: ris, mia: mia, ord: ord, parte: ris.parte > 0 ? +ris.parte : 0, passo: +ris.passo || 0, pausa: +ris.pausa || 0, punti: +ris.punti || 0, n: 0, gOk: false, pOk: false, insieme: insieme, acc: +ris.acc || 0, per: per, fila: fila ? ris.fila.slice() : null, fPasso: +ris.fPasso || 0, nF: 0 };
    D.riv.subito = !D.riv.parte;
    D.ultimoLato = null;
    adattaDom(ui);   // (prima di svelare: i nomi nascosti ci sono già, così durante la rivelazione niente si sposta)
    rivela(ui);
    requestAnimationFrame(function () { adattaDom(ui); });
  }
  // a ogni fotogramma: i passi arrivati a quest'ora (vero = c'è ancora qualcosa da svelare)
  function rivela(ui) {
    var D = ui.D, R = D && D.riv; if (!R || R.pOk) return false;
    if (R.insieme) {   // 👀 in due tempi: prima tutti i gettoni, poi si accende tutto coi punti
      var t2 = R.subito ? 1e15 : oraH(ui.cb) - R.parte;
      if (R.fila) {   // 👀 la fila: un gettone a passo, all'ora di chi tiene la partita (chi arriva dopo li trova già fuori, senza suoni)
        var fuori = false;
        while (R.nF < R.fila.length && t2 >= R.nF * R.fPasso) { fuori = rivUno(ui, R.fila[R.nF], R.subito || t2 - R.nF * R.fPasso < 300) || fuori; R.nF++; }
        if (!R.n && t2 >= 0) { R.n = 1; for (var id in ui.D.tkFila) if (R.fila.indexOf(id) < 0) rivUno(ui, id, false); }   // (un gettone fuori dalla fila: subito)
      } else if (!R.n && t2 >= 0) { R.n = 1; rivTutti(ui, R.subito || t2 < 400); }
      if (!R.gOk && t2 >= R.acc) { R.gOk = true; rivAccendi(ui, R.subito || t2 - R.acc < 400); }
      if (!R.pOk && t2 >= R.acc + R.punti) { R.pOk = true; rivPunti(ui, R.subito || t2 - R.acc - R.punti < 600); }
      return !R.pOk;
    }
    var t = R.subito ? 1e15 : oraH(ui.cb) - R.parte, n = R.ord.length, tG = n * R.passo + R.pausa, tP = tG + R.punti;
    while (R.n < n && t >= R.n * R.passo) { rivSbagliata(ui, R.ord[R.n], R.subito || t - R.n * R.passo < 400); R.n++; }
    if (!R.gOk && t >= tG) { R.gOk = true; rivGiusta(ui, R.subito || t - tG < 400); }
    if (!R.pOk && t >= tP) { R.pOk = true; rivPunti(ui, R.subito || t - tP < 600); }
    return !R.pOk;
  }
  // 👀 1° tempo: i gettoni di tutti, sotto ogni risposta, nello stesso momento e senza segni (niente dipende da qual è la giusta)
  function rivTutti(ui, fresco) {
    var v = ui.vDom;
    [0, 1, 2, 3].forEach(function (i) {
      if (!v.chi[i].classList.contains("nasc")) return;
      v.chi[i].classList.remove("nasc");
      if (fresco && v.chi[i].animate) v.chi[i].animate([{ opacity: 0, transform: "translateY(5px) scale(.9)" }, { opacity: 1, transform: "none" }], { duration: 260, easing: "cubic-bezier(.2,.9,.3,1.2)" });
    });
    if (fresco) suona("passo");
  }
  // 👀 la fila: esce UN gettone (senza segni), col «pop»; niente vibrazione
  function rivUno(ui, id, fresco) {
    var tk = ui.D.tkFila && ui.D.tkFila[id]; if (!tk || !tk.classList.contains("nasc")) return false;
    tk.classList.remove("nasc");
    if (fresco) { if (tk.animate) tk.animate([{ opacity: 0, transform: "translateY(6px) scale(.6)" }, { opacity: 1, transform: "translateY(-2px) scale(1.12)", offset: 0.6 }, { opacity: 1, transform: "none" }], { duration: 300, easing: "cubic-bezier(.2,.9,.3,1.2)" }); suona("passo"); }
    return true;
  }
  // 👀 2° tempo: si accende tutto insieme, la giusta verde, le sbagliate scelte rosse, le altre spente (i punti nello stesso momento: rivPunti)
  function rivAccendi(ui, fresco) {
    var D = ui.D, v = ui.vDom, R = D.riv, g = R.ris.g, io = R.mia === g && !ui.guardo, mioNo = R.mia != null && R.mia !== g && !ui.guardo;
    [0, 1, 2, 3].forEach(function (i) {
      var b = v.btn[i];
      if (i === g) b.classList.add("giusta");
      else if (R.per[i] && R.per[i].length) b.classList.add(R.mia === i && !ui.guardo ? "sbagliata" : "rossa");
      else b.classList.add("spenta");
    });
    if (!fresco) return;
    var bg = v.btn[g];
    bg.classList.add("festa");
    if (bg.animate) bg.animate([{ transform: "none" }, { transform: "scale(1.05)", offset: 0.35 }, { transform: "none" }], { duration: 520, easing: "cubic-bezier(.2,.9,.3,1.2)" });
    scintille(ui, bg);
    if (io) { suona("giusta"); vibra(35); } else if (mioNo) { suona("sbagliata"); vibra([20, 40, 20]); } else suona("rivela");
  }
  function rivSbagliata(ui, i, fresco) {
    var D = ui.D, v = ui.vDom, b = v.btn[i], mia = D.riv.mia === i && !ui.guardo;
    b.classList.add(mia ? "sbagliata" : "rossa");
    v.chi[i].classList.remove("nasc");
    if (!fresco) return;
    if (v.chi[i].animate) v.chi[i].animate([{ opacity: 0, transform: "translateY(5px) scale(.9)" }, { opacity: 1, transform: "none" }], { duration: 240, easing: "cubic-bezier(.2,.9,.3,1.2)" });
    if (mia) { suona("sbagliata"); vibra([20, 40, 20]); } else suona("passo");
  }
  function rivGiusta(ui, fresco) {
    var D = ui.D, v = ui.vDom, g = D.riv.ris.g, b = v.btn[g], io = D.riv.mia === g && !ui.guardo;
    b.classList.add("giusta");
    v.chi[g].classList.remove("nasc");
    if (!fresco) return;
    b.classList.add("festa");
    if (b.animate) b.animate([{ transform: "none" }, { transform: "scale(1.05)", offset: 0.35 }, { transform: "none" }], { duration: 520, easing: "cubic-bezier(.2,.9,.3,1.2)" });
    if (v.chi[g].animate) v.chi[g].animate([{ opacity: 0, transform: "translateY(5px) scale(.9)" }, { opacity: 1, transform: "none" }], { duration: 260, easing: "cubic-bezier(.2,.9,.3,1.2)" });
    scintille(ui, b);
    suona(io ? "giusta" : "rivela"); if (io) vibra(35);
  }
  // 🎉 la festa sulla giusta: qualche scintilla verde e oro che vola via dal riquadro (solo spostamenti e dissolvenze)
  function scintille(ui, b) {
    var fx = ui.vDom.fx; if (!fx || !b.getBoundingClientRect) return;
    var rf = fx.getBoundingClientRect(), rb = b.getBoundingClientRect(), cx = rb.left + rb.width / 2 - rf.left, cy = rb.top + rb.height / 2 - rf.top;
    for (var k = 0; k < 12; k++) {
      var s = ui.el("i", { class: "quiz-sc" + (k % 3 ? "" : " oro") }), a = k / 12 * Math.PI * 2 + 0.3, dx = Math.cos(a) * rb.width * 0.55, dy = Math.sin(a) * (rb.height * 0.5 + 26);
      s.style.left = (cx + Math.cos(a) * rb.width * 0.3).toFixed(1) + "px"; s.style.top = (cy + Math.sin(a) * rb.height * 0.3).toFixed(1) + "px";
      fx.appendChild(s);
      if (!s.animate) { s.remove(); continue; }
      (function (s) { s.animate([{ transform: "translate(-50%,-50%) scale(.4)", opacity: 1 }, { transform: "translate(calc(-50% + " + dx.toFixed(1) + "px),calc(-50% + " + dy.toFixed(1) + "px)) scale(1)", opacity: 0 }],
        { duration: 700 + (k % 4) * 90, easing: "cubic-bezier(.15,.7,.3,1)" }).onfinish = function () { if (s.parentNode) s.parentNode.removeChild(s); }; })(s);
    }
  }
  function rivPunti(ui, fresco) {
    var D = ui.D, v = ui.vDom, vm = ui.vm, cb = ui.cb, ris = D.riv.ris, mia = D.riv.mia;
    v.risp.classList.add("punti");
    (D.tkP || []).forEach(function (x) { var n0 = ris.presi[x.id] || 0, vb = ris.veloce && ris.veloce[x.id]; x.b.textContent = (vb ? "⚡" : "") + conSegno(n0); x.b.classList.toggle("neg", n0 < 0); });
    if (D.senza) { D.senza.classList.remove("nasc"); if (D.senzaPt && D.senza.textContent !== D.senzaPt) D.senza.textContent = D.senzaPt; }
    var es, n = ris.presi[cb.myId] || 0, mioV = ris.veloce && ris.veloce[cb.myId];
    if (ui.guardo) {
      var giusti = vm.players.filter(function (p) { return !p.via && ris.scelte[p.id] === ris.g; }).length, tot = vm.players.filter(function (p) { return !p.via; }).length;
      es = giusti ? "✅ Giusta per " + giusti + " su " + tot + (D.velNomi ? " · " + D.velNomi : "") : "❌ Nessuno l'ha indovinata";
      v.esito.className = "quiz-esito " + (giusti ? "si" : "no");
    } else if (mia == null) { es = n ? "⏰ Nessuna risposta: " + conSegno(n) : "⏰ Nessuna risposta: 0 punti"; v.esito.className = "quiz-esito " + (n ? "no" : "zero"); if (fresco) suona("sbagliata"); }   // (½ con la metà: −200/−250/−300)
    else if (mia === ris.g) { es = mioV ? "✅ Giusta! " + conSegno(n - mioV) + " · ⚡ più veloce " + conSegno(mioV) : "✅ Giusta! " + conSegno(n) + (D.velNomi ? " · " + D.velNomi : ""); v.esito.className = "quiz-esito si"; }
    else { es = "❌ Sbagliata: " + conSegno(n) + (D.velNomi ? " · " + D.velNomi : ""); v.esito.className = "quiz-esito no"; }
    v.esito.textContent = es;
    // (22 dic 2026: a 360 px col nome lungo del più veloce andava a capo, sopra la domanda e la prima risposta: il nome allora si toglie, il suo ⚡
    //  è già accanto a lui sulla risposta)
    if (D.velNomi && v.esito.scrollWidth > v.esito.clientWidth + 1) v.esito.textContent = es.replace(" · " + D.velNomi, "");
    chips(ui, vm, cb);   // (adesso i punti in alto cambiano, con la bolla)
  }
  function attesaRipresa(ui, vm) {
    var b = ui.vAttesa.box, k = "r|" + vm.partita + "|" + (vm.rip || 0);
    if (ui.vAttesa.k === k) return;
    ui.vAttesa.k = k; vuota(b);
    b.appendChild(ui.el("div", { class: "quiz-big", text: "🔁" }));
    var p = ui.el("p", { class: "quiz-conto" }); b.appendChild(p);
    ui.t.contoAvanti(p, Math.max(1, Math.ceil((vm.resta || RESPIRO * 1000) / 1000)), null, k, "Si riprende tra ");
  }

  // =========================================================
  //  🔀 LO SMISTAMENTO: lo stacco (col 3-2-1), la sfida col dito, chi guarda (quante parole ha fatto ognuno), i risultati.
  //  La carta segue il dito e vola via dalla sua parte (solo transform e opacità); la prossima è già lì dietro. Il verde o il rosso e il
  //  «+100 / −100» li calcola il telefono (il tema è nei dati di tutti), i punti veri li conta chi tiene la partita. Vibra UNA volta, alla
  //  fine (tempo scaduto o tutte fatte), mai a ogni parola. Sul computer si trascina col mouse o si usano le frecce ← →.
  // =========================================================
  function vistaSm(ui) {
    var el = ui.el, box = el("div", { class: "quiz-v quiz-vsm" });
    var v = { box: box, k: null, kg: null, modo: null, tema: null, mie: [], r: "", inv: {}, card: null, next: null, fermo: false, vibrato: false, conto: null, gr: {} };
    v.intro = el("div", { class: "quiz-smintro" }); v.gioco = el("div", { class: "quiz-smgioco" });
    v.guarda = el("div", { class: "quiz-smguarda" }); v.ris = el("div", { class: "quiz-smris" });
    [v.intro, v.gioco, v.guarda, v.ris].forEach(function (n) { box.appendChild(n); });
    function tasto(e) {   // ⌨️ le frecce
      if (UI && UI !== ui || !document.body.contains(ui.s)) { document.removeEventListener("keydown", tasto); return; }
      if (ui.vista !== "sm" || v.modo !== "gioco") return;
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); smButta(ui, e.key === "ArrowRight" ? 1 : 0, true); }
    }
    document.addEventListener("keydown", tasto);
    return v;
  }
  function smPuntatore() { try { return window.matchMedia && matchMedia("(pointer:fine)").matches; } catch (e) { return false; } }
  function smLati(ui, tema) {
    var el = ui.el;
    var sx = el("div", { class: "quiz-smlato sx" }, [el("span", { class: "lu" }), el("span", { class: "es" }), el("i", { text: "←" }), el("span", { class: "tx", text: tema.sx })]);
    var dx = el("div", { class: "quiz-smlato dx" }, [el("span", { class: "lu" }), el("span", { class: "es" }), el("span", { class: "tx", text: tema.dx }), el("i", { text: "→" })]);
    return { box: el("div", { class: "quiz-smlati" }, [sx, dx]), sx: sx, dx: dx };
  }
  function aggiornaSm(ui, vm, cb) {
    var v = ui.vSm, S = vm.sm, tema = S && temaDi(S.tema);
    if (!S || !tema) { v.box.setAttribute("data-m", "nessuno"); return; }   // (un tema che questo telefono non ha: un'app di prima)
    var gioca = !ui.guardo && !ui.aspetto && !!(S.ord && S.ord[cb.myId] && S.r && S.r[cb.myId]);
    var modo = vm.passo === "smIntro" ? "intro" : vm.passo === "smRis" ? "ris" : gioca ? "gioco" : "guarda";
    var kg = vm.partita + "|" + vm.giro + "|" + S.tema;
    if (v.kg !== kg) { v.kg = kg; v.tema = tema; v.mie = []; v.r = ""; v.inv = {}; v.card = v.next = null; v.fermo = v.vibrato = false; smSegnaTema(S.tema); }
    var k = kg + "|" + modo + "|" + (vm.rip || 0);
    if (v.k !== k) {
      v.k = k; v.modo = modo; v.box.setAttribute("data-m", modo);
      if (modo === "intro") smIntroDisegna(ui, vm, tema);
      else if (modo === "gioco") smGiocoDisegna(ui, vm, cb, tema);
      else if (modo === "guarda") smGuardaDisegna(ui, vm, tema);
      else smRisDisegna(ui, vm, cb, tema);
    }
    if (modo === "gioco") { var hr = S.r[cb.myId] || ""; Object.keys(v.inv).forEach(function (n) { if (hr.charAt(+n) !== ".") delete v.inv[n]; }); }
    if (modo === "guarda") smGuardaAgg(ui, vm);
  }
  function smIntroDisegna(ui, vm, tema) {
    var v = ui.vSm, el = ui.el, b = v.intro, S = vm.sm; vuota(b);
    b.appendChild(el("div", { class: "quiz-smsorpresa", text: "🔀 Sfida a sorpresa!" }));
    b.appendChild(el("div", { class: "quiz-smico" }, [ico(el, tema.em, tema.icona, "", true)]));
    b.appendChild(el("div", { class: "quiz-smnome", text: tema.nome }));
    b.appendChild(smLati(ui, tema).box);
    var sp = el("div", { class: "quiz-smspiega" });
    sp.innerHTML = (smPuntatore() ? "Trascina ogni parola dalla sua parte, o usa le frecce ← →." : "Trascina ogni parola dalla sua parte.") +
      " Giusta <b>+100</b>, sbagliata <b>−100</b>: " + (S.par || []).length + " parole in " + S.sec + " secondi, chi è veloce ne fa di più!";
    b.appendChild(sp);
    v.contoEl = el("div", { class: "quiz-smconto" }); b.appendChild(v.contoEl); v.conto = null;
    b.classList.remove("entra"); void b.offsetWidth; b.classList.add("entra");
    if (!ui.guardo) suona("arg");
  }
  function smGiocoDisegna(ui, vm, cb, tema) {
    var v = ui.vSm, S = vm.sm, el = ui.el, g = v.gioco; vuota(g);
    v.mie = S.ord[cb.myId].map(function (pi) { return S.par[pi]; });
    var hr = S.r[cb.myId] || "", r = "";   // (le mie parole già smistate: le mie, e quelle che ha chi tiene la partita se ho ricaricato)
    for (var i = 0; i < v.mie.length; i++) { var a = v.r.charAt(i), b = hr.charAt(i); r += a && a !== "." ? a : b && b !== "." ? b : "."; }
    v.r = r;
    v.barra = el("div", { class: "quiz-smbar" }, [v.bar = el("i")]);
    v.conta = el("span"); v.pt = el("b"); v.piu = el("span", { class: "quiz-smpiu" });
    v.lati = smLati(ui, tema);
    v.pila = el("div", { class: "quiz-smpila" }, [v.fermoBox = el("div", { class: "quiz-smfermo" })]);
    v.aiuto = el("div", { class: "quiz-smaiuto" + (r.indexOf(".") !== 0 ? " via" : ""), text: smPuntatore() ? "🖱️ Trascina col mouse o usa le frecce ← →" : "👆 Trascina la parola dalla sua parte" });
    [el("div", { class: "quiz-smtesta" }, [ico(el, tema.em, tema.icona), el("span", { text: tema.nome })]), v.barra,
      el("div", { class: "quiz-smstato" }, [v.conta, v.pt, v.piu]), v.lati.box, v.pila, v.aiuto].forEach(function (n) { g.appendChild(n); });
    v.card = v.next = null; v.fermo = false;
    smConta(ui);
    smAvanti(ui);
  }
  function smConta(ui) {
    var v = ui.vSm, f = 0, pt = 0;
    for (var i = 0; i < v.r.length; i++) { var c = v.r.charAt(i); if (c === ".") continue; f++; pt += +c === smGiusto(v.tema, v.mie[i]) ? SM_PUNTI : -SM_PUNTI; }
    v.conta.textContent = "✓ " + f + " / " + v.mie.length;
    v.pt.textContent = conSegno(pt); v.pt.classList.toggle("neg", pt < 0);
  }
  function smDopoDi(r, da) { for (var i = da + 1; i < r.length; i++) if (r.charAt(i) === ".") return i; return -1; }
  // una carta (dietro, pronta): la parola, e sotto (piccolo) l'aiuto per capire quale (es. l'artista)
  function smCarta(ui, pos) {
    var v = ui.vSm, w = v.tema.p[v.mie[pos]], el = ui.el;
    var kids = [el("div", { class: "w", text: w[0] })]; if (w[2]) kids.push(el("div", { class: "s", text: w[2] }));
    var c = el("div", { class: "quiz-smcarta dietro" }, kids);
    c.__pos = pos;
    v.pila.insertBefore(c, v.fermoBox);
    smAdatta(c);
    smTrascina(ui, c);
    return c;
  }
  // la parola il più grande possibile su al massimo 2 righe, mai una parola spezzata
  function smAdatta(c) {
    var w = c.firstChild, f = 2.3;
    w.style.setProperty("--smf", f + "rem");
    for (var k = 0; k < 9 && (w.scrollWidth > w.clientWidth + 1 || w.scrollHeight > parseFloat(getComputedStyle(w).fontSize) * 2.5); k++) { f -= 0.18; w.style.setProperty("--smf", f.toFixed(2) + "rem"); }
  }
  // la prossima: quella che era dietro viene avanti, dietro se ne prepara un'altra
  function smAvanti(ui) {
    var v = ui.vSm, pos = smDopoDi(v.r, -1);
    if (pos < 0) {
      if (v.next && v.next.parentNode) v.next.parentNode.removeChild(v.next);
      v.card = v.next = null;
      return smFermo(ui, "✅ Finite tutte!", "Aspetta gli altri");
    }
    var c = v.next && v.next.__pos === pos ? v.next : null;
    if (!c) { if (v.next && v.next.parentNode) v.next.parentNode.removeChild(v.next); c = smCarta(ui, pos); }
    v.next = null; v.card = c;
    c.classList.add("entra"); c.classList.remove("dietro");
    setTimeout(function () { c.classList.remove("entra"); }, 180);
    smSegnaParola(smChiave(v.tema, v.mie[pos]));   // 👥 la parola che ho visto
    var p2 = smDopoDi(v.r, pos);
    if (p2 >= 0) v.next = smCarta(ui, p2);
  }
  function smTrascina(ui, c) {
    var v = ui.vSm, d = null;
    c.addEventListener("pointerdown", function (e) {
      if (v.fermo || c !== v.card || d) return;
      var ora = performance.now();
      d = { id: e.pointerId, x0: e.clientX, dx: 0, lx: e.clientX, lt: ora, vx: 0, w: v.pila.offsetWidth || 320 };
      try { c.setPointerCapture(e.pointerId); } catch (er) {}
      c.classList.add("presa"); c.classList.remove("entra");
    });
    c.addEventListener("pointermove", function (e) {
      if (!d || e.pointerId !== d.id) return;
      var ora = performance.now(), dt = Math.max(1, ora - d.lt);
      d.vx = d.vx * 0.4 + 0.6 * (e.clientX - d.lx) / dt; d.lx = e.clientX; d.lt = ora;
      d.dx = e.clientX - d.x0;
      smPosa(v, c, d.dx, d.w);
    });
    function lascia(e) {
      if (!d || e.pointerId !== d.id) return;
      var dx = d.dx, vx = d.vx, w = d.w; d = null;
      c.classList.remove("presa");
      if (v.fermo || c !== v.card) return;
      if (Math.abs(dx) > w * 0.2 || (Math.abs(dx) > 22 && Math.abs(vx) > 0.4 && (vx > 0) === (dx > 0))) smButta(ui, dx > 0 ? 1 : 0);
      else { c.classList.add("entra"); c.style.transform = ""; smPosa(v, null, 0, w); setTimeout(function () { c.classList.remove("entra"); }, 180); }
    }
    c.addEventListener("pointerup", lascia); c.addEventListener("pointercancel", lascia);
  }
  function smPosa(v, c, dx, w) {
    if (c) c.style.transform = "translate3d(" + dx.toFixed(1) + "px," + (Math.abs(dx) * 0.05).toFixed(1) + "px,0) rotate(" + (dx * 0.05).toFixed(2) + "deg)";
    var thr = w * 0.2;
    v.lati.sx.firstChild.style.opacity = dx < 0 ? Math.min(1, -dx / thr).toFixed(2) : "0";
    v.lati.dx.firstChild.style.opacity = dx > 0 ? Math.min(1, dx / thr).toFixed(2) : "0";
  }
  // la parola va da quella parte (l: 0 sinistra, 1 destra): vola via, il lato si accende verde o rosso, +100 o −100
  function smButta(ui, l, daTasto) {
    var v = ui.vSm, c = v.card; if (v.fermo || !c || v.modo !== "gioco") return;
    var n = c.__pos; if (v.r.charAt(n) !== ".") return;
    var giusta = smGiusto(v.tema, v.mie[n]) === l, w = v.pila.offsetWidth || 320;
    v.r = v.r.slice(0, n) + l + v.r.slice(n + 1);
    v.inv[n] = { l: l, t: Date.now() };
    if (ui.cb) ui.cb.onMossa({ a: "sm", n: n, l: l });
    v.card = null; c.style.pointerEvents = "none";
    var da = c.style.transform || "translate3d(0,0,0)", a = "translate3d(" + ((l ? 1 : -1) * (w * 0.75 + 140)).toFixed(0) + "px,30px,0) rotate(" + (l ? 24 : -24) + "deg)";
    if (c.animate) { var an = c.animate([{ transform: da, opacity: 1 }, { transform: a, opacity: 0 }], { duration: daTasto ? 230 : 190, easing: "ease-in", fill: "forwards" }); an.onfinish = function () { if (c.parentNode) c.parentNode.removeChild(c); }; }
    else if (c.parentNode) c.parentNode.removeChild(c);
    smPosa(v, null, 0, w);
    var lato = l ? v.lati.dx : v.lati.sx;
    lato.classList.remove("ok", "no"); void lato.offsetWidth; lato.classList.add(giusta ? "ok" : "no");
    v.piu.textContent = giusta ? "+" + SM_PUNTI : "−" + SM_PUNTI; v.piu.className = "quiz-smpiu " + (giusta ? "ok" : "no"); void v.piu.offsetWidth; v.piu.classList.add("su");
    suona(giusta ? "smOk" : "smNo");
    smConta(ui);
    v.aiuto.classList.add("via");
    smAvanti(ui);
  }
  function smFermo(ui, testo, sotto) {
    var v = ui.vSm; if (v.fermo && v.fermoTesto === testo) return;
    v.fermo = true; v.fermoTesto = testo;
    [v.card, v.next].forEach(function (c) { if (c && c.parentNode) c.parentNode.removeChild(c); }); v.card = v.next = null;
    vuota(v.fermoBox);
    v.fermoBox.appendChild(ui.el("div", { text: testo }));
    v.fermoBox.appendChild(ui.el("small", { text: (sotto ? sotto + " · " : "") + v.pt.textContent + " punti" }));
    v.fermoBox.classList.remove("on"); void v.fermoBox.offsetWidth; v.fermoBox.classList.add("on");
    if (!v.vibrato && v.r.replace(/\./g, "").length) { v.vibrato = true; vibra(60); }   // (una volta sola, alla fine)
  }
  // il tempo della sfida, il 3-2-1 dello stacco
  function tempoSm(ui) {
    var v = ui.vSm, vm = ui.vm, S = vm && vm.sm; if (!S) return false;
    var resta = ui.fine - Date.now();
    if (v.modo === "intro") {
      var s = Math.max(0, Math.ceil(resta / 1000));
      if (s !== v.conto && v.contoEl) { v.conto = s; v.contoEl.textContent = s > 0 && s <= 3 ? String(s) : s > 0 ? "" : "Via!"; if (s > 0 && s <= 3 && !ui.guardo) suona("conto"); }
      return resta > -300;
    }
    if (v.modo === "gioco" || v.modo === "guarda") {
      var q = Math.max(0, Math.min(1, resta / (S.sec * 1000))), bar = v.modo === "gioco" ? v.bar : v.gbar, barra = v.modo === "gioco" ? v.barra : v.gbarra;
      if (bar) bar.style.transform = "scaleX(" + q.toFixed(4) + ")";
      if (barra) barra.classList.toggle("poco", resta < 5000);
      if (v.modo === "gioco" && resta <= 0 && !v.fermo) smFermo(ui, "⏰ Tempo!", "");
      return resta > 0;
    }
    return false;
  }
  function smGuardaDisegna(ui, vm, tema) {
    var v = ui.vSm, el = ui.el, b = v.guarda; vuota(b);
    b.appendChild(el("div", { class: "quiz-smtesta" }, [ico(el, tema.em, tema.icona), el("span", { text: tema.nome })]));
    b.appendChild(v.gbarra = el("div", { class: "quiz-smbar" }, [v.gbar = el("i")]));
    b.appendChild(smLati(ui, tema).box);
    b.appendChild(el("div", { class: "quiz-smaiuto", text: ui.aspetto ? "✋ Tu entri alla prossima categoria: guarda come vanno!" : "👀 Ognuno smista le stesse parole, in un ordine tutto suo" }));
    b.appendChild(v.gl = el("div", { class: "quiz-smgl" })); v.gr = {};
  }
  function smGuardaAgg(ui, vm) {
    var v = ui.vSm, S = vm.sm, el = ui.el; if (!v.gl) return;
    vm.players.forEach(function (p) {
      var r = S.r[p.id]; if (!r) return;
      var x = v.gr[p.id];
      if (!x) { x = v.gr[p.id] = { i: el("i"), b: el("b") }; v.gl.appendChild(el("div", { class: "quiz-smgr" }, [el("span", { class: "nm", text: p.nome }), el("span", { class: "br" }, [x.i]), x.b])); }
      var f = r.length - r.replace(/[01]/g, "").length;
      x.i.style.transform = "scaleX(" + (f / r.length).toFixed(3) + ")";
      var tx = f + "/" + r.length; if (x.b.textContent !== tx) x.b.textContent = tx;
    });
  }
  function smRisDisegna(ui, vm, cb, tema) {
    var v = ui.vSm, el = ui.el, b = v.ris, X = vm.sm.ris || { righe: [] }; vuota(b);
    function nomeId(id) { var p = vm.players.filter(function (q) { return q.id === id; })[0]; return p ? p.nome : "?"; }
    b.appendChild(el("div", { class: "quiz-smtit", text: "🔀 " + tema.nome }));
    var posti = [], ult = null, pos = 0;
    X.righe.forEach(function (x, i) { if (x.pt !== ult) { pos = i + 1; ult = x.pt; } posti.push(pos); });
    var med = medaglie(posti), lista = el("div", { class: "quiz-smrighe" });
    X.righe.forEach(function (x, i) {
      var pt = el("b", { text: conSegno(x.pt), class: x.pt < 0 ? "neg" : !x.pt ? "zero" : "" });
      lista.appendChild(el("div", { class: "quiz-smriga" + (x.id === cb.myId ? " io" : "") }, [el("span", { class: "md", text: med[i] }),
        el("span", { class: "nm", text: nomeId(x.id) }), el("span", { class: "gs", text: x.g + " giuste su " + x.f }), pt]));
    });
    b.appendChild(lista);
    var pr = el("div", { class: "quiz-smpremi" }), riga = function (pezzi) { pr.appendChild(el("span", {}, pezzi.map(function (z) { return typeof z === "string" ? document.createTextNode(z) : z; }))); };
    if (X.top) riga(["🏆 Smistatore migliore: ", el("em", { text: nomeId(X.top) })]);
    if (X.veloce) { var fv = (X.righe.filter(function (x) { return x.id === X.veloce; })[0] || {}).f || 0; riga(["⚡ Il più veloce: ", el("em", { text: nomeId(X.veloce) }), " · " + fv + " parole"]); }
    if (X.trap && tema.p[X.trap.i]) { var wt = tema.p[X.trap.i]; riga(["😈 La trappola: ", el("em", { text: "«" + wt[0] + "»" }), " era «" + (wt[1] ? tema.dx : tema.sx) + "» · sbagliata da " + X.trap.n]); }
    if (pr.firstChild) b.appendChild(pr);
    b.classList.remove("entra"); void b.offsetWidth; b.classList.add("entra");
    var io = X.righe.filter(function (x) { return x.id === cb.myId; })[0];
    suona(io ? (io.pt > 0 ? "giusta" : io.pt < 0 ? "sbagliata" : "tocco") : "vince");
  }

  // ----- 🔗 l'Abbinamento (sul telefono) -----
  var AB_COLORI = ["#4fd8ff", "#ffc247", "#3ee0a8", "#c3a6ff", "#ff9a4a"];   // (una coppia giusta: i due pezzi e la linea dello stesso colore)
  function rgba(hex, a) { var n = parseInt(hex.slice(1), 16); return "rgba(" + (n >> 16 & 255) + "," + (n >> 8 & 255) + "," + (n & 255) + "," + a + ")"; }
  function vistaAb(ui) {
    var el = ui.el, box = el("div", { class: "quiz-v quiz-vab" });
    var v = { box: box, k: null, kg: null, modo: null, tema: null, mie: [], r: "", kk: 0, e: 0, mosse: [], g: -1, sel: null, col: null, gr: null, fermo: false, vibrato: false, conto: null, gl: null, grs: {} };
    v.intro = el("div", { class: "quiz-smintro" }); v.gioco = el("div", { class: "quiz-smgioco" });
    v.guarda = el("div", { class: "quiz-smguarda" }); v.ris = el("div", { class: "quiz-smris" });
    [v.intro, v.gioco, v.guarda, v.ris].forEach(function (n) { box.appendChild(n); });
    function tasto(e) {   // ⌨️ 1-5 i pezzi di sinistra, A-E quelli di destra (dall'alto), Esc toglie la scelta
      if (UI && UI !== ui || !document.body.contains(ui.s)) { document.removeEventListener("keydown", tasto); return; }
      if (ui.vista !== "ab" || v.modo !== "gioco" || v.fermo || !v.col || e.ctrlKey || e.metaKey || e.altKey) return;
      var k = String(e.key || "").toLowerCase(), i = k.length === 1 ? "12345".indexOf(k) : -1, j = k.length === 1 ? "abcde".indexOf(k) : -1;
      if (i >= 0 && v.col.sx[i]) { e.preventDefault(); abTocca(ui, v.col.sx[i]); }
      else if (j >= 0 && v.col.dx[j]) { e.preventDefault(); abTocca(ui, v.col.dx[j]); }
      else if (e.key === "Escape" && v.sel) abSel(v, null);
    }
    document.addEventListener("keydown", tasto);
    return v;
  }
  function aggiornaAb(ui, vm, cb) {
    var v = ui.vAb, S = vm.ab, tema = S && temaAbDi(S.tema);
    if (!S || !tema) { v.box.setAttribute("data-m", "nessuno"); return; }   // (un tema che questo telefono non ha: un'app di prima)
    var gioca = !ui.guardo && !ui.aspetto && !!(S.ord && S.ord[cb.myId] && S.r && S.r[cb.myId]);
    var modo = vm.passo === "abIntro" ? "intro" : vm.passo === "abRis" ? "ris" : gioca ? "gioco" : "guarda";
    var kg = vm.partita + "|" + vm.giro + "|" + S.tema;
    if (v.kg !== kg) { v.kg = kg; v.tema = tema; v.mie = []; v.r = ""; v.kk = 0; v.e = 0; v.mosse = []; v.g = -1; v.sel = null; v.col = null; v.gr = null; v.fermo = v.vibrato = false; abSegnaTema(S.tema); }
    var k = kg + "|" + modo + "|" + (vm.rip || 0);
    if (v.k !== k) {
      v.k = k; v.modo = modo; v.box.setAttribute("data-m", modo);
      if (modo === "intro") abIntroDisegna(ui, vm, tema);
      else if (modo === "gioco") abGiocoDisegna(ui, vm, cb, tema);
      else if (modo === "guarda") abGuardaDisegna(ui, vm, tema);
      else abRisDisegna(ui, vm, cb, tema);
    } else if (modo === "gioco" && ((S.k || {})[cb.myId] || 0) > v.kk && !v.fermo) abGiocoDisegna(ui, vm, cb, tema);   // (ho ricaricato e chi tiene la partita ha preso coppie che io non so: mi rimetto in pari)
    if (modo === "guarda") abGuardaAgg(ui, vm);
  }
  function abTeste(ui, tema) { return ui.el("div", { class: "quiz-abteste" }, [ui.el("span", { class: "sx", text: tema.sx }), ui.el("span", { class: "dx", text: tema.dx })]); }
  function abIntroDisegna(ui, vm, tema) {
    var v = ui.vAb, el = ui.el, b = v.intro, S = vm.ab; vuota(b);
    b.appendChild(el("div", { class: "quiz-smsorpresa", text: "🔗 Sfida a sorpresa!" }));
    b.appendChild(el("div", { class: "quiz-smico" }, [ico(el, tema.em, tema.icona, "", true)]));
    b.appendChild(el("div", { class: "quiz-smnome", text: tema.nome }));
    b.appendChild(el("div", { class: "quiz-abvs" }, [el("span", { class: "sx", text: tema.sx }), el("i", { text: "🔗" }), el("span", { class: "dx", text: tema.dx })]));
    var sp = el("div", { class: "quiz-smspiega" });
    sp.innerHTML = (smPuntatore() ? "Clicca un pezzo a sinistra e poi il suo compagno a destra (o i tasti 1-5 e A-E)." : "Tocca un pezzo a sinistra e poi il suo compagno a destra.") +
      " Coppia giusta <b>+100</b>, sbagliata <b>−100</b>. Finite 5 coppie ne arrivano altre 5: hai " + S.sec + " secondi, chi è veloce ne fa di più!";
    b.appendChild(sp);
    v.contoEl = el("div", { class: "quiz-smconto" }); b.appendChild(v.contoEl); v.conto = null;
    b.classList.remove("entra"); void b.offsetWidth; b.classList.add("entra");
    if (!ui.guardo) suona("arg");
  }
  function abGiocoDisegna(ui, vm, cb, tema) {
    var v = ui.vAb, S = vm.ab, el = ui.el, g = v.gioco; vuota(g);
    v.mie = S.ord[cb.myId].map(function (pi) { return S.par[pi]; });   // (i numeri del tema, nel mio ordine)
    var hr = S.r[cb.myId] || "", r = "", hk = (S.k || {})[cb.myId] || 0;
    for (var i = 0; i < v.mie.length; i++) r += v.r.charAt(i) === "1" || hr.charAt(i) === "1" ? "1" : ".";
    v.r = r; v.e = Math.max(v.e, (S.e || {})[cb.myId] || 0);
    if (hk > v.kk) { v.kk = hk; v.mosse = []; }
    v.barra = el("div", { class: "quiz-smbar" }, [v.bar = el("i")]);
    v.conta = el("span"); v.pt = el("b"); v.piu = el("span", { class: "quiz-smpiu" });
    v.tav = el("div", { class: "quiz-abtav" }, [v.fermoBox = el("div", { class: "quiz-smfermo" })]);
    v.aiuto = el("div", { class: "quiz-smaiuto" + (r.indexOf("1") >= 0 || v.e ? " via" : ""), text: smPuntatore() ? "🖱️ Clicca un pezzo e il suo compagno, o usa i tasti 1-5 e A-E" : "👆 Tocca un pezzo, poi il suo compagno" });
    [el("div", { class: "quiz-smtesta" }, [ico(el, tema.em, tema.icona), el("span", { text: tema.nome })]), v.barra,
      el("div", { class: "quiz-smstato" }, [v.conta, v.pt, v.piu]), v.teste = abTeste(ui, tema), v.tav, v.aiuto].forEach(function (n) { g.appendChild(n); });
    v.g = -1; v.sel = null; v.col = null; v.gr = null; v.fermo = false;
    if (window.ResizeObserver) { if (!v.ro) v.ro = new ResizeObserver(function () { abRimisura(v); }); v.ro.disconnect(); v.ro.observe(v.tav); }
    abConta(ui);
    abGruppoMostra(ui, false);
  }
  function abConta(ui) {
    var v = ui.vAb, f = v.r.replace(/[^1]/g, "").length, pt = (f - v.e) * SM_PUNTI;
    v.conta.textContent = "🔗 " + f + " / " + v.mie.length;
    v.pt.textContent = conSegno(pt); v.pt.classList.toggle("neg", pt < 0);
  }
  // le 5 coppie del gruppo dove sono: le due colonne in due ordini diversi (uguali a ogni disegno, anche dopo una ricarica)
  function abGruppoMostra(ui, anim) {
    var v = ui.vAb, el = ui.el, g = abGruppoDi(v.r);
    if (v.gr) { var vecchio = v.gr; v.gr = null; vecchio.classList.add("esce"); setTimeout(function () { if (vecchio.parentNode) vecchio.parentNode.removeChild(vecchio); }, 260); }
    if (g < 0) { v.col = null; return abFermo(ui, "✅ Finite tutte!", "Aspetta gli altri"); }
    v.g = g; v.sel = null; v.nf = 0;
    var pos = abGruppo(v.r.length, g), seme = [ui.vm.partita, ui.vm.giro, v.tema.id, ui.cb.myId, g].join("|");
    var os = abColonna(pos, seme + "|s"), od = abColonna(pos, seme + "|d");
    if (od.join() === os.join()) od.push(od.shift());   // (mai le due colonne nello stesso ordine)
    var gr = el("div", { class: "quiz-abgr" + (anim ? " entra" : "") }), cs = el("div", { class: "quiz-abcol" }), cd = el("div", { class: "quiz-abcol" });
    v.col = { sx: os.map(function (x, i) { return abPezzo(ui, cs, x, 0, i); }), dx: od.map(function (x, i) { return abPezzo(ui, cd, x, 1, i); }) };
    gr.appendChild(cs); gr.appendChild(cd);
    v.tav.insertBefore(gr, v.fermoBox); v.gr = gr;
    abAdatta(v.col.sx.concat(v.col.dx)); abTesteGiu(v);
    pos.forEach(function (x) {
      abSegna(abChiave(v.tema, v.mie[x]));   // 👥 le coppie che ho visto
      if (v.r.charAt(x) === "1") abFatta(ui, v.col.sx[os.indexOf(x)], v.col.dx[od.indexOf(x)], false);   // (già unite prima di una ricarica)
    });
  }
  function abPezzo(ui, col, x, lato, i) {
    var v = ui.vAb, w = v.tema.p[v.mie[x]], el = ui.el, tx = String(w[lato]);
    var b = el("div", { class: "quiz-abp " + (lato ? "dx" : "sx") }, [el("span", { class: "tx", text: tx })]);
    b.__f0 = tx.length <= 10 ? 1 : tx.length <= 16 ? 0.94 : tx.length <= 22 ? 0.88 : 0.82; b.style.setProperty("--abf", b.__f0 + "rem");
    if (smPuntatore()) b.appendChild(el("i", { class: "kb", text: lato ? "ABCDE".charAt(i) : String(i + 1) }));
    b.__x = x; b.__l = lato;
    b.addEventListener("pointerdown", function (e) { if (e.pointerType === "mouse" && e.button !== 0) return; e.preventDefault(); abTocca(ui, b); });
    col.appendChild(b);
    return b;
  }
  // le scritte che non ci stanno si rimpiccioliscono (prima si legge tutto, poi si scrive: una misura sola per giro)
  function abAdatta(lista, daCapo) {
    if (daCapo) lista.forEach(function (b) { if (b.__f0) b.style.setProperty("--abf", b.__f0 + "rem"); });
    for (var giro = 0; giro < 9; giro++) {
      var troppo = lista.filter(function (b) {
        var t = b.firstChild, fz = parseFloat(b.style.getPropertyValue("--abf")) * 16 || 16;
        return t.scrollWidth > b.clientWidth - 10 || t.offsetHeight > b.clientHeight - 6 || t.offsetHeight > fz * 1.14 * 2 + 3;   // (più larga della carta, più alta, o su più di due righe)
      });
      if (!troppo.length) return;
      troppo.forEach(function (b) { var f = parseFloat(b.style.getPropertyValue("--abf")) || 1; b.style.setProperty("--abf", Math.max(0.6, f - 0.05).toFixed(2) + "rem"); });
    }
  }
  function abSel(v, b) { if (v.sel) v.sel.classList.remove("sel"); v.sel = b; if (b) b.classList.add("sel"); }
  // un tocco: il primo pezzo si accende, il secondo (dell'altra colonna) fa la coppia; lo stesso pezzo di nuovo la toglie
  function abTocca(ui, b) {
    var v = ui.vAb; if (v.fermo || v.modo !== "gioco" || b.__fatto || !b.parentNode || b.parentNode.parentNode !== v.gr) return;
    if (!v.sel || v.sel === b || v.sel.__l === b.__l) return abSel(v, v.sel === b ? null : b);
    var a = v.sel.__l ? b : v.sel, d = v.sel.__l ? v.sel : b;   // (a: il pezzo di sinistra, d: quello di destra)
    abSel(v, null);
    abUnisci(ui, a, d);
  }
  function abUnisci(ui, a, d) {
    var v = ui.vAb, x = a.__x, y = d.__x, giusta = x === y;
    v.kk++; v.mosse.push({ k: v.kk, x: x, y: y, t: Date.now() });
    if (ui.cb) ui.cb.onMossa({ a: "ab", k: v.kk, x: x, y: y });
    if (giusta) { v.r = v.r.slice(0, x) + "1" + v.r.slice(x + 1); abFatta(ui, a, d, true); }
    else {
      v.e++;
      var l = abLinea(ui, a, d, "#ff5c7a", true); l.classList.add("no");
      [a, d].forEach(function (b) { b.classList.remove("no"); void b.offsetWidth; b.classList.add("no"); });
      setTimeout(function () { a.classList.remove("no"); d.classList.remove("no"); l.classList.add("via"); }, 520);
      setTimeout(function () { if (l.parentNode) l.parentNode.removeChild(l); }, 1000);
    }
    v.piu.textContent = giusta ? "+" + SM_PUNTI : "−" + SM_PUNTI; v.piu.className = "quiz-smpiu " + (giusta ? "ok" : "no"); void v.piu.offsetWidth; v.piu.classList.add("su");
    suona(giusta ? "smOk" : "smNo");
    abConta(ui);
    v.aiuto.classList.add("via");
    if (giusta && abGruppoDi(v.r) !== v.g) { var gNow = v.gr; setTimeout(function () { if (v.modo === "gioco" && !v.fermo && v.gr === gNow) abGruppoMostra(ui, true); }, 380); }
  }
  // una coppia giusta: i due pezzi e la linea del colore della coppia
  function abFatta(ui, a, d, anim) {
    var v = ui.vAb, c = AB_COLORI[(v.nf = (v.nf || 0) + 1) % AB_COLORI.length];
    [a, d].forEach(function (b) { b.__fatto = true; b.classList.add("fatto"); b.style.setProperty("--abc", c); b.style.background = rgba(c, 0.22); });
    abLinea(ui, a, d, c, anim);
  }
  function abLinea(ui, a, d, colore, anim) {
    var gr = a.parentNode && a.parentNode.parentNode; if (!gr) return ui.el("i");
    var l = ui.el("i", { class: "quiz-abl" }); l.__a = a; l.__d = d;
    l.style.setProperty("--abc", colore);
    var ang = abMettiLinea(l);
    gr.appendChild(l);
    if (anim && l.animate) l.animate([{ transform: "rotate(" + ang + "deg) scaleX(0)" }, { transform: "rotate(" + ang + "deg) scaleX(1)" }], { duration: 150, easing: "ease-out" });
    return l;
  }
  function abMettiLinea(l) {
    var a = l.__a, d = l.__d, x1 = a.offsetLeft + a.offsetWidth, y1 = a.offsetTop + a.offsetHeight / 2, x2 = d.offsetLeft, y2 = d.offsetTop + d.offsetHeight / 2;
    var dx = x2 - x1, dy = y2 - y1, ang = (Math.atan2(dy, dx) * 180 / Math.PI).toFixed(2);
    l.style.left = x1.toFixed(1) + "px"; l.style.top = y1.toFixed(1) + "px"; l.style.width = Math.sqrt(dx * dx + dy * dy).toFixed(1) + "px";
    l.style.transform = "rotate(" + ang + "deg)";
    return ang;
  }
  // lo schermo cambia misura (telefono girato, la barra del browser): le scritte si riadattano e le linee tornano tra i loro pezzi
  function abRimisura(v) {
    if (!v.gr || !v.col) return;
    abAdatta(v.col.sx.concat(v.col.dx), true);
    [].forEach.call(v.gr.querySelectorAll(".quiz-abl"), function (l) { if (l.__a) abMettiLinea(l); });
    abTesteGiu(v);
  }
  // le scritte delle colonne («SQUADRA», «CITTÀ») scendono fin sopra le carte, che stanno al centro dello spazio (solo transform)
  function abTesteGiu(v) {
    if (!v.teste || !v.col || !v.col.sx[0]) return;
    var giu = Math.max(0, v.col.sx[0].offsetTop - 6);
    v.teste.style.transform = giu ? "translateY(" + giu + "px)" : "";
  }
  function abFermo(ui, testo, sotto) {
    var v = ui.vAb; if (v.fermo && v.fermoTesto === testo) return;
    v.fermo = true; v.fermoTesto = testo; abSel(v, null);
    if (v.gr) { var vecchio = v.gr; v.gr = null; vecchio.classList.add("esce"); setTimeout(function () { if (vecchio.parentNode) vecchio.parentNode.removeChild(vecchio); }, 260); }
    vuota(v.fermoBox);
    v.fermoBox.appendChild(ui.el("div", { text: testo }));
    v.fermoBox.appendChild(ui.el("small", { text: (sotto ? sotto + " · " : "") + v.pt.textContent + " punti" }));
    v.fermoBox.classList.remove("on"); void v.fermoBox.offsetWidth; v.fermoBox.classList.add("on");
    if (!v.vibrato && (v.kk > 0 || v.r.indexOf("1") >= 0)) { v.vibrato = true; vibra(60); }   // (una volta sola, alla fine)
  }
  function tempoAb(ui) {
    var v = ui.vAb, vm = ui.vm, S = vm && vm.ab; if (!S) return false;
    var resta = ui.fine - Date.now();
    if (v.modo === "intro") {
      var s = Math.max(0, Math.ceil(resta / 1000));
      if (s !== v.conto && v.contoEl) { v.conto = s; v.contoEl.textContent = s > 0 && s <= 3 ? String(s) : s > 0 ? "" : "Via!"; if (s > 0 && s <= 3 && !ui.guardo) suona("conto"); }
      return resta > -300;
    }
    if (v.modo === "gioco" || v.modo === "guarda") {
      var q = Math.max(0, Math.min(1, resta / (S.sec * 1000))), bar = v.modo === "gioco" ? v.bar : v.gbar, barra = v.modo === "gioco" ? v.barra : v.gbarra;
      if (bar) bar.style.transform = "scaleX(" + q.toFixed(4) + ")";
      if (barra) barra.classList.toggle("poco", resta < 5000);
      if (v.modo === "gioco" && resta <= 0 && !v.fermo) abFermo(ui, "⏰ Tempo!", "");
      return resta > 0;
    }
    return false;
  }
  function abGuardaDisegna(ui, vm, tema) {
    var v = ui.vAb, el = ui.el, b = v.guarda; vuota(b);
    b.appendChild(el("div", { class: "quiz-smtesta" }, [ico(el, tema.em, tema.icona), el("span", { text: tema.nome })]));
    b.appendChild(v.gbarra = el("div", { class: "quiz-smbar" }, [v.gbar = el("i")]));
    b.appendChild(el("div", { class: "quiz-abvs" }, [el("span", { class: "sx", text: tema.sx }), el("i", { text: "🔗" }), el("span", { class: "dx", text: tema.dx })]));
    b.appendChild(el("div", { class: "quiz-smaiuto", text: ui.aspetto ? "✋ Tu entri alla prossima categoria: guarda come vanno!" : "👀 Ognuno unisce le stesse coppie, in un ordine tutto suo" }));
    b.appendChild(v.gl = el("div", { class: "quiz-smgl" })); v.grs = {};
  }
  function abGuardaAgg(ui, vm) {
    var v = ui.vAb, S = vm.ab, el = ui.el; if (!v.gl) return;
    vm.players.forEach(function (p) {
      var r = S.r[p.id]; if (!r) return;
      var x = v.grs[p.id];
      if (!x) { x = v.grs[p.id] = { i: el("i"), b: el("b") }; v.gl.appendChild(el("div", { class: "quiz-smgr" }, [el("span", { class: "nm", text: p.nome }), el("span", { class: "br" }, [x.i]), x.b])); }
      var f = r.replace(/[^1]/g, "").length;
      x.i.style.transform = "scaleX(" + (f / r.length).toFixed(3) + ")";
      var tx = f + "/" + r.length; if (x.b.textContent !== tx) x.b.textContent = tx;
    });
  }
  function abRisDisegna(ui, vm, cb, tema) {
    var v = ui.vAb, el = ui.el, b = v.ris, X = vm.ab.ris || { righe: [] }; vuota(b);
    function nomeId(id) { var p = vm.players.filter(function (q) { return q.id === id; })[0]; return p ? p.nome : "?"; }
    b.appendChild(el("div", { class: "quiz-smtit", text: "🔗 " + tema.nome }));
    var posti = [], ult = null, pos = 0;
    X.righe.forEach(function (x, i) { if (x.pt !== ult) { pos = i + 1; ult = x.pt; } posti.push(pos); });
    var med = medaglie(posti), lista = el("div", { class: "quiz-smrighe" });
    X.righe.forEach(function (x, i) {
      var pt = el("b", { text: conSegno(x.pt), class: x.pt < 0 ? "neg" : !x.pt ? "zero" : "" });
      lista.appendChild(el("div", { class: "quiz-smriga" + (x.id === cb.myId ? " io" : "") }, [el("span", { class: "md", text: med[i] }),
        el("span", { class: "nm", text: nomeId(x.id) }), el("span", { class: "gs", text: x.g + " ✓" + (x.e ? " · " + x.e + " ✗" : "") }), pt]));
    });
    b.appendChild(lista);
    var pr = el("div", { class: "quiz-smpremi" }), riga = function (pezzi) { pr.appendChild(el("span", {}, pezzi.map(function (z) { return typeof z === "string" ? document.createTextNode(z) : z; }))); };
    if (X.top) riga(["🔗 Re degli abbinamenti: ", el("em", { text: nomeId(X.top) })]);
    if (X.veloce) { var gv = (X.righe.filter(function (x) { return x.id === X.veloce; })[0] || {}).g || 0; riga(["⚡ Il più veloce: ", el("em", { text: nomeId(X.veloce) }), " · " + gv + " coppie"]); }
    var ta = X.trap && tema.p[X.trap.a], tb = X.trap && tema.p[X.trap.b];
    if (ta && tb) riga(["😈 La trappola: ", el("em", { text: "«" + ta[0] + "» con «" + tb[1] + "»" }), ", ma era «" + ta[1] + "» · sbagliata da " + X.trap.n]);
    if (pr.firstChild) b.appendChild(pr);
    b.classList.remove("entra"); void b.offsetWidth; b.classList.add("entra");
    var io = X.righe.filter(function (x) { return x.id === cb.myId; })[0];
    suona(io ? (io.pt > 0 ? "giusta" : io.pt < 0 ? "sbagliata" : "tocco") : "vince");
  }

  // ----- un solo giro di disegno a fotogrammi: la barra del voto e la luce, il conto, il tempo della domanda e le bombe -----
  function avviaLoop(ui) {
    if (ui.loopOn) return; ui.loopOn = true;
    requestAnimationFrame(function f() {
      if (!ui.loopOn || UI !== ui || !document.body.contains(ui.s)) { ui.loopOn = false; return; }
      var ancora = false;
      if (ui.vista === "voto" && tempoVoto(ui)) ancora = true;
      if (ui.vista === "arg" && contoArg(ui)) ancora = true;
      if (ui.vista === "dom" && tempoDom(ui)) ancora = true;
      if (ui.vista === "pot" && contoPot(ui)) ancora = true;
      if (ui.vista === "sm" && tempoSm(ui)) ancora = true;
      if (ui.vista === "ab" && tempoAb(ui)) ancora = true;
      if (ancora) requestAnimationFrame(f); else ui.loopOn = false;
    });
  }

  // ----- i miei POTERI all'annuncio della 1ª categoria: si vedono, ma si tirano dalla domanda 2 nella loro schermata -----
  function vassoio(ui) {
    var vm = ui.vm; if (!vm) return;
    var el = ui.el, mostra = !ui.guardo && !ui.aspetto && vm.fase === "gioco" && vm.passo === "argomento" && vm.giro === 1 && MIA.mano.length > 0;
    var k = [mostra, vm.partita, MIA.mano.join(",")].join("|");
    if (ui.kVas === k) return;
    ui.kVas = k;
    var box = ui.vas; vuota(box);
    box.classList.toggle("via", !mostra);
    box.classList.add("muto");
    if (!mostra) return;
    box.appendChild(el("div", { class: "quiz-vnota", text: vm.uno ? "⚡ I tuoi poteri: uno per categoria, dalla domanda 2" : "⚡ I tuoi poteri: si mandano dalla domanda 2" }));
    box.appendChild(manoMuta(ui));
  }
  function manoMuta(ui) {
    var el = ui.el, row = el("div", { class: "quiz-carte muta" + (MIA.mano.length > 5 ? " due" : "") });   // (22 dic 2026: con 8 poteri in fila i nomi si montavano uno sull'altro, «GiostraGhiaccio»: due file da 4)
    MIA.mano.forEach(function (tp) { row.appendChild(el("span", { class: "quiz-carta" }, [icoP(el, tp), el("span", { text: MALUS[tp].nome })])); });
    return row;
  }

  // ----- ⚡ I POTERI (5 dic 2026 sera, il proprietario: «facciamo vedere bene in grande i poteri con una descrizione… se lo clicchi dice
  //       a chi mandarlo… una schermata di 7-8 secondi»). Prima di ogni domanda tranne la prima della partita. Ognuno vede i SUOI poteri
  //       grandi (immagine, nome, cosa fa; quelli usati spenti); tocca un potere → «A chi lo mandi?» coi gettoni degli altri (spenti col
  //       perché); tocca la persona → il potere vola sul suo punteggio. «‹ Indietro» prima di scegliere la persona; «Non tiro»; uno a
  //       domanda. Tutti vedono chi ha già tirato a chi; chi guarda o ha finito i poteri vede solo quello, in grande.
  // 🎨 i poteri disegnati da Gemini (carte/quiz/poteri/<nome>.webp: fondo tolto, 192 px, trasparenti; 5 dic 2026 sera). Ci sono tutti e 8 (Buio e Una alla volta dal 13 dic 2026);
  //    un potere nuovo senza immagine usa l'emoji 3D. Le stesse immagini, piccole, ovunque c'è il potere (punteggi, colpi, tiri, bombe).
  var POTERI_IMG = { melma: 1, bombe: 1, ghiaccio: 1, giostra: 1, tarlo: 1, fretta: 1, buio: 1, fantasma: 1 };   // (🔦👻 dal 13 dic 2026)
  function immPotere(el, tipo, cls) {
    var M = MALUS[tipo];
    return POTERI_IMG[tipo] ? immagine(el, "carte/quiz/poteri/" + tipo + ".webp", M.e, cls) : ico(el, M.f, M.e, cls, true);
  }
  // ⭐ le stelline (disegnate: d'oro come il numero dei punti, uguali su ogni telefono)
  var NOMI_D = { 1: "Facile", 2: "Media", 3: "Difficile" };
  var STELLA = "M12 1.8l3 6.4 7 .8-5.2 4.8 1.4 6.9L12 17.2l-6.2 3.5 1.4-6.9L2 9l7-.8z";
  function stelle(el, box, d) {
    vuota(box); d = livDi(d);
    for (var i = 0; i < d; i++) box.insertAdjacentHTML("beforeend", '<svg class="quiz-stella" viewBox="0 0 24 24" aria-hidden="true"><path d="' + STELLA + '"/></svg>');
    box.className = box.className.replace(/ ?quiz-d[123]/g, "") + " quiz-d" + d;
  }
  function icoP(el, tipo, cls) {   // il potere piccolo
    var M = MALUS[tipo];
    return POTERI_IMG[tipo] ? immagine(el, "carte/quiz/poteri/" + tipo + ".webp", M.e, cls) : ico(el, M.f, M.e, cls);
  }
  function vistaPot(ui) {
    var el = ui.el, box = el("div", { class: "quiz-v quiz-vpot" });
    var v = { box: box, kC: null, kS: null, kT: null, nq: null, conto0: null };
    v.tit = el("div", { class: "quiz-ptit" }); v.conto = el("div", { class: "quiz-pconto" });
    v.sotto = el("div", { class: "quiz-psotto" });
    v.carte = el("div", { class: "quiz-pcarte" });
    v.scelta = el("div", { class: "quiz-pscelta" });
    v.vetrina = el("div", { class: "quiz-pvetrina" });
    v.corpo = el("div", { class: "quiz-pcorpo" }, [v.carte, v.scelta, v.vetrina]);
    v.stato = el("div", { class: "quiz-pstato" });
    v.tiri = el("div", { class: "quiz-ptiri" });
    v.no = el("button", { class: "quiz-pno", text: "Non tiro", onclick: function () { nonTiro(ui); } });
    [el("div", { class: "quiz-ptesta" }, [v.tit, v.conto]), v.sotto, v.corpo, v.stato, v.tiri, v.no].forEach(function (n) { box.appendChild(n); });
    if (window.ResizeObserver) new ResizeObserver(function () { adattaPot(ui); }).observe(box);
    return v;
  }
  // a chi posso mandare il potere tipo (senza tipo: se posso mandare almeno uno dei miei); il perché di chi non si può
  function bersagliPot(ui, vm, tipo) {
    var colpiti = MIA.giro === vm.giro ? MIA.colpiti : [];
    return vm.players.filter(function (p) { return !p.via && p.id !== ui.cb.myId; }).map(function (p) {
      var su = (vm.tipiIn || {})[p.id] || [], perche = "";
      if (colpiti.indexOf(p.id) >= 0) perche = "Già colpito: alla prossima categoria";
      else if ((vm.pieni || []).indexOf(p.id) >= 0) perche = "Ha già 3 poteri";
      else if (tipo && su.indexOf(tipo) >= 0) perche = "Ha già " + conArt(tipo);
      else if (!tipo && !MIA.mano.some(function (m) { return su.indexOf(m) < 0; })) perche = "Ha già i tuoi poteri";
      return { p: p, perche: perche };
    });
  }
  function statoPot(ui, vm) {
    if (ui.guardo || ui.aspetto) return "guardo";
    if (MIA.per && MIA.per === vm.nq + 1 && MIA.chi) return "tirato";
    if (vm.uno && MIA.partita === vm.partita && MIA.giro === vm.giro && (MIA.colpiti || []).length) return "categoria";   // ⚡ ha già tirato in questa categoria
    if ((vm.passa || []).indexOf(ui.cb.myId) >= 0 || ui.passato === vm.partita + "|" + vm.nq) return "passo";
    if (ui.inviando) return "invio";
    if (!MIA.mano.length) return "finiti";
    if (!bersagliPot(ui, vm, null).some(function (b) { return !b.perche; })) return "nessuno";
    return "scegli";
  }
  function potRidisegna(ui) { if (ui && ui.vm && ui.vista === "pot") aggiornaPot(ui, ui.vm, ui.cb); }
  function aggiornaPot(ui, vm, cb) {
    var v = ui.vPot, el = ui.el, my = cb.myId, nd = vm.ndP || vm.nd + 1;
    if (v.nq !== vm.partita + "|" + vm.nq) {   // una schermata nuova: i tiri che ci sono già non volano
      v.nq = vm.partita + "|" + vm.nq; ui.selP = null; ui.inviando = false; v.kC = v.kS = v.kT = null;
      (vm.colpi || []).forEach(function (c) { ui.volati[vm.partita + "|" + vm.nq + "|" + c.da] = 1; });
      v.box.classList.remove("entra"); void v.box.offsetWidth; v.box.classList.add("entra");
      if (!ui.guardo) suona("poteri");
    }
    var st = statoPot(ui, vm);
    // 🏆 (13 dic 2026 sera, il proprietario: «quando non hai poteri da lanciare, si può mostrare la classifica parziale di quel momento e
    //    sotto la scritta che fa capire che gli altri stanno scegliendo i poteri») chi aspetta (ha già tirato nella categoria, ha finito i poteri,
    //    non può colpire nessuno, «Non tiro», chi guarda; chi ha appena tirato dopo il volo del potere) vede la classifica di quel momento
    if (st === "tirato") { var kt = vm.partita + "|" + vm.nq; if (ui.tiratoK !== kt) { ui.tiratoK = kt; ui.tiratoA = Date.now(); setTimeout(function () { potRidisegna(ui); }, 820); } }
    var guarda = st === "guardo" || st === "finiti" || st === "categoria" || st === "nessuno" || st === "passo" || (st === "tirato" && Date.now() - (ui.tiratoA || 0) >= 800);
    if (st !== "scegli") ui.selP = null;
    v.box.classList.toggle("guarda", guarda);
    ui.scena.classList.toggle("pot-attesa", guarda);   // 🏆 chi aspetta: la classifica grande al posto dei punteggi in alto
    var tit = guarda ? "🏆 La classifica" : "⚡ I tuoi poteri";
    if (v.tit.textContent !== tit) v.tit.textContent = tit;
    var sotto = guarda ? ""
      : st === "scegli" && !ui.selP ? (vm.uno ? "Uno per categoria: toccane uno e mandalo a un avversario. Arriva alla domanda " + nd : "Toccane uno e mandalo a un avversario: arriva alla domanda " + nd) : "";
    if (v.sotto.textContent !== sotto) v.sotto.textContent = sotto;
    if (!guarda) cartePot(ui, vm, st);
    var sce = st === "scegli" && !!ui.selP;
    v.corpo.classList.toggle("sceglie", sce);
    if (sce) sceltaPot(ui, vm); else v.kS = null;
    // il mio stato, in una riga
    var mio = (vm.colpi || []).filter(function (c) { return c.da === my; })[0], stato = "", ok = false;
    if (st === "tirato") { ok = true; stato = mio ? "✅ " + MALUS[mio.m].nome + " a " + nomeIn(vm, mio.a, my) + ": arriva alla domanda " + nd : "✅ Potere mandato a " + MIA.chi; }
    else if (st === "invio") stato = "⏳ Lo mando…";
    else if (st === "passo") stato = "👍 Questa volta non tiri";
    else if (st === "nessuno") stato = "Questa volta non puoi colpire nessuno";
    if (guarda) {   // 🏆 sotto la classifica, una riga sola
      var dopo = " Gli altri stanno scegliendo…";
      stato = st === "guardo" ? "⏳ Stanno scegliendo i poteri…" : st === "categoria" ? "⚡ Il tuo potere per questa categoria l'hai già usato." + dopo
        : st === "finiti" ? "⚡ Hai finito i poteri." + dopo : st === "nessuno" ? "⚡ Adesso non puoi colpire nessuno." + dopo
        : st === "passo" ? "👍 Questa volta non tiri." + dopo : mio ? "✅ " + MALUS[mio.m].nome + " a " + nomeIn(vm, mio.a, my) + "." + dopo : "✅ Potere mandato." + dopo;
      ok = false;
    }
    if (v.stato.textContent !== stato) v.stato.textContent = stato;
    v.stato.classList.toggle("ok", ok);
    v.no.classList.toggle("via", st !== "scegli" || !!ui.selP || !!vm.uno);   // (mentre scegli la persona c'è «‹ Indietro»; ⚡ con un potere per categoria «Non tiro» è un riquadro come gli altri)
    tiriPot(ui, vm, guarda);
    adattaPot(ui);
  }
  function cartePot(ui, vm, st) {
    var v = ui.vPot, el = ui.el;
    var tutte = (MIA.tutte && MIA.tutte.length ? MIA.tutte : MIA.mano).slice();
    MIA.mano.forEach(function (m) { if (tutte.indexOf(m) < 0) tutte.push(m); });   // (un potere tornato indietro: chi doveva riceverlo è uscito)
    if (vm.uno) tutte = TIPI.filter(function (tp) { return tutte.indexOf(tp) >= 0; }).concat(tutte.filter(function (tp) { return TIPI.indexOf(tp) < 0; }));   // (sempre nello stesso ordine)
    var k = [vm.partita, vm.nq, st, tutte.join(","), MIA.mano.join(","), !!vm.uno].join("|");
    if (v.kC === k) return;
    v.kC = k; vuota(v.carte);
    // 🖐️ (26 dic 2026, il proprietario: «appena si apre la schermata sono tutti piccolini con le descrizioni piccoline. Appena lancio un potere poi
    //    diventano più grandi e visti meglio»): una FILA di riquadri uguali, uno per riga: immagine, nome, una riga corta. Solo i poteri che ho
    //    ancora (quelli usati spariscono) e «Non tiro»; la griglia tiene le righe della mano piena, così la misura non cambia mai da 4 a 1.
    //    I 9 riquadri della schermata di prima (n9) restano solo per chi tiene la partita con l'app di prima (8 poteri in mano).
    // ⚡ (13 dic 2026, il proprietario: «fare i quadratini dei poteri un po' più piccoli, perché quando non vuoi usare nessun potere c'è in
    //    piccolo sotto, ma è scomodo da cliccare. Quindi facciamo delle caselle tutte uguali»): con un potere per categoria 8 poteri + «Non
    //    tiro» = 9 riquadri uguali, 3 per riga; sotto il nome la riga corta (c), la frase intera quando lo scegli
    var nove = !!vm.uno, fila = nove && (+vm.mano || tutte.length) <= 6;
    v.carte.className = "quiz-pcarte " + (fila ? "fila" + (+vm.mano > 4 ? " tante" : "") : nove ? "n9" : "n" + Math.min(4, Math.max(1, tutte.length)));
    v.carte.style.setProperty("--righe", fila ? Math.max(+vm.mano || 0, MIA.mano.length) + 1 : 1);
    if (fila) tutte = tutte.filter(function (tp) { return MIA.mano.indexOf(tp) >= 0; });
    tutte.forEach(function (tp) {
      var usata = MIA.mano.indexOf(tp) < 0, attiva = st === "scegli" && !usata, M = MALUS[tp];
      v.carte.appendChild(el("button", { class: "quiz-pcarta" + (usata ? " usata" : attiva ? "" : " spenta"), "data-m": tp, disabled: attiva ? null : "disabled", onclick: function () {
        if (!ui.vm || ui.vm.passo !== "poteri" || statoPot(ui, ui.vm) !== "scegli") return;
        ui.selP = tp; aggiornaPot(ui, ui.vm, ui.cb);
      } }, [immPotere(el, tp, "quiz-pimg"), el("b", { text: M.nome }), el("span", { class: "d", text: usata ? "Già usato" : nove ? M.c || "" : M.desc })]));
    });
    if (nove) v.carte.appendChild(el("button", { class: "quiz-pcarta quiz-pnon" + (st === "scegli" ? "" : " spenta"), "data-m": "no", disabled: st === "scegli" ? null : "disabled", onclick: function () { nonTiro(ui); } },
      [ico(el, "23f8", "⏸️", "quiz-pimg", true), el("b", { text: "Non tiro" }), el("span", { class: "d", text: "Lo tengo per un'altra domanda" })]));
  }
  // «A chi lo mandi?»: il potere scelto, i gettoni degli altri (spenti col perché), «‹ Indietro»
  function sceltaPot(ui, vm) {
    var v = ui.vPot, el = ui.el, tp = ui.selP, M = MALUS[tp], om = vm.om || {};
    var bers = bersagliPot(ui, vm, tp);
    var k = [vm.nq, tp, bers.map(function (b) { return b.p.id + ":" + b.p.nome + ":" + b.perche + ":" + (om[b.p.id] ? JSON.stringify(om[b.p.id]).length : 0); }).join(",")].join("|");
    if (v.kS === k) return;
    v.kS = k; vuota(v.scelta);
    v.scelta.appendChild(el("div", { class: "quiz-pscelto" }, [immPotere(el, tp, "quiz-pimg"), el("div", { class: "tx" }, [el("b", { text: M.nome }), el("span", { class: "d", text: M.desc })])]));
    var mezzo = el("div", { class: "quiz-pmezzo" }, [el("div", { class: "quiz-pchi", text: "A chi lo mandi?" })]);
    var g = el("div", { class: "quiz-ptoks n" + Math.min(4, bers.length) + (bers.length > 6 ? " tanti" : "") });
    bers.forEach(function (b) {
      var gt = el("div", { class: "quiz-pgt" }); gettone(gt, om[b.p.id], b.p.nome);
      g.appendChild(el("button", { class: "quiz-ptok", "data-id": b.p.id, disabled: b.perche ? "disabled" : null, onclick: function () { mandaPot(ui, tp, b.p.id); } },
        [gt, el("span", { class: "tx" }, [el("span", { class: "nm", text: b.p.nome }), b.perche ? el("span", { class: "pc", text: bers.length > 6 ? b.perche.split(":")[0] : b.perche }) : null])]));
    });
    mezzo.appendChild(g);
    mezzo.appendChild(el("button", { class: "quiz-pindietro", text: "‹ Indietro", onclick: function () { ui.selP = null; aggiornaPot(ui, ui.vm, ui.cb); } }));
    v.scelta.appendChild(mezzo);
    // (22 dic 2026) solo il nome con una parola più larga del riquadro si fa appena più piccolo, invece di spezzarsi («Mariantoniet-ta B»)
    [].forEach.call(g.querySelectorAll(".nm"), function (n) {
      n.style.overflowWrap = "normal";
      for (var px = parseFloat(getComputedStyle(n).fontSize); n.scrollWidth > n.clientWidth + 1 && px > 11.5; ) { px -= 0.5; n.style.fontSize = px + "px"; }
      if (n.scrollWidth > n.clientWidth + 1) n.style.overflowWrap = "";
    });
  }
  function gettone(box, om, nome) {
    if (om && window.SGOmino) { try { box.innerHTML = SGOmino.svg(om, { quadrato: true }); return; } catch (e) {} }
    box.classList.add("ini"); box.textContent = String(nome || "?").charAt(0).toUpperCase();
  }
  function mandaPot(ui, tp, id) {
    var vm = ui.vm; if (!vm || vm.passo !== "poteri" || ui.inviando || ui.selP !== tp) return;
    var da = ui.vPot.scelta.querySelector(".quiz-pscelto .quiz-pimg");
    ui.volati[vm.partita + "|" + vm.nq + "|" + ui.cb.myId] = 1;
    vola(ui, tp, da && da.getBoundingClientRect(), id);
    ui.inviando = true; ui.selP = null;
    ui.cb.onMossa({ a: "tira", m: tp, chi: id });
    suona("tira");
    aggiornaPot(ui, ui.vm, ui.cb);   // (ui.vm: per chi tiene la partita il tiro è già nella foto nuova, quella di prima direbbe «Potere mandato»)
    setTimeout(function () { if (ui.inviando) { ui.inviando = false; potRidisegna(ui); } }, 3000);
  }
  function nonTiro(ui) {
    var vm = ui.vm; if (!vm || vm.passo !== "poteri" || statoPot(ui, vm) !== "scegli") return;
    ui.passato = vm.partita + "|" + vm.nq; ui.selP = null;
    ui.cb.onMossa({ a: "passo" });
    aggiornaPot(ui, ui.vm, ui.cb);   // (ui.vm: per chi tiene la partita il tiro è già nella foto nuova, quella di prima direbbe «Potere mandato»)
  }
  // chi ha tirato a chi: una riga sotto (chi gioca) o in grande al centro (chi guarda, chi ha finito i poteri); i tiri nuovi volano
  function tiriPot(ui, vm, guarda) {
    var v = ui.vPot, el = ui.el, my = ui.cb.myId, colpi = vm.colpi || [];
    if (guarda) classificaPot(ui, vm); else v.kL = null;   // (prima del volo: con la classifica grande il potere vola tra le sue righe)
    colpi.forEach(function (c) {
      var kv = vm.partita + "|" + vm.nq + "|" + c.da;
      if (ui.volati[kv]) return;
      ui.volati[kv] = 1;
      var d = boxDi(ui, c.da); if (d) vola(ui, c.m, d.getBoundingClientRect(), c.a);
    });
    function chiDa(id) { return id === my ? "Tu" : nomeIn(vm, id, null); }
    var sc = guarda ? (vm.scelgono || []).filter(function (id) { return id !== my; }).map(function (id) { return nomeIn(vm, id, my); }) : [];
    var k = [guarda, vm.nq, colpi.map(function (c) { return c.m + c.da + ">" + c.a; }).join(","), sc.join(","), vm.players.map(function (p) { return p.nome; }).join(",")].join("|");
    if (v.kT === k) return;
    v.kT = k; vuota(v.tiri);
    if (guarda) {   // 🏆 chi ha mandato cosa a chi, piccolo, sotto la riga (si ridisegna solo questa parte quando arriva un tiro)
      // 👥 (21 dic 2026) in tanti (da 7 in su) gli ultimi 4 tiri, il più nuovo per primo, e «e altri 5»: coi poteri di tutti e 10 le righe dei
      //    tiri tagliavano la classifica qui sopra
      var tanti = vm.players.length > 6, mostra = tanti ? colpi.slice(-4).reverse() : colpi;
      mostra.forEach(function (c) { v.tiri.appendChild(el("span", { class: "t" }, [icoP(el, c.m), el("span", { text: chiDa(c.da) + " → " + nomeIn(vm, c.a, my) })])); });
      if (!colpi.length) v.tiri.appendChild(el("span", { class: "t vuoto", text: "Ancora nessun potere" }));
      if (colpi.length > mostra.length) v.tiri.appendChild(el("span", { class: "t att", text: "e altri " + (colpi.length - mostra.length) }));
      if (sc.length) v.tiri.appendChild(el("span", { class: "t att", text: tanti && sc.length > 3 ? "⏳ Scelgono ancora in " + sc.length : "⏳ Scelgono: " + sc.join(", ") }));
      return;
    }
    // (il mio lo dice già la riga sopra. 26 dic 2026: UNA riga sola, così i riquadri non si stringono: quelli che arrivano a me, tutti insieme;
    //  se no l'ultimo tirato, e «e altri N». Tutti gli altri si vedono già sui punteggi in alto)
    var di = colpi.filter(function (c) { return c.da !== my; }), ame = di.filter(function (c) { return c.a === my; }), u = di[di.length - 1];
    if (ame.length) {
      var nn = ame.map(function (c) { return nomeIn(vm, c.da, null); }), ul = nn.pop();
      v.tiri.appendChild(el("span", { class: "t" }, ame.map(function (c) { return icoP(el, c.m); }).concat([el("span", { text: "a te da " + (nn.length ? nn.join(", ") + " e " : "") + ul })])));
    } else if (u) {
      v.tiri.appendChild(el("span", { class: "t" }, [icoP(el, u.m), el("span", { text: nomeIn(vm, u.da, null) + " → " + nomeIn(vm, u.a, my) })]));
      if (di.length > 1) v.tiri.appendChild(el("span", { class: "t att", text: "e altri " + (di.length - 1) }));
    }
  }
  // 🏆 la classifica di quel momento (posto, gettone, nome, punti; 👑 al primo; la mia riga in evidenza). Non cambia durante la schermata:
  //    si disegna una volta (chiave: partita, domanda, nomi e punti)
  function classificaPot(ui, vm) {
    var v = ui.vPot, el = ui.el, my = ui.cb.myId, om = vm.om || {};
    var cl = vm.players.slice().sort(function (a, b) { return (b.punti || 0) - (a.punti || 0); });
    var kL = vm.partita + "|" + vm.nq + "|" + cl.map(function (p) { return p.id + ":" + p.punti + ":" + p.nome + (p.via ? "v" : ""); }).join(",");
    if (v.kL === kL) return;
    v.kL = kL; vuota(v.vetrina);
    var lista = el("ol", { class: "quiz-pclas" + (cl.length > 6 ? " tanti" : "") }), pos = 0, ult = null;
    cl.forEach(function (p, i) {
      if (p.punti !== ult) { pos = i + 1; ult = p.punti; }
      var g = el("i", { class: "g" }); gettone(g, om[p.id], p.nome);
      var nm = el("span", { class: "nm" }, [document.createTextNode(p.nome)].concat(p.id === my ? [el("em", { text: "tu" })] : []));
      lista.appendChild(el("li", { "data-id": p.id, class: (p.id === my ? "io" : "") + (pos === 1 ? " primo" : "") + (p.via ? " via" : "") }, [
        el("span", { class: "pos", text: pos === 1 ? "👑" : pos + "°" }), g, nm, el("b", { class: (p.punti || 0) < 0 ? "neg" : "", text: fmtN(p.punti || 0) })]));
    });
    v.vetrina.appendChild(lista);
  }
  // il potere che vola: dal punto da (un rettangolo dello schermo) al punteggio di chi lo riceve; solo transform e opacità
  // dove sta qualcuno sullo schermo: il suo punteggio in alto, o la sua riga della classifica grande se i punteggi in alto non ci sono
  function boxDi(ui, id) {
    if (ui.scena && ui.scena.classList.contains("pot-attesa") && ui.vista === "pot") { var li = ui.vPot.vetrina.querySelector('li[data-id="' + id + '"]'); if (li) return li; }
    return ui.chip[id] ? ui.chip[id].box : null;
  }
  function vola(ui, tp, da, idA) {
    var cb0 = boxDi(ui, idA); if (!da || !cb0 || !ui.scena) return;
    var c = { box: cb0 }, a = c.box.getBoundingClientRect(), R = ui.scena.getBoundingClientRect(), s = 56;
    if (!a.width || !da.width) return;
    var x0 = da.left + da.width / 2 - R.left - s / 2, y0 = da.top + da.height / 2 - R.top - s / 2;
    var x1 = a.left + a.width / 2 - R.left - s / 2, y1 = a.top + a.height / 2 - R.top - s / 2;
    var n = ui.el("div", { class: "quiz-vola" }, [immPotere(ui.el, tp, "quiz-pimg")]);
    ui.scena.appendChild(n);
    function fine() { if (n.parentNode) n.parentNode.removeChild(n); c.box.classList.remove("arriva"); void c.box.offsetWidth; c.box.classList.add("arriva"); }
    if (!n.animate) return fine();
    var mx = (x0 + x1) / 2, my = Math.min(y0, y1) - 50;
    var an = n.animate([{ transform: "translate(" + x0 + "px," + y0 + "px) scale(1)", opacity: 1 },
      { transform: "translate(" + mx + "px," + my + "px) scale(.85)", opacity: 1, offset: 0.55 },
      { transform: "translate(" + x1 + "px," + y1 + "px) scale(.38)", opacity: 0.2 }], { duration: 720, easing: "ease-in-out", fill: "forwards" });
    an.onfinish = fine;
  }
  function contoPot(ui) {
    var v = ui.vPot, s = Math.max(0, Math.ceil((ui.fine - Date.now()) / 1000));
    if (s !== v.conto0) { v.conto0 = s; v.conto.textContent = String(s); v.conto.classList.toggle("poco", s <= 3); }
    return s > 0;
  }
  // se le carte non ci stanno (telefono basso, tanti punteggi) tutto un po' più stretto: mai tagliato
  function adattaPot(ui) {
    var b = ui.vPot.box; if (!b.classList.contains("on")) return;
    b.classList.remove("stretta", "strettissima");
    var c = ui.vPot.corpo;
    function trabocca() { return b.scrollHeight > b.clientHeight + 2 || c.scrollHeight > c.clientHeight + 2 || [].some.call(ui.vPot.carte.children, function (k) { return k.scrollHeight > k.clientHeight + 1; }); }
    if (trabocca()) { b.classList.add("stretta"); if (trabocca()) { b.classList.remove("stretta"); b.classList.add("strettissima"); } }
  }

  // 👀 chi guarda: chi ha tirato cosa a chi, nella riga dei poteri sopra la domanda (6 dic 2026: prima era un avviso di 2,6 s sopra i
  //   punteggi). Una pastiglia per ogni coppia «chi → a chi» coi suoi poteri; al massimo 4, poi «e altri N».
  function tiriGuarda(ui, vm) {
    var g = [], per = {};
    (vm.colpi || []).forEach(function (c) { var k = c.da + ">" + c.a; if (!per[k]) { per[k] = { da: c.da, a: c.a, m: [] }; g.push(per[k]); } per[k].m.push(c.m); });
    var max = 4, out = g.slice(0, max).map(function (x) {
      return ui.el("span", { class: "quiz-colpo" }, x.m.map(function (m) { return icoP(ui.el, m); }).concat([ui.el("span", { text: nomeIn(vm, x.da, null) + " → " + nomeIn(vm, x.a, null) })]));
    });
    if (g.length > max) out.push(ui.el("span", { class: "quiz-colpo", text: "e altri " + (g.length - max) }));
    return out;
  }
  // 💥 l'avviso (6 dic 2026, il Cervello: «"Ti hanno colpito!" copre i punteggi in alto… spostalo dove non copre i punti, le risposte né la
  //   domanda»): MAI sopra i punteggi, la domanda, il 500 o le risposte. Nella domanda sta sulla riga della categoria («Diritto e leggi ·
  //   Domanda 2 di 3»), tra i punteggi e le etichette dei poteri (più piccolo se lì non ci sta); nelle altre schermate subito sotto i punteggi.
  function avviso(testo, nodi) {   // (nodi: al posto del testo, pezzi coi disegni dei malus)
    if (!UI || !(testo || nodi && nodi.length)) return;
    vuota(UI.avviso);
    var s = UI.el("span", nodi ? { class: "su tiri" } : { class: "su", text: testo }, nodi || undefined); UI.avviso.appendChild(s);
    posAvviso(UI, s);
  }
  function posAvviso(ui, s) {
    var a = ui.avviso, v = ui.vDom, rs = ui.scena.getBoundingClientRect(), rp = ui.punti.getBoundingClientRect();
    var su = (rp.height ? rp.bottom : rs.top + 52) + 2, giu = null, centro = null;
    if (ui.vista === "dom" && v.box.classList.contains("on")) {
      var rt = v.testa.getBoundingClientRect(), sotto = (v.colpi.classList.contains("on") ? v.colpi : v.q).getBoundingClientRect();
      giu = sotto.top - 2; centro = (rt.top + rt.bottom) / 2;
    }
    s.classList.remove("corto");
    var h = s.offsetHeight;
    if (giu != null && h > giu - su) { s.classList.add("corto"); h = s.offsetHeight; }
    var y = centro == null ? su : Math.max(su, Math.min(giu - h, centro - h / 2));
    a.style.top = (y - rs.top).toFixed(1) + "px";
  }
  function suona(tipo) {
    try {
      var ac = SG.audioCtx && SG.audioCtx(); if (!ac) return;
      var t0 = ac.currentTime;
      var nota = function (f, da, dur, vol, ty, f2) {
        var o = ac.createOscillator(), g = ac.createGain(); o.type = ty || "sine";
        o.frequency.setValueAtTime(f, t0 + da); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + da + dur);
        g.gain.setValueAtTime(0.0001, t0 + da); g.gain.exponentialRampToValueAtTime(vol, t0 + da + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + da + dur);
        o.connect(g); g.connect(ac.destination); o.start(t0 + da); o.stop(t0 + da + dur + 0.03);
      };
      if (tipo === "luce") { nota(1300, 0, 0.05, 0.05, "triangle"); }
      else if (tipo === "vince") { nota(523, 0, 0.12, 0.08); nota(784, 0.1, 0.12, 0.08); nota(1047, 0.2, 0.3, 0.09); }
      else if (tipo === "voto") nota(880, 0, 0.08, 0.05, "triangle", 1320);
      else if (tipo === "conto") nota(880, 0, 0.09, 0.06, "triangle");
      else if (tipo === "scrivi") nota(1500, 0, 0.025, 0.018, "sine");   // ✍️ il tic leggero mentre si scrive la domanda
      else if (tipo === "tac") { nota(1100, 0, 0.045, 0.06, "triangle", 700); nota(1650, 0.03, 0.08, 0.05, "triangle"); }   // ✍️ escono le risposte
      else if (tipo === "passo") { nota(330, 0, 0.11, 0.07, "triangle", 220); nota(660, 0, 0.05, 0.025, "sine"); }   // 👀 una sbagliata che si svela
      else if (tipo === "rivela") { nota(659, 0, 0.1, 0.06, "triangle"); nota(988, 0.08, 0.16, 0.07, "triangle"); nota(1319, 0.16, 0.24, 0.05, "sine"); }   // 👀 la giusta (per chi non l'ha presa)
      else if (tipo === "via") { nota(660, 0, 0.1, 0.07, "triangle"); nota(990, 0.08, 0.18, 0.07, "triangle"); }
      else if (tipo === "tocco") nota(700, 0, 0.06, 0.05, "triangle");
      else if (tipo === "smOk") nota(988, 0, 0.07, 0.045, "triangle", 1318);   // 🔀 una parola giusta (leggero: sono tante)
      else if (tipo === "smNo") nota(220, 0, 0.1, 0.05, "triangle", 165);
      else if (tipo === "giusta") { nota(784, 0, 0.12, 0.1); nota(1047, 0.1, 0.26, 0.1); }
      else if (tipo === "sbagliata") { nota(240, 0, 0.18, 0.08, "triangle"); nota(170, 0.14, 0.26, 0.08, "triangle"); }
      else if (tipo === "colpo") { nota(330, 0, 0.12, 0.08, "square"); nota(190, 0.09, 0.22, 0.07, "square"); }
      else if (tipo === "arg") { nota(523, 0, 0.12, 0.08); nota(659, 0.1, 0.12, 0.08); nota(784, 0.2, 0.32, 0.09); }
      else if (tipo === "tira") nota(420, 0, 0.22, 0.07, "sine", 1400);
      else if (tipo === "poteri") { nota(392, 0, 0.1, 0.06, "triangle"); nota(587, 0.08, 0.18, 0.07, "triangle", 784); }
      else if (tipo === "giostra") nota(500, 0, 0.3, 0.05, "triangle", 900);
      else if (tipo === "morso") { nota(1700, 0, 0.03, 0.05, "square", 500); nota(1200, 0.035, 0.04, 0.045, "square", 400); }   // (🐛 il crunch)
      else if (tipo === "crack") nota(2400, 0, 0.05, 0.06, "square", 900);
      else if (tipo === "rompi") { nota(2600, 0, 0.06, 0.07, "square", 700); nota(1800, 0.05, 0.12, 0.05, "triangle", 500); }
      else if (tipo === "splat") nota(260, 0, 0.18, 0.06, "sine", 90);
      else if (tipo === "boom") { nota(140, 0, 0.45, 0.14, "sawtooth", 40); nota(90, 0.03, 0.5, 0.1, "square", 30); }
    } catch (e) {}
  }
  function vibra(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }

  function medaglie(posti) { return posti.map(function (p) { return ["🥇", "🥈", "🥉"][p - 1] || p + "°"; }); }
  // 🏆 i trofei (js/cuore/trofei.js, gioco «quiz»): ognuno salva i SUOI numeri sulla classifica, una volta sola (anche se ricarica);
  //    mai nella prova da solo (lì i numeri non ci sono), mai per chi guarda, solo col profilo
  var trofeiSalvati = {};
  function salvaTrofei(t, pid, x) {
    if (!pid || !x || trofeiSalvati[pid]) return;
    trofeiSalvati[pid] = true;
    if ((t.linkParams && (t.linkParams.prova || t.linkParams.guarda)) || t.guarda || (t.impostazioni && t.impostazioni.modo === "prova")) return;
    if (!(window.SGNube && SGNube.disponibile && SGNube.disponibile() && SGNube.profilo && SGNube.profilo() && SGNube.salvaProgressi)) return;
    var s0 = SGNube.statGioco ? (SGNube.statGioco(ID) || {}) : {};
    if (s0.ultimaPartitaTrofei === pid) return;
    var incr = [["partite", 1]];
    ["giuste", "a500", "tiri", "catPerfette", "sottoMalus", "vittorie"].forEach(function (k) { if (x[k] > 0) incr.push([k, x[k]]); });
    try { SGNube.salvaProgressi(null, ID, incr, [], [["ultimaPartitaTrofei", pid]]); } catch (e) {}
  }
  function finale(t, vm, cb) {
    stile();
    if (!cb.prova && vm.stat && vm.stat[cb.myId]) salvaTrofei(t, vm.pid, vm.stat[cb.myId]);
    var s = t.schermata({ icona: "🏆", titolo: "Classifica finale" }); s.classList.add("quiz-fine");
    var targa = !!t.guarda && !t.eliminazione, cl = vm.classifica || [], fac = targa ? null : t.faccine();
    if (targa) s.classList.add("quiz-fine-targa");
    var fitta = cl.length > 6 || cl.length * 71 + 300 + (fac ? 56 : 0) > (window.innerHeight || 640);
    var ol = t.el("ol", { class: "classifica" + (fitta ? " fitta" : "") }), med = medaglie(cl.map(function (r) { return r.pos; }));
    function giuste(r) { return t.el("small", { class: "quiz-giuste", text: " · " + r.giuste + (r.giuste === 1 ? " giusta" : " giuste") }); }
    cl.forEach(function (r, i) {
      ol.appendChild(t.el("li", { class: r.pos === 1 ? "vincitore" : "" }, [
        t.el("span", { class: "pos", text: med[i] }),
        // (5 dic 2026: nella classifica stretta, a due colonne, le giuste vanno accanto ai punti: nel nome si tagliavano, «IL PAPPONE · 6…»)
        t.el("span", { class: "nome" }, [document.createTextNode(r.id === cb.myId ? r.nome + " (tu)" : r.nome)].concat(fitta ? [] : [giuste(r)])),
        t.el("span", { class: "punti" + (r.punti < 0 ? " quiz-neg" : "") }, [document.createTextNode(fmtN(r.punti))].concat(fitta ? [giuste(r)] : [])) ]));
    });
    s._contenuto.appendChild(ol);
    if (fac) { fac.classList.add("fine-faccine"); s._contenuto.appendChild(fac); }
    if (!cl.some(function (r) { return r.id === cb.myId; })) s._contenuto.appendChild(t.el("p", { class: "modulo-nota", style: "text-align:center;margin-top:10px", text: "Questa partita l'hai guardata." }));
    if (cb.prova || !t.tastiFine(s._piede, { host: cb.sonoHost, nuova: cb.sonoHost ? cb.onNuova : null, esci: cb.onEsci })) {
      if (cb.sonoHost) s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: cb.prova ? "↻ Un'altra prova" : "↻ Nuova partita (stessi amici)", onclick: cb.onNuova }));
      else s._contenuto.appendChild(t.el("p", { class: "modulo-nota", style: "text-align:center;margin-top:10px", text: targa ? "👀 Se l'host fa un'altra partita, entri anche tu nella saletta." : "Se l'host fa un'altra partita, torni da solo nella saletta." }));
      if (!targa) s._piede.appendChild(t.el("button", { class: "btn btn-fantasma", text: "🏠 Esci", onclick: cb.onEsci }));
    }
    t.mostra(s);
    function scorre() { if (s.isConnected) s.classList.toggle("scorre", s.getBoundingClientRect().height > window.innerHeight + 2 || s.scrollHeight > s.clientHeight + 2); }
    scorre();
    if (window.ResizeObserver) { var ro = new ResizeObserver(scorre); ro.observe(s); ro.observe(s._piede); }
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
    s._contenuto.appendChild(t.el("p", { style: "font-size:1.05rem;line-height:1.5", text: "Questo gioco si gioca online: funziona quando l'app è aperta dal sito pubblicato." }));
    s._piede.appendChild(t.el("button", { class: "btn btn-primario", text: "Ok", onclick: t.esci }));
    t.mostra(s);
  }
  var cssFatto = false;
  function stile() {
    if (cssFatto) return; cssFatto = true;
    var st = document.createElement("style");
    st.textContent = [
      ".schermata.quiz-piena{padding:0!important;min-height:0;height:var(--alt,100dvh);overflow:hidden}",
      ".schermata.quiz-piena>.testa,.schermata.quiz-piena>.piede{display:none}",
      ".schermata.quiz-piena>.contenuto{height:100%;margin:0;padding:0}",
      ".quiz-scena{position:relative;isolation:isolate;height:var(--alt,100dvh);box-sizing:border-box;display:flex;flex-direction:column;gap:8px;padding:calc(8px + env(safe-area-inset-top)) 12px calc(10px + env(safe-area-inset-bottom));overflow:hidden;user-select:none;-webkit-user-select:none;color:#f4f5fb}",
      // 🎨 la grafica C: il fondo della categoria (uno sopra l'altro durante la dissolvenza) e la sua emoji grande e leggera nell'angolo
      ".quiz-fondi{position:absolute;inset:0;z-index:-1;overflow:hidden;pointer-events:none;background:#11142e}",
      ".quiz-fl{position:absolute;inset:0;opacity:0;transition:opacity .6s ease}.quiz-fl.su{opacity:1}",
      ".quiz-wm{position:absolute;right:-34px;top:96px;width:200px;height:200px;opacity:.2;transform:rotate(-12deg);object-fit:contain;font-size:160px;line-height:200px;text-align:center;transition:opacity .6s}",
      ".quiz-scena[data-v=arg] .quiz-wm{opacity:0}",   // (nell'annuncio l'emoji è già grande in mezzo)
      ".quiz-emo{display:inline-block;line-height:1}",
      // (22 dic 2026) le note e le impronte sono quasi nere: sul fondo scuro non si vedevano, qui si schiariscono
      ".quiz-scena img[src*='/1f3b6.'],.quiz-scena img[src*='/1f43e.']{filter:brightness(2.6)}",
      ".quiz-barra{display:flex;align-items:center;gap:10px;flex:none}",
      ".quiz-esci{flex:none;width:36px;height:36px;border-radius:50%;border:0;background:rgba(6,7,18,.42);box-shadow:inset 0 1px 0 rgba(255,255,255,.14);color:#fff;font:inherit;font-size:1.3rem;font-weight:900;cursor:pointer}",
      ".quiz-info{flex:1 1 auto;min-width:0;font-weight:800;font-size:.9rem;line-height:1.2;color:#e6e8f5}",
      // i punteggi: una o due righe; da 7 in su una riga che scorre di lato
      ".quiz-punti{flex:none;display:flex;flex-wrap:wrap;gap:5px;justify-content:center}",
      // 👥 (13 dic 2026 sera, il proprietario ha giocato in 7: in alto si leggevano 3 nomi su 8, il terzo tagliato dal bordo) da 7 in su i
      //    punteggi vanno a capo, più piccoli: tutti visibili, mai una fila che scorre di lato; chi aspetta coi poteri ha la classifica grande e lì non c'è
      ".quiz-punti.tanti{gap:4px 4px}.quiz-punti.tanti .quiz-chip{padding:3px 7px;gap:3px;border-radius:9px;font-size:.74rem}.quiz-punti.tanti .quiz-chip .mal img,.quiz-punti.tanti .quiz-chip .mal .quiz-emo{width:13px;height:13px;font-size:11px}.quiz-punti.tanti .quiz-bolla{font-size:.74rem;padding:2px 4px;right:5px}",
      ".quiz-scena[data-v=pot].pot-attesa .quiz-punti{display:none}",
      ".quiz-punti.tanti::-webkit-scrollbar{display:none}",
      ".quiz-chip{position:relative;flex:none;display:flex;align-items:center;gap:5px;padding:5px 10px;border-radius:12px;background:rgba(6,7,18,.5);border:1.5px solid var(--qb,rgba(255,255,255,.18));box-shadow:inset 0 1px 0 rgba(255,255,255,.1);font-weight:800;font-size:.82rem;line-height:1.1;transition:border-color .6s}",
      ".quiz-chip.io{border-color:rgba(255,194,71,.75)}",
      ".quiz-chip b{color:#ffc247;font-weight:900}.quiz-chip b.neg{color:#ff8fa3}",
      ".quiz-chip.fatto{border-color:#3ee0a8;background:rgba(62,224,168,.15)}",
      ".quiz-chip.colpito{box-shadow:0 0 0 1.5px rgba(255,92,122,.75)}",
      ".quiz-chip .ok{display:none;font-style:normal;font-weight:900;color:#3ee0a8}.quiz-punti.guardo .quiz-chip.fatto .ok{display:inline}",
      ".quiz-chip.via{opacity:.4}",
      ".quiz-chip .mal{display:flex;gap:1px}.quiz-chip .mal:empty{display:none}.quiz-chip .mal img,.quiz-chip .mal .quiz-emo{width:16px;height:16px;font-size:14px}",
      // (5 dic 2026: il «+500 / −380» sta SOPRA il numero dei punti, dentro il riquadro, poi svanisce e lascia il totale nuovo;
      //  prima saliva fin sopra la riga in alto e sui nomi vicini)
      ".quiz-bolla{position:absolute;right:6px;top:50%;box-sizing:border-box;padding:3px 5px;border-radius:8px;background:#1c2033;font-weight:900;color:#3ee0a8;font-size:.82rem;line-height:1.1;text-align:right;opacity:0;pointer-events:none;white-space:nowrap;transform:translateY(-50%)}.quiz-bolla.neg{color:#ff6b86}",
      ".quiz-bolla.su{animation:quizBolla 1.9s ease-out}",
      "@keyframes quizBolla{0%{opacity:0;transform:translateY(-50%) scale(1)}12%{opacity:1;transform:translateY(-50%) scale(1.06)}24%{transform:translateY(-50%) scale(1)}78%{opacity:1}100%{opacity:0;transform:translateY(-50%)}}",
      ".quiz-centro{position:relative;flex:1 1 auto;min-height:0}",
      ".quiz-v{position:absolute;inset:0;display:none;flex-direction:column;align-items:center}.quiz-v.on{display:flex}",
      "@keyframes quizPop{0%{transform:scale(.6)}100%{transform:scale(1)}}",
      // il voto
      ".quiz-vvoto{justify-content:center;gap:10px;align-items:stretch}",
      ".quiz-vtitolo{flex:none;text-align:center;font-weight:900;font-size:1.4rem;line-height:1.2}",
      ".quiz-vbar{flex:none;height:8px;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden}",
      ".quiz-vbar i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#e0225a,#ffc247);transform-origin:left center}",
      ".quiz-opzs{flex:none;display:flex;flex-direction:column;gap:10px}",
      ".quiz-opz{position:relative;flex:none;display:flex;flex-direction:column;align-items:stretch;gap:5px;padding:7px 14px 9px 10px;border-radius:18px;border:0;border-left:8px solid var(--qc,#e0225a);background:linear-gradient(90deg,var(--qa,rgba(224,34,90,.36)),rgba(43,46,76,0) 60%),linear-gradient(180deg,#2b2e4c,#1a1c33);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.28),inset 0 -3px 0 rgba(0,0,0,.2),0 5px 0 #0b0c1a,0 9px 16px rgba(0,0,0,.34);color:#fff;font:inherit;text-align:left;cursor:pointer;transition:transform .15s,opacity .3s}",
      // 👥 sopra: immagine, nome della categoria (sempre intero, sempre grande uguale) e quanti voti; sotto: due righe per i nomi, sempre
      //    tenute (vuote dicono «Ancora nessun voto»), così le schede non cambiano altezza e niente si sposta mentre si vota
      ".quiz-opz .tt{flex:none;height:46px;display:flex;align-items:center;gap:11px}",
      ".quiz-opz img,.quiz-opz .quiz-emo{flex:none;width:46px;height:46px;font-size:38px}",
      ".quiz-opz .nm{flex:1 1 auto;min-width:0;font-weight:900;font-size:1.25rem;line-height:1.12}",
      ".quiz-opz .vt{flex:none;height:42px;overflow:hidden;display:flex;flex-wrap:wrap;align-content:flex-start;gap:4px;font-weight:700;font-size:.76rem;line-height:19px;color:#e6e8f5}",
      ".quiz-opz .vt .v{flex:none;height:19px;padding:0 7px;border-radius:7px;background:rgba(255,255,255,.12);white-space:nowrap}.quiz-opz .vt .io{background:#ffc247;color:#1a1c33;font-weight:900}.quiz-opz .vt .piu{color:#ffc247;font-weight:900}",
      ".quiz-opz .vt:empty::before{content:\"Ancora nessun voto\";color:#aab0cc;padding-left:2px}",
      ".quiz-vvoto.stretta{gap:7px}.quiz-vvoto.stretta .quiz-opzs{gap:8px}.quiz-vvoto.stretta .quiz-opz{gap:3px;padding-top:4px;padding-bottom:6px}.quiz-vvoto.stretta .vt{height:19px}",
      ".quiz-opz .n{flex:none;min-width:1.2em;text-align:center;font-weight:900;font-size:1.45rem;color:#ffc247}",
      ".quiz-opz:disabled{cursor:default;color:#fff}",
      ".quiz-opz.mio{box-shadow:0 0 0 3px #ffc247,inset 0 1.5px 0 rgba(255,255,255,.28),0 5px 0 #0b0c1a,0 9px 16px rgba(0,0,0,.34)}",
      ".quiz-opz:active:not(:disabled){transform:translateY(2px)}",
      ".quiz-opz.luce{box-shadow:0 0 0 3px #fff2c4,0 0 28px rgba(255,194,71,.55),inset 0 1.5px 0 rgba(255,255,255,.28),0 5px 0 #0b0c1a;transform:scale(1.025)}",
      ".quiz-opz.vince{box-shadow:0 0 0 3px #ffc247,0 0 32px rgba(255,194,71,.5),inset 0 1.5px 0 rgba(255,255,255,.28),0 5px 0 #0b0c1a;animation:quizPop .45s cubic-bezier(.3,1.6,.5,1)}",
      ".quiz-opz.spenta{opacity:.3}",
      ".quiz-vvoto.entra .quiz-opz{animation:quizEntra .4s ease both}.quiz-vvoto.entra .quiz-opz:nth-child(2){animation-delay:.07s}.quiz-vvoto.entra .quiz-opz:nth-child(3){animation-delay:.14s}",
      "@keyframes quizEntra{0%{opacity:0;transform:translateY(14px)}100%{opacity:1;transform:none}}",
      ".quiz-vsotto{flex:none;text-align:center;font-weight:700;color:#cdd1e6;font-size:.95rem;min-height:1.25em}",
      // l'annuncio e il conto
      ".quiz-varg{justify-content:center;gap:8px;text-align:center}",
      ".quiz-aico img,.quiz-aico .quiz-emo{width:min(34vw,128px);height:min(34vw,128px);font-size:96px}",
      ".quiz-varg.entra .quiz-aico{animation:quizPop .5s cubic-bezier(.3,1.6,.5,1)}",
      ".quiz-anome{font-size:1.9rem;font-weight:900;color:var(--qtx,#fff);text-shadow:0 2px 0 rgba(0,0,0,.45);line-height:1.15}",
      ".quiz-adn{font-size:1.05rem;font-weight:800;color:#e6e8f5;display:flex;flex-wrap:wrap;justify-content:center;gap:8px}",
      // ⭐ la scala delle tre domande (sotto il nome della categoria) e le stelline sulla domanda
      ".quiz-stella{display:block;width:1em;height:1em;flex:none;fill:#ffc247;stroke:#5a3500;stroke-width:1.2px;stroke-linejoin:round;filter:drop-shadow(0 0 3px rgba(255,190,60,.45))}",
      ".quiz-ascala{display:inline-flex;align-items:center;gap:2px;padding:5px 11px 5px 9px;border-radius:999px;background:rgba(0,0,0,.34);border:1px solid rgba(255,194,71,.42);font-size:.95rem;white-space:nowrap}",
      ".quiz-ascala b{margin-left:5px;color:#ffc247;font-weight:900;font-variant-numeric:tabular-nums}",
      ".quiz-dstelle{display:inline-flex;align-items:center;gap:1px;flex:none;font-size:15px;margin-right:-2px}",
      ".quiz-aconto{font-size:3.2rem;font-weight:900;color:#ffc247;line-height:1;min-height:1em;font-variant-numeric:tabular-nums}",
      // la domanda
      ".quiz-vdom{justify-content:flex-start;gap:8px;align-items:stretch}",
      ".quiz-dtesta{display:flex;align-items:center;gap:8px;font-weight:800;font-size:.9rem;color:#f4f5fb;text-shadow:0 1px 2px rgba(0,0,0,.5);flex:none;min-height:26px}",
      ".quiz-dcat{display:flex;align-items:center;gap:6px;min-width:0}.quiz-dcat img,.quiz-dcat .quiz-emo{width:22px;height:22px;font-size:18px;flex:none}",
      ".quiz-dtesta .sp{flex:1}.quiz-dlato{flex:none}",
      ".quiz-colpi{flex:none;display:none;flex-wrap:wrap;gap:5px;justify-content:center}.quiz-colpi.on{display:flex}",
      ".quiz-colpo{display:flex;align-items:center;gap:5px;padding:3px 10px 3px 5px;border-radius:99px;background:rgba(255,92,122,.2);border:1.5px solid rgba(255,92,122,.75);font-size:.8rem;font-weight:900}",
      ".quiz-colpi.guarda .quiz-colpo{background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.4)}",   // (👀 chi guarda: chi ha tirato a chi)
      ".quiz-colpo img,.quiz-colpo .quiz-emo{width:18px;height:18px;font-size:15px}",
      ".quiz-q{flex:none;background:linear-gradient(180deg,rgba(6,7,18,.5),rgba(6,7,18,.64));border:2px solid var(--qc,#e0225a);border-radius:18px;box-shadow:0 0 14px var(--qg,rgba(224,34,90,.32)),inset 0 1px 0 rgba(255,255,255,.16),0 6px 16px rgba(0,0,0,.35);padding:12px 14px;font-weight:800;font-size:1.22rem;line-height:1.3;text-align:center}",
      ".quiz-q .tx{display:inline-block}.quiz-q .qb{visibility:hidden}",
      // ✍️ mentre si scrive la domanda: i 4 riquadri vuoti e spenti, niente 500, niente malus, niente tocchi
      ".quiz-vdom.scrive .quiz-risp{pointer-events:none}.quiz-vdom.scrive .quiz-r{opacity:.16}.quiz-vdom.scrive .quiz-r>*{visibility:hidden}.quiz-vdom.scrive .quiz-riga,.quiz-vdom.scrive .quiz-colpi{visibility:hidden}",
      // 🪙 il 500 che scende: sopra le bombe e il fumo (z-index 9 > 8), il dito passa sotto (pointer-events:none)
      ".quiz-riga{position:relative;z-index:9;flex:none;align-self:center;min-width:148px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:7px;height:46px;padding:0 18px;border-radius:999px;background:linear-gradient(180deg,#0b0620,#1a0f3c);border:2px solid rgba(255,194,71,.65);box-shadow:inset 0 0 14px rgba(0,0,0,.7),0 0 16px rgba(255,194,71,.22),0 4px 0 rgba(0,0,0,.4);pointer-events:none}",
      ".quiz-pt{font-weight:900;font-size:2.35rem;line-height:1;color:#ffc247;font-variant-numeric:tabular-nums;letter-spacing:.01em;text-shadow:0 0 12px rgba(255,190,60,.8),0 2px 0 #5a3500}",
      ".quiz-ptu{align-self:flex-end;margin-bottom:8px;font-size:.82rem;font-weight:800;color:#cdd1e6}",
      ".quiz-rfr,.quiz-rok{display:none}.quiz-riga img.quiz-rfr,.quiz-riga .quiz-rfr.quiz-emo{width:28px;height:28px;font-size:23px}",
      ".quiz-riga.medio .quiz-pt{color:#ffa04a;text-shadow:0 2px 0 rgba(0,0,0,.45),0 0 16px rgba(255,160,74,.3)}",
      ".quiz-riga.basso .quiz-pt{color:#ff6b86;text-shadow:0 2px 0 rgba(0,0,0,.45),0 0 16px rgba(255,107,134,.3)}",
      ".quiz-riga.fretta .quiz-pt{color:#ff3b5c;text-shadow:0 2px 0 rgba(0,0,0,.45),0 0 18px rgba(255,59,92,.5)}.quiz-riga.fretta .quiz-rfr{display:block}",
      ".quiz-riga.fretta.corre .quiz-pt{animation:quizCorre .16s linear infinite}",
      "@keyframes quizCorre{0%,100%{transform:translateX(0)}25%{transform:translateX(-1.5px)}75%{transform:translateX(1.5px)}}",
      ".quiz-riga.preso .quiz-pt{color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.45)}.quiz-riga.preso .quiz-rok{display:block;font-weight:900;font-size:1.7rem;color:#3ee0a8}.quiz-riga.preso .quiz-rfr{display:none}",
      ".quiz-riga.zero .quiz-pt{color:#8a90ad;text-shadow:none}",
      ".quiz-riga.fretta{border-color:rgba(255,59,92,.85);box-shadow:inset 0 0 14px rgba(0,0,0,.7),0 0 18px rgba(255,59,92,.35),0 4px 0 rgba(0,0,0,.4)}.quiz-riga.preso{border-color:rgba(62,224,168,.8)}.quiz-riga.zero{border-color:rgba(160,166,196,.45)}",
      ".quiz-esito{flex:none;height:28px;display:none;align-items:center;justify-content:center;font-weight:900;font-size:1.15rem;white-space:nowrap}",
      ".quiz-esito.si{color:#3ee0a8}.quiz-esito.no{color:#ff6b86}.quiz-esito.zero{color:#cdd1e6}",
      ".quiz-tiri{flex:none;display:none;flex-wrap:wrap;gap:4px 10px;justify-content:center;font-size:.76rem;font-weight:800;color:#d6d9ea}",
      ".quiz-tiri .t{display:inline-flex;align-items:center;gap:4px}.quiz-tiri img,.quiz-tiri .quiz-emo{width:16px;height:16px;font-size:13px}",
      ".quiz-vdom.ris .quiz-riga{display:none}.quiz-vdom.ris .quiz-esito{display:flex}.quiz-vdom.ris .quiz-tiri:not(:empty){display:flex}",
      ".quiz-risp{position:relative;flex:1 1 auto;min-height:0;display:flex;flex-direction:column;justify-content:center;gap:8px}",
      ".quiz-r{position:relative;flex:1 1 0;min-height:46px;max-height:96px;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:16px;border:0;border-left:7px solid var(--qc,#e0225a);background:linear-gradient(90deg,var(--qa,rgba(224,34,90,.36)),rgba(43,46,76,0) 60%),linear-gradient(180deg,#2b2e4c,#1a1c33);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.28),inset 0 -3px 0 rgba(0,0,0,.18),0 5px 0 #0b0c1a,0 9px 16px rgba(0,0,0,.32);color:#fff;font:inherit;font-weight:800;font-size:1.1rem;line-height:1.15;padding:6px 17px 6px 10px;cursor:pointer;transition:transform .12s,opacity .25s;overflow:hidden}",
      ".quiz-r:active:not(:disabled){transform:translateY(3px);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.22),0 2px 0 #0b0c1a,0 4px 8px rgba(0,0,0,.3)}",
      ".quiz-risp.guardo .quiz-r{pointer-events:none}",
      ".quiz-r:disabled{cursor:default;color:#fff}",
      ".quiz-risp.chiuse .quiz-r{opacity:.5}",
      ".quiz-r.scelta{border-left-color:#ffc247;background:linear-gradient(180deg,#6e5414,#47340a);box-shadow:0 0 0 2.5px #ffc247,inset 0 1.5px 0 rgba(255,255,255,.3),0 5px 0 #241a03,0 9px 16px rgba(0,0,0,.32);opacity:1!important}",
      ".quiz-r.giusta{border-left-color:#3ee0a8;background:linear-gradient(180deg,#127552,#0a4c35);box-shadow:0 0 0 2.5px #3ee0a8,0 0 18px rgba(62,224,168,.45),inset 0 1.5px 0 rgba(255,255,255,.3),0 5px 0 #042418;opacity:1!important}",
      ".quiz-r.sbagliata{border-left-color:#ff5c7a;background:linear-gradient(180deg,#9c1f3b,#6a1226);box-shadow:0 0 0 2.5px #ff5c7a,inset 0 1.5px 0 rgba(255,255,255,.25),0 5px 0 #2e0711,0 9px 16px rgba(0,0,0,.32);opacity:1!important}",
      ".quiz-r .tx{display:inline-block}",
      // 🐛 i morsi del tarlo: sopra la scritta, dentro il riquadro, non prendono il dito
      ".quiz-morsi{position:absolute;inset:0;z-index:2;pointer-events:none}",
      ".quiz-morso{position:absolute;pointer-events:none}.quiz-morso svg{display:block;width:100%;height:100%;overflow:visible}",
      // 🐛 (6 dic 2026) il legno morso pieno sul bordo; il buco scuro ma trasparente: le lettere sotto si intravedono a metà
      ".quiz-morso .o{fill:rgba(64,34,12,.5);stroke:#e2aa6a;stroke-width:2px;stroke-linejoin:round;vector-effect:non-scaling-stroke}",
      ".quiz-morso .b{fill:rgba(26,12,4,.3);stroke:rgba(40,20,6,.55);stroke-width:1px;vector-effect:non-scaling-stroke}.quiz-morso .f{fill:rgba(0,0,0,.2)}.quiz-morso .c{fill:#d9a062}",
      ".quiz-tarlo-su{position:absolute;pointer-events:none;object-fit:contain;text-align:center;line-height:1}",
      ".quiz-chi{font-size:.74rem;font-weight:700;color:#eef0f8;margin-top:2px;line-height:1.15}.quiz-chi:empty{display:none}",
      // 👀 la rivelazione a passi: i gettoni di chi ha scelto ogni risposta (al loro posto da subito, nascosti), i punti nascosti fino alla fine
      ".quiz-chi{display:flex;flex-wrap:wrap;justify-content:center;gap:2px 9px}.quiz-chi.nasc{visibility:hidden}.quiz-tk.nasc{visibility:hidden}",
      ".quiz-tk{display:inline-flex;align-items:center;gap:4px;white-space:nowrap;font-weight:800}.quiz-tk .g{flex:none;width:18px;height:18px;display:inline-flex;font-style:normal}.quiz-tk .g svg{width:100%;height:100%}",
      ".quiz-tk .g.ini{align-items:center;justify-content:center;border-radius:50%;background:#3a3e66;color:#fff;font-size:.62rem;font-weight:900}",
      ".quiz-tk.io .n{color:#ffd77a}.quiz-tk .p{visibility:hidden;font-weight:900;color:#7df0c5;display:inline-block;min-width:4.4em;height:1.25em;line-height:1.25em;white-space:nowrap;text-align:left}",   // (👀 lo spazio dei punti tenuto fisso, largo e alto: quando escono non si sposta niente)
      ".quiz-tk .p.neg{color:#ffb3c2}.quiz-risp.punti .quiz-tk .p{visibility:visible}",
      ".quiz-r.spenta{opacity:.28!important}",
      ".quiz-r.rossa{border-left-color:#ff5c7a;background:linear-gradient(180deg,#5c1626,#3c0c18);box-shadow:0 0 0 2px rgba(255,92,122,.8),inset 0 1.5px 0 rgba(255,255,255,.14),0 5px 0 #24060d;color:#ffd5dd;opacity:1!important}",
      ".quiz-r.festa::after{content:\"\";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 26px 6px rgba(160,255,210,.75);opacity:0;pointer-events:none;animation:quizFesta 1.1s ease-out}",
      "@keyframes quizFesta{0%{opacity:0}18%{opacity:1}100%{opacity:0}}",
      ".quiz-sc{position:absolute;width:8px;height:8px;border-radius:50%;background:#3ee0a8;box-shadow:0 0 8px #3ee0a8;pointer-events:none;will-change:transform,opacity}.quiz-sc.oro{background:#ffc247;box-shadow:0 0 8px #ffc247}",
      ".quiz-tiri .t.nasc{visibility:hidden}",
      // 🧊 il ghiaccio dentro ogni risposta: smerigliato fitto, la scritta sotto sfocata (si intuisce, non si legge), 4 tocchi
      // ❄️ a passi: g0 appena messo (non si legge), g1 dopo un colpo (qualcosina), g2, g3 manca l'ultimo colpo (sfocata ma si legge)
      ".quiz-r.gelo .tx,.quiz-r.gelo .quiz-chi{filter:blur(2.6px)}.quiz-r.gelo.g0 .tx{filter:blur(4.2px)}.quiz-r.gelo.g1 .tx{filter:blur(2.5px)}.quiz-r.gelo.g2 .tx{filter:blur(1.5px)}.quiz-r.gelo.g3 .tx{filter:blur(.8px)}",
      ".quiz-gvel{position:absolute;inset:0;border-radius:11px;pointer-events:none;transition:opacity .25s ease-out;will-change:opacity}",   // (disegnato una volta: a ogni colpo cambia solo l'opacità)
      ".quiz-ghiaccio.c0 .quiz-gvel{opacity:1}.quiz-ghiaccio.c1 .quiz-gvel{opacity:.62}.quiz-ghiaccio.c2 .quiz-gvel{opacity:.38}.quiz-ghiaccio.c3 .quiz-gvel{opacity:.18}",
      ".quiz-ghiaccio.c2::after{opacity:.8}.quiz-ghiaccio.c3::after{opacity:.55}",   // (le crepe non coprono la scritta quando manca l'ultimo colpo)
      ".quiz-gcocci{opacity:.35}",   // (i cocci partono chiari come l'ultimo passo)
      ".quiz-gvel,.quiz-gpz{background-color:rgba(182,220,245,.86);background-image:radial-gradient(ellipse at 50% 50%,rgba(255,255,255,.2),transparent 62%),radial-gradient(ellipse at 50% 50%,rgba(96,158,206,.13),transparent 60%),radial-gradient(ellipse at 50% 50%,rgba(255,255,255,.13),transparent 58%),radial-gradient(rgba(255,255,255,.34) .7px,transparent 1.3px),radial-gradient(rgba(255,255,255,.22) .9px,transparent 1.5px),radial-gradient(rgba(70,135,185,.16) .9px,transparent 1.6px),linear-gradient(160deg,rgba(255,255,255,.34),rgba(255,255,255,0) 42%,rgba(120,180,225,.22) 70%,rgba(255,255,255,.26));background-size:41px 27px,29px 43px,23px 17px,5px 6px,13px 11px,17px 19px,100% 100%;background-position:0 0,13px 9px,7px 4px,0 0,4px 7px,9px 3px,0 0}",
      ".quiz-ghiaccio{position:absolute;inset:0;z-index:4;border-radius:12px;isolation:isolate;border:2px solid rgba(232,248,255,.95);box-shadow:inset 0 0 18px rgba(255,255,255,.6),inset 0 -3px 0 rgba(90,150,200,.25),0 0 14px rgba(150,210,255,.3);touch-action:manipulation;cursor:pointer}",
      ".quiz-ghiaccio::before{content:'';position:absolute;inset:0;border-radius:11px;background:repeating-linear-gradient(115deg,transparent 0 30px,rgba(255,255,255,.26) 30px 33px,transparent 33px 64px);pointer-events:none}",
      ".quiz-ghiaccio.c1::after,.quiz-ghiaccio.c2::after,.quiz-ghiaccio.c3::after{content:'';position:absolute;inset:0;border-radius:11px;pointer-events:none;background:linear-gradient(32deg,transparent 46.5%,rgba(28,86,128,.9) 47.1%,rgba(255,255,255,.95) 47.9%,transparent 48.9%),linear-gradient(-58deg,transparent 57.5%,rgba(28,86,128,.9) 58.1%,rgba(255,255,255,.95) 58.9%,transparent 59.9%)}",
      ".quiz-ghiaccio.c2::after{background:linear-gradient(32deg,transparent 46.5%,rgba(28,86,128,.9) 47.1%,rgba(255,255,255,.95) 47.9%,transparent 48.9%),linear-gradient(-58deg,transparent 57.5%,rgba(28,86,128,.9) 58.1%,rgba(255,255,255,.95) 58.9%,transparent 59.9%),linear-gradient(80deg,transparent 29.5%,rgba(28,86,128,.9) 30.1%,rgba(255,255,255,.95) 30.9%,transparent 31.9%),linear-gradient(150deg,transparent 65.5%,rgba(28,86,128,.9) 66.1%,rgba(255,255,255,.95) 66.9%,transparent 67.9%)}",
      ".quiz-ghiaccio.c3::after{background:linear-gradient(32deg,transparent 46.5%,rgba(28,86,128,.9) 47.1%,rgba(255,255,255,.95) 47.9%,transparent 48.9%),linear-gradient(-58deg,transparent 57.5%,rgba(28,86,128,.9) 58.1%,rgba(255,255,255,.95) 58.9%,transparent 59.9%),linear-gradient(80deg,transparent 29.5%,rgba(28,86,128,.9) 30.1%,rgba(255,255,255,.95) 30.9%,transparent 31.9%),linear-gradient(150deg,transparent 65.5%,rgba(28,86,128,.9) 66.1%,rgba(255,255,255,.95) 66.9%,transparent 67.9%),linear-gradient(10deg,transparent 17.5%,rgba(28,86,128,.9) 18.1%,rgba(255,255,255,.95) 18.9%,transparent 19.9%),linear-gradient(-20deg,transparent 79.5%,rgba(28,86,128,.9) 80.1%,rgba(255,255,255,.95) 80.9%,transparent 81.9%)}",
      ".quiz-ghiaccio.c1{animation:quizTrema .18s}.quiz-ghiaccio.c2{animation:quizTrema2 .18s}.quiz-ghiaccio.c3{animation:quizTrema .18s}",
      "@keyframes quizTrema{0%,100%{transform:none}50%{transform:translateX(3px)}}@keyframes quizTrema2{0%,100%{transform:none}50%{transform:translateX(-3px)}}",
      ".quiz-ghiaccio.rotto{opacity:0;pointer-events:none}",
      ".quiz-gfl{position:absolute;inset:0;border-radius:11px;pointer-events:none;opacity:0;background:radial-gradient(circle at var(--x,50%) var(--y,50%),rgba(255,255,255,.95),rgba(255,255,255,.35) 28%,transparent 55%)}",
      ".quiz-gcocci{position:absolute;inset:0;z-index:4;border-radius:12px;overflow:hidden;pointer-events:none}",
      ".quiz-gpz{position:absolute;inset:0;display:block;will-change:transform,opacity}",
      ".quiz-gb{position:absolute;right:5px;top:4px;display:flex;align-items:center;gap:3px;padding:1px 7px 1px 3px;border-radius:99px;background:#dff3ff;color:#1f5f88;font-weight:900;font-size:.78rem;line-height:1.2;box-shadow:0 2px 6px rgba(0,0,0,.3);pointer-events:none}",
      ".quiz-gb img,.quiz-gb .quiz-emo{width:15px;height:15px;font-size:12px}",
      // 🟢 la melma
      ".quiz-melma{position:absolute;z-index:4;touch-action:none;transition:opacity .3s,transform .3s}.quiz-melma>canvas{position:absolute;pointer-events:none;filter:drop-shadow(0 4px 6px rgba(0,0,0,.35))}",
      ".quiz-melma.via{opacity:0;transform:scale(1.07);pointer-events:none}",
      // 💣 le bombe e il fumo
      ".quiz-fx{position:absolute;inset:0;z-index:8;pointer-events:none;overflow:hidden}",
      ".quiz-bomba{position:absolute;left:0;top:0;width:60px;height:60px;display:flex;align-items:center;justify-content:center;pointer-events:none;will-change:transform}",   // (💣 il tocco lo giudica colpoBomba)
      // 🔦 il buio: la luce tonda col bordo morbido, intorno un'ombra enorme (solo dentro la zona delle risposte)
      ".quiz-buio{position:absolute;overflow:hidden;pointer-events:none;border-radius:16px}",
      ".quiz-luce{position:absolute;left:0;top:0;border-radius:50%;will-change:transform;box-shadow:0 0 0 2400px #05060e;background:radial-gradient(circle,rgba(5,6,14,0) 0 52%,rgba(5,6,14,.6) 78%,#05060e 100%)}",
      ".quiz-vdom.buio .quiz-risp,.quiz-vdom.buio .quiz-r{touch-action:none}",
      // 👻 una alla volta: le scritte (e i morsi del tarlo) delle altre tre non si vedono; il riquadro resta
      ".quiz-risp.fanta .quiz-r:not(.vede)>.tx,.quiz-risp.fanta .quiz-r:not(.vede)>.quiz-morsi{visibility:hidden}",
      ".quiz-bomba img,.quiz-bomba .quiz-emo{width:77%;height:77%;font-size:28px;filter:drop-shadow(0 4px 4px rgba(0,0,0,.45))}",
      ".quiz-boom{position:absolute;left:0;top:0;width:110px;height:110px;pointer-events:none;animation:quizBoom .5s ease-out forwards}.quiz-boom img,.quiz-boom .quiz-emo{width:100%;height:100%;font-size:90px}",
      "@keyframes quizBoom{0%{opacity:0;scale:.35}35%{opacity:1;scale:1}100%{opacity:0;scale:1}}",   // (mai più grande del suo posto: il botto resta dentro le risposte)
      ".quiz-fumo{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:auto;display:flex;align-items:center;justify-content:center;border-radius:16px;background:radial-gradient(circle at 30% 35%,rgba(120,124,140,.98) 0 22%,transparent 40%),radial-gradient(circle at 70% 30%,rgba(150,154,170,.97) 0 20%,transparent 38%),radial-gradient(circle at 45% 70%,rgba(110,114,130,.98) 0 26%,transparent 44%),radial-gradient(circle at 80% 75%,rgba(140,144,160,.96) 0 22%,transparent 40%),rgba(88,92,108,.94);animation:quizFumo .25s ease-out;transition:opacity .3s}",
      ".quiz-fumo span{font-weight:900;font-size:1.15rem;color:#fff;text-shadow:0 2px 6px rgba(0,0,0,.5);padding:8px 14px;border-radius:12px;background:rgba(0,0,0,.25)}",
      ".quiz-fumo.via{opacity:0;pointer-events:none}",
      "@keyframes quizFumo{0%{opacity:0;transform:scale(.7)}100%{opacity:1;transform:none}}",
      // il vassoio dei malus
      ".quiz-vassoio{flex:none;display:flex;flex-direction:column;gap:6px;min-height:64px;justify-content:center}",
      ".quiz-vassoio.via{display:none}",
      ".quiz-vtit{font-size:.82rem;font-weight:700;color:#cdd1e6;text-align:center;line-height:1.25}.quiz-vtit b{color:#fff}.quiz-vtit img,.quiz-vtit .quiz-emo{width:18px;height:18px;font-size:15px;vertical-align:-4px}",
      ".quiz-carte{display:flex;gap:6px;justify-content:center}",
      ".quiz-carta{flex:1 1 0;max-width:118px;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px 4px;border-radius:14px;border:1.5px solid rgba(224,34,90,.6);background:rgba(224,34,90,.16);color:#fff;font:inherit;font-weight:800;font-size:.8rem;cursor:pointer;line-height:1.1}",
      ".quiz-carte.due{display:grid;grid-template-columns:repeat(4,1fr)}.quiz-carte.due .quiz-carta{max-width:none;text-align:center}",
      ".quiz-carta img,.quiz-carta .quiz-emo{width:28px;height:28px;font-size:23px;flex:none}",
      ".quiz-carte.muta .quiz-carta{opacity:.85;text-align:center;cursor:default;border-color:rgba(255,255,255,.2);background:rgba(255,255,255,.06)}",
      ".quiz-bers{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}",
      ".quiz-ber{padding:8px 13px;border-radius:999px;border:1.5px solid rgba(255,255,255,.28);background:rgba(255,255,255,.1);color:#fff;font:inherit;font-weight:800;font-size:.92rem;cursor:pointer}",
      ".quiz-ber.no{padding:8px 12px;color:#cdd1e6}",
      ".quiz-ber:disabled{opacity:.4;cursor:default}",
      ".quiz-vnota{font-size:.88rem;font-weight:700;color:#e6e8f5;text-align:center;line-height:1.3;text-wrap:balance}.quiz-vnota.ok{color:#3ee0a8}.quiz-vnota.piccola{font-size:.76rem;color:#cdd1e6}",
      // ⚡ la schermata dei poteri
      ".quiz-vpot{justify-content:flex-start;align-items:stretch;gap:8px}",
      ".quiz-vpot.entra .quiz-pcorpo{animation:quizSale .35s ease-out}",
      "@keyframes quizSale{0%{opacity:0;transform:translateY(14px)}100%{opacity:1;transform:none}}",
      ".quiz-ptesta{flex:none;display:flex;align-items:center;gap:10px}",
      ".quiz-ptit{flex:1;min-width:0;font-weight:900;font-size:1.45rem;line-height:1.15}",
      ".quiz-pconto{flex:none;width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:1.3rem;color:#ffc247;background:rgba(6,7,18,.55);border:2px solid rgba(255,194,71,.6);font-variant-numeric:tabular-nums}",
      ".quiz-pconto.poco{color:#ff6b86;border-color:rgba(255,107,134,.75)}",
      ".quiz-psotto{flex:none;font-size:.9rem;font-weight:700;color:#e6e8f5;line-height:1.3}.quiz-psotto:empty{display:none}",
      ".quiz-pcorpo{position:relative;flex:1 1 auto;min-height:0;display:flex;flex-direction:column}",
      ".quiz-pcarte{flex:1 1 auto;min-height:0;display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:minmax(0,1fr);gap:8px}",
      ".quiz-pcarte.n1>.quiz-pcarta,.quiz-pcarte.n3>.quiz-pcarta:last-child{grid-column:1/3;justify-self:center;width:calc(50% - 4px)}",
      ".quiz-pcarta{min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;padding:8px 8px 10px;border-radius:18px;border:2px solid var(--qb,rgba(224,34,90,.72));background:linear-gradient(180deg,var(--qa,rgba(224,34,90,.36)),rgba(43,46,76,0) 70%),linear-gradient(180deg,#2b2e4c,#1a1c33);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.26),0 5px 0 #0b0c1a,0 9px 16px rgba(0,0,0,.32);color:#fff;font:inherit;text-align:center;cursor:pointer;overflow:hidden}",
      ".quiz-pcarta .quiz-pimg{width:70px;height:70px;font-size:56px;flex:none}",
      ".quiz-pcarta b{font-weight:900;font-size:1.12rem;line-height:1.1}",
      ".quiz-pcarta .d{font-size:.78rem;font-weight:600;color:#e2e4f2;line-height:1.25}",
      ".quiz-pcarta.spenta{opacity:.5;cursor:default}",
      ".quiz-pcarta.usata{opacity:.3;cursor:default;border-color:rgba(255,255,255,.18);background:rgba(6,7,18,.45);box-shadow:none}",
      ".quiz-pcorpo.sceglie>.quiz-pcarte{visibility:hidden}",
      // 🖐️ (26 dic 2026) la fila: un potere per riga, immagine a sinistra, nome e una riga corta; righe uguali, tante quante la mano piena (--righe)
      ".quiz-pcarte.fila{grid-template-columns:minmax(0,1fr);grid-auto-rows:auto;grid-template-rows:repeat(var(--righe),minmax(0,var(--alta)));--alta:78px;align-content:center;gap:9px;width:100%;max-width:560px;align-self:center}",
      ".quiz-pcarte.fila>.quiz-pcarta{display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-rows:auto auto;align-content:center;align-items:center;justify-items:start;gap:3px 13px;padding:4px 12px;border-radius:17px;text-align:left}",
      ".quiz-pcarte.fila .quiz-pimg{grid-row:1/3;width:56px;height:56px;font-size:44px}",
      ".quiz-pcarte.fila b{align-self:end;font-size:1.12rem;line-height:1.1}.quiz-pcarte.fila .d{align-self:start;font-size:.86rem;line-height:1.2}",
      ".quiz-vpot.stretta .quiz-pcarte.fila{gap:8px}.quiz-vpot.stretta .quiz-pcarte.fila>.quiz-pcarta{gap:2px 11px;padding:3px 10px}.quiz-vpot.stretta .quiz-pcarte.fila .quiz-pimg{width:46px;height:46px;font-size:36px}.quiz-vpot.stretta .quiz-pcarte.fila b{font-size:1.05rem}.quiz-vpot.stretta .quiz-pcarte.fila .d{font-size:.84rem}",
      ".quiz-vpot.strettissima .quiz-pcarte.fila{gap:7px}.quiz-vpot.strettissima .quiz-pcarte.fila>.quiz-pcarta{gap:0 10px;padding:1px 10px}.quiz-vpot.strettissima .quiz-pcarte.fila .quiz-pimg{width:36px;height:36px;font-size:28px}.quiz-vpot.strettissima .quiz-pcarte.fila b{font-size:1rem}.quiz-vpot.strettissima .quiz-pcarte.fila .d{font-size:.8rem}",
      ".quiz-pcarte.fila.tante{--alta:70px}",   // (la Lunga: 5 poteri)
      // (telefoni bassi: righe un po' più basse da subito, così quando i poteri degli altri allungano i punteggi in alto non si stringono a metà)
      "@media (max-height:700px){.quiz-pcarte.fila{--alta:62px;gap:8px}.quiz-pcarte.fila.tante{--alta:50px;gap:7px}.quiz-pcarte.fila>.quiz-pcarta{gap:2px 11px;padding:2px 10px}.quiz-pcarte.fila .quiz-pimg{width:46px;height:46px;font-size:36px}.quiz-pcarte.fila b{font-size:1.05rem}.quiz-pcarte.fila .d{font-size:.84rem}.quiz-pcarte.fila.tante>.quiz-pcarta{gap:0 11px;padding:0 10px}.quiz-pcarte.fila.tante .quiz-pimg{width:38px;height:38px;font-size:30px}.quiz-pcarte.fila.tante b{font-size:1rem}.quiz-ptoks:not(.tanti){gap:7px}.quiz-ptoks.n4:not(.tanti) .quiz-ptok{padding:6px 4px;gap:3px}.quiz-ptoks.n4:not(.tanti) .quiz-pgt{width:44px;height:44px}}",   // (e in 6-7 su un telefono basso «A chi lo mandi?» sta intero: l'ultima fila si tagliava)
      ".quiz-scena[data-v=pot] .quiz-chip .mal{margin:-2px 0}",   // (i poteri in arrivo non alzano la riga dei punteggi)
      // (la riga di chi ha tirato a chi tiene il suo posto da subito, su una riga: se arrivava dopo, i riquadri si stringevano a metà schermata)
      ".quiz-vpot:not(.guarda) .quiz-ptiri{display:flex;flex-wrap:nowrap;height:22px;align-items:center;overflow:hidden}.quiz-vpot:not(.guarda) .quiz-ptiri .t{min-width:0;flex:0 1 auto}.quiz-vpot:not(.guarda) .quiz-ptiri .t span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.quiz-vpot:not(.guarda) .quiz-ptiri .t.att{flex:none;color:#aab0cc}.quiz-vpot:not(.guarda) .quiz-ptiri img{flex:none}",
      // ⚡ i 9 riquadri uguali (8 poteri + «Non tiro»), 3 per riga, sempre interi (adattaPot li stringe)
      ".quiz-pcarte.n9{grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}",
      ".quiz-pcarte.n9>.quiz-pcarta{gap:3px;padding:6px 4px 7px;border-radius:15px;text-align:center}",
      ".quiz-pcarte.n9 .quiz-pimg{width:54px;height:54px;font-size:42px}",
      ".quiz-pcarte.n9 b{font-size:.95rem;line-height:1.08}",
      ".quiz-pcarte.n9 .d{font-size:.7rem;line-height:1.15;color:#cfd2e6}",
      ".quiz-pcarta.quiz-pnon{border-color:rgba(255,255,255,.38);background:linear-gradient(180deg,rgba(255,255,255,.1),rgba(43,46,76,0) 70%),linear-gradient(180deg,#2b2e4c,#1a1c33)}",
      ".quiz-vpot.stretta .quiz-pcarte.n9 .quiz-pimg{width:42px;height:42px;font-size:32px}.quiz-vpot.stretta .quiz-pcarte.n9 b{font-size:.88rem}.quiz-vpot.stretta .quiz-pcarte.n9 .d{font-size:.7rem}",
      ".quiz-vpot.strettissima .quiz-pcarte.n9{gap:5px}.quiz-vpot.strettissima .quiz-pcarte.n9 .quiz-pimg{width:32px;height:32px;font-size:25px}.quiz-vpot.strettissima .quiz-pcarte.n9 b{font-size:.82rem}.quiz-vpot.strettissima .quiz-pcarte.n9 .d{font-size:.7rem}",
      ".quiz-pscelta{position:absolute;inset:0;display:none;flex-direction:column;align-items:stretch;gap:8px;animation:quizSale .25s ease-out}",
      ".quiz-pcorpo.sceglie>.quiz-pscelta{display:flex}",
      ".quiz-pscelto{flex:none;display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:16px;background:linear-gradient(90deg,var(--qa,rgba(224,34,90,.36)),rgba(43,46,76,0) 70%),linear-gradient(180deg,#2b2e4c,#1a1c33);border:2px solid var(--qb,rgba(224,34,90,.72));box-shadow:inset 0 1.5px 0 rgba(255,255,255,.22),0 4px 0 #0b0c1a}",
      ".quiz-pscelto .quiz-pimg{width:56px;height:56px;font-size:44px;flex:none}",
      ".quiz-pscelto b{display:block;font-weight:900;font-size:1.1rem}.quiz-pscelto .d{display:block;font-size:.8rem;font-weight:600;color:#e2e4f2;line-height:1.25}",
      ".quiz-pmezzo{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;justify-content:center;gap:12px}",
      ".quiz-pchi{flex:none;font-weight:900;font-size:1.3rem;text-align:center}",
      ".quiz-ptoks{flex:0 1 auto;min-height:0;overflow-y:auto;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;align-content:start;padding-bottom:6px}",
      ".quiz-ptoks.n1{grid-template-columns:minmax(0,150px);justify-content:center}.quiz-ptoks.n2{grid-template-columns:repeat(2,minmax(0,150px));justify-content:center}",
      // 👥 (21 dic 2026) da 8 giocatori in su due colonne di righe basse, gettone e nome accanto: prima quattro colonne di riquadri alti, e in 10 su
      //    un telefono basso l'ultima fila finiva sotto lo schermo e i nomi lunghi si spezzavano a metà («Mariantoni-etta»)
      ".quiz-ptoks.tanti{grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:minmax(33px,46px);gap:7px 6px}",
      ".quiz-ptok{min-width:0;display:flex;flex-direction:column;align-items:center;gap:5px;padding:10px 4px;border-radius:16px;border:1.5px solid var(--qb,rgba(255,255,255,.25));background:linear-gradient(180deg,#2b2e4c,#1a1c33);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.2),0 4px 0 #0b0c1a,0 8px 14px rgba(0,0,0,.3);color:#fff;font:inherit;font-weight:900;font-size:.95rem;cursor:pointer}",
      ".quiz-ptok .tx{max-width:100%;min-width:0;display:flex;flex-direction:column;align-items:center;gap:5px}",
      ".quiz-ptok .nm{max-width:100%;overflow-wrap:anywhere;line-height:1.15}",
      ".quiz-ptok .pc{font-size:.68rem;font-weight:700;color:#ffb3c2;line-height:1.15}",
      ".quiz-ptok:disabled{opacity:.45;cursor:default}",
      ".quiz-pgt{width:60px;height:60px;flex:none}.quiz-pgt svg{width:100%;height:100%;display:block}",
      ".quiz-pgt.ini{border-radius:50%;background:#7a5be0;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:1.6rem}",
      ".quiz-ptoks.tanti .quiz-pgt{width:26px;height:26px}.quiz-ptoks.tanti .quiz-pgt.ini{font-size:.9rem}.quiz-ptoks.tanti .quiz-ptok{flex-direction:row;gap:6px;font-size:.8rem;padding:0 5px 0 7px;border-radius:12px;text-align:left}.quiz-ptoks.tanti .tx{align-items:flex-start;gap:0}.quiz-ptoks.tanti .pc{white-space:nowrap}",
      ".quiz-pindietro{flex:none;align-self:center;padding:10px 20px;border-radius:999px;border:1.5px solid rgba(255,255,255,.3);background:rgba(6,7,18,.5);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 3px 0 rgba(0,0,0,.35);color:#fff;font:inherit;font-weight:800;font-size:.95rem;cursor:pointer}",
      ".quiz-pvetrina{display:none;flex:1 1 auto;min-height:0;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center}",
      ".quiz-vpot.guarda .quiz-pcarte,.quiz-vpot.guarda .quiz-pscelta{display:none}.quiz-vpot.guarda .quiz-pvetrina{display:flex}",
      ".quiz-pvetrina .t{display:flex;align-items:center;gap:10px;font-size:1.15rem;font-weight:900;padding:8px 16px;border-radius:16px;background:rgba(6,7,18,.55);border:1.5px solid var(--qb,rgba(255,92,122,.55));box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 4px 0 rgba(0,0,0,.35)}",
      ".quiz-pvetrina .t .quiz-pimg{width:44px;height:44px;font-size:36px;flex:none}",
      ".quiz-pvetrina .vuoto{font-size:1.05rem;font-weight:800;color:#e6e8f5}.quiz-pvetrina .att{font-size:.92rem;font-weight:700;color:#cdd1e6}",
      ".quiz-pstato{flex:none;text-align:center;font-weight:900;font-size:1.05rem;line-height:1.3}.quiz-pstato:empty{display:none}.quiz-pstato.ok{color:#3ee0a8}",
      ".quiz-ptiri{flex:none;display:flex;flex-wrap:wrap;gap:4px 12px;justify-content:center;font-size:.88rem;font-weight:800;color:#d6d9ea}.quiz-ptiri:empty{display:none}",
      ".quiz-vpot.guarda .quiz-pcorpo{flex:0 1 auto;margin-top:auto}.quiz-vpot.guarda::after{content:\"\";flex:none;margin-top:auto}.quiz-vpot.guarda .quiz-pvetrina{flex:0 1 auto}.quiz-vpot.guarda .quiz-ptiri{display:flex}.quiz-vpot.guarda .quiz-pstato{font-size:.95rem;color:#e6e8f5}.quiz-ptiri .t.vuoto,.quiz-ptiri .t.att{color:#aab0cc}",
      ".quiz-pclas{list-style:none;margin:0;padding:0;width:100%;flex:0 1 auto;min-height:0;display:flex;flex-direction:column;gap:6px}",
      ".quiz-pclas li{flex:0 1 46px;min-height:26px;display:flex;align-items:center;gap:10px;padding:0 14px;border-radius:14px;background:rgba(6,7,18,.5);border:1.5px solid rgba(255,255,255,.14);font-weight:900;font-size:1.08rem}",
      ".quiz-pclas li.io{border-color:rgba(255,194,71,.8);background:rgba(255,194,71,.12)}.quiz-pclas li.primo{border-color:rgba(255,215,122,.55)}.quiz-pclas li.via{opacity:.45}",
      ".quiz-pclas .pos{flex:none;width:1.9em;text-align:center;color:#cdd1e6;font-size:.95rem}.quiz-pclas li.primo .pos{font-size:1.15rem}",
      ".quiz-pclas .g{flex:none;width:28px;height:28px;border-radius:50%;overflow:hidden;display:flex;align-items:center;justify-content:center;font-style:normal}.quiz-pclas .g svg{width:100%;height:100%}.quiz-pclas .g.ini{background:#3a3f63;font-size:.85rem}",
      ".quiz-pclas .nm{flex:1 1 auto;min-width:0;display:flex;align-items:center;gap:6px;overflow-wrap:anywhere;line-height:1.1}.quiz-pclas .nm em{flex:none;font-style:normal;font-size:.72rem;font-weight:900;color:#1a1c33;background:#ffc247;border-radius:6px;padding:1px 5px}",
      ".quiz-pclas b{flex:none;color:#ffc247;font-variant-numeric:tabular-nums}.quiz-pclas b.neg{color:#ff8fa3}",
      ".quiz-pclas.tanti{gap:4px}.quiz-pclas.tanti li{flex-basis:36px;font-size:.96rem;padding:0 12px;gap:8px}.quiz-pclas.tanti .g{width:24px;height:24px}",
      ".quiz-vpot.stretta .quiz-pclas{gap:3px}.quiz-vpot.stretta .quiz-pclas li{flex-basis:30px;font-size:.9rem;border-radius:11px}.quiz-vpot.stretta .quiz-pclas .g{width:22px;height:22px}",
      ".quiz-vpot.strettissima .quiz-pclas{gap:2px}.quiz-vpot.strettissima .quiz-pclas li{flex-basis:26px;font-size:.85rem;border-radius:9px}.quiz-vpot.strettissima .quiz-pclas .g{width:20px;height:20px}",
      ".quiz-ptiri .t{display:inline-flex;align-items:center;gap:5px}.quiz-ptiri img,.quiz-ptiri .quiz-emo{width:20px;height:20px;font-size:16px}",
      ".quiz-pno{flex:none;align-self:center;min-width:170px;padding:12px 24px;border-radius:999px;border:1.5px solid rgba(255,255,255,.32);background:rgba(6,7,18,.5);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 3px 0 rgba(0,0,0,.35);color:#fff;font:inherit;font-weight:900;font-size:1rem;cursor:pointer}",
      ".quiz-pno.via{display:none}",
      ".quiz-vola{position:absolute;left:0;top:0;width:56px;height:56px;z-index:30;pointer-events:none;display:flex;align-items:center;justify-content:center;will-change:transform}",
      ".quiz-vola .quiz-pimg{width:56px;height:56px;font-size:44px}",
      ".quiz-chip.arriva{animation:quizArriva .45s ease-out}",
      "@keyframes quizArriva{0%,100%{transform:scale(1)}40%{transform:scale(1.15)}}",
      "@media (min-height:760px){.quiz-pcarta .quiz-pimg{width:90px;height:90px;font-size:72px}.quiz-pcarta b{font-size:1.22rem}.quiz-pcarta .d{font-size:.84rem}.quiz-pt{font-size:2.8rem}.quiz-riga{height:50px}}",
      "@media (max-height:700px){.quiz-pcarta .quiz-pimg{width:56px;height:56px;font-size:44px}.quiz-ptit{font-size:1.25rem}.quiz-riga{height:40px}.quiz-pt{font-size:2.2rem}.quiz-ptu{margin-bottom:5px}}",
      ".quiz-vpot.stretta .quiz-pcarta{gap:3px;padding:6px 6px 8px}.quiz-vpot.stretta .quiz-pcarta .quiz-pimg{width:46px;height:46px;font-size:36px}.quiz-vpot.stretta .quiz-pcarta .d{font-size:.72rem}.quiz-vpot.stretta .quiz-pcarta b{font-size:1rem}",
      ".quiz-vpot.strettissima{gap:5px}.quiz-vpot.strettissima .quiz-pcarta{gap:2px;padding:4px 5px 6px}.quiz-vpot.strettissima .quiz-pcarta .quiz-pimg{width:36px;height:36px;font-size:28px}.quiz-vpot.strettissima .quiz-pcarta .d{font-size:.68rem;line-height:1.18}.quiz-vpot.strettissima .quiz-pcarta b{font-size:.94rem}.quiz-vpot.strettissima .quiz-ptit{font-size:1.1rem}.quiz-vpot.strettissima .quiz-psotto{font-size:.8rem}.quiz-vpot.strettissima .quiz-pno{padding:9px 20px}",
      // l'avviso: sopra a tutto, non sposta niente (il posto lo decide posAvviso: mai sopra punteggi, domanda, 500 o risposte)
      ".quiz-avviso{position:absolute;left:14px;right:14px;top:calc(52px + env(safe-area-inset-top));z-index:12;display:flex;justify-content:center;pointer-events:none}",
      ".quiz-avviso>span{background:rgba(21,26,46,.97);border:1.5px solid rgba(255,194,71,.65);border-radius:14px;padding:8px 14px;font-weight:900;font-size:.95rem;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.45);opacity:0}",
      ".quiz-avviso>span.su{animation:quizAvviso 2.6s ease forwards}",
      ".quiz-avviso>span.corto{padding:4px 12px;font-size:.86rem;border-radius:11px;line-height:1.15}",   // (💥 sulla riga della categoria, se non ci sta)
      ".quiz-avviso>span.tiri{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 12px;border-color:rgba(255,92,122,.7)}.quiz-tiro{display:inline-flex;align-items:center;gap:5px;white-space:nowrap}.quiz-tiro img,.quiz-tiro .quiz-emo{width:18px;height:18px;font-size:15px}",
      "@keyframes quizAvviso{0%{opacity:0;transform:translateY(-6px) scale(.94)}10%{opacity:1;transform:none}82%{opacity:1}100%{opacity:0}}",
      ".quiz-vattesa{justify-content:center;gap:10px}.quiz-big{font-size:4rem}.quiz-conto{margin:0;font-weight:800;opacity:.85}",
      ".quiz-scena>.sl-faccine{align-self:center;flex:none}",
      ".quiz-giuste{font-weight:700;opacity:.7;font-size:.8em}",
      ".classifica .punti.quiz-neg{color:#ff8fa3}",
      ".quiz-giuste{white-space:nowrap}",   // (22 dic 2026: a 360 px «14 giuste» si spezzava in «14» e «giuste»)
      ".schermata.quiz-fine>.contenuto{padding-bottom:6px}",   // (il cerchietto delle faccine sporgeva di 3 px e la classifica scorreva)
      ".schermata.quiz-fine{background:radial-gradient(110% 45% at 88% 0%,rgba(122,91,224,.34),rgba(122,91,224,0) 70%),radial-gradient(90% 40% at 0% 104%,rgba(224,34,90,.2),rgba(224,34,90,0) 72%),linear-gradient(180deg,#1c1942 0%,#11142e 70%)}",
      // (22 dic 2026) la barra dei tasti ha il fondo solo quando la classifica le scorre sotto: sennò era un rettangolo scuro in mezzo allo schermo
      ".schermata.quiz-fine.fine-piede-giu:not(.scorre)>.piede{background:none;box-shadow:none}.schermata.quiz-fine.fine-piede-giu.scorre>.piede{background:#11142e;box-shadow:0 -12px 14px -8px #11142e}",
      ".schermata.quiz-fine .classifica li:not(.vincitore){box-shadow:inset 0 0 0 1px rgba(255,255,255,.1),inset 0 1.5px 0 rgba(255,255,255,.12),0 4px 0 rgba(0,0,0,.35)}",
      ".schermata.quiz-fine .classifica li.vincitore{box-shadow:inset 0 0 0 1.5px rgba(255,194,71,.75),inset 0 1.5px 0 rgba(255,255,255,.2),0 4px 0 rgba(70,48,0,.6),0 12px 26px -10px rgba(255,194,71,.4)}",
      // telefono alto, poi basso, poi la domanda che non ci sta: tutto un po' più stretto
      "@media (min-height:760px){.quiz-q{font-size:1.32rem;padding:14px 16px}.quiz-r{font-size:1.2rem}.quiz-risp{gap:10px}}",
      "@media (max-height:700px){.quiz-q{font-size:1.1rem;padding:10px 12px}.quiz-r{font-size:1.02rem;min-height:42px}.quiz-scena{gap:6px}.quiz-vtitolo{font-size:1.25rem}.quiz-aico img{width:min(28vw,104px);height:min(28vw,104px)}.quiz-anome{font-size:1.65rem}}",
      ".quiz-vdom.stretta .quiz-riga{height:38px}.quiz-vdom.stretta .quiz-pt{font-size:2rem}.quiz-vdom.strettissima .quiz-riga{height:34px}.quiz-vdom.strettissima .quiz-pt{font-size:1.8rem}.quiz-vdom.strettissima .quiz-ptu{margin-bottom:4px}",
      ".quiz-vdom.stretta .quiz-q{font-size:1.02rem;padding:8px 10px}.quiz-vdom.stretta .quiz-r{min-height:38px;font-size:.98rem;padding:4px 10px}.quiz-vdom.stretta .quiz-risp{gap:6px}",
      ".quiz-vdom.strettissima .quiz-q{font-size:.95rem;padding:6px 10px;line-height:1.22}.quiz-vdom.strettissima .quiz-r{min-height:34px;font-size:.92rem;padding:3px 8px}.quiz-vdom.strettissima .quiz-risp{gap:5px}.quiz-vdom.strettissima .quiz-chi{font-size:.68rem}.quiz-vdom.strettissima .quiz-tiri{display:none!important}",
      // 👀 al risultato i nomi sulle risposte sempre interi (adattaRis): ra = le risposte secondo quello che hanno dentro, rb = più piccole,
      //   rc = via la riga dei tiri e la domanda più piccola, rd = i nomi senza gettone
      ".quiz-vdom.ra .quiz-r{flex:1 0 auto;min-height:0;max-height:none;padding-top:4px;padding-bottom:4px}",
      ".quiz-vdom.rb .quiz-r{font-size:.9rem;line-height:1.1;padding:3px 9px}.quiz-vdom.rb .quiz-risp{gap:5px}.quiz-vdom.rb .quiz-chi{font-size:.68rem;gap:1px 7px;margin-top:1px}.quiz-vdom.rb .quiz-tk .g{width:15px;height:15px}",
      ".quiz-vdom.rc .quiz-tiri{display:none!important}.quiz-vdom.rc .quiz-q{font-size:.9rem;padding:5px 9px;line-height:1.2}.quiz-vdom.rc .quiz-esito{height:24px;font-size:1rem}",
      ".quiz-vdom.rd .quiz-tk .g{display:none}.quiz-vdom.rd .quiz-r{font-size:.84rem;line-height:1.05;padding:2px 8px}.quiz-vdom.rd .quiz-risp{gap:4px}.quiz-vdom.rd .quiz-tk{gap:2px}",
      ".quiz-scena.quiz-con-targa{padding-bottom:calc(62px + env(safe-area-inset-bottom))}",
      ".schermata.quiz-fine-targa{padding-bottom:calc(58px + env(safe-area-inset-bottom))}",
      // 🔀 lo Smistamento
      ".quiz-vsm{justify-content:flex-start;align-items:stretch}",
      ".quiz-smintro,.quiz-smgioco,.quiz-smris,.quiz-smguarda{display:none;flex:1 1 auto;min-height:0;flex-direction:column}",
      ".quiz-vsm[data-m=intro] .quiz-smintro,.quiz-vsm[data-m=gioco] .quiz-smgioco,.quiz-vsm[data-m=ris] .quiz-smris,.quiz-vsm[data-m=guarda] .quiz-smguarda{display:flex}",
      ".quiz-smintro{align-items:center;justify-content:center;gap:12px;text-align:center}",
      ".quiz-smsorpresa{font-weight:900;font-size:1.05rem;letter-spacing:.06em;text-transform:uppercase;color:#ffc247}",
      ".quiz-smintro.entra .quiz-smsorpresa{animation:quizPop .5s cubic-bezier(.3,1.6,.5,1)}.quiz-smintro.entra .quiz-smico{animation:quizPop .55s .1s cubic-bezier(.3,1.6,.5,1) both}",
      ".quiz-smico img,.quiz-smico .quiz-emo{width:min(26vw,100px);height:min(26vw,100px);font-size:80px}",
      ".quiz-smnome{font-weight:900;font-size:1.7rem;line-height:1.15}",
      ".quiz-smspiega{font-weight:700;color:#dfe2f2;font-size:1rem;line-height:1.38;max-width:22em}.quiz-smspiega b{color:#ffc247}",
      ".quiz-smconto{font-weight:900;font-size:3rem;line-height:1.1;color:#ffc247;min-height:1.15em}",
      ".quiz-smlati{flex:none;display:flex;gap:10px;width:100%}",
      ".quiz-smlato{position:relative;flex:1 1 0;min-width:0;display:flex;align-items:center;gap:8px;padding:12px;min-height:60px;box-sizing:border-box;border-radius:16px;font-weight:900;font-size:1.08rem;line-height:1.15;overflow:hidden;background:linear-gradient(180deg,#2b2e4c,#1a1c33);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.22),0 4px 0 #0b0c1a}",
      ".quiz-smlato.sx{border-left:6px solid #4fd8ff}.quiz-smlato.dx{border-right:6px solid #ff9a4a;justify-content:flex-end;text-align:right}",
      ".quiz-smlato i{position:relative;font-style:normal;font-size:1.4rem;flex:none}.quiz-smlato.sx i{color:#4fd8ff}.quiz-smlato.dx i{color:#ff9a4a}.quiz-smlato .tx{position:relative;min-width:0}",
      ".quiz-smlato .lu,.quiz-smlato .es{position:absolute;inset:0;opacity:0;pointer-events:none}",
      ".quiz-smlato.sx .lu{background:linear-gradient(90deg,rgba(79,216,255,.6),rgba(79,216,255,.12))}.quiz-smlato.dx .lu{background:linear-gradient(270deg,rgba(255,154,74,.6),rgba(255,154,74,.12))}",
      ".quiz-smlato.ok .es{background:rgba(62,224,168,.6);animation:quizSmEs .5s ease-out}.quiz-smlato.no .es{background:rgba(255,92,122,.65);animation:quizSmEs .5s ease-out}",
      "@keyframes quizSmEs{0%{opacity:1}100%{opacity:0}}",
      ".quiz-smgioco,.quiz-smguarda{gap:8px}",
      ".quiz-smtesta{flex:none;display:flex;align-items:center;justify-content:center;gap:8px;font-weight:900;font-size:1.05rem;text-align:center;line-height:1.2}.quiz-smtesta img,.quiz-smtesta .quiz-emo{width:26px;height:26px;font-size:22px;flex:none}",
      ".quiz-smbar{flex:none;height:8px;border-radius:99px;background:rgba(255,255,255,.12);overflow:hidden}.quiz-smbar i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#3ee0a8,#ffc247);transform-origin:left center}.quiz-smbar.poco i{background:linear-gradient(90deg,#ff5c7a,#ffc247)}",
      ".quiz-smstato{position:relative;flex:none;display:flex;justify-content:space-between;align-items:baseline;font-weight:800;font-size:.95rem;color:#cdd1e6}.quiz-smstato b{font-size:1.35rem;color:#ffc247;font-weight:900}.quiz-smstato b.neg{color:#ff8fa3}",
      ".quiz-smpiu{position:absolute;right:0;top:-14px;font-weight:900;font-size:1rem;opacity:0;pointer-events:none}.quiz-smpiu.su{animation:quizSmPiu .7s ease-out}.quiz-smpiu.ok{color:#3ee0a8}.quiz-smpiu.no{color:#ff6b86}",
      "@keyframes quizSmPiu{0%{opacity:0;transform:translateY(6px)}20%{opacity:1}100%{opacity:0;transform:translateY(-12px)}}",
      ".quiz-smpila{position:relative;flex:1 1 auto;min-height:140px}",
      ".quiz-smcarta{position:absolute;inset:0;margin:auto;width:min(90%,340px);height:min(84%,230px);box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:14px 16px;border-radius:24px;background:linear-gradient(180deg,#fffaf0,#f0e6d2);color:#1a1c33;text-align:center;box-shadow:0 10px 26px rgba(0,0,0,.42),inset 0 -4px 0 rgba(0,0,0,.08);touch-action:none;cursor:grab;z-index:2}",
      ".quiz-smcarta.dietro{z-index:1;transform:translateY(14px) scale(.93);background:linear-gradient(180deg,#e4d9c3,#cfc2a8);box-shadow:0 6px 16px rgba(0,0,0,.35);pointer-events:none}.quiz-smcarta.dietro>*{visibility:hidden}",   /* (la carta dopo: piena e senza scritta, la parola esce quando viene avanti) */
      ".quiz-smcarta.entra{transition:transform .16s ease-out,opacity .16s ease-out}.quiz-smcarta.presa{cursor:grabbing}",
      ".quiz-smcarta .w{max-width:100%;font-weight:900;font-size:var(--smf,2.3rem);line-height:1.12;overflow-wrap:normal;word-break:keep-all}",
      ".quiz-smcarta .s{font-weight:700;font-size:1rem;color:#5b5f7a}",
      ".quiz-smfermo{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:6px;text-align:center;font-weight:900;font-size:1.6rem}.quiz-smfermo.on{display:flex;animation:quizPop .4s cubic-bezier(.3,1.6,.5,1)}.quiz-smfermo small{font-size:1rem;font-weight:700;color:#cdd1e6}",
      ".quiz-smaiuto{flex:none;text-align:center;font-weight:700;font-size:.92rem;color:#cdd1e6;min-height:1.25em;transition:opacity .4s}.quiz-smaiuto.via{opacity:0}",
      ".quiz-smgl{flex:1 1 auto;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:7px;padding-top:4px}",
      ".quiz-smgr{flex:none;display:flex;align-items:center;gap:8px;font-weight:800;font-size:.92rem}.quiz-smgr .nm{flex:0 0 32%;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.quiz-smgr .br{flex:1 1 auto;height:10px;border-radius:99px;background:rgba(255,255,255,.12);overflow:hidden}.quiz-smgr .br i{display:block;height:100%;width:100%;background:#3ee0a8;transform-origin:left center;transform:scaleX(0);transition:transform .3s}.quiz-smgr b{flex:none;min-width:2.6em;text-align:right;color:#ffc247}",
      ".quiz-smris{gap:10px;align-items:stretch;justify-content:center}",
      ".quiz-smtit{flex:none;text-align:center;font-weight:900;font-size:1.3rem;line-height:1.2}",
      ".quiz-smrighe{flex:0 1 auto;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:6px;padding:2px;margin:-2px}",   // (22 dic 2026: i 2 px lasciano intero il bordo dorato della tua riga)
      ".quiz-smriga{flex:none;display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:14px;background:rgba(6,7,18,.45);font-weight:800}.quiz-smriga.io{box-shadow:0 0 0 2px rgba(255,194,71,.75)}",
      ".quiz-smriga .md{flex:none;width:1.8em;text-align:center}.quiz-smriga .nm{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.quiz-smriga .gs{flex:none;font-size:.82rem;color:#cdd1e6;font-weight:700}",
      ".quiz-smriga b{flex:none;min-width:3.6em;text-align:right;color:#3ee0a8;font-weight:900}.quiz-smriga b.neg{color:#ff8fa3}.quiz-smriga b.zero{color:#cdd1e6}",
      ".quiz-smpremi{flex:none;display:flex;flex-direction:column;gap:5px;text-align:center;font-weight:800;font-size:.95rem;line-height:1.3}.quiz-smpremi em{font-style:normal;color:#ffc247}",
      ".quiz-vab{justify-content:flex-start;align-items:stretch}",
      ".quiz-vab[data-m=intro] .quiz-smintro,.quiz-vab[data-m=gioco] .quiz-smgioco,.quiz-vab[data-m=ris] .quiz-smris,.quiz-vab[data-m=guarda] .quiz-smguarda{display:flex}",
      ".quiz-abvs{flex:none;display:flex;align-items:center;justify-content:center;gap:10px;font-weight:900;font-size:1.05rem;text-transform:uppercase;letter-spacing:.04em}.quiz-abvs .sx{color:#4fd8ff}.quiz-abvs .dx{color:#ff9a4a}.quiz-abvs i{font-style:normal}",
      ".quiz-abteste{flex:none;display:flex;column-gap:var(--abcorr,30%);font-weight:900;font-size:.8rem;letter-spacing:.05em;text-transform:uppercase}.quiz-abteste span{flex:1 1 0;min-width:0;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.quiz-abteste .sx{color:#4fd8ff}.quiz-abteste .dx{color:#ff9a4a}",
      ".quiz-abtav{position:relative;flex:1 1 auto;min-height:220px}",
      ".quiz-abgr{position:absolute;inset:0;display:flex;column-gap:var(--abcorr,30%)}.quiz-abgr.entra{animation:quizAbEntra .28s ease-out both}.quiz-abgr.esce{animation:quizAbEsce .25s ease-in both;pointer-events:none}",
      "@keyframes quizAbEntra{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}@keyframes quizAbEsce{to{opacity:0;transform:translateY(-14px)}}",
      ".quiz-abcol{flex:1 1 0;min-width:0;display:flex;flex-direction:column;justify-content:center;gap:clamp(12px,2.3vh,24px)}",
      ".quiz-abp{position:relative;flex:0 1 clamp(58px,9.5vh,86px);min-height:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:5px 7px;box-sizing:border-box;border-radius:14px;background:rgba(10,12,28,.62);border:2px solid rgba(255,255,255,.16);color:#f4f5fb;font-weight:800;line-height:1.14;cursor:pointer;user-select:none;-webkit-user-select:none;touch-action:manipulation;-webkit-tap-highlight-color:transparent;overflow:hidden;transition:transform .12s ease-out,border-color .15s}",
      ".quiz-abp.sx{border-left:4px solid rgba(79,216,255,.75)}.quiz-abp.dx{border-right:4px solid rgba(255,154,74,.75)}",
      ".quiz-abp .tx{max-width:100%;font-size:var(--abf,1rem);line-height:1.14;overflow-wrap:normal;word-break:normal}",
      ".quiz-abp .kb{position:absolute;top:3px;font-style:normal;font-size:.68rem;font-weight:900;color:#a6acc8}.quiz-abp.sx .kb{left:7px}.quiz-abp.dx .kb{right:7px}",
      ".quiz-abp.sel{border-color:#ffc247;background:rgba(255,194,71,.24);transform:scale(1.04);box-shadow:0 0 0 3px rgba(255,194,71,.35)}",
      ".quiz-abp.fatto{cursor:default;border-color:var(--abc,#3ee0a8)}.quiz-abp.fatto .kb{display:none}.quiz-abp.fatto:after{content:'✓';position:absolute;top:2px;right:7px;font-size:.8rem;font-weight:900;color:var(--abc,#3ee0a8)}.quiz-abp.dx.fatto:after{right:auto;left:7px}",
      ".quiz-abp.no{border-color:#ff5c7a;background:rgba(255,92,122,.32);animation:quizAbNo .45s ease}",
      "@keyframes quizAbNo{20%{transform:translateX(-6px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(3px)}}",
      ".quiz-abl{position:absolute;height:4px;margin-top:-2px;border-radius:2px;transform-origin:0 50%;pointer-events:none;background:var(--abc,#3ee0a8);box-shadow:0 0 8px var(--abc,#3ee0a8);z-index:2}",
      ".quiz-abl:before,.quiz-abl:after{content:'';position:absolute;top:50%;width:10px;height:10px;margin-top:-5px;border-radius:50%;background:var(--abc,#3ee0a8)}.quiz-abl:before{left:-5px}.quiz-abl:after{right:-5px}",
      ".quiz-abl.via{transition:opacity .45s;opacity:0}",
      ".quiz-smris.entra .quiz-smriga{animation:quizEntra .35s ease both}.quiz-smris.entra .quiz-smpremi{animation:quizEntra .4s .3s ease both}",
    ].join("");
    document.head.appendChild(st);
  }

  window.SG_QUIZ_GRAFICA = { stile: stile, fondoCat: fondoCat, varsCat: varsCat };   // (🎨 per il foglio dei 29 colori delle prove: quiz/foglio-colori.html)

  SG.registra({
    id: ID, nome: "Il Quiz", icona: "💡", tema: "oro",
    descrizione: "Votate la categoria e rispondete tutti insieme: giusta prendi punti, sbagliata li perdi. E intanto mandate i poteri agli amici!",
    giocatoriMin: MIN, giocatoriMax: MAX, difficolta: 2,
    // 🧪 «Prova da solo» la vede solo il proprietario (account IL PAPPONE): lui contro 3 Bot, le regole vere, 15 domande
    modi: [ { modo: "prova", icona: "🧪", nome: "Prova da solo", sotto: "Solo per te: tu contro 3 Bot, 15 domande", soloPer: "IL PAPPONE", diretto: true } ],
    soloOnline: true,
    postiOnline: 10,
    ritardatari: RITARDATARI,
    riprende: true,
    riserva: true,
    riassunto: function (imp) { var l = LUNGHEZZE[imp.lung] ? imp.lung : "normale"; return NOMI_L[l] + " · " + LUNGHEZZE[l] + " categorie da 3 domande" + (UNO_PER_CAT ? "" : " · " + MANO_L[l] + " poteri a testa") + niente(imp); },
    regole: [
      "Prima di ogni giro escono <b>3 categorie</b>: votate dal telefono e si gioca la più votata. Arrivano <b>3 domande</b>: ⭐ facile, ⭐⭐ media, ⭐⭐⭐ difficile.",
      "La domanda si scrive lettera per lettera: quando è finita escono le <b>4 risposte</b>. Rispondete <b>tutti insieme</b>, un tocco solo. La facile vale <b>400</b>, la media <b>500</b>, la difficile <b>600</b>: il valore resta fermo qualche secondo (la difficile di più), poi scende" + (META ? " fino alla metà (200, 250, 300)." : " fino a 0."),
      META ? "<b>Giusta</b>: prendi quello che vale in quel momento. <b>Sbagliata</b>: lo perdi! E <b>se non rispondi perdi la metà</b>: tanto vale provarci." + (PREMIO_VELOCE > 0 ? " ⚡ Il più veloce a rispondere giusto prende <b>+" + PREMIO_VELOCE + "</b>." : "")
        : "<b>Giusta</b>: prendi quello che vale in quel momento. <b>Sbagliata</b>: lo perdi! Se non sai, non rispondere: 0 punti." + (PREMIO_VELOCE > 0 ? " ⚡ Il più veloce a rispondere giusto prende <b>+" + PREMIO_VELOCE + "</b>." : ""),
      UNO_PER_CAT ? (TUTTI_IN_MANO ? "Hai <b>" + TIPI.length + " poteri</b> per tutta la partita, ognuno si usa una volta." : "Hai <b>" + MANO_L.normale + " poteri a caso</b> per tutta la partita (" + MANO_L.corta + " nella Corta, " + MANO_L.lunga + " nella Lunga), a ognuno escono i suoi: ogni potere si usa una volta.") + " Prima di ogni domanda (tranne la prima) c'è la <b>schermata dei poteri</b>: tocca un potere, poi a chi mandarlo. <b>Uno per categoria</b>: decidi tu a quale domanda e a chi. Con «Non tiro» aspetti la domanda dopo."
        : "Hai <b>4 poteri</b> per tutta la partita. Prima di ogni domanda (tranne la prima) c'è la <b>schermata dei poteri</b>: tocca un potere, poi a chi mandarlo. Uno a domanda.",
      TIPI.map(function (tp) { return MALUS[tp].e + " " + MALUS[tp].nome; }).join(" · ") + ": sono dispetti per gli altri e colpiscono solo le risposte, la domanda resta pulita. 💣 Se prendi una bomba, fumo e niente risposte per 1,5 secondi. 🔦 Al buio si risponde con un tocco secco. Sulla stessa persona al massimo <b>3</b> insieme" + (UNO_PER_CAT ? "." : ", e la colpisci una volta sola per categoria."),
      "A metà partita arriva una <b>sfida a sorpresa</b> (nella Lunga due): una delle due, a caso. Giusta <b>+100</b>, sbagliata <b>−100</b>, chi è veloce ne fa di più; le parole e le coppie sono le stesse per tutti, ma ognuno le vede in un ordine diverso.",
      "🔀 <b>Smistamento</b>: una parola alla volta, trascinala dalla sua parte (es. Calciatore o Cantante?). 🔗 <b>Abbinamento</b>: due colonne, tocca un pezzo e il suo compagno (es. la squadra e la sua città); finite 5 coppie ne arrivano altre 5. Chi ospita può spegnerle una per una nel ⚙️."
    ],
    impostazioni: function (box, dove, aiuti) {
      var el = aiuti.el;
      dove.lung = "normale";
      box.appendChild(el("div", { class: "etichetta", text: "Quanto dura" }));
      var g = el("div", { class: "modo-griglia", style: "grid-template-columns:repeat(3,1fr)" });
      ["corta", "normale", "lunga"].forEach(function (k) {
        var b = el("button", { class: "modo-chip" + (k === "normale" ? " attiva" : ""), style: "justify-content:center;flex-direction:column", onclick: function () {
          dove.lung = k; [].forEach.call(g.children, function (c) { c.classList.remove("attiva"); }); b.classList.add("attiva");
        } }, [el("div", { class: "mt", text: NOMI_L[k] }), el("div", { class: "md", text: UNO_PER_CAT ? LUNGHEZZE[k] + " categorie · " + LUNGHEZZE[k] * DOM_GIRO + " domande" + (TUTTI_IN_MANO ? "" : " · " + MANO_L[k] + " poteri") : LUNGHEZZE[k] * DOM_GIRO + " domande · " + MANO_L[k] + " poteri" })]);
        g.appendChild(b);
      });
      box.appendChild(g);
      // 🔀🔗 le sfide a sorpresa, una riga per sfida, accese di partenza (una regola di prima «Sfide speciali: No» le spegne tutte e due)
      [["sm", "🔀 Smistamento", "Butta ogni parola dalla sua parte"], ["ab", "🔗 Abbinamento", "Unisci ogni pezzo al suo compagno"]].forEach(function (sf) {
        var k = sf[0]; dove[k] = regolaSfida(dove, k);
        box.appendChild(el("div", { class: "etichetta", text: sf[1] }));
        var gs = el("div", { class: "modo-griglia", style: "grid-template-columns:repeat(2,1fr)" });
        [[true, "Sì", sf[2]], [false, "No", "Non esce"]].forEach(function (x) {
          var b = el("button", { class: "modo-chip" + (x[0] === dove[k] ? " attiva" : ""), "data-sfida": k + (x[0] ? "-si" : "-no"), style: "justify-content:center;flex-direction:column", onclick: function () {
            dove[k] = x[0]; [].forEach.call(gs.children, function (c) { c.classList.remove("attiva"); }); b.classList.add("attiva");
          } }, [el("div", { class: "mt", text: x[1] }), el("div", { class: "md", text: x[2] })]);
          gs.appendChild(b);
        });
        box.appendChild(gs);
      });
      delete dove.sfide;
    },
    avvia: function (t) {
      if (t.linkParams && t.linkParams.stanza) return ospite(t, t.linkParams.stanza);
      var modo = (t.impostazioni || {}).modo;
      if (modo === "online" || modo === "prova") return host(t);
      return senzaRete(t);   // (si gioca solo online)
    }
  });
})();
