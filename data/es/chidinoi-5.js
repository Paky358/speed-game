/* DATI in spagnolo — «Chi di Noi?», file 5
   Stessa forma del file italiano, SPENTO: non lo carica nessuno. Fatto con D:/SG-carte-lingue (24 dic 2026).
   Voci lasciate fuori: docs/spagnolo/ . Cosa serve al gioco per usarlo: docs/giochi/chidinoi.md, docs/giochi/sipero.md */
window.SG_CHIDINOI = window.SG_CHIDINOI || { posti: [], comuni: [] };

SG_CHIDINOI.posti.push({
  id: "compleanno", cod: "cmp", nome: "En la fiesta de cumpleaños", emoji: "🎂",
  adesivi: "🎂🕯️🎈🎁🎉🎊🥳🍰🧁👑🎀🍭",
  entrata: [
    "¡Fiesta de {P}! Globos inflados, pastel listo, invitados… tarde.",
    "Luces apagadas, velas encendidas, silencio: ¡llega {P}!",
    "El grupo “Regalo para {P}” tiene 300 mensajes y ninguna idea."
  ],
  immagini: [
    { id: "cmp-i01", q: "Los amigos contratan a un animador para la fiesta de {P}. ¿Quién aparece?", carte: [
      { chi: "animatore", faccia: "esulta", piu: { mano: "microfono" }, t: "Grita “¡No los oigo!” cada 2 minutos" },
      { chi: "clown", faccia: "triste", t: "Se emociona con cada velita" },
      { chi: "mago", faccia: "furbo", piu: { animale: "coniglio" }, t: "Hace desaparecer el pastel entero" },
      { chi: "dj", faccia: "indifferente", t: "Solo pone canciones de 1997" }
    ] },
    { id: "cmp-i02", q: "A la fiesta de {P} llega alguien una hora antes. ¿Quién es?", carte: [
      { chi: "zia", faccia: "felice", piu: { mano: "fiore" }, t: "“¡Yo ayudo!” y lo cambia todo" },
      { chi: "nonno", faccia: "indifferente", t: "Se sienta: “¿A qué hora se come?”" },
      { chi: "bimbo", faccia: "esulta", t: "Ya abrió un regalo. El tuyo." },
      { chi: "cugino", faccia: "sonno", t: "Se confundió de hora: ya duerme" }
    ] },
    { id: "cmp-i03", q: "Empieza el “Cumpleaños feliz” de {P}. ¿Quién arruina el coro?", carte: [
      { chi: "nonna", faccia: "estasi", piu: { mano: "microfono" }, t: "Arranca en otro tono" },
      { chi: "cantante", faccia: "esulta", t: "Alarga el agudo final un minuto" },
      { chi: "zio", faccia: "furbo", t: "Se pasa al inglés a la mitad" },
      { chi: "bimbo", faccia: "linguaccia", t: "Sopla las velas a media canción" }
    ] },
    { id: "cmp-i04", q: "La fiesta de {P} acabó hace una hora, pero alguien no se va. ¿Quién es?", carte: [
      { chi: "nonno", faccia: "sonno", t: "Duerme en el sofá: “Cinco minutos”" },
      { chi: "cugino", faccia: "furbo", t: "Se acaba las sobras, una por una" },
      { chi: "vicino", faccia: "felice", piu: { mano: "tazza" }, t: "Cuenta las vacaciones de 1999" },
      { chi: "zio", faccia: "esulta", t: "Ayuda a limpiar: rompe dos platos" }
    ] },
    { id: "cmp-i05", q: "Los amigos preparan una fiesta sorpresa para {P}. ¿Quién la arruina?", carte: [
      { chi: "mamma", faccia: "felice", piu: { mano: "telefono" }, t: "Te manda la invitación también a ti" },
      { chi: "influencer", faccia: "innamorato", t: "Sube la sorpresa a sus historias" },
      { chi: "zio", faccia: "esulta", t: "Le grita “¡Sorpresa!” al cartero" },
      { chi: "nonno", faccia: "sonno", t: "Se duerme detrás del sofá" }
    ] },
    { id: "cmp-i06", q: "¿Quién prepara el pastel para la fiesta de {P}?", carte: [
      { chi: "cuoco", faccia: "estasi", t: "Cinco pisos, para seis invitados" },
      { chi: "nonna", faccia: "felice", t: "El bizcocho de siempre: 4 kilos" },
      { chi: "papa", faccia: "imbarazzo", t: "Con tutorial: parece otra cosa" },
      { chi: "cugino", faccia: "furbo", t: "Con forma de videojuego: se derrumbó" }
    ] },
    { id: "cmp-i07", q: "¿Quién gana el premio a “más elegante” en la fiesta de {P}?", carte: [
      { chi: "elegante", faccia: "felice", piu: { collo: "papillon" }, t: "Esmoquin, para una pizzería" },
      { chi: "nonno", faccia: "finto", t: "Zapatos brillantes como espejos" },
      { chi: "rockstar", faccia: "indifferente", t: "Va de cuero hasta en verano" },
      { chi: "bimbo", faccia: "esulta", piu: { collo: "papillon" }, t: "Corbatín y zapatillas con luces" }
    ] },
    { id: "cmp-i08", q: "¿Quién saca las fotos en la fiesta de {P}?", carte: [
      { chi: "influencer", faccia: "innamorato", t: "Se saca selfies con tu pastel" },
      { chi: "nonno", faccia: "sorpreso", piu: { mano: "telefono" }, t: "Todas con el dedo delante" },
      { chi: "zia", faccia: "furbo", t: "Siempre te caza con la boca llena" },
      { chi: "papa", faccia: "pensieroso", t: "Video en vertical, con flash" }
    ] },
    { id: "cmp-i09", q: "¿Quién no se despega de {P} en toda la fiesta?", carte: [
      { chi: "nonno", faccia: "felice", t: "Cuenta lo barato que era todo antes" },
      { chi: "bimbo", faccia: "furbo", piu: { mano: "lecca" }, t: "Te roba las papas del plato" },
      { chi: "zia", faccia: "sorpreso", piu: { collo: "perle" }, t: "“¿Me arreglas el teléfono? Hace bip”" },
      { chi: "cugino", faccia: "indifferente", t: "Quiere la clave del wifi" }
    ] },
    { id: "cmp-i10", q: "¿Quién llama a {P} a las 7 de la mañana por su cumpleaños?", carte: [
      { chi: "nonna", faccia: "estasi", piu: { mano: "telefono" }, t: "Canta la canción entera. Dos veces" },
      { chi: "zio", faccia: "felice", t: "Falla la edad: te suma diez años" },
      { chi: "mamma", faccia: "innamorato", t: "Revive tu nacimiento, en directo" },
      { chi: "capo", faccia: "indifferente", piu: { mano: "tazza" }, t: "“¡Felicidades! ¿Y ese archivo?”" }
    ] },
    { id: "cmp-i11", q: "En la fiesta, ¿quién arrastra a {P} a bailar?", carte: [
      { chi: "ballerino", faccia: "estasi", t: "Salsa, vueltas y final de telenovela" },
      { chi: "nonna", faccia: "esulta", t: "El pasodoble: ya no te suelta" },
      { chi: "animatore", faccia: "esulta", piu: { collo: "fischietto" }, t: "El trenecito, y tú de locomotora" },
      { chi: "bimbo", faccia: "felice", t: "Baila sobre tus pies, sin zapatos" }
    ] },
    { id: "cmp-i12", q: "{P} se acuerda a último minuto de una fiesta. ¿Qué regalo lleva?", carte: [
      { e: "🌹⛽", t: "Flores compradas en la gasolinera" },
      { e: "💌🤗", t: "Un vale por un abrazo" },
      { e: "🧴🛒", t: "Un gel de baño del súper" },
      { e: "🖼️🤳", t: "Una foto de ustedes, impresa ya" }
    ] },
    { id: "cmp-i13", q: "El regalo que {P} lleva a la fiesta es reciclado. ¿Qué lo delata?", carte: [
      { e: "🏷️👵", t: "Dentro: “Para Pepito, de tu tía”" },
      { e: "🎄📦", t: "Papel navideño. Y es julio." },
      { e: "🧾📅", t: "El ticket de hace tres años" },
      { e: "🎁🔁", t: "Era un regalo de quien cumple años" }
    ] },
    { id: "cmp-i14", q: "Se apagan las luces y llega el pastel con velas. ¿Qué hace {P}?", carte: [
      { e: "💨🕯️", t: "Todas de un soplido: aplausos" },
      { e: "🌬️🕯️", t: "Sopla un minuto y apaga dos" },
      { e: "👶💨", t: "Deja que soplen los niños" },
      { e: "🤳🕯️", t: "Primero la foto: se derriten todas" }
    ] },
    { id: "cmp-i15", q: "Al día siguiente de su fiesta, ¿qué hace {P}?", carte: [
      { e: "🧹🎊", t: "Encuentra confeti hasta Navidad" },
      { e: "🍰🛌", t: "Desayuna pastel en la cama" },
      { e: "📝🎁", t: "Anota quién regaló qué" },
      { e: "🛍️🔁", t: "Cambia tres regalos de cuatro" }
    ] },
    { id: "cmp-i16", q: "{P} organiza su fiesta. ¿Dónde?", carte: [
      { e: "🍕🏠", t: "La pizzería de abajo, como siempre" },
      { e: "🎳👟", t: "Bolos con zapatos alquilados" },
      { e: "🛋️🍿", t: "En casa: sofá, pizza y película" },
      { e: "🏰🎉", t: "Una villa alquilada para 80" }
    ] },
    { id: "cmp-i17", q: "Es de noche y nadie recordó el cumpleaños de {P}. ¿Qué hace?", carte: [
      { e: "📢📱", t: "Diez historias con una velita" },
      { e: "🤐📅", t: "No dice nada. Durante un año." },
      { e: "✍️💬", t: "Escribe al grupo: “hoy es día 12”" },
      { e: "🎂🍴", t: "Se compra un pastel y se lo acaba" }
    ] },
    { id: "cmp-i18", q: "Juntan dinero para el regalo de un amigo. ¿Qué hace {P}?", carte: [
      { e: "💶⏳", t: "“Luego te pago”. Nunca más." },
      { e: "📊📝", t: "Hace la tabla de quién pagó" },
      { e: "💡🙅", t: "Rechaza todo, sin proponer nada" },
      { e: "🎁🤷", t: "Paga sin saber qué se regala" }
    ] },
    { id: "cmp-i19", q: "¿Qué lleva {P} a una fiesta, además del regalo?", carte: [
      { e: "🥤🍟", t: "Dos litros de refresco y papas" },
      { e: "🔊🎶", t: "El altavoz, con su propia lista" },
      { e: "🎲⏳", t: "Un juego de mesa que dura 3 horas" },
      { e: "🐶❓", t: "El perro, sin avisar a nadie" }
    ] },
    { id: "cmp-i20", q: "Para su fiesta de los 100 años, ¿qué quiere {P}?", carte: [
      { e: "📺🎤", t: "En directo por la tele" },
      { e: "🎂💨", t: "100 velas, un solo soplido" },
      { e: "🪩💃", t: "Disco hasta el amanecer" },
      { e: "🛋️😴", t: "Sin fiesta: dormir, al fin" }
    ] },
    { id: "cmp-i21", q: "El globo de helio de {P} se escapa volando. ¿Qué hace {P}?", carte: [
      { e: "🏃🎈", t: "Lo persigue hasta la rotonda" },
      { e: "🪜🌳", t: "Va por la escalera del vecino" },
      { e: "😢👋", t: "Lo despide como a un hijo que se va" },
      { e: "🤷🎈", t: "“Lo solté a propósito”" }
    ] },
    { id: "cmp-i22", q: "En la fiesta de {P} se rompe el altavoz y se acaba la música. ¿Qué hace {P}?", carte: [
      { e: "🎤🗣️", t: "Canta a capela, todas las canciones" },
      { e: "📱🥛", t: "Teléfono en un vaso, al máximo" },
      { e: "🥁🍳", t: "Batería con las ollas de casa" },
      { e: "🏃🛒", t: "Corre a comprar otro altavoz" }
    ] },
    { id: "cmp-i23", q: "A {P} le regalan un mueble para armar: 2.000 piezas. ¿Qué hace?", carte: [
      { e: "📜🧐", t: "Lee el manual desde la primera línea" },
      { e: "🔨😤", t: "Arma a ojo: sobran 12 tornillos" },
      { e: "📦🗄️", t: "Se queda en el sótano, en su caja" },
      { e: "📞🧰", t: "Llama al tío que “sabe de todo”" }
    ] },
    { id: "cmp-i24", q: "Gritan “¡Sorpresa!” y se prende la luz. ¿Qué cara pone {P}?", carte: [
      { lui: "terrore", t: "Tira la compra por los aires" },
      { lui: "finto", t: "Lo sabía desde hace una semana" },
      { lui: "estasi", t: "Abraza hasta a quien no conoce" },
      { lui: "arrabbiato", t: "“¡Y yo en ropa de casa, avisen!”" }
    ] },
    { id: "cmp-i25", q: "{P} abre un regalo horrible delante de quien lo regaló. ¿Qué cara pone?", carte: [
      { lui: "finto", t: "“¡Justo lo que quería!”" },
      { lui: "pensieroso", t: "“¡Qué lindo! Eh… ¿qué es?”" },
      { lui: "furbo", t: "Ya está buscando el ticket" },
      { lui: "imbarazzo", t: "Se lo prueba ya, por cortesía" }
    ] },
    { id: "cmp-i26", q: "La invitación dice “fiesta temática”. ¿Cómo se presenta {P}?", carte: [
      { lui: "esulta", piu: { schiena: "mantello" }, t: "Capa: la sábana de la cama" },
      { lui: "indifferente", piu: { occhiali: "sole" }, t: "Gafas de sol: “Soy una estrella”" },
      { lui: "innamorato", piu: { cappello: "coniglio" }, t: "Orejas de conejo, todos los años" },
      { lui: "imbarazzo", piu: { cappello: "vichingo" }, t: "Casco vikingo. El tema era “pijama”" }
    ] },
    { id: "cmp-i27", q: "Alguien le pregunta a {P} “¿Cuántos cumples?” delante de todos. ¿Qué cara pone?", carte: [
      { lui: "furbo", t: "Se quita cinco, con toda la calma" },
      { lui: "sorpreso", t: "Tiene que contar con los dedos" },
      { lui: "indifferente", t: "Da la edad exacta, con meses" },
      { lui: "linguaccia", t: "“¡Dieciocho! Como cada año”" }
    ] },
    { id: "cmp-i28", q: "Todos cantan “Cumpleaños feliz” mirando a {P}. ¿Qué cara pone?", carte: [
      { lui: "imbarazzo", t: "No sabe dónde poner las manos" },
      { lui: "esulta", t: "Dirige el coro con los brazos" },
      { lui: "finto", t: "Sonrisa fija durante 40 segundos" },
      { lui: "felice", t: "Canta: “¡Que los cumpla yooo!”" }
    ] }
  ],
  scrivi: [
    { id: "cmp-s01", q: "El pastelero se equivoca con el mensaje del pastel de {P}. Dice: “___”", riserve: ["Felicidades Pancrasia","Feliz jubilación, contador","Bienvenido al mundo, 3 kilos y 200"] },
    { id: "cmp-s02", q: "{P} manda un audio de felicitación de 4 minutos. ¿Cómo empieza?", riserve: ["Primero que nada: tengo poco tiempo…","Espera que salgo del túnel","Perdón, ¿era ayer? Bueno, ¡felicidades!"] },
    { id: "cmp-s03", q: "A la tía que comenta cada foto con “¡¡¡Felicidades!!!”, {P} le responde: “___”", riserve: ["Gracias tía, sí, como bien","Tía, es una foto del perro","Tía, el cumpleaños fue en marzo"] },
    { id: "cmp-s04", q: "{P} se levanta a dar el discurso en su fiesta. ¿Cuál es la primera frase?", riserve: ["Gracias a todos, menos a quien ya sabe","Brevemente: punto uno…","Antes que nada: ¿dónde está el baño?"] },
    { id: "cmp-s05", q: "{P} inventa una estrofa: “Cumpleaños feliz, ___”", riserve: ["la pizza la pagas tú","¿el regalo es para mí?","queda otro pastelito"] },
    { id: "cmp-s06", q: "En la fiesta pasa la tarjeta gigante para firmar. {P} escribe: “___”", riserve: ["¡Felicidades! (perdón, ¿quién eres?)","Comí dos porciones, perdóname","Que cumplas muchos, con vacaciones"] },
    { id: "cmp-s07", q: "{P} arma el juego “¿Cuánto conoces a quien cumple años?”. La pregunta más difícil es: “___”", riserve: ["¿Cómo se llamaba su hámster?","¿Qué almorzó el martes?","¿Cuántas veces dijo “basta de pastel”?"] },
    { id: "cmp-s08", q: "{P} esconde el pastel en el auto. Cuando quien cumple quiere subir, le dice: “___”", riserve: ["No subas, hay una avispa. Enorme","Atrás está lleno de… tareas","Hoy el auto está cerrado por vacaciones"] },
    { id: "cmp-s09", q: "{P} olvidó el cumpleaños de su mejor amigo. ¿Qué excusa escribe?", riserve: ["Era una prueba, y la pasaste","Así felicito antes para el que viene","Mi calendario se quedó en febrero"] },
    { id: "cmp-s10", q: "{P} llega con el único globo que quedaba en la tienda. Dice: “___”", riserve: ["Feliz regreso de vacaciones","¡Es niño!","Felices 81 años, Don Pepe"] },
    { id: "cmp-s11", q: "{P} contesta la invitación a una fiesta a la que no quiere ir. ¿Qué escribe?", riserve: ["¡Voy! Ah no, está la abuela","Voy, pero solo por el pastel","Ya tengo plan: el sofá"] },
    { id: "cmp-s12", q: "En el cartel de felicitaciones dice: “{P}, nunca olvidaremos cuando ___”", riserve: ["soplaste las velas de otra persona","abriste los regalos antes de la fiesta","nos hiciste cantar tres veces"] },
    { id: "cmp-s13", q: "Mientras todos cantan, {P} pide el deseo en voz alta: “___”", riserve: ["Que el tío no dé discurso","Otro pastel, solo para mí","Vacaciones de hoy a septiembre"] },
    { id: "cmp-s14", q: "En la invitación de la fiesta de {P} hay una regla al final: “Prohibido ___”", riserve: ["llegar antes de las 9 (tía)","traer la guitarra (Mario)","decir “en mis tiempos”"] },
    { id: "cmp-s15", q: "En la fiesta juegan a “verdad o reto”. El grupo le pone a {P} el reto: “___”", riserve: ["llama a la abuela y cántale","baila un pasodoble con el tío","cómete la vela de mazapán"] },
    { id: "cmp-s16", q: "La tarjeta de la abuela para {P} dice: “___”", riserve: ["Van 10 euros, no los gastes","Abrígate, que viene el frío","Come más. Firmado: tu abuela"] },
    { id: "cmp-s17", q: "Son velas mágicas que se vuelven a encender. Al tercer intento, {P} dice: “___”", riserve: ["Bueno, me quedo un año más","Llamen a los bomberos, es una orden","El deseo vale igual, ¿no?"], voto: "lui" },
    { id: "cmp-s18", q: "Los amigos le hacen a {P} un regalo de grupo un poco raro. ¿Cuál es?", riserve: ["Un curso de canto tirolés, ya pagado","Una cabra adoptada a distancia","Cien frascos de salsa de la abuela"] }
  ],
  disegna: [
    { id: "cmp-d01", q: "Dibuja el pastel de {P}, como de verdad lo sueña", su: "scena", adesivi: "🍓🍫🍩🦄🏰🍕" },
    { id: "cmp-d02", q: "Dibújale a {P} el disfraz de pastel, con velas en la cabeza", su: "ritratto", adesivi: "🎂🕯️🍓🍫" },
    { id: "cmp-d03", q: "Dibuja dónde se esconden los amigos para la fiesta sorpresa de {P}", su: "scena", adesivi: "🛋️🚪🪴🧥🙈🦶" },
    { id: "cmp-d04", q: "Dibújale a {P} cómo queda tras el pastelazo en la cara", su: "ritratto", adesivi: "🍰🍓🧁💥🍫🍒" },
    { id: "cmp-d05", q: "Dibuja el regalo que {P} sueña hace años y nadie le hace", su: "scena", adesivi: "🐶🚗🏝️🎮🛵🐴" },
    { id: "cmp-d06", q: "Dibújale a {P} las notitas de felicitación pegadas por sus amigos", su: "ritratto", adesivi: "💌📝⭐❤️🎀" },
    { id: "cmp-d07", q: "Dibuja el regalo envuelto por {P}: se nota enseguida qué es", su: "scena", adesivi: "📰🧻🎀🩹📦🎸" },
    { id: "cmp-d08", q: "Dibuja la sala la mañana después de la fiesta de {P}", su: "scena", adesivi: "🥤🍕🧹😴🧦🍿" },
    { id: "cmp-d09", q: "Dibújale a {P} el traje de superhéroe con sus años en el pecho", su: "ritratto", adesivi: "🦸⚡🎂⭐" },
    { id: "cmp-d10", q: "Dibuja el castillo inflable que alquiló {P} para la fiesta", su: "scena", adesivi: "🏰🦖🤸🎪🐙🌈" },
    { id: "cmp-d11", q: "Dibújale a {P} corona, banda y capa: hoy es su día", su: "ritratto", adesivi: "🎖️✨💎🦚🌹🏆" },
    { id: "cmp-d12", q: "Dibuja la bolsita de recuerdo que {P} da a cada invitado", su: "bianco", adesivi: "🍬🪀🧸🍭🎈" },
    { id: "cmp-d13", q: "Dibuja lo que cae de la piñata en la fiesta de {P}", su: "scena", adesivi: "🍬🧦🐸🪀🍫🦆" }
  ],
  chi: [
    { id: "cmp-c01", q: "¿Quién de nosotros recordaría todos los cumpleaños, hasta el del perro vecino, menos el suyo?", titolo: "Calendario humano" },
    { id: "cmp-c02", q: "¿Quién de nosotros robaría la cereza del pastel antes de que enciendan las velas?", titolo: "Asalto a la cereza" },
    { id: "cmp-c03", q: "¿Quién de nosotros regalaría algo hecho a mano, tan torcido que queda precioso?", titolo: "Taller del corazón" },
    { id: "cmp-c04", q: "¿Quién de nosotros animaría la fiesta infantil y acabaría como rehén entre serpentinas?", titolo: "Rehén de los niños" },
    { id: "cmp-c05", q: "¿Quién de nosotros, en la fiesta de un amigo, pasaría dos horas charlando con su abuela?", titolo: "Familia adoptiva" },
    { id: "cmp-c06", q: "¿Quién de nosotros abriría los regalos tan despacio, sin romper el papel, que desespera a todos?", titolo: "Caracol de los paquetes" },
    { id: "cmp-c07", q: "¿Quién de nosotros llegaría una hora tarde y con un pastel helado ya derretido?", titolo: "Helado sabor retraso" },
    { id: "cmp-c08", q: "¿Quién de nosotros, a los 30, seguiría queriendo payaso y algodón de azúcar en su fiesta?", titolo: "Infancia eterna" },
    { id: "cmp-c09", q: "¿Quién de nosotros felicitaría a medianoche en punto, con alarma puesta a propósito?", titolo: "Alarma de felicitaciones" },
    { id: "cmp-c10", q: "¿Quién de nosotros se equivocaría de local y cantaría “Cumpleaños feliz” a unos desconocidos?", titolo: "Fiesta al azar" },
    { id: "cmp-c11", q: "¿Quién de nosotros tropezaría a oscuras con el pastel… y lo salvaría de un salto al final?", titolo: "Atajada del pastel" },
    { id: "cmp-c12", q: "¿Quién de nosotros se quedaría a limpiar a las 2, cuando los demás ya se esfumaron?", titolo: "Ángel de la limpieza" },
    { id: "cmp-c13", q: "¿Quién de nosotros llevaría el mismo regalo que otra persona… y diría que hacen un set?", titolo: "Duplicado de colección" },
    { id: "cmp-c14", q: "¿Quién de nosotros inflaría a pulmón todos los globos y se quedaría sin voz para el pastel?", titolo: "Inflador de la fiesta" }
  ]
});

SG_CHIDINOI.posti.push({
  id: "macchina", cod: "mac", nome: "De viaje en auto", emoji: "🚗",
  adesivi: "🚗🗺️🧭⛽🎵🍔🧳🐶🛞🚧🧃🛣️",
  entrata: [
    "Salida a las 6 en punto. Son las 8 y {P} aún carga la maleta.",
    "Tanque lleno, música lista, GPS encendido. Al volante: {P}.",
    "Kilómetro 3. Desde atrás, ya: “{P}, ¿cuánto falta?”"
  ],
  immagini: [
    { id: "mac-i01", q: "A último momento alguien falla: ¿quién ocupa su lugar en el auto, junto a {P}?", carte: [
      { chi: "nonno", faccia: "pensieroso", t: "En cada curva: “Yo aquí frenaba”" },
      { chi: "bimbo", faccia: "furbo", piu: { mano: "lecca" }, t: "Patea el asiento todo el viaje" },
      { chi: "dj", faccia: "estasi", t: "Canta con audífonos, fatal y feliz" },
      { chi: "influencer", faccia: "innamorato", t: "Hace un directo en cada peaje" }
    ] },
    { id: "mac-i02", q: "{P} no encuentra el camino y le pregunta a alguien. ¿A quién?", carte: [
      { chi: "contadino", faccia: "felice", piu: { cappello: "paglia" }, t: "“Todo recto, donde estaba el bar”" },
      { chi: "vigile", faccia: "arrabbiato", t: "Silba y señala tres direcciones" },
      { chi: "nonna", faccia: "felice", t: "No sabe, pero te ofrece galletas" },
      { chi: "turista", faccia: "sorpreso", t: "Un turista más perdido que tú" }
    ] },
    { id: "mac-i03", q: "El GPS de {P} cambia de voz. ¿De quién es la voz nueva?", carte: [
      { chi: "zia", faccia: "sorpreso", piu: { mano: "telefono" }, t: "“¡Frena! ¿Y ya comiste?”" },
      { chi: "allenatore", faccia: "esulta", t: "“¡Intermitente! ¡Bien! ¡Eso es!”" },
      { chi: "presentatore", faccia: "estasi", t: "“Y con ustedes… ¡la salida 2!”" },
      { chi: "prof", faccia: "pensieroso", t: "Te toma lección: “¿Capital de Perú?”" }
    ] },
    { id: "mac-i04", q: "¿Quién le presta el auto a {P} para el viaje?", carte: [
      { chi: "nonno", faccia: "felice", t: "Tiene un auto del 91: “¡Vuela!”" },
      { chi: "zia", faccia: "furbo", piu: { collo: "perle" }, t: "Te deja doce reglas por escrito" },
      { chi: "cugino", faccia: "linguaccia", t: "La radio trabada en pasodobles" },
      { chi: "papa", faccia: "terrore", piu: { mano: "telefono" }, t: "Llama cada hora: “¿Y el embrague?”" }
    ] },
    { id: "mac-i05", q: "Durante el viaje, ¿quién llama a {P} cada media hora?", carte: [
      { chi: "mamma", faccia: "sorpreso", piu: { mano: "telefono" }, t: "“¿Ya llegaron? ¿Comieron?”" },
      { chi: "nonna", faccia: "felice", t: "“Pasen: hice albóndigas”" },
      { chi: "vicino", faccia: "pensieroso", t: "“Dejaste la ventana abierta”" },
      { chi: "zio", faccia: "furbo", t: "Te explica un camino más corto" }
    ] },
    { id: "mac-i06", q: "En el peaje hay una fila eterna. ¿Quién está delante de {P}?", carte: [
      { chi: "zio", faccia: "indifferente", t: "Paga con monedas de 5 centavos" },
      { chi: "cowboy", faccia: "arrabbiato", t: "Pelea con la barrera, y pierde" },
      { chi: "nonna", faccia: "felice", t: "Charla 10 min con quien cobra" },
      { chi: "autista", faccia: "sonno", t: "Se mete mal: toca marcha atrás" }
    ] },
    { id: "mac-i07", q: "Tras 500 km, ¿quién se ofrece a conducir en lugar de {P}?", carte: [
      { chi: "capitano", faccia: "esulta", t: "“¡Todo a estribor, tripulación!”" },
      { chi: "re", faccia: "estasi", t: "Conduce como si llevara escolta" },
      { chi: "pirata", faccia: "furbo", t: "“Sé un atajo” (es de tierra)" },
      { chi: "scout", faccia: "felice", piu: { schiena: "zaino" }, t: "Mapa, brújula y merienda listos" }
    ] },
    { id: "mac-i08", q: "Un policía para a {P} en un control. ¿Cómo es?", carte: [
      { chi: "vigile", f: "u", faccia: "arrabbiato", t: "El mismo de ayer. Te reconoce." },
      { chi: "vigile", f: "d", faccia: "felice", t: "Elogia tu música" },
      { chi: "vigile", f: "u", faccia: "furbo", t: "Pide que lo lleves a su casa" },
      { chi: "vigile", f: "d", faccia: "sonno", t: "Se duerme leyendo la licencia" }
    ] },
    { id: "mac-i09", q: "En el semáforo rojo, ¿quién está en el auto de al lado de {P}?", carte: [
      { chi: "nonno", faccia: "esulta", piu: { occhiali: "sole" }, t: "Lleva la música más alta que tú" },
      { chi: "sposo", f: "d", faccia: "esulta", t: "Recién casados, con latas atrás" },
      { chi: "prof", faccia: "arrabbiato", t: "Canta la misma canción que tú" },
      { chi: "poliziotto", faccia: "finto", t: "Te hace señas: “¡Cinturón!”" }
    ] },
    { id: "mac-i10", q: "Al volante, la música la elige {P}. ¿Qué se oye?", carte: [
      { e: "📻⚽", t: "El partido por radio, al máximo" },
      { e: "🎤🌸", t: "Solo baladas, desde 1980" },
      { e: "🎧📚", t: "Un podcast medieval, 6 capítulos" },
      { e: "📻🎙️", t: "La radio local con dedicatorias" }
    ] },
    { id: "mac-i11", q: "El equipaje no entra en el maletero. ¿Qué hace {P}?", carte: [
      { e: "🧳🦵", t: "Se sube encima y salta" },
      { e: "🧳📐", t: "Empieza de cero, con método" },
      { e: "🗑️👕", t: "Deja en casa las cosas ajenas" },
      { e: "🛍️😬", t: "Bolsas sobre las piernas de todos" }
    ] },
    { id: "mac-i12", q: "Hay que decidir quién va adelante. ¿Cómo se gana el sitio {P}?", carte: [
      { e: "🏃📢", t: "Grita “¡Voy adelante!” a 100 m" },
      { e: "🤢💺", t: "“Atrás me mareo”" },
      { e: "📜✋", t: "Lo reservó hace una semana" },
      { e: "😇💺", t: "Se lo deja a otros. Siempre." }
    ] },
    { id: "mac-i13", q: "¿Qué come {P} durante el viaje?", carte: [
      { e: "🥪🍳", t: "Sándwiches de huevo, de casa" },
      { e: "🍬🌿", t: "Caramelos de menta por 300 km" },
      { e: "🍫☀️", t: "Chocolate derretido en el tablero" },
      { e: "🍔🍟", t: "Toda la tienda de la gasolinera" }
    ] },
    { id: "mac-i14", q: "¿Qué cuelga del espejo del auto de {P}?", carte: [
      { e: "🌲👃", t: "Pino sin olor desde 2019" },
      { e: "🧸🔑", t: "Veinte llaveros que tintinean" },
      { e: "🎲🎲", t: "Dados de peluche, años 80" },
      { e: "🌶️🍀", t: "El chile rojo de la suerte" }
    ] },
    { id: "mac-i15", q: "¿Qué hay debajo del asiento del auto de {P}?", carte: [
      { e: "🍟📅", t: "Una papa frita del año pasado" },
      { e: "🧦❓", t: "Un calcetín. ¿De quién? Misterio." },
      { e: "🪙🅿️", t: "Monedas para todos los parquímetros" },
      { e: "✨🧽", t: "Nada: aspira cada sábado" }
    ] },
    { id: "mac-i16", q: "¿Qué excusa pone {P} para no conducir?", carte: [
      { e: "👓🌙", t: "“De noche no veo bien”" },
      { e: "🚗❓", t: "“No conozco este auto”" },
      { e: "😴🛋️", t: "“Atrás duermo mejor”" },
      { e: "🎵👑", t: "“Yo pongo la música, es un trabajo”" }
    ] },
    { id: "mac-i17", q: "{P} tiene que estacionar en un hueco estrechísimo. ¿Cómo le va?", carte: [
      { e: "🅿️👏", t: "A la primera. Aplausos del bar" },
      { e: "🔁⏱️", t: "Doce maniobras y veinte minutos" },
      { e: "🚶🅿️", t: "Se rinde: estaciona a 2 km" },
      { e: "🙋🔑", t: "Le da las llaves a un amigo" }
    ] },
    { id: "mac-i18", q: "La temperatura del auto la decide {P}. ¿Cómo es?", carte: [
      { e: "🥶❄️", t: "Aire acondicionado a 16 grados" },
      { e: "🥵🔥", t: "Calefacción puesta en verano" },
      { e: "🌬️🪟", t: "Ventanillas abajo, pelos al viento" },
      { e: "🔁🌡️", t: "Cambia de idea cada dos minutos" }
    ] },
    { id: "mac-i19", q: "El auto de {P} hace un ruido raro. ¿Qué hace {P}?", carte: [
      { e: "🔊🎵", t: "Sube la radio: adiós ruido" },
      { e: "🔧🧐", t: "Abre el capó y asiente: “Ajá”" },
      { e: "📞🗣️", t: "Le imita el ruido al mecánico" },
      { e: "🤞🚗", t: "Cruza los dedos hasta llegar" }
    ] },
    { id: "mac-i20", q: "En el viaje, ¿cada cuánto quiere parar {P}?", carte: [
      { e: "🚫⏱️", t: "Nunca: se llega sin paradas" },
      { e: "☕🔁", t: "Cada 50 km, por un café" },
      { e: "🌄📸", t: "En cada paisaje, para la foto" },
      { e: "🚻🙋", t: "En cada baño que ve" }
    ] },
    { id: "mac-i21", q: "Al volver a salir, {P} no encuentra las llaves. ¿Dónde están?", carte: [
      { e: "🔑🚗", t: "Dentro del auto cerrado" },
      { e: "🔑👖", t: "En el bolsillo. Desde siempre." },
      { e: "🔑🍔", t: "En la bolsa del sándwich, tirada" },
      { e: "🔑🧊", t: "En el refrigerador del alojamiento" }
    ] },
    { id: "mac-i22", q: "Se sale a las 5 de la mañana. ¿Qué cara pone {P} al subir al auto?", carte: [
      { lui: "sonno", t: "Ya se duerme en la puerta de casa" },
      { lui: "esulta", t: "Ya canta, a todo volumen" },
      { lui: "arrabbiato", t: "“¡¿Quién dijo a las cinco?!”" },
      { lui: "finto", t: "“Aquí estoy…” (no está)" }
    ] },
    { id: "mac-i23", q: "El GPS dice “Recalculando ruta” por quinta vez. ¿Qué cara pone {P}?", carte: [
      { lui: "arrabbiato", t: "Le contesta al GPS. Feo." },
      { lui: "indifferente", t: "Sigue recto: se sabe el camino" },
      { lui: "triste", t: "“¿Tú también me abandonas?”" },
      { lui: "furbo", t: "Lo apaga y va “por instinto”" }
    ] },
    { id: "mac-i24", q: "Desde atrás, por décima vez: “¿Cuánto falta?”. ¿Qué cara pone {P}?", carte: [
      { lui: "arrabbiato", t: "Frena: “Ahora volvemos a casa”" },
      { lui: "pensieroso", t: "Calcula km y promedio en voz alta" },
      { lui: "finto", t: "“¡Poquito!” (faltan 6 horas)" },
      { lui: "linguaccia", t: "“¿Cuánto falta para qué?”" }
    ] },
    { id: "mac-i25", q: "Los amigos cantan a gritos una canción que {P} odia. ¿Qué cara pone?", carte: [
      { lui: "disgusto", t: "Se tapa los oídos 200 km" },
      { lui: "finto", t: "Mueve la boca y finge saberla" },
      { lui: "esulta", t: "En el estribillo grita más que nadie" },
      { lui: "sonno", t: "Finge dormir hasta llegar" }
    ] },
    { id: "mac-i26", q: "A 200 km de casa, {P} nota que dejó la maleta en la cama. ¿Qué cara pone?", carte: [
      { lui: "terrore", t: "“Damos la vuelta. Ya.”" },
      { lui: "indifferente", t: "“Lo compro todo allá”" },
      { lui: "furbo", t: "Se viste con ropa de los demás" },
      { lui: "triste", t: "Llora por su traje de baño nuevo" }
    ] }
  ],
  scrivi: [
    { id: "mac-s01", q: "{P} arma la lista de canciones del viaje. ¿Cómo la llama?", riserve: ["Canciones para no pelear","Solo éxitos. Prohibido tocar.","Viaje 2026 (definitiva) (la buena)"] },
    { id: "mac-s02", q: "Se sale a las 6. A las 6:40 {P} abre la puerta en pijama y dice: “___”", riserve: ["¿Pero no era mañana?","Cinco minutos, hago la maleta","Vayan, los alcanzo nadando"] },
    { id: "mac-s03", q: "En el peaje la barrera no sube. {P} habla por el interfono de ayuda: “___”", riserve: ["Hola, la barrera me odia","El boleto se lo comió el perro","Si le canto algo, ¿me abre?"] },
    { id: "mac-s04", q: "Otro auto le quita a {P} el estacionamiento. ¿Qué le grita por la ventanilla?", riserve: ["¡Felicidades por el intermitente!","Que todos tus semáforos sean rojos","Está bien, pero el karma te ve"] },
    { id: "mac-s05", q: "Al llegar al mar, {P} abre el maletero. Lo primero que saca es ___", riserve: ["la cafetera, antes que la toalla","una almohada de la abuela, por las dudas","la maleta de otra persona"] },
    { id: "mac-s06", q: "{P} por fin adelanta a un tractor y lo relata: “___”", riserve: ["¡Y lo pasa! No. Lo intenta de nuevo.","¡Damas y caballeros: 40 por hora!","El tractor saluda. Qué campeón"] },
    { id: "mac-s07", q: "{P} va de copiloto. Sus indicaciones: “___”", riserve: ["¡Gira! No, la otra derecha","¡Ahí! ¿Dónde? ¡Ahí! Era ahí.","Sigue al rojo, parece simpático"] },
    { id: "mac-s08", q: "{P} le explica al policía por qué iba tan lento en la autopista. ¿Qué dice?", riserve: ["Admiraba el paisaje","El auto es nuevo, se está habituando","No quería llegar a casa de los suegros"] },
    { id: "mac-s09", q: "En la luneta del auto de {P} hay una calcomanía: “___”", riserve: ["Bebé a bordo (tiene 34 años)","Si lees esto, estás muy cerca","No toques bocina, estoy pensando"] },
    { id: "mac-s10", q: "La luz de la gasolina lleva 80 km encendida. {P} tranquiliza a todos: “___”", riserve: ["Con la reserva llego a la Luna","La lucecita es solo un consejo","Tranquilos, ahora es todo bajada"] },
    { id: "mac-s11", q: "El auto de {P} tiene bocina nueva. Al tocarla se oye: “___”", riserve: ["“Permiso, disculpen”, muy amable","La canción de un dibujo animado","La abuela llamando a comer"] },
    { id: "mac-s12", q: "La regla número uno del auto de {P}: “Quien va atrás ___”", riserve: ["no elige la música","canta solo los estribillos","no pregunta cuánto falta"] },
    { id: "mac-s13", q: "{P} propone un juego para matar kilómetros. ¿Cómo funciona?", riserve: ["Contamos autos amarillos","Quien se duerma paga la gasolina","Quien hable primero conduce de vuelta"] },
    { id: "mac-s14", q: "Al volver, {P} halla una multa en el parabrisas. ¿Qué escribe atrás?", riserve: ["Querido agente, juro que había niebla","Pago yo, pero tú invitas el café","No es mía, el auto ya estaba así"] },
    { id: "mac-s15", q: "El GPS de {P} tiene una opción nueva: “Evitar ___”", riserve: ["las calles por donde conduce mi tía","los parientes en la ruta","las canciones de mi primo"] },
    { id: "mac-s16", q: "Si el auto de {P} pudiera hablar, ¿qué diría?", riserve: ["¿Otra vez esta canción?","Las migas me dan picazón","Despacio, que soy del 2003"], voto: "lui" },
    { id: "mac-s17", q: "El cartel que {P} muestra por la ventanilla a los amigos del otro auto: “___”", riserve: ["¿Tienen ustedes las papas?","Paren: necesito un baño","¿Adelantar? No. Chau."] },
    { id: "mac-s18", q: "{P} cuenta el viaje en una historia del teléfono. ¿Qué escribe?", riserve: ["8 horas, 3 peleas, 1 sándwich","El mar existe, se lo juro","El GPS y yo ya no nos hablamos"] }
  ],
  disegna: [
    { id: "mac-d01", q: "Dibuja el auto de {P} preparado para el viaje perfecto", su: "scena", adesivi: "🛋️🎮🍕🛁🚀🎡" },
    { id: "mac-d02", q: "Dibújale a {P} el look de piloto para conducir el autito de la abuela", su: "ritratto", adesivi: "🏁🧤🏆🕶️🏎️🔥" },
    { id: "mac-d03", q: "Dibuja el paisaje que {P} jura haber visto mientras todos dormían", su: "scena", adesivi: "🐉🌋🏔️🛸🐋🌈" },
    { id: "mac-d04", q: "Dibújale a {P} todo lo que se pone para dormir en el auto", su: "ritratto", adesivi: "😴🧸🛏️🎧💤🧣" },
    { id: "mac-d05", q: "Dibuja el alojamiento cuando llega {P}: como es, no como en la foto", su: "scena", adesivi: "🏚️🕸️🐜🚿🐐🪑" },
    { id: "mac-d06", q: "Dibújale a {P} el disfraz de GPS humano, con flechas y señales", su: "ritratto", adesivi: "⬅️➡️⬆️🚧📍🔊" },
    { id: "mac-d07", q: "Dibuja dónde estacionó {P}, “total es un minuto”", su: "scena", adesivi: "🚒🐄🏛️⛲🌳🛒" },
    { id: "mac-d08", q: "Dibuja lo que hay delante de {P} en la fila de 5 km", su: "scena", adesivi: "🚜🐑🚒🛵🦆🚛" },
    { id: "mac-d09", q: "Dibújale a {P} el look después de 100 km en descapotable", su: "ritratto", adesivi: "👒🕶️🧣💨🦋🍃" },
    { id: "mac-d10", q: "Dibújale a {P} casco y gafas para sentarse junto a quien conduce mal", su: "ritratto", adesivi: "⛑️🥽🙏🧸" },
    { id: "mac-d11", q: "Dibuja la señal de tránsito inventada a propósito para {P}", su: "scena", adesivi: "⚠️🛑🐢🍕🔺❗" },
    { id: "mac-d12", q: "Dibújale a {P} calcomanías de los sitios visitados, como maleta vieja", su: "ritratto", adesivi: "🗼🏔️🍕🗽🏖️🗿" },
    { id: "mac-d13", q: "Dibuja el animal que {P} llevó de viaje, y dónde se puso", su: "scena", adesivi: "🐱🐢🐔🦜🐹🐰" }
  ],
  chi: [
    { id: "mac-c01", q: "¿Quién de nosotros leería en voz alta cada cartel, hasta los pueblos con nombres más raros?", titolo: "La voz de los carteles" },
    { id: "mac-c02", q: "¿Quién de nosotros haría 300 km con el GPS puesto en un pueblo con el mismo nombre?", titolo: "Turismo al pueblo gemelo" },
    { id: "mac-c03", q: "¿Quién de nosotros cantaría a gritos en el semáforo, con la ventanilla abajo y cero vergüenza?", titolo: "Concierto de semáforo" },
    { id: "mac-c04", q: "¿Quién de nosotros, tras una parada, se subiría sin pensarlo a un auto igual… pero ajeno?", titolo: "Auto equivocado" },
    { id: "mac-c05", q: "¿Quién de nosotros no pegaría ojo en toda la noche para charlar con quien conduce?", titolo: "Compañía de madrugada" },
    { id: "mac-c06", q: "¿Quién de nosotros pondría la misma canción 14 veces seguidas, hasta que le quiten el teléfono?", titolo: "Disco rayado" },
    { id: "mac-c07", q: "¿Quién de nosotros olvidaría dónde estacionó y daría vueltas una hora apretando el control?", titolo: "Caza del bip" },
    { id: "mac-c08", q: "¿Quién de nosotros armaría el plan del viaje con horarios y paradas, al minuto?", titolo: "Horario andante del viaje" },
    { id: "mac-c09", q: "¿Quién de nosotros pasaría el viaje sacando fotos al paisaje, todas movidas?", titolo: "Fotos movidas de autor" },
    { id: "mac-c10", q: "¿Quién de nosotros, viajando en dos autos, perdería al otro en el primer peaje?", titolo: "Adiós en el primer peaje" },
    { id: "mac-c11", q: "¿Quién de nosotros daría tres vueltas a la rotonda antes de elegir la salida?", titolo: "Rotonda infinita" },
    { id: "mac-c12", q: "¿Quién de nosotros repartiría las galletas por todo el auto hasta no quedarse ni una?", titolo: "Corazón de galleta" },
    { id: "mac-c13", q: "¿Quién de nosotros saludaría por la ventanilla a todos los camioneros, como a viejos amigos?", titolo: "Club de fans del camión" },
    { id: "mac-c14", q: "¿Quién de nosotros lograría cargar gasolina, limpiar vidrios y comprar helado en dos minutos?", titolo: "Parada de boxes humana" },
    { id: "mac-c15", q: "¿Quién de nosotros pararía en cada pueblo a comprar queso, hasta que el auto huela a establo?", titolo: "Quesería sobre ruedas" }
  ]
});

SG_CHIDINOI.comuni.push(
  { id: "fin-001", tipo: "missione", q: "la sirena que perdió el ferri" },
  { id: "fin-002", tipo: "missione", q: "el rey de la feria del chorizo" },
  { id: "fin-003", tipo: "missione", q: "el pirata con mareo y su cubeta" },
  { id: "fin-004", tipo: "missione", q: "el vampiro que duerme con la lucecita encendida" },
  { id: "fin-005", tipo: "missione", q: "el superhéroe jubilado en pantuflas" },
  { id: "fin-006", tipo: "missione", q: "el chef de alta cocina que quemó la pasta" },
  { id: "fin-007", tipo: "missione", q: "el astronauta de vacaciones en la playa" },
  { id: "fin-008", tipo: "missione", q: "el vaquero en su caballito mecedor" },
  { id: "fin-009", tipo: "missione", q: "el mago al que se le escapó el conejo" },
  { id: "fin-010", tipo: "missione", q: "la reina del edificio con tubos en el pelo" },
  { id: "fin-011", tipo: "missione", q: "el fantasma que tiende sus sábanas al sol" },
  { id: "fin-012", tipo: "missione", q: "el extraterrestre de excursión en Venecia" },
  { id: "fin-013", tipo: "missione", q: "el gladiador armado con un helado" },
  { id: "fin-014", tipo: "missione", q: "el caballero con armadura de cartón" },
  { id: "fin-015", tipo: "missione", q: "el payaso con zapatos de dos metros" },
  { id: "fin-016", tipo: "missione", q: "la estatua del parque llena de palomas" },
  { id: "fin-017", tipo: "missione", q: "el dinosaurio que anda en bicicleta" },
  { id: "fin-018", tipo: "missione", q: "el campeón olímpico de lanzamiento de chancla" },
  { id: "fin-019", tipo: "missione", q: "el piloto de Fórmula 1 en triciclo" },
  { id: "fin-020", tipo: "missione", q: "el director de orquesta con un cucharón" },
  { id: "fin-021", tipo: "missione", q: "el científico justo después de la explosión" },
  { id: "fin-022", tipo: "missione", q: "el cavernícola que descubre el teléfono" },
  { id: "fin-023", tipo: "missione", q: "la estrella de rock con guitarra en forma de salami" },
  { id: "fin-024", tipo: "missione", q: "el detective con tres lupas" },
  { id: "fin-025", tipo: "missione", q: "el pingüino en la playa en pleno verano" },
  { id: "fin-026", tipo: "missione", q: "el robot oxidado bajo la lluvia" },
  { id: "fin-027", tipo: "missione", q: "el príncipe que quedó mitad rana" },
  { id: "fin-028", tipo: "missione", q: "el leñador con pajaritos en la barba" },
  { id: "fin-029", tipo: "missione", q: "el instructor de esquí en chanclas" },
  { id: "fin-030", tipo: "missione", q: "el monstruo del armario con su mantita" },
  { id: "fin-031", tipo: "missione", q: "el paparazzi disfrazado de arbusto" },
  { id: "fin-032", tipo: "missione", q: "el futbolista que celebra un autogol" },
  { id: "fin-033", tipo: "missione", q: "el león recién salido de la peluquería" },
  { id: "fin-034", tipo: "missione", q: "la bruja que vuela en una aspiradora" },
  { id: "fin-035", tipo: "missione", q: "el heladero con un helado caído en la cabeza" },
  { id: "fin-036", tipo: "missione", q: "el turista con seis cámaras de fotos" },
  { id: "fin-037", tipo: "missione", q: "la estrella de la gala con vestido de plumas" },
  { id: "fin-038", tipo: "missione", q: "el abuelo que es DJ en la discoteca" },
  { id: "fin-039", tipo: "missione", q: "el ninja con cascabeles" },
  { id: "fin-040", tipo: "missione", q: "la princesa que arregla el tractor" },
  { id: "fin-042", tipo: "missione", q: "el gato que acaba de robar el pescado" },
  { id: "fin-043", tipo: "missione", q: "la Mona Lisa haciéndose una selfie" },
  { id: "fin-044", tipo: "missione", q: "el reno de Papá Noel con la nariz apagada" },
  { id: "fin-046", tipo: "missione", q: "el rey de corazones con la corona torcida" },
  { id: "fin-047", tipo: "missione", q: "el caballo que acaba de ganar la gran carrera" },
  { id: "fin-048", tipo: "missione", q: "el influencer con el filtro de gatito atascado" },
  { id: "fin-049", tipo: "missione", q: "el portero que ataja con la cara" },
  { id: "fin-050", tipo: "missione", q: "el bombero que rescata un gato de la lámpara" },
  { id: "fin-051", tipo: "missione", q: "el salvavidas con flotadores en los brazos" },
  { id: "fin-052", tipo: "missione", q: "la abeja reina que llega tarde al trabajo" },
  { id: "fin-053", tipo: "missione", q: "el dragón que solo echa burbujas de jabón" },
  { id: "fin-054", tipo: "missione", q: "el explorador perdido en el supermercado" },
  { id: "fin-055", tipo: "missione", q: "el emperador romano en bata de baño" },
  { id: "fin-056", tipo: "missione", q: "el buzo que halló un tesoro de botones" },
  { id: "fin-057", tipo: "missione", q: "el rey de la parrillada con la parrilla en llamas" },
  { id: "fin-058", tipo: "missione", q: "la mascota del equipo bajo la lluvia" },
  { id: "fin-059", tipo: "missione", q: "el mimo encerrado en su caja invisible" },
  { id: "fin-060", tipo: "missione", q: "el oso que acaba de terminarse la miel" },
  { id: "fin-061", tipo: "missione", q: "la cebra que se equivocó de rayas" },
  { id: "fin-062", tipo: "missione", q: "el vikingo que le tiene miedo al agua" },
  { id: "fin-063", tipo: "missione", q: "el camaleón sentado en el mantel de cuadros" },
  { id: "fin-064", tipo: "missione", q: "la abuela motociclista con casco de flores" },
  { id: "fin-065", tipo: "missione", q: "el genio con la lámpara sin batería" },
  { id: "fin-066", tipo: "missione", q: "el espantapájaros peinado por los cuervos" },
  { id: "fin-067", tipo: "missione", q: "el rey del karaoke con un plátano de micrófono" },
  { id: "fin-068", tipo: "missione", q: "el marinero con tatuajes de corazoncitos" },
  { id: "fin-069", tipo: "missione", q: "el perrito con abriguito y botitas" },
  { id: "fin-070", tipo: "missione", q: "el pizzero que hace girar la pizza en un dedo" },
  { id: "fin-071", tipo: "missione", q: "la adivina con la bola de cristal empañada" },
  { id: "fin-072", tipo: "missione", q: "el cantante de serenatas en el balcón equivocado" },
  { id: "fin-073", tipo: "missione", q: "el capitán de barco en la bañera" },
  { id: "fin-074", tipo: "missione", q: "el tenista con raqueta de espaguetis" },
  { id: "fin-075", tipo: "missione", q: "el hada madrina con el hechizo equivocado" },
  { id: "fin-076", tipo: "missione", q: "el catador oficial de helados" },
  { id: "fin-077", tipo: "missione", q: "la portada de la revista “Tractores Hoy”" },
  { id: "fin-078", tipo: "missione", q: "el búho después de una noche en vela" },
  { id: "fin-079", tipo: "missione", q: "el koala que no quiere bajar del árbol" },
  { id: "fin-080", tipo: "missione", q: "el levantador de pesas con globos" },
  { id: "fin-081", tipo: "missione", q: "el Rey Sol cubierto de bloqueador solar" },
  { id: "fin-082", tipo: "missione", q: "el atleta con una medalla de chocolate" },
  { id: "fin-083", tipo: "missione", q: "el pulpo que hace malabares" },
  { id: "fin-084", tipo: "missione", q: "el dentista de los cocodrilos" },
  { id: "fin-085", tipo: "missione", q: "la vaca premiada en la feria, con su medalla" },
  { id: "fin-086", tipo: "missione", q: "el nadador con gorro y patito de goma" },
  { id: "fin-087", tipo: "missione", q: "el meteorólogo arrastrado por el viento" },
  { id: "fin-088", tipo: "missione", q: "el pescador que sacó una bota" },
  { id: "fin-089", tipo: "missione", q: "el robot de cocina que cobró vida" },
  { id: "fin-090", tipo: "missione", q: "la bola de discoteca de carne y hueso" },
  { id: "fin-091", tipo: "missione", q: "el loro que presenta un programa de tele" },
  { id: "fin-092", tipo: "missione", q: "el camello con maletas en la joroba" },
  { id: "fin-093", tipo: "missione", q: "el panadero con una masa que creció de más" },
  { id: "fin-094", tipo: "missione", q: "el campeón de las escondidas detrás de una farola" },
  { id: "fin-095", tipo: "missione", q: "el pastel de cumpleaños con piernas" },
  { id: "fin-096", tipo: "missione", q: "el domador de pulgas del circo" },
  { id: "fin-097", tipo: "missione", q: "el cartero perseguido por un ganso" },
  { id: "fin-098", tipo: "missione", q: "el ratón de los dientes en patinete eléctrico" },
  { id: "fin-099", tipo: "missione", q: "la gallina que puso un huevo de oro" },
  { id: "fin-100", tipo: "missione", q: "el volcán resfriado" },
  { id: "fin-101", tipo: "missione", q: "la nube de lluvia de mal humor" },
  { id: "fin-102", tipo: "missione", q: "el semáforo que ya no sabe qué color poner" },
  { id: "fin-103", tipo: "missione", q: "el cactus que quiere un abrazo" },
  { id: "fin-104", tipo: "missione", q: "el jinete que llegó al final, pero con estilo" },
  { id: "fin-105", tipo: "missione", q: "una cara pintada con marcadores por un niño de preescolar" },
  { id: "fin-106", tipo: "missione", q: "una persona recién casada, llena de confeti" },
  { id: "fin-107", tipo: "missione", q: "el profe que busca sus gafas (en la cabeza)" },
  { id: "fin-108", tipo: "missione", q: "el fuego artificial que no quiere salir" },
  { id: "fin-109", tipo: "missione", q: "el ogro que hace pan casero" },
  { id: "fin-110", tipo: "missione", q: "el caracol con turbo" },
  { id: "voc-01", tipo: "voce", quando: "tutti", q: "¡Todos de acuerdo! {P}, para nosotros eres un libro abierto." },
  { id: "voc-02", tipo: "voce", quando: "tutti", q: "¡Unanimidad! Ni en Navidad se habían puesto tan de acuerdo." },
  { id: "voc-03", tipo: "voce", quando: "tutti", q: "Todos con la misma carta. Sobre {P} no hay dudas." },
  { id: "voc-04", tipo: "voce", quando: "tutti", q: "Coro perfecto. Si esto fuera Eurovisión, ganaban ustedes." },
  { id: "voc-05", tipo: "voce", quando: "tutti", q: "¡Todos igual! {P}, se te ve venir como calcetines en Navidad." },
  { id: "voc-06", tipo: "voce", quando: "tutti", q: "Acuerdo total. Anoten la fecha: no vuelve a pasar." },
  { id: "voc-07", tipo: "voce", quando: "tutti", q: "Todos de acuerdo. ¿Copiaron o se conocen demasiado?" },
  { id: "voc-08", tipo: "voce", quando: "anarchia", q: "¡Anarquía! Por lo visto, {P} tiene mil caras." },
  { id: "voc-09", tipo: "voce", quando: "anarchia", q: "Nadie coincide con nadie. ¿Seguro que son amigos?" },
  { id: "voc-10", tipo: "voce", quando: "anarchia", q: "Nadie se pone de acuerdo: parece una junta de vecinos." },
  { id: "voc-11", tipo: "voce", quando: "anarchia", q: "Anarquía total. {P}, eres un misterio hasta para ellos." },
  { id: "voc-12", tipo: "voce", quando: "anarchia", q: "Cada quien por su lado. Esta noche arde el chat del grupo." },
  { id: "voc-13", tipo: "voce", quando: "anarchia", q: "¡Qué lío! Aquí hace falta un árbitro con silbato." },
  { id: "voc-14", tipo: "voce", quando: "anarchia", q: "Cero acuerdo. Genial: al menos nadie copió." },
  { id: "voc-15", tipo: "voce", quando: "jolly", q: "¡Lluvia de comodines en la misma carta! Alguien sabía algo." },
  { id: "voc-16", tipo: "voce", quando: "jolly", q: "¡Póker de comodines! Cuánta confianza… o cuánta suerte." },
  { id: "voc-17", tipo: "voce", quando: "jolly", q: "Tantos comodines ahí: sobre {P} están dispuestos a jurarlo." },
  { id: "voc-18", tipo: "voce", quando: "jolly", q: "¡Comodines a chorros! Los puntos vuelan como confeti." },
  { id: "voc-19", tipo: "voce", quando: "jolly", q: "Comodines como ases bajo la manga. ¡Golpe maestro!" },
  { id: "voc-20", tipo: "voce", quando: "jolly", q: "Muchos comodines en la misma carta: esto sí es trabajo en equipo." },
  { id: "voc-21", tipo: "voce", quando: "vuoto", q: "Nadie se atrevió… Sigamos en silencio." },
  { id: "voc-22", tipo: "voce", quando: "vuoto", q: "Hoja en blanco. Arte moderno, dicen." },
  { id: "voc-23", tipo: "voce", quando: "vuoto", q: "Nada de nada. Hoy hasta los lápices están en huelga." },
  { id: "voc-24", tipo: "voce", quando: "vuoto", q: "Cero respuestas. ¿Vieron un fantasma?" },
  { id: "voc-25", tipo: "voce", quando: "vuoto", q: "¡Todos mudos! {P} los dejó sin palabras." },
  { id: "voc-26", tipo: "voce", quando: "vuoto", q: "El vacío. Lo colgamos en un museo y pasamos a otra cosa." },
  { id: "voc-27", tipo: "voce", quando: "sintonia", q: "{P} piensa como ustedes: se conocen desde hace demasiado." },
  { id: "voc-28", tipo: "voce", quando: "sintonia", q: "La misma carta para {P} y para el grupo. Qué armonía." },
  { id: "voc-29", tipo: "voce", quando: "sintonia", q: "{P} también eligió esa. Al menos nadie se ofende." },
  { id: "voc-30", tipo: "voce", quando: "sintonia", q: "{P} coincide con ustedes. ¿Era una confesión?" },
  { id: "voc-31", tipo: "voce", quando: "sintonia", q: "Sintonía perfecta: {P} se conoce de maravilla." },
  { id: "voc-32", tipo: "voce", quando: "sintonia", q: "{P} lo confirma. El grupo siempre tiene razón." },
  { id: "voc-33", tipo: "voce", quando: "sintonia", q: "{P} y ustedes en la misma carta: esto pide una selfie de grupo." },
  { id: "voc-34", tipo: "voce", quando: "solo", q: "{P}, esa elección es solo tuya. ¿Quién te conoce de verdad?" },
  { id: "voc-35", tipo: "voce", quando: "solo", q: "{P} se ve de una forma y el grupo de otra. ¿Lo hablamos?" },
  { id: "voc-36", tipo: "voce", quando: "solo", q: "{P} por un lado y todos los demás por otro. Un clásico." },
  { id: "voc-37", tipo: "voce", quando: "solo", q: "Solo {P} eligió esa. Sus amigos no se lo creen." },
  { id: "voc-38", tipo: "voce", quando: "solo", q: "{P}, te estás contando un cuento muy bonito." },
  { id: "voc-39", tipo: "voce", quando: "solo", q: "Nadie te ve así, {P}. Ni tu mamá." },
  { id: "voc-40", tipo: "voce", quando: "solo", q: "{P} eligió por su cuenta. El misterio continúa." }
);
