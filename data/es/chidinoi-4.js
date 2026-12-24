/* DATI in spagnolo — «Chi di Noi?», file 4
   Stessa forma del file italiano, SPENTO: non lo carica nessuno. Fatto con D:/SG-carte-lingue (24 dic 2026).
   Voci lasciate fuori: docs/spagnolo/ . Cosa serve al gioco per usarlo: docs/giochi/chidinoi.md, docs/giochi/sipero.md */
window.SG_CHIDINOI = window.SG_CHIDINOI || { posti: [], comuni: [] };

SG_CHIDINOI.posti.push({
  id: "calcetto", cod: "cal", nome: "El partido de los jueves", emoji: "⚽",
  adesivi: "⚽🥅🧤👟🏆🧃📣🟨🟥🩹🍕🎽",
  entrata: [
    "Jueves, 21 h, cancha 3. Éramos nueve: menos mal que ahora está {P}.",
    "Armando equipos: {P} ya está en la portería, y no lo pidió.",
    "Luces prendidas, red rota, bolsos en la banca: entra {P}, se juega."
  ],
  immagini: [
    { id: "cal-i01", q: "Falta uno. ¿A qué amigo de último minuto lleva {P} al partido?", carte: [
      { chi: "nonno", faccia: "esulta", piu: { cappello: "coppola" }, t: "Tiene 78 años y juega en mocasines" },
      { chi: "cugino", faccia: "indifferente", piu: { cappello: "cuffie" }, t: "El primo que no suelta los audífonos" },
      { chi: "turista", faccia: "felice", t: "Un turista que pasaba por ahí" },
      { chi: "calciatore", faccia: "furbo", piu: { stampa: "numero" }, t: "Jura que jugó en la cantera" }
    ] },
    { id: "cal-i02", q: "¿Quién arbitra el partido de los jueves de {P}?", carte: [
      { chi: "arbitro", faccia: "arrabbiato", piu: { collo: "fischietto" }, t: "Pita todo, hasta los suspiros" },
      { chi: "nonno", faccia: "sonno", t: "El abuelo de uno: duerme en la banca" },
      { chi: "bimbo", faccia: "furbo", t: "El hijo del portero: va con papá" },
      { chi: "vigile", faccia: "felice", t: "Un policía jubilado: solo multas" }
    ] },
    { id: "cal-i03", q: "En el torneo de bares, el equipo de {P} consigue entrenador. ¿Quién es?", carte: [
      { chi: "allenatore", faccia: "arrabbiato", t: "Grita sin parar, hasta a los suyos" },
      { chi: "nonna", faccia: "felice", piu: { mano: "libro" }, t: "Abuela: jugadas tejidas a crochet" },
      { chi: "mago", faccia: "pensieroso", piu: { cappello: "mago" }, t: "Decide los cambios con el tarot" },
      { chi: "influencer", faccia: "estasi", piu: { mano: "telefono" }, t: "Solo hace directos desde la banca" }
    ] },
    { id: "cal-i04", q: "Penal decisivo en el último minuto. ¿A qué portero tiene que vencer {P}?", carte: [
      { chi: "nonno", faccia: "sonno", t: "Se apoya en el poste y cabecea" },
      { chi: "ballerino", faccia: "linguaccia", t: "Baila en la línea para distraer" },
      { chi: "mago", faccia: "furbo", piu: { occhiali: "monocolo" }, t: "Dice que ya vio el futuro" },
      { chi: "cuoco", faccia: "felice", piu: { mano: "pizza" }, t: "Promete pizza si lo fallas" }
    ] },
    { id: "cal-i05", q: "Pizzería después del partido. ¿Quién se sienta junto a {P}?", carte: [
      { chi: "allenatore", faccia: "pensieroso", t: "Repasa el partido en la servilleta" },
      { chi: "cugino", faccia: "sonno", t: "Se duerme sobre las croquetas" },
      { chi: "calciatore", faccia: "esulta", piu: { mano: "trofeo" }, t: "Cuenta su gol: ya van 14 veces" },
      { chi: "arbitro", faccia: "arrabbiato", t: "El árbitro, todavía ofendido" }
    ] },
    { id: "cal-i06", q: "Llegan a la cancha y está ocupada. ¿Quién está en lugar del equipo de {P}?", carte: [
      { chi: "ballerino", f: "d", faccia: "estasi", t: "Una clase de zumba, con retraso" },
      { chi: "bimbo", faccia: "furbo", piu: { mano: "pallone" }, t: "Niños que retan: quien pierde sale" },
      { chi: "nonno", faccia: "indifferente", t: "Dos abuelos jugando a la petanca" },
      { chi: "scout", faccia: "felice", t: "Los scouts montando sus carpas" }
    ] },
    { id: "cal-i07", q: "Al partido de los jueves llega un hincha solo por {P}. ¿Quién es?", carte: [
      { chi: "mamma", faccia: "esulta", piu: { mano: "bandiera" }, t: "La mamá, con pancarta" },
      { chi: "zia", faccia: "sorpreso", t: "La tía: siempre pregunta quién gana" },
      { chi: "vicino", faccia: "arrabbiato", t: "El vecino, a quejarse de las luces" },
      { chi: "influencer", faccia: "innamorato", piu: { mano: "telefono" }, t: "La influencer: solo sube historias" }
    ] },
    { id: "cal-i08", q: "{P} lleva a un amigo nuevo jurando que es “buenísimo”. ¿Quién entra a la cancha?", carte: [
      { chi: "vichingo", faccia: "arrabbiato", t: "Barre a todos, hasta a los suyos" },
      { chi: "ballerino", faccia: "felice", t: "Hace piruetas, pero nunca patea" },
      { chi: "prof", faccia: "pensieroso", piu: { occhiali: "tondi" }, t: "Explica la física de cada tiro" },
      { chi: "supereroe", faccia: "esulta", t: "Festeja hasta los autogoles" }
    ] },
    { id: "cal-i09", q: "¿Quién administra el club donde {P} juega los jueves?", carte: [
      { chi: "capo", faccia: "indifferente", piu: { mano: "tazza" }, t: "Apaga las luces a las 22:59 en punto" },
      { chi: "bidello", faccia: "sonno", t: "Perdió las llaves de las duchas" },
      { chi: "nonna", faccia: "arrabbiato", t: "Prohíbe los tacos: “¡Mi césped!”" },
      { chi: "cuoco", faccia: "felice", t: "Regala pastelitos a quien gana" }
    ] },
    { id: "cal-i10", q: "Jueves, 20:55. ¿Qué excusa manda {P} al grupo para no ir?", carte: [
      { e: "🐶🎂", t: "Es el cumpleaños del perro" },
      { e: "🧦❓", t: "No encuentra la media izquierda" },
      { e: "👀💬", t: "Ninguna: deja en visto y desaparece" },
      { e: "👵🍝", t: "Cena con la abuela, sin discusión" }
    ] },
    { id: "cal-i11", q: "¿Qué lleva {P} en el bolso del partido, además de los zapatos de fútbol?", carte: [
      { e: "🥪🥪🥪", t: "Tres sándwiches, por si acaso" },
      { e: "🧴🪞", t: "Gel, espejo y peine: luego sale" },
      { e: "🧦🧦", t: "Medias de hace tres partidos" },
      { e: "🧊🩹", t: "Hielo y curitas, por precaución" }
    ] },
    { id: "cal-i12", q: "Los equipos se arman a pares o nones. ¿En qué posición acaba {P}?", carte: [
      { e: "🧤🥅", t: "En la portería, pero sale a regatear" },
      { e: "⚽🏃", t: "Delantera: nunca vuelve atrás" },
      { e: "🧱🛡️", t: "Defensa: frena hasta a los suyos" },
      { e: "📣🪑", t: "En la banca, haciendo de relator" }
    ] },
    { id: "cal-i13", q: "Falta al borde del área, todos gritan. ¿Qué hace {P}?", carte: [
      { e: "🌀😩", t: "Cae y rueda tres veces" },
      { e: "📜⚖️", t: "Recita el reglamento de memoria" },
      { e: "🤝😇", t: "Le da la razón al rival" },
      { e: "📱🎬", t: "Pide VAR en el teléfono de alguien" }
    ] },
    { id: "cal-i14", q: "En la pizzería, después del partido, ¿qué pide {P}?", carte: [
      { e: "🍕🍕", t: "Dos pizzas: “Corrí muchísimo”" },
      { e: "🥗🍟", t: "Ensalada, y roba las papas" },
      { e: "🍟🧀", t: "Frituras “para compartir”" },
      { e: "☕📋", t: "Solo café, y repasa los goles" }
    ] },
    { id: "cal-i15", q: "Golazo de {P} al ángulo, el primero del año. ¿Cómo lo festeja?", carte: [
      { e: "🧎💨", t: "De rodillas hasta el banderín" },
      { e: "👕🙈", t: "Camiseta en la cara: choca el poste" },
      { e: "📞👵", t: "Llama a la abuela desde la cancha" },
      { e: "😐🤷", t: "Nada: “Era fácil”" }
    ] },
    { id: "cal-i16", q: "¿Qué lleva {P} en los pies los jueves por la noche en el césped artificial?", carte: [
      { e: "👟✨", t: "Zapatos nuevos fluo, de ayer" },
      { e: "👟🩹", t: "Zapatos del colegio, con cinta" },
      { e: "🩴😅", t: "Chanclas: olvidó los zapatos" },
      { e: "🧦📏", t: "Medias por encima de las rodillas" }
    ] },
    { id: "cal-i17", q: "Esta vez la pelota la lleva {P}. ¿Qué pelota llega a la cancha?", carte: [
      { e: "⚽🎈", t: "Desinflada: rebota como almohada" },
      { e: "🏐❓", t: "Una de vóley: “Total, es redonda”" },
      { e: "⚽✍️", t: "Autografiada: prohibido patearla" },
      { e: "🛍️⚽", t: "Nueva, todavía con la etiqueta" }
    ] },
    { id: "cal-i18", q: "Termina 12 a 11, pero nadie está seguro del resultado. ¿Qué hace {P}?", carte: [
      { e: "📝🔢", t: "Lo tenía todo anotado en el teléfono" },
      { e: "😤🗣️", t: "Jura que ganó su equipo" },
      { e: "🤝🍕", t: "“Empate, y vamos a comer”" },
      { e: "🔁⚽", t: "Propone desempate, a las 23" }
    ] },
    { id: "cal-i19", q: "Fin del partido: en el vestuario hay una sola ducha. ¿Qué hace {P}?", carte: [
      { e: "🚿🎤", t: "Canta adentro media hora" },
      { e: "🏃💨", t: "Se va sudando y se baña en casa" },
      { e: "🧴🧴🧴", t: "Usa el champú de todos" },
      { e: "🧊😱", t: "Agua helada: grita hasta la cancha" }
    ] },
    { id: "cal-i20", q: "Miércoles por la noche, en el grupo de WhatsApp del partido. ¿Qué manda {P}?", carte: [
      { e: "📋⚽", t: "Las alineaciones, ya decididas" },
      { e: "🎤🕐", t: "Audio de 6 minutos sobre la cancha" },
      { e: "😂🖼️", t: "El meme del partido pasado" },
      { e: "👍", t: "Solo un pulgar, como siempre" }
    ] },
    { id: "cal-i21", q: "¿Qué cara pone {P} al ver que le toca con el primo que nunca pasa la pelota?", carte: [
      { lui: "disgusto", t: "Pide el cambio a los 2 minutos" },
      { lui: "finto", t: "“¡Genial! ¡A jugar en equipo!”" },
      { lui: "furbo", t: "Hará lo mismo, pero mejor" },
      { lui: "sonno", t: "Se va a la portería a descansar" }
    ] },
    { id: "cal-i22", q: "¿Qué cara pone {P} cuando el árbitro pita penal en contra en el último minuto?", carte: [
      { lui: "terrore", t: "No mira: pregunta cómo acabó" },
      { lui: "arrabbiato", t: "Protesta hasta la pizzería" },
      { lui: "indifferente", t: "Ya está pensando en la pizza" },
      { lui: "pensieroso", t: "Estudia adónde pateará el goleador" }
    ] },
    { id: "cal-i23", q: "¿Qué cara pone {P} si a los diez minutos alguien dice: “Portería por turnos: empiezas tú”?", carte: [
      { lui: "triste", t: "Va, como cada jueves desde hace años" },
      { lui: "esulta", t: "Era su sueño: ataja todo" },
      { lui: "furbo", t: "Acepta, y luego sale regateando" },
      { lui: "sorpreso", t: "No sabía que había portería" }
    ] },
    { id: "cal-i24", q: "¿Qué cara pone {P} cuando solo hay cuatro en la cancha y los otros seis “están llegando”?", carte: [
      { lui: "arrabbiato", t: "Escribe al grupo, en mayúsculas" },
      { lui: "felice", t: "Dos contra dos: mejor todavía" },
      { lui: "sonno", t: "Se echa en la banca y espera" },
      { lui: "pensieroso", t: "Organiza un torneo de penales" }
    ] },
    { id: "cal-i25", q: "¿Qué cara pone {P} al verse en el video fallando un gol con la portería vacía?", carte: [
      { lui: "imbarazzo", t: "“Era fuera de juego”, jura" },
      { lui: "linguaccia", t: "Lo pone de foto de perfil" },
      { lui: "triste", t: "Lo mira 40 veces de noche" },
      { lui: "esulta", t: "“¡Pero qué regate antes!”" }
    ] }
  ],
  scrivi: [
    { id: "cal-s01", q: "{P} crea el grupo de WhatsApp del partido. ¿Qué nombre le pone?", riserve: ["Rodillas de Cristal FC","Real Sin Aliento","Atlético Sofá"] },
    { id: "cal-s02", q: "{P} va a la portería y recibe 15 goles. ¿Qué escribe al grupo al terminar?", riserve: ["Red rota: la mitad iban fuera","Los dejé marcar por amistad","Me encandiló el foco número 3"] },
    { id: "cal-s03", q: "El árbitro expulsa a {P}. ¿Qué le grita al salir de la cancha?", riserve: ["El jueves vuelvo, y con abogado","Mi abuela pitaba mejor","¡La pelota es mía: me la llevo!"] },
    { id: "cal-s04", q: "En el grupo del partido, desde hace años, {P} tiene un apodo: “___”", riserve: ["El Muro de Goma","La Banca de Oro","Quien falló el penal de 2019"], voto: "lui" },
    { id: "cal-s05", q: "{P} está en la banca y relata el partido. ¿Qué grita?", riserve: ["¡Disparo! La pelota va a la autopista","¡Insólito: alguien pasó la pelota!","El portero tiene hambre, se nota"] },
    { id: "cal-s06", q: "En la espalda de la camiseta de {P}, en vez del nombre, dice: “___”", riserve: ["Ahora vuelvo","No me la pasen","Ex cantera (quizás)"] },
    { id: "cal-s07", q: "En la pizzería, {P} levanta su vaso de agua y brinda: “Por ___”", riserve: ["quienes hoy no nos dejaron colgados","ese poste que me salvó","el próximo jueves, y mis rodillas"] },
    { id: "cal-s08", q: "Pitido final. {P}, que tocó dos pelotas en una hora, comenta: “___”", riserve: ["Corrí mucho, pero sin pelota","Lo mío fue trabajo táctico","Esas dos pelotas las toqué bien"] },
    { id: "cal-s09", q: "Al final de temporada {P} entrega los premios del grupo. ¿Qué premio inventa?", riserve: ["Mejor caída sin contacto","Bota de oro a la puntualidad","Pelota desinflada a la trayectoria"] },
    { id: "cal-s10", q: "Un rival le hace un caño a {P}. En su bolso, {P} deja una nota: “___”", riserve: ["Te perdoné. Creo.","El jueves que viene, tú y yo","Fue a propósito: te estudiaba"] },
    { id: "cal-s11", q: "La cancha está inundada. ¿Qué propone {P} para jugar igual?", riserve: ["Waterpolo con porterías chicas","Yo llevo el bote, ustedes los remos","Partido con aletas, ¿quién se apunta?"] },
    { id: "cal-s12", q: "El grupo pone notas: {P} saca un 4. Motivo: “___”", riserve: ["Solo le pasó la pelota al árbitro","Gran partido… para el otro equipo","Cuerpo presente, mente en la pizza"] },
    { id: "cal-s13", q: "{P} explica al equipo la táctica secreta de hoy. ¿Cuál es?", riserve: ["Todos a la portería, así no entra","Pásenmela a mí y recen","Hacerlos reír hasta que fallen"] },
    { id: "cal-s14", q: "Tras 20 años de partidos, el grupo le regala a {P} una placa. ¿Qué dice?", riserve: ["Nunca faltó. Casi.","Trajo la pelota. Una vez.","A la leyenda del tercer tiempo"] },
    { id: "cal-s15", q: "{P} se dobla el tobillo (poquitito). ¿Qué escribe en el grupo?", riserve: ["Muchachos, adiós. Fue lindo.","El jueves voy: atajo desde una silla","Necesito un suplente y un cojín"] },
    { id: "cal-s16", q: "Un rival dice que {P} hace demasiadas faltas. {P} contesta: “___”", riserve: ["Son caricias con los tacos","Juego con el corazón, y los codos","Pregúntale al árbitro. Ah, no hay"] },
    { id: "cal-s17", q: "{P} llega al partido como “nuevo fichaje”. ¿Cómo se presenta al grupo?", riserve: ["Hola, solo juego si ganamos","Puesto: interior. ¿Qué es un interior?","Jugué dos años FIFA, nivel pro"], voto: "lui" },
    { id: "cal-s18", q: "Antes del partido, {P} pone su canción en el altavoz. ¿Cómo se llama?", riserve: ["El goleador del jueves (remix)","Noches mágicas en la cancha 3","Pásala, pásala, pásala"] }
  ],
  disegna: [
    { id: "cal-d01", q: "Dibújale a {P} la camiseta de sus sueños para el partido", su: "ritratto", adesivi: "🦄⭐🔥👑🌈" },
    { id: "cal-d02", q: "Dibuja la cancha si la diseñara {P}", su: "scena", adesivi: "🛋️🎢🚽🍦🐊" },
    { id: "cal-d03", q: "Dibújale a {P} las protecciones completas para no lastimarse más", su: "ritratto", adesivi: "⛑️🧽🛡️🧸" },
    { id: "cal-d04", q: "Dibújale a {P} el peinado de crack para la final del torneo", su: "ritratto", adesivi: "⚡✨🌟💈" },
    { id: "cal-d05", q: "Dibuja la banca del equipo de {P}: ¿quién está sentado?", su: "scena", adesivi: "🐶👵🧸🦆🐢" },
    { id: "cal-d06", q: "Dibuja la pelota mágica que querría {P} para no fallar nunca", su: "bianco", adesivi: "✨🧲🌈🎯🪄" },
    { id: "cal-d07", q: "Dibújale a {P} el look de capitán, con brazalete y todo", su: "ritratto", adesivi: "🎖️👑💪🦁" },
    { id: "cal-d08", q: "Dibuja la portería que defiende {P}: ¿qué le puso delante?", su: "scena", adesivi: "🧱🛋️🐊🚧📦" },
    { id: "cal-d09", q: "Dibuja el vestuario después de que pasó {P}", su: "scena", adesivi: "🧦🧴👟🧻💨" },
    { id: "cal-d10", q: "Dibújale a {P} la cara de guerra antes del clásico del jueves", su: "ritratto", adesivi: "⚡🔥😤🎨" },
    { id: "cal-d11", q: "Dibuja a {P} jugando un jueves de invierno, bajo la nieve", su: "scena", adesivi: "❄️🌨️🧣⛄🧤" },
    { id: "cal-d12", q: "Dibújale a {P} el truco para distraer a quien patea el penal", su: "ritratto", adesivi: "🤡👀🌈🦄🎈" },
    { id: "cal-d13", q: "Dibuja la foto del equipo al final del torneo, con {P} en el centro", su: "scena", adesivi: "📸🥇😄🎉" }
  ],
  chi: [
    { id: "cal-c01", q: "¿Quién de nosotros pasaría todo el partido preguntando “¿cómo vamos?” sin saberlo nunca?", titolo: "Marcador perdido" },
    { id: "cal-c02", q: "¿Quién de nosotros, tras un roce mínimo, se quedaría en el suelo esperando una camilla que no existe?", titolo: "Óscar a la mejor caída" },
    { id: "cal-c03", q: "¿Quién de nosotros llevaría las estadísticas de cada jugador en una hoja de Excel, con gráficos?", titolo: "DT de la hoja de Excel" },
    { id: "cal-c04", q: "¿Quién de nosotros llegaría una hora antes a calentar, mientras los demás siguen cenando?", titolo: "Calentamiento eterno" },
    { id: "cal-c05", q: "¿Quién de nosotros llevaría la botella con su nombre y la defendería como un trofeo?", titolo: "Custodia de la botella" },
    { id: "cal-c06", q: "¿Quién de nosotros juntaría al final todos los chalecos sudados y se los llevaría a lavar a casa?", titolo: "Lavandería con amor" },
    { id: "cal-c07", q: "¿Quién de nosotros se ofrecería a atajar cada jueves, solo para no correr?", titolo: "Portería por pereza" },
    { id: "cal-c08", q: "¿Quién de nosotros repetiría en la pizzería cada jugada con los saleros y las botellas?", titolo: "Repetición con saleros" },
    { id: "cal-c09", q: "¿Quién de nosotros lograría protestar una falta hasta en un partido sin árbitro?", titolo: "Reclamo al viento" },
    { id: "cal-c10", q: "¿Quién de nosotros iría con la camiseta de su ídolo, nombre y número, y fallaría todos los pases?", titolo: "Crack solo de camiseta" },
    { id: "cal-c12", q: "¿Quién de nosotros patearía tan fuerte que la pelota caería en la cancha de tenis, por tercera vez?", titolo: "Cañonazo sin puntería" },
    { id: "cal-c13", q: "¿Quién de nosotros reservaría la cancha para otro día y dejaría a todos ante la reja cerrada?", titolo: "Genio del desastre" },
    { id: "cal-c14", q: "¿Quién de nosotros, a los 45, seguiría jugando y jurando “una temporada más y me retiro”?", titolo: "La última temporada (bis)" }
  ]
});

SG_CHIDINOI.posti.push({
  id: "sabato", cod: "sab", nome: "El sábado por la noche", emoji: "🪩",
  adesivi: "🪩🕺💃🎧🕶️💄👟🧥🍕🚕📱✨",
  entrata: [
    "Sábado, 23 h. Tres horas decidiendo adónde ir: ahora le toca a {P}.",
    "Fila en la puerta, música a todo volumen: {P} lo espera desde el martes.",
    "Pizzería abierta hasta las 4 y pista llena: hoy la noche es de {P}."
  ],
  immagini: [
    { id: "sab-i01", q: "¿Quién es el portero que decide si {P} entra o no?", carte: [
      { chi: "buttafuori", faccia: "indifferente", t: "Mudo. Quiere la contraseña" },
      { chi: "nonna", faccia: "furbo", piu: { occhiali: "sole" }, t: "Solo deja pasar a quien saluda bien" },
      { chi: "prof", faccia: "pensieroso", piu: { occhiali: "tondi" }, t: "Hace una pregunta de historia" },
      { chi: "buttafuori", f: "d", faccia: "felice", t: "Se ríe de todo y luego dice que no" }
    ] },
    { id: "sab-i02", q: "¿Quién es el DJ del local donde acaba {P} esta noche?", carte: [
      { chi: "dj", faccia: "estasi", t: "Solo temas de dibujos animados" },
      { chi: "nonno", faccia: "felice", piu: { cappello: "cuffie" }, t: "Solo boleros, pero remezclados" },
      { chi: "dj", f: "d", faccia: "sonno", t: "La misma canción hace 40 minutos" },
      { chi: "cugino", faccia: "furbo", t: "El primo: ignora todos los pedidos" }
    ] },
    { id: "sab-i03", q: "En la puerta, ¿quién entra con {P} y se roba toda la escena?", carte: [
      { chi: "re", faccia: "furbo", t: "Con corona: todos se inclinan" },
      { chi: "calciatore", faccia: "esulta", t: "Un futbolista: todos quieren foto" },
      { chi: "nonna", faccia: "estasi", piu: { occhiali: "stelle" }, t: "Una abuela que va directo a la pista" },
      { chi: "cowboy", faccia: "felice", t: "Un vaquero: “¿Se baila country?”" }
    ] },
    { id: "sab-i04", q: "En la fila para entrar, ¿a quién tiene delante {P}?", carte: [
      { chi: "prof", f: "d", faccia: "sorpreso", t: "La profe de matemáticas del colegio" },
      { chi: "mamma", faccia: "estasi", piu: { occhiali: "stelle" }, t: "La mamá: hoy también sale ella" },
      { chi: "capo", faccia: "imbarazzo", t: "El jefe, vestido de los 80" },
      { chi: "vicino", faccia: "arrabbiato", t: "El vecino que odia el ruido" }
    ] },
    { id: "sab-i05", q: "A las 3 hay una sola pizzería abierta y entra {P}. ¿Quién la atiende?", carte: [
      { chi: "cameriere", faccia: "sonno", t: "Duerme de pie y reparte al azar" },
      { chi: "cuoco", faccia: "estasi", t: "El pizzero que canta ópera" },
      { chi: "nonna", faccia: "arrabbiato", t: "Abuela: “¡A esta hora se duerme!”" },
      { chi: "mago", faccia: "furbo", piu: { cappello: "mago" }, t: "Hace desaparecer media pizza" }
    ] },
    { id: "sab-i06", q: "En la pista, ¿quién se pone a bailar justo al lado de {P}?", carte: [
      { chi: "ballerino", faccia: "estasi", t: "Hace un split cada dos minutos" },
      { chi: "zio", faccia: "esulta", piu: { cappello: "borsalino" }, t: "El tío, que solo baila twist" },
      { chi: "turista", faccia: "felice", t: "Turista: pide clases de baile" },
      { chi: "supereroe", faccia: "furbo", t: "Vestido de superhéroe, porque sí" }
    ] },
    { id: "sab-i07", q: "¿Quién hace de “mamá” del grupo de {P} toda la noche?", carte: [
      { chi: "mamma", faccia: "arrabbiato", t: "Cuenta a todos cada diez minutos" },
      { chi: "infermiere", faccia: "pensieroso", t: "Trae curitas, agua y caramelos" },
      { chi: "vigile", faccia: "furbo", piu: { collo: "fischietto" }, t: "Silba cuando alguien se pierde" },
      { chi: "nonna", faccia: "sonno", t: "A medianoche ya quiere irse" }
    ] },
    { id: "sab-i08", q: "Fin de la noche, {P} va por su abrigo. ¿Quién está en el guardarropa?", carte: [
      { chi: "elegante", faccia: "finto", t: "Devuelve el abrigo de otro" },
      { chi: "bidello", faccia: "sonno", t: "Duerme sobre los abrigos de todos" },
      { chi: "mago", faccia: "furbo", piu: { cappello: "mago" }, t: "“¿Abrigo? ¿Qué abrigo?”" },
      { chi: "nonna", faccia: "felice", t: "Hasta planchó el abrigo" }
    ] },
    { id: "sab-i09", q: "Al volver a las 4 de puntillas, ¿quién espera a {P} en la cocina?", carte: [
      { chi: "mamma", faccia: "arrabbiato", piu: { mano: "tazza" }, t: "La mamá, con el reloj en la mano" },
      { chi: "papa", faccia: "sonno", t: "Papá, dormido en la silla" },
      { chi: "nonna", faccia: "felice", t: "La abuela: “¿Te hago dos huevos?”" },
      { chi: "cugino", faccia: "furbo", t: "El primo: “Me callo por una pizza”" }
    ] },
    { id: "sab-i10", q: "Sábado, 22 h: el grupo no sabe adónde ir. ¿Qué propone {P}?", carte: [
      { e: "🎳🌭", t: "Bolos, como en 2015" },
      { e: "🛋️🍿", t: "Todos a su casa: película y sofá" },
      { e: "🪩🚗", t: "Una disco a dos horas de viaje" },
      { e: "🤷⏳", t: "Nada: “Me da igual”" }
    ] },
    { id: "sab-i11", q: "Frente al espejo, 21 h. ¿Cuánto tarda {P} en arreglarse?", carte: [
      { e: "⏱️🚀", t: "4 minutos, ducha incluida" },
      { e: "👔👕👗", t: "Dos horas: se cambia seis veces" },
      { e: "📞👀", t: "Videollama a todos: “¿Cómo voy?”" },
      { e: "🧥🔁", t: "Sale con lo de ayer" }
    ] },
    { id: "sab-i12", q: "Nada más entrar al local, ¿qué hace {P} primero?", carte: [
      { e: "🕺💨", t: "Directo a la pista, con el abrigo" },
      { e: "🔋🔌", t: "Busca un enchufe para el teléfono" },
      { e: "🚻⏳", t: "La fila del baño: 40 minutos" },
      { e: "🛋️😌", t: "Encuentra un sofá y no se mueve" }
    ] },
    { id: "sab-i13", q: "El portero mira a {P} y dice: “Con esos zapatos, no”. ¿Qué hace {P}?", carte: [
      { e: "👟🔄", t: "Cambia de zapatos con un amigo" },
      { e: "🗣️📜", t: "Discute 20 minutos sobre moda" },
      { e: "🍕🏃", t: "Se va a la pizzería, feliz" },
      { e: "🏠👞", t: "Va a casa a cambiarse: una hora" }
    ] },
    { id: "sab-i14", q: "Suena el hit del verano. ¿Qué hace {P} en la pista?", carte: [
      { e: "🕺🔥", t: "Se sabe toda la coreografía" },
      { e: "🙈📱", t: "Se esconde detrás del teléfono" },
      { e: "🎤😱", t: "Canta, con letra inventada" },
      { e: "🪑😒", t: "No se levanta: “Qué pesadez”" }
    ] },
    { id: "sab-i15", q: "Pizzería a las 3: el grupo está muy cansado para elegir. ¿Qué hace {P}?", carte: [
      { e: "🍕✋", t: "Pide por todos, sin preguntar" },
      { e: "📋🗣️", t: "Lee el menú en voz alta, entero" },
      { e: "😴🍕", t: "Se duerme con la porción en la mano" },
      { e: "☝️🍕", t: "Lo echa a suertes, como de niños" }
    ] },
    { id: "sab-i16", q: "A la vuelta conduce {P}. ¿Cómo es el viaje a casa?", carte: [
      { e: "🎶🔊", t: "Karaoke a todo volumen" },
      { e: "🐢🛣️", t: "A 40 por hora, “por precaución”" },
      { e: "📍🌀", t: "Se equivoca de camino tres veces" },
      { e: "🚕🗺️", t: "Deja a todos: llega a las 6" }
    ] },
    { id: "sab-i17", q: "Domingo por la mañana, ¿qué hay en el teléfono de {P}?", carte: [
      { e: "🤳🤳🤳", t: "312 selfies, todas iguales" },
      { e: "🎥🪩", t: "Un video de 10 minutos: solo luces" },
      { e: "📞👵", t: "Una llamada de una hora a la abuela" },
      { e: "🗒️✍️", t: "Nota: “Gran noche, repetir”" }
    ] },
    { id: "sab-i18", q: "Hora de volver. ¿Qué perdió {P} durante la noche?", carte: [
      { e: "🔑❓", t: "Las llaves (estaban en el bolsillo)" },
      { e: "🧥👻", t: "El abrigo: aparece en diciembre" },
      { e: "🧣❓", t: "La bufanda, por tercera vez" },
      { e: "👟❓", t: "Un zapato. Nadie sabe cómo" }
    ] },
    { id: "sab-i19", q: "El fotógrafo del local va a sacar la foto. ¿Cómo posa {P}?", carte: [
      { e: "✌️😎", t: "La señal de paz, la de siempre" },
      { e: "😗📸", t: "La boquita de influencer" },
      { e: "🙈✋", t: "Mano delante: “¡Fotos no!”" },
      { e: "🤸✨", t: "Salta y cae encima del fotógrafo" }
    ] },
    { id: "sab-i20", q: "Son las 6 de la mañana. ¿Dónde está {P}?", carte: [
      { e: "🌅🏖️", t: "En el mar, viendo el amanecer" },
      { e: "🛏️😴", t: "En la cama desde la 1:30: qué paz" },
      { e: "🚌❓", t: "Primer autobús, parada equivocada" },
      { e: "🪩🧹", t: "Aún en la pista: ayuda a limpiar" }
    ] },
    { id: "sab-i21", q: "¿Qué cara pone {P} cuando recibe el quinto pisotón de la misma persona en la pista?", carte: [
      { lui: "arrabbiato", t: "Le devuelve el pisotón, a compás" },
      { lui: "finto", t: "“¡Tranqui!”, apretando los dientes" },
      { lui: "terrore", t: "Ya baila de puntillas" },
      { lui: "esulta", t: "Lo convierte en un paso de baile" }
    ] },
    { id: "sab-i22", q: "¿Qué cara pone {P} cuando el DJ pone su canción favorita… en un remix de 12 minutos?", carte: [
      { lui: "estasi", t: "Baila los 12 minutos enteros" },
      { lui: "disgusto", t: "Le pide la original al DJ" },
      { lui: "sonno", t: "En el minuto 8 se sienta" },
      { lui: "sorpreso", t: "No la reconoce y baila igual" }
    ] },
    { id: "sab-i23", q: "¿Qué cara pone {P} cuando ve al otro día las fotos de la noche que subieron sus amigos?", carte: [
      { lui: "imbarazzo", t: "Ojos cerrados en las 40" },
      { lui: "esulta", t: "Las comparte todas, con corazones" },
      { lui: "arrabbiato", t: "Pide que las borren, una por una" },
      { lui: "innamorato", t: "Se ve tan bien: foto de perfil" }
    ] },
    { id: "sab-i24", q: "¿Qué cara pone {P} si a la 1 de la madrugada dicen: “Va, ahora a bailar”?", carte: [
      { lui: "sonno", t: "En su cabeza ya tenía el pijama" },
      { lui: "esulta", t: "Por fin: lo esperaba desde las 8" },
      { lui: "finto", t: "“¡Claro!” Y pide un taxi a casa" },
      { lui: "pensieroso", t: "Calcula cuántas horas puede dormir" }
    ] },
    { id: "sab-i25", q: "¿Qué cara pone {P} cuando llegan al local elegido y está la persiana bajada?", carte: [
      { lui: "imbarazzo", t: "“En internet decía abierto…”" },
      { lui: "furbo", t: "Ya tiene un plan B y un plan C" },
      { lui: "linguaccia", t: "“¡Pizza y paseo, vamos!”" },
      { lui: "triste", t: "Se sienta en la acera, tan elegante" }
    ] }
  ],
  scrivi: [
    { id: "sab-s01", q: "El portero pregunta: “¿Están en la lista?”. {P} contesta: “___”", riserve: ["Claro, en la letra P","En la lista del súper, sí","Mi primo es el DJ… creo"] },
    { id: "sab-s02", q: "A las 4, frente al espejo del baño del local, {P} se mira y se dice: “___”", riserve: ["Eres leyenda. Ahora, a la cama","Mañana no salgo. Lo juro, como siempre","¿Quién te peinó? Ah, el viento"] },
    { id: "sab-s03", q: "La nota que {P} deja en el refrigerador antes de salir dice: “___”", riserve: ["Vuelvo pronto. Pronto tipo mañana","No me esperen, pero dejen la luz","Si llaman, estoy estudiando"] },
    { id: "sab-s04", q: "{P} le pide una canción al DJ. ¿Qué escribe en el papelito?", riserve: ["La que hace tu-tu-tu, esa","Una lenta, que necesito descansar","La de Los Pitufos, por favor"] },
    { id: "sab-s05", q: "El DJ pregunta: “¿Quién celebra algo hoy?”. {P} levanta la mano y grita: “___”", riserve: ["¡Yo! Es mi santo, creo","¡Celebro que encontré estacionamiento!","Mi primo, que no vino"] },
    { id: "sab-s06", q: "Si {P} abriera su propia discoteca, ¿cómo la llamaría?", riserve: ["El Sofá","Medianoche y Media Pizza","Mi Casa (Entra Quien Saluda)"], voto: "lui" },
    { id: "sab-s07", q: "En la pista, {P} inventa un paso nuevo. ¿Cómo se llama?", riserve: ["El Lavaplatos","La Gallina Eléctrica","El Dónde Están Mis Llaves"] },
    { id: "sab-s08", q: "En la barra, {P} pide una naranjada como si fuera lo más elegante del mundo: “___”", riserve: ["Naranjada. Agitada, no revuelta","Con hielo, sombrillita y dignidad","La de siempre, con su limón"] },
    { id: "sab-s09", q: "{P} lleva una hora haciendo fila. ¿Qué escribe en el grupo?", riserve: ["Ya hice amistad con toda la fila","Aquí afuera está mejor que adentro","Me adelantaron dos abuelas"] },
    { id: "sab-s10", q: "El local le regala a {P} la tarjeta VIP. ¿Qué dice debajo del nombre?", riserve: ["Prohibido hacer el trenecito","Entrada libre, salida con dificultad","Socio de honor del sofá"] },
    { id: "sab-s11", q: "Música fortísima: {P} le grita algo al oído a un amigo. El amigo entiende: “___”", riserve: ["¿Tienes un gato en el bolsillo?","¿Tu tío es piloto?","¿Mañana vamos al súper?"] },
    { id: "sab-s12", q: "A la salida, {P} intenta convencer al taxista de llevar a seis personas: “___”", riserve: ["Le invito la pizza de las 3","Dos de nosotros somos bajitos, lo juro","Dos viajes: el segundo gratis"] },
    { id: "sab-s13", q: "Domingo, 14 h. {P} despierta y escribe en el grupo. ¿Qué?", riserve: ["¿Alguien vio mi voz?","¿Repetimos esta noche?","¿Por qué tengo un menú en el bolsillo?"] },
    { id: "sab-s14", q: "{P} nunca baila. ¿Cuál es su excusa de esta noche?", riserve: ["Guardo energía para la pizza","Yo bailo por dentro, no se ve","Zapatos nuevos: se arruinan"], voto: "lui" },
    { id: "sab-s15", q: "{P} organiza la salida. El mensaje de invitación dice: “___”", riserve: ["Ropa cómoda: se camina mucho","Nos vemos a las 22, salimos 23:40","Quien diga “a ver” se queda en casa"] },
    { id: "sab-s16", q: "Para no perderse en la pista, {P} alza un cartel. ¿Qué dice?", riserve: ["Sí, soy yo quien baila así","Taxi a las 3: apúntense aquí","Sigan el olor a pizza"] },
    { id: "sab-s17", q: "{P} entra a la pista y anuncia: “Chicos, ___”", riserve: ["atrás, que necesito espacio","hagan ronda, voy a hacer el paso","¿alguien me cuida el abrigo?"] },
    { id: "sab-s18", q: "Al otro día, {P} halla en el bolsillo una nota que se escribió a las 3: “___”", riserve: ["Recuerda: nunca más el hit","Prometiste al DJ que volvías","El abrigo no es tuyo. Devuélvelo"] }
  ],
  disegna: [
    { id: "sab-d01", q: "Dibújale a {P} el look para salir el sábado por la noche", su: "ritratto", adesivi: "🎩👑💎🌟🧣" },
    { id: "sab-d02", q: "Dibuja la discoteca de los sueños de {P}", su: "scena", adesivi: "🎢🛋️🐬🍦🎠" },
    { id: "sab-d03", q: "Dibuja lo que lleva {P} en bolsillos y bolso el sábado por la noche", su: "bianco", adesivi: "🔋🍬🧴🩹🔑🍫" },
    { id: "sab-d04", q: "Dibújale a {P} lo que queda de su look a las 4 de la mañana", su: "ritratto", adesivi: "🧦🌀💤🍕🩹" },
    { id: "sab-d05", q: "Dibuja la pizza “{P}” del menú nocturno, con sus ingredientes", su: "bianco", adesivi: "🍍🍫🌭🥚🍓🍟" },
    { id: "sab-d06", q: "Dibuja el sofá conquistado por {P}, decorado para toda la noche", su: "scena", adesivi: "🛋️🍕🧸🔌🪴" },
    { id: "sab-d07", q: "Dibújale a {P} el uniforme para vigilar la puerta y decidir quién entra", su: "ritratto", adesivi: "🕶️📋🎧🦺" },
    { id: "sab-d08", q: "Dibújale a {P} los sellos y pulseras de todos los locales de la noche", su: "ritratto", adesivi: "🎟️⭐🌙🔖💜" },
    { id: "sab-d09", q: "Dibuja la alfombra roja que merece {P} al entrar", su: "scena", adesivi: "🌹📸👑🎺🎈" },
    { id: "sab-d10", q: "Dibújale a {P} el abrigo perfecto para no pasar frío en la fila", su: "ritratto", adesivi: "🧣🧤🔥🧸☕" },
    { id: "sab-d11", q: "Dibuja la mesa de mezclas si el DJ fuera {P}", su: "scena", adesivi: "🎹🔊🦆🍕🎺" },
    { id: "sab-d12", q: "Dibújale a {P} el maquillaje fluo para la noche neón", su: "ritratto", adesivi: "⚡🌈💚💖⭐" },
    { id: "sab-d13", q: "Dibuja el camino a casa de {P} a las 4 de la mañana", su: "scena", adesivi: "🌙🐈🏠🦉💡" }
  ],
  chi: [
    { id: "sab-c01", q: "¿Quién de nosotros pasaría la noche diciendo “vamos a otro lado” sin ir nunca?", titolo: "GPS sin destino" },
    { id: "sab-c02", q: "¿Quién de nosotros haría buenas migas con el portero y saldría con su número de teléfono?", titolo: "Contacto en la puerta" },
    { id: "sab-c03", q: "¿Quién de nosotros se desataría en medio de la pista a las 23:30, sin nadie todavía?", titolo: "Estrenando la pista" },
    { id: "sab-c04", q: "¿Quién de nosotros pasaría media noche charlando con quien atiende el guardarropa?", titolo: "Guardarropa para siempre" },
    { id: "sab-c05", q: "¿Quién de nosotros se sacaría siempre foto con el DJ, aun sin saber cómo se llama?", titolo: "Fan de cualquier DJ" },
    { id: "sab-c06", q: "¿Quién de nosotros conduciría siempre y llevaría a todos, hasta a quien vive en la otra punta?", titolo: "Taxi del cariño" },
    { id: "sab-c07", q: "¿Quién de nosotros lograría dormirse en un sofá con la música a todo volumen?", titolo: "Nana de altavoz" },
    { id: "sab-c08", q: "¿Quién de nosotros se sabría todas las coreografías de fiesta, hasta las de 2006?", titolo: "Archivo de bailes" },
    { id: "sab-c09", q: "¿Quién de nosotros llegaría de gala y descubriría que era fiesta de disfraces?", titolo: "Elegancia en carnaval" },
    { id: "sab-c10", q: "¿Quién de nosotros, en la pizzería de las 3, acabaría en la cocina haciendo pizzas?", titolo: "Doctorado en pizza" },
    { id: "sab-c11", q: "¿Quién de nosotros, volviendo a las 4 de puntillas, tiraría el paragüero y despertaría al edificio?", titolo: "Ninja del paragüero" },
    { id: "sab-c12", q: "¿Quién de nosotros haría una hora de fila y, en la puerta, decidiría irse a comer?", titolo: "Arrepentimiento en la puerta" },
    { id: "sab-c14", q: "¿Quién de nosotros perdería al grupo a las 23 y no lo hallaría hasta la pizzería de las 3?", titolo: "Brújula rota en la pista" }
  ]
});

SG_CHIDINOI.posti.push({
  id: "ufficio", cod: "uff", nome: "En la oficina", emoji: "💼",
  adesivi: "💻🖨️📎☕🪴📁🗂️🖊️📞🍩🕰️🪑",
  entrata: [
    "Lunes, 9:02. {P} marca la entrada y ya sueña con el viernes.",
    "La reunión de las 10 pasó a las 12. {P} está en la sala desde las 9.",
    "La impresora parpadea, la cafetera gruñe: llegó {P}."
  ],
  immagini: [
    { id: "uff-i01", q: "¿Quién es el jefe de {P}?", carte: [
      { chi: "capo", faccia: "furbo", piu: { mano: "tazza" }, t: "Reunión el viernes a las 18:55" },
      { chi: "capo", f: "d", faccia: "estasi", t: "Dice “sinergia” en cada frase" },
      { chi: "nonno", faccia: "sonno", piu: { cappello: "coppola" }, t: "El fundador: está desde 1968" },
      { chi: "influencer", faccia: "felice", piu: { mano: "telefono" }, t: "Hace las reuniones caminando" }
    ] },
    { id: "uff-i02", q: "¿Quién se sienta al lado de {P} en la oficina?", carte: [
      { chi: "impiegato", faccia: "pensieroso", t: "Mastica manzanas todo el día" },
      { chi: "impiegato", f: "d", faccia: "estasi", piu: { mano: "telefono" }, t: "600 fotos de vacaciones, una por una" },
      { chi: "cantante", faccia: "esulta", t: "Canturrea con audífonos, fortísimo" },
      { chi: "vicino", faccia: "indifferente", piu: { animale: "gatto" }, t: "Trae al gato “solo por hoy”" }
    ] },
    { id: "uff-i03", q: "En la máquina de café, ¿quién atrapa a {P} cada mañana?", carte: [
      { chi: "impiegato", faccia: "estasi", t: "Cuenta todo el partido de ayer" },
      { chi: "zia", faccia: "furbo", t: "Sabe todos los chismes del piso" },
      { chi: "bidello", faccia: "sonno", t: "Bosteza, y tú también" },
      { chi: "prof", faccia: "pensieroso", piu: { occhiali: "tondi" }, t: "Explica cómo es el café de verdad" }
    ] },
    { id: "uff-i04", q: "En la cena de empresa, ¿quién retiene a {P} charlando hasta la una?", carte: [
      { chi: "capo", faccia: "felice", t: "El jefe: solo habla de trabajo" },
      { chi: "elegante", faccia: "finto", t: "Alguien nunca visto: “¿Yo? 3er piso”" },
      { chi: "clown", faccia: "esulta", t: "Juegos con servilletas, por horas" },
      { chi: "nonna", faccia: "felice", t: "La abuela de un colega, de sorpresa" }
    ] },
    { id: "uff-i05", q: "La impresora se atasca con el documento urgente de {P}. ¿Quién viene a arreglarla?", carte: [
      { chi: "meccanico", faccia: "pensieroso", t: "Desarma todo y le sobra una pieza" },
      { chi: "mago", faccia: "furbo", piu: { cappello: "mago" }, t: "Apaga y enciende. Aplausos" },
      { chi: "impiegato", faccia: "arrabbiato", t: "Le da un golpe en el costado" },
      { chi: "nonno", faccia: "sorpreso", t: "El jubilado: “En el 98 andaba”" }
    ] },
    { id: "uff-i06", q: "Videollamada con toda la empresa: ¿quién aparece detrás de {P}?", carte: [
      { chi: "mamma", faccia: "felice", piu: { mano: "tazza" }, t: "La mamá: “¿Quieres café, amor?”" },
      { chi: "bimbo", faccia: "linguaccia", t: "El hermanito haciendo muecas" },
      { chi: "vicino", faccia: "sorpreso", t: "El vecino, que entra sin tocar" },
      { chi: "corriere", faccia: "felice", t: "El repartidor, ya en la sala" }
    ] },
    { id: "uff-i07", q: "El jefe le encarga a {P} el nuevo practicante. ¿Quién es?", carte: [
      { chi: "bimbo", faccia: "furbo", t: "Explica Excel a todos, hasta al jefe" },
      { chi: "nonno", faccia: "felice", t: "Tiene 70 años: “Empiezo de cero”" },
      { chi: "influencer", faccia: "innamorato", piu: { mano: "telefono" }, t: "Graba historias en cada escritorio" },
      { chi: "vichingo", faccia: "esulta", t: "Entusiasta: grita “¡Sí!” a todo" }
    ] },
    { id: "uff-i08", q: "¿Quién organiza el amigo secreto de la oficina de {P}?", carte: [
      { chi: "babbo", faccia: "esulta", t: "Va de Papá Noel desde noviembre" },
      { chi: "capo", faccia: "furbo", t: "El jefe: solo valen clips y lápices" },
      { chi: "impiegato", f: "d", faccia: "pensieroso", piu: { mano: "libro" }, t: "Escribió 4 páginas de reglas" },
      { chi: "animatore", faccia: "estasi", piu: { collo: "fischietto" }, t: "Juegos en grupo, obligatorios" }
    ] },
    { id: "uff-i09", q: "{P} debe recibir al cliente más importante del año. ¿Quién es?", carte: [
      { chi: "re", faccia: "indifferente", t: "Quiere café, pero “no ese”" },
      { chi: "cowboy", faccia: "furbo", t: "Botas sobre la mesa de reuniones" },
      { chi: "turista", faccia: "felice", t: "Se equivocó de oficina y se queda" },
      { chi: "elegante", faccia: "sonno", t: "Duerme durante la presentación" }
    ] },
    { id: "uff-i10", q: "{P} calienta su almuerzo en el microondas de la oficina. ¿Qué hay en el táper?", carte: [
      { e: "🐟🔥", t: "Pescado: evacuado todo el piso" },
      { e: "🍝🍝", t: "Sobras del domingo, para 4" },
      { e: "🥗🍪", t: "Ensalada… y las galletas ajenas" },
      { e: "🍲👵", t: "El guiso de la abuela: 2 kilos" }
    ] },
    { id: "uff-i11", q: "{P} pulsa “Responder a todos” sin querer: el correo llega a 400 colegas. ¿Qué decía?", carte: [
      { e: "🛒📝", t: "La lista del súper: “cebollas”" },
      { e: "😴💬", t: "“¿Cuándo acaba esta reunión?”" },
      { e: "❤️😘", t: "“Hola amor, ¿pizza hoy?”" },
      { e: "🐱📸", t: "Veinte fotos de su gato" }
    ] },
    { id: "uff-i12", q: "Reunión de dos horas, nadie escucha. ¿Qué hace {P} a escondidas?", carte: [
      { e: "📱👟", t: "Busca zapatos online hace una hora" },
      { e: "✏️🐱", t: "Dibuja gatos en la libreta" },
      { e: "🗺️✈️", t: "Planea las vacaciones de 2031" },
      { e: "📝⭐", t: "Toma apuntes. De verdad. Todos" }
    ] },
    { id: "uff-i13", q: "Viernes, 17:59. ¿Qué está haciendo {P}?", carte: [
      { e: "🏃💨", t: "Lleva 2 minutos en el ascensor" },
      { e: "💻🔥", t: "Abre ahora el correo más urgente" },
      { e: "🧥⏳", t: "Con el abrigo puesto hace rato" },
      { e: "👋💬", t: "Ronda de despedidas: 40 minutos" }
    ] },
    { id: "uff-i14", q: "{P} trabaja desde casa. ¿Qué lleva puesto en la videollamada?", carte: [
      { e: "👔🩳", t: "Camisa arriba, pijama abajo" },
      { e: "🛁🧖", t: "Bata y toalla en la cabeza" },
      { e: "🎩👞", t: "Traje de gala, con zapatos" },
      { e: "📷🚫", t: "Nada: “Tengo la cámara rota”" }
    ] },
    { id: "uff-i15", q: "{P} se toma “cinco minutos” de pausa. ¿Dónde está media hora después?", carte: [
      { e: "🌳🚶", t: "Da la vuelta a la manzana, dos veces" },
      { e: "🐦🌤️", t: "En la terraza mirando palomas" },
      { e: "🚽📱", t: "En el baño, acabando una serie" },
      { e: "🛋️😴", t: "En el sofá de la recepción" }
    ] },
    { id: "uff-i16", q: "En la cena de empresa arranca el karaoke. ¿Qué hace {P}?", carte: [
      { e: "🎤🔥", t: "Agarra el micrófono y no lo suelta" },
      { e: "🙈🪴", t: "Se esconde detrás de una planta" },
      { e: "🎶👔", t: "Dúo de amor con el jefe" },
      { e: "📱🎥", t: "Graba a todos para el grupo" }
    ] },
    { id: "uff-i17", q: "El aire acondicionado de la oficina está a 18 grados, en pleno verano. ¿Qué hace {P}?", carte: [
      { e: "🧣🧤", t: "Bufanda y guantes de lana" },
      { e: "🕵️🌡️", t: "Sube la temperatura a escondidas" },
      { e: "📜✍️", t: "Junta firmas para apagarlo" },
      { e: "👕😎", t: "Está de maravilla, en manga corta" }
    ] },
    { id: "uff-i18", q: "El jefe pregunta a todo el piso: “¿Quién agarró mi taza?”. ¿Qué hace {P}?", carte: [
      { e: "😇☕", t: "Está bebiendo de ella, con calma" },
      { e: "🕵️🔍", t: "Interroga a todos los colegas" },
      { e: "🎁☕", t: "Le regala una con forma de gato" },
      { e: "🤐👀", t: "Sabe quién fue y no dice nada" }
    ] },
    { id: "uff-i19", q: "La credencial de {P} no funciona en la entrada. ¿Qué hace?", carte: [
      { e: "🔁😤", t: "La pasa 40 veces, más fuerte" },
      { e: "🤝🚪", t: "Entra pegado a un colega" },
      { e: "☕🏠", t: "Vuelve a casa: “Trabajo desde allá”" },
      { e: "🪟🧗", t: "Entra por la ventana de abajo" }
    ] },
    { id: "uff-i20", q: "El jefe anuncia: “Desde el lunes no hay puestos fijos”. ¿Qué hace {P}?", carte: [
      { e: "🌅🏃", t: "Llega a las 7 por el buen sitio" },
      { e: "🧳🪴", t: "Rueda con su maleta y su planta" },
      { e: "📝🪑", t: "Notita “ocupado” en cada silla" },
      { e: "🏠💻", t: "Desde ese día trabaja desde casa" }
    ] },
    { id: "uff-i21", q: "¿Qué cara pone {P} cuando la reunión “de diez minutos” llega a la segunda hora?", carte: [
      { lui: "disgusto", t: "Mira el reloj cada 40 segundos" },
      { lui: "finto", t: "Asiente a todo sin oír nada" },
      { lui: "esulta", t: "Ama las reuniones: hace preguntas" },
      { lui: "triste", t: "Dibuja una fuga en la libreta" }
    ] },
    { id: "uff-i22", q: "¿Qué cara pone {P} al ver que tuvo el micrófono abierto toda la reunión?", carte: [
      { lui: "terrore", t: "Recuerda que cantó dos canciones" },
      { lui: "imbarazzo", t: "Le habló al gato una hora" },
      { lui: "indifferente", t: "Total, no dijo nada malo" },
      { lui: "furbo", t: "Fue a propósito: ya saben la verdad" }
    ] },
    { id: "uff-i23", q: "¿Qué cara pone {P} al abrir el refrigerador de la oficina y no hallar su yogur?", carte: [
      { lui: "arrabbiato", t: "Deja una nota de 2 páginas" },
      { lui: "triste", t: "Lo llora en silencio hasta las 18" },
      { lui: "furbo", t: "Se come el yogur de otra persona" },
      { lui: "felice", t: "Estaba vencido: hay justicia" }
    ] },
    { id: "uff-i24", q: "¿Qué cara pone {P} al llegar el correo “Viernes cena de empresa, asistencia obligatoria”?", carte: [
      { lui: "estasi", t: "Ya eligió qué ponerse" },
      { lui: "disgusto", t: "Le surge un compromiso: la abuela" },
      { lui: "finto", t: "Pregunta si se come gratis" },
      { lui: "pensieroso", t: "Calcula cómo sentarse lejos del jefe" }
    ] },
    { id: "uff-i25", q: "¿Qué cara pone {P} si el colega nuevo está en su silla, la que gira bien?", carte: [
      { lui: "arrabbiato", t: "Lo mira fijo hasta que se levante" },
      { lui: "finto", t: "“¡Tranqui! Quédatela”" },
      { lui: "triste", t: "Trabaja de pie, en silencio" },
      { lui: "furbo", t: "Le baja la silla al mínimo" }
    ] }
  ],
  scrivi: [
    { id: "uff-s01", q: "La firma automática al pie de los correos de {P} dice: “___”", riserve: ["Enviado desde mi sofá","Respuesta en 3 a 5 días hábiles","Saludos, abrazos y plazos"] },
    { id: "uff-s02", q: "El estado de {P} en el chat de la oficina, toda la tarde: “___”", riserve: ["Vuelvo enseguida (quizás mañana)","En pausa de café desde 2019","En reunión (con la cafetera)"] },
    { id: "uff-s03", q: "La notita que {P} pega en el monitor dice: “___”", riserve: ["Respira. Es solo lunes.","No toques, aunque seas el jefe","No es pereza: es ahorro de energía"] },
    { id: "uff-s04", q: "{P} llega tarde a la reunión. ¿Cuál es la excusa?", riserve: ["El ascensor me llevó al sótano 3","Yo estaba, pero en la sala equivocada","Terminaba el café, que quemaba"] },
    { id: "uff-s05", q: "El jefe pregunta: “¿Qué hiciste esta semana?”. {P} contesta: “___”", riserve: ["Pensé mucho, y bien","Regué las plantas del piso","Abrí 4 correos y contesté uno"] },
    { id: "uff-s06", q: "En la cena de empresa, {P} se levanta a dar un discurso: “Queridos colegas, ___”", riserve: ["no sé sus nombres, pero los quiero","hoy hablamos de todo menos de Excel","¿quién agarró mi bolígrafo azul?"] },
    { id: "uff-s07", q: "{P} se va de vacaciones y deja la respuesta automática. ¿Qué dice?", riserve: ["De vacaciones. El jefe lo sabe. Quizás.","Vuelvo el 3. No escriban el 2.","Si es urgente, pregunten a la planta"] },
    { id: "uff-s08", q: "{P} rebautiza la sala de reuniones. En la puerta ahora dice: “___”", riserve: ["Sala de la Siesta","Aquí se decide decidir","Sala 404: ideas no encontradas"] },
    { id: "uff-s09", q: "Junto a la cafetera, {P} le confiesa a un colega: “Tengo que decirte algo: ___”", riserve: ["la planta del jefe es de plástico","yo robo los bolígrafos azules","el café del tercer piso es mejor"] },
    { id: "uff-s10", q: "{P} le presenta un proyecto al jefe. El título de la primera página es: “___”", riserve: ["Cómo trabajar menos, pero más","Una hamaca en cada oficina","El café: por qué debe ser gratis"] },
    { id: "uff-s11", q: "{P} trabaja en casa. ¿Qué dice el papel pegado en la puerta del cuarto?", riserve: ["En reunión: pasen solo con café","Silencio, estoy fingiendo que trabajo","Quien abra esta puerta limpia el baño"] },
    { id: "uff-s12", q: "{P} organiza la comida navideña. En la invitación, en “Vestimenta”, pone: “___”", riserve: ["Suéter con renos, obligatorio","Elegante, pero en pantuflas","Como quieran, total hay panetón"], voto: "lui" },
    { id: "uff-s13", q: "{P} contesta el teléfono de la oficina con una frase inventada. ¿Cuál?", riserve: ["Pizzería Bella Nápoles, dígame","Oficina de quejas, adelante con todo","¿Hola? Si es el jefe, no estoy"] },
    { id: "uff-s14", q: "En el correo de bienvenida al colega nuevo, {P} le da un consejo: “___”", riserve: ["Jamás te sientes en la silla azul","La cafetera se ataca por la izquierda","Si el jefe ríe, tú ríe. Siempre."] },
    { id: "uff-s15", q: "El jefe pide a todos un dato curioso. El de {P} es: “___”", riserve: ["Tengo alergia a las reuniones","Sé imitar al jefe. ¿Quieren oír?","A la impresora la llamo Carla"] },
    { id: "uff-s16", q: "El jefe crea el “viernes de ideas”. La primera idea de {P} es: “___”", riserve: ["Reuniones de pie, sobre la mesa","Trabajar desde el bar de abajo","Almuerzo de 2 horas: se piensa mejor"], voto: "lui" },
    { id: "uff-s17", q: "{P} cabecea en la reunión y despierta de golpe. ¿Qué dice?", riserve: ["¡Estoy de acuerdo con todo!","Buena pregunta, respondo por correo","Perdón, creí que era sábado"] },
    { id: "uff-s18", q: "En el calendario compartido, {P} reserva cada día de 14 a 15 con el título: “___”", riserve: ["Reflexión estratégica (siesta)","Almuerzo largo, muy largo","No estoy, pero disimulo"] }
  ],
  disegna: [
    { id: "uff-d01", q: "Dibuja el escritorio de {P}, protegido de los ladrones de bolígrafos", su: "scena", adesivi: "🖊️🔒🪤📎🚧" },
    { id: "uff-d02", q: "Dibújale a {P} el look del primer día de trabajo, para impresionar", su: "ritratto", adesivi: "🎀🌟👑💼🌹" },
    { id: "uff-d03", q: "Dibuja cómo decora {P} la oficina cuando el jefe está de vacaciones", su: "scena", adesivi: "🏓🛋️🍦🐶🎈" },
    { id: "uff-d04", q: "Dibújale a {P} el truco para disimular el sueño el lunes a las 8", su: "ritratto", adesivi: "👀⚡🕶️🌞" },
    { id: "uff-d05", q: "Dibuja lo que sale de la impresora cuando {P} pulsa “imprimir”", su: "scena", adesivi: "📄🐦🌈🍝🎉" },
    { id: "uff-d06", q: "Dibújale a {P} el disfraz para el concurso de Halloween de la oficina", su: "ritratto", adesivi: "🎃🦇🕸️👻" },
    { id: "uff-d07", q: "Dibuja la sala de reuniones tras cuatro horas de reunión con {P}", su: "scena", adesivi: "🍕😴📊🧻💤" },
    { id: "uff-d08", q: "Dibuja el fondo falso que usa {P} en las videollamadas desde casa", su: "bianco", adesivi: "🏝️🏰🚀🐬🌋" },
    { id: "uff-d09", q: "Dibuja la pizarra de la reunión después de la presentación de {P}", su: "scena", adesivi: "📈📉🖍️🤯" },
    { id: "uff-d10", q: "Dibuja la máquina de café como la querría {P}", su: "scena", adesivi: "🍫🍩🌈🎵🥐" },
    { id: "uff-d11", q: "Dibújale a {P} el disfraz de jefe para la obra de fin de año", su: "ritratto", adesivi: "👔☕📊🥸" },
    { id: "uff-d12", q: "Dibuja la silla giratoria trucada por {P} para la carrera en el pasillo", su: "scena", adesivi: "🚀🔥🏁💨" },
    { id: "uff-d13", q: "Dibújale a {P} todo lo que necesita contra las interrupciones", su: "ritratto", adesivi: "🎧🚫🔇📵" }
  ],
  chi: [
    { id: "uff-c01", q: "¿Quién de nosotros contestaría “Ok” a un correo de cuatro páginas sin leerlo?", titolo: "Ok sin leer" },
    { id: "uff-c02", q: "¿Quién de nosotros reservaría la sala de reuniones toda la semana “por si acaso”?", titolo: "Sala B, propiedad privada" },
    { id: "uff-c03", q: "¿Quién de nosotros pondría de tono en el teléfono de la oficina una canción de dibujos animados?", titolo: "Tono animado de oficina" },
    { id: "uff-c04", q: "¿Quién de nosotros traería pasteles para todo el piso el lunes, solo porque es lunes?", titolo: "Pastelería de los lunes" },
    { id: "uff-c05", q: "¿Quién de nosotros entraría a la videollamada con filtro de papa, sin saber quitarlo?", titolo: "Papa en la reunión" },
    { id: "uff-c06", q: "¿Quién de nosotros ordenaría el escritorio con regla cada mañana antes de empezar?", titolo: "Escritorio milimétrico" },
    { id: "uff-c07", q: "¿Quién de nosotros sabría desatascar la impresora, pero jamás lo contaría?", titolo: "Secreto de la impresora" },
    { id: "uff-c08", q: "¿A quién de nosotros vería el jefe en la cafetera a cualquier hora que pase?", titolo: "Vive en la cafetera" },
    { id: "uff-c09", q: "¿Quién de nosotros escribiría “Como ya dije en mi correo anterior” con un veneno que se oye abajo?", titolo: "Correo anterior letal" },
    { id: "uff-c10", q: "¿Quién de nosotros, en la cena de empresa, acabaría de gran confidente del jefe del jefe?", titolo: "Contactos en las alturas" },
    { id: "uff-c11", q: "¿Quién de nosotros ayudaría al nuevo a sobrevivir la primera semana, empezando por las galletas?", titolo: "Guía de las galletas" },
    { id: "uff-c12", q: "¿Quién de nosotros pasaría tres años en la oficina sin aprenderse ningún nombre?", titolo: "¡Hola… tú!" },
    { id: "uff-c13", q: "¿Quién de nosotros diría “una preguntita rápida” en la reunión y hablaría veinte minutos?", titolo: "Preguntita de 20 minutos" },
    { id: "uff-c14", q: "¿Quién de nosotros se llevaría a la oficina taza, cojín, manta y lámpara de casa?", titolo: "Mudanza a la oficina" }
  ]
});
