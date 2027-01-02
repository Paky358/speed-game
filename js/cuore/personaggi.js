/* =========================================================
   PEZZO DEL CUORE — 👥 I PERSONAGGI DELLA MINI ASTA (27 dic 2026; prima, dal 19 dic, i primi 50 stavano in js/games/asta.js)
   Chi completa i tavoli di «🔎 Trova la partita» quando mancano persone (js/games/asta.js, scegliPg) e, dal 27 dic, sta anche nella
   classifica degli allenatori e nei record (il proprietario: «100 ma anche 150 nomi finti che girano per le lobby, che appaiono in
   classifica»). Le decisioni: docs/giochi/astafanta-bot.md e docs/giochi/astafanta-classifica.md.
   - LISTA: k = la chiave (sole lettere), n = il nome, e = l'emoji, c = i due colori, s = come fa l'asta (un carattere di CAR_BOT), t = la
     squadra del cuore, d = i dispetti, a = s'innamora di uno scarso, ti = tirchio, pa = quanto parla, o = gli orari (lettere di ORE),
     gg = "fs" fine settimana / "fer" giorni di lavoro, f = la forza (da 0 a 1).
   - NIENTE FIREBASE: le partite di ognuno si ricavano dal nome e dal giorno, col seme: uguali su tutti i telefoni. I punti sono quelli delle
     persone (cuore.allenatori: puntiPer, le protezioni, a inizio mese due gradini più giù), quindi mai un salto impossibile, e il gradino
     sotto il nome al tavolo è lo stesso della classifica.
   - LA PERSONA VINCE: se un profilo vero ha lo stesso nome, quel personaggio sparisce da tavoli e classifiche (presi(): si leggono i nomi,
     non si scrive niente; la copia sul telefono vale PRESI_MS).
   - Il conto riparte sempre dal primo giorno (DAL): dopo un anno costa circa 0,2 s su un PC. Se un giorno pesa, si sposta DAL in avanti il primo del mese.
   L'INTERRUTTORE PG_CLASSIFICA: false = i personaggi spariscono da classifica e record, e al tavolo torna il gradino di prima. Nient'altro cambia.
   Pezzo del cuore (js/core.js): vedi AGENTS.md.
   ========================================================= */
(function () {
  "use strict";
  var cuore = window.SGCuore;
  var PG_CLASSIFICA = true;
  var ORE = { A: [5, 10], M: [8, 12], P: [12, 15], G: [15, 19], L: [10, 23], S: [19, 24], D: [20, 24], T: [21, 26], N: [23, 28] };   // (dopo mezzanotte: 24 + l'ora)
  var LISTA = [
    { k: "tommy", n: "Tommy_75", e: "🦊", c: ["arancio", "blu"], s: "peppe", t: "Juventus", d: 0.5, pa: 1.2, o: "ST", f: 0.6 },
    { k: "bomber", n: "ilBomber10", e: "⚽", c: ["verde", "bianco"], s: "ciro", t: "Napoli", d: 0.3, pa: 1.4, o: "GS", f: 0.5 },
    { k: "mister", n: "Ste_Mister", e: "🧠", c: ["viola", "bianco"], s: "matt", t: "Atalanta", d: 0.35, pa: 0.6, o: "S", f: 0.85 },
    { k: "lalla", n: "lalla.99", e: "🌸", c: ["rosa", "lampone"], s: "rosa", d: 0.15, a: 1, pa: 1, o: "PS", f: 0.3 },
    { k: "mirko", n: "MirkoGol", e: "🔥", c: ["rosso", "oro"], s: "ciro", t: "Roma", d: 0.3, pa: 1.3, o: "T", f: 0.55 },
    { k: "dado", n: "dado_rm", e: "🎲", c: ["bianco", "rosso"], s: "toto", t: "Roma", d: 0.25, pa: 0.5, o: "N", f: 0.65 },
    { k: "ciccio", n: "Ciccio_Pasticcio", e: "🍩", c: ["rosa", "caramello"], s: "gina", t: "Bologna", d: 0.2, pa: 1.5, o: "PG", f: 0.25 },
    { k: "giuly", n: "giuly_fanta", e: "⭐", c: ["oro", "viola"], s: "angela", t: "Inter", d: 0.15, ti: 1, pa: 0.8, o: "S", f: 0.7 },
    { k: "paolo", n: "PaoloNoCrediti", e: "💰", c: ["verde", "oro"], s: "gina", d: 0.2, pa: 1.1, o: "D", gg: "fer", f: 0.35 },
    { k: "lorenzo", n: "Lorenzo_TO", e: "🐂", c: ["caramello", "bianco"], s: "peppe", t: "Torino", d: 0.4, pa: 0.7, o: "MP", f: 0.5 },
    { k: "edo", n: "Edo_Viola", e: "💜", c: ["viola", "magenta"], s: "rosa", t: "Fiorentina", d: 0.2, pa: 1, o: "SL", gg: "fs", f: 0.4 },
    { k: "bea", n: "Bea.fc", e: "🦋", c: ["ciano", "rosa"], s: "lella", t: "Lazio", d: 0.1, pa: 0.9, o: "G", f: 0.3 },
    { k: "nico", n: "Nico_Dieci", e: "🎯", c: ["blu", "bianco"], s: "matt", t: "Milan", d: 0.3, pa: 0.5, o: "TN", f: 0.95 },
    { k: "antonio", n: "Antonio1987", e: "🍺", c: ["oro", "caramello"], s: "toto", t: "Napoli", d: 0.2, pa: 0.6, o: "S", gg: "fs", f: 0.45 },
    { k: "martina", n: "Martina_GG", e: "🎮", c: ["lime", "viola"], s: "gina", t: "Milan", d: 0.3, pa: 1.2, o: "TN", f: 0.5 },
    { k: "roccia", n: "elRoccia", e: "🪨", c: ["bianco", "blu"], s: "angela", t: "Genoa", d: 0.1, ti: 1, pa: 0.3, o: "M", f: 0.6 },
    { k: "simo", n: "Simo_InterSempre", e: "💙", c: ["blu", "ciano"], s: "matt", t: "Inter", d: 0.3, pa: 1, o: "PS", f: 0.65 },
    { k: "fede", n: "Fede_SSL", e: "🦅", c: ["ciano", "bianco"], s: "rosa", t: "Lazio", d: 0.2, pa: 1.1, o: "S", f: 0.4 },
    { k: "gabbo", n: "gabbo_04", e: "🐸", c: ["verde", "lime"], s: "toto", d: 0.2, pa: 0.4, o: "GT", f: 0.55 },
    { k: "manu", n: "ManuCapitano", e: "🦈", c: ["petrolio", "bianco"], s: "ciro", t: "Cagliari", d: 0.3, pa: 1.3, o: "L", gg: "fs", f: 0.45 },
    { k: "vale", n: "vale_rossonera", e: "🌹", c: ["rosso", "bianco"], s: "gina", t: "Milan", d: 0.3, pa: 0.9, o: "PS", f: 0.5 },
    { k: "djmatte", n: "DjMatte", e: "🎧", c: ["magenta", "ciano"], s: "rosa", d: 0.2, pa: 1.4, o: "N", f: 0.35 },
    { k: "pres", n: "Presidente_Ale", e: "👑", c: ["oro", "rosso"], s: "peppe", t: "Juventus", d: 0.55, pa: 1.3, o: "S", f: 0.7 },
    { k: "sara", n: "sara_zzz", e: "🌙", c: ["viola", "blu"], s: "lella", d: 0.1, pa: 0.5, o: "N", f: 0.25 },
    { k: "pippo", n: "PippoFanta", e: "🐶", c: ["caramello", "crema"], s: "gina", t: "Bologna", d: 0.2, pa: 1, o: "MP", gg: "fer", f: 0.4 },
    { k: "pantera", n: "Er_Pantera", e: "🐆", c: ["oro", "rosso"], s: "ciro", t: "Roma", d: 0.35, pa: 1.5, o: "T", f: 0.5 },
    { k: "luca", n: "luca_sbanca", e: "💎", c: ["ciano", "bianco"], s: "matt", t: "Atalanta", d: 0.3, pa: 0.7, o: "G", f: 0.75 },
    { k: "cri", n: "Cri_Juve", e: "🦓", c: ["bianco", "oro"], s: "peppe", t: "Juventus", d: 0.45, pa: 1, o: "S", gg: "fs", f: 0.5 },
    { k: "teo", n: "teo.dunque", e: "🦉", c: ["salvia", "crema"], s: "angela", d: 0.15, ti: 1, pa: 0.4, o: "MG", f: 0.6 },
    { k: "jacky", n: "Jacky_Ciuffo", e: "🦁", c: ["oro", "arancio"], s: "rosa", d: 0.2, a: 1, pa: 1.2, o: "GS", f: 0.3 },
    { k: "giorgia", n: "Giorgia_Bomber", e: "🍓", c: ["lampone", "verde"], s: "ciro", t: "Inter", d: 0.3, pa: 1.1, o: "P", f: 0.45 },
    { k: "ricky", n: "Ricky_NoPanic", e: "🐢", c: ["verde", "acqua"], s: "toto", d: 0.15, pa: 0.5, o: "AP", f: 0.5 },
    { k: "panda", n: "Panda Pigro", e: "🐼", c: ["bianco", "verde"], s: "gina", d: 0.1, pa: 0.7, o: "S", f: 0.2 },
    { k: "volpe", n: "Volpe Golosa", e: "🦊", c: ["arancio", "lampone"], s: "peppe", t: "Napoli", d: 0.4, pa: 0.9, o: "PS", f: 0.4 },
    { k: "koala", n: "Koala Assonnato", e: "🐨", c: ["salvia", "viola"], s: "lella", d: 0.1, pa: 0.4, o: "N", f: 0.2 },
    { k: "pinguino", n: "Pinguino Stonato", e: "🐧", c: ["blu", "crema"], s: "rosa", d: 0.2, pa: 1.3, o: "G", f: 0.3 },
    { k: "tigre", n: "Tigre Testarda", e: "🐯", c: ["arancio", "rosso"], s: "matt", d: 0.35, pa: 0.8, o: "ST", f: 0.6 },
    { k: "gufo", n: "Gufo Brontolone", e: "🦉", c: ["caramello", "blu"], s: "angela", d: 0.2, ti: 1, pa: 1, o: "TN", f: 0.45 },
    { k: "lontra", n: "Lontra Scatenata", e: "🦦", c: ["caramello", "acqua"], s: "ciro", d: 0.3, pa: 1.4, o: "GS", gg: "fs", f: 0.35 },
    { k: "riccio", n: "Riccio Arruffato", e: "🦔", c: ["pesca", "caramello"], s: "toto", d: 0.2, pa: 0.5, o: "S", f: 0.5 },
    { k: "lama", n: "Lama Permaloso", e: "🦙", c: ["crema", "magenta"], s: "peppe", d: 0.5, pa: 1.1, o: "PG", f: 0.4 },
    { k: "polpo", n: "Polpo Distratto", e: "🐙", c: ["magenta", "petrolio"], s: "lella", d: 0.1, pa: 0.8, o: "L", gg: "fs", f: 0.2 },
    { k: "ape", n: "Ape Canterina", e: "🐝", c: ["oro", "lime"], s: "gina", d: 0.2, pa: 1.2, o: "MP", f: 0.3 },
    { k: "squalo", n: "Squalo Affamato", e: "🦈", c: ["blu", "turchese"], s: "ciro", d: 0.3, pa: 1, o: "T", f: 0.55 },
    { k: "orso", n: "Orso Musone", e: "🐻", c: ["caramello", "verde"], s: "angela", d: 0.1, ti: 1, pa: 0.3, o: "S", gg: "fer", f: 0.5 },
    { k: "rana", n: "Rana Birichina", e: "🐸", c: ["lime", "rosa"], s: "rosa", d: 0.3, pa: 1.1, o: "G", f: 0.3 },
    { k: "gatto", n: "Gatto Pasciuto", e: "🐱", c: ["arancio", "crema"], s: "gina", d: 0.2, a: 1, pa: 0.9, o: "D", f: 0.35 },
    { k: "canguro", n: "Canguro Sbadato", e: "🦘", c: ["pesca", "blu"], s: "lella", d: 0.1, pa: 1, o: "P", f: 0.25 },
    { k: "aquila", n: "Aquila Curiosona", e: "🦅", c: ["bianco", "oro"], s: "matt", d: 0.3, pa: 0.6, o: "MG", f: 0.7 },
    { k: "bradipo", n: "Bradipo Lento", e: "🦥", c: ["salvia", "pesca"], s: "toto", d: 0.15, pa: 0.4, o: "TN", f: 0.4 },
    { k: "tizzo", n: "tizzo_94", e: "🔥", c: ["salvia", "lampone"], s: "angela", d: 0.3, pa: 1, o: "PD", gg: "fs", f: 0.4 },
    { k: "zionando", n: "zio_Nando61", e: "🍷", c: ["crema", "acqua"], s: "ciro", d: 0.2, pa: 0.9, o: "L", f: 0.3 },
    { k: "pallonetto", n: "pallonetto_23", e: "⚽", c: ["salvia", "verde"], s: "ciro", t: "Roma", d: 0.2, pa: 1.2, o: "S", f: 0.9 },
    { k: "sgrizzo", n: "sgrizzo91", e: "🐿️", c: ["crema", "ciano"], s: "rosa", t: "Torino", d: 0.25, pa: 0.6, o: "S", gg: "fer", f: 0.55 },
    { k: "ernebbia", n: "er_nebbia07", e: "👻", c: ["magenta", "turchese"], s: "lella", d: 0.25, pa: 1.3, o: "AP", f: 0.25 },
    { k: "ilgeometra", n: "ilGeometra_82", e: "📐", c: ["lime", "oro"], s: "matt", d: 0.3, pa: 0.9, o: "G", f: 0.8 },
    { k: "nonnainporta", n: "nonna_in_porta", e: "🧤", c: ["viola", "petrolio"], s: "gina", t: "Udinese", d: 0.15, pa: 0.6, o: "PS", gg: "fer", f: 0.55 },
    { k: "checcotm", n: "Checco_tm9", e: "🛹", c: ["caramello", "pesca"], s: "matt", t: "Inter", d: 0.25, pa: 1.3, o: "T", f: 0.35 },
    { k: "mezzala", n: "mezzala_21", e: "👟", c: ["magenta", "oro"], s: "peppe", d: 0.5, pa: 0.6, o: "S", f: 0.5 },
    { k: "panchinalung", n: "panchina_lunga", e: "🪑", c: ["caramello", "magenta"], s: "ciro", t: "Juventus", d: 0.25, pa: 0.9, o: "AP", gg: "fer", f: 0.45 },
    { k: "dottorgol", n: "dottorGol_13", e: "🩺", c: ["bianco", "ciano"], s: "lella", t: "Inter", d: 0.3, a: 1, pa: 0.6, o: "G", gg: "fs", f: 0.5 },
    { k: "latitti", n: "la_Titti.93", e: "🐥", c: ["lampone", "rosa"], s: "matt", t: "Milan", d: 0.3, pa: 1.5, o: "N", f: 0.65 },
    { k: "cicala", n: "cicala_30", e: "🦗", c: ["crema", "salvia"], s: "peppe", t: "Lazio", d: 0.55, pa: 1.3, o: "M", gg: "fs", f: 0.7 },
    { k: "marluk", n: "Marluk_16", e: "🐺", c: ["salvia", "acqua"], s: "ciro", t: "Milan", d: 0.25, pa: 1.4, o: "N", f: 0.9 },
    { k: "zufolo", n: "Zufolo_1992", e: "🎸", c: ["salvia", "caramello"], s: "peppe", d: 0.6, pa: 1.2, o: "S", f: 0.55 },
    { k: "fantagiga", n: "fantagiga_5", e: "🤖", c: ["lime", "salvia"], s: "peppe", t: "Cagliari", d: 0.5, pa: 1.1, o: "D", f: 0.35 },
    { k: "nerone", n: "Nerone__62", e: "🐈", c: ["arancio", "turchese"], s: "matt", d: 0.25, pa: 0.8, o: "G", f: 0.6 },
    { k: "fusillo", n: "Fusillo.87", e: "🍝", c: ["verde", "arancio"], s: "gina", d: 0.2, pa: 1.1, o: "GS", f: 0.3 },
    { k: "trottola", n: "Trottola_09", e: "🌀", c: ["acqua", "pesca"], s: "gina", t: "Juventus", d: 0.3, pa: 0.7, o: "T", f: 0.6 },
    { k: "gegemb", n: "Gege_mb", e: "🏍️", c: ["rosso", "bianco"], s: "ciro", d: 0.2, pa: 0.4, o: "GT", f: 0.3 },
    { k: "ursulax", n: "Ursula_x3", e: "🐬", c: ["viola", "rosso"], s: "toto", d: 0.3, pa: 0.7, o: "PG", f: 0.45 },
    { k: "tacchetto", n: "tacchetto13", e: "👞", c: ["lime", "arancio"], s: "rosa", d: 0.25, pa: 0.6, o: "PS", gg: "fer", f: 0.45 },
    { k: "zanzi", n: "Zanzi_85", e: "🦟", c: ["turchese", "pesca"], s: "angela", t: "Inter", d: 0.15, ti: 1, pa: 0.9, o: "ST", gg: "fer", f: 0.9 },
    { k: "rigoristamai", n: "rigorista_mai", e: "🙈", c: ["rosa", "turchese"], s: "ciro", t: "Genoa", d: 0.2, pa: 0.5, o: "G", gg: "fer", f: 0.4 },
    { k: "pupetta", n: "Pupetta_79", e: "💄", c: ["acqua", "salvia"], s: "rosa", t: "Lazio", d: 0.15, pa: 1.5, o: "MS", gg: "fs", f: 0.5 },
    { k: "losceriffo", n: "lo_Sceriffo_3", e: "🐴", c: ["blu", "pesca"], s: "gina", t: "Roma", d: 0.25, pa: 1.4, o: "DT", gg: "fs", f: 0.5 },
    { k: "gazzosa", n: "Gazzosa_2003", e: "🥤", c: ["lampone", "turchese"], s: "gina", t: "Udinese", d: 0.3, pa: 1.5, o: "MG", f: 0.5 },
    { k: "birillo", n: "Birillo.66", e: "🎳", c: ["rosa", "magenta"], s: "matt", t: "Genoa", d: 0.25, pa: 0.4, o: "PS", f: 0.55 },
    { k: "minuto", n: "minuto94", e: "⏰", c: ["caramello", "crema"], s: "ciro", t: "Lecce", d: 0.25, pa: 0.3, o: "GT", f: 0.4 },
    { k: "ombretta", n: "Ombretta_74", e: "☂️", c: ["magenta", "viola"], s: "ciro", t: "Como", d: 0.2, pa: 0.9, o: "PD", f: 0.4 },
    { k: "stopper", n: "Stopper_5", e: "🧱", c: ["caramello", "arancio"], s: "rosa", d: 0.1, a: 1, pa: 1.4, o: "MG", f: 0.25 },
    { k: "coccobello", n: "coccobello_12", e: "🥥", c: ["crema", "acqua"], s: "gina", t: "Udinese", d: 0.15, pa: 0.6, o: "DT", f: 0.6 },
    { k: "gnocchetto", n: "gnocchetto_29", e: "🥟", c: ["magenta", "arancio"], s: "matt", d: 0.3, pa: 1, o: "GS", f: 0.55 },
    { k: "ramona", n: "Ramona_96", e: "👢", c: ["bianco", "viola"], s: "rosa", t: "Inter", d: 0.15, pa: 0.9, o: "M", f: 0.5 },
    { k: "biscotto", n: "Biscotto_81", e: "🍪", c: ["magenta", "caramello"], s: "gina", d: 0.25, pa: 0.9, o: "MS", f: 0.3 },
    { k: "loris", n: "Loris__77", e: "🏎️", c: ["arancio", "petrolio"], s: "rosa", d: 0.3, a: 1, pa: 0.9, o: "L", gg: "fs", f: 0.6 },
    { k: "mokadelle", n: "Moka_delle_8", e: "☕", c: ["bianco", "arancio"], s: "gina", t: "Napoli", d: 0.25, pa: 1.1, o: "S", gg: "fer", f: 0.65 },
    { k: "tramezzino", n: "tramezzino_6", e: "🥪", c: ["lampone", "verde"], s: "lella", t: "Cagliari", d: 0.2, a: 1, pa: 1, o: "P", f: 0.65 },
    { k: "zefiro", n: "Zefiro_71", e: "🍃", c: ["petrolio", "turchese"], s: "angela", t: "Lazio", d: 0.3, ti: 1, pa: 1, o: "M", f: 0.35 },
    { k: "dalilax", n: "Dalila.x2", e: "🌺", c: ["rosa", "verde"], s: "peppe", t: "Inter", d: 0.55, pa: 1.1, o: "TN", gg: "fer", f: 0.4 },
    { k: "ilragioniere", n: "ilRagioniere58", e: "🧮", c: ["magenta", "lime"], s: "rosa", t: "Torino", d: 0.15, pa: 0.5, o: "SN", f: 0.65 },
    { k: "turbononno", n: "Turbo_Nonno", e: "🛵", c: ["lampone", "viola"], s: "peppe", t: "Juventus", d: 0.5, pa: 0.4, o: "P", gg: "fs", f: 0.45 },
    { k: "lupoalle", n: "lupo_alle_3", e: "🐺", c: ["blu", "caramello"], s: "rosa", t: "Milan", d: 0.2, pa: 1.1, o: "ST", f: 0.45 },
    { k: "samba", n: "Samba_78", e: "🥁", c: ["crema", "rosso"], s: "peppe", t: "Juventus", d: 0.4, pa: 1.4, o: "N", f: 0.8 },
    { k: "fulvio", n: "Fulvio__33", e: "🎣", c: ["verde", "arancio"], s: "ciro", t: "Parma", d: 0.25, pa: 0.9, o: "M", f: 0.45 },
    { k: "patty", n: "Patty_1990", e: "🎀", c: ["pesca", "rosa"], s: "angela", t: "Bologna", d: 0.25, pa: 0.5, o: "ST", gg: "fer", f: 0.35 },
    { k: "traversapien", n: "traversa_piena", e: "🥅", c: ["petrolio", "pesca"], s: "lella", t: "Milan", d: 0.2, a: 1, pa: 1.1, o: "T", f: 0.4 },
    { k: "calzinobucat", n: "calzino_bucato", e: "🧦", c: ["arancio", "acqua"], s: "peppe", d: 0.5, pa: 0.6, o: "DT", gg: "fs", f: 0.2 },
    { k: "sveva", n: "Sveva_06", e: "🛼", c: ["rosa", "acqua"], s: "toto", d: 0.1, pa: 0.8, o: "S", gg: "fer", f: 0.7 },
    { k: "ciambella", n: "Ciambella_44", e: "🍩", c: ["salvia", "turchese"], s: "ciro", t: "Napoli", d: 0.25, pa: 0.8, o: "GT", f: 0.8 },
    { k: "geko", n: "Geko_97", e: "🦎", c: ["crema", "ciano"], s: "angela", d: 0.25, ti: 1, pa: 1.1, o: "T", f: 0.2 },
    { k: "mirtilla", n: "Mirtilla_15", e: "🫐", c: ["arancio", "caramello"], s: "angela", t: "Parma", d: 0.15, pa: 0.6, o: "MG", gg: "fer", f: 0.25 },
    { k: "attilio", n: "Attilio_59", e: "🎩", c: ["rosa", "bianco"], s: "lella", t: "Juventus", d: 0.15, a: 1, pa: 1.1, o: "GS", gg: "fer", f: 0.55 },
    { k: "pausapranzo", n: "pausa_pranzo_2", e: "🥗", c: ["verde", "pesca"], s: "angela", t: "Bologna", d: 0.25, pa: 1.3, o: "TN", f: 0.55 },
    { k: "ninuzzo", n: "Ninuzzo_83", e: "🍋", c: ["turchese", "magenta"], s: "toto", t: "Roma", d: 0.2, pa: 0.4, o: "S", f: 0.4 },
    { k: "tonnosubito", n: "tonno_subito", e: "🐟", c: ["pesca", "oro"], s: "gina", t: "Inter", d: 0.15, pa: 1.2, o: "MP", f: 0.55 },
    { k: "ziggy", n: "Ziggy_27", e: "⚡", c: ["acqua", "salvia"], s: "toto", d: 0.15, pa: 0.4, o: "S", f: 0.8 },
    { k: "quercia", n: "Quercia_73", e: "🌳", c: ["oro", "caramello"], s: "gina", d: 0.2, pa: 1.4, o: "TN", f: 0.65 },
    { k: "pallina", n: "Pallina_95", e: "🎾", c: ["verde", "viola"], s: "toto", t: "Lazio", d: 0.3, pa: 0.8, o: "SN", f: 0.35 },
    { k: "cornercorto", n: "corner_corto", e: "🎏", c: ["salvia", "viola"], s: "matt", t: "Atalanta", d: 0.25, pa: 0.6, o: "S", f: 0.6 },
    { k: "sestino", n: "Sestino_86", e: "🎺", c: ["rosa", "crema"], s: "toto", d: 0.15, pa: 1, o: "GT", gg: "fer", f: 0.7 },
    { k: "radicchio", n: "Radicchio_36", e: "🥬", c: ["oro", "verde"], s: "angela", t: "Juventus", d: 0.25, ti: 1, pa: 1.1, o: "PG", gg: "fs", f: 0.4 },
    { k: "gaspa", n: "Gaspa_2005", e: "🎧", c: ["magenta", "petrolio"], s: "angela", t: "Bologna", d: 0.2, ti: 1, pa: 1.1, o: "MP", f: 0.45 },
    { k: "beppavstutti", n: "Beppa_vs_tutti", e: "🥊", c: ["arancio", "lime"], s: "angela", t: "Napoli", d: 0.2, pa: 1.2, o: "PG", f: 0.5 },
    { k: "rughetta", n: "Rughetta_52", e: "🌿", c: ["lime", "oro"], s: "ciro", t: "Roma", d: 0.2, pa: 1.5, o: "PS", gg: "fs", f: 0.9 },
    { k: "pantofola", n: "Pantofola_08", e: "🐕", c: ["petrolio", "rosso"], s: "matt", t: "Como", d: 0.25, pa: 0.5, o: "P", f: 0.55 },
    { k: "tiziocaio", n: "Tizio__Caio", e: "🎭", c: ["ciano", "lampone"], s: "peppe", t: "Cagliari", d: 0.45, pa: 1.1, o: "D", f: 0.35 },
    { k: "duchessa", n: "Duchessa_67", e: "💍", c: ["bianco", "lampone"], s: "toto", t: "Atalanta", d: 0.25, pa: 1.3, o: "GS", gg: "fer", f: 0.2 },
    { k: "semolino", n: "Semolino_34", e: "🍚", c: ["rosso", "bianco"], s: "gina", t: "Milan", d: 0.15, pa: 1, o: "P", f: 0.45 },
    { k: "fuorigiocodi", n: "fuorigioco_di_1", e: "📏", c: ["acqua", "oro"], s: "rosa", t: "Fiorentina", d: 0.15, pa: 1, o: "AP", f: 0.4 },
    { k: "bartolo", n: "Bartolo_99", e: "🚜", c: ["caramello", "bianco"], s: "lella", t: "Roma", d: 0.2, pa: 0.9, o: "SN", f: 0.5 },
    { k: "tarallo", n: "Tarallo_80", e: "🥨", c: ["lime", "salvia"], s: "ciro", t: "Napoli", d: 0.15, pa: 0.9, o: "L", f: 0.7 },
    { k: "vongola", n: "Vongola_31", e: "🐚", c: ["salvia", "arancio"], s: "lella", t: "Genoa", d: 0.1, a: 1, pa: 1.2, o: "L", f: 0.25 },
    { k: "ziacarmela", n: "ZiaCarmela_2", e: "🥘", c: ["crema", "pesca"], s: "lella", t: "Roma", d: 0.25, a: 1, pa: 0.6, o: "PD", f: 0.7 },
    { k: "briscola", n: "Briscola_24", e: "🃏", c: ["lampone", "blu"], s: "toto", t: "Milan", d: 0.25, pa: 0.6, o: "P", f: 0.9 },
    { k: "zebragolosa", n: "Zebra Golosa", e: "🦓", c: ["viola", "oro"], s: "peppe", d: 0.55, pa: 1.4, o: "DT", gg: "fs", f: 0.6 },
    { k: "castoropigro", n: "Castoro Pigro", e: "🦫", c: ["magenta", "arancio"], s: "peppe", t: "Fiorentina", d: 0.55, pa: 0.6, o: "ST", f: 0.55 },
    { k: "tortabuffa", n: "Torta Buffa", e: "🎂", c: ["lime", "arancio"], s: "matt", t: "Lecce", d: 0.25, pa: 1.5, o: "G", f: 0.3 },
    { k: "unicornoston", n: "Unicorno Stonato", e: "🦄", c: ["salvia", "bianco"], s: "matt", d: 0.25, pa: 1.2, o: "MP", f: 0.5 },
    { k: "teieraspazia", n: "Teiera Spaziale", e: "🫖", c: ["acqua", "verde"], s: "gina", t: "Atalanta", d: 0.25, pa: 1.1, o: "PG", f: 0.55 },
    { k: "cactuscoccol", n: "Cactus Coccolone", e: "🌵", c: ["caramello", "rosso"], s: "peppe", t: "Napoli", d: 0.45, pa: 1.5, o: "TN", f: 0.25 },
    { k: "cricetomangi", n: "Criceto Mangione", e: "🐹", c: ["turchese", "arancio"], s: "toto", t: "Napoli", d: 0.2, pa: 0.9, o: "TN", gg: "fs", f: 0.7 },
    { k: "ombrelloalle", n: "Ombrello Allegro", e: "☂️", c: ["rosso", "magenta"], s: "toto", t: "Lecce", d: 0.15, pa: 0.8, o: "PG", f: 0.5 },
    { k: "lumacatestar", n: "Lumaca Testarda", e: "🐌", c: ["acqua", "lime"], s: "rosa", d: 0.15, pa: 0.7, o: "ST", f: 0.2 },
    { k: "padellavolan", n: "Padella Volante", e: "🍳", c: ["ciano", "blu"], s: "lella", t: "Napoli", d: 0.15, pa: 1.1, o: "SN", f: 0.5 },
    { k: "trattorelent", n: "Trattore Lento", e: "🚜", c: ["rosso", "lime"], s: "ciro", d: 0.15, pa: 0.5, o: "MS", f: 0.3 },
    { k: "zainomatto", n: "Zaino Matto", e: "🎒", c: ["pesca", "crema"], s: "peppe", t: "Parma", d: 0.45, pa: 1.4, o: "D", f: 0.45 },
    { k: "bisontegoffo", n: "Bisonte Goffo", e: "🦬", c: ["lime", "arancio"], s: "matt", t: "Inter", d: 0.25, pa: 0.3, o: "MG", f: 0.4 },
    { k: "anatrastonat", n: "Anatra Stonata", e: "🦆", c: ["arancio", "pesca"], s: "toto", t: "Roma", d: 0.2, pa: 1.4, o: "N", gg: "fs", f: 0.55 },
    { k: "gelatotimido", n: "Gelato Timido", e: "🍦", c: ["pesca", "viola"], s: "angela", d: 0.25, pa: 0.6, o: "T", f: 0.45 },
    { k: "limonemusone", n: "Limone Musone", e: "🍋", c: ["arancio", "magenta"], s: "lella", t: "Como", d: 0.3, a: 1, pa: 0.6, o: "S", f: 0.4 },
    { k: "radionotturn", n: "Radio Notturna", e: "📻", c: ["bianco", "salvia"], s: "rosa", d: 0.25, a: 1, pa: 1.3, o: "D", f: 0.45 },
    { k: "fungoribelle", n: "Fungo Ribelle", e: "🍄", c: ["pesca", "oro"], s: "matt", t: "Atalanta", d: 0.3, pa: 0.7, o: "PD", f: 0.65 },
    { k: "giraffagoffa", n: "Giraffa Goffa", e: "🦒", c: ["rosso", "blu"], s: "toto", d: 0.25, pa: 0.6, o: "D", f: 0.5 },
    { k: "pentolarumor", n: "Pentola Rumorosa", e: "🍲", c: ["acqua", "petrolio"], s: "matt", t: "Fiorentina", d: 0.3, pa: 1.5, o: "PS", f: 0.2 },
    { k: "dadofortunat", n: "Dado Fortunato", e: "🎲", c: ["blu", "oro"], s: "rosa", t: "Juventus", d: 0.1, a: 1, pa: 1.1, o: "N", f: 0.45 },
    { k: "nuvolastanca", n: "Nuvola Stanca", e: "☁️", c: ["lime", "verde"], s: "angela", d: 0.2, ti: 1, pa: 0.6, o: "GS", f: 0.25 },
    { k: "topoballerin", n: "Topo Ballerino", e: "🐁", c: ["bianco", "caramello"], s: "lella", t: "Milan", d: 0.2, pa: 1, o: "AP", f: 0.2 },
    { k: "ciabattavelo", n: "Ciabatta Veloce", e: "🩴", c: ["caramello", "turchese"], s: "lella", d: 0.2, a: 1, pa: 1.4, o: "MS", gg: "fs", f: 0.8 },
    { k: "fantasmafifo", n: "Fantasma Fifone", e: "👻", c: ["ciano", "oro"], s: "rosa", t: "Torino", d: 0.25, a: 1, pa: 0.6, o: "MP", f: 0.4 }
  ];
  var PER = {}; LISTA.forEach(function (p) { PER[p.k] = p; });

  // ---- quanto giocano e come vanno (tarato con D:/SG-pg/tara.js: i numeri in docs/giochi/astafanta-classifica.md) ----
  var DAL = Date.UTC(2026, 11, 20) / 864e5;      // il primo giorno (l'apertura della classifica)
  var GIOCA = [0.35, 1.25], VINCE = [0.18, 0.31];   // partite al giorno (da, in più) e quante volte arriva primo (secondo la forza)
  var ARRIVA = [380, 400];                       // i punti a cui uno si calma e gioca meno (da, in più con la forza)
  var MAX_GIORNO = 4, REC_MEDIA = 30.5, REC_LARGA = 3.9, REC_TETTO = [31, 8];
  function caso(s) {   // un numero a caso col seme (sempre lo stesso per lo stesso testo)
    var h = 2166136261 >>> 0; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return function () { h = (h + 0x6D2B79F5) >>> 0; var x = h; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
  }
  // l'ora italiana senza chiedere al telefono: estate = dall'ultima domenica di marzo all'ultima di ottobre, alle 1 di Greenwich
  function ultimaDomenica(a, m) { var d = new Date(Date.UTC(a, m + 1, 0)); return Date.UTC(a, m, d.getUTCDate() - d.getUTCDay(), 1); }
  function scarto(ms) { var a = new Date(ms).getUTCFullYear(); return ms >= ultimaDomenica(a, 2) && ms < ultimaDomenica(a, 9) ? 72e5 : 36e5; }
  function giornoDi(ms) { return Math.floor((ms + scarto(ms)) / 864e5); }                       // (giorni dal 1970, ora italiana)
  function meseDi(ms) { var d = new Date(ms + scarto(ms)); return d.getUTCFullYear() * 12 + d.getUTCMonth(); }
  function settimanaDi(ms) { return Math.floor((giornoDi(ms) - 4) / 7); }                       // (come nei record della Mini Asta)
  function ora() { var t = window.__pgOra; if (t) return +t; try { var o = window.SGNube && SGNube.oraNota ? SGNube.oraNota() : null; return o != null ? o : Date.now(); } catch (e) { return Date.now(); } }   // (__pgOra: solo le prove)

  // le partite di un personaggio in un giorno: [{ t quando finisce, r il caso del posto, q il caso dei punti di giornata }]
  function giornata(p, g, punti) {
    var R = caso("pg|" + p.k + "|" + g), sem = caso("pgs|" + p.k + "|" + Math.floor((g - 4) / 7)), io = caso("pgi|" + p.k), wd = (g + 4) % 7;   // (wd: 0 = domenica)
    var voglia = GIOCA[0] + GIOCA[1] * Math.pow(io(), 1.7), cima = ARRIVA[0] + ARRIVA[1] * p.f, out = [], ven = wd === 5;
    if (p.gg === "fs") voglia *= wd === 0 || wd === 6 || ven ? 1.7 : 0; else if (p.gg === "fer") voglia *= wd === 0 || wd === 6 ? 0 : 1.3;
    voglia *= 0.55 + sem() * 0.9;                                                                 // (la settimana piena e quella vuota)
    if (punti > cima) voglia *= Math.max(0.12, 1 - (punti - cima) / 160);
    var mossa = (sem() - 0.5) * 0.14;                                                             // (la settimana storta e quella buona)
    for (var j = 0; j < MAX_GIORNO; j++) {
      var si = R() < voglia / MAX_GIORNO, w = ORE[p.o.charAt(Math.floor(R() * p.o.length))], h = w[0] + 0.15 + R() * (w[1] - w[0] - 0.2), r = R(), q = R(), q2 = R();
      if (ven && p.gg === "fs") h = 19.2 + R() * 4.6;
      if (si) out.push({ h: h, r: r, q: q, q2: q2 });
    }
    out.sort(function (a, b) { return a.h - b.h; });
    var v = VINCE[0] + (VINCE[1] - VINCE[0]) * p.f + mossa, mezz = g * 864e5, sc = scarto(mezz + 432e5);
    return out.map(function (x, i) { if (i && x.h < out[i - 1].h + 0.55) x.h = out[i - 1].h + 0.55; return { t: mezz + x.h * 36e5 - sc, v: v, r: x.r, q: x.q, q2: x.q2 }; });
  }
  function postoDi(v, r) { return r < v ? 1 : r < v + (1 - v) * 0.36 ? 2 : r < v + (1 - v) * 0.69 ? 3 : 4; }
  function mese(st, m) {   // il mese nuovo: due gradini più giù per ogni mese passato (come le persone)
    if (st.m >= m) return; var A = cuore.allenatori._;
    if (st.m && st.n) st.t = (st.t || []).concat({ mm: Math.floor(st.m / 12) * 100 + st.m % 12 + 1, g: st.x, p: st.p, n: st.n, pos: 0 });   // 🏛️ la targa del mese chiuso (js/cuore/bacheca.js)
    if (st.m) st.p = A.GRADI[Math.max(0, A.gradoDi(st.p) - 2 * (m - st.m))].soglia;
    st.m = m; st.n = 0; st.s = 0; st.x = A.gradoDi(st.p);
  }
  function gioca(p, st, x) {   // una partita: gli stessi conti di cuore.allenatori.partita
    var A = cuore.allenatori._; mese(st, meseDi(x.t));
    var g0 = A.gradoDi(st.p), np = Math.max(0, st.p + A.puntiPer(g0, postoDi(x.v, x.r), 4)), g1 = A.gradoDi(np);
    if (g1 < g0 && (g0 <= 2 || st.s > 0)) { np = A.GRADI[g0].soglia; g1 = g0; }
    st.s = g1 > g0 ? 3 : Math.max(0, st.s - 1); st.p = np; st.n++; st.u = x.t; st.x = Math.max(st.x || 0, g1);
    // i punti di giornata di quella partita (come i veri: media 31, uno su cento sopra 41), mai oltre il tetto suo
    var tetto = REC_TETTO[0] + REC_TETTO[1] * Math.pow(caso("pgr|" + p.k)(), 1.6), z = Math.sqrt(-2 * Math.log(Math.max(1e-6, x.q))) * Math.cos(6.2832 * x.q2);
    var f = Math.round(Math.min(tetto, REC_MEDIA + REC_LARGA * z) * 2) / 2, w = settimanaDi(x.t);
    if (!st.rw || st.rw.w !== w) { st.rp = st.rw; st.rw = null; }   // (rw = la settimana dell'ultima partita, rp = quella giocata prima)
    if (!st.rw || f > st.rw.p) st.rw = { p: f, t: x.t, w: w };
  }
  function copia(st) { return { p: st.p, n: st.n, s: st.s, m: st.m, u: st.u, rw: st.rw, rp: st.rp, x: st.x, t: st.t }; }
  var FERMI = null;   // gli stati fino a due giorni fa (non cambiano più): si va avanti da lì
  var ULTIMI = null;
  function stati(ms) {   // → { k: stato } a quell'ora
    ms = ms || ora(); if (ULTIMI && Math.abs(ms - ULTIMI.t) < 20000 && ms >= ULTIMI.t) return ULTIMI.s;
    var oggi = giornoDi(ms), fino = oggi - 2, out = {};
    if (!FERMI || FERMI.g > fino) { FERMI = { g: DAL - 1, s: {} }; LISTA.forEach(function (p) { FERMI.s[p.k] = { p: 0, n: 0, s: 0, m: 0, u: 0, rw: null, rp: null }; }); }
    LISTA.forEach(function (p) {
      var st = FERMI.s[p.k], g;
      for (g = FERMI.g + 1; g <= fino; g++) giornata(p, g, st.p).forEach(function (x) { gioca(p, st, x); });
      st = copia(st);
      for (g = Math.max(DAL, fino + 1); g <= oggi; g++) giornata(p, g, st.p).forEach(function (x) { if (x.t <= ms) gioca(p, st, x); });
      mese(st, meseDi(ms)); out[p.k] = st;
    });
    FERMI.g = Math.max(FERMI.g, fino); ULTIMI = { t: ms, s: out }; return out;
  }

  // ---- la persona vince: i nomi che sono già di un profilo vero ----
  var K_PRESI = "sg-pg-presi", PRESI_MS = 6 * 3600000, presiP = null;
  function chiave(n) { return String(n || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""); }   // (la stessa di SGNube.chiaveNome)
  function memPresi() { var x = cuore.leggiL(K_PRESI, null); return x && Array.isArray(x.v) ? x : null; }
  function aggiornaPresi() {   // Promise, non sbaglia mai: rilegge i nomi se la copia è vecchia (cinque ricerche ogni 6 ore, solo chi ha il profilo)
    var N = window.SGNube, x = memPresi();
    if (x && x.q === LISTA.length && Date.now() - x.t < PRESI_MS && Date.now() >= x.t) return Promise.resolve();
    if (!N || !N.schedePerNomi || !N.profilo || !N.profilo()) return Promise.resolve();
    if (!presiP) presiP = N.schedePerNomi(LISTA.map(function (p) { return chiave(p.n); })).then(function (l) {
      cuore.scriviL(K_PRESI, { t: Date.now(), q: LISTA.length, v: l.map(function (s) { return s.chiave || chiave(s.nome); }) }); presiP = null;
    }, function () { setTimeout(function () { presiP = null; }, 60000); });
    return presiP;
  }
  function liberi() { var x = memPresi(), v = x ? x.v : []; return LISTA.filter(function (p) { return v.indexOf(chiave(p.n)) < 0; }); }

  // ---- in classifica ----
  function acceso() { return window.__pgClassifica !== undefined ? !!window.__pgClassifica : PG_CLASSIFICA; }   // (__pgClassifica: solo le prove)
  function gettone(p) { var G = window.SGGettone; try { return G && cuore.GETTONI && G.norm ? G.norm({ g: 1, e: p.e, c: p.c.slice(0, 2) }) : null; } catch (e) { return null; } }
  function riga(p, st) { var t = gettone(p); return { uid: "", nome: p.n, gettone: t, omino: t, emoji: p.e, p: st.p, g: cuore.allenatori._.gradoDi(st.p), n: st.n, io: false, pg: true, k: p.k }; }
  // quelli che questo mese hanno già giocato, senza i nomi (veri) che si vedono in quella lista
  function inClassifica(veri) {
    if (!acceso() || (!P.conPg && padrone())) return [];
    var S = stati(), v = {}; (veri || []).forEach(function (r) { v[chiave(r.nome)] = 1; });
    return liberi().filter(function (p) { return S[p.k].n > 0 && !v[chiave(p.n)]; }).map(function (p) { return riga(p, S[p.k]); }).sort(function (a, b) { return b.p - a.p || (a.nome < b.nome ? -1 : 1); });
  }
  function targhe(k) { var st = stati()[k]; return st && st.t ? st.t.slice().reverse() : []; }   // 🏛️ le targhe dei mesi chiusi, dalla più nuova
  function grado(k) { var st = stati()[k]; return st ? cuore.allenatori._.gradoDi(st.p) : 0; }
  // i record: la partita migliore tra la settimana scorsa e questa (scorre da sola), o solo quella della settimana w (sett = true)
  // → [{ p: personaggio, r: { p punti, t quando, w settimana } }]; la formazione la fa la Mini Asta
  function record(w, sett) {
    if (!acceso()) return [];
    if (!P.conPg && padrone()) return [];
    var S = stati();
    return liberi().map(function (p) {
      var st = S[p.k], r = [st.rw, st.rp].filter(function (x) { return x && (x.w === w || (!sett && x.w === w - 1)); }).sort(function (a, b) { return b.p - a.p || a.t - b.t; })[0];
      return r ? { p: p, r: r, omino: gettone(p) } : null;
    }).filter(Boolean);
  }
  // 👁️ solo IL PAPPONE: il comando piccolo «con i personaggi / solo persone» (null per tutti gli altri) e il segno accanto ai personaggi
  function padrone() { try { return !!(cuore.eProprietario && cuore.eProprietario()); } catch (e) { return false; } }
  var LINEA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 8V4M9.5 13h.01M14.5 13h.01M10 16h4"/></svg>';
  function comando(cambia) {
    if (!padrone() || !acceso()) return null;
    var t = cuore.el("span"), b = cuore.el("button", { class: "al-pg-sw", type: "button", onclick: function () { P.conPg = !P.conPg; scrivi(); cambia(); } }, [ cuore.el("i", { html: LINEA }), t ]);
    function scrivi() { t.textContent = P.conPg ? "con i personaggi" : "solo persone"; b.setAttribute("aria-pressed", P.conPg ? "true" : "false"); }
    scrivi(); return b;
  }
  function segno() { return padrone() ? cuore.el("i", { class: "al-pg", "aria-label": "personaggio", html: LINEA }) : null; }

  // =========================================================
  //  AL CUORE
  // =========================================================
  var P = cuore.personaggi = { LISTA: LISTA, PER: PER, ORE: ORE, acceso: acceso, stati: stati, grado: grado, targhe: targhe, liberi: liberi, aggiornaPresi: aggiornaPresi, inClassifica: inClassifica, record: record, comando: comando, segno: segno,
    chiave: chiave, conPg: true,   // (conPg: la vista di IL PAPPONE, «con i personaggi» o «solo persone»)
    eNome: function (n) { var k = chiave(n); return LISTA.some(function (p) { return chiave(p.n) === k; }); },
    _: { giornata: giornata, postoDi: postoDi, meseDi: meseDi, settimanaDi: settimanaDi, giornoDi: giornoDi, DAL: DAL } };
})();
