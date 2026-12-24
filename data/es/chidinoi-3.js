/* DATI in spagnolo — «Chi di Noi?», file 3
   Stessa forma del file italiano, SPENTO: non lo carica nessuno. Fatto con D:/SG-carte-lingue (24 dic 2026).
   Voci lasciate fuori: docs/spagnolo/ . Cosa serve al gioco per usarlo: docs/giochi/chidinoi.md, docs/giochi/sipero.md */
window.SG_CHIDINOI = window.SG_CHIDINOI || { posti: [], comuni: [] };

SG_CHIDINOI.posti.push({
  id: "crociera", cod: "cro", nome: "En un crucero", emoji: "🛳️",
  adesivi: "🎩🎀👑💎🦞🍰🛟⚓🕶️🌺🎻🐬",
  entrata: [
    "¡Zarpamos! {P} encontró el bufé antes incluso que el camarote.",
    "Suena la sirena y zarpamos. {P} ya está pidiendo la clave del wifi.",
    "Siete días de mar. El capitán está tranquilo: aún no conoce a {P}."
  ],
  immagini: [
    { id: "cro-i01", q: "¿Quién comparte camarote con {P} durante siete días?", carte: [
      { chi: "nonno", faccia: "sonno", t: "Ronca al ritmo de las olas" },
      { chi: "vichingo", faccia: "esulta", t: "Ducha helada a las 6, cantando" },
      { chi: "turista", faccia: "estasi", piu: { occhiali: "sole" }, t: "Alarma a las 5 para cada excursión" },
      { chi: "mago", faccia: "furbo", t: "Hace desaparecer todas las chanclas" }
    ] },
    { id: "cro-i02", q: "En la cena de gala, ¿al lado de quién sienta el destino a {P}?", carte: [
      { chi: "zia", faccia: "felice", t: "Te cuenta todo su crucero del 98" },
      { chi: "capitano", faccia: "sonno", t: "El capitán. ¿Y quién lleva el barco?" },
      { chi: "bimbo", faccia: "linguaccia", t: "Dispara bolitas de pan con un tubito" },
      { chi: "elegante", faccia: "finto", piu: { occhiali: "monocolo" }, t: "Solo habla de su yate" }
    ] },
    { id: "cro-i03", q: "{P} cae a la piscina de cubierta con la ropa de la cena. ¿Quién salta primero al agua?", carte: [
      { chi: "bagnino", faccia: "sonno", piu: { mano: "pizza" }, t: "Uno que antes termina su pizza" },
      { chi: "capitano", faccia: "esulta", t: "El capitán, con un salto del ángel" },
      { chi: "nonna", faccia: "furbo", piu: { cappello: "fiori" }, t: "Abuela con gorro, nadando de espalda" },
      { chi: "animatore", faccia: "estasi", t: "El animador: “¡Bomba!”, y salta" }
    ] },
    { id: "cro-i04", q: "En el show nocturno llaman a {P} al escenario ante 2.000 personas. ¿Para qué?", carte: [
      { chi: "mago", faccia: "furbo", piu: { mano: "bacchetta" }, t: "Para el truco de partir en dos" },
      { chi: "cantante", faccia: "innamorato", t: "Un dúo de amor desafinado" },
      { chi: "clown", faccia: "linguaccia", t: "Un pastelazo en la cara" },
      { chi: "ballerino", faccia: "esulta", t: "Un tango con final de película" }
    ] },
    { id: "cro-i05", q: "Noche de estrellas fugaces en cubierta. ¿Quién se tumba a mirarlas junto a {P}?", carte: [
      { chi: "prof", faccia: "pensieroso", piu: { occhiali: "tondi" }, t: "Explica las estrellas hasta las 3" },
      { chi: "bimbo", faccia: "esulta", t: "Pide 40 deseos en voz alta" },
      { chi: "influencer", faccia: "innamorato", piu: { mano: "telefono" }, t: "Transmite en vivo: solo se ve negro" },
      { chi: "nonno", faccia: "sonno", t: "Nombra cada estrella y ronca" }
    ] },
    { id: "cro-i06", q: "¿Quién guía a {P} en la excursión de un día en tierra?", carte: [
      { chi: "prof", faccia: "pensieroso", t: "Explica cada piedra 20 minutos" },
      { chi: "animatore", faccia: "esulta", t: "Hace trenecito hasta en las ruinas" },
      { chi: "autista", faccia: "sorpreso", t: "Se pierde, pero con entusiasmo" },
      { chi: "nonno", faccia: "felice", piu: { cappello: "coppola" }, t: "Un pasajero que ya estuvo en el 62" }
    ] },
    { id: "cro-i07", q: "En el concurso de baile latino, ¿quién es la pareja de {P}?", carte: [
      { chi: "ballerino", faccia: "furbo", t: "Un maestro de salsa muy presumido" },
      { chi: "nonna", faccia: "estasi", t: "Una abuela que no para nunca" },
      { chi: "cameriere", faccia: "sonno", t: "El camarero, al final del turno" },
      { chi: "bimbo", faccia: "felice", t: "Un niño de un metro, muy orgulloso" }
    ] },
    { id: "cro-i08", q: "{P} se equivoca de puerta y entra en otro camarote. ¿Quién está dentro?", carte: [
      { chi: "capitano", faccia: "sorpreso", t: "El capitán, en pijama" },
      { chi: "cantante", faccia: "imbarazzo", piu: { mano: "microfono" }, t: "Alguien que hace agudos en la ducha" },
      { chi: "nonno", faccia: "felice", t: "Dos abuelos: “¡Falta uno al dominó!”" },
      { chi: "re", faccia: "indifferente", t: "Un rey de vacaciones, en bata" }
    ] },
    { id: "cro-i09", q: "¿Quién no deja en paz a {P} en todo el crucero?", carte: [
      { chi: "animatore", faccia: "esulta", piu: { collo: "fischietto" }, t: "La instructora de aquagym, a las 8" },
      { chi: "dj", faccia: "furbo", t: "Dedica canciones a su mesa" },
      { chi: "presentatore", faccia: "felice", t: "En el bingo grita su nombre. Siempre" },
      { chi: "clown", faccia: "innamorato", t: "Un payaso que se encariñó" }
    ] },
    { id: "cro-i10", q: "El bufé cierra en cinco minutos y {P} apenas va por el primer plato. ¿Qué hace?", carte: [
      { e: "🍽️🗼", t: "Último plato de medio metro de alto" },
      { e: "🥖👖", t: "Panes en los bolsillos para la noche" },
      { e: "😴🥐", t: "Nada: mañana hay desayuno" },
      { e: "🙏⏳", t: "Le ruega al camarero: “¡Un momento!”" }
    ] },
    { id: "cro-i11", q: "En el camarote, {P} descubre que la ventanilla es falsa: es un cuadro del mar. ¿Qué hace?", carte: [
      { e: "📢🛎️", t: "Va a reclamar a recepción" },
      { e: "📸😂", t: "Le saca foto y la manda al grupo" },
      { e: "📅🤦", t: "Admira el paisaje igual" },
      { e: "📝🌊", t: "Le pega un papelito: “Mar”" }
    ] },
    { id: "cro-i12", q: "El fotógrafo de a bordo exhibe una foto horrible de {P}, a 20 euros. ¿Y {P}?", carte: [
      { e: "💸🙈", t: "La compra para que nadie la vea" },
      { e: "🖼️😎", t: "La pone de foto de perfil" },
      { e: "🕵️❓", t: "Finge no reconocerse" },
      { e: "🔁📸", t: "Pide repetirla diez veces" }
    ] },
    { id: "cro-i13", q: "El barco para en Atenas tres horas. ¿Cómo las pasa {P}?", carte: [
      { e: "🏛️⏱️", t: "Sube a la Acrópolis con cronómetro" },
      { e: "☕🔍", t: "Busca un café como el de casa" },
      { e: "🏊😌", t: "Se queda a bordo: piscina vacía" },
      { e: "🧲🧲🧲", t: "Imanes para toda la parentela" }
    ] },
    { id: "cro-i14", q: "De noche, {P} se equivoca de cubierta y acaba en las cocinas del barco. ¿Qué pasa?", carte: [
      { e: "🥪😋", t: "El chef acaba haciéndole un sándwich" },
      { e: "🍰🤫", t: "Sale de puntillas, con el postre" },
      { e: "🍝🌅", t: "Amasa con ellos hasta el amanecer" },
      { e: "🗺️😵", t: "Pregunta y se vuelve a perder" }
    ] },
    { id: "cro-i15", q: "Escala en puerto, dos horas de mercados. ¿Con qué vuelve {P} a bordo?", carte: [
      { e: "🧶🧳", t: "Una alfombra enorme, enrollada" },
      { e: "👒", t: "Un sombrero de palma gigante" },
      { e: "🥁", t: "Un tambor, para tocar en el camarote" },
      { e: "👀🚶", t: "Con nada: solo miraba" }
    ] },
    { id: "cro-i16", q: "El wifi del barco cuesta 15 euros al día. ¿Qué hace {P}?", carte: [
      { e: "💳📶", t: "Paga ya: sin eso no vive" },
      { e: "📅😩", t: "Aguanta tres días y se rinde" },
      { e: "📶⚓", t: "Busca wifi gratis en los puertos" },
      { e: "📵😌", t: "Una semana sin teléfono" }
    ] },
    { id: "cro-i17", q: "Noche de cena con el capitán: en la maleta de {P} solo hay chanclas. ¿Qué hace?", carte: [
      { e: "🩴😎", t: "Va en chanclas y con la cabeza alta" },
      { e: "👞🙏", t: "Pide zapatos prestados" },
      { e: "🛍️👠", t: "Compra unos en la tienda de a bordo" },
      { e: "🛏️🍕", t: "Se salta la cena y pide al camarote" }
    ] },
    { id: "cro-i18", q: "“Avería de motor: tres días parados en mitad del mar”. ¿Qué hace {P}?", carte: [
      { e: "📋🍽️", t: "Organiza turnos para el bufé" },
      { e: "🔧⚓", t: "Va a darle consejos al capitán" },
      { e: "🎤💪", t: "Da un discurso para subir la moral" },
      { e: "😎☀️", t: "Toma sol: siguen las vacaciones" }
    ] },
    { id: "cro-i19", q: "{P} vuelve de la excursión y ve el barco alejarse del puerto. ¿Qué hace?", carte: [
      { e: "🚤💨", t: "Alquila una lancha y lo persigue" },
      { e: "🙌📢", t: "Grita y bracea desde el muelle" },
      { e: "🍦🤷", t: "Un helado, y luego ya verá" },
      { e: "🚆⚓", t: "Tren hasta el siguiente puerto" }
    ] },
    { id: "cro-i20", q: "En el barco está el vecino con quien {P} siempre discute por la cochera. ¿Y ahora?", carte: [
      { e: "🙈🚪", t: "Lo evita durante siete días" },
      { e: "🤝❤️", t: "Se vuelven uña y carne" },
      { e: "🕵️🔭", t: "Pasa el crucero espiándolo" },
      { e: "🚗💬", t: "Le saca el tema de la cochera" }
    ] },
    { id: "cro-i21", q: "Noche “todos de blanco”. ¿Cómo se presenta {P}?", carte: [
      { e: "🤍👟", t: "De blanco, hasta los zapatos" },
      { e: "🖤😎", t: "De negro, para llamar la atención" },
      { e: "🍅👕", t: "Mancha de salsa en el primer plato" },
      { e: "🛏️🏛️", t: "Con la sábana del camarote, de toga" }
    ] },
    { id: "cro-i22", q: "Primer día a bordo: ¿a qué se apunta {P}?", carte: [
      { e: "💃🔥", t: "Clase de salsa, en primera fila" },
      { e: "🎨🌅", t: "Pintar el atardecer en cubierta" },
      { e: "🧘🌅", t: "Yoga al amanecer (va una vez)" },
      { e: "🎤🎶", t: "Karaoke, todas las noches" }
    ] },
    { id: "cro-i23", q: "¿Qué cara pone {P} al descubrir que su camarote está justo encima de la discoteca?", carte: [
      { lui: "arrabbiato", t: "Golpea el piso con el zapato" },
      { lui: "esulta", t: "Baja en pijama a bailar" },
      { lui: "sonno", t: "Duerme igual, al compás" },
      { lui: "triste", t: "Pide que le cambien… de barco" }
    ] },
    { id: "cro-i24", q: "El barco da un bandazo y el capuchino cae en la camiseta de {P}. ¿Qué cara pone?", carte: [
      { lui: "arrabbiato", t: "Quiere demandar al mar" },
      { lui: "linguaccia", t: "Lame la camiseta: buen café" },
      { lui: "imbarazzo", t: "Se la pone del revés" },
      { lui: "indifferente", t: "Total, era la de ayer" }
    ] },
    { id: "cro-i25", q: "¿Qué cara pone {P} cuando, el último día, llega la cuenta de las bebidas de la semana?", carte: [
      { lui: "terrore", t: "Relee la cuenta tres veces" },
      { lui: "indifferente", t: "Firma sin mirar" },
      { lui: "pensieroso", t: "Cuenta los granizados uno por uno" },
      { lui: "arrabbiato", t: "“¡Yo nunca pedí ese té!”" }
    ] },
    { id: "cro-i26", q: "El capitán anuncia: “Mañana todo el día en alta mar, sin puertos”. ¿Qué cara pone {P}?", carte: [
      { lui: "esulta", t: "Aparta la tumbona desde esta noche" },
      { lui: "triste", t: "Desesperación: ¡no habrá imanes!" },
      { lui: "sonno", t: "Ya sueña con una siesta de 14 horas" },
      { lui: "pensieroso", t: "Organiza una excursión… a la piscina" }
    ] }
  ],
  scrivi: [
    { id: "cro-s01", q: "El capitán encuentra a {P} al timón, sin nadie más. {P} se justifica: “___”", riserve: ["Buscaba el baño, lo juro","Le traje un pastelito, capitán","El timón estaba ahí, triste y sin nadie"] },
    { id: "cro-s02", q: "{P} deja una reseña del crucero: una sola estrella. ¿Por qué?", riserve: ["No me dejaron conducir el barco","Demasiada agua, poca tierra","El mar se movía demasiado"] },
    { id: "cro-s03", q: "Por el altavoz: “Se ruega a {P}, camarote 7, que ___”", riserve: ["devuelva el timón","salga del bote: estamos en el puerto","deje de llamar a las ballenas"] },
    { id: "cro-s04", q: "El capitán le deja el mando a {P} una hora. ¿Cuál es su primera orden?", riserve: ["Rumbo a casa de mi mamá","Bufé abierto también de noche","Todos a la piscina, tripulación también"] },
    { id: "cro-s05", q: "Desde la cubierta 12, {P} ve pasar otro crucero y le grita: “___”", riserve: ["¿Tienen sitio? Aquí está mi tía","¿Han visto mi camarote?","¿Cambiamos? Ustedes tienen tobogán"] },
    { id: "cro-s06", q: "En el karaoke de a bordo, {P} toma el micrófono: “Esta se la dedico a ___”", riserve: ["el chef del bufé de medianoche","mi chaleco, siempre a mi lado","la señora que me robó la tumbona"] },
    { id: "cro-s07", q: "En el camarote hay una toalla doblada como animal, con una nota: “Para {P}, que ___”", riserve: ["ronca como este elefante","va al bufé como este cisne","se esconde como esta tortuga"] },
    { id: "cro-s08", q: "Búsqueda del tesoro a bordo: {P} halla el último sobre. Dentro dice: “___”", riserve: ["¡Premio! Bufé libre de por vida","El tesoro era la amistad. Y un helado","Vuelve al camarote: te buscan hace horas"] },
    { id: "cro-s09", q: "En el simulacro de emergencia, {P} se pone a gritar: “___”", riserve: ["¡Salven primero el bufé!","No me voy sin el protector solar","¡Por fin me toca conducir!"] },
    { id: "cro-s10", q: "En el bar de abajo, {P} cuenta el crucero: “¿El mejor momento? ___”", riserve: ["la tercera ronda de langosta","el delfín (era una bolsa)","cuando el barco me esperó"] },
    { id: "cro-s11", q: "El chef de a bordo le dedica un plato a {P}. ¿Cómo se llama?", riserve: ["Arroz “Ahora vuelvo al bufé”","Pastel de siete pisos, uno por día","Espaguetis a la ola gigante"] },
    { id: "cro-s12", q: "Hay yoga al amanecer en cubierta. A media clase, {P} le dice al profe: “___”", riserve: ["A esta postura la llamo “siesta”","¿El perro boca abajo desayuna?","El mar se mueve, yo no"] },
    { id: "cro-s13", q: "{P} reserva el crucero del año que viene con una condición: “___”", riserve: ["Camarote dentro de la cocina","Nada de simulacro a las 8","El capitán me saluda por mi nombre"] },
    { id: "cro-s14", q: "En el show de los pasajeros, el número de {P} se titula “___”", riserve: ["Imito el motor del barco","Veinte pastelitos en un minuto","El tango de la marejada"] },
    { id: "cro-s15", q: "En la excursión, {P} se hace un tatuaje falso. ¿Qué dice?", riserve: ["Cubierta 7, camarote ni idea","Mamá, estoy en mitad del mar","Leyenda del sofá en alta mar"] },
    { id: "cro-s16", q: "Primer día: {P} detiene a un camarero y le pregunta: “Disculpe, ___”", riserve: ["¿el barco también va marcha atrás?","¿puedo bajarme un momentito?","¿por dónde queda el mar?"], voto: "lui" },
    { id: "cro-s17", q: "Última noche: {P} se despide del camarero que atendió su mesa toda la semana. ¿Qué le dice?", riserve: ["Te llevo a casa en la maleta","Te extrañaré más que al bufé. Casi","El año que viene, la misma mesa"] },
    { id: "cro-s18", q: "Al desembarcar, revisan la maleta de {P}. ¿Qué encuentran dentro?", riserve: ["Veinte toallas en forma de cisne","Los sobres de azúcar del bufé","Un delfín inflable de dos metros"], voto: "lui" }
  ],
  disegna: [
    { id: "cro-d01", q: "Dibuja sobre {P} el traje de gran gala: corbata de moño o collar de perlas", su: "ritratto", adesivi: "🎀📿🌹" },
    { id: "cro-d02", q: "Dibuja sobre {P} la gorra de capitán y las medallas ganadas en el bufé", su: "ritratto", adesivi: "🎖️🏅🍤" },
    { id: "cro-d03", q: "Dibuja sobre {P} loro y parche para la noche pirata", su: "ritratto", adesivi: "🦜🏴‍☠️🗡️" },
    { id: "cro-d04", q: "Dibuja sobre {P} el maquillaje y la peluca de estrella del show de a bordo", su: "ritratto", adesivi: "🎤💄✨" },
    { id: "cro-d05", q: "Dibuja sobre {P} el disfraz de sirena para el show en la piscina", su: "ritratto", adesivi: "🧜🐚🫧" },
    { id: "cro-d06", q: "Dibuja sobre {P} todos sus remedios contra el mareo: limones, parches…", su: "ritratto", adesivi: "🍋🩹🍬🧲" },
    { id: "cro-d07", q: "Dibuja la piscina de cubierta cuando llega {P} con su inflable", su: "scena", adesivi: "🦩🛟🍉🕶️" },
    { id: "cro-d08", q: "Dibuja lo que ve {P} por la ventanilla apenas se despierta", su: "scena", adesivi: "🐙🦈🏝️🐋" },
    { id: "cro-d09", q: "Dibuja el plato que {P} se sirve en el bufé de medianoche", su: "scena", adesivi: "🍝🍕🍦🥐🍤" },
    { id: "cro-d10", q: "Dibuja la tumbona de {P} en la piscina, defendida de todo el mundo", su: "scena", adesivi: "🧴📚🚧🧱" },
    { id: "cro-d11", q: "Dibuja el bote salvavidas que {P} decoró para la emergencia", su: "scena", adesivi: "🛋️📺🍕🪴" },
    { id: "cro-d12", q: "Dibuja la escultura de hielo que {P} hace en el taller de cubierta", su: "scena", adesivi: "🧊🦢🐬🔨" }
  ],
  chi: [
    { id: "cro-c01", q: "¿Quién de nosotros pasaría todo el crucero diciendo que el barco del año pasado era “más bonito”?", titolo: "El barco del año pasado" },
    { id: "cro-c02", q: "¿Quién del grupo estaría tanto rato en el jacuzzi de cubierta que saldría como una pasa?", titolo: "Pasa de jacuzzi" },
    { id: "cro-c03", q: "¿Quién de nosotros, al sexto día de crucero, aún preguntaría dónde está su camarote?", titolo: "Camarote imposible" },
    { id: "cro-c04", q: "¿Quién del grupo bailaría la coreografía del barco en cada fiesta durante un año?", titolo: "Coreografía de por vida" },
    { id: "cro-c05", q: "¿Quién de nosotros se dejaría adoptar por los jubilados y volvería con diez abuelos en WhatsApp?", titolo: "Diez abuelos de más" },
    { id: "cro-c06", q: "¿Quién del grupo, en el simulacro de emergencia, se pondría el chaleco salvavidas al revés?", titolo: "Chaleco al revés" },
    { id: "cro-c07", q: "¿Quién de nosotros aprendería a doblar toallas en forma de cisne y llenaría el camarote?", titolo: "Cisnes de toalla" },
    { id: "cro-c08", q: "¿Quién del grupo se apuntaría a todos los concursos del barco, hasta al bingo de las señoras?", titolo: "En todos los concursos" },
    { id: "cro-c09", q: "¿Quién de nosotros, cenando con el capitán, le pediría tocar la sirena del barco “solo una vez”?", titolo: "Un solo toque de sirena" },
    { id: "cro-c10", q: "¿Quién del grupo, en el día en Barcelona, pasaría todo el tiempo buscando una pizza decente?", titolo: "Pizza en Barcelona" },
    { id: "cro-c11", q: "¿Quién de nosotros mandaría al grupo familiar 40 fotos del mismo atardecer desde la cubierta?", titolo: "Atardecer en repetición" },
    { id: "cro-c12", q: "¿Quién del grupo, al final, se escondería en el camarote para repetir el crucero sin pagar?", titolo: "Segunda vuelta gratis" },
    { id: "cro-c13", q: "¿Quién de nosotros nadaría en la piscina de cubierta en plena tormenta, “total, es agua igual”?", titolo: "Chapuzón en la tormenta" },
    { id: "cro-c14", q: "¿Quién del grupo, en la noche de despedida, abrazaría llorando al camarero como a un hermano?", titolo: "Adiós al camarero" }
  ]
});

SG_CHIDINOI.posti.push({
  id: "reality", cod: "rea", nome: "Dentro de un reality", emoji: "📺",
  adesivi: "🎥💡🛋️🚪📺🌟💄🧸🪞🎤🏆📢",
  entrata: [
    "Día 1 en la casa: {P} ya se peleó con la cafetera.",
    "Cámaras encendidas. {P}, sonríe: te está mirando todo el país.",
    "Nueva incorporación: {P}. Se abren las apuestas para la primera nominación."
  ],
  immagini: [
    { id: "rea-i01", q: "A mitad del programa entra alguien nuevo, en la cama de al lado de {P}. ¿Quién es?", carte: [
      { chi: "mago", faccia: "furbo", t: "Hace desaparecer toda la despensa" },
      { chi: "nonno", faccia: "sonno", t: "A las nueve ya duerme. Y ronca" },
      { chi: "influencer", faccia: "innamorato", piu: { mano: "telefono" }, t: "Solo le habla a la cámara" },
      { chi: "cuoco", faccia: "pensieroso", t: "Cocina de lujo, pero solo para sí" }
    ] },
    { id: "rea-i02", q: "A la final, {P} puede llevar una sola visita al estudio. ¿A quién elige?", carte: [
      { chi: "mamma", faccia: "estasi", t: "Mamá, llorando en primera fila" },
      { chi: "cugino", faccia: "linguaccia", t: "El primo, para armar lío" },
      { chi: "nonna", faccia: "sorpreso", t: "La abuela: “¿Esto es en vivo?”" },
      { e: "🐶🎀", t: "El perro, con corbata de moño" }
    ] },
    { id: "rea-i03", q: "¿Quién presenta el reality de {P}?", carte: [
      { chi: "presentatore", faccia: "finto", t: "Ríe de mentira con cada chiste" },
      { chi: "nonna", faccia: "arrabbiato", t: "Regaña a los concursantes en vivo" },
      { chi: "mago", faccia: "furbo", t: "Desaparece a quien sale. En serio" },
      { chi: "capo", faccia: "indifferente", piu: { mano: "tazza" }, t: "Pide una redacción cada noche" }
    ] },
    { id: "rea-i04", q: "Semana medieval: ¿qué personaje le toca a {P}?", carte: [
      { chi: "re", faccia: "furbo", t: "El rey, que no lava un plato" },
      { chi: "cuoco", faccia: "sorpreso", t: "El chef de la corte, chamuscado" },
      { chi: "mago", faccia: "pensieroso", t: "El mago real: le fallan los hechizos" },
      { chi: "clown", faccia: "triste", t: "El bufón que no hace gracia" }
    ] },
    { id: "rea-i05", q: "¿Quién es la persona con la que {P} se pelea toda la temporada?", carte: [
      { chi: "cantante", faccia: "estasi", t: "Hace gorgoritos a las 6 de la mañana" },
      { chi: "ballerino", faccia: "estasi", t: "Ensaya coreografías sobre la mesa" },
      { chi: "cuoco", faccia: "furbo", t: "Le pone cebolla a todo" },
      { chi: "nonno", faccia: "indifferente", t: "Esconde el control en el chaleco" }
    ] },
    { id: "rea-i06", q: "¿Quién hace campaña desde casa para salvar a {P} en la votación?", carte: [
      { chi: "nonna", faccia: "furbo", piu: { mano: "telefono" }, t: "Vota 400 veces desde el fijo" },
      { chi: "zio", faccia: "esulta", t: "Volantes en todos los bares" },
      { chi: "cugino", faccia: "pensieroso", t: "Se crea 30 perfiles falsos" },
      { chi: "mamma", faccia: "arrabbiato", t: "Llama al programa cada hora" }
    ] },
    { id: "rea-i07", q: "La producción manda a la casa una visita para animar a {P}. ¿Quién llega?", carte: [
      { chi: "allenatore", faccia: "arrabbiato", piu: { collo: "fischietto" }, t: "El entrenador: flexiones a las siete" },
      { chi: "prof", faccia: "indifferente", piu: { mano: "libro" }, t: "El profe de la escuela, con la lista" },
      { chi: "calciatore", faccia: "felice", t: "Un campeón, que firma las almohadas" },
      { chi: "babbo", faccia: "estasi", t: "Papá Noel, en agosto" }
    ] },
    { id: "rea-i08", q: "Prueba “sobrevive 24 horas a una visita”: ¿quién entra a acompañar a {P}?", carte: [
      { chi: "clown", faccia: "esulta", t: "Un payaso que se ríe de todo" },
      { chi: "zia", faccia: "pensieroso", t: "Una tía que ordena toda la casa" },
      { chi: "vicino", faccia: "arrabbiato", t: "Uno que protesta si respiras" },
      { chi: "bimbo", faccia: "furbo", t: "Un niño de 5 años, con tambor" }
    ] },
    { id: "rea-i09", q: "{P} sale de la casa después de tres meses. ¿Quién espera fuera de los estudios?", carte: [
      { chi: "mamma", faccia: "felice", t: "La abuela con una bandeja de lasaña" },
      { chi: "cugino", faccia: "estasi", t: "Un fan con camiseta estampada" },
      { chi: "presentatore", faccia: "finto", piu: { mano: "microfono" }, t: "Un reportero: “¡Solo 30 segundos!”" },
      { chi: "vigile", faccia: "indifferente", t: "Un agente: “¿Ese auto es suyo?”" }
    ] },
    { id: "rea-i10", q: "{P} recibe una nominación sorpresa de quien creía su mayor apoyo en la casa. ¿Y ahora?", carte: [
      { e: "😊🤐", t: "Hace como si nada y sonríe" },
      { e: "🎥😭", t: "Una hora de desahogo ante la cámara" },
      { e: "👉😤", t: "Le planta cara delante de todos" },
      { e: "📅😈", t: "Prepara la venganza para el sábado" }
    ] },
    { id: "rea-i11", q: "La prueba de la semana: 12 horas sobre una sola pierna. ¿Cómo le va a {P}?", carte: [
      { e: "🦩💪", t: "Aguanta: el orgullo ante todo" },
      { e: "🛏️💤", t: "Cae a los dos minutos y se acuesta" },
      { e: "🧱🤫", t: "Se apoya en la pared a escondidas" },
      { e: "📣🛋️", t: "Anima desde el sofá, con papitas" }
    ] },
    { id: "rea-i12", q: "En la despensa queda un paquete de galletas para ocho concursantes. ¿Qué hace {P}?", carte: [
      { e: "🛏️🍪", t: "Lo esconde bajo la cama" },
      { e: "📏🍪", t: "Las reparte con regla" },
      { e: "🌙🤫", t: "Se las come de noche y lo niega" },
      { e: "🔨🍪", t: "Las subasta a cambio de favores" }
    ] },
    { id: "rea-i13", q: "La producción le pide a {P} despertar la casa a las 6 con una canción. ¿Cómo la despierta?", carte: [
      { e: "🍳🎤", t: "Canta golpeando una sartén" },
      { e: "🤫🎶", t: "La susurra, para no molestar" },
      { e: "⏰🛏️", t: "Pone la alarma y vuelve a la cama" },
      { e: "🙅🌅", t: "Se niega: “A las 6 yo no existo”" }
    ] },
    { id: "rea-i14", q: "En la tele sale el baile de {P} en la cocina a las 3 de la madrugada. ¿Cómo reacciona?", carte: [
      { e: "💃🏆", t: "Se vuelve su baile oficial" },
      { e: "🙅📺", t: "“Esa persona no era yo”" },
      { e: "🚪🙈", t: "No sale del cuarto en un día" },
      { e: "🎵📢", t: "Le pide a la producción otra música" }
    ] },
    { id: "rea-i15", q: "Fiesta de los 80 en la casa, con disfraces hechos con lo que haya. ¿Cómo se viste {P}?", carte: [
      { e: "🪟👗", t: "Un atuendo hecho con las cortinas" },
      { e: "🩳😎", t: "Ropa deportiva: “Es de los 80, ¿no?”" },
      { e: "🎧👑", t: "Hace de DJ, sin disfraz" },
      { e: "🛏️🔟", t: "A dormir a las diez, fiesta o no" }
    ] },
    { id: "rea-i16", q: "El grupo arma un plan contra el concursante más fuerte e invita a {P}. ¿Y {P}?", carte: [
      { e: "👑📋", t: "Acepta y toma las riendas del plan" },
      { e: "🏃📢", t: "Corre a avisar a la víctima" },
      { e: "👍😏", t: "Dice que sí y luego va a lo suyo" },
      { e: "🙉🛋️", t: "Finge que no oyó nada" }
    ] },
    { id: "rea-i17", q: "Prueba de cocina: {P} tiene que preparar un plato para el jurado. ¿Qué pasa?", carte: [
      { e: "👵🍝", t: "La pasta de la abuela, y gana" },
      { e: "🔥💧", t: "Consigue quemar hasta el agua" },
      { e: "👀🍳", t: "Copia el plato de al lado" },
      { e: "🥄😋", t: "Manda cocinar a los demás y prueba" }
    ] },
    { id: "rea-i18", q: "Llega un sobre: {P} puede salvar a un amigo nominado o llevarse 10.000 euros. ¿Qué elige?", carte: [
      { e: "🛟❤️", t: "Salva al amigo sin pensarlo" },
      { e: "💰🙏", t: "Se lleva el dinero y pide perdón" },
      { e: "🎥🤔", t: "Lo piensa una hora ante la cámara" },
      { e: "✂️💰", t: "“¿Se puede mitad y mitad?”" }
    ] },
    { id: "rea-i19", q: "La producción enseña a todos lo que {P} dijo de ellos en el confesionario. ¿Y {P}?", carte: [
      { e: "✂️📹", t: "“Cortaron mal el video”" },
      { e: "🙏🙏", t: "Pide perdón, uno por uno" },
      { e: "🔁🗣️", t: "Lo repite a la cara, igualito" },
      { e: "😂🙌", t: "Se echa a reír y lo admite todo" }
    ] },
    { id: "rea-i20", q: "El público lo deja claro: todo el país adora a {P}, pero en la casa nadie. ¿Y ahora?", carte: [
      { e: "😎🌟", t: "Disfruta del éxito y ya" },
      { e: "🍰🙏", t: "Un pastel para que le perdonen" },
      { e: "😈📈", t: "Todavía más antipatía, a propósito" },
      { e: "🤔🪞", t: "Se pregunta qué hizo mal" }
    ] },
    { id: "rea-i21", q: "Estalla la pelea del siglo por el control remoto. Las cámaras buscan a {P}: ¿dónde está?", carte: [
      { e: "📢😤", t: "En el medio, gritando más que nadie" },
      { e: "☕😌", t: "Les lleva una manzanilla a los dos" },
      { e: "🎙️⚽", t: "Narra la pelea como un partido" },
      { e: "😴🚪", t: "Duerme en otro cuarto y ni se entera" }
    ] },
    { id: "rea-i22", q: "En la casa no hay relojes. ¿Cómo sabe {P} qué hora es?", carte: [
      { e: "🍝⏰", t: "Por el hambre: siempre toca comer" },
      { e: "🐓☀️", t: "Por el sol, como en el campo" },
      { e: "📺🎤", t: "Se lo pregunta a las cámaras" },
      { e: "😴🤷", t: "Da igual: duerme de todos modos" }
    ] },
    { id: "rea-i23", q: "¿Qué cara pone {P} cuando la presentadora dice “hay una sorpresa en el jardín” y es su tía?", carte: [
      { lui: "estasi", t: "Corre a abrazarla en pijama" },
      { lui: "terrore", t: "Se esconde detrás del sofá" },
      { lui: "finto", t: "“¡Qué bien!” (No está nada bien)" },
      { lui: "imbarazzo", t: "Ojalá no haya traído las fotos" }
    ] },
    { id: "rea-i24", q: "¿Qué cara pone {P} cuando en plena transmisión suena un audio de la abuela?", carte: [
      { lui: "innamorato", t: "Lanza besos con las dos manos" },
      { lui: "imbarazzo", t: "Pánico: ahora dice el apodo" },
      { lui: "triste", t: "Lágrimas de verdad, por primera vez" },
      { lui: "terrore", t: "“¡Abuela, no cuentes eso!”" }
    ] },
    { id: "rea-i25", q: "¿Qué cara pone {P} cuando la presentadora abre el sobre: “Quien sale esta noche es…”?", carte: [
      { lui: "terrore", t: "Da la mano a todos, sudando" },
      { lui: "indifferente", t: "Ya tiene la maleta hecha" },
      { lui: "pensieroso", t: "Repasa su discurso de salida" },
      { lui: "furbo", t: "Sabe el resultado, quién sabe cómo" }
    ] },
    { id: "rea-i26", q: "¿Qué cara pone {P} al ver que las compras de la semana son solo arroz y coliflor?", carte: [
      { lui: "disgusto", t: "Huele una coliflor y se rinde" },
      { lui: "triste", t: "Le escribe una carta a mamá" },
      { lui: "arrabbiato", t: "Huelga de hambre (hasta la cena)" },
      { lui: "finto", t: "“Me encanta la coliflor”, en vivo" }
    ] }
  ],
  scrivi: [
    { id: "rea-s01", q: "En el confesionario, {P} susurra: “Anoche hice algo terrible: ___”", riserve: ["me comí el pastel del cumpleaños","apagué las alarmas de toda la casa","le canté el himno a la cámara"] },
    { id: "rea-s02", q: "{P} en el confesionario: “Si me echan, díganle al país que ___”", riserve: ["la pasta me salía mejor a mí","el control lo escondí yo","el sofá grande sigue siendo mío"] },
    { id: "rea-s03", q: "{P} le revela a la cámara: “Mi plan para ganar es sencillo: ___”", riserve: ["dormir mientras los demás pelean","conquistar a todos por el estómago","nominar siempre a quien ronca"] },
    { id: "rea-s04", q: "En el confesionario, {P} jura: “Yo aquí dentro nunca he ___”", riserve: ["llorado, era la cebolla","robado galletas: era un préstamo","dormido en el sofá, me concentraba"] },
    { id: "rea-s05", q: "{P} cierra el confesionario con su lema: “En la vida, como en la casa, ___”", riserve: ["a quien duerme nadie lo nomina","el último trozo es de quien lo ve","sonríe: te están enfocando"] },
    { id: "rea-s06", q: "Entra un perro en la casa. {P} le enseña la primera orden: “___”", riserve: ["Ladra cuando llegue la nominación","Roba galletas a otros, no a mí","Siéntate. Pero no en mi sofá"] },
    { id: "rea-s07", q: "El público echa a {P}. Últimas palabras en la puerta roja: “___”", riserve: ["La salsa del refrigerador es mía, ¿eh?","Rieguen mi plantita","Esto no acaba: la abuela sigue votando"] },
    { id: "rea-s08", q: "El mensaje de {P} para pedir votos dura solo 5 segundos. ¿Qué dice?", riserve: ["Vótenme, dejé el gas abierto","Abuela, llama otras cien veces","Si me voy, ¿quién hace las compras?"] },
    { id: "rea-s09", q: "¿Cuál es la primera frase de {P} apenas pisa la casa?", riserve: ["¿Dónde está el refrigerador?","La cama junto a la ventana es mía","¡Hola, mamá! Ah, que es en vivo"] },
    { id: "rea-s10", q: "En vivo: “{P}, ¿qué es lo que más extrañas de casa?”. ¿Qué responde?", riserve: ["Mi almohada torcida","A mamá gritando “¡a comer!”","El wifi. Y también a mamá"] },
    { id: "rea-s11", q: "Recortan la carta de {P} a su familia: solo pasa una línea. ¿Cuál?", riserve: ["No toquen nada en mi cuarto","¿El perro está bien? Salúdenlo","Manden la receta de la salsa, ya"] },
    { id: "rea-s12", q: "El público del estudio levanta un cartel para {P}. ¿Qué dice?", riserve: ["¡Te amo! (Soy tu tía)","¡Somos tus primos, saluda!","Haz tu cama"] },
    { id: "rea-s13", q: "{P} cocina para toda la casa murmurando. Los subtítulos dicen: “___”", riserve: ["¿Quién usó mi sartén, quién?","Sal… ah no, era azúcar","La llamo carbonara igual"] },
    { id: "rea-s14", q: "{P} gana el reality. Primer mensaje al grupo de amigos: “___”", riserve: ["Se lo dije: dormir da premio","¿Ustedes votaron? Qué locura","Yo invito las pizzas. Sin prisa"] },
    { id: "rea-s15", q: "Voz en off del resumen: “Esta semana, {P} ___”", riserve: ["peleó con la lavadora y perdió","nominó a la cafetera","durmió 90 horas de 168"] },
    { id: "rea-s16", q: "Prueba en pareja: a {P} le atan la muñeca a otra persona una semana. Al primer día dice: “___”", riserve: ["Corten. Corten todo","Al menos elijo yo qué comemos","Ya nos contamos todo. Dos veces"] },
    { id: "rea-s17", q: "Nominación secreta: {P} escribe nombre y motivo. “Nomino a ___”", riserve: ["el refrigerador, siempre vacío","quien me robó las pantuflas","la alarma de las 7, obvio"] },
    { id: "rea-s18", q: "La primera entrevista de {P} en una revista de chismes. ¿Cuál es el titular?", riserve: ["El sofá y yo: la verdadera historia","La coliflor me cambió la vida","La verdad sobre el control remoto"] }
  ],
  disegna: [
    { id: "rea-d01", q: "Dibuja el sofá de la casa con el sitio de {P} marcado y defendido", su: "scena", adesivi: "🛋️🚧🧸📺🍿" },
    { id: "rea-d02", q: "Dibuja el jardín de la casa tal como lo arregló {P}", su: "scena", adesivi: "🌻🏊⛺🦩" },
    { id: "rea-d03", q: "Dibuja el confesionario tal como lo decoró {P}", su: "scena", adesivi: "🕯️🍫🧻🪴" },
    { id: "rea-d04", q: "Dibuja la cama de {P} después de la broma nocturna de los demás", su: "scena", adesivi: "🧻🪶🐸💦" },
    { id: "rea-d05", q: "Dibuja la prueba de la semana que {P} jamás superará", su: "scena", adesivi: "🧗🥚🧊⏱️" },
    { id: "rea-d06", q: "Dibuja el refrigerador de la casa tras la visita nocturna de {P}", su: "scena", adesivi: "🧀🥚🍕🥫" },
    { id: "rea-d07", q: "Dibuja sobre {P} el look para la primera gala del sábado por la noche", su: "ritratto", adesivi: "✨👗🎀💎" },
    { id: "rea-d08", q: "Dibuja sobre {P} el disfraz para la fiesta “animales de la selva”", su: "ritratto", adesivi: "🦁🐒🦓🌿" },
    { id: "rea-d09", q: "Dibuja sobre {P} el disfraz de superhéroe hecho con cosas de casa", su: "ritratto", adesivi: "🧺🍳🧻🥄" },
    { id: "rea-d10", q: "Dibuja sobre {P} la cara pintada con los colores de su club de fans", su: "ritratto", adesivi: "💖⭐📣" },
    { id: "rea-d11", q: "Dibuja sobre {P} los restos de la prueba “clavado en gelatina”", su: "ritratto", adesivi: "🍮🍓🫧" },
    { id: "rea-d12", q: "Dibuja sobre {P} el look para ganar la final en vivo", su: "ritratto", adesivi: "🏆🕶️🎤👑" }
  ],
  chi: [
    { id: "rea-c01", q: "¿Quién de nosotros, en un reality, recibiría todas las nominaciones por terminarse el café?", titolo: "Nominación por el café" },
    { id: "rea-c02", q: "¿Quién del grupo pasaría los días charlando con la cámara como con un amigo?", titolo: "Confidencias a la cámara" },
    { id: "rea-c03", q: "¿Quién de nosotros, la primera noche, haría una alianza secreta con cada concursante, uno a uno?", titolo: "Alianza con todos" },
    { id: "rea-c04", q: "¿Quién del grupo lloraría en el confesionario porque la pasta está pasada?", titolo: "Drama de la pasta pasada" },
    { id: "rea-c05", q: "¿Quién de nosotros se tomaría la prueba de la semana como unas Olimpiadas para ganar una pizza?", titolo: "Olimpiadas de la pizza" },
    { id: "rea-c06", q: "¿Quién del grupo, al quedar fuera del reality, se negaría a irse, abrazando el sofá?", titolo: "Abrazo al sofá" },
    { id: "rea-c07", q: "¿Quién de nosotros pasaría tres meses en pijama, hasta en la gala del sábado por la noche?", titolo: "Pijama en horario estelar" },
    { id: "rea-c08", q: "¿Quién del grupo organizaría una huelga porque en las compras no viene chocolate?", titolo: "Sindicato de la despensa" },
    { id: "rea-c09", q: "¿Quién de nosotros ensayaría ante el espejo la cara de asombro para cuando lleguen las sorpresas?", titolo: "Sorpresa ensayada" },
    { id: "rea-c10", q: "¿Quién del grupo, apenas fuera de la casa, abriría un canal para contar “toda la verdad”?", titolo: "La verdad de la casa" },
    { id: "rea-c11", q: "¿Quién de nosotros pasaría las noches susurrando estrategias como un general en guerra?", titolo: "Estrategia en susurros" },
    { id: "rea-c12", q: "¿Quién del grupo, sin comida en casa, inventaría una cena para diez con dos huevos y una cebolla?", titolo: "Milagro con dos huevos" },
    { id: "rea-c13", q: "¿Quién de nosotros salvaría al enemigo de la casa porque “pobrecito, extraña a su mamá”?", titolo: "Corazón de votante" },
    { id: "rea-c14", q: "¿Quién del grupo ganaría el reality sin haber hecho absolutamente nada en tres meses?", titolo: "Victoria desde el sofá" }
  ]
});

SG_CHIDINOI.posti.push({
  id: "gita", cod: "git", nome: "De viaje con el colegio", emoji: "🚌",
  adesivi: "🚌🎒📸🗿🏛️🧃🍫🧢📚🎟️🗺️🧸",
  entrata: [
    "El autobús sale a las 6. {P} ya se comió el sándwich del almuerzo.",
    "Pasando lista: ¿{P}? ¡¿{P}?! Ah, sigue en la estación de servicio.",
    "Excursión a Florencia. El profe ya eligió a quién vigilar: {P}."
  ],
  immagini: [
    { id: "git-i01", q: "En el viaje, ¿quién comparte la habitación del hotel con {P}?", carte: [
      { chi: "cugino", faccia: "sonno", t: "Canta con audífonos toda la noche" },
      { chi: "scout", faccia: "felice", piu: { schiena: "zaino" }, t: "Trajo saco de dormir y brújula" },
      { chi: "mago", faccia: "furbo", t: "Trucos con cartas hasta las 4" },
      { chi: "supereroe", faccia: "furbo", t: "Duerme con capa, en serio" }
    ] },
    { id: "git-i02", q: "¿Qué profe acompañante le toca a la clase de {P}?", carte: [
      { chi: "prof", faccia: "furbo", t: "Cuenta a la clase cada 5 minutos" },
      { chi: "allenatore", faccia: "esulta", piu: { collo: "fischietto" }, t: "El de gimnasia: todos a pie" },
      { chi: "nonno", faccia: "sonno", t: "Se jubila en un mes: todo le vale" },
      { chi: "cantante", f: "d", faccia: "estasi", t: "La de música: se canta siempre" }
    ] },
    { id: "git-i03", q: "¿Quién conduce el autobús del viaje de {P}?", carte: [
      { chi: "autista", faccia: "arrabbiato", t: "Prohíbe las papas en los asientos" },
      { chi: "rockstar", faccia: "esulta", t: "Canta más fuerte que toda la clase" },
      { chi: "nonno", faccia: "pensieroso", t: "Va a 60 por la autopista" },
      { chi: "cowboy", faccia: "furbo", t: "Llama al autobús “mi bestia”" }
    ] },
    { id: "git-i04", q: "En el museo, ¿quién hace de guía para la clase de {P}?", carte: [
      { chi: "prof", faccia: "pensieroso", piu: { occhiali: "tondi" }, t: "Explica cada cuadro dos veces" },
      { chi: "presentatore", faccia: "felice", t: "Arma un concurso con los cuadros" },
      { chi: "nonna", faccia: "sonno", t: "Susurra. Nadie oye nada" },
      { chi: "influencer", faccia: "linguaccia", t: "Obliga a sacar selfies con estatuas" }
    ] },
    { id: "git-i05", q: "En el hotel, ¿quién duerme en la habitación de al lado de {P}?", carte: [
      { chi: "prof", faccia: "arrabbiato", t: "El profe, que toca cada hora" },
      { chi: "calciatore", faccia: "esulta", t: "Un equipo de fútbol que canta" },
      { chi: "nonna", faccia: "estasi", t: "Un grupo de abuelas que baila" },
      { chi: "mago", faccia: "sorpreso", t: "Un mago que perdió su conejo" }
    ] },
    { id: "git-i06", q: "¿Quién se sienta junto a {P} en el autobús, en seis horas de viaje?", carte: [
      { chi: "cugino", faccia: "sonno", t: "Se duerme en su hombro" },
      { chi: "dj", faccia: "esulta", t: "Trae un altavoz. Y lo usa" },
      { chi: "prof", faccia: "indifferente", t: "El profe. Como castigo" },
      { chi: "cuoco", faccia: "felice", t: "Pela un huevo duro a las 7" }
    ] },
    { id: "git-i07", q: "¿Con quién se saca la foto {P} frente al monumento más famoso?", carte: [
      { chi: "mago", faccia: "finto", t: "Estatua humana: se mueve si pagas" },
      { chi: "bidello", faccia: "felice", t: "El conserje, que vino a propósito" },
      { chi: "turista", faccia: "estasi", t: "Un turista que se mete en medio" },
      { chi: "prof", faccia: "sonno", t: "El profe, que cierra los ojos" }
    ] },
    { id: "git-i08", q: "En la estación de servicio, el autobús sale en 3 minutos. ¿Quién hace fila delante de {P}?", carte: [
      { chi: "nonna", faccia: "felice", t: "Una abuela que paga en moneditas" },
      { chi: "cuoco", faccia: "pensieroso", t: "Pide 12 sándwiches, uno por uno" },
      { chi: "turista", faccia: "pensieroso", t: "Pregunta los ingredientes de todo" },
      { chi: "prof", faccia: "indifferente", piu: { mano: "tazza" }, t: "El profe, que no tiene prisa" }
    ] },
    { id: "git-i09", q: "¿Qué se lleva {P} a escondidas al viaje?", carte: [
      { e: "🍕🧊", t: "Media pizza fría de ayer" },
      { e: "🔊🎶", t: "El altavoz para la habitación" },
      { e: "🧸", t: "El peluche, bien escondido" },
      { e: "📚✍️", t: "La tarea para copiar en el autobús" }
    ] },
    { id: "git-i10", q: "En la foto oficial de la clase, ¿quién se pone justo detrás de {P}?", carte: [
      { chi: "clown", faccia: "linguaccia", t: "Saca la lengua en el clic" },
      { chi: "calciatore", faccia: "esulta", t: "Salta justo cuando sacan la foto" },
      { chi: "prof", faccia: "sonno", t: "El profe, con los ojos cerrados" },
      { chi: "influencer", faccia: "innamorato", t: "Pone boquita de selfie" }
    ] },
    { id: "git-i11", q: "En el museo, el guía lleva una hora hablando de un jarrón roto. ¿Qué hace {P}?", carte: [
      { e: "📝🤓", t: "Escucha y toma apuntes" },
      { e: "📱🪑", t: "En el suelo, con el teléfono" },
      { e: "🎭😂", t: "Imita al guía para hacer reír" },
      { e: "🛍️🏃", t: "Se escapa a la tienda del museo" }
    ] },
    { id: "git-i12", q: "A las 2 de la mañana tocan la puerta: estalló la guerra de almohadas. ¿Y {P}?", carte: [
      { e: "🛏️⚔️", t: "Entra con la almohada más grande" },
      { e: "🔒😴", t: "Cierra con llave y duerme" },
      { e: "🔦🏁", t: "Hace de árbitro con una linterna" },
      { e: "📞🚨", t: "Va a llamar al profe" }
    ] },
    { id: "git-i13", q: "{P} ve el Coliseo por primera vez. ¿Qué hace?", carte: [
      { e: "📸📸📸", t: "Doscientas fotos, desde todos lados" },
      { e: "🤏😐", t: "“Me lo imaginaba más grande”" },
      { e: "😶✨", t: "Se queda mirándolo en silencio" },
      { e: "🍕❓", t: "Pregunta dónde se come" }
    ] },
    { id: "git-i14", q: "El autobús lleva dos horas parado en un atasco. ¿Cómo las pasa {P}?", carte: [
      { e: "🎤❓", t: "Inventa un concurso y lo presenta" },
      { e: "😮💤", t: "Duerme con la boca abierta" },
      { e: "🍫⏱️", t: "Se acaba la merienda en 10 minutos" },
      { e: "🃏💺", t: "Cartas en el asiento con tres amigos" }
    ] },
    { id: "git-i15", q: "En el restaurante del viaje sirven pescado entero, con cabeza. ¿Qué hace {P}?", carte: [
      { e: "🐟😋", t: "Se lo come todo, cabeza incluida" },
      { e: "🧻🍞", t: "Lo tapa con la servilleta: solo pan" },
      { e: "🐟🗣️", t: "Lo hace hablar como un títere" },
      { e: "🔄🍽️", t: "Lo cambia por el plato de al lado" }
    ] },
    { id: "git-i16", q: "En la habitación de {P} hay cuatro camas para seis personas. ¿Qué hace {P}?", carte: [
      { e: "🛁😴", t: "Duerme en la bañera, feliz" },
      { e: "🪑🪑", t: "Junta dos sillas y una almohada" },
      { e: "🧸🛏️", t: "Cama compartida, peluche en medio" },
      { e: "🛎️😤", t: "Baja a reclamar a recepción" }
    ] },
    { id: "git-i17", q: "En el museo, {P} roza una estatua y suena la alarma. ¿Qué hace?", carte: [
      { e: "🚶👥", t: "Se mezcla con otra clase" },
      { e: "🙏🏛️", t: "Pide perdón a todo el museo" },
      { e: "🗿🧍", t: "Posa: ahora es una estatua" },
      { e: "📱🚨", t: "Graba un video de la alarma" }
    ] },
    { id: "git-i18", q: "Viaje a Nápoles, y el profe dice: “Pizza solo esta noche”. ¿Qué almuerza {P}?", carte: [
      { e: "🥪😇", t: "El sándwich que trajo de casa" },
      { e: "🍕🏃", t: "Se fuga por una pizza para llevar" },
      { e: "📝✊", t: "Junta firmas por la pizza" },
      { e: "🍕👀", t: "Roba un trozo de la del profe" }
    ] },
    { id: "git-i19", q: "A las 3 de la mañana el profe entra y encuentra media clase en el armario de {P}. ¿Y {P}?", carte: [
      { e: "📚😇", t: "“Estábamos repasando historia”" },
      { e: "🦸🙋", t: "Se echa toda la culpa" },
      { e: "😴👁️", t: "Finge dormir, roncando fuerte" },
      { e: "👉🚪", t: "Culpa de la habitación de al lado" }
    ] },
    { id: "git-i20", q: "“¿Quién pegó un chicle en el asiento del conductor?”. Fue {P}. ¿Y ahora?", carte: [
      { e: "🙋", t: "Levanta la mano enseguida" },
      { e: "🎶🪟", t: "Silba mirando por la ventana" },
      { e: "👉😴", t: "Acusa a alguien que duerme" },
      { e: "🖼️🎨", t: "“Es arte moderno”" }
    ] },
    { id: "git-i21", q: "El profe se duerme en el autobús y ronca con el micrófono abierto. ¿Qué hace {P}?", carte: [
      { e: "📱📤", t: "Lo graba para todo el colegio" },
      { e: "🤫🎤", t: "Le apaga el micrófono despacito" },
      { e: "🎶👥", t: "Hace coros encima del ronquido" },
      { e: "⏰❓", t: "Lo despierta: “¿Cuánto falta?”" }
    ] },
    { id: "git-i22", q: "¿Qué compra {P} en la tienda del museo?", carte: [
      { e: "✏️", t: "Un lápiz gigante, que jamás usará" },
      { e: "🦕", t: "Un dinosaurio de goma" },
      { e: "📚💸", t: "El catálogo de 40 euros" },
      { e: "🧲🖼️", t: "El imán del cuadro famoso" }
    ] },
    { id: "git-i23", q: "¿Qué cara pone {P} cuando el profe anuncia: “Mañana arriba a las 5 a ver el amanecer en las ruinas”?", carte: [
      { lui: "sonno", t: "Va, pero duerme de pie" },
      { lui: "arrabbiato", t: "Organiza la rebelión" },
      { lui: "esulta", t: "Pone tres alarmas, por si acaso" },
      { lui: "finto", t: "“¡Qué lindo!” Y vuelve a la cama" }
    ] },
    { id: "git-i24", q: "¿Qué cara pone {P} al abrir la bolsa y encontrar un sándwich de huevo con cebolla?", carte: [
      { lui: "estasi", t: "Lo devora en el autobús a las 8" },
      { lui: "disgusto", t: "Lo cambia por cualquier galleta" },
      { lui: "imbarazzo", t: "Lo abre y apesta todo el autobús" },
      { lui: "indifferente", t: "Total, el hambre es el hambre" }
    ] },
    { id: "git-i25", q: "¿Qué cara pone {P} cuando el conductor pone por cuarta vez la misma canción?", carte: [
      { lui: "sonno", t: "Se duerme al tercer estribillo" },
      { lui: "arrabbiato", t: "Quiere secuestrar la radio" },
      { lui: "esulta", t: "La sabe de memoria: la canta toda" },
      { lui: "linguaccia", t: "La baila sobre el asiento" }
    ] },
    { id: "git-i26", q: "¿Qué cara pone {P} si al volver su mamá espera con un cartel delante de toda la clase?", carte: [
      { lui: "imbarazzo", t: "Finge que no la conoce" },
      { lui: "esulta", t: "Corre a abrazarla, feliz" },
      { lui: "terrore", t: "Se esconde detrás del autobús" },
      { lui: "finto", t: "La saluda de lejos, con un dedo" }
    ] },
    { id: "git-i27", q: "¿Qué cara pone {P} cuando el profe anuncia: “Mañana museo, luego otro museo y luego un museo”?", carte: [
      { lui: "triste", t: "“Mamá, ven a buscarme”" },
      { lui: "estasi", t: "Ama los museos. De verdad" },
      { lui: "sonno", t: "Ya sueña con los bancos de las salas" },
      { lui: "furbo", t: "Ya sabe dónde está cada cafetería" }
    ] }
  ],
  scrivi: [
    { id: "git-s01", q: "Última noche: {P} escribe en el diario de clase “En este viaje aprendí que ___”", riserve: ["el profe ronca en re menor","a las estatuas no se las abraza","un sándwich puede durar tres días"] },
    { id: "git-s02", q: "{P} deja una nota en la almohada del profe. ¿Qué dice?", riserve: ["Despiértenme a las 10, gracias","Nos vemos en el desayuno. Quizás.","¿La pasta de dientes? No sé nada"] },
    { id: "git-s03", q: "El guía del museo pregunta: “¿Dudas?”. {P} levanta la mano: “___”", riserve: ["¿En qué piso está la cafetería?","¿Esta estatua la rompió alguien?","¿Se puede tocar? ¿Ni con un dedito?"] },
    { id: "git-s04", q: "En el formulario de habitaciones, en “pedidos especiales”, {P} escribe: “___”", riserve: ["Cero pies cerca de mi almohada","Cama cerca del baño y del refrigerador","Quien ronque duerme en el pasillo"] },
    { id: "git-s05", q: "Nota en el informe del viaje: “Durante la visita, {P} ___”", riserve: ["confundió una estatua con el profe","intentó adoptar una paloma","se comió el almuerzo a las 8:15"] },
    { id: "git-s06", q: "Bajo la foto de clase hay una frase para cada uno. La de {P} dice: “___”", riserve: ["Solo existe en esta foto","Cerró los ojos también aquí","El profe aún no sabe dónde andaba"] },
    { id: "git-s07", q: "La redacción de {P} sobre el viaje se titula: “___”", riserve: ["Florencia vista desde el autobús","Seis sándwiches y un David","Sobrevivir a la habitación 12"] },
    { id: "git-s08", q: "El museo deja que {P} grabe la audioguía. ¿Qué dice?", riserve: ["Este cuadro es viejo. Fin.","A la derecha, el bar; al fondo, el baño","No toquen nada, ya lo hice yo"] },
    { id: "git-s09", q: "La última noche, el discurso de {P} para agradecer al profe empieza así: “___”", riserve: ["Querido profe, perdón por el autobús","Profe, usted es como un papá: ronca","Gracias por no perdernos a todos"] },
    { id: "git-s10", q: "En el restaurante, {P} imita al profe. Su frase típica: “___”", riserve: ["Chicos, esto no son vacaciones","¿Quién tocó el cuadro?","A contar: somos 23… 22… 24"] },
    { id: "git-s11", q: "De madrugada {P} llama a la recepción del hotel: “Hola, ___”", riserve: ["hay un profe en nuestro pasillo","¿ya se puede desayunar?","la cama de arriba se mueve"] },
    { id: "git-s12", q: "{P} esconde una notita en la maleta de quien comparte su cuarto: “___”", riserve: ["Me comí tus galletas","Me llevé tus calcetines, chau","Mira debajo de la cama. ¡Bu!"] },
    { id: "git-s13", q: "{P} intenta convencer al profe de parar en la gasolinera: “Profe, ___”", riserve: ["es una emergencia: hay sándwiches","lo digo por el conductor, se cansa","o paramos o canto tres horas"] },
    { id: "git-s14", q: "En la mochila del viaje, {P} encuentra una nota de mamá: “___”", riserve: ["No olvides la camiseta interior","Si te pierdes, busca una cafetería","El sándwich es para las 12, no las 8"] },
    { id: "git-s15", q: "En la encuesta final, {P} le pone nota al profe. ¿Cuál, y por qué?", riserve: ["Un 8: solo nos perdió dos veces","Un 6: demasiados museos","Un 10: invitó las pizzas"] },
    { id: "git-s16", q: "Fin del viaje: último mensaje de {P} al grupo de la clase. ¿Qué escribe?", riserve: ["¿Quién tiene mi cepillo de dientes?","Repetimos mañana, pero sin museos","El profe ya le escribió a mi mamá"] },
    { id: "git-s17", q: "El profe le da a {P} un cargo oficial para todo el viaje. ¿Cuál?", riserve: ["Responsable de contar cabezas","Custodia de los sándwiches","Vigilante del baño del autobús"], voto: "lui" }
  ],
  disegna: [
    { id: "git-d01", q: "Dibuja la foto de la clase con {P} arruinando la toma", su: "scena", adesivi: "🙃🐰🤳🤧" },
    { id: "git-d02", q: "Dibuja el cuarto de hotel de {P} a las 3 de la mañana de la última noche", su: "scena", adesivi: "🛏️🍕🔦🧦" },
    { id: "git-d03", q: "Dibuja el cuarto de los profes como se lo imagina {P}", su: "scena", adesivi: "🛏️📚☕🎻🧦" },
    { id: "git-d04", q: "Dibuja el monumento famoso tal como lo recuerda {P}", su: "scena", adesivi: "🗼🏰🍕🦖" },
    { id: "git-d05", q: "Dibuja el mapa secreto de {P} para escaparse del museo a la cafetería", su: "scena", adesivi: "☕🥐🚩❌" },
    { id: "git-d06", q: "Dibuja el autobús del viaje después de que {P} lo decorara para volver", su: "scena", adesivi: "🎈🏁🎶🦖" },
    { id: "git-d07", q: "Dibújale a {P} el look de turista: gorrita, riñonera y mapa", su: "ritratto", adesivi: "👝🗺️📸🕶️" },
    { id: "git-d08", q: "Dibújale a {P} el uniforme de guía turístico, con banderita y micrófono", su: "ritratto", adesivi: "🚩🎤🧢🗺️" },
    { id: "git-d09", q: "Dibújale a {P} las bromas con marcador de la última noche", su: "ritratto", adesivi: "🖊️😴⭐" },
    { id: "git-d10", q: "Dibújale a {P} el casco y la capa de gladiador comprados en el Coliseo", su: "ritratto", adesivi: "⚔️🛡️🏛️" },
    { id: "git-d11", q: "Dibújale a {P} el look de estatua griega para esconderse del profe", su: "ritratto", adesivi: "🏛️🍇🌿🏺" },
    { id: "git-d12", q: "Dibújale a {P} el disfraz de profe para salir del hotel de noche", su: "ritratto", adesivi: "👓📚🥸☕" }
  ],
  chi: [
    { id: "git-c01", q: "¿Quién de nosotros iría al fondo del autobús y arrancaría los cantos a los dos minutos?", titolo: "Alma del asiento de atrás" },
    { id: "git-c02", q: "¿Quién de nosotros, en Venecia, gastaría todo el primer día en imanes y sombreros de gondolero?", titolo: "Imanes el primer día" },
    { id: "git-c03", q: "¿Quién de nosotros le haría al guía preguntas tan raras que lo pondría en crisis?", titolo: "Pesadilla de los guías" },
    { id: "git-c04", q: "¿Quién de nosotros se dormiría de pie frente al cuadro más famoso del museo?", titolo: "Siesta de museo" },
    { id: "git-c05", q: "¿Quién de nosotros contaría historias de miedo hasta las 4 y luego no podría dormir?", titolo: "Terror a las 4 de la mañana" },
    { id: "git-c06", q: "¿Quién de nosotros se perdería en el museo y reaparecería una hora después con un croissant?", titolo: "Aparición en la cafetería" },
    { id: "git-c07", q: "¿A quién de nosotros le quitaría el profe la corneta de estadio a los diez minutos de autobús?", titolo: "Corneta confiscada" },
    { id: "git-c08", q: "¿A quién de nosotros sorprendería el profe en el pasillo a las dos, con una bolsa de papas fritas?", titolo: "Ronda de papas fritas" },
    { id: "git-c09", q: "¿Quién de nosotros llamaría a mamá tres veces al día para contarle qué comió?", titolo: "Parte diario para mamá" },
    { id: "git-c10", q: "¿Quién de nosotros sacaría cincuenta fotos “sosteniendo” la Torre de Pisa hasta que salga perfecta?", titolo: "Pilar de la Torre" },
    { id: "git-c11", q: "¿Quién de nosotros acabaría por error haciendo de guía a un grupo de turistas jubilados?", titolo: "Guía por accidente" },
    { id: "git-c12", q: "Con el autobús averiado en medio del campo, ¿quién de nosotros armaría un picnic con las sobras?", titolo: "Picnic de emergencia" },
    { id: "git-c14", q: "¿Quién de nosotros consolaría la primera noche a quien extraña su casa?", titolo: "Abrazo de habitación" }
  ]
});

SG_CHIDINOI.posti.push({
  id: "spiaggia", cod: "spi", nome: "La playa a reventar", emoji: "🏖️",
  adesivi: "⛱️🩴🕶️🧴🍉🏐🦀🐚🪣🌊🍦🩱",
  entrata: [
    "En pleno verano, 38 grados y ni un hueco. {P} trajo su sombrilla.",
    "La orilla está llena como un concierto. Llega {P} con la nevera portátil.",
    "El salvavidas ya tocó tres veces el silbato. No se sabe por qué, pero mira a {P}."
  ],
  immagini: [
    { id: "spi-i01", q: "¿Quién es el salvavidas de la playa adonde va {P}?", carte: [
      { chi: "bagnino", faccia: "sonno", t: "Duerme en la torre desde las 11" },
      { chi: "bagnino", faccia: "esulta", piu: { collo: "fischietto" }, t: "Jamás apaga el megáfono" },
      { chi: "allenatore", faccia: "arrabbiato", t: "Estiramientos para todos a las 9" },
      { chi: "nonno", faccia: "felice", piu: { cappello: "paglia" }, t: "El mismo desde 1974: sabe todo" }
    ] },
    { id: "spi-i02", q: "¿Quién pasa bajo la sombrilla de {P} cada diez minutos?", carte: [
      { chi: "contadino", faccia: "esulta", t: "“¡Coco fresco!” Hace tres horas" },
      { chi: "cuoco", faccia: "felice", t: "Churros calientes a las dos" },
      { chi: "animatore", faccia: "estasi", piu: { collo: "fischietto" }, t: "Quiere a todos en el torneo de vóley" },
      { chi: "clown", faccia: "furbo", piu: { mano: "palloncino" }, t: "Globos con forma de tiburón" }
    ] },
    { id: "spi-i03", q: "¿Quién le interrumpe a {P} la siesta bajo la sombrilla?", carte: [
      { chi: "bimbo", faccia: "furbo", t: "Un niño con un balde de agua fría" },
      { chi: "nonna", faccia: "felice", t: "“¡A comer, traje empanadas!”" },
      { chi: "dj", faccia: "esulta", t: "El altavoz de la sombrilla vecina" },
      { chi: "pescatore", faccia: "estasi", t: "Uno que enseña a todos su pulpo" }
    ] },
    { id: "spi-i04", q: "En la fogata de la playa, ¿quién se sienta junto a {P}?", carte: [
      { chi: "rockstar", faccia: "estasi", t: "Tres acordes, tres horas seguidas" },
      { chi: "nonno", faccia: "pensieroso", t: "Cuenta historias de tiburones" },
      { chi: "scout", faccia: "felice", t: "Prende el fuego con dos piedras" },
      { chi: "cuoco", faccia: "furbo", t: "Asa salchichas y malvaviscos" }
    ] },
    { id: "spi-i05", q: "¿Qué vecino de sombrilla le asigna el destino a {P}?", carte: [
      { chi: "nonno", faccia: "felice", piu: { mano: "libro" }, t: "Cuenta una partida de dominó de 1975" },
      { chi: "bimbo", faccia: "furbo", piu: { mano: "gelato" }, t: "Le llena las chanclas de arena" },
      { chi: "influencer", faccia: "innamorato", t: "Seis horas en vivo con el teléfono" },
      { chi: "vicino", faccia: "arrabbiato", piu: { cappello: "paglia" }, t: "Mueve la sombrilla cada 10 minutos" }
    ] },
    { id: "spi-i06", q: "Concurso de clavados desde las rocas: ¿quién le gana a {P}?", carte: [
      { chi: "bimbo", faccia: "esulta", t: "Un niño de 6 años, en bomba" },
      { chi: "nonna", faccia: "indifferente", piu: { cappello: "fiori" }, t: "Una abuela: de palito, perfecta" },
      { chi: "supereroe", faccia: "furbo", t: "Uno con capa, por el show" },
      { chi: "pirata", faccia: "linguaccia", t: "Un pirata, desde un bote de pedales" }
    ] },
    { id: "spi-i07", q: "¿Quién le invita a {P} el almuerzo bajo la sombrilla?", carte: [
      { chi: "zia", faccia: "estasi", t: "La tía: lasaña para 30, en bandeja" },
      { chi: "nonno", faccia: "furbo", t: "El abuelo: sandía enfriada en el mar" },
      { chi: "papa", faccia: "felice", t: "El papá: solo sándwiches de salami" },
      { chi: "cuoco", faccia: "esulta", t: "El vecino: parrillada de 8 kilos" }
    ] },
    { id: "spi-i08", q: "{P} nada más allá de las boyas. ¿Quién lo nota primero?", carte: [
      { chi: "bagnino", faccia: "arrabbiato", piu: { collo: "fischietto" }, t: "El salvavidas: silbato de estadio" },
      { chi: "pescatore", faccia: "arrabbiato", t: "Un pescador: “¡Silencio, los peces!”" },
      { chi: "capitano", faccia: "sorpreso", t: "El capitán del ferry" },
      { chi: "bimbo", faccia: "linguaccia", t: "Un niño, todavía más adentro" }
    ] },
    { id: "spi-i09", q: "¿Quién le enseña a {P} a surfear (o al menos a intentarlo)?", carte: [
      { chi: "bagnino", faccia: "furbo", t: "Lo muestra una vez. Y se va a comer" },
      { chi: "nonno", faccia: "estasi", t: "Surfeaba en el 70, según él" },
      { chi: "bimbo", faccia: "indifferente", t: "Un niño de 8 años, ya campeón" },
      { chi: "influencer", faccia: "linguaccia", piu: { mano: "telefono" }, t: "Graba todas las caídas" }
    ] },
    { id: "spi-i10", q: "No queda ni un lugar en la playa para clavar la sombrilla. ¿Qué hace {P}?", carte: [
      { e: "🤝⛱️", t: "Se mete entre dos familias" },
      { e: "🦎🪨", t: "En las rocas, como una lagartija" },
      { e: "🏠🙄", t: "Se vuelve a casa: demasiado mar" },
      { e: "🗣️⛱️", t: "Pide lugar al salvavidas" }
    ] },
    { id: "spi-i11", q: "La pelota de los de al lado cae por tercera vez en la comida de {P}. ¿Y {P}?", carte: [
      { e: "⚽😄", t: "Se une al partido" },
      { e: "🔒⚽", t: "Confisca la pelota hasta la noche" },
      { e: "📢🛟", t: "Va a llamar al salvavidas" },
      { e: "🧺🚶", t: "Se muda y come en paz" }
    ] },
    { id: "spi-i12", q: "{P} entra al agua y siente algo viscoso bajo el pie. ¿Qué hace?", carte: [
      { e: "🦶💨", t: "Sale corriendo de puntillas" },
      { e: "😱🪼", t: "Grita “¡Medusa!” y vacía el mar" },
      { e: "😂🌿", t: "Se ríe: será un alga" },
      { e: "🤿👀", t: "Se sumerge a ver qué es" }
    ] },
    { id: "spi-i13", q: "Se acabó el protector solar y queda medio día de sol. ¿Qué hace {P}?", carte: [
      { e: "🌯🏖️", t: "Se enrolla en la toalla" },
      { e: "🙏🧴", t: "Se lo pide a la sombrilla vecina" },
      { e: "😎🔥", t: "“Total, yo no me quemo”" },
      { e: "⛱️🌑", t: "Bajo la sombrilla hasta la noche" }
    ] },
    { id: "spi-i14", q: "Después del baño, {P} descubre que perdió las llaves del auto en la arena. ¿Y ahora?", carte: [
      { e: "🖐️⏳", t: "Revisa la arena grano a grano" },
      { e: "📢🚨", t: "Pone en alerta a todo el balneario" },
      { e: "📞🔑", t: "Pide que le traigan la copia" },
      { e: "😌🌅", t: "Mañana se verá. Ahora, al agua" }
    ] },
    { id: "spi-i15", q: "A {P} se le rompen las chanclas a 300 metros del auto, con la arena ardiendo. ¿Cómo llega?", carte: [
      { e: "🔥🦘", t: "A saltitos: “¡Ay! ¡Ay! ¡Ay!”" },
      { e: "🧺👣", t: "De toalla en toalla" },
      { e: "🛍️🦶", t: "Dos bolsas atadas a los pies" },
      { e: "🚶😐", t: "Camina lento: no siente nada" }
    ] },
    { id: "spi-i16", q: "{P} toma prestado el bote inflable de los niños de al lado y lo pincha. ¿Qué hace?", carte: [
      { e: "🛒🛟", t: "Confiesa y compra uno nuevo" },
      { e: "🍦🎁", t: "Lo devuelve desinflado, con helado" },
      { e: "🦀👉", t: "Le echa la culpa a un cangrejo" },
      { e: "🩹🙏", t: "Lo parcha con una curita" }
    ] },
    { id: "spi-i17", q: "Los amigos tiran a {P} al mar con ropa y el teléfono en el bolsillo. ¿Cómo reacciona?", carte: [
      { e: "😂📱", t: "Se ríe: el teléfono era viejo" },
      { e: "🤐🌅", t: "No le habla a nadie hasta la noche" },
      { e: "🍚🙏", t: "El teléfono al arroz, y a rezar" },
      { e: "🌊😈", t: "Arrastra al primero que se ríe" }
    ] },
    { id: "spi-i18", q: "El salvavidas va a comer y le deja a {P} la torre y el silbato por media hora. ¿Qué hace {P}?", carte: [
      { e: "📯😤", t: "Pita a todos, hasta a las gaviotas" },
      { e: "👑🪑", t: "Se sienta arriba como en un trono" },
      { e: "🚫🌊", t: "Saca a todo el mundo del agua" },
      { e: "🙅😰", t: "Lo devuelve: demasiado estrés" }
    ] },
    { id: "spi-i19", q: "La sombrilla vecina le ofrece a {P} una sandía si baila en grupo con ellos. ¿Y {P}?", carte: [
      { e: "💃🍉", t: "Baila y hasta pide otra" },
      { e: "🙅🍉", t: "“No bailo. Ni por la sandía”" },
      { e: "👉🕺", t: "Manda a un amigo en su lugar" },
      { e: "🤪💃", t: "Baila fatal, a propósito" }
    ] },
    { id: "spi-i20", q: "La corriente se va llevando el bote de pedales de {P} mar adentro. ¿Qué hace?", carte: [
      { e: "🚲💦", t: "Pedalea a fondo hacia la orilla" },
      { e: "😎🛟", t: "Se recuesta y espera al salvavidas" },
      { e: "🏊💪", t: "Salta al agua y vuelve nadando" },
      { e: "📱🌊", t: "Video: “Me voy a Croacia”" }
    ] },
    { id: "spi-i21", q: "En la sombrilla de al lado, en traje de baño, está la profe más severa que tuvo {P}. ¿Qué hace {P}?", carte: [
      { e: "👋😊", t: "La saluda como si nada" },
      { e: "🏖️🙈", t: "Se entierra en la arena" },
      { e: "🙏📝", t: "Pide perdón por la tarea copiada" },
      { e: "🫡", t: "Se pone en posición de firmes" }
    ] },
    { id: "spi-i23", q: "¿Qué cara pone {P} cuando el helado recién comprado cae en la arena?", carte: [
      { lui: "triste", t: "Lo mira fijo un minuto entero" },
      { lui: "arrabbiato", t: "Quiere demandar a la arena" },
      { lui: "indifferente", t: "Lo recoge y le sopla" },
      { lui: "linguaccia", t: "Lame lo que queda en el cono" }
    ] },
    { id: "spi-i24", q: "¿Qué cara pone {P} al descubrir que puso la toalla sobre un hormiguero?", carte: [
      { lui: "terrore", t: "Una hora bailando salsa" },
      { lui: "disgusto", t: "La toalla a la basura. O al fuego" },
      { lui: "sorpreso", t: "Les entrega también el sándwich" },
      { lui: "indifferente", t: "Las saluda y se vuelve a acostar" }
    ] },
    { id: "spi-i25", q: "¿Qué cara pone {P} cuando el salvavidas anuncia: “Bandera roja, hoy nadie se baña”?", carte: [
      { lui: "triste", t: "Mira el mar y suspira" },
      { lui: "arrabbiato", t: "Le discute una hora al salvavidas" },
      { lui: "esulta", t: "Por fin: solo siesta" },
      { lui: "sonno", t: "“Total, no me iba a mojar”" }
    ] },
    { id: "spi-i26", q: "Un amigo pregunta: “La comida la traías tú, ¿no?”. ¿Qué cara pone {P}?", carte: [
      { lui: "terrore", t: "“¿Comida? ¿Qué comida?”" },
      { lui: "furbo", t: "Tiene un plan: la sombrilla vecina" },
      { lui: "triste", t: "Hambre. Solo mucha hambre" },
      { lui: "indifferente", t: "Ya comió a las 10" }
    ] }
  ],
  scrivi: [
    { id: "spi-s01", q: "En la arena mojada, {P} escribe en letras gigantes: “___”", riserve: ["Aquí estaba mi toalla","SOCORRO: se acabó el protector","Salvavidas, te quiero mucho"] },
    { id: "spi-s02", q: "{P} intenta hacer el muerto en el agua. Al minuto anuncia: “___”", riserve: ["Un pez me miró feo","Estoy en Cuba, vengan a buscarme","Lo de muerto me sale; lo de flotar, no"] },
    { id: "spi-s03", q: "{P} se equivoca de sombrilla y se acuesta en la silla de playa ajena. Al dueño le dice: “___”", riserve: ["Se la estaba calentando","Linda silla. ¿Cuánto pide?","Perdón, desde aquí son todas iguales"] },
    { id: "spi-s04", q: "{P} inventa el hit del verano. El estribillo dice: “___”", riserve: ["Arena en el traje de baño, oh oh oh","Sombrilla mía, no te vayas","Sandía, sandía, eres mi alegría"] },
    { id: "spi-s05", q: "{P} hace de vendedor ambulante en la playa por un día. ¿Qué grita?", riserve: ["¡Coco helado, consejos gratis!","¡Alquilo sombra, cinco minutos!","¡Helados derretidos a mitad de precio!"] },
    { id: "spi-s06", q: "La excusa de {P} para no meterse al agua: “___”", riserve: ["Me acabo de poner el protector","Hay un cangrejo que me mira","Hoy el agua está demasiado mojada"] },
    { id: "spi-s07", q: "{P} hace la lista de cosas para llevar a la playa. Lo último es: “___”", riserve: ["la abuela, con su silla","un plan B: el centro comercial","paciencia para estacionar"] },
    { id: "spi-s08", q: "El salvavidas agarra el megáfono y le grita a {P}: “___”", riserve: ["¡Salga del bote ajeno!","¡Olvidó a la abuela en la sombrilla!","¡Las boyas no son un trampolín!"] },
    { id: "spi-s09", q: "Al atardecer toda la playa aplaude al sol. {P}, en cambio, grita: “___”", riserve: ["¡Otra! ¡Otra!","Mañana a la misma hora, sin falta","El de ayer estaba mejor"] },
    { id: "spi-s10", q: "La heladería de la playa crea un sabor en honor a {P}. ¿Cómo se llama?", riserve: ["Protector solar y coco","Sandía con arena crocante","Tortilla de fideos"] },
    { id: "spi-s11", q: "La ola más grande del verano revuelca a {P}. ¿Lo primero que dice al salir?", riserve: ["Perdí una chancla y la dignidad","¡Otra vez! ¡Repitamos!","¿El sándwich está a salvo?"] },
    { id: "spi-s12", q: "{P} duerme al sol, y sus amigos le escriben en la espalda con crema: “___”", riserve: ["Dar la vuelta en una hora","No molestar: en el horno","Propiedad del salvavidas"] },
    { id: "spi-s13", q: "{P} adopta un cangrejo por toda la tarde. ¿Cómo lo llama?", riserve: ["Pinzas Segundo","El Contador","Tío Tenaza"] },
    { id: "spi-s14", q: "A las 7 de la tarde se van todos, y {P} dice: “___”", riserve: ["Cinco minutos más, lo juro","El mejor chapuzón es ahora","¿Alguien vio mi auto?"], voto: "lui" },
    { id: "spi-s15", q: "{P} sacude la toalla contra el viento y llena de arena a la familia de al lado. Se disculpa así: “___”", riserve: ["Es arena de autor, invito yo","Así se broncean también por dentro","El viento lo hizo todo solo"] },
    { id: "spi-s16", q: "Bajo la sombrilla {P} hace el crucigrama. En el “12 horizontal” escribe: “___”", riserve: ["SANDÍA (cabía, más o menos)","NI IDEA, en seis letras","el nombre del salvavidas"] },
    { id: "spi-s17", q: "{P} se baña a medianoche y escribe al grupo: “___”", riserve: ["Vengan, el mar es todo mío","Agua tibia. Pero hay algo","Perdí las chanclas, traigan luz"] }
  ],
  disegna: [
    { id: "spi-d01", q: "Dibújale a {P} la marca blanca de las gafas y el reloj en el bronceado", su: "ritratto", adesivi: "⌚👓☀️" },
    { id: "spi-d02", q: "Dibújale a {P} el gorro, los flotadores y todo lo que se pone para bañarse", su: "ritratto", adesivi: "🦆🛟🥽🧴" },
    { id: "spi-d03", q: "Dibújale a {P} la nariz roja, la crema a rayas y el sombrero de playa", su: "ritratto", adesivi: "👒🔴🤍" },
    { id: "spi-d04", q: "Dibújale a {P} el look de salvavidas: silbato, flotador y megáfono", su: "ritratto", adesivi: "🛟📢🚩" },
    { id: "spi-d05", q: "Dibújale a {P} remedios contra los 38 grados: gorro de periódico y más", su: "ritratto", adesivi: "📰🧊🍉💦" },
    { id: "spi-d06", q: "Dibújale a {P} arena, algas y un balde en la cabeza tras la ola más grande", su: "ritratto", adesivi: "🌿🐟⭐" },
    { id: "spi-d07", q: "Dibuja la sombrilla de {P}, equipada para quedarse de 6 a 20", su: "scena", adesivi: "🧊📺🛋️🍝" },
    { id: "spi-d08", q: "Dibuja la ducha de la playa cuando {P} lleva media hora: ¿quién hace fila?", su: "scena", adesivi: "🚿🧴⏳🧽😤" },
    { id: "spi-d09", q: "Dibuja el mar en temporada alta visto desde la sombrilla de {P}", su: "scena", adesivi: "🦩🛟🚤🐬" },
    { id: "spi-d10", q: "Dibuja la comida que {P} saca de la nevera portátil", su: "scena", adesivi: "🍝🥘🍗🥖" },
    { id: "spi-d11", q: "Dibuja el inflable de los sueños de {P}", su: "scena", adesivi: "🦄🦩🍩🐊" },
    { id: "spi-d12", q: "Dibuja lo que ve {P} al meter la cabeza en el agua con el visor", su: "scena", adesivi: "🐠🐙🦑👟" }
  ],
  chi: [
    { id: "spi-c01", q: "¿Quién de nosotros llegaría a la playa a las 6 para poner la toalla en primera fila?", titolo: "Centinela del amanecer" },
    { id: "spi-c02", q: "¿Quién de nosotros llevaría a la playa la lasaña en la bandeja familiar, todavía caliente?", titolo: "Lasaña de sombrilla" },
    { id: "spi-c03", q: "¿Quién de nosotros esperaría tres horas después de comer, con cronómetro, antes de bañarse?", titolo: "Digestión cronometrada" },
    { id: "spi-c04", q: "¿Quién de nosotros jugaría a las paletas justo en la orilla, por donde pasa todo el mundo?", titolo: "Paletas entre la multitud" },
    { id: "spi-c05", q: "¿Quién de nosotros pasaría el día de playa oyendo el partido en la radio a todo volumen?", titolo: "Radio a todo volumen" },
    { id: "spi-c06", q: "¿Quién de nosotros se dormiría al sol y despertaría con un bronceado en forma de libro?", titolo: "Bronceado con libro" },
    { id: "spi-c07", q: "¿Quién de nosotros haría un castillo de arena gigante y luego pelearía con las olas que lo tumban?", titolo: "Castillo contra el mar" },
    { id: "spi-c08", q: "¿Quién de nosotros se haría enterrar en la arena hasta el cuello y luego no podría salir?", titolo: "Estatua de arena" },
    { id: "spi-c09", q: "¿Quién de nosotros se atrevería a tirarle un globo de agua al salvavidas?", titolo: "Globazo al salvavidas" },
    { id: "spi-c10", q: "¿Quién de nosotros entraría al agua centímetro a centímetro gritando “¡está helada!” en pleno verano?", titolo: "Centímetro a centímetro" },
    { id: "spi-c11", q: "En el partidito en la arena, ¿quién haría los postes con chanclas y los juntaría cuando le toca atajar?", titolo: "Postes móviles" },
    { id: "spi-c12", q: "Si un delfín se acercara a la orilla, ¿quién de nosotros le pondría nombre y haría amistad?", titolo: "Bautizo del delfín" },
    { id: "spi-c13", q: "¿Quién de nosotros haría buenas migas con la sombrilla vecina y acabaría almorzando con ellos?", titolo: "Pariente de sombrilla" },
    { id: "spi-c14", q: "¿Quién de nosotros nadaría contra las olas para traer de vuelta la pelota de los niños?", titolo: "Rescate de la pelota" }
  ]
});

SG_CHIDINOI.posti.push({
  id: "appuntamento", cod: "app", nome: "En la primera cita", emoji: "💘",
  adesivi: "🌹🕯️🍝💌🎻🍰🕶️👔🎀💐🍫📱",
  entrata: [
    "Mesa para dos, vela encendida. {P} lleva media hora ahí, antes de tiempo.",
    "Se acerca el violinista. {P} lleva diez minutos leyendo el mismo menú.",
    "Primera cita de {P}. El mesero ya lo entendió todo."
  ],
  immagini: [
    { id: "app-i01", q: "¿Quién es el mesero que atiende la mesa de {P}?", carte: [
      { chi: "cameriere", faccia: "furbo", t: "Se queda ahí escuchando todo" },
      { chi: "cantante", faccia: "estasi", t: "Canta mientras sirve el agua" },
      { chi: "mago", faccia: "linguaccia", t: "Hace desaparecer el pan, por magia" },
      { chi: "nonno", faccia: "pensieroso", t: "“En mis tiempos se bailaba”" }
    ] },
    { id: "app-i02", q: "¿Quién está en la mesa de al lado, espiando la primera cita de {P}?", carte: [
      { chi: "zia", faccia: "furbo", t: "La tía, que toma apuntes" },
      { chi: "vicino", faccia: "sorpreso", t: "El vecino, que lo contará a todos" },
      { chi: "influencer", f: "d", faccia: "innamorato", piu: { mano: "telefono" }, t: "Una que transmite la cena en vivo" },
      { chi: "prof", faccia: "indifferente", t: "El de matemáticas: corrige la cuenta" }
    ] },
    { id: "app-i03", q: "¿Quién llega a tocar en la mesa de {P} para “crear ambiente”?", carte: [
      { chi: "rockstar", faccia: "esulta", piu: { schiena: "chitarra" }, t: "Guitarra eléctrica a todo volumen" },
      { chi: "cantante", faccia: "triste", t: "Solo canta canciones de despedida" },
      { chi: "nonno", faccia: "felice", t: "Un abuelo con acordeón" },
      { chi: "dj", faccia: "furbo", t: "Un DJ con el altavoz en un carrito" }
    ] },
    { id: "app-i04", q: "En la puerta del restaurante, ¿quién frena a {P}?", carte: [
      { chi: "buttafuori", faccia: "indifferente", t: "“¿Sin corbata? No”" },
      { chi: "cameriere", faccia: "sorpreso", t: "“¿La reserva? Era para ayer”" },
      { chi: "vigile", faccia: "arrabbiato", t: "Un policía: multa a la moto" },
      { chi: "nonna", faccia: "estasi", t: "La abuela, que pasaba por ahí" }
    ] },
    { id: "app-i05", q: "¿Quién lleva a {P} a casa después de la cita?", carte: [
      { chi: "autista", faccia: "felice", t: "Un taxista que alarga el camino" },
      { chi: "papa", faccia: "sonno", t: "El papá, que esperaba abajo" },
      { chi: "cugino", faccia: "esulta", t: "El primo en moto, tocando bocina" },
      { e: "🚌💨", t: "El último autobús, por un pelo" }
    ] },
    { id: "app-i06", q: "En el restaurante alguien reconoce a {P} y va a saludar a la mesa. ¿Quién es?", carte: [
      { chi: "cuoco", faccia: "felice", t: "El chef: “¿Lo de siempre?”" },
      { chi: "prof", f: "d", faccia: "sorpreso", t: "La maestra: “¿Y la tarea?”" },
      { chi: "bimbo", faccia: "linguaccia", t: "El primito: “¡Se lo digo a la tía!”" },
      { chi: "corriere", faccia: "felice", t: "El repartidor: “Mañana vuelvo, eh”" }
    ] },
    { id: "app-i07", q: "Antes de la cita, {P} pide consejo. ¿A quién?", carte: [
      { chi: "nonno", faccia: "felice", piu: { mano: "fiore" }, t: "Al abuelo: “Flores, siempre”" },
      { chi: "influencer", faccia: "furbo", t: "A una influencer: “Hazte esperar”" },
      { chi: "mago", faccia: "pensieroso", t: "A un mago: el truco de la moneda" },
      { chi: "zia", faccia: "esulta", t: "A la tía: “Habla de boda ya”" }
    ] },
    { id: "app-i08", q: "{P} descubre que su cita tiene un trabajo raro. ¿Cuál?", carte: [
      { chi: "clown", faccia: "esulta", t: "Payaso de fiestas: también al cenar" },
      { chi: "capitano", faccia: "pensieroso", t: "Capitán de barco: solo habla de olas" },
      { chi: "giudice", faccia: "arrabbiato", t: "Jurado de pasteles: pone notas" },
      { chi: "vigile", faccia: "furbo", t: "Policía: ya multó toda la calle" }
    ] },
    { id: "app-i09", q: "En el paseo después de cenar, ¿con quién se cruza {P}?", carte: [
      { chi: "vicino", faccia: "sonno", piu: { animale: "cane" }, t: "El vecino en pijama, con el perro" },
      { chi: "zio", faccia: "furbo", t: "El tío: “¿Y eso? ¿Quién es, eh?”" },
      { chi: "cugino", faccia: "felice", t: "El primo, que se les pega" },
      { chi: "allenatore", faccia: "arrabbiato", t: "El entrenador: “¡Mañana a correr!”" }
    ] },
    { id: "app-i10", q: "A media cena {P} nota que tiene lechuga entre los dientes. ¿Qué hace?", carte: [
      { e: "🚻🏃", t: "Corre al baño con una excusa" },
      { e: "🧻🤧", t: "Se la quita fingiendo toser" },
      { e: "😂🥬", t: "Se ríe y lo cuenta enseguida" },
      { e: "😐🤐", t: "No vuelve a sonreír en toda la noche" }
    ] },
    { id: "app-i11", q: "Llega la cuenta. ¿Qué hace {P}?", carte: [
      { e: "💳🤫", t: "Ya pagó a escondidas" },
      { e: "➗🧾", t: "A medias, hasta el último centavo" },
      { e: "👖🔍", t: "Busca la billetera… de mentira" },
      { e: "✊✋", t: "La juegan a piedra, papel o tijera" }
    ] },
    { id: "app-i12", q: "La cita llega cuarenta minutos tarde. ¿Qué hace {P}?", carte: [
      { e: "🍝😋", t: "Ya se comió la entrada" },
      { e: "🙂🕐", t: "“Tranqui, yo también llegué tarde”" },
      { e: "🧊😒", t: "Una sonrisa helada" },
      { e: "🏠🛌", t: "Ya está en casa, en pijama" }
    ] },
    { id: "app-i13", q: "En la mesa hay un silencio incómodo de diez segundos. ¿Cómo lo rompe {P}?", carte: [
      { e: "☁️🗣️", t: "Habla del clima con empeño" },
      { e: "🎬📖", t: "Cuenta una película. Entera" },
      { e: "📱⏰", t: "Mira el teléfono “por la hora”" },
      { e: "♈❓", t: "“Y… ¿de qué signo eres?”" }
    ] },
    { id: "app-i14", q: "El plato de {P} llega y es enorme: un filete de un kilo. ¿Qué hace?", carte: [
      { e: "🥩💪", t: "Se lo acaba, con orgullo" },
      { e: "📦🥩", t: "Pide la mitad para llevar" },
      { e: "🍴💕", t: "Le da un bocado en la boca a su cita" },
      { e: "🥔😇", t: "Solo come las papas" }
    ] },
    { id: "app-i15", q: "Después de cenar toca pasear, pero los zapatos nuevos de {P} duelen horrores. ¿Qué hace?", carte: [
      { e: "😬👠", t: "Camina sonriendo, con dolor" },
      { e: "👣🌙", t: "Sigue sin zapatos, bajo la luna" },
      { e: "🍦🪑", t: "Propone un helado, sentados" },
      { e: "😴⏰", t: "“Mañana madrugo muchísimo”" }
    ] },
    { id: "app-i16", q: "Su cita cuenta un chiste que no tiene ninguna gracia. ¿Qué hace {P}?", carte: [
      { e: "😂😂", t: "Se ríe fortísimo, por educación" },
      { e: "🤡🔁", t: "Cuenta uno todavía peor" },
      { e: "❓🤔", t: "Pide que se lo expliquen" },
      { e: "🙂➡️", t: "Sonríe y cambia de tema" }
    ] },
    { id: "app-i17", q: "“¡Prueba, es mi plato favorito!”. Es algo que {P} odia. ¿Qué hace?", carte: [
      { e: "😋👍", t: "Jura que está riquísimo" },
      { e: "🙅🗣️", t: "Confiesa enseguida que lo odia" },
      { e: "🤧🚫", t: "Se inventa una alergia repentina" },
      { e: "🙈🥗", t: "Lo esconde bajo la lechuga" }
    ] },
    { id: "app-i18", q: "De postre, ¿qué pide {P}?", carte: [
      { e: "🍰🍰", t: "Uno por persona, gracias" },
      { e: "🍰🥄🥄", t: "Uno solo, con dos cucharitas" },
      { e: "🙅🍴", t: "Nada. Luego roba del otro plato" },
      { e: "🍰🍰🍰", t: "Tres: uno es de repuesto" }
    ] },
    { id: "app-i19", q: "Fin de la noche, en la puerta: hora de despedirse. ¿Qué hace {P}?", carte: [
      { e: "💋", t: "Va directo al beso" },
      { e: "🤝📜", t: "Apretón de manos de notario" },
      { e: "🤗⏳", t: "Un abrazo larguísimo" },
      { e: "👋🏃", t: "“¡Chau, chau!” y sale corriendo" }
    ] },
    { id: "app-i20", q: "El mesero se confunde y le trae a {P} un pastel con velitas, cantando. ¿Qué hace {P}?", carte: [
      { e: "🎂🌬️", t: "Sopla las velitas: ¡gracias!" },
      { e: "📢🙏", t: "Explica el error a todo el local" },
      { e: "👉🎂", t: "Dice que cumple años su cita" },
      { e: "🎤🎶", t: "Se une al coro, más fuerte" }
    ] },
    { id: "app-i21", q: "Después de cenar su cita propone: “¿Vamos a bailar salsa?”. ¿Y {P}?", carte: [
      { e: "💃✨", t: "Improvisa pasos toda la noche" },
      { e: "🦶🤕", t: "Se inventa un tobillo adolorido" },
      { e: "🙋📚", t: "Confiesa y pide una clase" },
      { e: "🕺🚶", t: "Ya baila en la acera" }
    ] },
    { id: "app-i22", q: "¿Qué regalo lleva {P} a la primera cita?", carte: [
      { e: "📼🎶", t: "Una lista de canciones hecha a mano" },
      { e: "🍫", t: "Bombones (falta la mitad)" },
      { e: "🎟️⚽", t: "Dos entradas para el estadio" },
      { e: "🌵", t: "Un cactus: dura más" }
    ] },
    { id: "app-i23", q: "¿Adónde lleva {P} a su cita la primera vez?", carte: [
      { e: "🍕", t: "A la pizzería de siempre" },
      { e: "⛳", t: "Al minigolf: “Es romántico, lo juro”" },
      { e: "👵🍝", t: "A almorzar con la abuela" },
      { e: "🎢", t: "A la montaña rusa" }
    ] },
    { id: "app-i24", q: "¿Qué cara pone {P} cuando su cita dice: “Yo la carbonara la hago con crema”?", carte: [
      { lui: "disgusto", t: "Pide la cuenta. Ya" },
      { lui: "finto", t: "“Interesante…” (no lo es)" },
      { lui: "sorpreso", t: "Se replantea toda la noche" },
      { lui: "innamorato", t: "“¡Yo también!” Es el destino" }
    ] },
    { id: "app-i25", q: "¿Qué cara pone {P} al ver que su cita lleva exactamente la misma camiseta?", carte: [
      { lui: "esulta", t: "Foto juntos, ya mismo" },
      { lui: "imbarazzo", t: "Se sube el cierre hasta el cuello" },
      { lui: "sorpreso", t: "“Entonces somos un equipo”" },
      { lui: "furbo", t: "“Todo estaba calculado”" }
    ] },
    { id: "app-i26", q: "¿Qué cara pone {P} cuando su cita pide por los dos, sin preguntar?", carte: [
      { lui: "arrabbiato", t: "Vuelve a pedir todo desde cero" },
      { lui: "felice", t: "Menos trabajo, gracias" },
      { lui: "finto", t: "“¡Perfecto!” (odia los champiñones)" },
      { lui: "pensieroso", t: "Anota todo para la venganza" }
    ] },
    { id: "app-i27", q: "¿Qué cara pone {P} cuando, “por casualidad”, aparece en el restaurante la mamá de su cita?", carte: [
      { lui: "terrore", t: "Se endereza como en un examen" },
      { lui: "finto", t: "Sonrisa de foto de boda" },
      { lui: "esulta", t: "Le pide una receta de inmediato" },
      { lui: "imbarazzo", t: "Se esconde detrás del menú" }
    ] }
  ],
  scrivi: [
    { id: "app-s01", q: "Al día siguiente {P} escribe: “Ayer fue divertidísimo, sobre todo cuando ___”", riserve: ["nos trajeron la cuenta equivocada","te reíste de mi chiste del atún","el mesero tropezó con el bolso"] },
    { id: "app-s02", q: "El violinista le pide a {P} una canción. {P} le susurra: “Toca ___”", riserve: ["la del anuncio de fideos","más fuerte: me ruge la panza","más bajito, voy a decir algo"] },
    { id: "app-s03", q: "{P} lee a su cita el poema de amor que escribió para hoy. El primer verso es: “___”", riserve: ["Eres más dulce que el tiramisú","Rosas rojas, cielo azul, pagas tú","Te miro y se me derrite el helado"] },
    { id: "app-s04", q: "{P} escribe al otro día: “Le hablé de ti a mi abuela. Solo dijo: ___”", riserve: ["sí, pero ¿sabe cocinar?","domingo a almorzar, sin excusas","genial: ya reservé el salón"] },
    { id: "app-s05", q: "{P} escribe al grupo de amigos: “¿Cómo me fue? Solo les digo que ___”", riserve: ["pidió por mí y se equivocó en todo","hablamos tres horas de gatos","al final nos echó el mesero"] },
    { id: "app-s06", q: "Le preguntan a {P}: “¿Nos vemos otra vez?”, y {P} contesta: “Sí, pero solo si ___”", riserve: ["esta vez pedimos el postre entero","esta vez al violinista lo pagas tú","traes también a tu perro"] },
    { id: "app-s07", q: "Frente al espejo, {P} ensaya la frase para romper el hielo: “___”", riserve: ["¿Sabes que los pulpos tienen 3 corazones?","¿Tú también respiras? Qué casualidad","El pan aquí es gratis, ¿no?"] },
    { id: "app-s08", q: "{P} cierra el menú y pide con mucha seguridad: “Para mí, ___”", riserve: ["lo más barato, pero con elegancia","el plato que no sé pronunciar","lo mismo que la mesa de al lado"] },
    { id: "app-s09", q: "“Cuéntame algo de ti”. Y {P} cuenta: “___”", riserve: ["Sé hacer el ruido del delfín","A los 9 gané un concurso de pasteles","Mi planta se llama Pepe"] },
    { id: "app-s10", q: "Antes de salir, mamá le da a {P} las últimas instrucciones: “___”", riserve: ["Nada de espagueti, que te manchas","Mándame foto, así veo","Deja que hable tu cita. Tú come"] },
    { id: "app-s11", q: "{P} le pide a un amigo una llamada de rescate, por si sale mal: “___”", riserve: ["Llámame 21:30: emergencia con el gato","Si escribo “banana”, sálvame","Finge que eres mi jefe"] },
    { id: "app-s12", q: "El perfil de {P} en la app de citas dice: “Soy alguien que ___”", riserve: ["hace carbonara (más o menos)","ama las caminatas hasta el refrigerador","comparte papas solo con quien ama"] },
    { id: "app-s13", q: "Al llegar a casa, {P} le cuenta la noche al perro. ¿Qué le dice?", riserve: ["Tenemos un problema: ama a los gatos","Preguntó por ti. Tienes fama","Salió muy bien. Creo"] },
    { id: "app-s14", q: "“¿Cuál es tu plato favorito?”. Para impresionar, {P} contesta: “___”", riserve: ["El risotto al azafrán del Himalaya","La carbonara, pero con sushi","El que tienes en tu plato"] },
    { id: "app-s15", q: "El mesero pregunta: “¿Todo bien por aquí?”. {P} contesta: “___”", riserve: ["Sí, si nos trae más pan","Díganos usted, que nos mira hace rato","El violinista ya puede irse, gracias"] },
    { id: "app-s16", q: "Esa noche, en su diario secreto, {P} escribe: “___”", riserve: ["Me reí demasiado fuerte, cuatro veces","No volqué nada. Récord","Dijo “hasta pronto”. ¿Qué será?"] },
    { id: "app-s17", q: "{P} se equivoca de chat y le manda a su cita el mensaje para mamá: “___”", riserve: ["Mamá, me puse la camisa buena","Guárdame un poco de tiramisú","Tranquila, no hablé de mis trenecitos"] }
  ],
  disegna: [
    { id: "app-d01", q: "Dibújale a {P} el look de primera cita: flor, corbata de moño y lazo", su: "ritratto", adesivi: "🌹🎀💎" },
    { id: "app-d02", q: "Dibújale a {P} el look arruinado por el aguacero, justo antes de entrar", su: "ritratto", adesivi: "☔💧🌧️🍃" },
    { id: "app-d03", q: "Dibújale a {P} el look “demasiado elegante” para ir a una pizzería", su: "ritratto", adesivi: "🎩👑💎🧥" },
    { id: "app-d04", q: "Dibújale a {P} la cara del día siguiente: corazones y ojos soñadores", su: "ritratto", adesivi: "💘✨🦋" },
    { id: "app-d05", q: "Dibújale a {P} el look armado en tres minutos, a oscuras", su: "ritratto", adesivi: "🧦👟🧢" },
    { id: "app-d06", q: "Dibújale a {P} un bigote de chocolate, justo al despedirse", su: "ritratto", adesivi: "🍫🍰💋" },
    { id: "app-d07", q: "Dibuja la mesa que preparó {P} para impresionar a su cita", su: "scena", adesivi: "🦢🎆🎈🎶" },
    { id: "app-d08", q: "Dibuja el lugar secreto adonde {P} lleva a su cita la segunda vez", su: "scena", adesivi: "🎡🌙🍦🎢" },
    { id: "app-d09", q: "Dibuja el plato que {P} pide para impresionar (y que no sabe comer)", su: "scena", adesivi: "🦞🦀🍝🥢" },
    { id: "app-d10", q: "Dibuja lo que pasa debajo de la mesa de {P} durante la cena", su: "scena", adesivi: "👠🐈🧦👟" },
    { id: "app-d11", q: "Dibuja el “restaurante” donde {P} reservó, con la dirección equivocada", su: "scena", adesivi: "🔧🛞🐄🏚️" },
    { id: "app-d12", q: "Dibuja la puerta de {P}, con la familia asomada espiando la despedida", su: "scena", adesivi: "👵👴🪟🐈🔦" }
  ],
  chi: [
    { id: "app-c01", q: "¿Quién de nosotros, en la primera cita, hablaría media hora de su gato?", titolo: "Monólogo del gato" },
    { id: "app-c02", q: "¿Quién de nosotros armaría en el teléfono una lista de temas para espiar bajo la mesa?", titolo: "Guion bajo la mesa" },
    { id: "app-c03", q: "¿Quién de nosotros pediría en la primera cita lo más difícil de comer: espagueti con mejillones?", titolo: "Valentía con mejillones" },
    { id: "app-c04", q: "¿Quién de nosotros pasaría la cena fotografiando los platos y pidiendo a su cita que no tape la luz?", titolo: "Foto al plato primero" },
    { id: "app-c05", q: "¿Quién de nosotros, cuando llega el violinista a la mesa, se pondría a cantar a gritos?", titolo: "Dúo con el violinista" },
    { id: "app-c06", q: "¿Quién de nosotros fingiría amar la ópera para impresionar, sin haber escuchado ni una?", titolo: "Fan de la ópera una noche" },
    { id: "app-c07", q: "¿Quién de nosotros pediría en francés para impresionar, pronunciando todo el menú mal?", titolo: "Francés de menú" },
    { id: "app-c08", q: "¿Quién de nosotros iría con amigos escondidos en la mesa de al lado, con gafas oscuras?", titolo: "Escolta secreta" },
    { id: "app-c09", q: "¿Quién de nosotros, de los nervios, le diría “mi amor” al mesero?", titolo: "¡Mi amor, la cuenta!" },
    { id: "app-c10", q: "¿Quién de nosotros contaría la cita en vivo al grupo de amigos antes del postre?", titolo: "En directo desde la mesa" },
    { id: "app-c11", q: "¿Quién de nosotros se echaría medio frasco de perfume y haría llorar al mesero?", titolo: "Nube de perfume" },
    { id: "app-c12", q: "Si la cita fuera de maravilla, ¿quién de nosotros ya elegiría la luna de miel en el postre?", titolo: "Boda en el postre" },
    { id: "app-c14", q: "Si su cita tirara el vaso, ¿quién de nosotros tiraría otro a propósito para que no sienta vergüenza?", titolo: "Vaso solidario" }
  ]
});
