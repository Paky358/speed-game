/* «Nomi, Cose e Città» IN SPAGNOLO — le categorie. SPENTO: nessuno lo carica (24 dic 2026).
   Stessa forma di data/ncc-categorie.js. In più SG_NCC_LETTERE: le lettere di questa lingua
   (oggi il gioco ha scritte dentro quelle italiane: vedi docs/spagnolo/nomi-cose-citta-cosa-serve.md). */
window.SG_NCC_LETTERE = { normali: "ABCDEFGHIJLMNOPRSTV", difficili: "KQUZ" };
window.SG_NCC_CATEGORIE = {
  normali: [
    { emoji: "🧑", testo: "Nombre de persona" },
    { emoji: "🏙️", testo: "Ciudad" },
    { emoji: "🌍", testo: "País" },
    { emoji: "🐘", testo: "Animal" },
    { emoji: "🎨", testo: "Color" },
    { emoji: "🔧", testo: "Oficio" },
    { emoji: "🍕", testo: "Comida o bebida" },
    { emoji: "📦", testo: "Objeto (cosa)" },
    { emoji: "🌱", testo: "Planta o flor" },
    { emoji: "🎬", testo: "Película o serie" },
    { emoji: "🎵", testo: "Cantante o grupo" },
    { emoji: "⚽", testo: "Equipo o deporte" },
    { emoji: "🏷️", testo: "Marca" },
    { emoji: "🦸", testo: "Personaje famoso" },
    { emoji: "🧠", testo: "Palabra difícil" },
    { emoji: "👕", testo: "Prenda de vestir" }
  ],
  serata: [
    { emoji: "⏰", testo: "Una excusa para llegar tarde" },
    { emoji: "🏝️", testo: "Qué llevarías a una isla desierta" },
    { emoji: "🎁", testo: "Un regalo horrible" },
    { emoji: "🐶", testo: "Un nombre para un perro" },
    { emoji: "🐱", testo: "Un nombre para un gato" },
    { emoji: "👵", testo: "Un plato de la abuela" },
    { emoji: "😂", testo: "Una palabra que da risa" },
    { emoji: "👜", testo: "Qué hay en un bolso" },
    { emoji: "🦸", testo: "Un superpoder inútil" },
    { emoji: "🌙", testo: "Qué compras a las 3 de la mañana" },
    { emoji: "🍕", testo: "El nombre de una pizza nueva" },
    { emoji: "🙈", testo: "Un lugar para esconderse" },
    { emoji: "💥", testo: "Algo que siempre se rompe" },
    { emoji: "🧶", testo: "Un pasatiempo raro" },
    { emoji: "🧳", testo: "Qué se te olvida en vacaciones" },
    { emoji: "🏫", testo: "Una excusa para no estudiar" },
    { emoji: "🎤", testo: "Algo que se grita" },
    { emoji: "🛒", testo: "Qué encuentras en el supermercado" }
  ],
  pacchetti: [
    { nome: "Fútbol", emoji: "⚽", categorie: [
      { emoji: "⚽", testo: "Futbolista" },
      { emoji: "🛡️", testo: "Equipo de fútbol" },
      { emoji: "🧑‍💼", testo: "Entrenador" },
      { emoji: "🏟️", testo: "Estadio" },
      { emoji: "🌍", testo: "Selección nacional" },
      { emoji: "📣", testo: "Palabra del fútbol" },
      { emoji: "🎙️", testo: "Narrador o periodista deportivo" },
      { emoji: "🙄", testo: "Excusa para una derrota" },
      { emoji: "🏆", testo: "Copa o campeonato" },
      { emoji: "🧢", testo: "Qué llevas al estadio" }
    ] },
    { nome: "Dibujos animados", emoji: "📺", categorie: [
      { emoji: "📺", testo: "Serie de dibujos animados" },
      { emoji: "🐭", testo: "Personaje de dibujos animados" },
      { emoji: "👸", testo: "Princesa o príncipe" },
      { emoji: "😈", testo: "Villano de dibujos animados" },
      { emoji: "🦁", testo: "Animal de dibujos animados" },
      { emoji: "🦸", testo: "Superhéroe" },
      { emoji: "🏯", testo: "Anime japonés" },
      { emoji: "🧸", testo: "Juguete" },
      { emoji: "📚", testo: "Personaje de cuento" },
      { emoji: "🪄", testo: "Objeto mágico" }
    ] },
    { nome: "Videojuegos", emoji: "🎮", categorie: [
      { emoji: "🎮", testo: "Videojuego" },
      { emoji: "🍄", testo: "Personaje de videojuego" },
      { emoji: "⚡", testo: "Pokémon" },
      { emoji: "🕹️", testo: "Consola o marca de videojuegos" },
      { emoji: "🎲", testo: "Juego de mesa o de cartas" },
      { emoji: "📱", testo: "Juego o app para el teléfono" },
      { emoji: "👾", testo: "Monstruo o enemigo" },
      { emoji: "🗡️", testo: "Arma o poder" },
      { emoji: "🧒", testo: "Juego de niños" },
      { emoji: "💬", testo: "Palabra de los videojuegos" }
    ] },
    { nome: "Música en español", emoji: "🎤", categorie: [
      { emoji: "🎤", testo: "Cantante en español" },
      { emoji: "🎶", testo: "Canción en español (título)" },
      { emoji: "🎸", testo: "Banda o grupo en español" },
      { emoji: "🎹", testo: "Instrumento musical" },
      { emoji: "🎧", testo: "Género musical" },
      { emoji: "💃", testo: "Baile" },
      { emoji: "🧢", testo: "Rapero o reguetonero" },
      { emoji: "📻", testo: "Programa o festival de música" },
      { emoji: "💘", testo: "Palabra de canción de amor" },
      { emoji: "🎼", testo: "Palabra de la música" }
    ] }
  ],
  black: [
    { emoji: "☠️", testo: "Una forma absurda de morir" },
    { emoji: "🤥", testo: "Una excusa para no ir a trabajar" },
    { emoji: "💔", testo: "Un motivo para que te dejen" },
    { emoji: "🧟", testo: "Útil en un apocalipsis zombi" },
    { emoji: "🔥", testo: "Qué salvarías de un incendio" },
    { emoji: "⚰️", testo: "Qué pondrías en tu lápida" },
    { emoji: "👹", testo: "Nombre de un monstruo o demonio" },
    { emoji: "😱", testo: "Una fobia ridícula" },
    { emoji: "🕳️", testo: "Excusa para un hueco en el currículum" },
    { emoji: "💊", testo: "Un efecto secundario inventado" },
    { emoji: "🚑", testo: "Qué no dirías jamás en urgencias" },
    { emoji: "🥴", testo: "Cómo arruinar una primera impresión" }
  ]
};
