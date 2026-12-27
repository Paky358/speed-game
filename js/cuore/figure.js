// =========================================================
//  🎨 LE NOSTRE IMMAGINI AL POSTO DELLE EMOJI, IN TUTTI I GIOCHI (23 dic 2026, il proprietario dopo aver visto le 62 di Gemini: «Le immagini sono
//  strepitose, tutte con i colori a tema nostri… pubblica tutto sul gioco»). Prima c'erano solo nella Mini Asta (che tiene il suo motore, FX_EMO in
//  js/games/asta.js: prende da qui solo le immagini nuove). La regola: comandi a linea, giochi a immagine (docs/stile.md): qui si cambia SOLO dentro le
//  schermate dei giochi accesi (GIOCHI), nelle regole e nelle scelte di un gioco (.fig-si), nel fumetto «Ciao Luca!» e nell'avviso del livello.
//  Prima schermata, menu, Sala, profilo e impostazioni restano coi segni a linea (js/stile.js); ⚙️ 🔗 🔑 📲 non sono in lista apposta, 📖 di «Come si gioca» nemmeno (🔗 solo
//  nella sfida del Quiz). 💨 è la nuvola di fumo; la scia col pallone resta della Mini Asta.
//  - L'emoji RESTA nel testo (scritte, lettori di schermo e prove uguali) dentro <fg-i>; il CSS la fa trasparente e ci mette l'immagine. I tag nostri
//    (fg-i, fg-r) non prendono le regole dei giochi per span e i. <fg-r> tiene insieme emoji e testo: dentro un tasto (flex) restano un pezzo solo.
//  - Un'immagine si chiede la prima volta che serve; mentre arriva l'emoji non si vede (al massimo 2,5 s), se non arriva resta l'emoji.
//  - Quello scritto sulle tele (canvas) e dal CSS (content) resta emoji. Un'immagine nuova: il file in carte/asta-faccine, la riga in MAPPA e in FORMA
//    (la fa D:/SG-icone/ritaglia.js). Le prove spengono tutto con window.__figNo = true.
// =========================================================
(function () {
  "use strict";
  var cuore = window.SGCuore = window.SGCuore || {};
  var VER = 2, DOVE = "carte/asta-faccine/";
  var GIOCHI = "quiz impostore prezzo ruota scarabocchio timeline balla ordine memata scopa scopa2v2 scopone blackjack".split(" ");
  var MAPPA = { "🪙": "moneta", "👆": "dito", "✍": "scrive", "🤫": "zitto", "👍": "pollice", "👋": "saluto", "🕵": "detective", "⚡": "fulmine", "🔥": "fuoco", "🔔": "campanello", "👌": "okmano", "👏": "applauso", "🤝": "stretta", "😇": "innocente", "🗳": "urna", "📮": "urna", "⏰": "sveglia", "🎉": "coriandoli", "🎊": "coriandoli", "🏁": "scacchi", "💡": "lampadina", "⚠": "avviso", "🔄": "ripeti", "🔁": "ripeti", "♻": "ripeti", "📱": "telefono", "📶": "segnale", "📤": "consegna", "👥": "gente", "🚫": "divieto", "⛔": "divieto", "👤": "persona", "🥇": "medaglia", "🥈": "argento", "🥉": "bronzo", "🆙": "livello", "🏷": "cartellino", "🎁": "regalo", "🎡": "ruota", "🃏": "jolly", "🆕": "novita", "💥": "scoppio", "❓": "mistero", "❔": "mistero", "🚂": "treno", "🔀": "sorpresa", "🎲": "dado", "✏": "matita", "🎨": "tavolozza", "🧽": "gomma", "🗑": "cestino", "📍": "puntina", "📅": "calendario", "📆": "calendario", "📜": "pergamena", "🎤": "microfono", "🎬": "ciak", "🎵": "nota", "🎶": "nota", "🎮": "joypad", "🍝": "spaghetti", "📰": "giornale", "🗞": "giornale", "📥": "scarica", "💾": "salva", "🔤": "tessere", "📝": "scritto", "🔢": "pallottoliere", "🧮": "pallottoliere", "👁": "occhio", "➕": "piu", "➖": "meno", "♾": "infinito", "✉": "busta", "📨": "busta", "🏅": "medaglia", "👑": "corona", "👟": "scarpino", "🔒": "lucchetto", "🔐": "lucchetto", "🔓": "lucchetto", "💰": "crediti", "🏠": "casetta", "▶": "triangolo", "🎯": "bersaglio", "📸": "macchina", "📷": "macchina", "🚩": "bandierina", "🏳": "bandierina", "⚽": "pallone", "🆚": "vs", "🏆": "coppa", "⭐": "stella", "🔎": "lente", "🔍": "lente", "💎": "diamante", "⏩": "avanti", "⏱": "cronometro", "⏳": "clessidra", "⌛": "clessidra", "💬": "fumetto", "🗣": "fumetto", "💭": "fumetto", "📋": "cartellina", "✋": "mano", "🤚": "mano", "🖐": "mano", "✅": "spunta", "✔": "spunta", "❌": "ics", "🙈": "scimmietta", "🙊": "scimmietta", "⏭": "salta", "⏸": "pausa", "🚀": "razzo", "📺": "monitor", "📻": "radio", "🔗": "vs", "🖱": "topo", "👀": "occhi", "🚪": "uscio", "🔪": "coltello", "🎩": "cilindro", "🥁": "tamburo", "🤖": "bot", "💣": "bomba", "🧹": "scopetta", "🧠": "cervello", "🧩": "puzzle", "🌍": "mappamondo", "⚔": "spade", "⚖": "bilancia", "🛍": "borse", "🎭": "maschere", "🎰": "slot", "🛒": "carrello", "🪑": "sedia", "🌙": "luna", "🧪": "provetta", "🛡": "scudo", "🔦": "torcia", "🙏": "preghiera", "🖼": "quadro", "✨": "scintille", "🏛": "tempio", "🐾": "zampa", "📚": "libri", "🎟": "biglietto", "🍿": "popcorn", "💼": "borsa", "🔬": "microscopio", "🦉": "gufo", "🍀": "quadrifoglio", "🧱": "muro", "😴": "sonno", "📣": "megafono", "🎙": "studio", "🧊": "ghiaccio", "💪": "braccio", "💸": "soldi", "🧨": "petardo", "🌶": "peperoncino", "🧍": "persona", "💤": "sonno", "🏡": "casetta", "🈵": "sedia", "👫": "gente", "🎴": "jolly", "🙅": "passo", "🏃": "corsa", "🤸": "rovesciata", "🤿": "tuffo", "🤼": "spintoni", "🌀": "giro", "🎼": "tiki", "⌚": "orologio", "🕰": "antico", "🌧": "pioggia", "🌫": "nebbia", "❄": "neve", "📊": "grafico", "📌": "spillo", "🌟": "brilla", "🎽": "canottiera", "🟣": "gemma", "🏔": "montagna", "⛳": "buca", "📏": "righello", "🧾": "scontrino", "🟡": "gettone", "☕": "caffe", "😈": "diavoletto", "🤡": "pagliaccio", "🤥": "bugiardo", "🤞": "incrociate", "🧗": "scalatore", "🏌": "golfista", "🛵": "scooter", "🏖": "spiaggia", "🇮🇹": "tricolore", "🗺": "mappa", "🚗": "auto", "🦸": "supereroe", "🍕": "pizza", "🌳": "pianta", "📼": "cassetta", "👷": "cantiere", "🏫": "scuola", "🎄": "natale", "🐌": "lumaca", "🧭": "bussola", "🧘": "zen", "🎒": "zaino", "🗡": "spada", "🪵": "bastone", "🎓": "laurea", "👯": "coppia", "😂": "ridere", "😅": "sudato", "🤔": "pensa", "😱": "urlo", "😬": "denti", "😏": "furbo", "😎": "occhiali", "🙂": "sorriso", "😮": "stupore", "😶": "muto", "🙄": "uffa", "🤯": "esploso", "😐": "neutro", "😞": "triste", "🤐": "cerniera", "😁": "felice", "😉": "occhiolino", "😜": "linguaccia", "😄": "contento", "😵": "stordito", "😢": "lacrima", "😤": "sbuffo", "😠": "arrabbiato", "💯": "cento", "7️⃣": "sette", "📖": "libro", "💨": "fumo", "🐶": "cagnolino", "🐎": "cavallo", "💂": "fante", "🕒": "recente", "🎂": "torta", "💒": "chiesa", "🍽": "piatto", "🍷": "vino", "🏙": "grattacieli", "💆": "massaggio", "🍳": "padella", "👶": "bebe", "👗": "vestito", "👴": "nonno", "💻": "portatile", "🛋": "divano", "⛷": "sciatore", "🪂": "paracadute", "🏍": "moto", "🎸": "chitarra", "🏝": "isola", "🚐": "camper", "🛳": "crociera", "🚤": "motoscafo", "⛵": "vela", "🌱": "germoglio", "🚴": "ciclista", "🛶": "gondola", "🌸": "fiore", "🎾": "tennis", "🍋": "limone", "🌋": "vulcano", "🗾": "torii", "🗽": "liberta", "🎹": "pianoforte", "🎧": "cuffie", "🎥": "telecamera", "🍨": "gelato", "👵": "nonna", "🛁": "vasca", "🐕": "cane", "🐈": "gatto", "🐠": "pesce", "👰": "sposa", "💃": "ballerina", "🎃": "zucca", "🎆": "fuochi", "🐣": "pulcino", "❤": "cuore", "💐": "mazzo", "🎈": "palloncino", "🚙": "cinquina", "🏜": "deserto", "⛺": "tenda", "🏄": "surfista", "🔭": "telescopio", "🇪🇸": "spagna", "👕": "maglietta", "🧖": "terme", "📦": "scatolone", "🚜": "trattore", "🍣": "sushi" };
  // le stesse immagini girate: 👉 👇 il dito, 👎 il pollice, ✖️ il più di traverso, le frecce
  var GIRATE = { "👉": ["dito", "rotate(90deg)"], "👇": ["dito", "rotate(180deg)"], "👎": ["pollice", "scaleY(-1)"], "✖": ["piu", "rotate(45deg)"], "◀": ["indietro", "none"], "⬅": ["indietro", "none"], "⬆": ["indietro", "rotate(90deg)"], "🔼": ["indietro", "rotate(90deg)"], "⬇": ["indietro", "rotate(-90deg)"], "🔽": ["indietro", "rotate(-90deg)"] };
  // dov'è il disegno dentro l'immagine: [larga, alta, sinistra, sopra, larghezza e altezza del disegno]
  var FORMA = { album: [96,96,3,4,91,88], applauso: [90,96,0,0,90,96], argento: [57,96,0,0,57,96], avanti: [96,96,2,16,92,64], avviso: [96,87,0,0,96,87], bandierina: [96,96,9,3,78,91], bersaglio: [96,96,2,3,92,90], bronzo: [58,96,0,0,58,96], busta: [96,96,3,15,90,66], calendario: [95,96,0,0,95,96], campanello: [192,183,0,0,192,183], cartellina: [96,96,11,3,74,91], cartellino: [96,95,0,0,96,95], casetta: [96,96,2,9,92,78], cestino: [66,96,0,0,66,96], ciak: [94,96,0,0,94,96], clessidra: [96,96,18,2,60,92], consegna: [96,79,0,0,96,79], coppa: [96,96,4,2,88,92], coriandoli: [96,94,0,0,96,94], corona: [96,96,2,13,92,70], crediti: [96,96,12,2,72,92], cronometro: [128,128,12,2,104,124], dado: [90,96,0,0,90,96], detective: [184,192,0,0,184,192], diamante: [128,128,2,12,124,105], dito: [95,192,0,0,95,192], divieto: [96,96,0,0,96,96], fischietto: [128,128,2,10,124,108], fulmine: [63,96,0,0,63,96], fumetto: [96,96,2,4,92,88], fuoco: [78,96,0,0,78,96], gente: [96,96,0,0,96,96], giallo: [92,128,1,8,90,113], giornale: [96,80,0,0,96,80], gomma: [96,82,0,0,96,82], guanto: [128,128,17,2,94,124], guardalinee: [128,128,2,5,124,118], ics: [128,128,2,2,124,124], indietro: [96,96,3,12,91,72], infinito: [96,52,0,0,96,52], innocente: [168,192,0,0,168,192], jolly: [78,96,0,0,78,96], joypad: [96,66,0,0,96,66], lampadina: [94,96,0,0,94,96], lente: [96,96,3,3,91,91], livello: [94,96,0,0,94,96], lucchetto: [96,96,16,2,64,92], macchina: [96,96,3,11,91,74], maglietta: [96,96,3,6,91,84], mano: [96,96,8,3,80,91], martello: [96,96,3,2,90,92], matita: [96,96,0,0,96,96], medaglia: [96,96,21,2,54,92], meno: [96,32,0,0,96,32], microfono: [90,96,0,0,90,96], mistero: [62,96,0,0,62,96], moneta: [96,94,0,0,96,94], monitor: [128,128,2,2,124,124], nota: [88,96,0,0,88,96], novita: [96,96,0,0,96,96], occhio: [96,64,0,0,96,64], okmano: [77,96,0,0,77,96], pacchetto: [96,96,15,3,66,90], pallone: [96,96,2,3,92,90], pallottoliere: [96,86,0,0,96,86], palo: [128,128,2,3,124,123], pausa: [128,128,2,2,124,124], pergamena: [85,96,0,0,85,96], persona: [57,96,0,0,57,96], piede: [128,128,2,7,124,114], piu: [96,94,0,0,96,94], pollice: [63,96,0,0,63,96], porta: [96,96,3,11,91,74], pugni: [128,128,9,2,110,124], punizione: [96,96,3,3,90,91], puntina: [75,96,0,0,75,96], radio: [128,128,2,6,124,116], razzo: [128,128,8,2,113,124], regalo: [90,96,0,0,90,96], rigoreno: [128,128,2,2,124,124], ripeti: [96,88,0,0,96,88], rosso: [92,128,2,7,89,114], ruota: [189,192,0,0,189,192], salta: [96,96,2,21,92,54], saluto: [85,96,0,0,85,96], salva: [96,96,0,0,96,96], scacchi: [96,91,0,0,96,91], scarica: [96,95,0,0,96,95], scarpino: [128,98,2,7,124,85], scimmietta: [96,96,3,10,91,76], scoppio: [95,96,0,0,95,96], scritto: [96,84,0,0,96,84], scrive: [96,84,0,0,96,84], segnale: [96,86,0,0,96,86], sorpresa: [96,79,0,0,96,79], spaghetti: [81,96,0,0,81,96], spunta: [128,128,2,9,124,110], stella: [96,96,2,4,92,88], stretta: [96,55,0,0,96,55], sveglia: [96,85,0,0,96,85], tavolozza: [96,79,0,0,96,79], telefono: [90,96,0,0,90,96], tessere: [96,44,0,0,96,44], treno: [96,96,0,0,96,96], triangolo: [96,96,7,2,82,92], urna: [92,96,0,0,92,96], vs: [96,96,2,20,92,56], zitto: [176,192,0,0,176,192], invia: [96,93,0,0,96,93], topo: [75,96,0,0,75,96], occhi: [96,76,0,0,96,76], uscio: [64,96,0,0,64,96], coltello: [192,177,0,0,192,177], cilindro: [192,163,0,0,192,163], tamburo: [96,93,0,0,96,93], bot: [96,88,0,0,96,88], bomba: [65,96,0,0,65,96], scopetta: [93,96,0,0,93,96], cervello: [96,76,0,0,96,76], puzzle: [96,96,0,0,96,96], mappamondo: [96,95,0,0,96,95], spade: [96,91,0,0,96,91], bilancia: [96,87,0,0,96,87], borse: [96,82,0,0,96,82], maschere: [96,64,0,0,96,64], slot: [96,89,0,0,96,89], carrello: [94,96,0,0,94,96], sedia: [81,96,0,0,81,96], luna: [88,96,0,0,88,96], provetta: [58,96,0,0,58,96], scudo: [81,96,0,0,81,96], torcia: [96,96,0,0,96,96], preghiera: [75,96,0,0,75,96], quadro: [96,75,0,0,96,75], scintille: [92,96,0,0,92,96], tempio: [96,89,0,0,96,89], zampa: [96,87,0,0,96,87], libri: [96,86,0,0,96,86], biglietto: [96,73,0,0,96,73], popcorn: [76,96,0,0,76,96], borsa: [96,89,0,0,96,89], microscopio: [66,96,0,0,66,96], gufo: [128,125,0,0,128,125], quadrifoglio: [115,128,0,0,115,128], muro: [96,67,0,0,96,67], sonno: [94,96,0,0,94,96], megafono: [92,96,0,0,92,96], studio: [49,96,0,0,49,96], ghiaccio: [91,96,0,0,91,96], braccio: [83,96,0,0,83,96], soldi: [96,84,0,0,96,84], petardo: [78,96,0,0,78,96], peperoncino: [96,85,0,0,96,85], passo: [62,96,0,0,62,96], sollievo: [96,93,0,0,96,93], corsa: [95,96,0,0,95,96], rovesciata: [83,96,0,0,83,96], tuffo: [96,52,0,0,96,52], spintoni: [96,81,0,0,96,81], giro: [93,96,0,0,93,96], tiki: [96,94,0,0,96,94], orologio: [62,96,0,0,62,96], antico: [96,87,0,0,96,87], pioggia: [96,92,0,0,96,92], nebbia: [96,88,0,0,96,88], neve: [86,96,0,0,86,96], grafico: [96,88,0,0,96,88], spillo: [92,96,0,0,92,96], brilla: [96,87,0,0,96,87], canottiera: [63,96,0,0,63,96], gemma: [96,96,0,0,96,96], montagna: [96,79,0,0,96,79], buca: [87,96,0,0,87,96], righello: [96,96,0,0,96,96], scontrino: [86,96,0,0,86,96], gettone: [96,95,0,0,96,95], caffe: [93,96,0,0,93,96], diavoletto: [91,96,0,0,91,96], pagliaccio: [96,81,0,0,96,81], bugiardo: [96,82,0,0,96,82], incrociate: [53,96,0,0,53,96], scalatore: [80,96,0,0,80,96], golfista: [60,96,0,0,60,96], scooter: [96,73,0,0,96,73], spiaggia: [92,96,0,0,92,96], tricolore: [96,88,0,0,96,88], mappa: [96,73,0,0,96,73], auto: [96,72,0,0,96,72], supereroe: [96,90,0,0,96,90], pizza: [96,88,0,0,96,88], pianta: [85,96,0,0,85,96], cassetta: [96,65,0,0,96,65], cantiere: [72,96,0,0,72,96], scuola: [96,83,0,0,96,83], natale: [66,96,0,0,66,96], lumaca: [96,74,0,0,96,74], bussola: [79,96,0,0,79,96], zen: [75,96,0,0,75,96], zaino: [86,96,0,0,86,96], spada: [96,96,0,0,96,96], bastone: [88,96,0,0,88,96], laurea: [96,68,0,0,96,68], coppia: [96,76,0,0,96,76], ridere: [160,150,0,0,160,150], sudato: [159,160,0,0,159,160], pensa: [159,160,0,0,159,160], urlo: [160,160,0,0,160,160], denti: [158,160,0,0,158,160], furbo: [160,160,0,0,160,160], occhiali: [160,158,0,0,160,158], sorriso: [159,160,0,0,159,160], stupore: [160,160,0,0,160,160], muto: [160,160,0,0,160,160], uffa: [160,160,0,0,160,160], esploso: [114,160,0,0,114,160], neutro: [160,160,0,0,160,160], triste: [158,160,0,0,158,160], cerniera: [160,160,0,0,160,160], felice: [158,160,0,0,158,160], occhiolino: [160,160,0,0,160,160], linguaccia: [160,160,0,0,160,160], contento: [159,160,0,0,159,160], stordito: [159,160,0,0,159,160], lacrima: [160,160,0,0,160,160], sbuffo: [160,137,0,0,160,137], arrabbiato: [160,160,0,0,160,160], cento: [160,136,0,0,160,136], sette: [157,160,0,0,157,160], libro: [160,122,0,0,160,122], fumo: [160,139,0,0,160,139], cagnolino: [160,117,0,0,160,117], cavallo: [160,129,0,0,160,129], fante: [116,160,0,0,116,160], recente: [160,159,0,0,160,159], torta: [138,160,0,0,138,160], chiesa: [123,160,0,0,123,160], piatto: [160,130,0,0,160,130], vino: [112,160,0,0,112,160], grattacieli: [140,160,0,0,140,160], massaggio: [156,160,0,0,156,160], padella: [160,127,0,0,160,127], bebe: [149,160,0,0,149,160], vestito: [133,160,0,0,133,160], nonno: [146,160,0,0,146,160], portatile: [160,131,0,0,160,131], divano: [160,107,0,0,160,107], sciatore: [143,160,0,0,143,160], paracadute: [130,160,0,0,130,160], moto: [160,103,0,0,160,103], chitarra: [136,160,0,0,136,160], isola: [153,160,0,0,153,160], camper: [160,110,0,0,160,110], crociera: [160,131,0,0,160,131], motoscafo: [160,86,0,0,160,86], vela: [146,160,0,0,146,160], germoglio: [153,160,0,0,153,160], ciclista: [147,160,0,0,147,160], gondola: [160,117,0,0,160,117], fiore: [160,153,0,0,160,153], tennis: [145,160,0,0,145,160], limone: [127,160,0,0,127,160], vulcano: [160,151,0,0,160,151], torii: [160,140,0,0,160,140], liberta: [136,160,0,0,136,160], pianoforte: [160,134,0,0,160,134], cuffie: [152,160,0,0,152,160], telecamera: [160,141,0,0,160,141], cuoco: [106,160,0,0,106,160], gelato: [135,160,0,0,135,160], nonna: [116,160,0,0,116,160], vasca: [160,116,0,0,160,116], cane: [160,153,0,0,160,153], gatto: [134,160,0,0,134,160], pesce: [160,115,0,0,160,115], sposa: [153,160,0,0,153,160], ballerina: [102,160,0,0,102,160], zucca: [160,159,0,0,160,159], fuochi: [160,160,0,0,160,160], pulcino: [117,160,0,0,117,160], cuore: [160,134,0,0,160,134], mazzo: [117,160,0,0,117,160], palloncino: [101,160,0,0,101,160], cinquina: [160,112,0,0,160,112], deserto: [147,160,0,0,147,160], tenda: [160,113,0,0,160,113], surfista: [125,160,0,0,125,160], telescopio: [160,155,0,0,160,155], spagna: [160,147,0,0,160,147], terme: [146,160,0,0,146,160], scatolone: [160,160,0,0,160,160], trattore: [160,129,0,0,160,129], sushi: [160,117,0,0,160,117] };
  // le icone delle vetrine del Prezzo, gli animali e i segni che nella Mini Asta possono essere lo stemma di una squadra: lì restano come sono
  var NO_ASTA = "💯 7️⃣ 📖 🐶 🐎 💂 🎂 💒 🍽 🍷 🏙 💆 🍳 👶 👗 👴 💻 🛋 ⛷ 🪂 🏍 🎸 🏝 🚐 🛳 🚤 ⛵ 🌱 🚴 🛶 🌸 🎾 🍋 🌋 🗾 🗽 🎹 🎧 🎥 🍨 👵 🛁 🐕 🐈 🐠 👰 💃 🎃 🎆 🐣 ❤ 💐 🎈 🚙 🏜 ⛺ 🏄 🔭 🇪🇸 👕 🧖 📦 🚜 🍣".split(" ");
  var PICCOLE = { triangolo: 0.7, indietro: 0.8, piu: 0.9 };   // (i segni da tasto, più piccoli come prima)
  var ALTO = 1.1, LARGO = 1.35, SPAZIO = 0.08;   // (in em: alte uguali; quelle molto larghe si fermano a LARGO)

  var RE = new RegExp("(?:😮\\u200D💨|👨\\u200D🍳|(" + Object.keys(MAPPA).concat(Object.keys(GIRATE)).join("|") + ")(?:\\uD83C[\\uDFFB-\\uDFFF])?(?:\\u200D[\\u2640\\u2642])?\\uFE0F?(?:\\u200D[\\u2640\\u2642]\\uFE0F?)?)");
  var NO = "fg-i, .fx, .emo, .ms-faccia, .pg-segnaposto, .g-asta, .g-astafanta, svg, [contenteditable='true']";
  var SU = GIOCHI.map(function (g) { return ".g-" + g; }).concat([".fig-si", ".sl-fumetto", ".avviso-trofeo"]).join(", ");
  var chieste = {}, coda = [], prev = false, giri = 0, t0 = 0, oss = null;

  function url(n) { return DOVE + n + ".webp?v=" + VER; }
  // le misure della casella (il disegno alto uguale per tutte, i margini vuoti dell'immagine fuori)
  function forma(n, alto) {
    var F = FORMA[n], h = (alto || ALTO) * (PICCOLE[n] || 1), w = h * F[4] / F[5], pc = function (v) { return (v * 100).toFixed(1) + "%"; };
    if (w > LARGO) { h *= LARGO / w; w = LARGO; }
    return "display:inline-block;box-sizing:content-box;width:" + w.toFixed(3) + "em;height:" + h.toFixed(3) + "em;line-height:" + h.toFixed(3) + "em;margin:-.15em " + SPAZIO + "em;vertical-align:" + ((1.02 - h) / 2).toFixed(3) + "em;overflow:hidden;"
      + "background:url(" + url(n) + ") " + (F[0] === F[4] ? "0" : pc(F[2] / (F[0] - F[4]))) + " " + (F[1] === F[5] ? "0" : pc(F[3] / (F[1] - F[5]))) + "/" + pc(F[0] / F[4]) + " " + pc(F[1] / F[5]) + " no-repeat;";
  }
  function stile() {
    if (document.getElementById("sg-figure")) return;
    // (il primo pezzo: il rosso delle nostre immagini sui tasti lampone si perde, lì hanno un filo chiaro attorno)
    var r = ["fg-i,fg-r{display:inline;}", "button fg-i.cartellino,button fg-i.ics,.btn-primario fg-i.ripeti,.g-prezzo fg-i.ics{filter:drop-shadow(0 0 1px rgba(255,255,255,.95)) drop-shadow(0 0 1px rgba(255,255,255,.7));}"], fatti = {};
    function una(n) {
      if (fatti[n]) return; fatti[n] = 1;
      r.push(".fg-in-" + n + " fg-i." + n + "{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;}");
      r.push(".fg-ok-" + n + " fg-i." + n + "{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;" + forma(n) + "}");
    }
    for (var e in MAPPA) una(MAPPA[e]);
    for (e in GIRATE) una(GIRATE[e][0]); una("invia"); una("sollievo"); una("cuoco");
    var st = document.createElement("style"); st.id = "sg-figure"; st.textContent = r.join("\n"); document.head.appendChild(st);
  }
  function chiedi(n, k) {
    if (!k && chieste[n]) return; chieste[n] = 1;
    var im = new Image(), H = document.documentElement;
    if (!k) { H.classList.add("fg-in-" + n); setTimeout(function () { H.classList.remove("fg-in-" + n); }, 2500); }
    im.onload = function () { H.classList.add("fg-ok-" + n); H.classList.remove("fg-in-" + n); chieste[n] = im; };
    im.onerror = function () { H.classList.remove("fg-in-" + n); if ((k || 0) < 6) setTimeout(function () { chiedi(n, (k || 0) + 1); }, 2000 * Math.pow(2, k || 0)); };
    im.src = url(n);
  }

  // l'immagine per questa emoji in questa scritta: [nome, giro] (null = resta l'emoji)
  function quale(e, v, p) {
    if (/emoji/i.test(v) && p.closest(".g-quiz")) return null;   // (una domanda SULL'emoji, es. «Che cosa raffigura 🎴?»: deve restare quella vera)
    if (e === "🟡") return p.closest(".g-prezzo") && !/Medio/.test(v) ? ["gettone"] : null;   // (i gettoni della Cascata; altrove è il pallino giallo di una difficoltà)
    if (e === "🟣") return null;   // (la gemma delle figurine rare: solo nella Mini Asta)
    if (e === "📖" && /Come si gioca|Regole/i.test(v)) return null;   // (è un comando: resta a linea)
    if (e === "📤" && p.closest(".sb-grande-tasti")) return ["invia"];   // (il tasto «Manda» dei disegni)
    if (e === "📤") return p.closest(".g-memata") && /Invia|Consegna/i.test(v) ? ["consegna"] : null;   // (gli inviti e «Condividi» restano com'erano)
    if (e === "🔗") return p.closest(".g-quiz") && /^\s*🔗\s*($|Sfida|Abbinamento)/.test(v) ? ["vs"] : null;   // (la sfida dell'Abbinamento; altrove è un link)
    if (e === "🔤" && p.closest(".g-scarabocchio")) return ["scritto"];   // («🔤 Ha scritto!» sulla lavagna)
    if (e === "🎵" && p.closest(".sc-musica")) return null;   // (il tasto della musica della Scopa: è un comando, con 🔇)
    return GIRATE[e] || (MAPPA[e] ? [MAPPA[e]] : null);
  }
  function e90(q) { return q[0] === "dito" && /90/.test(q[1]); }   // (il dito di lato è più largo della sua casella)
  function testo(t) {   // il nodo di testo resta (con la coda della scritta): chi lo tiene può ancora cambiarlo
    var p = t.parentNode; if (!p || p.nodeType !== 1 || p.namespaceURI !== "http://www.w3.org/1999/xhtml" || /^(SCRIPT|STYLE|TEXTAREA|INPUT|OPTION|TITLE)$/.test(p.nodeName)) return;
    if (p.closest(NO)) return;
    var v = t.nodeValue, r = t.__fg; if (r && r !== p) r = t.__fg = null;   // (chi teneva il testo l'ha messo altrove)
    if (r) { if (v === t.__fgV) return; while (r.firstChild !== t) { if (!r.firstChild) break; r.removeChild(r.firstChild); } }   // (la scritta è cambiata: via i pezzi di prima)
    if (!v || !RE.test(v)) { if (r) t.__fgV = v; return; }
    if (!p.closest(SU)) return;
    var pezzi = [], resto = v, m, fatto = false, prima = "";   // (prima: il testo che resta com'è, tenuto intero: tagliato a metà di ❤️‍🔥 il cuore da solo diventerebbe un'immagine)
    while ((m = RE.exec(resto))) {
      var fine = m.index + m[0].length, unita = resto.charCodeAt(m.index - 1) === 0x200D || resto.charCodeAt(fine) === 0x200D, q = !m[1] ? [m[0].charCodeAt(1) === 0xDC68 ? "cuoco" : "sollievo"] : !unita ? quale(m[1], v, p) : null;   // (unita: un pezzo di 👨‍⚖️ 🧑‍🔬 ❤️‍🔥 resta com'è)
      if (q) { prima += resto.slice(0, m.index); if (prima) pezzi.push(document.createTextNode(prima)); prima = ""; var n = document.createElement("fg-i"); n.className = q[0]; if (q[1] && q[1] !== "none") { n.style.transform = q[1]; if (e90(q)) n.style.margin = "-.15em .36em"; } n.textContent = m[0]; pezzi.push(n); chiedi(q[0]); fatto = true; }
      else prima += resto.slice(0, fine);
      resto = resto.slice(fine);
    }
    resto = prima + resto;
    if (!fatto) { if (r) t.__fgV = v; return; }
    if (!r) { r = document.createElement("fg-r"); p.insertBefore(r, t); r.appendChild(t); t.__fg = r; }
    pezzi.forEach(function (x) { r.insertBefore(x, t); });
    t.__fgV = resto; t.nodeValue = resto;
  }
  function lavora() {
    prev = false; var l = coda; coda = [];
    var ora = Date.now(); if (ora - t0 > 100) { t0 = ora; giri = 0; }
    if (++giri > 60) { oss.disconnect(); oss = null; setTimeout(accendi, 2000); return; }   // (🛟 se mai si rincorresse da solo: 2 s con le emoji, poi riparte)
    l.forEach(function (n) {
      if (!n.isConnected) return;
      if (n.nodeType === 3) return testo(n);
      if (!n.closest(SU) && !n.querySelector(SU)) return;
      var w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT, null), x, tt = [];
      while ((x = w.nextNode())) if (RE.test(x.nodeValue)) tt.push(x);
      tt.forEach(testo);
    });
  }
  function accendi() {
    if (oss || !window.MutationObserver || !document.body || window.__figNo) return;
    stile();
    oss = new MutationObserver(function (rec) {
      for (var i = 0; i < rec.length; i++) {
        var r = rec[i];
        if (r.type === "characterData") { if (r.target.__fg || RE.test(r.target.nodeValue)) coda.push(r.target); }
        else for (var j = 0; j < r.addedNodes.length; j++) { var a = r.addedNodes[j]; if (a.nodeType === 1 ? !/^FG-/.test(a.nodeName) : a.nodeType === 3 && RE.test(a.nodeValue)) coda.push(a); }
      }
      if (coda.length && !prev) { prev = true; (window.queueMicrotask || function (f) { Promise.resolve().then(f); })(lavora); }
    });
    oss.observe(document.body, { childList: true, subtree: true, characterData: true });
    coda.push(document.body); lavora();
  }

  cuore.figure = {
    MAPPA: MAPPA, FORMA: FORMA, NO_ASTA: NO_ASTA, url: url, VER: VER,
    qui: function (p) { return !window.__figNo && !!p.closest && !!p.closest("fg-i, .g-astafanta, " + SU) && !p.closest(".emo, .g-asta"); },   // (qui le emoji diventano le nostre immagini?)
    si: function (g) { return GIOCHI.indexOf(typeof g === "string" ? g : g && g.id) >= 0 ? " fig-si" : ""; }   // (la classe per le regole e le scelte di un gioco, fuori dalle sue schermate)
  };
  cuore.figureAccendi = accendi;
  if (document.body) accendi(); else document.addEventListener("DOMContentLoaded", accendi);
})();
