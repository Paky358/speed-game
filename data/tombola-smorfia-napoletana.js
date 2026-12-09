// La smorfia napoletana tradizionale (folclore): per ogni numero [napoletano, italiano]. I doppi sensi della tradizione restano come nelle fonti.
// Fonti: https://www.napolike.it/il-significato-dei-numeri-della-smorfia-napoletana-dall1-al-50
//        https://www.napolike.it/il-significato-di-tutti-i-numeri-della-smorfia-napoletana-dal-51-al-90
//        https://it.wikipedia.org/wiki/Smorfia_napoletana  (voci e numeri)
//        https://en.cronachedellacampania.it/2025/12/tombola-napoletana-e-smorfia-i-numeri-piu-famosi-e-la-loro-storia/ (8, 32, 90)
// Le forme in napoletano sono quelle piu' diffuse sulle tombole tradizionali; le fonti web danno spesso solo l'italiano.
window.SG_TOMBOLA_SMORFIE = (window.SG_TOMBOLA_SMORFIE || []).concat([{
  id: "napoletana", nome: "Napoletana", icona: "🌋", vera: true,
  nota: "La smorfia della tombola napoletana, in napoletano con l'italiano sotto",
  n: [null,
    ["L'Italia", "L'Italia"],   // 1
    ["'A piccerella", "La bambina"],   // 2
    ["'A jatta", "La gatta"],   // 3
    ["'O puorco", "Il maiale"],   // 4
    ["'A mano", "La mano"],   // 5
    ["Chella che guarda 'nterra", "Quella che guarda per terra"],   // 6
    ["'O vasetto", "Il vasetto di creta"],   // 7
    ["'A Maronna", "La Madonna"],   // 8
    ["'A figliata", "La figliolanza"],   // 9
    ["'E fasule", "I fagioli"],   // 10
    ["'E suricille", "I topolini"],   // 11
    ["'O surdato", "Il soldato"],   // 12
    ["Sant'Antonio", "Sant'Antonio"],   // 13
    ["'O mbriaco", "L'ubriaco"],   // 14
    ["'O guaglione", "Il ragazzo"],   // 15
    ["'O culo", "Il sedere"],   // 16
    ["'A disgrazia", "La disgrazia"],   // 17
    ["'O sanghe", "Il sangue"],   // 18
    ["'A resata", "La risata"],   // 19
    ["'A festa", "La festa"],   // 20
    ["'A femmena annura", "La donna nuda"],   // 21
    ["'O pazzo", "Il pazzo"],   // 22
    ["'O scemo", "Lo scemo"],   // 23
    ["'E gguardie", "Le guardie"],   // 24
    ["Natale", "Il Natale"],   // 25
    ["Nanninella", "La piccola Anna"],   // 26
    ["'O cantero", "Il pitale"],   // 27
    ["'E zzizze", "Il seno"],   // 28
    ["'O pate d''e criature", "Il padre dei bambini"],   // 29
    ["'E palle d''o tenente", "Le palle del tenente"],   // 30
    ["'O padrone 'e casa", "Il padrone di casa"],   // 31
    ["'O capitone", "Il capitone"],   // 32
    ["Ll'anne 'e Cristo", "Gli anni di Cristo"],   // 33
    ["'A capa", "La testa"],   // 34
    ["L'aucelluzzo", "L'uccellino"],   // 35
    ["'E castagnelle", "Le nacchere"],   // 36
    ["'O monaco", "Il monaco"],   // 37
    ["'E mmazzate", "Le botte"],   // 38
    ["'A funa 'nganna", "La corda al collo"],   // 39
    ["'A paposcia", "L'ernia"],   // 40
    ["'O curtiello", "Il coltello"],   // 41
    ["'O ccafè", "Il caffè"],   // 42
    ["'A femmena 'ncopp''o balcone", "La donna sul balcone"],   // 43
    ["'E ccancelle", "Le cancellate (la prigione)"],   // 44
    ["'O vino buono", "Il vino buono"],   // 45
    ["'E denare", "I soldi"],   // 46
    ["'O muorto", "Il morto"],   // 47
    ["'O muorto che parla", "Il morto che parla"],   // 48
    ["'O piezzo 'e carne", "Il pezzo di carne"],   // 49
    ["'O ppane", "Il pane"],   // 50
    ["'O ciardino", "Il giardino"],   // 51
    ["'A mamma", "La mamma"],   // 52
    ["'O viecchio", "Il vecchio"],   // 53
    ["'O cappiello", "Il cappello"],   // 54
    ["'A museca", "La musica"],   // 55
    ["'A caruta", "La caduta"],   // 56
    ["'O scartellato", "Il gobbo"],   // 57
    ["'O paccotto", "Il pacco"],   // 58
    ["'E pile", "I peli"],   // 59
    ["Se lamenta", "Si lamenta"],   // 60
    ["'O cacciatore", "Il cacciatore"],   // 61
    ["'O muorto acciso", "Il morto ammazzato"],   // 62
    ["'A sposa", "La sposa"],   // 63
    ["'A sciammeria", "La marsina"],   // 64
    ["'O chianto", "Il pianto"],   // 65
    ["'E ddoje zetelle", "Le due zitelle"],   // 66
    ["'O totano int''a chitarra", "Il totano nella chitarra"],   // 67
    ["'A zuppa cotta", "La zuppa cotta"],   // 68
    ["Sott'e'ncoppa", "Sottosopra"],   // 69
    ["'O palazzo", "Il palazzo"],   // 70
    ["L'ommo 'e merda", "L'uomo di merda"],   // 71
    ["'A maraviglia", "La meraviglia"],   // 72
    ["'O spitale", "L'ospedale"],   // 73
    ["'A rotta", "La grotta"],   // 74
    ["Pullecenella", "Pulcinella"],   // 75
    ["'A funtana", "La fontana"],   // 76
    ["'E riavulille", "I diavoletti"],   // 77
    ["'A bella figliola", "La bella ragazza"],   // 78
    ["'O mariuolo", "Il ladro"],   // 79
    ["'A vocca", "La bocca"],   // 80
    ["'E sciure", "I fiori"],   // 81
    ["'A tavula 'mbandita", "La tavola imbandita"],   // 82
    ["'O maletiempo", "Il maltempo"],   // 83
    ["'A cchiesa", "La chiesa"],   // 84
    ["L'aneme 'o priatorio", "Le anime del purgatorio"],   // 85
    ["'A puteca", "La bottega"],   // 86
    ["'E perucchie", "I pidocchi"],   // 87
    ["'E casecavalle", "I caciocavalli"],   // 88
    ["'A vecchia", "La vecchia"],   // 89
    ["'A paura", "La paura"]   // 90
  ]
}]);
