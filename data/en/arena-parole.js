// 🏟️ L'Arena · i posti, gli oggetti e i numeri in inglese americano (24 dic 2026): SPENTO, nessuno carica questo file.
// In italiano stanno dentro js/games/arena-racconto.js (POSTO, COSA, NUMERO, ORDINALE, GEN_OGG, durataTesto, elenco): le frasi di
// data/en/arena-frasi.js sono scritte per questi. Cosa serve per accenderlo: docs/giochi/arena.md
window.SG_ARENA_PAROLE = {
  posto: { // il, in (stare), da
    forz: ["the Vault", "at the Vault", "from the Vault"],
    vetta: ["the Peak", "on the Peak", "from the Peak"],
    vulc: ["the Volcano", "on the Volcano", "from the Volcano"],
    bosco: ["the Forest", "in the Forest", "from the Forest"],
    lago: ["the Lake", "at the Lake", "from the Lake"],
    palude: ["the Swamp", "in the Swamp", "from the Swamp"],
    rovine: ["the Ruins", "in the Ruins", "from the Ruins"],
    grotte: ["the Caves", "in the Caves", "from the Caves"],
    relitto: ["the Shipwreck", "at the Shipwreck", "from the Shipwreck"]
  },
  cosa: { // un, il, col
    mani: ["bare hands", "bare hands", "with bare hands"],
    niente: ["nothing", "nothing", "empty-handed"],
    coltello: ["a knife", "the knife", "with the knife"],
    lancia: ["a spear", "the spear", "with the spear"],
    ascia: ["an ax", "the ax", "with the ax"],
    arco: ["a bow", "the bow", "with the bow"],
    pistola: ["a gun", "the gun", "with the gun"],
    kit: ["a med kit", "the med kit", "with the med kit"],
    cibo: ["some food", "the food", "with the food"],
    borraccia: ["a canteen", "the canteen", "with the canteen"],
    corda: ["a rope", "the rope", "with the rope"],
    tagliola: ["a bear trap", "the bear trap", "with the bear trap"]
  },
  numero: ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"],
  ordinale: ["", "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh", "twelfth"],
  genere: { coltello: "m", lancia: "m", ascia: "m", arco: "m", pistola: "m", kit: "m", cibo: "m", borraccia: "m", corda: "m", tagliola: "m", mani: "m", niente: "m" }, // (in inglese gli oggetti non si accordano)
  durata: { mezza: "half a day", uno: "a day", unoEMezzo: "a day and a half", giorni: "{n} days", giorniEMezzo: "{n} and a half days" },
  e: " and "
};
