/* DATI in spagnolo — «Chi di Noi?», file 1
   Stessa forma del file italiano, SPENTO: non lo carica nessuno. Fatto con D:/SG-carte-lingue (24 dic 2026).
   Voci lasciate fuori: docs/spagnolo/ . Cosa serve al gioco per usarlo: docs/giochi/chidinoi.md, docs/giochi/sipero.md */
window.SG_CHIDINOI = window.SG_CHIDINOI || { posti: [], comuni: [] };

SG_CHIDINOI.posti.push({
  id: "prigione", cod: "pri", nome: "En la cárcel", emoji: "🔒",
  adesivi: "🛏️🪑🚽🧻🥄🕯️🖼️🪴📺🐀🔑⛓️",
  entrata: [
    "Celda 17, vista al patio. Nuevo ingreso: {P}. Delito: terminarse el café.",
    "Sentencia para {P}: no sale hasta que devuelva el carrito a su sitio.",
    "¡Silencio en las celdas! Llega {P}, y ya preguntó a qué hora se cena."
  ],
  immagini: [
    { id: "pri-i01", q: "¿Quién sería el compañero de celda de {P}?", carte: [
      { chi: "detenuto", faccia: "furbo", piu: { mano: "microfono" }, t: "Canta ópera a las tres de la mañana" },
      { chi: "nonno", faccia: "felice", piu: { mano: "libro" }, t: "Lleva 40 años dentro y lo sabe todo" },
      { chi: "mago", faccia: "pensieroso", t: "Jura que sabe atravesar paredes" },
      { chi: "contadino", faccia: "estasi", t: "Cultiva tomates en el lavabo" }
    ] },
    { id: "pri-i02", q: "¿Qué abogado de oficio le toca a {P}?", carte: [
      { chi: "avvocato", faccia: "sonno", t: "Se duerme en el “Buenos días”" },
      { chi: "cugino", faccia: "finto", piu: { mano: "libro" }, t: "El primo, que aún no aprobó Derecho" },
      { chi: "zio", faccia: "furbo", t: "El tío: “Vi todas las de abogados”" },
      { chi: "avvocato", f: "d", faccia: "arrabbiato", t: "Se pelea con el juez, y contigo" }
    ] },
    { id: "pri-i03", q: "¿Quién es el guardia del pabellón donde cae {P}?", carte: [
      { chi: "secondino", faccia: "felice", piu: { mano: "tazza" }, t: "Te trae café y te cuenta chismes" },
      { chi: "secondino", faccia: "arrabbiato", t: "Toca el silbato hasta si roncas" },
      { chi: "secondino", f: "d", faccia: "innamorato", piu: { mano: "libro" }, t: "Lee poemas por el pasillo" },
      { chi: "secondino", faccia: "furbo", piu: { mano: "telefono" }, t: "Creó el chat del pabellón B" }
    ] },
    { id: "pri-i04", q: "¿Quién visita a {P} en el horario de visitas?", carte: [
      { chi: "mamma", faccia: "arrabbiato", t: "Mamá: “Te lo dije”" },
      { chi: "nonna", faccia: "furbo", t: "La abuela, con un pastel “relleno”" },
      { chi: "cugino", faccia: "indifferente", t: "El primo: quiere tu cuarto" },
      { chi: "zia", faccia: "sorpreso", t: "La tía: “¿Y aquí te dan de comer?”" }
    ] },
    { id: "pri-i05", q: "¿Quién dirige la cárcel donde termina {P}?", carte: [
      { chi: "capo", faccia: "felice", piu: { mano: "tazza" }, t: "Reunión de los lunes con los presos" },
      { chi: "prof", faccia: "pensieroso", t: "Hace exámenes sorpresa" },
      { chi: "re", faccia: "indifferente", t: "Exige que le digan “Su Excelencia”" },
      { chi: "cuoco", faccia: "estasi", t: "Solo piensa en el menú del domingo" }
    ] },
    { id: "pri-i06", q: "¿Quién acompaña a {P} a la hora del patio?", carte: [
      { chi: "detenuto", faccia: "pensieroso", piu: { occhiali: "tondi" }, t: "El filósofo: solo habla de estrellas" },
      { chi: "detenuto", faccia: "esulta", t: "Te hace contar sus flexiones" },
      { chi: "nonno", faccia: "furbo", piu: { cappello: "coppola" }, t: "Se fugó en el 72 y volvió a cenar" },
      { chi: "clown", faccia: "felice", t: "Hace malabares con naranjas" }
    ] },
    { id: "pri-i07", q: "¿Quién es el testigo que manda a {P} a la cárcel?", carte: [
      { chi: "vicino", faccia: "arrabbiato", t: "El vecino de abajo: lo oye todo" },
      { chi: "nonna", faccia: "pensieroso", piu: { occhiali: "grandi" }, t: "La señora en la ventana desde 1987" },
      { chi: "bimbo", faccia: "furbo", piu: { mano: "lecca" }, t: "El niño que lo grabó todo" },
      { chi: "vigile", faccia: "indifferente", t: "El agente que te multa hace 10 años" }
    ] },
    { id: "pri-i08", q: "¿Quién es cómplice de {P} en la fuga?", carte: [
      { chi: "mago", faccia: "furbo", t: "El mago: “Yo los desaparezco”" },
      { chi: "scout", faccia: "esulta", t: "Tiene la mochila lista hace meses" },
      { chi: "nonno", faccia: "pensieroso", t: "El abuelo: conoce cada alcantarilla" },
      { chi: "influencer", faccia: "estasi", t: "Quiere transmitir la fuga en vivo" }
    ] },
    { id: "pri-i09", q: "¿Qué bibliotecario de la cárcel le recomienda libros a {P}?", carte: [
      { chi: "prof", faccia: "furbo", piu: { mano: "libro" }, t: "Solo libros de fugas famosas" },
      { chi: "nonno", faccia: "felice", t: "Te los lee en voz alta. Todos" },
      { chi: "mago", faccia: "pensieroso", t: "Libros de magia: “por pasatiempo”" },
      { chi: "detenuto", faccia: "linguaccia", piu: { occhiali: "tondi" }, t: "Te cuenta el final enseguida" }
    ] },
    { id: "pri-i10", q: "¿Quién es el juez en el juicio de {P}?", carte: [
      { chi: "giudice", faccia: "sonno", t: "Se duerme durante toda la defensa" },
      { chi: "giudice", f: "d", faccia: "arrabbiato", t: "Diez años por estacionar mal" },
      { chi: "giudice", faccia: "felice", piu: { mano: "pallone" }, t: "Tiene prisa: a las 8 hay partido" },
      { chi: "giudice", faccia: "estasi", piu: { mano: "microfono" }, t: "Lee la sentencia cantando" }
    ] },
    { id: "pri-i11", q: "Cuarta noche seguida de lentejas en el comedor. ¿Qué hace {P}?", carte: [
      { e: "🍲😋", t: "Se las come y pide repetir" },
      { e: "📝✊", t: "Junta firmas contra las lentejas" },
      { e: "🍮🔁", t: "Las cambia por un flan" },
      { e: "🥖", t: "Vive de pan hasta el domingo" }
    ] },
    { id: "pri-i12", q: "En la celda hay una sola tele, dos canales y un control remoto. ¿Cómo lo maneja {P}?", carte: [
      { e: "📺👑", t: "Siempre decide qué se ve" },
      { e: "🤝📺", t: "Se hace íntimo de quien lo tiene" },
      { e: "📖😤", t: "Lee y se queja del volumen" },
      { e: "📅📺", t: "Arma turnos y los anota en la pared" }
    ] },
    { id: "pri-i13", q: "En el patio hace falta un apodo que dé miedo. ¿Cómo se hace llamar {P}?", carte: [
      { e: "🦈", t: "“El Tiburón” (no sabe nadar)" },
      { e: "🎓", t: "“Profe” (corrige los grafitis)" },
      { e: "🥄", t: "“La Cucharita”" },
      { e: "🙋", t: "Nombre y apellido, por favor" }
    ] },
    { id: "pri-i14", q: "Una noche {P} descubre un agujero en la pared de la celda. ¿Qué hace?", carte: [
      { e: "🪥🤫", t: "Lo tapa con pasta de dientes y calla" },
      { e: "🕳️😩", t: "Se mete y se atasca a la mitad" },
      { e: "🗣️🌙", t: "Charla con el vecino hasta el alba" },
      { e: "🩴💨", t: "Se escapa ya, en chanclas" }
    ] },
    { id: "pri-i15", q: "{P} tiene que pasar treinta días en aislamiento. ¿Cómo los pasa?", carte: [
      { e: "🧱💬", t: "Charla con la pared, de nombre Paco" },
      { e: "💪", t: "Mil flexiones al día" },
      { e: "😴", t: "Duerme: por fin un poco de paz" },
      { e: "🔢", t: "Cuenta las baldosas. Y otra vez." }
    ] },
    { id: "pri-i16", q: "En la celda de {P} hay una litera. ¿Cómo se decide quién duerme arriba?", carte: [
      { e: "🏃🛏️", t: "Trepa arriba antes de saludar" },
      { e: "🙂😒", t: "Deja elegir y después se queja" },
      { e: "💪🤝", t: "Pulso, al mejor de cinco" },
      { e: "🪙🔁", t: "Cara o cruz. Si pierde, otra vez" }
    ] },
    { id: "pri-i17", q: "Hay obra de Navidad en la cárcel. ¿Qué papel hace {P}?", carte: [
      { e: "🌟🎭", t: "Quiere el papel principal" },
      { e: "🎬📝", t: "Dirige y reescribe todo" },
      { e: "🎄", t: "Hace de árbol, sin decir nada" },
      { e: "🤒", t: "Dolor de panza el día antes" }
    ] },
    { id: "pri-i18", q: "El preso nuevo se sienta en el lugar de {P} en el comedor. ¿Qué pasa?", carte: [
      { e: "📜🗣️", t: "Le explica las reglas media hora" },
      { e: "👀", t: "Lo mira fijo hasta que se mueve" },
      { e: "🥺", t: "Cambia de mesa con el corazón roto" },
      { e: "🍮😈", t: "Le roba el flan por venganza" }
    ] },
    { id: "pri-i19", q: "¡{P} logra fugarse! A las tres horas descubren su escondite. ¿Cuál es?", carte: [
      { e: "👵🍝", t: "Comiendo en casa de mamá" },
      { e: "🍕🧾", t: "En la pizzería, debiendo la cuenta" },
      { e: "🚗🔄", t: "Dando vueltas en el estacionamiento" },
      { e: "🚪🛏️", t: "En la puerta: quiere su almohada" }
    ] },
    { id: "pri-i20", q: "“Quien delate al ladrón de pastelitos sale un mes antes”. {P} sabe quién fue. ¿Qué hace?", carte: [
      { e: "🗣️📅", t: "Habla ya: un mes es un mes" },
      { e: "🤐", t: "Boca cerrada: nada de soplar" },
      { e: "🤝✌️", t: "Negocia: “Que sean dos meses”" },
      { e: "🍫➗", t: "Pide la mitad de los pastelitos" }
    ] },
    { id: "pri-i21", q: "En la cárcel el dinero no vale. ¿Con qué paga {P} los favores?", carte: [
      { e: "🍫", t: "Chocolate, cuadrito por cuadrito" },
      { e: "🧻✨", t: "Papel de baño suavecito: rarísimo" },
      { e: "✂️💇", t: "Cortes de pelo (sin espejo)" },
      { e: "🗣️👂", t: "Chismes frescos del pabellón B" }
    ] },
    { id: "pri-i22", q: "¿Qué esconde {P} debajo del colchón de la celda?", carte: [
      { e: "📸🐱", t: "Fotos del gato, plastificadas" },
      { e: "🗺️✏️", t: "El mapa de la fuga (mal hecho)" },
      { e: "🧀", t: "Un trozo de queso bien curado" },
      { e: "📒🎤", t: "Sus letras de reguetón, inéditas" }
    ] },
    { id: "pri-i23", q: "El guardia se duerme con las llaves en la mano, frente a la celda de {P}. ¿Qué hace {P}?", carte: [
      { e: "🔑🤫", t: "Toma las llaves de puntillas" },
      { e: "👆😴", t: "Lo despierta: “Oiga, que se duerme”" },
      { e: "🛌💤", t: "Le pone encima una manta" },
      { e: "📸😂", t: "Foto, y a toda la cárcel" }
    ] },
    { id: "pri-i24", q: "Desaparece el sombrero del director. Todos miran a {P}. ¿Qué hace?", carte: [
      { e: "😰🙋", t: "Confiesa: no soporta las miradas" },
      { e: "👉", t: "Acusa al compañero de celda" },
      { e: "🎩😇", t: "Lo lleva puesto en ese momento" },
      { e: "🔍", t: "Abre su propia investigación" }
    ] },
    { id: "pri-i25", q: "Libertad ya, pero antes {P} tiene que cocinar para 300 personas. ¿Qué hace?", carte: [
      { e: "🍝🔥", t: "Pasta al horno para trescientos" },
      { e: "🚪💨", t: "Acepta y huye por la cocina" },
      { e: "🙅", t: "Se niega: mejor un año más" },
      { e: "👵📞", t: "Llama a mamá por la receta" }
    ] },
    { id: "pri-i26", q: "¿Qué cara pone {P} cuando el guardia anuncia: “Desde hoy, en el comedor solo coliflor hervida”?", carte: [
      { lui: "disgusto", t: "Ya está pensando en la huelga" },
      { lui: "arrabbiato", t: "Le escribe al ministro, a mano" },
      { lui: "indifferente", t: "Total, come a escondidas" },
      { lui: "furbo", t: "Tiene un plan: revenderla" }
    ] },
    { id: "pri-i27", q: "¿Qué cara pone {P} en la foto de la ficha policial?", carte: [
      { lui: "felice", t: "“¿Salió mi lado bueno?”" },
      { lui: "furbo", t: "Sonrisa de película de gánsteres" },
      { lui: "terrore", t: "Peor que la foto del pasaporte" },
      { lui: "linguaccia", t: "La repiten tres veces" }
    ] },
    { id: "pri-i28", q: "¿Qué cara pone {P} cuando el juez agrega: “…y sin teléfono toda la condena”?", carte: [
      { lui: "terrore", t: "Pide negociar la condena" },
      { lui: "triste", t: "Despide al teléfono como a un amigo" },
      { lui: "indifferente", t: "Total, ya no tenía batería" },
      { lui: "furbo", t: "Ya tiene otro escondido" }
    ] },
    { id: "pri-i29", q: "¿Qué cara pone {P} cuando la abuela llega a la visita con seis pares de calcetines de lana tejidos a mano?", carte: [
      { lui: "innamorato", t: "Se pone los seis a la vez" },
      { lui: "finto", t: "“¡Preciosos!” (pican horrible)" },
      { lui: "felice", t: "Los cambia: un flan por par" },
      { lui: "imbarazzo", t: "Los presume por todo el pabellón B" }
    ] },
    { id: "pri-i30", q: "¿Qué cara pone {P} cuando el juez dice “cien años de tareas del hogar”?", carte: [
      { lui: "terrore", t: "Pide hablar con mamá" },
      { lui: "furbo", t: "Ya tiene un plan: el lavavajillas" },
      { lui: "indifferente", t: "Total, en casa tampoco las hace" },
      { lui: "esulta", piu: { cappello: "chef" }, t: "Por fin un trabajo estable" }
    ] }
  ],
  scrivi: [
    { id: "pri-s01", q: "{P} hace su única llamada desde la cárcel. ¿Qué dice?", riserve: ["Mamá, no le digas nada a la abuela","Una pizza margarita a la celda 17","¡Adivina desde dónde llamo!"] },
    { id: "pri-s02", q: "En la pared de la celda, {P} graba: “Aquí durmió {P}, y ___”", riserve: ["dejó los platos sin lavar","se acabó el papel de baño del pabellón","volverá el viernes por la pizza"], voto: "lui" },
    { id: "pri-s03", q: "En el acta figura el delito de {P}: “El sujeto ___”", riserve: ["le contó el final a todo el autobús","se comió el último pastelito de crema","tocó todos los timbres del edificio"] },
    { id: "pri-s04", q: "En la visita, {P} le susurra a mamá: “La próxima vez tráeme ___”", riserve: ["una lasaña dentro de un libro hueco","al gato, disfrazado de bufanda","mi almohada con mi nombre bordado"] },
    { id: "pri-s05", q: "La carta de {P} al director de la cárcel empieza así: “Estimado director: ___”", riserve: ["mi colchón tiene forma de camello","las lentejas me están mirando","quisiera una celda con vista al mar"] },
    { id: "pri-s06", q: "{P} sale tras diez años de celda. ¿Qué es lo primero que dice afuera?", riserve: ["¿Quién me quitó el lugar del sofá?","¿Alguien le dio de comer al pez?","¿Alguien se acuerda de mi PIN?"] },
    { id: "pri-s07", q: "El guardia evalúa a {P}: “Conducta excelente, pero ___”", riserve: ["canta en la ducha a las 5","ha redecorado todo el pasillo","a todos les dice “mi vida”, hasta a mí"] },
    { id: "pri-s08", q: "El cartel colgado fuera de la celda de {P} dice: “___”", riserve: ["No molestar: me estoy fugando","Toque tres veces y traiga dulces","Cuidado: con hambre, muerde"] },
    { id: "pri-s09", q: "En el juicio, {P} se defiende: “Señor juez, yo solo estaba ahí porque ___”", riserve: ["me dijeron que había bufé","seguía a un gato muy sospechoso","creí que era la fila de los helados"] },
    { id: "pri-s10", q: "{P} anota el plan de fuga en una servilleta. El punto 1 es: “___”", riserve: ["Merendar","Conseguir una cuchara más grande","Preguntarle al guardia por la salida"] },
    { id: "pri-s11", q: "Tras la fuga, {P} manda una postal a la cárcel. ¿Qué dice?", riserve: ["Aquí se come mejor, pero los extraño","Guárdenme el lugar, vuelvo en Navidad","Les devuelvo la cucharita, perdón"] },
    { id: "pri-s12", q: "El libro que escribe {P} en la celda se titula: “___”", riserve: ["Cien días sin queso","Lentejas: una historia real","Fugas para principiantes, tomo 3"] },
    { id: "pri-s13", q: "Para no preocupar a la abuela, {P} le cuenta una mentira. ¿Cuál?", riserve: ["Abuela, es un hotel con portón","Filmo una película: rejas de mentira","Tomo un curso: se llama “hora de patio”"] },
    { id: "pri-s14", q: "La canción que {P} canta cada noche tras las rejas se llama “___”", riserve: ["Lentejas, amor mío","Cucharita, cava conmigo","Libre (el viernes a las diez)"] },
    { id: "pri-s15", q: "{P} gana el premio “Conducta de oro del mes”. La placa dice por qué: ___", riserve: ["se aprendió el nombre de cada ratón","le tendió la cama hasta al guardia","no cava túneles desde el martes"] },
    { id: "pri-s16", q: "El guardia halla una notita escondida en el catre de {P}. ¿Qué dice?", riserve: ["Si la encuentras, el pastelito es mío","Para comprar: lima, pastel, cuerda","Querido diario: el ratón me sonrió"] },
    { id: "pri-s17", q: "El juez le permite a {P} tener una sola cosa en la celda. ¿Qué pide?", riserve: ["Un jacuzzi, chiquitito","El gato, aunque sea los fines de semana","A mamá, pero solo para planchar"] },
    { id: "pri-s18", q: "El guardia le pregunta a {P} por qué se ríe en la oscuridad a las 3 a.m. ¿Qué responde?", riserve: ["Soñé que las lentejas se escapaban","Me acordé de la cara del juez","El ratón me contó un chiste"] }
  ],
  disegna: [
    { id: "pri-d01", q: "Dibuja cómo estaría la celda de {P} después de un año", su: "scena", adesivi: "🎮🧸🛋️" },
    { id: "pri-d02", q: "Dibújale a {P} el disfraz con el que intenta fugarse", su: "ritratto", adesivi: "🥸👵🧹" },
    { id: "pri-d03", q: "Dibújale a {P} tatuajes que den miedo… pero todos de corazones y gatitos", su: "ritratto", adesivi: "❤️🐱🌈🦄" },
    { id: "pri-d04", q: "Dibújale a {P} la barba y el pelo tras treinta años de celda", su: "ritratto", adesivi: "🐦🪺✂️" },
    { id: "pri-d05", q: "Dibújale a {P} el uniforme de guardia: gorra, silbato y bigotazo", su: "ritratto", adesivi: "🔑📋☕" },
    { id: "pri-d06", q: "Dibújale a {P} cara de inocente para el juez: aureola y ojitos tiernos", su: "ritratto", adesivi: "😇✨🌸" },
    { id: "pri-d07", q: "Dibújale a {P} el disfraz para robar pastelitos: antifaz, costal y botín", su: "ritratto", adesivi: "🍫🍩🥐🎒" },
    { id: "pri-d08", q: "Dibuja la celda de {P} decorada para Navidad", su: "scena", adesivi: "🎄🎁⭐🧦" },
    { id: "pri-d09", q: "Dibuja la celda de {P} el día que lo visita la abuela", su: "scena", adesivi: "🧹💐🍰🧽" },
    { id: "pri-d10", q: "Dibuja la oficina de {P} el día que toma el mando de la cárcel", su: "scena", adesivi: "👑🛋️🍰🏆" },
    { id: "pri-d11", q: "Dibuja el pastel de la abuela para {P}, con todo para fugarse dentro", su: "scena", adesivi: "🎂🪚🪢🗺️" },
    { id: "pri-d12", q: "Dibuja el ratón de la celda que {P} amaestró", su: "scena", adesivi: "🧀🎩🎪🏆" }
  ],
  chi: [
    { id: "pri-c01", q: "¿Quién de nosotros cavaría un túnel con una cucharita dos años… y saldría en la oficina del director?", titolo: "Topo sin suerte" },
    { id: "pri-c02", q: "¿Quién de nosotros montaría en la cárcel un mercado negro de sobrecitos de mayonesa?", titolo: "Mayonesa de contrabando" },
    { id: "pri-c03", q: "¿Quién del grupo se pasaría toda la visita quejándose de la almohada de la celda?", titolo: "Reseña de una estrella" },
    { id: "pri-c04", q: "¿Quién de nosotros terminaría jugando a las cartas con el guardia, todas las noches?", titolo: "Cartas con el guardia" },
    { id: "pri-c05", q: "¿Quién del grupo contaría que está dentro “por un gran golpe”… y fue una multa sin pagar?", titolo: "Leyenda de las multas" },
    { id: "pri-c06", q: "¿Quién de nosotros convertiría la celda en un apartamento de revista, con cortinas y plantita?", titolo: "Celda de revista" },
    { id: "pri-c07", q: "¿Quién de nosotros planearía meses la fuga perfecta y la aplazaría porque esa noche hay partido?", titolo: "Fuga aplazada" },
    { id: "pri-c08", q: "¿Quién del grupo se anotaría a todos los talleres de la cárcel: cerámica, crochet, teatro y yoga?", titolo: "Coleccionista de talleres" },
    { id: "pri-c09", q: "¿Quién de nosotros escribiría gratis las cartas de amor de todo el pabellón?", titolo: "Cartas de amor gratis" },
    { id: "pri-c10", q: "¿Quién del grupo haría una carbonara brutal en la hornilla de la celda y la repartiría por el pasillo?", titolo: "Carbonara tras las rejas" },
    { id: "pri-c11", q: "¿Quién de nosotros saldría antes de tiempo porque los guardias ya no aguantan más?", titolo: "Libertad por agotamiento" },
    { id: "pri-c12", q: "¿Quién del grupo, el día de salir, pediría quedarse hasta el viernes porque hay pizza?", titolo: "Libre después de la pizza" },
    { id: "pri-c13", q: "¿Quién de nosotros tendría doce pastelitos escondidos en los calcetines durante el registro?", titolo: "Calcetín relleno" },
    { id: "pri-c14", q: "¿Quién del grupo haría lo imposible por pisar la cárcel, “solo para ver cómo es”?", titolo: "Celda por curiosidad" }
  ]
});

SG_CHIDINOI.posti.push({
  id: "bosco", cod: "bos", nome: "En el bosque", emoji: "⛺",
  adesivi: "⛺🔥🪵🌲🐻🦝🍄🎒🔦🦟🌭🛶",
  entrata: [
    "En el bosque: cero señal, miles de mosquitos. En el banquillo: {P}.",
    "La carpa está armada (más o menos). Esta noche, en el bosque, le toca a {P}.",
    "Fogata lista, salchichas en camino, carpa torcida. Hoy le toca a {P}."
  ],
  immagini: [
    { id: "bos-i01", q: "¿Quién es el guía que acompaña a {P} por el bosque?", carte: [
      { chi: "scout", faccia: "esulta", t: "Canta canciones scout seis horas" },
      { chi: "nonno", faccia: "furbo", t: "Dice “falta poco” desde hace horas" },
      { chi: "influencer", faccia: "finto", t: "Para a grabar cada 10 metros" },
      { chi: "contadino", faccia: "indifferente", t: "Solo habla con las vacas" }
    ] },
    { id: "bos-i02", q: "¿Quién arma su carpa al lado de la de {P}?", carte: [
      { chi: "vicino", faccia: "felice", t: "Llega en pantuflas, con la tele" },
      { chi: "bimbo", faccia: "furbo", t: "Juega a las escondidas en tu carpa" },
      { chi: "zia", faccia: "estasi", t: "Trajo refrigerador y mantel" },
      { chi: "dj", faccia: "esulta", t: "Pone música y luces de disco" }
    ] },
    { id: "bos-i03", q: "{P} se pierde en el bosque. ¿Quién viene al rescate?", carte: [
      { chi: "scout", faccia: "indifferente", t: "Un scout de 8 años: “Era por allá”" },
      { chi: "contadino", faccia: "sorpreso", t: "Un granjero: estabas a 50 metros" },
      { chi: "nonna", faccia: "arrabbiato", t: "La abuela de los hongos: te regaña" },
      { chi: "cuoco", faccia: "felice", t: "El chef: “¿No olías la salsa?”" }
    ] },
    { id: "bos-i04", q: "¿A qué experto en supervivencia sigue {P} a ciegas?", carte: [
      { chi: "cowboy", faccia: "furbo", t: "Enciende el fuego con la mirada" },
      { chi: "prof", faccia: "pensieroso", piu: { mano: "libro" }, t: "Leyó de todo, nunca hizo nada" },
      { chi: "vichingo", faccia: "esulta", t: "Duerme sin carpa, por principios" },
      { chi: "cugino", faccia: "finto", piu: { mano: "telefono" }, t: "El primo, con el tutorial abierto" }
    ] },
    { id: "bos-i05", q: "En los lavaderos del campamento, muy temprano, ¿a quién encuentra {P}?", carte: [
      { chi: "nonno", faccia: "felice", t: "Se afeita cantando ópera" },
      { chi: "mamma", faccia: "arrabbiato", t: "Lava los platos de cuatro carpas" },
      { chi: "influencer", faccia: "finto", t: "Se maquilla para transmitir a las 7" },
      { chi: "bimbo", faccia: "linguaccia", t: "Salpica a todos, por deporte" }
    ] },
    { id: "bos-i06", q: "¿Quién revisa la mochila de {P} antes de salir?", carte: [
      { chi: "mamma", faccia: "arrabbiato", t: "Mete tres suéteres de repuesto" },
      { chi: "allenatore", faccia: "indifferente", t: "La pesa: “Demasiado. Saca cosas”" },
      { chi: "scout", faccia: "furbo", t: "Te hace rehacer todos los nudos" },
      { chi: "papa", faccia: "felice", t: "Esconde dentro un salami" }
    ] },
    { id: "bos-i07", q: "En el bosque {P} conoce a un ermitaño que lleva allí veinte años. ¿Quién es?", carte: [
      { chi: "nonno", faccia: "pensieroso", t: "Lo sabe todo y no dice nada" },
      { chi: "impiegato", faccia: "finto", t: "Exoficinista: escribe a los pinos" },
      { chi: "mago", faccia: "furbo", t: "Dice que habla con los árboles" },
      { chi: "contadino", faccia: "felice", t: "Tiene 14 gallinas, todas con nombre" }
    ] },
    { id: "bos-i08", q: "¿Qué guardabosques sorprende a {P} con fuego donde está prohibido?", carte: [
      { chi: "vigile", faccia: "arrabbiato", t: "Multa hasta a las ardillas" },
      { chi: "poliziotto", faccia: "sonno", t: "Se sienta y pide una salchicha" },
      { chi: "prof", faccia: "pensieroso", t: "Una hora de charla sobre incendios" },
      { chi: "arbitro", faccia: "furbo", t: "Silbatazo: tarjeta amarilla" }
    ] },
    { id: "bos-i09", q: "¿Con quién comparte carpa {P}?", carte: [
      { chi: "bimbo", faccia: "linguaccia", t: "El primito: patea dormido" },
      { chi: "nonno", faccia: "sonno", t: "Ronca como una motosierra" },
      { chi: "influencer", faccia: "felice", t: "Ve videos con la luz prendida" },
      { chi: "cugino", faccia: "furbo", t: "Come galletas en la bolsa de dormir" }
    ] },
    { id: "bos-i10", q: "En el bosque no hay baño. ¿Qué hace {P}?", carte: [
      { e: "⏳🏠", t: "Aguanta todo hasta llegar a casa" },
      { e: "🚶🗺️", t: "Camina un km buscando el lugar ideal" },
      { e: "🌲😌", t: "El primer árbol, sin problema" },
      { e: "👀🙏", t: "Quiere que alguien vigile" }
    ] },
    { id: "bos-i11", q: "A las dos de la mañana un mosquito zumba en la carpa de {P}. ¿Qué hace?", carte: [
      { e: "🔦🦟", t: "Lo caza durante una hora" },
      { e: "🛌🙈", t: "Se mete en la bolsa hasta el pelo" },
      { e: "😌", t: "Ahí lo deja: ya picará a otros" },
      { e: "📣😩", t: "Despierta a todos: ¡refuerzos!" }
    ] },
    { id: "bos-i12", q: "El grupo se perdió en el bosque. ¿Qué hace {P}?", carte: [
      { e: "👉😎", t: "“Por aquí, confíen en mí”" },
      { e: "🌳🔍", t: "Busca musgo en los árboles" },
      { e: "🪨⏳", t: "Se sienta a esperar el rescate" },
      { e: "🥪🔢", t: "Cuenta cuántos sándwiches quedan" }
    ] },
    { id: "bos-i13", q: "Le toca a {P} encender el fuego. ¿Cómo salió?", carte: [
      { e: "⏰🔥", t: "Dos horas, y no acepta ayuda" },
      { e: "🔥😎", t: "Al instante, y presume toda la noche" },
      { e: "🔥🤫", t: "Usa el encendedor a escondidas" },
      { e: "📰💨", t: "Quema todo el periódico, y nada" }
    ] },
    { id: "bos-i14", q: "Con la tormenta se inunda la carpa de {P}. ¿Qué hace?", carte: [
      { e: "🚗💤", t: "Se va a dormir al auto" },
      { e: "⛺➡️", t: "Se mete en la carpa de otro" },
      { e: "💧😴", t: "Duerme igual, en el charco" },
      { e: "🖐️🌊", t: "Cava un canal con las manos" }
    ] },
    { id: "bos-i15", q: "{P} encuentra un perrito perdido en el bosque. ¿Qué hace?", carte: [
      { e: "🐶🏠", t: "Se lo lleva a casa y listo" },
      { e: "🔍🐶", t: "Recorre el bosque buscando al dueño" },
      { e: "🌭🐶", t: "Le da toda su cena" },
      { e: "📸📱", t: "Treinta fotos, para todo el mundo" }
    ] },
    { id: "bos-i16", q: "En el campamento solo hay ducha fría. ¿Qué hace {P}?", carte: [
      { e: "🚿😱", t: "Se ducha a gritos" },
      { e: "🙅🧼", t: "Tres días sin bañarse" },
      { e: "🍝💧", t: "Calienta agua en la olla" },
      { e: "🏞️", t: "Se va a bañar al lago" }
    ] },
    { id: "bos-i17", q: "Una araña del tamaño de una mano entra en la carpa de {P}. ¿Qué hace?", carte: [
      { e: "🏃🌙", t: "Huye y duerme afuera" },
      { e: "🥛🕷️", t: "La atrapa con un vaso y la libera" },
      { e: "🕷️💬", t: "La llama Pancho y se la queda" },
      { e: "📣", t: "Grita hasta que alguien venga" }
    ] },
    { id: "bos-i18", q: "{P} decide el menú del campamento. ¿Qué se come?", carte: [
      { e: "🌭🔥", t: "Salchichas a la brasa para todos" },
      { e: "🥫🔥", t: "Latas calentadas en el fuego" },
      { e: "🍝⏱️", t: "Pasta en la hornilla, al dente" },
      { e: "🍄🫐", t: "Lo que encontremos en el bosque" }
    ] },
    { id: "bos-i19", q: "{P} va a pescar la cena al lago. ¿Qué trae al campamento?", carte: [
      { e: "🌿🍽️", t: "Un alga: “Es la entrada”" },
      { e: "🐟🔙", t: "Nada: lo devolvió, pobrecito" },
      { e: "🎣😴", t: "Se duerme con la caña en la mano" },
      { e: "🏪🐟", t: "Pescado congelado, del pueblo" }
    ] },
    { id: "bos-i20", q: "A {P} le toca la primera guardia de la noche. ¿Cómo le fue?", carte: [
      { e: "😴", t: "Se duerme a los cinco minutos" },
      { e: "🚨", t: "Despierta a todos con cada ruido" },
      { e: "🌅😎", t: "Aguanta hasta el alba, y presume" },
      { e: "🤝💤", t: "Le pasa el turno a quien despierte" }
    ] },
    { id: "bos-i21", q: "Se rompe la cremallera de la carpa de {P}. ¿Cómo la cierra esa noche?", carte: [
      { e: "🧷🧷", t: "Veinte imperdibles" },
      { e: "🩹🌀", t: "Cinta adhesiva: el rollo entero" },
      { e: "🧦🧦", t: "Cuelga calcetines, a modo de cortina" },
      { e: "😴🌙", t: "No cierra: “Así entra fresquito”" }
    ] },
    { id: "bos-i22", q: "El sendero cruza un puente de cuerda que se mece. ¿Cómo lo pasa {P}?", carte: [
      { e: "🤸", t: "Dando saltos, para asustar a todos" },
      { e: "🙈", t: "Con los ojos cerrados, al final" },
      { e: "🔄⏱️", t: "No lo cruza: rodeo de dos horas" },
      { e: "🐒", t: "A gatas, abrazando las cuerdas" }
    ] },
    { id: "bos-i23", q: "{P} va por leña y vuelve tres horas después. ¿Qué pasó?", carte: [
      { e: "🗺️❓", t: "Camino largo: “Era un atajo”" },
      { e: "☕🏘️", t: "Encontró un bar en el pueblo" },
      { e: "😴🌳", t: "Siesta bajo un árbol" },
      { e: "🏕️🤝", t: "Hizo amistad con los scouts" }
    ] },
    { id: "bos-i24", q: "¿Qué mete {P} en la mochila de campamento que nunca va a usar?", carte: [
      { e: "📚", t: "Los libros, “para estudiar un poco”" },
      { e: "🎤🎶", t: "El micrófono del karaoke" },
      { e: "🧴🧴🧴", t: "Seis cremas, todas urgentes" },
      { e: "🎮", t: "La consola, con tres cargadores" }
    ] },
    { id: "bos-i25", q: "¿Qué cara pone {P} al abrir la mochila y ver que los sándwiches se quedaron en casa?", carte: [
      { lui: "arrabbiato", t: "Busca culpables en el grupo" },
      { lui: "triste", t: "Mira fotos de sándwiches" },
      { lui: "furbo", t: "Lleva galletas en los bolsillos" },
      { lui: "indifferente", t: "Come moras como si nada" }
    ] },
    { id: "bos-i26", q: "¿Qué cara pone {P} al despertar en la carpa con una rana sentada en el pecho?", carte: [
      { lui: "terrore", t: "Grita: despierta a todo el bosque" },
      { lui: "felice", t: "Ya le puso nombre" },
      { lui: "sonno", t: "La aparta y se da la vuelta" },
      { lui: "disgusto", t: "Ducha de una hora (fría)" }
    ] },
    { id: "bos-i27", q: "¿Qué cara pone {P} cuando proponen: “Mañana caminata de seis horas, todo en subida”?", carte: [
      { lui: "esulta", piu: { schiena: "zaino" }, t: "Ya tiene la mochila puesta" },
      { lui: "terrore", t: "Ya busca cómo ir en auto" },
      { lui: "finto", t: "“¡Qué bien!” (reservó el spa)" },
      { lui: "sonno", t: "Se despierta para el almuerzo" }
    ] },
    { id: "bos-i28", q: "¿Qué cara pone {P} al probar la pasta que un amigo coció al fuego durante una hora?", carte: [
      { lui: "disgusto", t: "Se la da al perro a escondidas" },
      { lui: "finto", t: "“¡Riquísima!”, con lágrimas" },
      { lui: "estasi", t: "Pide repetir (hay hambre)" },
      { lui: "pensieroso", t: "Intenta adivinar qué es" }
    ] },
    { id: "bos-i29", q: "¿Qué cara pone {P} al oír que la cremallera de la carpa se abre despacito a las tres de la mañana?", carte: [
      { lui: "terrore", t: "Se hace pasar por saco de dormir" },
      { lui: "furbo", t: "Sabe quién es: va por las papas" },
      { lui: "sonno", t: "Ni así se despierta" },
      { lui: "sorpreso", t: "Sale con la linterna: es una vaca" }
    ] }
  ],
  scrivi: [
    { id: "bos-s01", q: "En el cartel clavado frente a la carpa de {P} dice: “___”", riserve: ["Prohibido el paso a osos y primos","Aquí se ronca: entre bajo su riesgo","Wifi: no. Papas fritas: tal vez"] },
    { id: "bos-s02", q: "{P} guía turistas por el bosque. Señala un árbol y explica: “___”", riserve: ["Esto es un pino. O un abeto. Un árbol","Aquí me perdí. Tres veces","No toquen: es el baño de emergencia"] },
    { id: "bos-s03", q: "{P} cuenta una historia de miedo junto a la fogata. Empieza así: “___”", riserve: ["Era una noche oscura, y sin wifi","Alguien abrió el refrigerador: vacío","El mosquito volvió. Con sus amigas"] },
    { id: "bos-s04", q: "Un mapache vacía la mochila de {P} cada noche. {P} le deja una nota: “___”", riserve: ["Al menos cierra la cremallera","Las galletas de chocolate son mías","A medias, pero mi mitad es más grande"] },
    { id: "bos-s05", q: "El diario de {P}, tercer día en el bosque: “___”", riserve: ["El ciervo de ayer era un arbusto","Hablé dos horas con un hongo","Sueño con mi baño de casa"] },
    { id: "bos-s06", q: "Las hormigas del bosque tienen un apodo para {P}. ¿Cuál es?", riserve: ["La Migaja Voladora","El Supermercado Ambulante","Su Alteza de la Mermelada"] },
    { id: "bos-s07", q: "Un búho mira fijo a {P} hace una hora. {P} le habla. ¿Qué le dice?", riserve: ["Baja la voz, que hay gente durmiendo","Tú que no duermes: ¿y el baño?","Uh-uh. O sea, buenas noches"] },
    { id: "bos-s08", q: "El cartel decía “Sendero fácil, 1 hora”. A las 5 horas {P} escribe debajo: “___”", riserve: ["Fácil para una cabra, quizá","Una hora de ida. La vuelta: jamás","Quien escribió esto nunca subió"] },
    { id: "bos-s09", q: "Una luciérnaga mágica le concede a {P} un deseo en el bosque. ¿Qué pide?", riserve: ["Un enchufe, solo uno","Un baño con puerta y con llave","Que los mosquitos piquen solo al primo"] },
    { id: "bos-s10", q: "{P} grita su nombre desde la cima. Pero el eco responde: “___”", riserve: ["¿Tú otra vez?","¿Quién? No te conozco","Dejaste la hornilla prendida"] },
    { id: "bos-s11", q: "{P} escribe las reglas del campamento. Regla número 1: “___”", riserve: ["Quien ronca duerme con el mapache","El chocolate no se comparte","Prohibido decir “ya falta poco”"] },
    { id: "bos-s12", q: "Tras la primera noche en carpa, {P} le escribe a mamá: “___”", riserve: ["Ven por mí y trae una manta","Estoy bien. La araña es amiga","Dormí sobre una raíz. Qué alegría"] },
    { id: "bos-s13", q: "Después del campamento, {P} se manda a hacer una camiseta. ¿Qué dice?", riserve: ["Mosquitos 214, yo 0","Vi un ciervo (creo)","El fuego y yo: nos estamos conociendo"] },
    { id: "bos-s14", q: "{P} quiere convencer al grupo de quedarse otra noche. ¿Qué dice?", riserve: ["Mañana les enseño el hongo que habla","Encontré un río: es como una ducha","Las salchichas no se comen solas"] },
    { id: "bos-s15", q: "El manual de supervivencia de {P} tiene un capítulo titulado: “___”", riserve: ["Cómo perderse con estilo","La bolsa de dormir: cómo salir de ella","Mosquitos: ¿se puede negociar?"] },
    { id: "bos-s16", q: "En el registro del guardabosques: “Amonestación para {P}: ___”", riserve: ["pedía la clave del wifi a un pino","dio galletas a una ardilla","armó la carpa en medio del sendero"] },
    { id: "bos-s17", q: "{P} arma la carpa sin leer las instrucciones. Una hora después anuncia: “___”", riserve: ["Me sobran seis piezas. ¿Es normal?","Es una carpa moderna: va torcida","Esta noche se duerme bajo las estrellas"] }
  ],
  disegna: [
    { id: "bos-d01", q: "Dibuja lo que hay de verdad fuera de la carpa de {P} a las 3 a.m.", su: "scena", adesivi: "🦔🐗👀🔦" },
    { id: "bos-d02", q: "Dibuja el campamento de {P} si hubiera traído toda la casa", su: "scena", adesivi: "🛋️📺🍝🧺" },
    { id: "bos-d03", q: "Dibuja el refugio de ramas que arma {P} cuando se le vuela la carpa", su: "scena", adesivi: "🍃🪨🌧️" },
    { id: "bos-d04", q: "Dibuja la parrillada de {P} en la fogata: ¿qué está cocinando?", su: "scena", adesivi: "🌽🍗🧀🍕🍢" },
    { id: "bos-d05", q: "Dibuja el mapa del bosque según {P} (con el camino equivocado)", su: "scena", adesivi: "🗺️❌➡️🏁" },
    { id: "bos-d06", q: "Dibuja los animales del bosque que acampan con {P}", su: "scena", adesivi: "🦊🐿️🦉🐸" },
    { id: "bos-d07", q: "Dibújale a {P} las picaduras de mosquito unidas como constelaciones", su: "ritratto", adesivi: "🦟⭐✨" },
    { id: "bos-d08", q: "Dibújale a {P} un disfraz de arbusto para espiar ciervos", su: "ritratto", adesivi: "🌿🍃🦌🔭" },
    { id: "bos-d09", q: "Dibújale a {P} el look tras 3 días sin ducha: hojas, ramas e inquilinos", su: "ritratto", adesivi: "🍂🐛🐌🪶" },
    { id: "bos-d10", q: "Dibújale a {P} el equipo de expedición para un paseo de 20 minutos", su: "ritratto", adesivi: "🧭🔭🪢🥾" },
    { id: "bos-d11", q: "Dibújale a {P} un gorro de campamento con todo colgado encima", su: "ritratto", adesivi: "🧲🔔🌭🧦" },
    { id: "bos-d12", q: "Dibújale a {P} la corona del bosque: piñas, hojas y hongos", su: "ritratto", adesivi: "👑🌰🍂" }
  ],
  chi: [
    { id: "bos-c01", q: "¿Quién de nosotros armaría la carpa en bajada y se pasaría la noche resbalando fuera?", titolo: "Carpa en bajada" },
    { id: "bos-c02", q: "¿Quién del grupo buscaría señal trepando a un árbol con el teléfono en alto?", titolo: "Antena humana" },
    { id: "bos-c03", q: "¿Quién de nosotros abrazaría un roble de trescientos años y le hablaría como a un abuelo?", titolo: "Familia del roble" },
    { id: "bos-c04", q: "¿Quién del grupo quemaría todos los malvaviscos y diría que así los quería?", titolo: "Malvavisco al carbón" },
    { id: "bos-c05", q: "¿Quién de nosotros le pondría nombre a cada ardilla del bosque en la primera hora?", titolo: "Registro civil de ardillas" },
    { id: "bos-c06", q: "¿Quién del grupo juntaría una canasta de hongos y luego los tiraría todos “por si acaso”?", titolo: "¿Hongos? Mejor no" },
    { id: "bos-c07", q: "¿Quién de nosotros pondría la alarma al alba para ver salir el sol… y la apagaría sin abrir los ojos?", titolo: "Alba con los ojos cerrados" },
    { id: "bos-c08", q: "¿Quién del grupo prestaría su saco de dormir a quien tiene frío y dormiría dentro del abrigo?", titolo: "Corazón de saco de dormir" },
    { id: "bos-c09", q: "¿Quién de nosotros, si entrara un ciervo al campamento, intentaría sacarse una selfie con él?", titolo: "Selfie con el ciervo" },
    { id: "bos-c10", q: "¿Quién del grupo caería en una manada de lobos y en una semana aullaría mejor que ellos?", titolo: "Al mando de la manada" },
    { id: "bos-c11", q: "¿Quién de nosotros imitaría el canto de cada pájaro del bosque… fallando todos con total seguridad?", titolo: "Trino desafinado" },
    { id: "bos-c12", q: "¿Quién del grupo juraría “nunca más” tras una noche en carpa y al mes compraría todo el equipo?", titolo: "Nunca más (hasta junio)" },
    { id: "bos-c13", q: "¿Quién de nosotros lavaría los platos en el arroyo y vería la olla irse con la corriente?", titolo: "Olla a la deriva" },
    { id: "bos-c14", q: "¿Quién del grupo llevaría la cafetera al campamento y despertaría a todos a las seis con el aroma?", titolo: "Café del bosque" }
  ]
});

SG_CHIDINOI.posti.push({
  id: "treno", cod: "tre", nome: "En el tren nocturno", emoji: "🚆",
  adesivi: "🛏️🧳🥪🎧😴🧦📚🕶️🪟🎫☕🧸",
  entrata: [
    "Tren nocturno de las 23:40. Retraso previsto: mucho. En la litera: {P}.",
    "Seis personas, cuatro maletas, una ventana trabada. Y además, {P}.",
    "Próxima parada: quién sabe. Mientras, en el banquillo: {P}."
  ],
  immagini: [
    { id: "tre-i01", q: "¿Quién es el vecino de litera que le toca a {P}?", carte: [
      { chi: "nonno", faccia: "felice", t: "Cuenta su guerra… con los vecinos" },
      { chi: "cantante", faccia: "estasi", t: "Hace escalas de canto a las 6" },
      { chi: "impiegato", faccia: "finto", piu: { mano: "telefono" }, t: "Al teléfono con el jefe hasta la una" },
      { chi: "bimbo", faccia: "linguaccia", t: "Sube y baja la escalerita sin parar" }
    ] },
    { id: "tre-i02", q: "¿Quién es el revisor del tren nocturno de {P}?", carte: [
      { chi: "controllore", faccia: "sonno", t: "Te despierta cada hora: “¿Boleto?”" },
      { chi: "controllore", faccia: "felice", piu: { mano: "microfono" }, t: "Anuncia las paradas cantando" },
      { chi: "controllore", f: "d", faccia: "arrabbiato", t: "Multa hasta por respirar fuerte" },
      { chi: "controllore", faccia: "pensieroso", t: "Se sienta y te cuenta sus penas" }
    ] },
    { id: "tre-i03", q: "¿Quién sube a medianoche y se sienta justo enfrente de {P}?", carte: [
      { chi: "mago", faccia: "furbo", t: "Te desaparece el sándwich. En serio." },
      { chi: "nonna", faccia: "felice", t: "Destapa una lasaña, calentita" },
      { chi: "turista", faccia: "sorpreso", t: "Trae el mapa de otro tren" },
      { chi: "rockstar", faccia: "esulta", t: "Afina la guitarra sin descanso" }
    ] },
    { id: "tre-i04", q: "¿Quién es el pasajero misterioso del compartimento 6, que a {P} le da mala espina?", carte: [
      { chi: "elegante", faccia: "furbo", piu: { occhiali: "monocolo" }, t: "Monóculo, maletín y ni una palabra" },
      { chi: "nonna", faccia: "finto", t: "Teje, pero mira a todo el mundo" },
      { chi: "cuoco", faccia: "indifferente", t: "Anda con un cucharón. ¿Por qué?" },
      { chi: "capo", faccia: "pensieroso", piu: { occhiali: "sole" }, t: "Gafas de sol a las 2 de la mañana" }
    ] },
    { id: "tre-i05", q: "¿Quién pasa con el carrito de snacks delante de {P}?", carte: [
      { chi: "cameriere", faccia: "furbo", t: "Pone los precios a ojo" },
      { chi: "cameriere", f: "d", faccia: "sonno", t: "Pasa a las cuatro, adrede" },
      { chi: "cuoco", faccia: "estasi", t: "Te hace una carbonara al momento" },
      { chi: "nonno", faccia: "felice", t: "Solo tiene caramelos de menta" }
    ] },
    { id: "tre-i06", q: "¿Qué famoso viaja de incógnito en el compartimento de {P}?", carte: [
      { chi: "calciatore", faccia: "triste", piu: { occhiali: "sole" }, t: "El goleador que falló el penal" },
      { chi: "cantante", f: "d", faccia: "finto", piu: { occhiali: "sole" }, t: "La diva del pop, sin maquillaje" },
      { chi: "presentatore", faccia: "esulta", t: "El del concurso: te hace preguntas" },
      { chi: "re", faccia: "indifferente", t: "Un rey de incógnito. Con corona" }
    ] },
    { id: "tre-i07", q: "¿Quién despierta a {P} a las 5 de la mañana en el tren nocturno?", carte: [
      { chi: "animatore", faccia: "esulta", t: "“¡Gimnasia en el pasillo!”" },
      { chi: "corriere", faccia: "indifferente", t: "Un mensajero: “Paquete para usted”" },
      { chi: "vicino", faccia: "arrabbiato", t: "El vecino: busca sus pantuflas" },
      { chi: "bimbo", faccia: "felice", t: "El niño de arriba: “¿Jugamos?”" }
    ] },
    { id: "tre-i08", q: "¿Quién acompaña a {P} a la estación antes del tren nocturno?", carte: [
      { chi: "mamma", faccia: "triste", t: "Llora: “¿Te vas a la Luna?”" },
      { chi: "nonna", faccia: "felice", piu: { mano: "pizza" }, t: "Pasa sándwiches por la ventanilla" },
      { chi: "papa", faccia: "indifferente", t: "Solo piensa en el estacionamiento" },
      { chi: "cugino", faccia: "furbo", piu: { mano: "telefono" }, t: "Graba: “¡Adiós para siempre!”" }
    ] },
    { id: "tre-i09", q: "El tren llega al amanecer. ¿Quién espera a {P} en el andén?", carte: [
      { chi: "zia", faccia: "estasi", t: "La tía, con un cartel gigante" },
      { chi: "nonno", faccia: "sonno", t: "El abuelo: está ahí desde las cuatro" },
      { chi: "autista", faccia: "finto", t: "Un chófer con el nombre de otro" },
      { e: "🤷🚉", t: "Nadie: se equivocaron de día" }
    ] },
    { id: "tre-i10", q: "El vecino de litera se quita los zapatos: aroma en todo el vagón. ¿Qué hace {P}?", carte: [
      { e: "🪟❄️", t: "Abre la ventana, aunque se congele" },
      { e: "🙂💬", t: "Se lo dice con una sonrisa" },
      { e: "🌸💦", t: "Perfuma su almohada" },
      { e: "🚶🌙", t: "Se va a dormir al pasillo" }
    ] },
    { id: "tre-i11", q: "Sube un señor con el mismo boleto que {P}: la misma litera. ¿Qué hace {P}?", carte: [
      { e: "🙏", t: "Se la deja, con tal de no pelear" },
      { e: "🎫📣", t: "Llama al revisor y no se mueve" },
      { e: "😴🛏️", t: "Duerme: quien llega primero…" },
      { e: "✂️🌙", t: "Propone media noche cada uno" }
    ] },
    { id: "tre-i12", q: "Son las seis y el tren de {P} lleva cuatro horas de retraso. ¿Qué hace?", carte: [
      { e: "📝", t: "Escribe una queja de dos páginas" },
      { e: "😴😊", t: "Feliz: más tiempo para dormir" },
      { e: "😤📣", t: "Se queja con todo el vagón" },
      { e: "🍿🤝", t: "Abre unos snacks con los vecinos" }
    ] },
    { id: "tre-i13", q: "A {P} le toca la litera más alta, a un palmo del techo. ¿Qué hace?", carte: [
      { e: "🛏️⬆️", t: "Sube y no baja hasta llegar" },
      { e: "🥺", t: "Pide cambiar con una sonrisa" },
      { e: "💺", t: "Duerme en el asiento del pasillo" },
      { e: "🤕", t: "Se da tres golpes en la cabeza" }
    ] },
    { id: "tre-i14", q: "Un señor le pide a {P} que le cuide el perro hasta la próxima ciudad. ¿Cómo salió?", carte: [
      { e: "🐶🛏️", t: "El perro duerme en su litera" },
      { e: "🐶🥪", t: "Se comió su sándwich" },
      { e: "🐶❤️", t: "Ahora no lo quiere devolver" },
      { e: "🐶🏃", t: "Persecución por tres vagones" }
    ] },
    { id: "tre-i15", q: "En el compartimento de {P}, alguien ronca como una cafetera en el fuego. ¿Qué hace {P}?", carte: [
      { e: "😗🎵", t: "Silba hasta que pare" },
      { e: "📹", t: "Lo graba, para la posteridad" },
      { e: "🗣️", t: "Finge toser hasta que despierte" },
      { e: "😴🔇", t: "Tapones, y duerme como un tronco" }
    ] },
    { id: "tre-i16", q: "{P} despierta: ¡el tren está en su estación y ya arranca! ¿Qué hace?", carte: [
      { e: "🩳🧳", t: "Salta con maleta y en pijama" },
      { e: "🤷", t: "Se queda y baja en la siguiente" },
      { e: "🧳🚀", t: "Lanza la maleta y luego salta" },
      { e: "🆘🪟", t: "Pide ayuda por la ventanilla" }
    ] },
    { id: "tre-i17", q: "En el compartimento hay un enchufe para seis teléfonos. ¿Qué hace {P}?", carte: [
      { e: "🔌👑", t: "Lo ocupa de principio a fin" },
      { e: "📋🔌", t: "Organiza turnos de veinte minutos" },
      { e: "🔋😇", t: "Lo cede: “Tengo 90%”" },
      { e: "🔌🎒", t: "Saca un enchufe múltiple de 4" }
    ] },
    { id: "tre-i18", q: "Una señora quiere contarle a {P} la historia de toda su familia. ¿Qué hace {P}?", carte: [
      { e: "👂👪", t: "La escucha entera, primos incluidos" },
      { e: "😴", t: "A los 5 minutos finge dormir" },
      { e: "🗣️🗣️", t: "Cuenta la suya, todavía más larga" },
      { e: "📝🌳", t: "Le dibuja el árbol genealógico" }
    ] },
    { id: "tre-i19", q: "El vecino de litera habla en sueños y dice el nombre de {P}. ¿Qué hace {P}?", carte: [
      { e: "👆", t: "Lo despierta: “¿Qué soñabas?”" },
      { e: "💬", t: "Le contesta, a ver qué más dice" },
      { e: "🏃", t: "Cambia de litera volando" },
      { e: "👀🌙", t: "Hace como si nada. Ya no duerme" }
    ] },
    { id: "tre-i20", q: "{P} despierta y descubre que va en el tren equivocado, rumbo a otro país. ¿Qué hace?", carte: [
      { e: "🔙", t: "Baja en la primera y regresa" },
      { e: "🏔️😊", t: "Se queda: ya que está, vacaciones" },
      { e: "📞😱", t: "Llama a mamá, en pánico" },
      { e: "🎫🤝", t: "Traba amistad con el revisor" }
    ] },
    { id: "tre-i21", q: "Alguien del compartimento le pregunta a {P}: “¿Y tú a qué te dedicas?”. ¿Qué hace {P}?", carte: [
      { e: "📜", t: "La verdad, con todos los detalles" },
      { e: "🚀", t: "“Soy astronauta”" },
      { e: "❓❓", t: "Pregunta para no responder" },
      { e: "🕵️", t: "“No puedo decirlo” (muy en serio)" }
    ] },
    { id: "tre-i22", q: "Alguien reparte pastelitos a todo el compartimento, menos a {P}. ¿Qué hace {P}?", carte: [
      { e: "🙋", t: "Pregunta directo: “¿Y a mí?”" },
      { e: "😒", t: "Pone mala cara hasta llegar" },
      { e: "🍿🙅", t: "Abre sus snacks. Y no ofrece" },
      { e: "🌙🤏", t: "Espera a que duerma y toma uno" }
    ] },
    { id: "tre-i23", q: "A mitad del viaje {P} se da cuenta de que dejó la maleta en el andén. ¿Qué hace?", carte: [
      { e: "📞🔟", t: "Llama a la estación diez veces" },
      { e: "🛍️", t: "Qué más da: compra todo al llegar" },
      { e: "👕🤝", t: "Pide ropa prestada" },
      { e: "🔙🚉", t: "Baja y vuelve a buscarla" }
    ] },
    { id: "tre-i24", q: "A las 3 de la mañana {P} sale en pijama y la puerta se cierra por dentro. ¿Qué hace?", carte: [
      { e: "🚪✊", t: "Golpea hasta despertar al vagón" },
      { e: "🧳😴", t: "Duerme en el pasillo, en una maleta" },
      { e: "🩴🔍", t: "Busca al revisor, en chanclas" },
      { e: "🤝🌙", t: "Hace amistad con quien no duerme" }
    ] },
    { id: "tre-i25", q: "¿Qué saca {P} del bolso para dormir bien en la litera?", carte: [
      { e: "🎧🌊", t: "Audífonos con sonido de mar" },
      { e: "🍪🌙", t: "Galletas para la noche" },
      { e: "🩴", t: "Las pantuflas, siempre y donde sea" },
      { e: "🧣🏠", t: "La manta de casa, enorme" }
    ] },
    { id: "tre-i26", q: "A las 5 el vecino sube la cortina: amanecer en las montañas, precioso. ¿Qué hace {P}?", carte: [
      { e: "📸🌄", t: "Cien fotos, todas iguales" },
      { e: "🙈😴", t: "Baja la cortina y se da la vuelta" },
      { e: "🥺🌄", t: "Se emociona en silencio" },
      { e: "📞👵", t: "Videollama a mamá, a las 5" }
    ] },
    { id: "tre-i27", q: "¿Qué cara pone {P} cuando el vecino de litera saca una flauta a las once de la noche?", carte: [
      { lui: "sorpreso", t: "“¿Aceptas peticiones?”" },
      { lui: "arrabbiato", t: "Piensa dónde esconder la flauta" },
      { lui: "esulta", t: "Saca dos cucharas y acompaña" },
      { lui: "sonno", t: "Duerme igual, hasta mejor" }
    ] },
    { id: "tre-i28", q: "¿Qué cara pone {P} cuando el vecino de litera desenvuelve un sándwich de sardina y ajo?", carte: [
      { lui: "disgusto", t: "Bufanda en la nariz hasta llegar" },
      { lui: "innamorato", t: "Pide la mitad" },
      { lui: "finto", t: "“Qué rico huele…”" },
      { lui: "sorpreso", t: "“¿Quién sube sardinas a un tren?”" }
    ] },
    { id: "tre-i29", q: "¿Qué cara pone {P} a las seis de la mañana, cuando el revisor enciende todas las luces?", carte: [
      { lui: "sonno", t: "Antifaz abajo, y a seguir" },
      { lui: "arrabbiato", t: "Le pide el nombre al revisor" },
      { lui: "felice", t: "Ya desayunó" },
      { lui: "indifferente", t: "Ni se entera: lleva tapones" }
    ] },
    { id: "tre-i30", q: "¿Qué cara pone {P} al abrir los ojos y ver la cara del vecino a diez centímetros?", carte: [
      { lui: "terrore", t: "Grita y despierta al vagón" },
      { lui: "sorpreso", t: "“¿Nos conocemos?”" },
      { lui: "sonno", t: "Se gira y lo abraza" },
      { lui: "finto", t: "Sonríe y cierra los ojos despacio" }
    ] },
    { id: "tre-i31", q: "¿Qué cara pone {P} cuando el revisor dice: “Hay un vagón vacío, todo tuyo”?", carte: [
      { lui: "esulta", t: "Organiza ahí un baile" },
      { lui: "terrore", t: "¿Un vagón vacío, de noche? No" },
      { lui: "furbo", t: "Se lleva a todos los amigos" },
      { lui: "sonno", t: "Se estira en seis asientos" }
    ] }
  ],
  scrivi: [
    { id: "tre-s01", q: "A las 2, desde la litera de arriba, {P} le susurra al de abajo: “___”", riserve: ["¿No duermes? Yo tampoco. Hace horas","¿Tú también oíste esa vaca?","Si me caigo, atrápame. Gracias"] },
    { id: "tre-s02", q: "{P} le deja una nota al vecino: “Perdón por anoche, normalmente no ___”", riserve: ["sueño en voz alta con mi tía","duermo con los pies en tu almohada","canto rancheras a las cuatro"] },
    { id: "tre-s03", q: "El jefe del tren anuncia: “Llevamos a alguien muy especial: {P}, que ___”", riserve: ["pidió el desayuno a las 2","ronca más fuerte que la locomotora","adoptó a todo el vagón 9"] },
    { id: "tre-s04", q: "A las tres de la mañana {P} agarra el micrófono del tren. ¿Qué anuncia?", riserve: ["Quien tenga papas fritas, a la cabina 4","Próxima parada: la cama de casa","El señor del 6 ronca: despiértenlo"] },
    { id: "tre-s05", q: "Tren parado en medio de la nada, a las 4. {P} escribe al grupo: “___”", riserve: ["Si no vuelvo, el sofá es de ustedes","Veo una vaca. Me mira. Auxilio","Una hora parados. Va foto: todo oscuro"] },
    { id: "tre-s06", q: "El revisor le pregunta a {P} por qué no tiene boleto. ¿Cuál es la excusa?", riserve: ["Se lo comió un perro en el andén","Creí que era el tren de la pizza","Mi abuela maneja el tren"] },
    { id: "tre-s07", q: "Desaparece el pastel de la señora del compartimento 3. {P} investiga y acusa: “___”", riserve: ["¡Usted! Tiene migas en el bigote","El niño: está demasiado callado","Yo. Perdón, me estaba mirando"] },
    { id: "tre-s08", q: "{P} escribe una postal desde el tren nocturno: “Queridos todos, aquí ___”", riserve: ["la cama es ancha como un fideo","un señor ronca en do mayor","el revisor es mi nuevo amigo"] },
    { id: "tre-s09", q: "A las 3 el tren para y en el andén un hombre tiene un cartel para {P}. ¿Qué dice?", riserve: ["Dejaste la plancha encendida","Dice tu mamá que te abrigues","¡Bienvenidos a París! Ah, no, perdón"] },
    { id: "tre-s10", q: "{P} y sus vecinos forman un equipo para sobrevivir a la noche. ¿Cómo se llama?", riserve: ["Los Seis Sin Sueño","Litera Salvaje","Los Amigos del Sándwich Frío"] },
    { id: "tre-s11", q: "{P} escribe las instrucciones de la litera de arriba: “Para subir, ___”", riserve: ["pida ayuda y rece","quítese los zapatos y la dignidad","dos escalones, y luego improvise"] },
    { id: "tre-s12", q: "{P} despierta en una estación desconocida. ¿Qué pregunta a quien pasa por ahí?", riserve: ["¿En qué año estamos?","¿Hay tren de vuelta a mi cama?","¿Me cuida la maleta hasta Navidad?"] },
    { id: "tre-s13", q: "El diario de viaje de {P}: “2:14 a.m. ___”", riserve: ["El vecino ha vuelto a roncar","Se acabaron las galletas. Crisis","Veo luces de un pueblo. Chao, pueblo"] },
    { id: "tre-s14", q: "El vecino pregunta: “¿Le molesta si abro la ventana?”. ¿Qué responde {P}?", riserve: ["Solo si también abre su sándwich","Adelante, amo el frío polar","Abra, pero luego me abriga usted"] },
    { id: "tre-s15", q: "Parada de tres minutos: {P} baja volando y vuelve a subir con ___", riserve: ["un café y un perro","tres pizzas y una amistad nueva","la maleta de otra persona"] },
    { id: "tre-s16", q: "{P} inventa un cuento para dormir al niño de al lado: “Había una vez ___”", riserve: ["un tren que le temía a la oscuridad","un revisor sin boleto","una litera que quería ser hamaca"] },
    { id: "tre-s17", q: "Tras 12 horas de tren, {P} llama a casa. ¿Primera frase?", riserve: ["Dormí cuatro minutos en total","El señor del 6 les manda saludos","Vengan por mí: ya no tengo piernas"] },
    { id: "tre-s18", q: "{P} escribe con el dedo en la ventanilla empañada: “___”", riserve: ["Auxilio, el vecino ronca en alemán","Chao vacas, chao pueblos, chao","Aquí durmió una leyenda"] }
  ],
  disegna: [
    { id: "tre-d01", q: "Dibuja la litera de {P} después de 12 horas de viaje", su: "scena", adesivi: "🍫🍌📱🧻" },
    { id: "tre-d02", q: "Dibuja lo que ve {P} por la ventanilla a las 3 de la mañana", su: "scena", adesivi: "🌙🐄🏰🛸" },
    { id: "tre-d03", q: "Dibuja el compartimento de {P} convertido en discoteca", su: "scena", adesivi: "🪩🎶💡🕺" },
    { id: "tre-d04", q: "Dibuja el fuerte de {P} en la litera, con mantas y maletas", su: "scena", adesivi: "🧳🛡️🚫" },
    { id: "tre-d05", q: "Dibuja el tren soñado de {P}: ¿qué hay en cada vagón?", su: "scena", adesivi: "🍕🎢🛁🎠" },
    { id: "tre-d06", q: "Dibuja la estación perdida donde {P} baja por error a las 4", su: "scena", adesivi: "🐄🌾🪧🦉" },
    { id: "tre-d07", q: "Dibújale a {P} el equipo de gran viaje: riñonera, cojín y…", su: "ritratto", adesivi: "🎒🧣🗺️🔦" },
    { id: "tre-d08", q: "Dibújale a {P} el look de pasajero misterioso del tren nocturno", su: "ritratto", adesivi: "🎩🧥🗝️🔍" },
    { id: "tre-d09", q: "Dibújale a {P} el pijama con que anda por el pasillo a las 3 a.m.", su: "ritratto", adesivi: "🦄🐻⭐🌙" },
    { id: "tre-d10", q: "Dibújale a {P} todos los recuerditos que compró en las paradas", su: "ritratto", adesivi: "🧲🎩🧁🗿" },
    { id: "tre-d11", q: "Dibújale a {P} la cara de “dormí de maravilla” a las 6 de la mañana", su: "ritratto", adesivi: "☕😎✨💤" },
    { id: "tre-d12", q: "Dibújale a {P} la gorra de jefe del tren y el aire de quien manda", su: "ritratto", adesivi: "🚂🚦🎺" }
  ],
  chi: [
    { id: "tre-c01", q: "¿Quién de nosotros charlaría con alguien del tren y a las dos ya sabría toda su vida?", titolo: "Confidencias de litera" },
    { id: "tre-c02", q: "¿Quién del grupo subiría con una maleta tan grande que bloquearía el pasillo de todo el vagón?", titolo: "Maleta XXL" },
    { id: "tre-c03", q: "¿Quién de nosotros traería de casa una cena de cuatro platos, con mantel y todo?", titolo: "Vagón comedor privado" },
    { id: "tre-c04", q: "¿Quién del grupo bajaría por un café en la parada y vería irse el tren, café en mano?", titolo: "Café en el andén" },
    { id: "tre-c05", q: "¿Quién de nosotros se dormiría en el hombro de la persona desconocida de al lado?", titolo: "Almohada de un extraño" },
    { id: "tre-c06", q: "¿Quién del grupo grabaría una hora de oscuridad por la ventanilla “porque es poético”?", titolo: "Cineasta de la oscuridad" },
    { id: "tre-c07", q: "¿Quién de nosotros preguntaría “¿Ya llegamos?” en cada parada, despertando a todo el mundo?", titolo: "¿Ya llegamos?" },
    { id: "tre-c08", q: "¿Quién del grupo se acostaría en la litera de otra persona, jurando que es la suya?", titolo: "Litera invadida" },
    { id: "tre-c09", q: "¿Quién de nosotros, si el revisor pasa de noche, contestaría “¡Presente!” como en la escuela?", titolo: "¡Presente, revisor!" },
    { id: "tre-c10", q: "¿Quién del grupo subiría al tren equivocado y convencería a todo el vagón de cambiar de destino?", titolo: "Secuestro del vagón" },
    { id: "tre-c11", q: "¿Quién de nosotros cedería la litera de abajo a una señora mayor y treparía arriba sin decir nada?", titolo: "Litera de buen corazón" },
    { id: "tre-c12", q: "¿Quién del grupo hablaría a gritos por teléfono a las once de la noche, con seis en el compartimento?", titolo: "Altavoz del vagón" },
    { id: "tre-c13", q: "¿Quién de nosotros bajaría del tren con la marca de la ventanilla en media cara?", titolo: "Cara de ventanilla" },
    { id: "tre-c14", q: "¿Quién del grupo calmaría el llanto del niño de al lado haciendo muecas?", titolo: "Calmabebés del vagón" }
  ]
});

SG_CHIDINOI.posti.push({
  id: "villa", cod: "vil", nome: "En la casa embrujada", emoji: "🕯️",
  adesivi: "👻🕯️🕸️🦇🪞🔮🗝️🎃🐈‍⬛🧹📜🪑",
  entrata: [
    "Mansión Escalofríos, medianoche. Chirría una puerta: llega {P}.",
    "Tiemblan las velas, el cuadro sonríe. Esta noche, en el banquillo: {P}.",
    "El fantasma de la casa da la bienvenida. Quiere conocer a {P}."
  ],
  immagini: [
    { id: "vil-i01", q: "¿Quién es el mayordomo que le abre la puerta de la mansión a {P}?", carte: [
      { chi: "cameriere", faccia: "indifferente", piu: { mano: "tazza" }, t: "“Lo esperábamos desde 1823”" },
      { chi: "nonno", faccia: "sonno", t: "Se duerme mientras habla" },
      { chi: "cameriere", f: "d", faccia: "furbo", piu: { collo: "papillon" }, t: "Se ríe cuando no debería" },
      { chi: "mago", faccia: "pensieroso", t: "¿Tu abrigo? Desaparecido. Adiós" }
    ] },
    { id: "vil-i02", q: "¿Qué fantasma embruja el cuarto de {P}?", carte: [
      { chi: "re", faccia: "arrabbiato", t: "Un rey: quiere su trono" },
      { chi: "cuoco", faccia: "pensieroso", t: "Un chef: busca la sal desde 1800" },
      { chi: "ballerino", faccia: "estasi", t: "Un bailarín: vals a las tres" },
      { chi: "nonna", faccia: "felice", t: "Una abuela: te arropa" }
    ] },
    { id: "vil-i03", q: "{P} abre el armario para esconderse. ¿Quién está ya dentro?", carte: [
      { chi: "cugino", faccia: "furbo", t: "El primo, con papas fritas" },
      { chi: "bimbo", faccia: "arrabbiato", t: "Un niño: “Este sitio es mío”" },
      { chi: "clown", faccia: "felice", t: "Un payaso. ¿Desde cuándo? Ni idea" },
      { chi: "vicino", faccia: "indifferente", t: "El vecino: venía a quejarse" }
    ] },
    { id: "vil-i04", q: "¿Quién lleva a {P} a la casa embrujada para darle valor?", carte: [
      { chi: "nonna", faccia: "arrabbiato", t: "La abuela, chancla en mano" },
      { chi: "supereroe", faccia: "terrore", t: "Un superhéroe: grita más que nadie" },
      { chi: "calciatore", faccia: "furbo", t: "El portero: hasta ataja fantasmas" },
      { chi: "papa", faccia: "finto", t: "Papá: “Es solo el viento”" }
    ] },
    { id: "vil-i05", q: "Medianoche: el piano del salón suena solo. ¿Quién lo está tocando cuando llega {P}?", carte: [
      { chi: "rockstar", faccia: "esulta", t: "Una estrella del rock de 1700" },
      { chi: "bimbo", faccia: "pensieroso", t: "Un niño que solo sabe una canción" },
      { chi: "cantante", f: "d", faccia: "estasi", t: "Una soprano que revienta copas" },
      { e: "🐈‍⬛🎹", t: "El gato, paseando por las teclas" }
    ] },
    { id: "vil-i06", q: "¿Quién es el cocinero de la mansión que le prepara la cena a {P}?", carte: [
      { chi: "cuoco", faccia: "furbo", t: "Sopa del día: “No pregunte”" },
      { chi: "mamma", faccia: "felice", t: "Albóndigas hasta para fantasmas" },
      { chi: "vichingo", faccia: "esulta", t: "Jabalí en el desayuno" },
      { chi: "mago", faccia: "furbo", t: "Cocina en un caldero: humo verde" }
    ] },
    { id: "vil-i07", q: "En la mansión hay un fantasma que se enamora de {P}. ¿Quién es?", carte: [
      { chi: "elegante", faccia: "innamorato", t: "Un conde: poemas en los cristales" },
      { chi: "cowboy", faccia: "furbo", t: "Un vaquero: duelo de miradas" },
      { chi: "pirata", faccia: "felice", t: "Un pirata: te regala botones de oro" },
      { chi: "cantante", faccia: "triste", t: "Un cantante: te dedica sus lamentos" }
    ] },
    { id: "vil-i08", q: "A las 3 de la mañana {P} baja a la cocina. ¿Quién está frente al refrigerador?", carte: [
      { chi: "nonno", faccia: "sonno", t: "Un abuelo sonámbulo, en bata" },
      { chi: "bimbo", faccia: "linguaccia", t: "Un niño con la cuchara en la crema" },
      { chi: "mago", faccia: "sorpreso", t: "Un mago buscando ingredientes" },
      { chi: "vicino", faccia: "finto", t: "El vecino: “Vi la luz”" }
    ] },
    { id: "vil-i09", q: "En la cena hay un plato de más, para “el dueño de la casa”, que no se ve. ¿Qué hace {P}?", carte: [
      { e: "🪑🙋", t: "Se sienta ahí: total, no está" },
      { e: "🗣️👻", t: "Charla con la silla vacía" },
      { e: "🍖🤏", t: "Se come también su porción" },
      { e: "🚪🍽️", t: "Pide la cena en el cuarto" }
    ] },
    { id: "vil-i10", q: "El grupo se divide para explorar la mansión. ¿Qué hace {P}?", carte: [
      { e: "🕵️", t: "Va por libre: “¿Miedo, yo?”" },
      { e: "🧲", t: "Se pega a quien tiene más valor" },
      { e: "🚪🛡️", t: "Se queda en la entrada, “de guardia”" },
      { e: "🎬☝️", t: "“¡No separarse, como en el cine!”" }
    ] },
    { id: "vil-i11", q: "En el desván hay una muñeca de porcelana que no deja de mirar a {P}. ¿Qué hace {P}?", carte: [
      { e: "🪆↩️", t: "La gira hacia la pared" },
      { e: "📸📱", t: "Foto, y se la manda a todos" },
      { e: "🎒🪆", t: "Se la lleva de recuerdo" },
      { e: "🏃💨", t: "Sale huyendo escaleras abajo" }
    ] },
    { id: "vil-i12", q: "En la mansión se va la luz. ¿Qué hace {P}?", carte: [
      { e: "🔦👉", t: "Saca la linterna y guía a todos" },
      { e: "😱", t: "Grita y ya no para" },
      { e: "👻😈", t: "Hace “¡Buuu!” a los demás, a oscuras" },
      { e: "🤝", t: "Se agarra al primer brazo" }
    ] },
    { id: "vil-i13", q: "El mayordomo le ofrece a {P} una infusión “especial de la casa”. ¿Qué hace {P}?", carte: [
      { e: "🍵⚡", t: "Se la bebe de un trago" },
      { e: "🍵👉", t: "Antes la prueba alguien del grupo" },
      { e: "🪴", t: "La vacía en la maceta" },
      { e: "🍪❓", t: "Pregunta si hay galletita también" }
    ] },
    { id: "vil-i14", q: "Por una apuesta, retan a {P} a dormir en la habitación maldita. ¿Cómo salió?", carte: [
      { e: "😴😎", t: "Acepta y duerme de maravilla" },
      { e: "🕑🏃", t: "Acepta. A las 2 vuelve con todos" },
      { e: "🃏", t: "Sube la apuesta con otra apuesta" },
      { e: "🧸🔦", t: "Solo con 3 linternas y el peluche" }
    ] },
    { id: "vil-i15", q: "Al despertar, {P} ve su ropa perfectamente doblada. Nadie lo hizo. ¿Qué hace?", carte: [
      { e: "😍👕", t: "Le pide al fantasma que se quede" },
      { e: "🧳💨", t: "Maleta lista: se va ahora mismo" },
      { e: "🕵️☕", t: "Interroga a todos en el desayuno" },
      { e: "👕🌪️", t: "La desordena otra vez, por molestar" }
    ] },
    { id: "vil-i16", q: "Una tormenta encierra a todos en la mansión hasta el día siguiente. ¿Qué hace {P}?", carte: [
      { e: "🗺️", t: "Explora todas las habitaciones" },
      { e: "🍰🔓", t: "Asalta la cocina" },
      { e: "🃏🕯️", t: "Cartas a la luz de las velas" },
      { e: "⚡🔢", t: "No duerme y cuenta truenos" }
    ] },
    { id: "vil-i17", q: "En un armario {P} encuentra un traje de baile de hace cien años. ¿Qué hace?", carte: [
      { e: "👗💃", t: "Se lo pone y baja a desfilar" },
      { e: "🚪💥", t: "Cierra el armario de golpe" },
      { e: "🙈👻", t: "Se esconde dentro, para asustar" },
      { e: "💍🔍", t: "Revisa los bolsillos: ¿tesoros?" }
    ] },
    { id: "vil-i18", q: "El fantasma aparece frente a {P} y hace: “Bu”. ¿Qué hace {P}?", carte: [
      { e: "📢", t: "Responde “¡Bu!” más fuerte" },
      { e: "📸⚡", t: "Le saca una foto con flash" },
      { e: "🏃💨", t: "Huye y deja ahí a sus amigos" },
      { e: "🥱", t: "“¿Eso es todo?”" }
    ] },
    { id: "vil-i19", q: "Para vengarse del susto, {P} les hace una broma a sus amigos. ¿Cómo salió?", carte: [
      { e: "🚪⏳", t: "Tres horas en el armario, esperando" },
      { e: "👻🛏️", t: "Sábana en la cabeza, en el pasillo" },
      { e: "🧵🚪", t: "Puertas que chirrían con un hilo" },
      { e: "😱🪞", t: "Se asusta con su propia broma" }
    ] },
    { id: "vil-i20", q: "En la mansión hay un cuarto cerrado y {P} tiene la llave. ¿Qué hace?", carte: [
      { e: "🔓", t: "Abre ya, delante de todos" },
      { e: "🌙🤫", t: "Abre a escondidas, de noche" },
      { e: "🗝️🕳️", t: "Tira la llave al pozo" },
      { e: "🔨🗝️", t: "Subasta la llave" }
    ] },
    { id: "vil-i21", q: "El grupo huye de la mansión, pero {P} sale al final. ¿Por qué?", carte: [
      { e: "🚪🔒", t: "Quería cerrar bien la puerta" },
      { e: "🎥", t: "Seguía grabando el video" },
      { e: "🧥", t: "Buscaba su abrigo favorito" },
      { e: "👋👻", t: "Se despedía del fantasma" }
    ] },
    { id: "vil-i22", q: "¿Con qué se defiende {P} del fantasma?", carte: [
      { e: "🧄", t: "Los ajos de la abuela, en trenza" },
      { e: "🍳", t: "La sartén buena de mamá" },
      { e: "🧹", t: "La escoba, como espada" },
      { e: "🧂", t: "Sal gruesa, a puñados" }
    ] },
    { id: "vil-i23", q: "¿Qué se lleva {P} de la mansión como recuerdo?", carte: [
      { e: "🕯️", t: "Un candelabro, “prestado”" },
      { e: "🖼️👀", t: "El cuadro de los ojos que se mueven" },
      { e: "📖✨", t: "El libro de magia (nunca se sabe)" },
      { e: "🗝️", t: "Una llave de quién sabe qué" }
    ] },
    { id: "vil-i24", q: "Si {P} fuera el fantasma de la mansión, ¿qué haría toda la noche?", carte: [
      { e: "⛓️😩", t: "Cadenas y lamentos, de manual" },
      { e: "🔔🏃", t: "Toca el timbre y sale corriendo" },
      { e: "🍪", t: "Roba galletas de la despensa" },
      { e: "🧦", t: "Esconde un calcetín de cada par" }
    ] },
    { id: "vil-i25", q: "¿Qué cara pone {P} cuando el grupo decide: “La puerta del desván la abre {P}”?", carte: [
      { lui: "terrore", t: "Sostiene la linterna. Desde abajo" },
      { lui: "finto", t: "“¡Claro!” Y se ata los zapatos…" },
      { lui: "esulta", t: "Sale corriendo: ¿y si hay un tesoro?" },
      { lui: "pensieroso", t: "Ya estudia la ruta de escape" }
    ] },
    { id: "vil-i26", q: "¿Qué cara pone {P} al saber que el fantasma que hizo gritar a todos era el gato de la casa?", carte: [
      { lui: "imbarazzo", t: "“Yo gritaba por el pobre gato”" },
      { lui: "felice", t: "Mima al gato: ya pasó todo" },
      { lui: "arrabbiato", t: "Ya no le habla al gato" },
      { lui: "indifferente", t: "“Yo lo sabía” (no)" }
    ] },
    { id: "vil-i27", q: "¿Qué cara pone {P} cuando en la foto de grupo de la mansión sale una persona de más?", carte: [
      { lui: "terrore", t: "Borra la foto. Dos veces" },
      { lui: "sorpreso", t: "Cuenta: ¿somos seis o siete?" },
      { lui: "pensieroso", t: "Amplía: qué suéter tan bonito" },
      { lui: "linguaccia", t: "La publica ya mismo" }
    ] },
    { id: "vil-i28", q: "¿Qué cara pone {P} cuando el mayordomo dice: “Su cuarto es el de la cama que se mece sola”?", carte: [
      { lui: "terrore", t: "Duerme en el auto. Decidido" },
      { lui: "furbo", t: "Manda a dormir ahí al primo" },
      { lui: "sonno", t: "Perfecto: se duerme antes" },
      { lui: "estasi", t: "Siempre soñó con una cama así" }
    ] }
  ],
  scrivi: [
    { id: "vil-s01", q: "En la puerta de la mansión hay una nota del fantasma para {P}: “___”", riserve: ["Límpiate los pies, acabo de limpiar","Llegas con doscientos años de retraso","Las telarañas son mías, no tocar"] },
    { id: "vil-s02", q: "El fantasma quiere la cama de {P}. {P} intenta negociar: “___”", riserve: ["Por turnos: tú hasta las tres","Te dejo la almohada, la manta no","Va, pero sin cadenas después de las 10"] },
    { id: "vil-s03", q: "En la sesión espiritista la copa se mueve y escribe un mensaje para {P}. ¿Qué dice?", riserve: ["Devuélveme mis pantuflas","¿Fuiste tú quien acabó las galletas?","Cierra la ventana, hay corriente"] },
    { id: "vil-s04", q: "Bajo el retrato maldito, la placa dice: “{P}, ___”", riserve: ["buscaba el baño. Hace tres siglos","solo quería una foto","pidió la clave del wifi en 1823"] },
    { id: "vil-s05", q: "{P} llama al número “¿Fantasmas en casa? Llámenos”. ¿Qué dice por teléfono?", riserve: ["Hay uno que se tomó toda mi leche","Vengan, pero traigan pizzas","No es urgente: es muy simpático"] },
    { id: "vil-s06", q: "{P} pone en venta la casa embrujada. El anuncio dice: “___”", riserve: ["Vendo mansión con inquilino gratis","Gran acústica: se oyen los gritos","Ahorro: las luces se prenden solas"] },
    { id: "vil-s07", q: "El fantasma se queja de {P} con otros fantasmas: “Alguien así ___”", riserve: ["no se asusta: me ofrece té","ronca más fuerte que mis cadenas","me pide que le planche las camisas"] },
    { id: "vil-s08", q: "{P} halla un pasadizo secreto. Al fondo hay una puerta que dice: “___”", riserve: ["Baño. Por fin.","Solo para quien traiga galletas","Salida. Ah no, es broma"] },
    { id: "vil-s09", q: "Apenas fuera de la mansión, {P} escribe al grupo: “Les juro que ___”", riserve: ["el cuadro me guiñó un ojo","el fantasma llevaba pantuflas","oí reírse a la lámpara"] },
    { id: "vil-s10", q: "{P} interroga al espejo mágico de la mansión. El espejo responde: “___”", riserve: ["Ahora no: estoy reflexionando","Pregúntame después del café","Primero límpiame, luego hablamos"] },
    { id: "vil-s11", q: "{P} oye un ruido y grita en la oscuridad: “___”", riserve: ["Si vienes a robar, hay poca cosa","Si eres un fantasma, avisa antes","Tengo una chancla y sé usarla"] },
    { id: "vil-s12", q: "{P} escribe la guía turística de la mansión: “Imperdible: ___”", riserve: ["el desván, si llevan linterna","el fantasma de las 3, puntualísimo","la cocina: las galletas aún sirven"] },
    { id: "vil-s13", q: "Antes de desaparecer, el fantasma le regala a {P} una sola cosa. ¿Qué?", riserve: ["Una cadena, poco usada","El control remoto de 1950","Una sábana lavada a 90 grados"] },
    { id: "vil-s14", q: "{P} contesta el timbre de la mansión. Una voz dice: “___”", riserve: ["Abre. No, deja: ya estoy dentro","Una pizza para el señor Fantasma","¿Reservó por trescientos años?"] },
    { id: "vil-s15", q: "El gato negro de la mansión sigue a {P} a todas partes. ¿Qué le susurra {P}?", riserve: ["Si ves algo, huye tú primero","Tú sabes dónde hay galletas, ¿no?","Yo no soy el fantasma, lo juro"] },
    { id: "vil-s16", q: "{P} hace la lista para la próxima noche en la mansión. En el primer lugar: ___", riserve: ["una linterna que no se apague porque sí","un primo para mandar por delante","la abuela, que no le teme a nada"] },
    { id: "vil-s17", q: "Medianoche: el reloj de péndulo da trece campanadas. {P} comenta: “___”", riserve: ["Este reloj adelanta","¿Trece? Entonces llego tarde","Yo aquí no duermo. Chao"] },
    { id: "vil-s18", q: "El fantasma le propone un trato a {P}: “Tú te quedas aquí y yo ___”", riserve: ["me quedo con tu lugar en el sofá","contesto tus mensajes. A todos","voy a comer a casa de tu mamá"] }
  ],
  disegna: [
    { id: "vil-d01", q: "Dibújale a {P} el marco dorado y los ojos que siguen a quien pasa", su: "ritratto", adesivi: "🖼️👀✨" },
    { id: "vil-d02", q: "Dibújale a {P} el fantasma del cuadro: sábana y cadenas", su: "ritratto", adesivi: "⛓️😴" },
    { id: "vil-d03", q: "Dibújale a {P} el look noble de hace 300 años: peluca, gola y lunar", su: "ritratto", adesivi: "🎩🌹📜" },
    { id: "vil-d04", q: "Dibújale a {P} telarañas, polvo y la araña que vive ahí hace siglos", su: "ritratto", adesivi: "🕷️🐀" },
    { id: "vil-d05", q: "Dibújale a {P} colmillos de vampiro, capa y copete perfecto", su: "ritratto", adesivi: "🧛🌙🦇" },
    { id: "vil-d06", q: "Dibújale a {P} el uniforme del servicio: candelabro y ceja levantada", su: "ritratto", adesivi: "🎩🛎️" },
    { id: "vil-d07", q: "Dibuja el cuarto de {P} en la mansión, decorado por el fantasma", su: "scena", adesivi: "🛏️⛓️🕰️🧸" },
    { id: "vil-d08", q: "Dibuja la fiesta de fantasmas en el salón, en honor a {P}", su: "scena", adesivi: "🎉🎻🍰🎈" },
    { id: "vil-d09", q: "Dibuja la mansión después de que {P} la convierta en hostal", su: "scena", adesivi: "🛎️🥐⭐🌷" },
    { id: "vil-d10", q: "Dibuja la trampa para fantasmas que construyó {P}", su: "scena", adesivi: "🧲🪤🍪🧺" },
    { id: "vil-d11", q: "Dibuja el escondite de {P} durante la caza del fantasma", su: "scena", adesivi: "🛋️🧺🪴🔦" },
    { id: "vil-d12", q: "Dibújale a {P} los pelos de punta tras la noche en la mansión", su: "ritratto", adesivi: "⚡💫🕷️🌪️" }
  ],
  chi: [
    { id: "vil-c01", q: "¿Quién de nosotros confundiría una armadura con un fantasma y la retaría a duelo con un paraguas?", titolo: "Duelo con la armadura" },
    { id: "vil-c02", q: "¿Quién del grupo intentaría hacerse amigo del fantasma preguntándole cómo se llama y de dónde es?", titolo: "Té con el fantasma" },
    { id: "vil-c03", q: "¿Quién de nosotros, al oír un ruido en el desván, mandaría por delante al resto “para cubrirles la espalda”?", titolo: "Retaguardia valiente" },
    { id: "vil-c04", q: "¿Quién del grupo se asustaría de su reflejo en el espejo polvoriento del pasillo?", titolo: "Miedo al espejo" },
    { id: "vil-c05", q: "¿Quién de nosotros revolvería los cajones del fantasma en busca de joyas?", titolo: "Curiosidad del más allá" },
    { id: "vil-c06", q: "¿Quién del grupo juraría que el crujido “es solo la madera” mientras tiembla como una hoja?", titolo: "Es solo la madera" },
    { id: "vil-c07", q: "¿Quién de nosotros, para darse valor, cantaría a todo pulmón por el pasillo oscuro?", titolo: "Valor a todo pulmón" },
    { id: "vil-c08", q: "¿Quién del grupo pasaría la noche grabando un video para redes, con voz de documental?", titolo: "Cazafantasmas de likes" },
    { id: "vil-c09", q: "¿Quién de nosotros se ofrecería a cocinar y haría una sopa más aterradora que los fantasmas?", titolo: "Sopa de terror" },
    { id: "vil-c10", q: "¿Quién del grupo, con el fantasma pisándole los talones, frenaría en el pasillo para pedirle perdón?", titolo: "Perdone, señor fantasma" },
    { id: "vil-c11", q: "¿Quién de nosotros le daría la mano a quien tiene miedo en la oscuridad, sin contárselo jamás a nadie?", titolo: "Mano firme en la oscuridad" },
    { id: "vil-c12", q: "¿Quién del grupo leería en voz alta el hechizo del libro polvoriento, “solo para ver”?", titolo: "Solo para ver" },
    { id: "vil-c13", q: "¿Quién de nosotros dormiría un mes con la luz prendida tras esa noche, jurando que no tiene miedo?", titolo: "Luz siempre encendida" },
    { id: "vil-c14", q: "¿Quién del grupo haría gritar a todos paseando de noche con mascarilla facial?", titolo: "El fantasma eras tú" }
  ]
});

SG_CHIDINOI.posti.push({
  id: "isola", cod: "iso", nome: "En una isla desierta", emoji: "🏝️",
  adesivi: "🌴🥥🪵🔥🐚🦀🐢🍌⛵📜🪁🦜",
  entrata: [
    "Naufragio confirmado. Víveres: un coco. En el banquillo: {P}.",
    "En la isla: mar azul, arena blanca y cero pizzerías. Le toca a {P}.",
    "Día 1 en la isla. {P} ya preguntó dónde queda el bar de la playa."
  ],
  immagini: [
    { id: "iso-i01", q: "¿Quién naufraga en la isla con {P}?", carte: [
      { chi: "cuoco", faccia: "triste", t: "Chef de primera. Sin una sola olla" },
      { chi: "influencer", faccia: "finto", piu: { mano: "telefono" }, t: "Busca wifi debajo de cada piedra" },
      { chi: "prof", faccia: "pensieroso", piu: { mano: "libro" }, t: "Un experto, pero solo de libros" },
      { chi: "nonna", faccia: "felice", t: "La abuela que rescató su salsa" }
    ] },
    { id: "iso-i02", q: "Después de tres semanas, ¿quién llega a salvar a {P}?", carte: [
      { chi: "capitano", faccia: "sorpreso", t: "Un capitán que también se perdió" },
      { chi: "pescatore", faccia: "indifferente", t: "Un pescador, cuando termine lo suyo" },
      { chi: "bagnino", faccia: "arrabbiato", t: "El salvavidas: “¡Sal del agua ya!”" },
      { chi: "mamma", faccia: "arrabbiato", t: "Mamá, en un bote de pedales" }
    ] },
    { id: "iso-i03", q: "¿Quién vive en la choza de al lado de {P}?", carte: [
      { chi: "pirata", faccia: "sonno", t: "Un pirata jubilado" },
      { chi: "vicino", faccia: "arrabbiato", t: "El vecino: le molesta tu humo" },
      { chi: "turista", faccia: "felice", t: "Un turista que cree que es un resort" },
      { chi: "dj", faccia: "esulta", t: "DJ: cada noche, fiesta de cangrejos" }
    ] },
    { id: "iso-i04", q: "{P} se va al otro lado de la isla. ¿A quién se encuentra?", carte: [
      { chi: "re", faccia: "furbo", t: "El rey de la isla: exige reverencia" },
      { chi: "corriere", faccia: "indifferente", t: "Un repartidor: “Firme aquí”" },
      { chi: "scout", faccia: "esulta", t: "Un scout: viene por la medalla" },
      { chi: "vichingo", faccia: "sorpreso", t: "Un vikingo que se equivocó de mar" }
    ] },
    { id: "iso-i05", q: "Ya en casa, ¿quién entrevista a {P} sobre el naufragio?", carte: [
      { chi: "presentatore", faccia: "estasi", t: "Te hace llorar en horario estelar" },
      { chi: "presentatore", f: "d", faccia: "sonno", t: "Solo te pregunta qué comías" },
      { chi: "cugino", faccia: "furbo", piu: { mano: "telefono" }, t: "El primo, en vivo desde el teléfono" },
      { chi: "mamma", faccia: "arrabbiato", t: "Mamá: “¿Te pusiste protector?”" }
    ] },
    { id: "iso-i06", q: "¿Quién se sube a la balsa con {P}?", carte: [
      { chi: "capitano", faccia: "furbo", t: "Da las órdenes, pero no sabe remar" },
      { chi: "nonno", faccia: "felice", t: "Rema sin ayuda y encima canta" },
      { chi: "bimbo", faccia: "esulta", t: "Quiere un chapuzón cada 5 minutos" },
      { chi: "turista", faccia: "sonno", t: "Duerme abrazado al remo" }
    ] },
    { id: "iso-i07", q: "¿Quién llega nadando a la isla de {P}, como si nada?", carte: [
      { chi: "clown", faccia: "sorpreso", t: "Un payaso: “¿Y el circo?”" },
      { chi: "mago", faccia: "imbarazzo", t: "Un mago: el truco le salió mal" },
      { chi: "impiegato", faccia: "finto", piu: { collo: "cravatta" }, t: "Oficinista: “¡Por fin vacaciones!”" },
      { chi: "supereroe", faccia: "pensieroso", t: "Un superhéroe que perdió su vuelo" }
    ] },
    { id: "iso-i08", q: "Un crucero pasa frente a la isla y no se detiene. ¿Quién saluda a {P} desde la cubierta?", carte: [
      { chi: "animatore", faccia: "esulta", t: "El animador: pone a todos a bailar" },
      { chi: "capitano", faccia: "felice", t: "El capitán: saluda y sigue de largo" },
      { chi: "cantante", f: "d", faccia: "estasi", piu: { mano: "microfono" }, t: "Una cantante: “¡Esta va por ti!”" },
      { chi: "cameriere", faccia: "furbo", t: "Un camarero: “¡Pase al bufé!”" }
    ] },
    { id: "iso-i09", q: "¿Quién encuentra el mensaje que {P} lanzó en una botella?", carte: [
      { chi: "nonna", faccia: "felice", t: "Una abuela: te manda una receta" },
      { chi: "bimbo", faccia: "linguaccia", t: "Un niño: le hace dibujitos encima" },
      { chi: "pescatore", faccia: "indifferente", t: "Un pescador: la devuelve al mar" },
      { chi: "prof", faccia: "pensieroso", t: "Un profe: te corrige las faltas" }
    ] },
    { id: "iso-i10", q: "La marea se lleva las chanclas de {P}, las únicas de la isla. ¿Qué hace {P}?", carte: [
      { e: "🏊🩴", t: "Nada media hora para rescatarlas" },
      { e: "🍃👣", t: "Se fabrica otras con hojas" },
      { e: "🦶😎", t: "Con los pies al aire de por vida" },
      { e: "🦀👉", t: "Culpa al cangrejo. En público" }
    ] },
    { id: "iso-i11", q: "En la isla solo hay un árbol de plátanos. ¿Qué hace {P}?", carte: [
      { e: "🍌➗", t: "Los reparte en partes iguales" },
      { e: "🍌🕳️", t: "Esconde la mitad bajo la arena" },
      { e: "🪧🍌", t: "Cuelga un cartel: “Privado”" },
      { e: "🍌😋", t: "Se los come todos el primer día" }
    ] },
    { id: "iso-i12", q: "Diez días sin un plato de pasta. ¿Qué hace {P}?", carte: [
      { e: "🌿🍝", t: "Espaguetis de algas" },
      { e: "🍕✏️", t: "Dibuja una pizza y la contempla" },
      { e: "🐟🥥", t: "Pescado y coco, y tan feliz" },
      { e: "😤", t: "Pelea con todo el mundo por todo" }
    ] },
    { id: "iso-i13", q: "En la playa, {P} encuentra una radio rota. ¿Qué hace con ella?", carte: [
      { e: "🔧📻", t: "Pasa días intentando arreglarla" },
      { e: "🪑📻", t: "La usa de banquito" },
      { e: "🎧🎶", t: "Finge que funciona y hace de DJ" },
      { e: "🐟🪤", t: "La convierte en trampa para peces" }
    ] },
    { id: "iso-i14", q: "En la isla hay que repartir las tareas. ¿Con cuál se queda {P}?", carte: [
      { e: "📣👑", t: "Con el mando, y nada más" },
      { e: "🎣", t: "La pesca, lejos de todo el mundo" },
      { e: "🍳", t: "La cocina: así prueba de todo" },
      { e: "🪵☕", t: "La leña, con muchas pausas" }
    ] },
    { id: "iso-i15", q: "Tras una semana en la isla, ¿con quién empieza a hablar {P}?", carte: [
      { e: "🥥✏️", t: "Un coco con una cara pintada" },
      { e: "🦀🦀", t: "Los cangrejos, cada uno con nombre" },
      { e: "🗣️", t: "Su sombra, y le da la razón" },
      { e: "🌊🌅", t: "El mar, cada tarde al atardecer" }
    ] },
    { id: "iso-i16", q: "Una tortuga gigante pasa por la playa. ¿Qué hace {P}?", carte: [
      { e: "🐢👣", t: "La sigue para ver adónde va" },
      { e: "🐢👋", t: "La bautiza Lola y siempre la saluda" },
      { e: "🐢📜", t: "Le confía un mensaje para entregar" },
      { e: "🐢🏁", t: "La reta a una carrera. Y pierde" }
    ] },
    { id: "iso-i17", q: "El mar trae a la orilla un baúl lleno de ropa elegante. ¿Qué hace {P}?", carte: [
      { e: "🤵🥥", t: "Traje de gala para cenar coco" },
      { e: "⛺👗", t: "Arma una carpa con todo" },
      { e: "🧥🧥", t: "Se la pone toda a la vez" },
      { e: "💃🏖️", t: "Desfile de moda en la playa" }
    ] },
    { id: "iso-i18", q: "En la isla aparecen tres huevos gigantescos. ¿Qué hace {P}?", carte: [
      { e: "🍳", t: "Tortilla para todo el mundo" },
      { e: "🥚🔥", t: "Los empolla, a ver qué nace" },
      { e: "🦖😰", t: "Se aleja: la mamá será enorme" },
      { e: "🥚🖌️", t: "Les pinta nuestras caras" }
    ] },
    { id: "iso-i19", q: "Al cabo de un mes resulta que detrás de la colina hay un hotel cinco estrellas. ¿Qué hace {P}?", carte: [
      { e: "🥐🏨", t: "Va corriendo a desayunar" },
      { e: "🤫🏨", t: "Va a escondidas y no dice nada" },
      { e: "🙅🏝️", t: "No va: esto ya es una aventura" },
      { e: "😡📅", t: "Se enfurece por el mes perdido" }
    ] },
    { id: "iso-i20", q: "Llega el barco de rescate, pero solo hay sitio para la mitad del grupo. ¿Qué hace {P}?", carte: [
      { e: "🚢👋", t: "Sube ya: “¡Les mando ayuda!”" },
      { e: "🙏", t: "Se queda y deja subir a los demás" },
      { e: "🎲", t: "Propone hacer un sorteo" },
      { e: "🤝", t: "Sube solo con su persona favorita" }
    ] },
    { id: "iso-i21", q: "Llega otro náufrago y se construye una choza más bonita que la de {P}. ¿Qué hace {P}?", carte: [
      { e: "🛖📏", t: "Alarga la suya un metro. Ya mismo" },
      { e: "🍌🤝", t: "Trabaja para él, a cambio de fruta" },
      { e: "😤🪧", t: "Cartel: “Obra sin permiso”" },
      { e: "🛖🏃", t: "Se instala allí: “Vamos a medias”" }
    ] },
    { id: "iso-i22", q: "Después de un año en la isla, {P} vuelve a casa. ¿Qué es lo primero que hace?", carte: [
      { e: "🍕", t: "Una pizza entera, ya" },
      { e: "📱🔔", t: "Enciende el teléfono: 4.000 avisos" },
      { e: "🤗", t: "Corre a abrazar a mamá" },
      { e: "🚿⏳", t: "Ducha de tres horas" }
    ] },
    { id: "iso-i23", q: "¿Qué encuentra {P} en la playa y lo trata como un tesoro?", carte: [
      { e: "🧴", t: "Un frasco de champú, medio lleno" },
      { e: "🐚", t: "Una caracola rosa: “Es mía”" },
      { e: "🕶️", t: "Gafas de sol con un solo cristal" },
      { e: "🦆", t: "Un patito de goma" }
    ] },
    { id: "iso-i24", q: "¿Qué bandera planta {P} en lo alto de la isla?", carte: [
      { e: "🍕🚩", t: "Una pizza clavada en un palo" },
      { e: "🧦", t: "Un calcetín, el más limpio" },
      { e: "🏳️", t: "Bandera blanca, sin esperar" },
      { e: "🩲", t: "Su mejor ropa interior" }
    ] },
    { id: "iso-i25", q: "¿Qué usa {P} de almohada en la isla?", carte: [
      { e: "🥥", t: "Un coco durísimo" },
      { e: "🦺", t: "El chaleco salvavidas" },
      { e: "👟", t: "Los zapatos, calcetines incluidos" },
      { e: "🐢", t: "Una tortuga con mucha paciencia" }
    ] },
    { id: "iso-i26", q: "Del naufragio, ¿qué salva {P} antes que nada?", carte: [
      { e: "🔌", t: "El cargador (sin enchufe)" },
      { e: "🧴☀️", t: "El protector solar factor 50" },
      { e: "🍝", t: "Un paquete de espaguetis" },
      { e: "🧸", t: "El peluche de toda la vida" }
    ] },
    { id: "iso-i27", q: "¿Qué cara pone {P} cuando por fin abre el coco, tras tres horas, y está vacío?", carte: [
      { lui: "arrabbiato", t: "Lo tira al mar y luego lo extraña" },
      { lui: "triste", t: "Lo abraza igual" },
      { lui: "indifferente", t: "Abre otro: tiempo le sobra" },
      { lui: "sorpreso", t: "Llama a todos a ver el misterio" }
    ] },
    { id: "iso-i28", q: "¿Qué cara pone {P} al despertar con un cangrejo colgado del dedo gordo?", carte: [
      { lui: "terrore", t: "El grito se oye en el continente" },
      { lui: "arrabbiato", t: "Declara la guerra a los cangrejos" },
      { lui: "sonno", t: "Se da la vuelta, con cangrejo y todo" },
      { lui: "sorpreso", t: "“Buenos días a ti también”" }
    ] },
    { id: "iso-i29", q: "¿Qué cara pone {P} cuando un mono se escapa con sus gafas de sol?", carte: [
      { lui: "arrabbiato", t: "Lo persigue palmera arriba" },
      { lui: "linguaccia", t: "Le hace muecas desde abajo" },
      { lui: "triste", t: "Vivirá entrecerrando los ojos" },
      { lui: "furbo", t: "Le ofrece un plátano: trato hecho" }
    ] },
    { id: "iso-i30", q: "¿Qué cara pone {P} cuando llueve por primera vez sobre la choza recién terminada?", carte: [
      { lui: "triste", t: "Dice adiós a la choza que se va" },
      { lui: "arrabbiato", t: "Discute con la nube" },
      { lui: "esulta", t: "¡Ducha gratis, por fin!" },
      { lui: "indifferente", t: "Bajo una hoja, a esperar y ya" }
    ] }
  ],
  scrivi: [
    { id: "iso-s01", q: "Después de un mes en la isla, {P} da un consejo a los futuros náufragos: “___”", riserve: ["El coco no se abre con los dientes","Háganse amigos de los cangrejos ya","Tráiganse un sofá"] },
    { id: "iso-s02", q: "Mensaje de {P} en una botella: “Mamá, estoy bien. Lo único que extraño es ___”", riserve: ["tu comida de los domingos","el sofá con la forma de mi cuerpo","pelearme con mi hermano"] },
    { id: "iso-s03", q: "{P} explica a todos por qué se hundió el barco: “___”", riserve: ["Solo quería conducir un ratito","Me estaba haciendo un selfie","Intenté una vuelta en U"] },
    { id: "iso-s04", q: "{P} usa un coco como teléfono y pide ayuda. ¿Qué dice?", riserve: ["¿Hola? ¿Me pasas con mi mamá?","Una pizza. Dirección: ni idea, una isla","Espero en línea. Tiempo me sobra"] },
    { id: "iso-s05", q: "El loro de la isla repite todo el día una frase de {P}. ¿Cuál?", riserve: ["¿Quién se comió el último plátano?","Cinco minutitos y me levanto","Aquí mando yo, ¿eh?"] },
    { id: "iso-s06", q: "{P} dibuja el mapa de la isla y le pone nombre. ¿Cuál?", riserve: ["Isla de la Siesta Eterna","Coco Beach Resort (cero estrellas)","Isla Donde Nadie Me Llama"] },
    { id: "iso-s07", q: "{P} abre el “restaurante” de la isla. Plato del día: ___", riserve: ["cangrejo ofendido con guarnición de alga","coco al coco, sobre cama de coco","plátano flambeado (sin querer)"] },
    { id: "iso-s08", q: "{P} lleva tres horas intentando hacer fuego. Al palito le dice: “___”", riserve: ["Porfa, hazlo por mi mamá","Si no prendes, ceno crudo","Eres el último palito de la isla, ¿sabes?"] },
    { id: "iso-s09", q: "A {P} le llega una botella de otro náufrago. Dentro dice: “___”", riserve: ["¿Tienes abrelatas? Yo tengo frijoles","¿Tú también sin wifi? Escríbeme","Estoy en la isla de enfrente. ¡Hola!"] },
    { id: "iso-s10", q: "{P} ve acercarse un barco y prepara el discurso para los rescatistas: “___”", riserve: ["¡Por fin! ¿Traen queso rallado?","Ah. Yo estaba esperando la pizza","Un momento, que termino de broncearme"] },
    { id: "iso-s11", q: "{P} abre una tienda de recuerdos en la isla. Lo más vendido es ___", riserve: ["un coco que dice “Hola”","arena en botella con tapón de alga","la foto con el cangrejo, pose a elegir"] },
    { id: "iso-s12", q: "Muchos años después, {P} cuenta el naufragio a sus nietos, exagerando un poco: “___”", riserve: ["Luchaba contra cangrejos a diario","Olas de 30 metros. Bueno, de 2","Vencí a un tiburón. Era un atún"] },
    { id: "iso-s13", q: "Llega un turista en canoa y le pregunta a {P} cómo ir al hotel. {P} responde: “___”", riserve: ["¿Hotel? Yo vivo aquí hace seis meses","Súbeme a tu canoa y te acompaño","Todo recto y a la izquierda en el coco"] },
    { id: "iso-s14", q: "Para entrar en la choza de {P} hay que decir la contraseña. ¿Cuál es?", riserve: ["El coco más bonito es el tuyo","Cangrejo amigo, cangrejo bueno","Pies lavados, lo juro"] },
    { id: "iso-s15", q: "El día de la despedida, {P} le deja una nota a la isla: “___”", riserve: ["Gracias por la arena en todas partes","Perdón por la palmera que tiré","Te escribiría, pero no hay correo"] },
    { id: "iso-s16", q: "Cada día una gaviota le roba el pescado a {P}. Hoy {P} le grita: “___”", riserve: ["¡Al menos déjame la espina!","Te conozco: tú eres la de ayer","Hagamos negocio: tú pescas, yo cocino"] },
    { id: "iso-s17", q: "{P} le pide al camarero imaginario de la isla: “Para mí ___”", riserve: ["un coco, pero sin coco","lo de siempre: nada, bien cocido","lo que pidió el cangrejo"] }
  ],
  disegna: [
    { id: "iso-d01", q: "Dibuja la choza de {P} después de un mes en la isla", su: "scena", adesivi: "🛖🪑🛁🍍" },
    { id: "iso-d02", q: "Dibuja la trampa de {P} para pescar sin mojarse", su: "scena", adesivi: "🎣🐟🪝🪵🧺" },
    { id: "iso-d03", q: "Dibuja los amigos que {P} hace en la isla: cangrejos, tortugas y…", su: "scena", adesivi: "🐒🐬🐙🦩" },
    { id: "iso-d04", q: "Dibuja el tesoro que {P} encuentra al cavar bajo la palmera", su: "scena", adesivi: "👑🪙🧦🍝" },
    { id: "iso-d05", q: "Dibuja el barco de sus sueños que viene a salvar a {P}", su: "scena", adesivi: "🚢🍕🎉🛟" },
    { id: "iso-d06", q: "Dibuja la piscina que {P} cava a la orilla del mar", su: "scena", adesivi: "🏊🪣🛟🌊" },
    { id: "iso-d07", q: "Dibuja sobre {P} la protección contra los cocos que caen de las palmeras", su: "ritratto", adesivi: "🥥⛑️🪵🍃" },
    { id: "iso-d08", q: "Dibuja sobre {P} el loro que vive en su cabeza, con nido y todo", su: "ritratto", adesivi: "🪺🪶🍌" },
    { id: "iso-d09", q: "Dibuja sobre {P} gafas, reloj y bolso hechos a mano en la isla", su: "ritratto", adesivi: "🌺🪢🍂" },
    { id: "iso-d10", q: "Dibuja sobre {P} el disfraz de Máxima Autoridad Cangreja, con pinzas falsas", su: "ritratto", adesivi: "🦞👑✨" },
    { id: "iso-d11", q: "Dibuja sobre {P} el equipo para trepar la palmera a bajar cocos", su: "ritratto", adesivi: "🪢🧤🐒🪜" },
    { id: "iso-d12", q: "Dibuja sobre {P} la máscara de buceo hecha con dos cáscaras de coco", su: "ritratto", adesivi: "🥥🐠🫧🐙" }
  ],
  chi: [
    { id: "iso-c01", q: "¿Quién de nosotros escribiría “SOCORRO” en la arena tan chiquito que ni desde la palmera se lee?", titolo: "SOS en miniatura" },
    { id: "iso-c02", q: "¿Quién del grupo, en la isla, tomaría el mando y escribiría las leyes en la corteza de un árbol?", titolo: "Trono de palmera" },
    { id: "iso-c03", q: "¿Quién de nosotros pasaría el naufragio tomando el sol, porque “ya pasará algún barco”?", titolo: "Naufragio de vacaciones" },
    { id: "iso-c04", q: "¿Quién del grupo saldría a pescar con lanza y volvería triunfante con una chancla?", titolo: "Pesca de chanclas" },
    { id: "iso-c05", q: "¿Quién de nosotros contaría los días con rayas en la palmera… y se perdería en el cuarto?", titolo: "Cuatro rayas y ya" },
    { id: "iso-c06", q: "¿Quién del grupo levantaría el ánimo cada noche con un show de títeres hechos con cocos?", titolo: "Títeres de coco" },
    { id: "iso-c07", q: "¿Quién de nosotros repartiría el último coco entre todos, hasta con quien no hizo nada?", titolo: "Corazón de coco" },
    { id: "iso-c08", q: "¿Quién del grupo entrenaría a un mono para traer plátanos… y acabaría llevándoselos al mono?", titolo: "Al servicio del mono" },
    { id: "iso-c09", q: "¿Quién de nosotros armaría una hamaca con lianas el primer día y no se bajaría nunca más?", titolo: "Residente de la hamaca" },
    { id: "iso-c10", q: "¿Quién del grupo construiría una balsa y la vería hundirse a los dos metros, delante de todos?", titolo: "Balsa de dos metros" },
    { id: "iso-c11", q: "¿Quién de nosotros intentaría hacer pizza en una piedra ardiendo, con harina de coco?", titolo: "Pizza de coco" },
    { id: "iso-c12", q: "¿Quién del grupo, al volver de la isla, seguiría hablando como pirata seis meses más?", titolo: "Pirata de regreso" },
    { id: "iso-c13", q: "¿Quién de nosotros madrugaría más que nadie, cada mañana, para que no se apague el fuego?", titolo: "Fuego siempre encendido" },
    { id: "iso-c14", q: "¿Quién del grupo, a los dos días en la isla, ya extrañaría el tráfico y las bocinas?", titolo: "Nostalgia de las bocinas" }
  ]
});
