/* DATI in spagnolo — «Chi di Noi?», file 2
   Stessa forma del file italiano, SPENTO: non lo carica nessuno. Fatto con D:/SG-carte-lingue (24 dic 2026).
   Voci lasciate fuori: docs/spagnolo/ . Cosa serve al gioco per usarlo: docs/giochi/chidinoi.md, docs/giochi/sipero.md */
window.SG_CHIDINOI = window.SG_CHIDINOI || { posti: [], comuni: [] };

SG_CHIDINOI.posti.push({
  id: "matrimonio", cod: "mat", nome: "En la boda del primo", emoji: "💒",
  adesivi: "🎩🎀💐👗💍🍰🕺💃📸🎻🕊️🍬",
  entrata: [
    "Boda del primo. Mesa 14, la que está junto a los altavoces: {P}.",
    "Los novios llevan una hora de retraso. Mientras, todos miran a {P}.",
    "Doce platos, tres tías, un fotógrafo. Y {P} en el banquillo."
  ],
  immagini: [
    { id: "mat-i01", q: "En la boda, ¿quién se sienta junto a {P} durante seis horas de banquete?", carte: [
      { chi: "zia", faccia: "furbo", t: "Critica la ropa de todo el mundo" },
      { chi: "nonno", faccia: "sonno", t: "Duerme de la entrada al postre" },
      { chi: "bimbo", faccia: "linguaccia", t: "Te roba los dulces del plato" },
      { chi: "cugino", faccia: "indifferente", t: "Ve el partido a todo volumen" }
    ] },
    { id: "mat-i02", q: "Los novios pasan a hacerse la foto justo cuando {P} tiene la boca llena. ¿Qué hace?", carte: [
      { e: "🗿📸", t: "Sonríe sin abrir la boca: estatua" },
      { e: "😵📸", t: "Traga de golpe y sale tosiendo" },
      { e: "📜🙈", t: "Se tapa la cara con el menú" },
      { e: "😋👍", t: "Mastica y levanta el pulgar" }
    ] },
    { id: "mat-i03", q: "¿Qué cara pone {P} cuando el novio anuncia: “Ahora, nuestras fotos de la infancia. Son 400”?", carte: [
      { lui: "sonno", t: "Despierta en la foto 380" },
      { lui: "finto", t: "“¡Qué ternura!” en cada foto" },
      { lui: "esulta", t: "Espera salir en 50, mínimo" },
      { lui: "terrore", t: "Tiembla: está la de la bañera" }
    ] },
    { id: "mat-i04", q: "En el bufé, ¿quién acorrala a {P} y no para de hablar durante una hora entera?", carte: [
      { chi: "zio", faccia: "felice", t: "Te cuenta su boda del año 79" },
      { chi: "prof", faccia: "pensieroso", t: "Tu antiguo profe: “¿Y los verbos?”" },
      { chi: "cameriere", faccia: "estasi", t: "El camarero: sueña con ser cantante" },
      { chi: "vicino", faccia: "sorpreso", t: "El vecino de la abuela: sabe todo" }
    ] },
    { id: "mat-i05", q: "El fotógrafo llama a todos para la foto de grupo. ¿Dónde está {P}?", carte: [
      { e: "🎯📸", t: "En primera fila, al centro" },
      { e: "🫣🧍", t: "Detrás del tío más alto, ni rastro" },
      { e: "🐰✌️", t: "Poniéndole cuernitos al tío" },
      { e: "🚽⏳", t: "En el baño: no sale en ninguna foto" }
    ] },
    { id: "mat-i06", q: "El DJ busca a alguien para el juego de los zapatos. ¿Quién empuja a {P} al centro de la pista?", carte: [
      { chi: "sposo", f: "d", faccia: "esulta", t: "La novia en persona, con velo y todo" },
      { chi: "nonna", faccia: "furbo", t: "La abuela, con empujón de rugby" },
      { chi: "cugino", faccia: "linguaccia", t: "El primo, por venganza" },
      { chi: "animatore", faccia: "felice", t: "El animador: “¡Un aplauso!”" }
    ] },
    { id: "mat-i07", q: "Tras el sorbete, el camarero anuncia: “Ahora vienen otros cinco platos”. ¿Y {P}?", carte: [
      { e: "💪🍽️", t: "¡Bien! Eso era el calentamiento" },
      { e: "⏸️😮‍💨", t: "Pide media hora de descanso" },
      { e: "🚶🌳", t: "Da dos vueltas al jardín" },
      { e: "🍬😋", t: "Mientras, ataca la mesa de dulces" }
    ] },
    { id: "mat-i08", q: "¿Qué cara pone {P} al descubrir que todo el menú de la boda es pescado crudo?", carte: [
      { lui: "disgusto", t: "Pide un plato de pasta a escondidas" },
      { lui: "estasi", t: "Pide otra bandeja entera" },
      { lui: "finto", t: "“¡Delicioso!”, y lo esconde" },
      { lui: "pensieroso", t: "Busca la pizzería más cercana" }
    ] },
    { id: "mat-i09", q: "Son las 4 de la madrugada. ¿Quién lleva a {P} a casa después de la boda?", carte: [
      { chi: "zio", faccia: "esulta", t: "El tío, en su autito y con música" },
      { chi: "nonna", faccia: "felice", t: "La abuela: despierta y lucidísima" },
      { chi: "autista", faccia: "sonno", t: "Un taxista que ya sabe todo" },
      { chi: "cugino", faccia: "pensieroso", t: "El primo: se pierde 3 veces" }
    ] },
    { id: "mat-i10", q: "El novio le deja a {P} la música de la fiesta durante media hora. ¿Qué pasa?", carte: [
      { e: "📼🕺", t: "Solo música de los 80, sin piedad" },
      { e: "💃🎧", t: "Sus canciones, pista vacía" },
      { e: "📝🎶", t: "Va mesa por mesa pidiendo temas" },
      { e: "📻🍰", t: "Deja la radio y se va al bufé" }
    ] },
    { id: "mat-i11", q: "Llega alguien que nadie conoce y se sienta justo al lado de {P}. ¿Quién es?", carte: [
      { chi: "re", faccia: "indifferente", t: "Un rey. ¿Y quién lo invitó?" },
      { chi: "babbo", faccia: "felice", t: "Papá Noel, en pleno junio" },
      { chi: "vigile", faccia: "arrabbiato", t: "El del estacionamiento: “Una moneda”" },
      { chi: "mago", faccia: "furbo", t: "Un mago: desaparece los dulces" }
    ] },
    { id: "mat-i12", q: "Justo en el “sí, quiero”, el teléfono de {P} suena a todo volumen. ¿Qué hace {P}?", carte: [
      { e: "📵😠", t: "Lo apaga y mira feo al de al lado" },
      { e: "🤫📞", t: "Contesta: “¡Ahora no, es el sí!”" },
      { e: "👉🙄", t: "Finge que es el de otra persona" },
      { e: "🎶🙂", t: "Lo deja sonar: buena canción" }
    ] },
    { id: "mat-i13", q: "{P} va un momento al baño. Al volver, ¿quién le ha quitado el sitio en la mesa?", carte: [
      { chi: "nonno", faccia: "felice", t: "El abuelo: y ya se comió su plato" },
      { chi: "bimbo", faccia: "linguaccia", t: "Un niño: “El que fue a la villa…”" },
      { chi: "sposo", f: "d", faccia: "sonno", t: "La novia: “Descanso un momento”" },
      { chi: "cameriere", faccia: "estasi", t: "Un camarero en su hora de comer" }
    ] },
    { id: "mat-i14", q: "El camarero le tira salsa encima a {P}. ¿Qué hace {P}?", carte: [
      { e: "😂👔", t: "Se ríe y se queda en camisa" },
      { e: "🧂😤", t: "Frota con sal durante media hora" },
      { e: "🗣️👨‍🍳", t: "Pide hablar con el gerente" },
      { e: "🏠😳", t: "No se da cuenta hasta llegar a casa" }
    ] },
    { id: "mat-i15", q: "¿Qué cara pone {P} cuando el animador grita: “¡Todos a la pista para el baile en grupo!”?", carte: [
      { lui: "esulta", t: "En la pista antes del anuncio" },
      { lui: "terrore", t: "Corre a encerrarse en el baño" },
      { lui: "finto", t: "Va, pero solo mueve un pie" },
      { lui: "furbo", t: "Manda a la tía en su lugar" }
    ] },
    { id: "mat-i16", q: "En la mesa de postres, ¿quién se lleva el último pastelito un segundo antes que {P}?", carte: [
      { chi: "nonna", faccia: "furbo", t: "La abuela: “¿Era tuyo? Lástima”" },
      { chi: "bimbo", faccia: "esulta", t: "Un niño, rapidísimo" },
      { chi: "sposo", faccia: "linguaccia", t: "El novio: “Hoy decido yo”" },
      { chi: "cameriere", faccia: "indifferente", t: "El camarero: se lo lleva a la cocina" }
    ] },
    { id: "mat-i17", q: "El recuerdo de la boda es una figura de porcelana de medio metro. ¿Qué hace {P} con ella?", carte: [
      { e: "🗿🍽️", t: "La “olvida” en la mesa" },
      { e: "🛋️✨", t: "La luce en plena sala" },
      { e: "🎁🎄", t: "Se la regala en Navidad a la tía" },
      { e: "🔄🍬", t: "Pide cambiarla por dulces" }
    ] },
    { id: "mat-i18", q: "La novia lanza el ramo y le cae a {P} directo encima. ¿Qué hace {P}?", carte: [
      { e: "🙌💐", t: "Lo atrapa al vuelo, brazos en alto" },
      { e: "🏃💐", t: "Lo esquiva como un balonazo" },
      { e: "🤝💐", t: "Se lo pasa rápido a quien esté cerca" },
      { e: "😵💐", t: "Finge desmayarse de la emoción" }
    ] },
    { id: "mat-i19", q: "En el discurso, el novio da las gracias a todos por su nombre… menos a {P}. ¿Qué hace {P}?", carte: [
      { e: "😅🤷", t: "Se ríe y hace como si nada" },
      { e: "🎤🙋", t: "Toma el micrófono y se autoagradece" },
      { e: "📅😤", t: "Se lo recordará durante diez años" },
      { e: "🍰🙉", t: "Ni lo oye: está en los postres" }
    ] },
    { id: "mat-i20", q: "En la pantalla gigante sale {P} a los siete años, con un disfraz de abeja. ¿Qué hace?", carte: [
      { e: "🙇🐝", t: "Se levanta y saluda al público" },
      { e: "🙈🧻", t: "Desaparece dentro de la servilleta" },
      { e: "🕵️🐝", t: "Investiga quién entregó la foto" },
      { e: "📩🐝", t: "Pide una copia ya mismo" }
    ] },
    { id: "mat-i21", q: "El novio olvidó los anillos en casa y manda a {P} a buscarlos. ¿Qué pasa?", carte: [
      { e: "🏃💍", t: "Corre y vuelve en quince minutos" },
      { e: "🍟💍", t: "Propone dos aritos de cebolla" },
      { e: "🍝⏩", t: "“Empecemos por el banquete”" },
      { e: "☕🚗", t: "Va, pero para a tomar un café" }
    ] },
    { id: "mat-i22", q: "¿Qué cara pone {P} al ver que en la mesa de al lado las raciones son el doble?", carte: [
      { lui: "arrabbiato", t: "Exige que le cambien de mesa" },
      { lui: "indifferente", t: "Total, ya repitió tres veces" },
      { lui: "furbo", t: "Se muda allí para el postre" },
      { lui: "triste", t: "Mira fijo sus platos, en silencio" }
    ] },
    { id: "mat-i23", q: "La novia le encarga a {P} la cola del vestido durante toda la ceremonia. ¿Qué pasa?", carte: [
      { e: "👣👗", t: "La pisa y tropieza. Dos veces" },
      { e: "💂👗", t: "La sostiene como soldado en desfile" },
      { e: "📸👗", t: "La suelta para sacar fotos" },
      { e: "🌿👗", t: "La arrastra feliz por el césped" }
    ] },
    { id: "mat-i24", q: "Al final de la fiesta, ¿qué aparece en el bolsillo de {P}?", carte: [
      { e: "🍬🍬", t: "Veinte caramelos, algo derretidos" },
      { e: "🩹👞", t: "Curitas para los zapatos nuevos" },
      { e: "🍰🧻", t: "Pastel envuelto en una servilleta" },
      { e: "🎤🤫", t: "El micrófono del DJ" }
    ] },
    { id: "mat-i25", q: "Empieza el concurso sobre los novios. ¿Quién va en el equipo de {P}?", carte: [
      { chi: "nonno", faccia: "pensieroso", t: "El abuelo: a todo responde “1963”" },
      { chi: "zia", faccia: "esulta", t: "La tía: sabe más que el novio" },
      { chi: "bimbo", faccia: "felice", t: "Un niño: responde “el pastel”" },
      { chi: "prof", faccia: "indifferente", t: "El profe: levanta la mano y espera" }
    ] }
  ],
  scrivi: [
    { id: "mat-s01", q: "Como testigo de la boda, {P} confiesa: “Cuando el novio me dijo que se casaba, pensé ___”", riserve: ["que era una broma de Inocentes","adiós a las noches de videojuegos","por fin alguien que lo aguante"] },
    { id: "mat-s02", q: "{P} felicita a los novios: “Les deseo una vida llena de amor y ___”", riserve: ["de parientes que avisan antes de venir","de vecinos sin taladro","de controles remotos que no se pierden"] },
    { id: "mat-s03", q: "{P} escribe una redacción como en primaria: “La boda del primo fue bonita porque ___”", riserve: ["hubo doce platos y cero tarea","mi tía fue la locomotora del trenecito","el novio lloró más que yo"] },
    { id: "mat-s04", q: "{P} hace que el novio lea una promesa: “Desde hoy juro solemnemente ___”", riserve: ["tapar la pasta de dientes","no volver a decir “luego lo hago”","averiguar dónde está la lavadora"] },
    { id: "mat-s05", q: "En la ceremonia: “Quien tenga algo que decir, que hable ahora”. {P} levanta la mano: “___”", riserve: ["¿A qué hora se come, exactamente?","Dejé el auto en doble fila","¿Puedo ir un momento al baño?"] },
    { id: "mat-s06", q: "Como testigo, {P} cuenta: “La noche antes de la boda, el novio ___”", riserve: ["se probó el traje seis veces","llamó a su mamá a las tres de la mañana","memorizó el discurso y luego lo perdió"] },
    { id: "mat-s07", q: "En el libro de firmas, {P} deja una dedicatoria a los novios. ¿Qué escribe?", riserve: ["¡Felicidades! El pescado estaba crudo","Los quiero mucho. ¿Dónde está el baño?","Vuelvo en las bodas de plata. Mismo menú"] },
    { id: "mat-s08", q: "{P} le quita el micrófono a la banda y dedica una canción a los novios. ¿Cómo se llama?", riserve: ["Te amo aunque ronques","Por fin mi primo sentó cabeza","Veinte años lavando platos"] },
    { id: "mat-s09", q: "En el sobre de {P}, además del regalo, hay una notita: “Queridos novios, ___”", riserve: ["gástenlo bien, no en recuerditos","el resto se lo doy en abrazos","yo decoré el sobre: vale doble"] },
    { id: "mat-s10", q: "La tía le pregunta a {P} por quinta vez: “¿Y tú para cuándo?”. ¿Qué responde {P}?", riserve: ["Para cuando se acabe el bufé, tía","Cuando consiga un banquete así","Cuando dejes de preguntarme"] },
    { id: "mat-s11", q: "El novio lee una carta que {P} le escribió a los ocho años: “Cuando sea grande ___”", riserve: ["seré tu testigo y tu DJ","te devuelvo la bici que te rompí","quiero una boda con cien pasteles"] },
    { id: "mat-s12", q: "En la boda cada mesa tiene un nombre. ¿Cómo se llama la mesa de {P}?", riserve: ["Mesa “Los que repiten”","Mesa “Junto a los altavoces”","Mesa “Parientes bajo vigilancia”"] },
    { id: "mat-s13", q: "El novio le pide a {P} que sea su testigo. {P} acepta con una condición: “___”", riserve: ["el discurso lo escribes tú","al bufé paso yo primero","nada de bailecitos, por ningún motivo"] },
    { id: "mat-s14", q: "{P} le manda un audio a su amigo que no fue a la boda. ¿Qué le dice?", riserve: ["Hiciste bien: vamos por el noveno plato","Te guardé un dulce. Ya me lo comí","Aquí lloran todos: novio, tía y yo"] },
    { id: "mat-s15", q: "Detrás del auto de los novios, {P} pega un cartel: “Recién casados, ___”", riserve: ["toquen la bocina si tienen hambre","sígannos: invita el novio","los bocinazos son para la abuela"] },
    { id: "mat-s16", q: "La abuela de la novia detiene a {P}: “¿Y tú de quién eres?”. ¿Qué responde {P}?", riserve: ["De la mesa 14, señora","De nadie: vine por el pastel","Del novio. Pero él no lo sabe"] },
    { id: "mat-s17", q: "El novio le da a {P} una misión secreta para la fiesta. La notita dice: “___”", riserve: ["aleja al tío del micrófono","esconde el pastel hasta que yo llegue","saca a bailar a la abuela como sea"] }
  ],
  disegna: [
    { id: "mat-d01", q: "Dibuja sobre {P} el modelito con el que llega a la boda del primo", su: "ritratto", adesivi: "👒🌸👞🦚" },
    { id: "mat-d02", q: "Dibuja el pastel de bodas de siete pisos que eligió {P}", su: "scena", adesivi: "🍓🍫🧁🕯️" },
    { id: "mat-d03", q: "Dibuja la mesa de {P} a las 2 de la madrugada, al final de la fiesta", su: "scena", adesivi: "🧦👠🥖😴🍽️" },
    { id: "mat-d04", q: "Dibuja sobre {P} el disfraz para colarse en otra boda", su: "ritratto", adesivi: "🥸🎩🕶️🌹" },
    { id: "mat-d05", q: "Dibuja sobre {P} el arroz, el confeti y los dulces que le quedaron encima", su: "ritratto", adesivi: "🍚🎊🍝" },
    { id: "mat-d06", q: "Dibuja el rincón de fotos de la boda montado por {P}", su: "scena", adesivi: "🪞🎈🦩🖼️" },
    { id: "mat-d07", q: "Dibuja la entrada de los novios organizada por {P}", su: "scena", adesivi: "🐎🚁🎆🐘" },
    { id: "mat-d08", q: "Dibuja sobre {P} el sombrero de tía de boda, más alto que el pastel", su: "ritratto", adesivi: "🦚🍒🌺🎀" },
    { id: "mat-d09", q: "Dibuja sobre {P} el maquillaje que le hizo su sobrinita de 5 años", su: "ritratto", adesivi: "💄🌈⭐🦄" },
    { id: "mat-d10", q: "Dibuja la pista de baile como la quiere {P}: luces, humo y…", su: "scena", adesivi: "🪩💡🌫️🦩🎆" },
    { id: "mat-d11", q: "Dibuja la mesa de dulces después del paso de {P}", su: "scena", adesivi: "🍬🫙😋" },
    { id: "mat-d12", q: "Dibuja sobre {P} el peinado que le hizo a las 6 la estilista de la novia", su: "ritratto", adesivi: "💇🎀🌸✨" }
  ],
  chi: [
    { id: "mat-c01", q: "¿Quién de nosotros llegaría al corte del pastel ya con los zapatos en la mano?", titolo: "Sin zapatos para el pastel" },
    { id: "mat-c02", q: "¿Quién del grupo pasaría la boda transmitiendo en vivo para los parientes no invitados?", titolo: "En vivo desde la boda" },
    { id: "mat-c03", q: "¿Quién de nosotros llegaría a la boda con el regalo sin envolver, todavía en el auto?", titolo: "Envoltura a la carrera" },
    { id: "mat-c04", q: "¿Quién del grupo acabaría en la mesa de los niños… y la pasaría de maravilla?", titolo: "Leyenda de la mesa infantil" },
    { id: "mat-c05", q: "¿Quién de nosotros probaría la entrada y diría “este banquete ya lo comí en otra boda”?", titolo: "Crítica del banquete" },
    { id: "mat-c06", q: "¿Quién del grupo se presentaría en la boda de blanco, “sin pensarlo”?", titolo: "De blanco sin pensarlo" },
    { id: "mat-c07", q: "¿Quién de nosotros acabaría sabiendo los nombres de los parientes mejor que los propios novios?", titolo: "Registro civil de la boda" },
    { id: "mat-c08", q: "¿Quién del grupo se echaría a llorar en la ceremonia incluso antes que la novia?", titolo: "Lágrima antes que la novia" },
    { id: "mat-c09", q: "¿Quién de nosotros se sentaría en la mesa de los novios “porque había una silla libre”?", titolo: "En la mesa de los novios" },
    { id: "mat-c10", q: "¿Quién del grupo se llevaría a casa las flores de la mesa, “total, las van a tirar”?", titolo: "Flores para llevar" },
    { id: "mat-c11", q: "¿Quién de nosotros abriría el baile antes que los novios, creyendo que era su momento?", titolo: "Primer baile no autorizado" },
    { id: "mat-c12", q: "¿Quién del grupo pasaría la fiesta charlando con los camareros y acabaría sirviendo mesas?", titolo: "Al servicio de las mesas" },
    { id: "mat-c13", q: "¿Quién de nosotros, al grito de “¡beso, beso!”, golpearía la copa más fuerte que nadie?", titolo: "El alma del “¡beso, beso!”" },
    { id: "mat-c14", q: "¿Quién del grupo se equivocaría de salón y no notaría que es otra boda hasta el postre?", titolo: "Boda equivocada" }
  ]
});

SG_CHIDINOI.posti.push({
  id: "pranzo", cod: "pra", nome: "En la comida del domingo", emoji: "🍝",
  adesivi: "🍝🍖🥖🧀🥗🍰☕🍊🍕🥘🕰️🍋",
  entrata: [
    "Domingo, la una en punto, y la abuela cocinó para treinta. A la mesa: {P}.",
    "Mantel de lujo y salsa al fuego desde las seis. Hoy preside la mesa {P}.",
    "Comida en casa de la abuela: se acaba como a las seis. En el banquillo, {P}."
  ],
  immagini: [
    { id: "pra-i01", q: "A la 1:30 suena el timbre: un pariente sorpresa se sienta junto a {P}. ¿Quién es?", carte: [
      { chi: "zio", faccia: "esulta", t: "El tío lejano, cargado de regalos" },
      { chi: "cugino", faccia: "indifferente", t: "El primo, con recipientes vacíos" },
      { chi: "vicino", faccia: "estasi", t: "El vecino: “Olía desde mi casa”" },
      { chi: "prof", faccia: "sorpreso", t: "Tu antiguo profe: aún toma examen" }
    ] },
    { id: "pra-i02", q: "La abuela le llena el plato a {P} sin preguntar: cuarta ronda de canelones. ¿Qué hace {P}?", carte: [
      { e: "😋🙏", t: "Se lo come todo, para no ofender" },
      { e: "🤫🍽️", t: "Lo pasa al plato del primo" },
      { e: "✋😩", t: "Dice “basta” y se lo termina" },
      { e: "🙋🍽️", t: "Pide más: hoy es su gran día" }
    ] },
    { id: "pra-i03", q: "¿Qué cara pone {P} cuando la abuela destapa la olla y es hígado para veinte?", carte: [
      { lui: "estasi", t: "Tiene el plato listo antes que nadie" },
      { lui: "disgusto", t: "Descubre que ya no tiene hambre" },
      { lui: "finto", t: "“¡Qué aroma!”, sin respirar" },
      { lui: "sorpreso", t: "Pregunta qué es. Y se arrepiente" }
    ] },
    { id: "pra-i04", q: "La abuela está de vacaciones. ¿Quién le cocina a {P} la comida del domingo?", carte: [
      { chi: "papa", faccia: "esulta", t: "Papá: la parrilla arde desde anoche" },
      { chi: "zia", faccia: "felice", t: "La tía: todo con crema" },
      { chi: "cugino", faccia: "indifferente", t: "El primo: pasta con atún para 20" },
      { chi: "cuoco", faccia: "finto", t: "Un chef, con la abuela al teléfono" }
    ] },
    { id: "pra-i05", q: "Mamá anuncia: “Hoy nada de teléfonos en la mesa”. ¿Qué hace {P}?", carte: [
      { e: "📵😣", t: "Lo entrega y sufre en silencio" },
      { e: "🧻📱", t: "Lo esconde bajo la servilleta" },
      { e: "🚽🔁", t: "Va al baño cada diez minutos" },
      { e: "📸🍝", t: "Foto a la comida y luego lo entrega" }
    ] },
    { id: "pra-i06", q: "Después de comer, ¿quién se lleva a {P} a caminar “para bajar la comida”?", carte: [
      { chi: "nonno", faccia: "esulta", t: "El abuelo: 8 km a paso militar" },
      { chi: "zia", faccia: "furbo", t: "La tía: hasta la pastelería" },
      { chi: "papa", faccia: "sonno", t: "Papá: hasta el quiosco y ya" },
      { chi: "bimbo", faccia: "esulta", t: "El sobrinito en bici, a toda prisa" }
    ] },
    { id: "pra-i07", q: "Se descompone el lavavajillas y hay platos de veinte personas. ¿Qué hace {P}?", carte: [
      { e: "🎤🧽", t: "Lava todo cantando a grito pelado" },
      { e: "🍽️💨", t: "Seca un plato y se esfuma" },
      { e: "🏭🔁", t: "Organiza una cadena de montaje" },
      { e: "🌙🚪", t: "“Los lavo más tarde”, y se va" }
    ] },
    { id: "pra-i08", q: "Después del café, ¿quién arrastra a {P} a la partida de cartas?", carte: [
      { chi: "nonno", faccia: "arrabbiato", t: "El abuelo: quiere la revancha del 98" },
      { chi: "zia", faccia: "furbo", t: "La tía que hace trampa, y se sabe" },
      { chi: "vicino", faccia: "felice", t: "El vecino: solo sube para jugar" },
      { chi: "bimbo", faccia: "pensieroso", t: "El primito que lleva los puntos" }
    ] },
    { id: "pra-i09", q: "El primito vuelca el refresco en el mantel bueno. Todos miran a {P}, que está al lado. ¿Qué hace?", carte: [
      { e: "🦸🍊", t: "Carga con la culpa en su lugar" },
      { e: "👉🧒", t: "Señala al primito sin dudar" },
      { e: "🧂🏃", t: "Corre a buscar la sal" },
      { e: "🍽️🤫", t: "Le pone un plato encima y calla" }
    ] },
    { id: "pra-i10", q: "En la mesa, ¿quién les cuenta a todos el papelón de infancia de {P}?", carte: [
      { chi: "nonna", faccia: "felice", t: "La abuela, con el álbum de fotos" },
      { chi: "zio", faccia: "esulta", t: "El tío, con efectos de sonido" },
      { chi: "mamma", faccia: "estasi", t: "Mamá, que llora de la risa" },
      { chi: "nonno", faccia: "pensieroso", t: "El abuelo, pero se equivoca de nieto" }
    ] },
    { id: "pra-i11", q: "Un pariente lejano abraza a {P}: “¿Te acuerdas de mí? ¡Te tenía en brazos!”. ¿Qué hace {P}?", carte: [
      { e: "😃❓", t: "“¡Claro!”, y ni idea de quién es" },
      { e: "🤷", t: "Admite que no se acuerda" },
      { e: "🤗🔤", t: "Lo abraza y le cambia el nombre" },
      { e: "👀🆘", t: "Busca a mamá con la mirada" }
    ] },
    { id: "pra-i12", q: "A las seis, la abuela pregunta: “Bueno, ¿qué cenamos?” ¿Qué cara pone {P}?", carte: [
      { lui: "estasi", t: "Ya tiene su lista de pedidos" },
      { lui: "sonno", t: "Se vuelve a dormir en protesta" },
      { lui: "terrore", t: "Se inventa un compromiso a las 7" },
      { lui: "pensieroso", t: "“Algo ligero… ¿una lasaña?”" }
    ] },
    { id: "pra-i13", q: "¿Quién vigila por detrás si {P} de verdad se termina el plato?", carte: [
      { chi: "nonna", faccia: "arrabbiato", t: "La abuela: cuenta los bocados" },
      { chi: "zia", faccia: "furbo", t: "La tía, con la segunda ronda lista" },
      { chi: "bimbo", faccia: "linguaccia", t: "El primito: solo quiere papas fritas" },
      { e: "🐶👀", t: "El perro, bajo la silla, desde la 1" }
    ] },
    { id: "pra-i14", q: "El tío cuenta por décima vez la misma historia. ¿Qué hace {P}?", carte: [
      { e: "😮👂", t: "Finge que es la primera vez" },
      { e: "🏁🗣️", t: "Suelta el final antes que el tío" },
      { e: "🔁📖", t: "Le pide que cuente otra" },
      { e: "🍽️🏃", t: "Recoge la mesa para escapar" }
    ] },
    { id: "pra-i15", q: "Llega la pasta a la mesa y suena el teléfono de {P}. ¿Quién es?", carte: [
      { chi: "capo", faccia: "finto", t: "El jefe: “Solo dos minutitos”" },
      { chi: "corriere", faccia: "indifferente", t: "El repartidor: “Estoy abajo, baje”" },
      { chi: "cugino", faccia: "felice", t: "El primo: “¡Llego en 5 minutos!”" },
      { chi: "nonna", faccia: "sorpreso", t: "La abuela, desde la cocina" }
    ] },
    { id: "pra-i16", q: "Duelo en la mesa: ¿qué salsa es mejor, la de la abuela o la de la tía? Decide {P}. ¿Qué dice?", carte: [
      { e: "🤝😬", t: "“Las dos”: nadie queda contento" },
      { e: "👵🏆", t: "La abuela, obvio: es su casa" },
      { e: "😈🍝", t: "La tía, solo por ver las caras" },
      { e: "🥄🥄", t: "Quiere probarlas otra vez. Sin prisa" }
    ] },
    { id: "pra-i17", q: "Acabada la comida, todos se lanzan al sofá, pero solo caben tres. ¿Dónde termina {P}?", carte: [
      { e: "👑🛋️", t: "En el mejor sitio, para siempre" },
      { e: "🧶😴", t: "En la alfombra, panza arriba" },
      { e: "🛋️🫠", t: "En el brazo del sofá, y se resbala" },
      { e: "🛏️👵", t: "En la cama de la abuela" }
    ] },
    { id: "pra-i18", q: "¿Qué cara pone {P} cuando el abuelo anuncia: “Hoy la salsa la hice yo”?", carte: [
      { lui: "terrore", t: "Busca pan para salvarse" },
      { lui: "finto", t: "“¡Mejor que la abuela!” (falso)" },
      { lui: "esulta", t: "Pide repetir para animarlo" },
      { lui: "pensieroso", t: "Examina el plato con sospecha" }
    ] },
    { id: "pra-i19", q: "Mientras todos duermen, {P} encuentra en el refrigerador el tiramisú “para la noche”. ¿Qué hace?", carte: [
      { e: "🥄🤏", t: "Una cucharadita, y alisa la crema" },
      { e: "🐶👉", t: "Medio tiramisú: “Fue el perro”" },
      { e: "🚪😔", t: "Cierra la puerta y sufre" },
      { e: "📣🍰", t: "Despierta a todos: “¡Tiramisú!”" }
    ] },
    { id: "pra-i20", q: "{P} parte los espaguetis antes de echarlos a la olla. La abuela lo ve todo. ¿Qué hace {P}?", carte: [
      { e: "🧪🤓", t: "“Era un experimento”" },
      { e: "🧎🙏", t: "Pide perdón de rodillas" },
      { e: "👉🧑", t: "Le echa la culpa al primo" },
      { e: "🍝📏", t: "“Así caben en la olla”" }
    ] },
    { id: "pra-i21", q: "Mamá anuncia: “¡El próximo domingo cocina {P}!”. ¿Qué pasa?", carte: [
      { e: "📜🍽️", t: "Menú de seis platos" },
      { e: "🏪🤫", t: "Comida comprada, y disimula" },
      { e: "👵🤝", t: "Cocina con la abuela al lado" },
      { e: "📅🤒", t: "El domingo le surge algo urgente" }
    ] },
    { id: "pra-i22", q: "¿Qué cara pone {P} al ver que la última albóndiga se la llevó el tío?", carte: [
      { lui: "triste", t: "Mira fijo el tenedor del tío" },
      { lui: "arrabbiato", t: "Convoca consejo de familia" },
      { lui: "furbo", t: "Ya tenía tres escondidas" },
      { lui: "indifferente", t: "Total, queda otra olla" }
    ] },
    { id: "pra-i23", q: "En el plato quedó salsa de la abuela. ¿Cómo se la termina {P}?", carte: [
      { e: "🍴🥖", t: "Pan pinchado en el tenedor" },
      { e: "👆🤫", t: "Con el dedo, cuando nadie mira" },
      { e: "🥖🥖🥖", t: "Media hogaza por plato" },
      { e: "🙅🎩", t: "Jamás: eso no es de gente fina" }
    ] },
    { id: "pra-i24", q: "¿Dónde se sienta {P} en la comida del domingo?", carte: [
      { e: "👑🪑", t: "En la cabecera, quitándole al abuelo" },
      { e: "📺⚽", t: "De espaldas, con los ojos en la tele" },
      { e: "🧒🎈", t: "En la mesita de los niños" },
      { e: "🚪🏃", t: "Junto a la puerta, para huir" }
    ] },
    { id: "pra-i25", q: "En la puerta, la abuela le mete a {P} un billete a escondidas en el bolsillo. ¿Qué hace {P}?", carte: [
      { e: "🙅🔁", t: "Lo rechaza tres veces y luego acepta" },
      { e: "🤗💶", t: "Lo toma y la abraza fuerte" },
      { e: "👜🤫", t: "Se lo devuelve en el bolso" },
      { e: "🍰🎁", t: "Compra pasteles para el domingo" }
    ] },
    { id: "pra-i26", q: "En la mesa, ¿quién le hace a {P} la pregunta más incómoda delante de todos?", carte: [
      { chi: "zia", faccia: "furbo", t: "La tía: “¿Y qué hay de nuevo?”" },
      { chi: "nonno", faccia: "pensieroso", t: "El abuelo: “¿Y para cuándo la boda?”" },
      { chi: "cugino", faccia: "linguaccia", t: "El primo: “Cuenta aquella vez que…”" },
      { chi: "mamma", faccia: "estasi", t: "Mamá: “¡Anda, díselo ya!”" }
    ] }
  ],
  scrivi: [
    { id: "pra-s01", q: "{P} manda un audio al grupo “Familia” a las 12:55. ¿Qué dice?", riserve: ["Estaciono y subo. ¡Echen la pasta!","Abuela, pon otro plato. O tres","Voy tarde, pero llevo pasteles"] },
    { id: "pra-s02", q: "{P} sube una foto de la mesa de la abuela. ¿Qué pone en el texto?", riserve: ["La entrada. El postre, en seis horas","Comida ligera en casa de la abuela (no)","Si no contesto, manden refuerzos"] },
    { id: "pra-s03", q: "{P} deja una reseña de la comida de la abuela. ¿Qué escribe?", riserve: ["5 estrellas. Servicio lento pero cariñoso","Raciones enormes. Prohibido irse","Chef estricta: obliga a repetir"] },
    { id: "pra-s04", q: "{P} le explica al abuelo en qué trabaja. El abuelo resume: “___”", riserve: ["Ah, o sea que arreglas computadoras","Total, estás todo el día al teléfono","¿Trabajas en casa? ¿En pijama?"] },
    { id: "pra-s05", q: "Al final de la comida, {P} alza su refresco para brindar: “Por la abuela, que ___”", riserve: ["no ha dicho “basta” en su vida","tiene más recipientes que nietos","cocina para treinta y come una manzana"] },
    { id: "pra-s06", q: "El primito le pregunta a {P}: “¿Por qué los domingos se come tanto?”. ¿Qué responde {P}?", riserve: ["Porque el lunes se llora","Es la ley de la abuela","Estamos entrenando para Navidad"] },
    { id: "pra-s07", q: "Mamá llama a {P} a las 11: “Cuando vengas, trae ___”", riserve: ["las sillas: somos veintidós","el pan, pero del bueno","un mantel: el otro se lo llevó el perro"] },
    { id: "pra-s08", q: "Durante la siesta en el sofá, {P} habla en sueños. ¿Qué dice?", riserve: ["Abuela, ya no… bueno, el último","Me persiguen las lasañas","Tío, hiciste trampa con las cartas"] },
    { id: "pra-s09", q: "{P} le da a probar sushi a la abuela. La abuela dice: “___”", riserve: ["Rico. Pero ¿quién lo cocinó?","¿Y a esto le llamas comida?","Muy bueno. Ahora te hago pasta"] },
    { id: "pra-s10", q: "La abuela le dicta a {P} la receta de las albóndigas. En “cantidades”, {P} escribe: “___”", riserve: ["lo que haga falta, dijo ella","a ojo, hasta que se vea bien","secreto de familia, no se negocia"] },
    { id: "pra-s11", q: "Si el perro de la casa, bajo la silla de {P}, pudiera hablar, diría: “___”", riserve: ["Sé que no quieres ese pellejo","Te vi con la albóndiga. Hablemos","El domingo pasado me dabas más"] },
    { id: "pra-s12", q: "{P} se ofrece a poner la mesa. La abuela la revisa y dice: “___”", riserve: ["El tenedor va a la izquierda, mi vida","Siéntate, que solo estorbas","Bien. Ahora hazlo otra vez desde cero"] },
    { id: "pra-s13", q: "{P} lleva a alguien a la comida por primera vez. Antes de entrar le advierte: “___”", riserve: ["Si dices “basta”, la abuela dobla","Jamás digas “ya no puedo más”","El abuelo siempre gana a las cartas"] },
    { id: "pra-s14", q: "El noticiero de la una habla de la comida en casa de la abuela de {P}. El titular es: “___”", riserve: ["Abuela récord: 7 platos, 0 sobras","Alguien duerme en el sofá desde las 3","Salsa detectada desde un satélite"] },
    { id: "pra-s15", q: "A las cuatro, {P} intenta irse. La abuela se planta en la puerta: “___”", riserve: ["¿Y el café? ¿Y la fruta? ¿Y el postre?","Espera, que te envuelvo dos cositas","¿Ya? ¡Si todavía falta el segundo!"] },
    { id: "pra-s16", q: "{P} escribe el menú del domingo en la pizarra de la cocina. Última línea: “___”", riserve: ["Siesta obligatoria en el sofá","Repetir no se rechaza","Las sobras se las llevan. Todas"] },
    { id: "pra-s17", q: "{P} tiene que hacer café para veinte con una cafetera de tres tazas. Anuncia: “___”", riserve: ["La primera ronda es para quien recoja","Tacitas chiquitas, sorbitos chiquitos","Calma: es descafeinado. Creo"] }
  ],
  disegna: [
    { id: "pra-d01", q: "Dibuja la mesa de la abuela cuando se sienta {P}: nueve platos en camino", su: "scena", adesivi: "🍗🫕🍮🥟" },
    { id: "pra-d02", q: "Dibuja el refrigerador de la abuela cuando {P} lo abre a las cinco", su: "scena", adesivi: "🧊🥫🍮🫙" },
    { id: "pra-d03", q: "Dibuja cómo sienta {P} a los parientes en la mesa para evitar peleas", su: "scena", adesivi: "👵👴👶🐶🧔👩" },
    { id: "pra-d04", q: "Dibuja la cocina de la abuela después de que {P} intentó ayudar", su: "scena", adesivi: "🧯💥🧽🍅" },
    { id: "pra-d05", q: "Dibuja la bandeja de lasaña más grande del mundo, hecha para {P}", su: "scena", adesivi: "🧀🍅📏🏗️" },
    { id: "pra-d06", q: "Dibuja dónde esconde {P} el brócoli que no quiere comer", su: "scena", adesivi: "🥦🪴🐶👜" },
    { id: "pra-d07", q: "Dibuja sobre {P} la servilleta de babero y salsa por todas partes", su: "ritratto", adesivi: "🍅🧻💦" },
    { id: "pra-d08", q: "Dibuja sobre {P} la armadura contra la cuarta ración de la abuela", su: "ritratto", adesivi: "🛡️⚔️🪖" },
    { id: "pra-d09", q: "Dibuja sobre {P} la cara tras confundir un chile picante con un pimiento", su: "ritratto", adesivi: "🌶️🔥💦🧯" },
    { id: "pra-d10", q: "Dibuja sobre {P} los frascos, limones y huevos que le regala la abuela al irse", su: "ritratto", adesivi: "🫙🍋🥚🧺" },
    { id: "pra-d11", q: "Dibuja sobre {P} bufanda y corneta de estadio para ver el partido en la mesa", su: "ritratto", adesivi: "🧣📺⚽📣" },
    { id: "pra-d12", q: "Dibuja sobre {P} el suéter que tejió la abuela, con la cara del abuelo", su: "ritratto", adesivi: "🧶❤️⭐" }
  ],
  chi: [
    { id: "pra-c01", q: "¿Quién de nosotros se sentaría a la una en punto, con la servilleta ya metida en el cuello?", titolo: "Puntualidad con servilleta" },
    { id: "pra-c02", q: "¿Quién del grupo haría que el abuelo contara cómo conoció a la abuela y emocionaría a toda la mesa?", titolo: "Cronista del domingo" },
    { id: "pra-c03", q: "¿Quién de nosotros se llevaría sobras en seis recipientes de la abuela y jamás los devolvería?", titolo: "Recipientes sin retorno" },
    { id: "pra-c04", q: "¿Quién del grupo robaría albóndigas de la olla antes de que lleguen a la mesa?", titolo: "Catas no autorizadas" },
    { id: "pra-c05", q: "¿Quién de nosotros llevaría un postre comprado y diría que es casero, con la caja aún en el auto?", titolo: "Postre “casero”" },
    { id: "pra-c06", q: "¿Quién del grupo, en la mesa, apoyaría al equipo rival del tío solo para hacerlo rabiar?", titolo: "Hincha por fastidiar" },
    { id: "pra-c07", q: "¿Quién de nosotros pasaría la tarde enseñándole a la abuela a mandar audios?", titolo: "Audios para abuelas" },
    { id: "pra-c08", q: "¿Quién del grupo llegaría a las dos y media diciendo “había tráfico”… en domingo?", titolo: "Tráfico dominguero" },
    { id: "pra-c09", q: "¿Quién de nosotros, en plena comida, discutiría con un primito de nueve años… y perdería?", titolo: "Derrota ante el primito" },
    { id: "pra-c10", q: "¿Quién del grupo pelaría la manzana en una sola tira larguísima solo para lucirse?", titolo: "Artista de la cáscara" },
    { id: "pra-c11", q: "¿Quién de nosotros mandaría a la abuela a sentarse y acabaría de cocinar en su lugar?", titolo: "Relevo de la abuela" },
    { id: "pra-c12", q: "¿Quién del grupo lograría que la abuela cambie el menú: pasta al horno en vez de caldo?", titolo: "Reforma del menú" },
    { id: "pra-c13", q: "¿Quién de nosotros seguiría ahí a las siete de la tarde, esperando cenar las sobras?", titolo: "Comida que acaba en cena" },
    { id: "pra-c14", q: "¿Quién del grupo le llevaría a la abuela un ramo de flores… cortadas del jardín de su edificio?", titolo: "Flores del jardín ajeno" }
  ]
});

SG_CHIDINOI.posti.push({
  id: "condominio", cod: "con", nome: "En el edificio", emoji: "🏢",
  adesivi: "🚪🪴📦🧺👟🐈🛵🔔📮🧹🗑️🪜",
  entrata: [
    "Torre B, tercer piso, puerta 7. Aquí vive {P}, y los vecinos lo saben todo.",
    "Junta de vecinos a las nueve. Primer punto del orden del día: {P}.",
    "El ascensor no funciona desde marzo. En el quinto piso, sin aliento: {P}."
  ],
  immagini: [
    { id: "con-i01", q: "¿Quién vive justo en la puerta de enfrente de {P}?", carte: [
      { chi: "rockstar", faccia: "esulta", t: "Ensaya con la guitarra a las 11 pm" },
      { chi: "bimbo", faccia: "linguaccia", t: "Toca el timbre y sale corriendo" },
      { chi: "mago", faccia: "furbo", t: "Un mago: de su puerta salen palomas" },
      { chi: "dottore", faccia: "felice", t: "Un médico: te revisa en el ascensor" }
    ] },
    { id: "con-i02", q: "A las 2 de la mañana, en el piso de arriba suenan canicas rodando. ¿Qué hace {P}?", carte: [
      { e: "🧹⬆️", t: "Golpea el techo con la escoba" },
      { e: "🩳🔔", t: "Sube en pijama a tocar el timbre" },
      { e: "📱😤", t: "Mensaje con veneno en el grupo" },
      { e: "👂🔇", t: "Tapones en los oídos, y silencio" }
    ] },
    { id: "con-i03", q: "¿Qué cara pone {P} al abrir la puerta a las 8 y ver a la vecina con un papel “para firmar”?", carte: [
      { lui: "finto", t: "“¡Claro que sí!” (sin leer nada)" },
      { lui: "arrabbiato", t: "Cierra la puerta a media frase" },
      { lui: "felice", t: "Lo lee todo, hasta por detrás" },
      { lui: "sonno", t: "“Ahora vuelvo”, y no vuelve más" }
    ] },
    { id: "con-i04", q: "¿Quién es el administrador del edificio de {P}?", carte: [
      { chi: "avvocato", faccia: "sonno", t: "Lee el acta durante dos horas" },
      { chi: "nonno", faccia: "arrabbiato", t: "Manda desde 1974 y no se jubila" },
      { chi: "impiegato", faccia: "indifferente", t: "Solo contesta por carta certificada" },
      { chi: "influencer", faccia: "estasi", t: "Transmite las juntas en vivo" }
    ] },
    { id: "con-i05", q: "Al ascensor sube el vecino que {P} no soporta. Faltan seis pisos. ¿Qué hace {P}?", carte: [
      { e: "📱🗣️", t: "Finge una llamada importantísima" },
      { e: "☁️☀️", t: "Se pone a hablar del clima" },
      { e: "🚪🪜", t: "Baja en el siguiente y va a pie" },
      { e: "👁️👁️", t: "Lo mira sin pestañear hasta arriba" }
    ] },
    { id: "con-i06", q: "Domingo, 8 de la mañana. ¿Quién toca el timbre de {P}?", carte: [
      { chi: "vicino", faccia: "finto", t: "El vecino: “¿No tendrás un huevo?”" },
      { chi: "corriere", faccia: "indifferente", t: "El repartidor, con paquete ajeno" },
      { chi: "bimbo", faccia: "imbarazzo", t: "“¿Nos devuelve la pelota?”" },
      { chi: "vigile", faccia: "arrabbiato", t: "El agente: “¿De quién es la moto?”" }
    ] },
    { id: "con-i07", q: "Sin ascensor: {P} vive en el sexto y llega con las compras de la semana. ¿Qué hace?", carte: [
      { e: "🧗🛍️", t: "Seis pisos, una bolsa por viaje" },
      { e: "🧺🪢", t: "Sube todo con una cesta y una cuerda" },
      { e: "🔔🙏", t: "Pide ayuda al chico del primero" },
      { e: "🛍️🍕", t: "Deja todo abajo y pide una pizza" }
    ] },
    { id: "con-i08", q: "El ascensor se para entre dos pisos. ¿A quién tiene {P} ahí dentro?", carte: [
      { chi: "cantante", faccia: "estasi", t: "Cantante de ópera calentando la voz" },
      { chi: "vicino", faccia: "pensieroso", t: "El vecino: crucigrama en voz alta" },
      { chi: "corriere", faccia: "sonno", t: "El repartidor con cuarenta paquetes" },
      { chi: "bimbo", faccia: "esulta", t: "Un niño que pulsa todos los botones" }
    ] },
    { id: "con-i09", q: "Esta noche a las nueve hay junta de vecinos. ¿Qué hace {P}?", carte: [
      { e: "📋⏰", t: "Llega antes, con sus apuntes" },
      { e: "📝🏃", t: "Manda un representante y se esfuma" },
      { e: "☕🍪", t: "Solo va por las galletas" },
      { e: "😮‍💨🪑", t: "Al fondo de la sala, resoplando" }
    ] },
    { id: "con-i10", q: "¿Qué cara pone {P} al abrirse el ascensor y ver al vecino con su perro empapado?", carte: [
      { lui: "disgusto", t: "No respira durante cinco pisos" },
      { lui: "felice", t: "Lo acaricia entero y se empapa" },
      { lui: "terrore", t: "Se aplasta contra el espejo" },
      { lui: "indifferente", t: "Corre a traerle una toalla" }
    ] },
    { id: "con-i11", q: "Cuando {P} no está en casa, ¿quién recibe sus paquetes?", carte: [
      { chi: "nonna", faccia: "furbo", t: "La señora del primero: los abre" },
      { chi: "vicino", faccia: "arrabbiato", t: "El vecino: los toma de rehenes" },
      { chi: "bimbo", faccia: "esulta", t: "El niño del tercero: juega con ellos" },
      { e: "🐈📦", t: "El gato, que duerme dentro" }
    ] },
    { id: "con-i12", q: "A {P} se le cae un calcetín en la terraza de la vecina de abajo, que nunca está. ¿Qué hace?", carte: [
      { e: "🔔🔁", t: "Toca su timbre a diario todo un mes" },
      { e: "🎣🧦", t: "Intenta pescarlo con una caña" },
      { e: "🛒🧦", t: "Se compra un par nuevo" },
      { e: "🧦⬇️", t: "Deja caer el otro también" }
    ] },
    { id: "con-i13", q: "¿Quién se muda al apartamento de arriba de {P}?", carte: [
      { chi: "ballerino", f: "d", faccia: "esulta", t: "Una bailarina que zapatea a diario" },
      { chi: "nonno", faccia: "felice", t: "Un abuelo con 14 relojes de péndulo" },
      { chi: "contadino", faccia: "felice", t: "Cría seis gallinas en el balcón" },
      { chi: "dj", faccia: "esulta", t: "Un DJ que ensaya sus sesiones" }
    ] },
    { id: "con-i14", q: "En el grupo del edificio: “¿Quién dejó abierta la puerta de abajo?”. Fue {P}. ¿Qué hace?", carte: [
      { e: "🙋😅", t: "Confiesa, con tres caritas" },
      { e: "🙈📵", t: "No contesta y cruza los dedos" },
      { e: "✋🙅", t: "Escribe “¡Yo no!” antes que nadie" },
      { e: "👉📦", t: "Le echa la culpa al repartidor" }
    ] },
    { id: "con-i15", q: "¿Qué cara pone {P} al leer en el grupo: “Junta extraordinaria. Tema: {P}”?", carte: [
      { lui: "terrore", t: "Se acuerda de la bici en la entrada" },
      { lui: "furbo", t: "Ya tiene tres aliados comprados" },
      { lui: "arrabbiato", t: "Prepara un discurso de 40 minutos" },
      { lui: "esulta", t: "Por fin un poco de fama" }
    ] },
    { id: "con-i16", q: "{P} tiene que armar un armario. ¿Quién se ofrece a echar una mano?", carte: [
      { chi: "nonno", faccia: "pensieroso", t: "El abuelo del 2.º: 40 herramientas" },
      { chi: "vicino", faccia: "felice", t: "“Yo lo hago”, y lo rompe" },
      { chi: "bimbo", faccia: "furbo", t: "Un niño con las instrucciones" },
      { chi: "meccanico", faccia: "esulta", t: "El mecánico: todo al revés" }
    ] },
    { id: "con-i17", q: "A las 7 de la mañana tocan el timbre de {P} buscando a otra persona. ¿Qué hace {P}?", carte: [
      { e: "🔓😴", t: "Abre sin preguntar quién es" },
      { e: "🎭🗣️", t: "Con voz falsa: “Ya no vive aquí”" },
      { e: "🛌🔇", t: "Se vuelve a dormir como si nada" },
      { e: "👨‍🏫🔔", t: "Explica cuál es el timbre correcto" }
    ] },
    { id: "con-i18", q: "¿Quién es el portero del edificio de {P}?", carte: [
      { chi: "buttafuori", faccia: "arrabbiato", t: "Ex gorila de discoteca: “¿Quién es?”" },
      { chi: "nonno", faccia: "furbo", t: "Sabe todo de todos desde 1980" },
      { chi: "cuoco", faccia: "estasi", t: "Cocina guisos en la portería" },
      { chi: "presentatore", faccia: "felice", t: "Anuncia por micrófono quién entra" }
    ] },
    { id: "con-i19", q: "A {P} no le funciona el internet, y hay una red abierta: “Wifi_Pérez”. ¿Qué hace {P}?", carte: [
      { e: "📶🍿", t: "Se conecta y ve series" },
      { e: "🚪✊", t: "Llama a la puerta a pedir permiso" },
      { e: "📶🤏", t: "Solo para un mensaje, lo jura" },
      { e: "🔢🔓", t: "Prueba la clave “Pérez123”" }
    ] },
    { id: "con-i20", q: "{P} manda por error al grupo del edificio un audio quejándose de la vecina. ¿Y ahora?", carte: [
      { e: "🗑️🙏", t: "Lo borra y cruza los dedos" },
      { e: "✍️🤥", t: "“Perdón, era para mi prima”" },
      { e: "🚪🙇", t: "Corre a su puerta a disculparse" },
      { e: "🚪🏃", t: "Se sale del grupo. Para siempre" }
    ] },
    { id: "con-i21", q: "En agosto todo el edificio se va y le deja las llaves de sus casas a {P}. ¿Qué pasa?", carte: [
      { e: "🔑🔑🔑", t: "Anda con 40 llaves al cuello" },
      { e: "🔑❓", t: "Pierde un llavero el primer día" },
      { e: "🔦🏠", t: "Hace la ronda cada noche" },
      { e: "🔑👴", t: "Se las deja al portero: mucho estrés" }
    ] },
    { id: "con-i22", q: "Ante la puerta de {P}: un pastel y una nota, “Perdón por el ruido. El vecino”. ¿Y {P}?", carte: [
      { e: "😋🍰", t: "Se lo come y perdona a todos" },
      { e: "👃🍰", t: "Lo olfatea: no se fía" },
      { e: "🎂🎂", t: "Responde con un pastel doble" },
      { e: "🍰🔊", t: "“Rico. Pero el ruido sigue”" }
    ] },
    { id: "con-i23", q: "El portero confunde a {P} con una estrella de la tele y se lo cuenta a todos. ¿Qué hace {P}?", carte: [
      { e: "✍️⭐", t: "Firma autógrafos hasta la noche" },
      { e: "😂🙅", t: "Lo desmiente entre risas" },
      { e: "🕶️⭐", t: "Gafas oscuras, y no lo desmiente" },
      { e: "🛍️⬆️", t: "Pide que le suban las compras" }
    ] },
    { id: "con-i24", q: "A medianoche {P} se equivoca de piso, mete la llave en la puerta del vecino… y abre. ¿Y ahora?", carte: [
      { e: "🤫🏃", t: "Cierra despacito y huye" },
      { e: "👋🛋️", t: "Saluda al vecino en su sofá" },
      { e: "🏠🤷", t: "Entra: jura que es su casa" },
      { e: "🥐🙏", t: "Vuelve con el desayuno a disculparse" }
    ] },
    { id: "con-i25", q: "¿Qué cara pone {P} cuando tocan: “¡Un paquete para usted!”, y no pidió nada?", carte: [
      { lui: "sorpreso", t: "Lo abre y luego mira de quién es" },
      { lui: "esulta", t: "Se lo queda: regalo del destino" },
      { lui: "pensieroso", t: "Repasa sus compras de madrugada" },
      { lui: "furbo", t: "Firma con el nombre del vecino" }
    ] },
    { id: "con-i26", q: "El edificio vota el nuevo color de la fachada. ¿Qué vota {P}?", carte: [
      { e: "🌈🏢", t: "Arcoíris: “Así nos encuentran”" },
      { e: "⬜😐", t: "Gris, igualito que antes" },
      { e: "🍑🏖️", t: "Color durazno, ambiente playero" },
      { e: "🤷🗳️", t: "No vota. Luego se queja" }
    ] }
  ],
  scrivi: [
    { id: "con-s01", q: "En una nota en el ascensor, {P} escribe: “A quien canta en la ducha a las seis: ___”", riserve: ["al menos apréndete la letra","¿también aceptas pedidos?","mañana canto yo, y más fuerte"] },
    { id: "con-s02", q: "{P} pega un aviso en la entrada: “Quien haya ___, que pase por la puerta 7”", riserve: ["robado mi felpudo","estacionado un triciclo en el ascensor","comido mi albahaca"] },
    { id: "con-s03", q: "{P} se presenta a los vecinos nuevos: “Mucho gusto, soy {P}, quien ___”", riserve: ["canta en el ascensor, pero bajito","tiene el gato más chismoso del edificio","pierde las llaves cada martes"] },
    { id: "con-s04", q: "{P} toca todos los timbres: “Encontré en la escalera ___. ¿Es suyo?”", riserve: ["un cucharón con salsa y todo","una sola pantufla, talla 47","un hámster que ya se sabe el camino"] },
    { id: "con-s05", q: "{P} propone ponerle nombre al edificio, como a los barcos. ¿Cuál?", riserve: ["Residencial Ascensor Averiado","Villa Taladro del Domingo","Edificio Quién Dejó la Puerta Abierta"] },
    { id: "con-s06", q: "{P} entra al grupo de WhatsApp del edificio. ¿Cuál es su primer mensaje?", riserve: ["¡Hola! ¿Alguien con taladro silencioso?","¡Buenas! El gato del techo es mío","Aviso: esta noche ensayo canto"] },
    { id: "con-s07", q: "En el timbre de {P} hay desde hace años un nombre equivocado. ¿Qué dice?", riserve: ["Familia Pérez (se fueron en 1997)","Dr. Nadie","Tía Pepa y sus nueve gatos"] },
    { id: "con-s08", q: "En la junta, {P} propone una norma nueva: “A partir de hoy queda prohibido ___”", riserve: ["usar el taladro antes del mediodía","saludarse en el ascensor: qué incómodo","quejarse sin traer galletas"] },
    { id: "con-s09", q: "{P} escribe el acta de la junta de vecinos. ¿Qué dice la última línea?", riserve: ["Terminó a las 2. Acuerdos: cero","El seto se queda. La paz, no","Don Ramón se acabó las galletas"] },
    { id: "con-s10", q: "El repartidor deja un aviso en la puerta de {P}: “Pasé a las 10:02, ___”", riserve: ["sé que estás en casa: oigo la tele","el paquete lo tiene la vecina chismosa","vuelvo cuando estés en la ducha"] },
    { id: "con-s11", q: "La vecina chismosa le cuenta a todo el edificio la vida de {P}. ¿Qué dice?", riserve: ["Un paquete al día. ¿En qué trabajará?","Vuelve a las 3 cantando por la escalera","Tiene un gato que nadie ha visto jamás"] },
    { id: "con-s12", q: "Alguien le bloquea la cochera a {P}. En el parabrisas, {P} deja escrito: “___”", riserve: ["Tengo tu matrícula y mucho tiempo libre","Aquí te espero. Me traje la comida","La próxima vez estaciono encima"] },
    { id: "con-s13", q: "El día de la mudanza, {P} se despide del grupo del edificio. ¿Qué escribe?", riserve: ["¡Adiós! Al del cuarto, mi taladro","Los voy a extrañar. Las juntas, no","Las canicas eran mías. Perdónenme"] },
    { id: "con-s14", q: "En el buzón de {P} hay una nota anónima de los vecinos: “___”", riserve: ["Por favor, apréndete otra canción","Tu gato viene a cenar a nuestra casa","Te vimos. Lindo pijama"] },
    { id: "con-s15", q: "A {P} le toca limpiar las escaleras. Al cartel de “Piso mojado” le añade: “___”", riserve: ["Se camina por el barandal","Quien pase ahora, las vuelve a limpiar","Las lavé yo. Aplausos, gracias"] },
    { id: "con-s16", q: "El vecino de abajo llama: “Pero ¿qué hace ahí arriba todo el día?”. ¿Qué responde {P}?", riserve: ["Entreno tortugas para una carrera","Muevo el sofá. Otra vez","Ensayo el baile para la boda"] },
    { id: "con-s17", q: "El perro del vecino ladra cada vez que pasa {P}. Para ganárselo, {P} le dice: “___”", riserve: ["Calma, traigo jamón","Somos vecinos: tutéame","Ladra si quieres, bajito: es domingo"] }
  ],
  disegna: [
    { id: "con-d01", q: "Dibuja el pasillo de {P} después de dejar ahí todas sus cosas", su: "scena", adesivi: "🚲🛋️🌵📦" },
    { id: "con-d02", q: "Dibuja el balcón de {P} visto desde el edificio de enfrente", su: "scena", adesivi: "🧦👕🌿🍅🪁" },
    { id: "con-d03", q: "Dibuja el tablero del edificio lleno de avisos de {P}", su: "scena", adesivi: "📌📝❗😡" },
    { id: "con-d04", q: "Dibuja el ascensor después de que {P} lo decorara “para que sea acogedor”", su: "scena", adesivi: "🛋️🖼️🕯️🪞" },
    { id: "con-d05", q: "Dibuja el buzón de {P} después de un mes de vacaciones", su: "scena", adesivi: "✉️📰🍕📦" },
    { id: "con-d06", q: "Dibuja lo que ve {P} por la mirilla cuando tocan a las 3 de la madrugada", su: "scena", adesivi: "👁️🐒🎅👽" },
    { id: "con-d07", q: "Dibuja sobre {P} el look con el que baja a sacar la basura", su: "ritratto", adesivi: "🩴🧖🕶️🗑️" },
    { id: "con-d08", q: "Dibuja sobre {P} el look para la junta de vecinos", su: "ritratto", adesivi: "📋👓📏🖊️" },
    { id: "con-d09", q: "Dibuja sobre {P} todo lo que sube del sótano en un solo viaje", su: "ritratto", adesivi: "📦🚲🎄🧳🪆" },
    { id: "con-d10", q: "Dibuja el árbol de Navidad del edificio, decorado por {P} en la entrada", su: "scena", adesivi: "🎄⭐🎁🧦" },
    { id: "con-d11", q: "Dibuja sobre {P} el equipo de espionaje para oír lo que dicen los vecinos", su: "ritratto", adesivi: "👂🎧📡🔍" },
    { id: "con-d12", q: "Dibuja la casita que {P} le construye en el patio al gato del edificio", su: "scena", adesivi: "🐟🥛🛏️🧶" }
  ],
  chi: [
    { id: "con-c01", q: "¿Quién de nosotros alargaría la discusión sobre el seto en la junta hasta la medianoche?", titolo: "Juicio al seto" },
    { id: "con-c02", q: "¿Quién del grupo mandaría cada mañana al chat del edificio “Buenos días a todos” con un gif de flores?", titolo: "Buenos días con gif" },
    { id: "con-c03", q: "¿Quién de nosotros correría a la mirilla cada vez que oye llegar el ascensor?", titolo: "Ojo de mirilla" },
    { id: "con-c04", q: "¿Quién del grupo recibiría tantos paquetes que el portero acabaría de asistente personal?", titolo: "Avalancha de paquetes" },
    { id: "con-c05", q: "¿Quién de nosotros tendería ropa chorreando justo encima de la ropa de la vecina de abajo?", titolo: "Lluvia desde el tercero" },
    { id: "con-c06", q: "¿Quién del grupo prendería el taladro un domingo a las ocho, “solo para colgar un cuadrito”?", titolo: "Taladro dominical" },
    { id: "con-c07", q: "¿Quién de nosotros saludaría a todos los vecinos por su nombre… incluido el gato del cuarto?", titolo: "Saludos a todo el edificio" },
    { id: "con-c08", q: "¿Quién del grupo reciclaría tan bien que acabaría corrigiendo la basura de los vecinos?", titolo: "Inspección de la basura" },
    { id: "con-c09", q: "¿Quién de nosotros se quedaría afuera en bata tras salir solo a recoger un paquete?", titolo: "Exilio en bata" },
    { id: "con-c10", q: "¿Quién del grupo esperaría tras la puerta hasta que no quede nadie en el pasillo?", titolo: "Fantasma del pasillo" },
    { id: "con-c11", q: "¿Quién de nosotros dejaría la bici en la entrada, donde está prohibido, con una nota “5 minutos”?", titolo: "Cinco minutos eternos" },
    { id: "con-c12", q: "¿Quién del grupo se ofrecería a regar las plantas de la vecina de vacaciones… y las secaría todas?", titolo: "Terror de las macetas" },
    { id: "con-c13", q: "¿Quién de nosotros armaría en el patio la fiesta del edificio, con karaoke hasta medianoche?", titolo: "Karaoke en el patio" },
    { id: "con-c14", q: "¿Quién del grupo llevaría un pastel a los vecinos nuevos el mismísimo día de la mudanza?", titolo: "Bienvenida con pastel" }
  ]
});

SG_CHIDINOI.posti.push({
  id: "sagra", cod: "sag", nome: "En la feria del pueblo", emoji: "🎡",
  adesivi: "🎡🎠🌭🍖🎈🎯🧸🎺🪗🍭🌽🎟️",
  entrata: [
    "Feria del lechón, edición 47. Junto al escenario de la banda está {P}.",
    "Luces, juegos y olor a buñuelos. Esta noche el pueblo solo habla de {P}.",
    "Se corta la cinta y arranca la banda. En el banquillo: {P}."
  ],
  immagini: [
    { id: "sag-i01", q: "{P} llega a la feria. ¿Quién actúa esta noche en el escenario?", carte: [
      { chi: "dj", faccia: "esulta", t: "Un DJ que solo pone polca" },
      { chi: "rockstar", faccia: "esulta", t: "La banda local, siempre desafinada" },
      { chi: "presentatore", faccia: "furbo", t: "Un cómico que busca voluntarios" },
      { chi: "clown", faccia: "felice", t: "Un payaso que hace burbujas enormes" }
    ] },
    { id: "sag-i02", q: "En la feria hay toro mecánico, y todos miran a {P}. ¿Qué pasa?", carte: [
      { e: "🤠⏱️", t: "Aguanta diez segundos: leyenda" },
      { e: "💥🐂", t: "Se cae al medio segundo" },
      { e: "🐷🙅", t: "“Después del lechón, ni hablar”" },
      { e: "📣🙌", t: "Anima desde la valla" }
    ] },
    { id: "sag-i03", q: "¿Qué cara pone {P} al bajar del remolino después de diez vueltas?", carte: [
      { lui: "esulta", t: "“¡Otra vuelta!”" },
      { lui: "disgusto", t: "Busca un banco, urgente" },
      { lui: "terrore", t: "Sigue con las manos en la barra" },
      { lui: "indifferente", t: "Durante el viaje hasta merendó" }
    ] },
    { id: "sag-i04", q: "¿Quién consigue venderle a {P} lo más inútil de la feria?", carte: [
      { chi: "contadino", faccia: "furbo", t: "El granjero: 4 kilos de calabazas" },
      { chi: "cuoco", faccia: "estasi", t: "El vendedor de ollas mágicas" },
      { chi: "nonna", faccia: "felice", t: "Una abuela con tapetes de ganchillo" },
      { chi: "bimbo", faccia: "finto", t: "Un niño que vende piedras pintadas" }
    ] },
    { id: "sag-i05", q: "En la rifa benéfica, {P} gana un frasco de pepinillos tamaño familiar. ¿Qué hace?", carte: [
      { e: "🥳🫙", t: "Lo celebra como si fuera un auto" },
      { e: "🤲👵", t: "Se lo regala a la señora de al lado" },
      { e: "🔁🎟️", t: "Juega otra vez: quiere otro premio" },
      { e: "🫙🍴", t: "Lo abre e invita a todo el mundo" }
    ] },
    { id: "sag-i06", q: "Tira y afloja entre barrios. ¿Quién va en el equipo de {P}?", carte: [
      { chi: "nonno", faccia: "arrabbiato", t: "Un abuelo que nunca suelta" },
      { chi: "calciatore", faccia: "esulta", t: "El goleador del pueblo" },
      { chi: "bimbo", faccia: "pensieroso", t: "Un niño de seis años, muy serio" },
      { chi: "cuoco", faccia: "felice", t: "El del lechón, con delantal" }
    ] },
    { id: "sag-i07", q: "En el tiro al blanco, a {P} le falta un acierto para el premio gordo. Último tiro. ¿Qué pasa?", carte: [
      { e: "🎯😬", t: "Apunta diez segundos y falla" },
      { e: "🕵️🎯", t: "“¡El blanco está arreglado!”" },
      { e: "🎯🎉", t: "¡En el centro! Salta de alegría" },
      { e: "🔁🎟️", t: "Paga y repite hasta ganar" }
    ] },
    { id: "sag-i08", q: "La tele local quiere entrevistar a {P} sobre la feria. ¿Quién lleva el micrófono?", carte: [
      { chi: "presentatore", faccia: "estasi", t: "Un presentador con traje brillante" },
      { chi: "influencer", f: "d", faccia: "felice", t: "Una influencer que anda despistada" },
      { chi: "nonno", faccia: "furbo", t: "Un abuelo que pregunta lo que quiere" },
      { chi: "bimbo", faccia: "esulta", t: "Un niño con micrófono de juguete" }
    ] },
    { id: "sag-i09", q: "En el bingo de la plaza, a {P} le falta un número. Sale, pero alguien grita “¡Bingo!” antes. ¿Y {P}?", carte: [
      { e: "📣🙋", t: "Grita “¡BINGO!” igual" },
      { e: "🔍🔢", t: "Revisa número por número" },
      { e: "🗑️😔", t: "Estruja el cartón" },
      { e: "👏😬", t: "Felicita con los dientes apretados" }
    ] },
    { id: "sag-i10", q: "En plena feria empieza a diluviar. ¿Qué hace {P}?", carte: [
      { e: "☔🐷", t: "Bajo la carpa del lechón" },
      { e: "💃🌧️", t: "Baila bajo la lluvia" },
      { e: "🚗💨", t: "Corre al auto, y adiós" },
      { e: "🗑️🧥", t: "Capa hecha con una bolsa de basura" }
    ] },
    { id: "sag-i11", q: "{P} pierde la rifa por un número. ¿Quién tiene el boleto ganador, justo el de al lado?", carte: [
      { chi: "bimbo", faccia: "esulta", t: "Un niño que llora de alegría" },
      { chi: "nonna", faccia: "furbo", t: "La abuela que gana todos los años" },
      { chi: "zio", faccia: "sorpreso", t: "El tío, que no sabía que jugaba" },
      { chi: "vigile", faccia: "felice", t: "El agente que pasaba por allí" }
    ] },
    { id: "sag-i12", q: "{P} compra el algodón de azúcar más grande de toda la feria. ¿Cómo acaba?", carte: [
      { e: "😋⚡", t: "Desaparece antes de llegar a la mesa" },
      { e: "🤲☁️", t: "Un mechón para cada uno" },
      { e: "☁️💇", t: "Pegado al pelo en dos minutos" },
      { e: "🏆☁️", t: "En alto toda la noche, como trofeo" }
    ] },
    { id: "sag-i13", q: "¿Qué cara pone {P} cuando anuncian por el altavoz: “Se acabó el lechón”?", carte: [
      { lui: "triste", t: "Huele el aire con nostalgia" },
      { lui: "arrabbiato", t: "Quiere hablar con la organización" },
      { lui: "indifferente", t: "Trae tres sándwiches en la mochila" },
      { lui: "furbo", t: "El del lechón le guardó uno" }
    ] },
    { id: "sag-i14", q: "En el desfile, ¿quién conduce el tractor donde va {P}?", carte: [
      { chi: "contadino", faccia: "sonno", t: "El granjero, a tres por hora" },
      { chi: "nonno", faccia: "esulta", t: "El abuelo, que adelanta a la banda" },
      { chi: "bimbo", faccia: "furbo", t: "Un niño: “Si es todo derecho”" },
      { chi: "vigile", faccia: "arrabbiato", t: "El agente, que lo persigue a pie" }
    ] },
    { id: "sag-i15", q: "En la carrera de sacos, {P} va a la cabeza a mitad de camino. ¿Qué pasa?", carte: [
      { e: "🙌💥", t: "Festeja antes de tiempo y cae" },
      { e: "🏆🛍️", t: "Vuelta de honor dentro del saco" },
      { e: "🧒🏁", t: "Frena y deja ganar a un niño" },
      { e: "🔁😤", t: "Pierde y exige repetirla" }
    ] },
    { id: "sag-i16", q: "El estacionamiento de la feria es un campo lleno de barro. ¿Qué hace {P}?", carte: [
      { e: "🚶📏", t: "Estaciona a dos kilómetros" },
      { e: "🚗💪", t: "Se atasca: empujan entre todos" },
      { e: "🧒🔑", t: "Le deja el auto a un muchacho" },
      { e: "🚲😎", t: "Llega en bici y saluda a todos" }
    ] },
    { id: "sag-i17", q: "En las sillas voladoras, ¿quién va en la silla de detrás de {P}?", carte: [
      { chi: "bimbo", faccia: "linguaccia", t: "Un niño que empuja en cada vuelta" },
      { chi: "nonna", faccia: "esulta", t: "La abuela, que grita de gusto" },
      { chi: "cugino", faccia: "furbo", t: "El primo: solo filma los gritos" },
      { chi: "nonno", faccia: "sonno", t: "El abuelo, que se queda dormido" }
    ] },
    { id: "sag-i18", q: "A las 11 de la noche empiezan los fuegos artificiales. ¿Qué hace {P}?", carte: [
      { e: "📱🎆", t: "Los graba todos sin mirarlos" },
      { e: "🧐🎆", t: "“Pero los del año pasado…”" },
      { e: "😮🎆", t: "Grita “¡Oooh!” más que los niños" },
      { e: "🙉⏳", t: "Se tapa los oídos y cuenta minutos" }
    ] },
    { id: "sag-i19", q: "En el puesto de buñuelos hay una fila larguísima. ¿Qué hace {P}?", carte: [
      { e: "🗣️🤝", t: "Hace amistad con toda la fila" },
      { e: "☝️🏃", t: "“¡Solo quiero uno!”, y se cuela" },
      { e: "🚗🏘️", t: "Se va a la feria del pueblo vecino" },
      { e: "📲🧍", t: "Manda a un amigo a hacerla" }
    ] },
    { id: "sag-i20", q: "{P} acaba desfilando con la banda por error. ¿Quién marcha a su lado?", carte: [
      { chi: "nonno", faccia: "pensieroso", t: "El abuelo del tambor, a destiempo" },
      { chi: "bimbo", faccia: "indifferente", t: "Un niño con triángulo, muy serio" },
      { chi: "vigile", faccia: "furbo", t: "El agente: dirige tráfico y banda" },
      { chi: "prof", f: "d", faccia: "estasi", t: "La profe de música de la escuela" }
    ] },
    { id: "sag-i21", q: "{P} gana el primer premio de la rifa: un cerdito de verdad. ¿Qué hace?", carte: [
      { e: "🐷❤️", t: "Lo lleva a casa y le pone nombre" },
      { e: "🔄🚲", t: "Lo cambia por el segundo premio" },
      { e: "🐷🏡", t: "Lo regala a la granja del pueblo" },
      { e: "🐷🤗", t: "Lo carga en brazos toda la noche" }
    ] },
    { id: "sag-i22", q: "La comisión de fiestas invita a {P} a desfilar en la carroza de flores, con banda de honor. ¿Qué hace?", carte: [
      { e: "👑👋", t: "Saluda como en un desfile real" },
      { e: "💐🫣", t: "Se esconde detrás de las flores" },
      { e: "🍬🎯", t: "Lanza caramelos a los niños" },
      { e: "🙅➡️", t: "Dice que no y manda a un amigo" }
    ] },
    { id: "sag-i23", q: "El del lechón desaparece una hora y le deja el puesto a {P}, con fila y todo. ¿Qué pasa?", carte: [
      { e: "🥪🥪", t: "Sándwiches gigantes: pura pérdida" },
      { e: "🤫🐷", t: "La piel crujiente, solo para amigos" },
      { e: "😋🐷", t: "Se come medio lechón" },
      { e: "📈🏷️", t: "Sube precios y vende el doble" }
    ] },
    { id: "sag-i24", q: "El cantante de la noche llama a {P} al escenario a cantar a dúo ante todo el pueblo. ¿Qué hace?", carte: [
      { e: "🎤🔁", t: "Canta y pide otra" },
      { e: "🎤👥", t: "Le pasa el micrófono al público" },
      { e: "🫣🐷", t: "Desaparece detrás del lechón" },
      { e: "🎶🤏", t: "Canta solo el estribillo" }
    ] },
    { id: "sag-i25", q: "¿Qué cara pone {P} cuando el mago de la feria saca de su sombrero la cartera de {P}?", carte: [
      { lui: "sorpreso", t: "Se palpa todos los bolsillos" },
      { lui: "terrore", t: "Le pide al mago que lo repita" },
      { lui: "esulta", t: "Aplaude: el truco del siglo" },
      { lui: "furbo", t: "Ya lo tenía pactado con el mago" }
    ] },
    { id: "sag-i26", q: "{P} es jurado del concurso de pasteles. El peor es el de la abuela de un amigo. ¿Qué hace?", carte: [
      { e: "🔟🤝", t: "Nota alta, por amistad" },
      { e: "🗣️🪶", t: "La verdad, con mucho tacto" },
      { e: "🍰🔁", t: "“Lo pruebo otra vez, por si acaso”" },
      { e: "🙅🍴", t: "Se declara incompetente" }
    ] }
  ],
  scrivi: [
    { id: "sag-s01", q: "En el baile de la plaza, la señora más anciana saca a bailar a {P}. Al oído le susurra: “___”", riserve: ["Llevas tres canciones pisándome","En el 72 yo bailaba mejor","Sonríe: nos mira todo el pueblo"] },
    { id: "sag-s02", q: "{P} inventa una feria nueva para el pueblo. ¿Cómo se llama?", riserve: ["Feria de la albóndiga rodante","Fiesta del sándwich infinito","Feria del pelapapas milagroso"] },
    { id: "sag-s03", q: "En el cartel de su puesto, {P} escribe: “___”", riserve: ["Degustación gratis: solo una, Paco","Si no compras, al menos sonríe","Se aceptan trueques por salami"] },
    { id: "sag-s04", q: "En el puesto del lechón, {P} pide el sándwich “como a mí me gusta”: “___”", riserve: ["Doble piel crujiente, sin pan","Como el del alcalde, pero más alto","Uno ya y otro para el camino"] },
    { id: "sag-s05", q: "El pueblo le da a {P} las llaves de la feria. ¿Cuál es su primer decreto?", riserve: ["Lechón gratis para quien cumpla años","Prohibido cerrar antes de las tres","El remolino ahora gira al revés"] },
    { id: "sag-s06", q: "La comisión de fiestas agradece a {P} desde el escenario porque ___", riserve: ["se comió medio lechón, sin pan","encontró el trombón de la banda","empujó doce autos fuera del barro"] },
    { id: "sag-s07", q: "{P} gana el concurso “Mejor salsa del pueblo”. El secreto, dice, es ___", riserve: ["una pizca de paciencia y otra de abuela","cocinarla mientras ves el partido","probarla cada cinco minutos"] },
    { id: "sag-s08", q: "La banda le pide a {P} el título de la marcha que va a tocar. ¿Qué propone?", riserve: ["Marcha del lechón triunfal","Polca del buñuelo volador","Himno al sándwich de salami"] },
    { id: "sag-s09", q: "En el escenario está el concurso “Talento del pueblo”. El talento de {P} es ___", riserve: ["imitar el grito del pavo","abrir nueces con una sola mano","decir las capitales de Europa en un minuto"] },
    { id: "sag-s10", q: "En la feria hay que adivinar el peso del jamón. En el papelito, {P} escribe: “___”", riserve: ["Lo mismo que mi maleta de vacaciones","Exactamente un jamón","Déjenme probarlo y les digo"] },
    { id: "sag-s11", q: "El alcalde presenta a {P} desde el escenario, ante todo el pueblo: “Con ustedes, ___”", riserve: ["quien se acabó los buñuelos a las nueve","la leyenda del remolino, edición 2026","alguien de… ni idea, aplaudan"] },
    { id: "sag-s12", q: "{P} no encuentra su auto en el estacionamiento de la feria. Al agente se lo describe así: “___”", riserve: ["Gris, lleno de barro, como todos","El que tiene mi cerdito dentro","Tiene la radio puesta. Creo"] },
    { id: "sag-s13", q: "A las 2 de la madrugada desmontan los puestos, y {P} sigue ahí. ¿Qué les dice a los voluntarios?", riserve: ["¿Sobra lechón? Pregunto por un amigo","Les ayudo, pero antes un sándwich","Yo duermo aquí, si no les molesta"] },
    { id: "sag-s14", q: "{P} graba el anuncio de la feria para la radio local: “Vengan a la feria, ___”", riserve: ["que el bingo dura hasta el amanecer","estacionan a solo dos kilómetros","el remolino no perdona a nadie"] },
    { id: "sag-s15", q: "{P} vuelve de la feria con un peluche gigante y le pone nombre. ¿Cuál?", riserve: ["Lechoncito","Don Buñuelo","Capitán Remolino"] },
    { id: "sag-s16", q: "{P} quiere una vuelta gratis en los autos chocones. Al de la taquilla le dice: “___”", riserve: ["El alcalde es mi primo","Es mi cumpleaños. Casi","No voy a chocar, lo juro"] },
    { id: "sag-s17", q: "{P} echa una mano a la organización. ¿Qué dice su credencial?", riserve: ["STAFF (no me pregunten nada)","Seguridad de servilletas","Jefatura de buñuelos (a prueba)"] }
  ],
  disegna: [
    { id: "sag-d01", q: "Dibuja sobre {P} el sombrero con pluma y los bigotazos de quien dirige la banda", su: "ritratto", adesivi: "🪶🎺🥁" },
    { id: "sag-d02", q: "Dibuja sobre {P} el traje de su barrio para la carrera de burros", su: "ritratto", adesivi: "🐴🚩🛡️🎽" },
    { id: "sag-d03", q: "Dibuja sobre {P} el disfraz de verdura para el desfile de carrozas", su: "ritratto", adesivi: "🥕🍆🧅🌽🥬" },
    { id: "sag-d04", q: "Dibuja sobre {P} todos los premios ganados en el tiro al blanco, puestos encima", su: "ritratto", adesivi: "🐟🦄🎈🧸" },
    { id: "sag-d05", q: "Dibuja sobre {P} una caricatura: exagera su mayor pasión", su: "ritratto", adesivi: "🎨🖌️👑" },
    { id: "sag-d06", q: "Dibuja la mascota de la feria del lechón, inventada por {P}", su: "scena", adesivi: "🐷👑🧢🎉" },
    { id: "sag-d07", q: "Dibuja el juego mecánico nuevo inventado por {P}", su: "scena", adesivi: "🌀🚀🐉🎢" },
    { id: "sag-d08", q: "Dibuja la pista de los autos chocones cuando conduce {P}", su: "scena", adesivi: "🚗💥🚧⭐" },
    { id: "sag-d09", q: "Dibuja lo que ve {P} desde la rueda de la fortuna, parada hace media hora", su: "scena", adesivi: "🎡🌭🐄⛪🎪" },
    { id: "sag-d10", q: "Dibuja el inflable que {P} querría ver en la feria", su: "scena", adesivi: "🏰🐳🦖🎈" },
    { id: "sag-d11", q: "Dibuja el mapa de la feria según {P}: solo los sitios donde se come", su: "scena", adesivi: "🗺️📍🍕🥨" },
    { id: "sag-d12", q: "Dibuja el cartel de la feria con {P} de imagen oficial", su: "bianco", adesivi: "📜⭐📣" }
  ],
  chi: [
    { id: "sag-c01", q: "¿Quién de nosotros entraría al concurso de comer empanadas y acabaría fuera por hacer trampa?", titolo: "Descalificación por empanada" },
    { id: "sag-c02", q: "¿Quién del grupo, tras una hora en la feria, sabría todos los nombres y ya tendría apodo en el pueblo?", titolo: "Ciudadanía honoraria" },
    { id: "sag-c03", q: "¿Quién de nosotros acabaría bailando pasodobles con una señora de ochenta sin poder escapar?", titolo: "Rehén del pasodoble" },
    { id: "sag-c04", q: "¿Quién del grupo se subiría a los autos chocones solo para perseguir a la misma persona toda la vuelta?", titolo: "Puntería de auto chocón" },
    { id: "sag-c05", q: "¿Quién de nosotros se subiría al tractor de exhibición y se sacaría cien fotos al volante?", titolo: "Tractorista por un día" },
    { id: "sag-c06", q: "¿Quién del grupo se haría leer la mano en un puesto y se creería cada palabra?", titolo: "El futuro en un puesto" },
    { id: "sag-c07", q: "¿Quién de nosotros acabaría, sin querer, al frente de la comisión de fiestas del año que viene?", titolo: "Presidencia por error" },
    { id: "sag-c08", q: "¿Quién del grupo volvería a casa con un pez de colores ganado en la feria, sin saber dónde ponerlo?", titolo: "Pececito sin casa" },
    { id: "sag-c09", q: "¿Quién de nosotros conseguiría que el del lechón le diera el trozo más crujiente, siempre?", titolo: "Favoritismo crujiente" },
    { id: "sag-c10", q: "¿Quién del grupo llegaría a lo alto del palo encebado… y luego no sabría bajar?", titolo: "En lo alto del palo" },
    { id: "sag-c11", q: "¿Quién de nosotros retaría a los abuelos del pueblo al dominó y perdería por paliza?", titolo: "Paliza al dominó" },
    { id: "sag-c12", q: "¿Quién del grupo pasaría una hora en el puesto de dulces consiguiendo muestras gratis?", titolo: "Muestra gratis, gracias" },
    { id: "sag-c13", q: "¿Quién de nosotros se dejaría convencer para dar una vuelta en el poni de los niños?", titolo: "Paseo en poni" },
    { id: "sag-c14", q: "¿Quién del grupo pasaría la feria buscando el puesto de brochetas que estaba “el año pasado, lo juro”?", titolo: "Puesto fantasma" }
  ]
});

SG_CHIDINOI.posti.push({
  id: "pronto", cod: "pro", nome: "En urgencias", emoji: "🚑",
  adesivi: "🩹🩼🧊🌡️🛏️🍮☕🎈🖊️🧸🪑🔢",
  entrata: [
    "Sala de espera, turno 214. Van por el 38. Ánimo, {P}.",
    "Código verde, silla de plástico y café de máquina. Le toca a {P}.",
    "Nada grave, juran todos. Menos {P}, que ya avisó a la familia."
  ],
  immagini: [
    { id: "pro-i01", q: "¿Quién acompaña a {P} a urgencias?", carte: [
      { chi: "mamma", faccia: "terrore", t: "Mamá, con la maleta hecha" },
      { chi: "nonno", faccia: "furbo", t: "El abuelo: conoce a cada médico" },
      { chi: "cugino", faccia: "esulta", t: "El primo, que lo graba todo" },
      { chi: "vicino", faccia: "sonno", t: "El vecino: nadie más despierto" }
    ] },
    { id: "pro-i02", q: "En urgencias a {P} le dan prioridad mínima: seis horas de espera. ¿Qué hace {P}?", carte: [
      { e: "🛋️🤝", t: "Se instala y hace amigos con todos" },
      { e: "⏰❓", t: "Pregunta cuánto falta cada rato" },
      { e: "🏠🙄", t: "“Ya se me pasó”, y se va" },
      { e: "📱🔴", t: "Lo cuenta todo en vivo" }
    ] },
    { id: "pro-i03", q: "¿Qué cara pone {P} cuando, a las seis horas, descubre que esperaba en el área equivocada?", carte: [
      { lui: "arrabbiato", t: "Exige que le atiendan ahí, ya" },
      { lui: "triste", t: "Vuelve a hacer la fila desde cero" },
      { lui: "sorpreso", t: "“¡Pero si ahí lo decía!”" },
      { lui: "indifferente", t: "Total, iba por el café" }
    ] },
    { id: "pro-i04", q: "Por fin llaman a {P}. ¿Quién le espera en el consultorio?", carte: [
      { chi: "dottore", faccia: "sonno", t: "El médico: 30 horas de guardia" },
      { chi: "dottore", f: "d", faccia: "estasi", t: "Una doctora que se ríe de todo" },
      { chi: "prof", faccia: "pensieroso", t: "El residente, con el manual" },
      { chi: "infermiere", faccia: "furbo", t: "El enfermero que hace imitaciones" }
    ] },
    { id: "pro-i05", q: "El enfermero está por ponerle una inyección a {P}. ¿Qué hace {P}?", carte: [
      { e: "👁️💉", t: "Mira la aguja sin pestañear" },
      { e: "🙈🎶", t: "Gira la cabeza y tararea" },
      { e: "❓🔁", t: "“¿De verdad hace falta?” ×5" },
      { e: "😂🃏", t: "Cuenta chistes para distraerse" }
    ] },
    { id: "pro-i06", q: "¿Quién lleva en la sala de espera aún más horas que {P}?", carte: [
      { chi: "calciatore", faccia: "triste", t: "Un futbolista que exagera la falta" },
      { chi: "bimbo", faccia: "imbarazzo", t: "Un niño con un balde en la cabeza" },
      { chi: "supereroe", faccia: "finto", t: "Un superhéroe caído del sofá" },
      { chi: "nonna", faccia: "felice", t: "Una abuela con comida para todos" }
    ] },
    { id: "pro-i07", q: "El médico le pregunta a {P}: “Te pongo yeso. ¿De qué color lo quieres?”. ¿Qué elige?", carte: [
      { e: "💗", t: "Rosa fluorescente, sin pensarlo" },
      { e: "🪖🌿", t: "Camuflaje, de película de acción" },
      { e: "⬜✍️", t: "Blanco: así lo firma todo el mundo" },
      { e: "✨💎", t: "“¿No lo tienen con brillitos?”" }
    ] },
    { id: "pro-i08", q: "¿Quién hizo que {P} acabara en urgencias?", carte: [
      { chi: "bimbo", faccia: "furbo", t: "El sobrinito, con el scooter" },
      { chi: "nonna", faccia: "felice", t: "La abuela: “Prueba, está caliente”" },
      { chi: "allenatore", faccia: "esulta", t: "El entrenador, en tu primer día" },
      { e: "🐕💨", t: "El perro, que vio un gato" }
    ] },
    { id: "pro-i09", q: "El enfermero le pregunta a {P}: “Del 1 al 10, ¿cuánto duele?”. ¿Qué responde {P}?", carte: [
      { e: "🔟😭", t: "Diez, con lágrimas en los ojos" },
      { e: "3️⃣😤", t: "Tres, para no parecer débil" },
      { e: "🎭1️⃣1️⃣", t: "“Once”, con voz teatral" },
      { e: "🤔7️⃣", t: "Lo piensa: “Siete y medio”" }
    ] },
    { id: "pro-i10", q: "¿Qué cara pone {P} cuando el doctor mira la radiografía y solo dice “Mmm”?", carte: [
      { lui: "terrore", t: "Llama a mamá al instante" },
      { lui: "pensieroso", t: "Lee la radiografía al revés" },
      { lui: "indifferente", t: "Ya piensa en el flan" },
      { lui: "finto", t: "Sonríe, esperando un “nada”" }
    ] },
    { id: "pro-i11", q: "Dos horas en observación: ¿quién está en la cama de al lado de {P}?", carte: [
      { chi: "nonno", faccia: "felice", t: "Enseña sus radiografías de 1970" },
      { chi: "influencer", faccia: "finto", piu: { mano: "telefono" }, t: "En vivo: “Día 1 en el hospital”" },
      { chi: "cuoco", faccia: "disgusto", t: "Pone nota al caldo, como un chef" },
      { chi: "bimbo", faccia: "esulta", t: "Sube y baja la cama eléctrica" }
    ] },
    { id: "pro-i12", q: "El médico le dice a {P}: “Nada grave, puedes irte a casa”. ¿Qué hace {P}?", carte: [
      { e: "🦘🚪", t: "Sale dando saltitos" },
      { e: "🩻🙏", t: "Quiere la radiografía igual" },
      { e: "📄😏", t: "Pide certificado para dos días" },
      { e: "😞🦴", t: "Qué pena: quería el yeso" }
    ] },
    { id: "pro-i13", q: "{P} va con mamá, que contesta al doctor en su lugar. ¿Qué hace {P}?", carte: [
      { e: "🤐👍", t: "La deja hablar: se acaba antes" },
      { e: "☝️🔁", t: "La corrige en cada detalle" },
      { e: "🙅👩", t: "Hace señas: “No le haga caso”" },
      { e: "😳⬆️", t: "Mira al techo, qué vergüenza" }
    ] },
    { id: "pro-i14", q: "Por un esguince, {P} va en camilla a hacerse la radiografía. ¿Quién la empuja?", carte: [
      { chi: "infermiere", faccia: "esulta", t: "Un enfermero: curvas a toda" },
      { chi: "nonno", faccia: "furbo", t: "Un abuelo que adelanta a todos" },
      { chi: "cugino", faccia: "linguaccia", t: "El primo que hace “brum brum”" },
      { chi: "bimbo", faccia: "triste", t: "Un niño: quiere cambiar de lugar" }
    ] },
    { id: "pro-i15", q: "El doctor le receta a {P} una semana de reposo absoluto. ¿Cómo la pasa?", carte: [
      { e: "🛋️👑", t: "Pide que le lleven todo al sofá" },
      { e: "⚽🤫", t: "Al día siguiente ya juega al fútbol" },
      { e: "📞🔁", t: "Se lo cuenta a todos, uno por uno" },
      { e: "📸🩹", t: "Una foto de la curita cada día" }
    ] },
    { id: "pro-i16", q: "El enfermero le pone a {P} la pulsera con su nombre… mal escrito. ¿Qué hace {P}?", carte: [
      { e: "✏️🔤", t: "Hace corregir letra por letra" },
      { e: "🆕😎", t: "Se la queda: ahora se llama así" },
      { e: "👑📝", t: "Le añade “Su Majestad”" },
      { e: "📸😂", t: "Foto, y la manda al grupo" }
    ] },
    { id: "pro-i17", q: "La pantalla se salta el turno de {P}. ¿Quién pasa antes?", carte: [
      { chi: "re", faccia: "indifferente", t: "Uno con corona: “Tengo prisa”" },
      { chi: "nonno", faccia: "furbo", t: "“Soy amigo del director”" },
      { chi: "sposo", faccia: "imbarazzo", t: "Un novio que resbaló con el pastel" },
      { chi: "cowboy", faccia: "triste", t: "Un vaquero, de una fiesta temática" }
    ] },
    { id: "pro-i18", q: "La tele de la sala lleva tres horas atascada en anuncios de colchones. ¿Qué hace {P}?", carte: [
      { e: "🛏️📞", t: "Acaba encargando uno" },
      { e: "🔍📺", t: "Busca el control por todas partes" },
      { e: "🎙️📺", t: "Narra los anuncios para la sala" },
      { e: "😴🛏️", t: "Se duerme: sí que funcionan" }
    ] },
    { id: "pro-i19", q: "¿Qué cara pone {P} cuando el yeso empieza a picar y no se puede rascar?", carte: [
      { lui: "furbo", t: "Ya tiene lista una aguja de tejer" },
      { lui: "triste", t: "Aguanta mirando al techo" },
      { lui: "arrabbiato", t: "Quiere quitárselo ya mismo" },
      { lui: "sonno", t: "No nota nada: está durmiendo" }
    ] },
    { id: "pro-i20", q: "El doctor reconoce a {P}: “¿Otra vez aquí? ¡Van tres este mes!”. ¿Qué hace {P}?", carte: [
      { e: "😄👨‍⚕️", t: "Le pregunta qué tal la familia" },
      { e: "🙏🆕", t: "“Esta vez es distinto, lo juro”" },
      { e: "👉🧑‍🤝‍🧑", t: "“Vine por un amigo”" },
      { e: "💳🎁", t: "Pregunta si hay tarjeta de puntos" }
    ] },
    { id: "pro-i21", q: "En la sala, un señor cree que {P} está de guardia y le pide opinión médica. ¿Qué hace {P}?", carte: [
      { e: "🩺🤓", t: "Consejo muy serio, inventado" },
      { e: "🙅🩺", t: "Aclara enseguida que se equivoca" },
      { e: "👉👨‍⚕️", t: "Lo manda con el enfermero" },
      { e: "👂😌", t: "Escucha todo y asiente" }
    ] },
    { id: "pro-i22", q: "El enfermero llama a {P} a gritos por su apodo de la infancia: lo anotó mamá. ¿Qué hace?", carte: [
      { e: "🙋🌟", t: "Se levanta y saluda como estrella" },
      { e: "⏳🤐", t: "Espera a que digan el nombre real" },
      { e: "🧥🙈", t: "Se levanta con la capucha puesta" },
      { e: "😂🪑", t: "De la risa no puede levantarse" }
    ] },
    { id: "pro-i23", q: "¿Quién visita a {P} con el regalo más absurdo?", carte: [
      { chi: "zia", faccia: "felice", t: "La tía, con una bandeja de lasaña" },
      { chi: "clown", faccia: "esulta", t: "Un payaso de hospital, en exclusiva" },
      { chi: "cugino", faccia: "indifferente", t: "El primo: el cargador equivocado" },
      { chi: "capo", faccia: "finto", t: "El jefe: “Te traje la computadora”" }
    ] },
    { id: "pro-i24", q: "¿Qué lleva {P} para aguantar la espera en urgencias?", carte: [
      { e: "🧩✏️", t: "Los crucigramas del abuelo" },
      { e: "🥪🥪", t: "Sándwiches para toda la sala" },
      { e: "🎧📺", t: "Audífonos y tres series descargadas" },
      { e: "🛏️🧸", t: "Almohada y peluche, de casa" }
    ] },
    { id: "pro-i25", q: "{P} llega a urgencias con el dedo atrapado en el frasco de mermelada. ¿Qué hace?", carte: [
      { e: "🫙👋", t: "Saluda a todos con el frasco" },
      { e: "🧥🤫", t: "Esconde la mano en el abrigo" },
      { e: "🔬🤓", t: "“Es un experimento científico”" },
      { e: "🤳🫙", t: "Un selfie, de recuerdo" }
    ] }
  ],
  scrivi: [
    { id: "pro-s01", q: "El médico le pregunta a {P}: “¿Cómo pasó?”. ¿Qué responde {P}?", riserve: ["Hice una voltereta para la abuela","El sofá se movió solo","Perseguía al gato. Ganó él"] },
    { id: "pro-s02", q: "El enfermero pregunta a quién avisar. {P} dicta: “Llamen a ___”", riserve: ["la abuela: llega antes que la ambulancia","nadie, o viene todo el pueblo","mi primo, pero no le digan por qué"] },
    { id: "pro-s03", q: "Antes de entrar al consultorio, {P} le encarga a quien le acompaña: “___”", riserve: ["Si grito, es de mentira","Guarda la merienda, la quiero entera","Diga lo que diga, tú asiente y ya"] },
    { id: "pro-s04", q: "{P} tiene el turno 214 y van por el 38. Escribe en el grupo: “___”", riserve: ["El 37 me invitó a su boda","Un señor me quiere adoptar","Traigan cena. Para ocho"] },
    { id: "pro-s05", q: "{P} llena la ficha de ingreso. En “Observaciones” escribe: “___”", riserve: ["Muerdo si me ponen inyecciones","Me gusta el flan de chocolate","Yo solo vengo a acompañar"] },
    { id: "pro-s06", q: "{P} cuenta el accidente en redes para impresionar. ¿Qué escribe?", riserve: ["Accidente en misión. Misión: la cocina","Salvé un gato. El gato está bien","No puedo decir más. Secreto de Estado"] },
    { id: "pro-s07", q: "El enfermero le arranca la curita a {P} de un solo tirón. ¿Qué grita {P}?", riserve: ["¡Mamá! ¡Mamaaaá!","Con cuidado, que era de colección","¡Ya nos habíamos encariñado!"] },
    { id: "pro-s08", q: "En la sala de espera, {P} crea un grupo de WhatsApp con los pacientes. ¿Cómo se llama?", riserve: ["Los del código verde","Sobrevivientes de la máquina de café","Sillas de plástico para siempre"] },
    { id: "pro-s09", q: "El doctor le escribe a {P} el tratamiento. La receta dice: “___”", riserve: ["Sofá y series, tres veces al día","Prohibido hacer bailecitos en seis meses","Helado, solo cuando duela"] },
    { id: "pro-s10", q: "Antes de la radiografía: “No se mueva”. {P} aguanta tres segundos y luego: “___”", riserve: ["Me pica la nariz, es una emergencia","¿Al menos puedo respirar?","Repítala, salí con los ojos cerrados"] },
    { id: "pro-s11", q: "{P} quiere irse a tiempo para ver el partido. Al enfermero le jura: “___”", riserve: ["Mire qué bien camino. Ay","Es un rasguño, el yeso está de moda","Vuelvo mañana, lo prometo, con pizza"] },
    { id: "pro-s12", q: "El enfermero le pregunta a {P}: “¿Alergias?”. {P} responde: “Sí, ___”", riserve: ["a las esperas de más de seis horas","a los turnos que nunca llegan","a las inyecciones. Y a las preguntas"] },
    { id: "pro-s13", q: "Por fin llaman a {P}, que se levanta y le dice a toda la sala: “___”", riserve: ["¡Lo logré! ¡Los quiero mucho!","Adiós, camaradas del código verde","Les dejo la silla: está calentita"] },
    { id: "pro-s14", q: "La máquina del hospital se traga la moneda de {P}. Le pega encima una nota: “___”", riserve: ["Me debes una moneda y la dignidad","Te lo di todo. Tú, nada","El flan lo compro en otro lado"] },
    { id: "pro-s15", q: "Un niño de la sala le pregunta a {P}: “¿Qué te pasó?”. ¿Qué responde {P}?", riserve: ["Luché con un dragón. Ganó él","Me mordió un pingüino, lo juro","Comí demasiada verdura"] },
    { id: "pro-s16", q: "{P} le pide al enfermero algo especial para la espera. ¿Qué pide?", riserve: ["Una almohada y el wifi del director","Flan. Dos. Mejor tres","Que me llamen antes del 38"] },
    { id: "pro-s17", q: "{P} llega en ambulancia por una tontería. Al bajar, les dice a los camilleros: “___”", riserve: ["Gracias por traerme, ya sigo a pie","La sirena no hacía falta","A la vuelta, ¿me dejan en casa?"] }
  ],
  disegna: [
    { id: "pro-d01", q: "Dibuja sobre {P} el yeso del brazo lleno de firmas, corazones y mensajes", su: "ritratto", adesivi: "✍️❤️⭐" },
    { id: "pro-d02", q: "Dibuja sobre {P} las vendas de momia y una curita en la nariz", su: "ritratto", adesivi: "🧻🩹" },
    { id: "pro-d03", q: "Dibuja sobre {P} collarín, yeso en la pierna y muletas de hincha", su: "ritratto", adesivi: "🧣📣⚽" },
    { id: "pro-d04", q: "Dibuja sobre {P} la curita más grande del mundo y una paleta de caramelo", su: "ritratto", adesivi: "🍭" },
    { id: "pro-d05", q: "Dibuja sobre {P} bata, estetoscopio y gafas: ahora atiende a los demás", su: "ritratto", adesivi: "🩺👓📋" },
    { id: "pro-d06", q: "Dibuja sobre {P} el look tras 9 horas de espera: manta y snacks", su: "ritratto", adesivi: "🧣🍫🛌" },
    { id: "pro-d07", q: "Dibuja la sala de espera después de que {P} la decoró para estar más a gusto", su: "scena", adesivi: "🛋️🪴📺🛁" },
    { id: "pro-d08", q: "Dibuja la pancarta de la familia para {P} cuando sale de urgencias", su: "scena", adesivi: "🎉🎈📣🏠" },
    { id: "pro-d09", q: "Dibuja la silla más cómoda del mundo, inventada por {P} para esperar", su: "scena", adesivi: "☁️🛋️🔌🍿" },
    { id: "pro-d10", q: "Dibuja la cama del hospital de {P} después de un día de visitas", su: "scena", adesivi: "🎈💐🍫📦" },
    { id: "pro-d11", q: "Dibuja la ambulancia personalizada de {P}", su: "scena", adesivi: "🚑🎵💡🌈" },
    { id: "pro-d12", q: "Dibuja la radiografía de {P}: se ve todo lo que comió hoy", su: "bianco", adesivi: "🍕🍝🍩🧦" }
  ],
  chi: [
    { id: "pro-c01", q: "¿Quién de nosotros acabaría en urgencias por resbalar en el piso que acaba de limpiar mamá?", titolo: "Resbalón en mojado" },
    { id: "pro-c03", q: "¿Quién del grupo iría a urgencias por una astilla en el dedo y avisaría a toda la familia?", titolo: "Drama de la astilla" },
    { id: "pro-c04", q: "¿Quién de nosotros llegaría a urgencias en pijama de dinosaurios sin darse cuenta?", titolo: "Pijama de dinosaurios" },
    { id: "pro-c05", q: "¿Quién del grupo recorrería todo el hospital en la espera y volvería con un mapa de los mejores baños?", titolo: "Guía de los mejores baños" },
    { id: "pro-c06", q: "¿Quién de nosotros, por un moretón, leería todo en internet y llegaría con tres diagnósticos?", titolo: "Diagnóstico de internet" },
    { id: "pro-c07", q: "¿Quién del grupo acabaría en urgencias por probar un baile visto en redes?", titolo: "Lesión de coreografía" },
    { id: "pro-c08", q: "¿Quién de nosotros, en la sala de espera, aplaudiría cada vez que llaman un turno?", titolo: "La ola por cada turno" },
    { id: "pro-c09", q: "¿Quién del grupo haría que toda la familia le acompañara a urgencias, primos incluidos?", titolo: "Caravana a urgencias" },
    { id: "pro-c10", q: "¿Quién de nosotros acompañaría a un amigo a urgencias y acabaría pasando a consulta en su lugar?", titolo: "Paciente por error" },
    { id: "pro-c11", q: "¿Quién del grupo, tras un esguince, seguiría con muletas cuando ya no hacen falta?", titolo: "Muletas de por vida" },
    { id: "pro-c12", q: "¿Quién de nosotros conseguiría tres flanes del enfermero solo sonriendo?", titolo: "Tres flanes por una sonrisa" },
    { id: "pro-c13", q: "¿Quién del grupo llevaría cinco minutos durmiendo en la silla justo cuando llaman su turno?", titolo: "El turno dormido" },
    { id: "pro-c14", q: "¿Quién de nosotros volvería al día siguiente a urgencias con desayuno para los enfermeros?", titolo: "Desayuno para la guardia" }
  ]
});
