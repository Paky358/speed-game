// 🏟️ L'Arena · i posti, gli oggetti e i numeri in spagnolo (24 dic 2026): SPENTO, nessuno carica questo file.
// In italiano stanno dentro js/games/arena-racconto.js (POSTO, COSA, NUMERO, ORDINALE, GEN_OGG, durataTesto, elenco): le frasi di
// data/es/arena-frasi.js sono scritte per questi. Cosa serve per accenderlo: docs/giochi/arena.md
window.SG_ARENA_PAROLE = {
  posto: { // il, in (stare), da
    forz: ["el Cofre", "en el Cofre", "del Cofre"],
    vetta: ["la Cima", "en la Cima", "de la Cima"],
    vulc: ["el Volcán", "en el Volcán", "del Volcán"],
    bosco: ["el Bosque", "en el Bosque", "del Bosque"],
    lago: ["el Lago", "en el Lago", "del Lago"],
    palude: ["el Pantano", "en el Pantano", "del Pantano"],
    rovine: ["las Ruinas", "en las Ruinas", "de las Ruinas"],
    grotte: ["las Cuevas", "en las Cuevas", "de las Cuevas"],
    relitto: ["el Barco Varado", "en el Barco Varado", "del Barco Varado"]
  },
  cosa: { // un, il, col
    mani: ["las manos", "las manos", "a mano limpia"],
    niente: ["nada", "nada", "con las manos vacías"],
    coltello: ["un cuchillo", "el cuchillo", "con el cuchillo"],
    lancia: ["una lanza", "la lanza", "con la lanza"],
    ascia: ["un hacha", "el hacha", "con el hacha"],
    arco: ["un arco", "el arco", "con el arco"],
    pistola: ["una pistola", "la pistola", "con la pistola"],
    kit: ["un botiquín", "el botiquín", "con el botiquín"],
    cibo: ["comida", "la comida", "con la comida"],
    borraccia: ["una cantimplora", "la cantimplora", "con la cantimplora"],
    corda: ["una cuerda", "la cuerda", "con la cuerda"],
    tagliola: ["un cepo", "el cepo", "con el cepo"]
  },
  numero: ["cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce"],
  ordinale: ["", "primer", "segundo", "tercer", "cuarto", "quinto", "sexto", "séptimo", "octavo", "noveno", "décimo", "undécimo", "duodécimo"],
  genere: { coltello: "m", lancia: "f", ascia: "f", arco: "m", pistola: "f", kit: "m", cibo: "f", borraccia: "f", corda: "f", tagliola: "m", mani: "f", niente: "m" }, // (cibo e tagliola cambiano genere rispetto all'italiano)
  durata: { mezza: "medio día", uno: "un día", unoEMezzo: "un día y medio", giorni: "{n} días", giorniEMezzo: "{n} días y medio" },
  e: " y " // (davanti a un nome che comincia col suono «i» diventa «e»: Luca e Iván)
};
