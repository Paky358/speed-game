// 🧪 (16 nov 2026) Le prove dell'asta rifatte con la Serie A 2017-18: caricato PRIMA degli altri file, ogni Mini Asta senza una stagione
// scritta nelle regole gioca con la 2017-18 (stagioneProva in js/games/asta.js legge window.top.__SG_STAGIONE_PROVA).
// Uso: prova.js --porta 8941 --carica preferiti/stagione-2017-on.js,preferiti/asta.js,preferiti/asta-3giornate.js --prova tg1,tg3 ...
window.__SG_STAGIONE_PROVA = "2017-18";
window.__SG_ANNI_A_TUTTI = true;   // 🔓 (27 dic 2026: col lancio acceso le partite nuove tornerebbero a quest'anno)
