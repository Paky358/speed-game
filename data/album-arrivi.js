// 📒 GLI ARRIVI NELL'ALBUM (29 nov 2026, il proprietario: «gli acquisti di gennaio dentro la pagina della LORO squadra»).
// L'album di ogni stagione è fisso (data/album-oggi.js, data/album-<anno>.js): 32 posti per squadra, a blocchi. Chi entra nel listone DOPO
// (un acquisto, uno promosso dalla Primavera) prende il primo posto libero della sua squadra, in quest'ordine: chi è scritto qui per primo
// prende il posto prima. Così un arrivo di febbraio non sposta mai uno di gennaio.
// REGOLA per chi aggiorna il listone (data/asta-fanta.js, data/fanta-campo.js): chi ENTRA si scrive anche qui, IN FONDO alla sua squadra
// («ruolo|nome»); chi ESCE non si cancella mai (vedi AGENTS.md). Chi entra e non è scritto qui va comunque nei posti liberi, dopo quelli
// scritti, in ordine di ruolo, numero di maglia e nome.
// Forma: { "<stagione o oggi>": { "<Squadra>": ["C|Nome", …] } }
window.SG_ALBUM_ARRIVI = {
  oggi: {
    // 1 dic 2026: i calciatori entrati col listone del 1° dicembre; 9 dic 2026: quelli del 9 dicembre, in fondo alla loro squadra
    "Bologna": ["C|Odgaard","D|Darmian"],
    "Cagliari": ["C|Fadera"],
    "Fiorentina": ["D|Joao Mario","C|Brescianini","C|Oulai"],
    "Frosinone": ["C|Zerbin"],
    "Juventus": ["D|Cabal"],
    "Lazio": ["D|Leite"],
    "Monza": ["P|Tornqvist","D|Carboni A."],
    "Parma": ["C|Almqvist","C|Sierro"],
    "Roma": ["C|De Roon","D|Koulierakis"],
    "Torino": ["C|Gineitis","D|Comert"],
    "Udinese": ["D|Palma"],
    // 9 dic 2026: squadre nuove in questa lista
    "Genoa": ["C|Traorè Hj."],
    "Inter": ["C|Luis Henrique"],
    // 21 dic 2026: entra Dominguez B. (il proprietario: «Fai entrare solo Dominguez»)
    "Sassuolo": ["C|Dominguez B."],
    // 21 dic 2026: entra Pessina (il proprietario: «Fai entrare anche Pessina»)
    "Monza": ["C|Pessina"]
  }
};
