// 🔨 L'Asta · le frasi di «Sopravvivenza Zombie» in spagnolo (24 dic 2026): SPENTO, nessuno carica questo file. Stessa forma di quello italiano; cosa serve per accenderlo: docs/giochi/asta.md
window.SG_ASTA_ZOMBIE = {
  ogg: {
    "Machete de selva": {
      orda: {
        ok: [
          "Tres zombis salen del callejón: {A} los despacha a machetazos sin ni frenar. ¦ Jardinería extrema.",
          "{A} se abre camino entre la horda con el machete, un golpe por cada paso."
        ],
        perde: ["{A} le clava el machete en la cabeza a un zombi y ya no hay quien lo saque. A correr sin nada."],
        ferito: ["El machete cumple, pero un zombi alcanza a tirarle a {A} un mordisco de refilón en el brazo."],
        male: ["Son demasiados hasta para un machete: la horda arrolla a {A}, y hasta aquí llegó su carrera."]
      }
    },
    "Ballesta silenciosa de flechas infinitas": {
      tag: "s",
      orda: {
        ok: [
          "{A} tumba zombis uno a uno desde el techo, en silencio: los demás ni se enteran y ahí se quedan. ¦ Ninja de barrio.",
          "Una flecha, un zombi. Una flecha, un zombi. {A} no hace ni un ruido y la horda se va quedando en nada."
        ],
        perde: ["Una flecha se traba y la ballesta se atasca: {A} se la tira a la cabeza al último zombi y huye."],
        ferito: ["{A} recarga con demasiada calma: un zombi llega a arañarle el hombro antes del tiro bueno."],
        male: ["Flechas infinitas, pero manos solo dos: la horda se echa encima de {A} antes de recargar. ¦ Fuera."]
      }
    },
    "Escopeta de bombeo escandalosa": {
      tag: "r",
      orda: {
        ok: [
          "BUM. El zombi que {A} tenía delante ya no está. ¦ Ahora sus amigos también se enteraron.",
          "{A} pega dos escopetazos y el callejón se vacía. El eco llega hasta las afueras."
        ],
        perde: ["{A} dispara hasta que la escopeta hace clic: ya no hay balas. La usa de garrote y la suelta para correr."],
        ferito: ["El culatazo de la escopeta tira al suelo a {A}: se levanta con un mordisco de refilón en el tobillo."],
        male: ["El primer tiro tumba a uno, el ruido trae a cincuenta: {A} se queda sin cartuchos y sin salida."]
      }
    },
    "Palanca de hierro": {
      orda: {
        ok: [
          "{A} abre una puerta con la palanca y se la cierra a la horda en las narices. ¦ Doble uso, cero gastos.",
          "Con la palanca, {A} mantiene lejos a los primeros zombis y de paso fuerza el portón para huir."
        ],
        perde: ["{A} pega tan fuerte que la palanca se queda encajada en la rejilla. Qué remedio: a correr."],
        ferito: ["La palanca pesa: {A} gira tarde y un zombi le muerde la manga, y un poco de brazo."],
        male: ["{A} reparte golpes a diestra y siniestra, pero la horda cierra el cerco: se acabó."]
      }
    },
    "Katana afilada a mano": {
      tag: "s",
      orda: {
        ok: [
          "{A} enfrenta a la horda con la katana: un paso, un tajo, un paso, un tajo. ¦ Ni los zapatos se mancha.",
          "Cinco zombis en fila en el pasillo: {A} desenvaina la katana y vuelve a haber paso."
        ],
        perde: ["La katana se parte contra un portón de hierro: {A} se queda con el mango en la mano y echa a correr."],
        ferito: ["{A} abre demasiado el golpe de katana y un zombi se cuela por debajo: mordisco de refilón en el costado."],
        male: ["La katana corta, pero la horda no se acaba: {A} para a tomar aire, y es un respiro de más."]
      }
    },
    "Cuchara sopera": {
      orda: {
        ok: [
          "{A} golpea con la cuchara un bidón al otro lado de la calle y se escurre mientras la horda va a ver. ¦ La sopa, fría.",
          "Contra la horda la cuchara no sirve: {A} se tiende entre los autos y aguanta la respiración hasta que pasan."
        ],
        perde: ["{A} lanza la cuchara bien lejos para distraerlos: funciona, pero ya no le queda ni eso."],
        ferito: ["{A} intenta defenderse con la cuchara. El zombi ni se inmuta: huida con un arañazo en la mejilla."],
        male: ["{A} levanta la cuchara, la horda levanta los brazos. ¦ No hubo empate."]
      }
    },
    "Búnker antiatómico subterráneo": {
      notte: {
        ok: [
          "En el búnker se duerme ocho horas de corrido. {A} despierta solo para quejarse de la almohada.",
          "{A} cuenta las latas del búnker para dormirse: hay para dos años. ¦ Se duerme a la mitad."
        ],
        perde: ["A las tres se apaga el generador del búnker: a oscuras, {A} halla la salida y deja el búnker para siempre."],
        ferito: ["{A} rueda por la escalera del búnker a oscuras: un tobillo hinchado, pero la puerta aguantó."],
        male: ["La puerta del búnker aguanta. Lo que no aguanta es el conducto del aire: {A} no verá el amanecer."]
      },
      assedio: {
        ok: [
          "Cien zombis tocan a la compuerta de acero. {A} pone música para no oírlos. ¦ Volumen alto, penas bajas.",
          "La horda araña la compuerta del búnker toda la noche. {A} juega un solitario tras otro. ¦ Y los pierde."
        ],
        perde: ["Los zombis no entran, pero tampoco se van: al alba {A} sale por atrás y el búnker es de ellos."],
        ferito: ["Un zombi se cuela mientras {A} cierra la compuerta: lo echa fuera, pero con un mordisco en la muñeca."],
        male: ["{A} abre la compuerta para ver si ya se fueron. ¦ No se habían ido."]
      }
    },
    "Castillo medieval de altos muros": {
      tag: "p",
      notte: {
        ok: [
          "Desde los muros del castillo {A} mira la ciudad a oscuras y duerme a pierna suelta.",
          "{A} sube el puente levadizo y pasa la noche en la torre más alta. Abajo, solo viento."
        ],
        perde: ["De noche el puente levadizo cede rechinando: {A} huye de la torre por una cuerda hecha de sábanas."],
        ferito: ["{A} hace la ronda en los muros y resbala en el musgo: mala torcedura, pero las murallas aguantan."],
        male: ["Los muros son altísimos, pero alguien dejó abierta la puertita de la cocina: se acabó para {A}. ¦ Siempre hay una puertita."]
      },
      assedio: {
        ok: [
          "La horda se amontona bajo los muros y {A} le vacía encima el aceite de la despensa. ¦ Edad Media 1, zombis 0.",
          "Los zombis caen al foso del castillo uno tras otro. {A} los cuenta desde las almenas."
        ],
        perde: ["Los zombis trepan unos sobre otros hasta las almenas: {A} deja el castillo por el pasadizo secreto."],
        ferito: ["Un zombi llega a lo alto de la muralla: {A} lo tira abajo, pero se lleva un mordisco en la mano."],
        male: ["La montaña de zombis alcanza las almenas antes del alba: para {A} se acabó."]
      }
    },
    "Centro comercial": {
      notte: {
        ok: [
          "{A} pasa la noche en la sección de colchones del centro comercial. ¦ Prueba siete antes de elegir.",
          "{A} se mete en la tienda de electrónica y baja la cortina metálica. Fuera pasan, dentro no entra nadie."
        ],
        perde: ["A las dos salta la alarma antirrobo: {A} deja el centro comercial antes de que llegue la ciudad entera."],
        ferito: ["A oscuras {A} choca contra la escalera mecánica parada: frente abierta, pero ni un zombi."],
        male: ["El centro comercial tiene veinte entradas y {A} cerró diecinueve."]
      },
      assedio: {
        ok: [
          "{A} empuja cincuenta carritos contra las puertas de vidrio: la horda hasta ahí llega.",
          "{A} pone música a todo volumen en la otra punta del centro comercial: la horda va a buscar allá."
        ],
        perde: ["Los ventanales ceden uno tras otro: {A} huye por la puerta de proveedores y adiós centro comercial."],
        ferito: ["Un escaparate revienta junto a {A}: cortes por todos lados, pero la horda se pierde entre las tiendas."],
        male: ["Las puertas automáticas se abren para la horda como un sábado por la tarde: {A} queda fuera. ¦ Bienvenidos."]
      }
    },
    "Cabaña en la montaña": {
      notte: {
        ok: [
          "Fuego en la chimenea, puerta atrancada, nieve fuera: {A} pasa la noche más tranquila del apocalipsis.",
          "Afuera nieva y se borra toda huella: ningún zombi encuentra el camino a la cabaña de {A}."
        ],
        perde: ["La chimenea echa demasiado humo y se ve de lejos: {A} deja la cabaña antes de que suban."],
        ferito: ["{A} sale por leña y vuelve con un tobillo torcido en el hielo."],
        male: ["En la cabaña hace calor, demasiado: {A} se duerme junto al fuego y no oye la puerta ceder."]
      },
      assedio: {
        ok: [
          "Los zombis suben el sendero helado y resbalan cuesta abajo. {A} los ve desde la ventana. ¦ Pista negra.",
          "{A} atranca la puerta de la cabaña con la mesa de roble: los zombis empujan hasta el alba, para nada."
        ],
        perde: ["La puerta de madera no aguanta: {A} sale por la ventana trasera y baja al valle."],
        ferito: ["{A} sostiene la puerta con la espalda toda la noche: la puerta aguanta, el hombro no tanto."],
        male: ["La cabaña es de madera, los zombis son muchos: antes del alba cae la puerta, y {A} con ella."]
      }
    },
    "Cuartel de bomberos": {
      notte: {
        ok: [
          "{A} duerme en el cuartel de bomberos, con un oído en la sirena y un pie en el tubo de bajada. ¦ Entrenando.",
          "{A} pasa la noche en la escalera extendida del camión de bomberos, a veinte metros. ¦ Con vista incluida."
        ],
        perde: ["Un auto en llamas derriba el portón del cuartel: {A} se desliza por el tubo y huye por el patio."],
        ferito: ["{A} baja por el tubo a oscuras demasiado rápido: manos quemadas, pero el cuartel aguanta."],
        male: ["El cuartel tiene un portón enorme, y esa noche {A} no lo cerró del todo. ¦ Error de bombero."]
      },
      assedio: {
        ok: [
          "La horda rodea el cuartel: {A} abre el hidrante y los barre hasta el fondo de la calle.",
          "{A} cierra los portones y hace sonar la sirena de un camión lejano: la horda corre allá toda la noche."
        ],
        perde: ["Los zombis entran por el garaje: {A} sube por la escalera del camión y huye por los techos. Cuartel perdido."],
        ferito: ["El chorro de la manguera estampa a {A} contra un muro. ¦ Se van los zombis, no el dolor."],
        male: ["El hidrante se queda sin agua justo cuando hace falta: entra la horda, y para {A} se acabó."]
      }
    },
    "Cuartito de cartón": {
      notte: {
        ok: [
          "El cuartito de cartón de {A} no parece refugio, y de hecho nadie mira dentro. ¦ Duerme como un paquete sin entregar.",
          "Una horda pasa junto al cuartito de cartón: para ellos es basura. {A} aguanta la respiración."
        ],
        perde: ["Empieza a llover: el cuartito de cartón se le deshace encima a {A}, que se va chorreando."],
        ferito: ["{A} se gira en sueños y el cuartito de cartón se derrumba: noche de pesadilla y espalda molida."],
        male: ["Un zombi tropieza con el cuartito de cartón de {A}. Luego mira dentro."]
      },
      assedio: {
        ok: [
          "La horda olfatea el cuartito de cartón y se va: solo huele a cartón mojado. {A} le da gracias a la lluvia.",
          "Los zombis tropiezan con el cuartito de cartón de {A}, se levantan y siguen. Dentro, nadie respira."
        ],
        perde: ["Un zombi se apoya en el cuartito de cartón y lo aplasta: {A} sale rodando y pone pies en polvorosa."],
        ferito: ["Los zombis patean sin querer el cuartito de cartón: {A} se lleva unos moretones, pero sigue en pie."],
        male: ["El cartón no para ni la lluvia. Menos a la horda: {A} queda fuera."]
      }
    },
    "4x4 con ametralladora": {
      tag: "r",
      fuga: {
        ok: [
          "{A} sale de la ciudad en el 4x4 con la ametralladora cantando. ¦ Se oye hasta la playa.",
          "El 4x4 de {A} salta la valla de la autopista y deja a la horda en el polvo. ¦ Y a media ciudad preguntando quién es."
        ],
        perde: ["El 4x4 revienta tres barricadas y en la cuarta queda atrapado: {A} sigue a pie."],
        ferito: ["El 4x4 vuelca en una curva: {A} sale arrastrándose por la ventanilla con una costilla resentida."],
        male: ["La ametralladora arma un ruido infernal: delante del 4x4 de {A} se levanta un muro de zombis y {A} no sale de ahí."]
      }
    },
    "Moto de enduro": {
      tag: "r",
      fuga: {
        ok: [
          "{A} corta por los campos en la moto, salta una zanja y deja a la horda tragando polvo.",
          "{A} agarra la moto y sube por los senderos del monte: donde pasa la moto, la horda no llega."
        ],
        perde: ["La moto se queda sin gasolina en pleno puente: {A} la empuja un rato y después ahí la deja."],
        ferito: ["{A} se come un bache a toda velocidad: un vuelo, un codo pelado, pero la moto sigue en pie."],
        male: ["Una curva, una mancha de aceite, la moto patina: la horda llega antes de que {A} se levante."]
      }
    },
    "Caballo manso": {
      fuga: {
        ok: [
          "El caballo no se asusta ni con la horda: {A} la rodea al trote, fuera de alcance. ¦ Manso, pero con agallas.",
          "{A} sale de la ciudad al galope campo a través: sin gasolina, sin ruido y sin zombis. ¦ A la antigua."
        ],
        perde: ["El caballo huele a los zombis, se para en dos patas y desaparece al galope. Sin {A}."],
        ferito: ["El caballo salta un auto, {A} no: caída fea, pero el caballo espera a que vuelva a subir."],
        male: ["El caballo tira a {A} justo delante de la horda y se va. ¦ Manso con todos, leal con nadie."]
      }
    },
    "Auto híbrido silencioso pero bajito": {
      tag: "s",
      fuga: {
        ok: [
          "El auto híbrido se escurre en modo eléctrico, sin un ruido: la horda ni se entera de que {A} se va.",
          "{A} apaga los faros y se va en modo eléctrico, a paso de peatón: la horda no oye llegar nada."
        ],
        perde: ["El auto es bajito y el primer borde de la acera le arranca el cárter: {A} se baja y corre."],
        ferito: ["{A} no ve el bache y el auto bajito cae dentro: cabezazo al volante, pero siguen."],
        male: ["El auto de {A} es silencioso, pero bajito: se monta en un montón de zombis y no va ni adelante ni atrás."]
      }
    },
    "Carrito del súper": {
      fuga: {
        ok: [
          "{A} se lanza cuesta abajo en el carrito del súper: la horda no le sigue el paso. ¦ Frenos no hay, ni falta.",
          "{A} manda rampa abajo un carrito lleno de latas: la horda sigue el ruido y la calle queda libre."
        ],
        perde: ["Se traba una rueda del carrito: {A} lo empuja contra los zombis y huye a pie."],
        ferito: ["El carrito derrapa y vuelca: {A} rueda por el asfalto y se levanta cojeando."],
        male: ["El carrito de {A} va derecho, pero la calle no: acaba en medio de la horda. ¦ Pasillo equivocado."]
      }
    },
    "Patinete sin batería": {
      fuga: {
        ok: [
          "El patinete no tiene batería, pero la calle va en bajada: {A} baja a toda velocidad sin un ruido. ¦ Ecológico.",
          "{A} empuja despacito el patinete sin batería, como cualquier peatón: ningún zombi se gira."
        ],
        perde: ["En la subida, el patinete sin batería es un lastre: {A} lo suelta en la acera y sigue a pie."],
        ferito: ["La ruedita del patinete se mete en una alcantarilla: {A} vuela por encima del patinete y aterriza de rodillas."],
        male: ["El patinete de {A} se para del todo en mitad del cruce, con la horda a los dos lados: {A} no sale de ahí."]
      }
    },
    "El niño que llora todo el tiempo": {
      tag: "r",
      fame: {
        ok: [
          "El niño llora ante una camioneta abandonada: {A} la abre y hay galletas para un mes. ¦ Tenía razón él.",
          "El niño solo deja de llorar con caramelos: {A} halla una bolsita y comen los dos."
        ],
        scappa: ["El niño corre tras un perrito y desaparece: lo encontrará otra familia. {A} se queda sin él."],
        ferito: ["El niño solo quiere galletas de chocolate: {A} recorre tres súper y vuelve con un tobillo torcido."],
        male: ["El niño tiene hambre y llora. Fuerte. La horda llega a escuchar y {A} no alcanza a huir."]
      },
      ferita: {
        ok: [
          "El niño trae en la mochilita tiritas de dibujos animados: la herida de {A} se cierra. ¦ Con dinosaurios.",
          "El niño aprieta la gasa sobre la herida de {A} como le enseñaron en la guardería. Funciona."
        ],
        scappa: ["El niño se asusta al ver la herida de {A} y huye llorando. Lo adopta otra familia."],
        ferito: ["El niño llora por la herida de {A} y la horda se acerca: a huir con la herida todavía abierta."],
        male: ["{A} sangra, el niño llora, la horda llega. ¦ En ese orden."]
      },
      panico: {
        ok: [
          "{A} le da al niño el teléfono con dibujitos: se calla y la horda pasa de largo. ¦ La primera tableta que salva una vida.",
          "El niño se duerme en el momento justo: {A} lo toma en brazos y se escurre sin un ruido."
        ],
        scappa: ["En el pánico, el niño suelta la mano de {A} y se pierde entre un grupo de sobrevivientes."],
        ferito: ["El niño llora, {A} lo alza y corre: tropieza, y el tobillo hace crac."],
        male: ["El niño llora, sube el pánico, la horda llega antes que el silencio: {A} queda fuera."]
      }
    },
    "Médico cirujano": {
      fame: {
        ok: [
          "El médico sabe qué bayas se comen y cuáles no: {A} cena sin sorpresas.",
          "El médico de {A} convierte dos papas y una lata de frijoles en una cena de verdad. ¦ Precisión quirúrgica."
        ],
        scappa: ["El médico sale a buscar comida por su cuenta y no vuelve: {A} lo espera hasta la noche."],
        ferito: ["El médico reparte la última lata en partes iguales: {A} resiste, pero sin fuerzas."],
        male: ["El médico dice que sin comer se aguanta semanas. {A} sale a buscar antes, al peor sitio, y no vuelve."]
      },
      ferita: {
        ok: [
          "Un rasguño se infecta: el médico lo limpia y lo cose en diez minutos. {A} vuelve al ruedo. ¦ Y sin copago.",
          "El médico le cose la pierna a {A} a la luz de una vela, con aguja e hilo de costura. ¦ Puntadas de concurso."
        ],
        scappa: ["El médico cose a {A}, decide que esto es demasiado peligroso y se va con su maletín."],
        ferito: ["Sin instrumental, el médico hace lo que puede: {A} se queda con una herida fea en la pierna."],
        male: ["El médico llega tarde: la herida de {A} era más honda de lo que parecía. Fin para {A}."]
      },
      panico: {
        ok: [
          "Mientras todos gritan, el médico habla bajito y hace respirar a {A}. ¦ Gratis y sin cita.",
          "El médico le da a {A} una pastilla y una orden: respira. Se pasa el pánico, y la horda también."
        ],
        scappa: ["En pleno pánico, el médico agarra la puerta y desaparece: {A} se queda sin nadie."],
        ferito: ["En el caos, {A} se corta con un vidrio: el médico venda, pero la mano queda maltrecha."],
        male: ["El pánico se contagia: {A} huye a ciegas y va a dar a un callejón lleno de zombis y no sale."]
      }
    },
    "Exguardabosques": {
      fame: {
        ok: [
          "El guardabosques pone tres trampas y al amanecer hay dos conejos. {A} no hace preguntas.",
          "El guardabosques le enseña a {A} qué hongos se comen. Funciona: hay comida."
        ],
        scappa: ["El guardabosques sale de caza y encuentra el camino a su casa: {A} no le ve más el pelo."],
        ferito: ["El guardabosques solo halla raíces amargas: {A} come igual y pasa la noche con retortijones."],
        male: ["El guardabosques caza muy bien, pero la horda caza mejor: llega antes que la presa y alcanza a {A}."]
      },
      ferita: {
        ok: [
          "El guardabosques entablillaba patas de ciervo: con el tobillo de {A} es igual. ¦ Solo que con más quejas.",
          "El guardabosques halla las hierbas justas y le pone un emplasto a la herida de {A}. A la mañana, a caminar."
        ],
        scappa: ["El guardabosques venda a {A}, dice que va a buscar ayuda y no se le ve más."],
        ferito: ["El guardabosques hace una férula con ramas: {A} logra caminar, pero despacio."],
        male: ["La herida se infecta y en el bosque no hay con qué curarla: para {A} es el fin."]
      },
      panico: {
        ok: [
          "El guardabosques pide silencio y quietud: la horda pasa a un metro y {A} ni respira.",
          "El guardabosques sube a {A} a un árbol en diez segundos: la horda pasa debajo sin mirar arriba."
        ],
        scappa: ["El guardabosques pierde la paciencia con el pánico de {A} y se esfuma entre los árboles. No vuelve."],
        ferito: ["En la huida, {A} cae en una zanja: el guardabosques ayuda a salir, pero la muñeca queda torcida."],
        male: ["Con el pánico, {A} corre hacia el lado malo: el guardabosques grita, pero ya es tarde."]
      }
    },
    "Perro adiestrado que ladra": {
      tag: "r",
      fame: {
        ok: [
          "El perro olfatea una despensa llena bajo las tablas del suelo: {A} se lo come a besos.",
          "El perro le trae a {A} un salchichón entero, robado quién sabe dónde. ¦ Mejor no preguntar."
        ],
        scappa: ["El perro de {A} huele salchichas a lo lejos y sale disparado. No vuelve."],
        ferito: ["El perro halla comida, pero caducó hace meses: {A} la come igual, y lo paga."],
        male: ["El perro le ladra a una lata y le contestan todos los zombis de la zona: {A} no tiene adónde huir."]
      },
      ferita: {
        ok: [
          "El perro lame la herida de {A} y después guía a todos hasta una farmacia. ¦ Adiestrado, ya se sabe.",
          "El perro monta guardia junto a {A} toda la noche mientras cierra la herida. Ladra una sola vez."
        ],
        scappa: ["El perro se queda junto a {A} hasta que oye algo en lo oscuro: sale corriendo y no vuelve."],
        ferito: ["El perro ladra pidiendo ayuda: llega ayuda, y también dos zombis. {A} sale con otro mordisco."],
        male: ["El perro ladra pidiendo ayuda. Llegan los zombis, no el socorro: para {A} es el fin."]
      },
      panico: {
        ok: [
          "El perro ladra en un patio lejano y la horda va para allá: mientras, {A} se pone a salvo.",
          "El perro tira de la manga de {A} en la dirección correcta. ¦ Adiestrado, ya se sabe."
        ],
        scappa: ["El pánico de {A} contagia al perro: ladra, da vueltas sobre sí mismo y se escapa."],
        ferito: ["El perro ladra, {A} corre y se estampa de lleno contra un cartel de la calle."],
        male: ["El perro ladra, ladra, ladra. Los zombis llegan, llegan, llegan. Y {A} queda fuera."]
      }
    },
    "Amigo silencioso": {
      tag: "s",
      fame: {
        ok: [
          "El amigo silencioso de {A} desaparece una hora y vuelve con dos latas. No cuenta de dónde salieron.",
          "El amigo silencioso le señala a {A} una alcantarilla: abajo está la despensa de un restaurante. Sin una palabra."
        ],
        scappa: ["El amigo silencioso se va sin decir nada: {A} no se entera hasta la noche."],
        ferito: ["El amigo silencioso comparte la comida con {A}: es poca, pero por señas cuesta pedir más."],
        male: ["El amigo silencioso sabe dónde hay comida, pero no aclara que también hay zombis. {A} se entera solo al llegar."]
      },
      ferita: {
        ok: [
          "El amigo silencioso cose la herida de {A} sin decir ni una palabra. ¦ Ni “ay”.",
          "El amigo silencioso lleva a {A} al hombro dos kilómetros hasta una farmacia. Sin chistar."
        ],
        scappa: ["El amigo silencioso venda a {A}, luego sale sin decir nada. No vuelve."],
        ferito: ["El amigo silencioso hace lo que puede: a {A} le queda la herida, y el silencio también."],
        male: ["La herida de {A} empeora y el amigo silencioso no pide ayuda. ¦ Coherente hasta el final."]
      },
      panico: {
        ok: [
          "Todos gritan, el amigo silencioso no: toma a {A} de la mano y encuentra la salida.",
          "El amigo silencioso le pone una mano en el hombro a {A}. Con eso basta: la horda pasa sin verlos."
        ],
        scappa: ["En el caos, el amigo silencioso suelta a {A} y desaparece. Muy de su estilo."],
        ferito: ["El amigo silencioso señala una salida, {A} no entiende y se estampa contra una puerta de vidrio."],
        male: ["El amigo silencioso ve primero a los zombis, y no dice nada: para {A} es el fin."]
      }
    },
    "El que grita cuando ve un zombi": {
      tag: "r",
      fame: {
        ok: [
          "El compañero grita desde un balcón y la horda corre allá abajo: {A} vacía el bar de enfrente. ¦ Útil, por una vez.",
          "El compañero grita ante la pizzería, los zombis salen a buscarlo y {A} entra por atrás a hacer acopio."
        ],
        scappa: ["El compañero de {A} ve un zombi y huye gritando. No para en todo el camino, y no vuelve."],
        ferito: ["{A} halla comida, el compañero ve una sombra y grita: a huir casi sin nada, con un tobillo torcido."],
        male: ["{A} entra a un supermercado. El compañero ve un zombi y grita. Llegan trescientos: fin para {A}."]
      },
      ferita: {
        ok: [
          "El compañero grita por la herida de {A}: un médico abre un portón y los mete antes de que llegue la horda.",
          "El compañero grita al ver la herida, la horda va hacia él y {A} se cura en paz tras un muro."
        ],
        scappa: ["El compañero ve la herida de {A}, grita y huye. De la herida, no de los zombis."],
        ferito: ["El compañero grita por la herida de {A}: llegan dos zombis, y otra herida."],
        male: ["La herida de {A} tenía cura. Los gritos del compañero no: en cinco minutos llega la horda, y adiós {A}."]
      },
      panico: {
        ok: [
          "El compañero grita desde el tercer piso: la horda se amontona abajo y {A} sale por atrás.",
          "El compañero grita, la horda se gira hacia él y {A} lo mete a rastras en un ascensor justo a tiempo."
        ],
        scappa: ["El compañero grita, grita y huye: {A} sigue oyendo sus gritos un kilómetro más."],
        ferito: ["El compañero le grita en la oreja a {A}, que del susto se cae por la escalera."],
        male: ["El compañero ve un zombi y grita. La horda llega al refugio, {A} corre, pero no lo suficiente."]
      }
    },
    "Hacha de bombero pesada": {
      tag: "p",
      orda: {
        ok: [
          "{A} tapa el pasillo con el hacha de bombero y los va frenando uno a uno hasta que la horda se despeja. ¦ El cursillo sirvió.",
          "{A} abre con el hacha la puerta de servicio y se larga, dejando a la horda tocando la pared."
        ],
        perde: ["El hacha de bombero se hunde en una viga y de ahí no sale. {A} la deja puesta y huye."],
        ferito: ["El mango del hacha resbala y {A} se lleva un golpe en el hombro, pero la horda retrocede igual."],
        male: ["El hacha pesa y los zombis sobran: al décimo hachazo los brazos dicen basta y es el fin de {A}."]
      }
    },
    "Motosierra ruidosa con poca gasolina": {
      tag: "r",
      orda: {
        ok: [
          "BRRRUM. Tras un portón, {A} saca la motosierra entre los barrotes y ahí se quedan los zombis. ¦ Se oye hasta las afueras.",
          "La motosierra tose pero aguanta una última vuelta: {A} abre camino. ¦ El rugido avisa a media ciudad."
        ],
        perde: ["La motosierra se queda sin gota en plena horda. {A} la suelta y huye con las manos vacías."],
        ferito: ["El tirón de la motosierra estampa a {A} contra un muro, pero la calle queda libre."],
        male: ["La motosierra se muere sin gasolina justo cuando más hace falta. Para {A} se acabó."]
      }
    },
    "Lanza artesanal de acero": {
      orda: {
        ok: [
          "{A} ensarta al primer zombi con la lanza y frena a los demás con el mango, de uno en uno. ¦ Buena pesca.",
          "La lanza da de sobra: {A} pincha zombis a dos metros y la horda se amontona haciendo fila."
        ],
        perde: ["La lanza se queda clavada en un zombi que cae por la alcantarilla. {A} huye con las manos vacías."],
        ferito: ["{A} mantiene la horda a raya, pero se clava una astilla del mango en la palma."],
        male: ["Demasiados zombis contra el mango: la lanza se dobla y la horda se cierra sobre {A}. Fin del juego."]
      }
    },
    "Mangual medieval": {
      tag: "p",
      orda: {
        ok: [
          "{A} hace girar el mangual y la bola de pinchos abre un hueco en la horda. ¦ Edad Media 1, zombis 0.",
          "Silba la cadena, la bola barre el callejón y {A} pasa entre los zombis tirados."
        ],
        perde: ["La cadena del mangual se rompe y la bola vuela al otro lado de un muro. {A} huye con un palo y ya."],
        ferito: ["La bola del mangual vuelve y le pega a {A} en el hombro. El brazo late, pero se corre igual."],
        male: ["La bola se enreda en una farola y la horda llega antes que la cadena: {A} no verá el amanecer."]
      }
    },
    "Barra de obra de titanio": {
      tag: "p",
      orda: {
        ok: [
          "{A} descarga la barra sobre la horda como quien clava postes: el titanio ni se inmuta. ¦ Los zombis sí.",
          "A barrazos, {A} abre un pasillo entre la horda hasta el portón del almacén."
        ],
        perde: ["La barra se atasca entre los barrotes de una reja. {A} la deja ahí y corre sin nada en las manos."],
        ferito: ["{A} barre a la horda, pero la barra le cae justo en el pie."],
        male: ["La barra pesa demasiado para tanto golpe: a {A} no le dan más los brazos y los zombis hacen el resto."]
      }
    },
    "Piolet de alpinista": {
      orda: {
        ok: [
          "{A} engancha el piolet al borde de un techo y esquiva a la horda por arriba. ¦ Desde ahí se ríe mejor.",
          "El piolet encuentra la grieta exacta en cada cráneo y {A} avanza a paso de montaña."
        ],
        perde: ["El piolet se clava en el capó de una furgoneta y ya no sale. {A} le dice adiós y se va."],
        ferito: ["El mango del piolet resbala en una placa de hielo y {A} se tuerce la muñeca en el último golpe."],
        male: ["El piolet se clava en el muro equivocado y {A} queda en plena calle. La horda no lo duda: fuera."]
      }
    },
    "Tridente de gladiador": {
      orda: {
        ok: [
          "{A} traba a tres zombis a la vez con las puntas del tridente y los aplasta contra un muro. ¦ El circo aplaude.",
          "El tridente aguanta a la horda como una cerca y {A} recula paso a paso hasta la escalera."
        ],
        perde: ["El tridente se clava en un portón y no hay manera. {A} deja el arma y sale por atrás."],
        ferito: ["El tridente frena a la horda, pero un mordisco le roza la pierna a {A}. Se sigue cojeando."],
        male: ["El tridente se atasca entre dos zombis y la horda rodea a {A}: su función termina aquí."]
      }
    },
    "Ballesta de repetición automática": {
      orda: {
        ok: [
          "{A} le da a la palanca y la ballesta escupe flechas en ráfaga: la horda adelgaza con cada clic. ¦ Qué ritmo.",
          "Desde el balcón, {A} recarga la ballesta y suelta ráfagas: la horda se va vaciando bajo la baranda."
        ],
        perde: ["La ballesta revienta con la última flecha. {A} deja los pedazos, que ya no sirven, y se va."],
        ferito: ["El culatazo de la ballesta estampa a {A} contra la baranda: costilla magullada, horda resuelta."],
        male: ["El cargador de la ballesta se traba y la horda sube al balcón: para {A} se acabó la carrera."]
      }
    },
    "Guadaña de guerra": {
      orda: {
        ok: [
          "Un tajo amplio de la guadaña y la horda se abre ante {A} como una cortina. ¦ Final de película.",
          "La guadaña tiene el mango largo: {A} la hace girar sobre la cabeza y nadie llega lo bastante cerca."
        ],
        perde: ["La guadaña se clava en el asfalto y la hoja se parte. {A} huye con medio palo."],
        ferito: ["La guadaña da vueltas y {A} se estampa la mano contra un pasamanos. Duele, pero el paso queda libre."],
        male: ["La guadaña se atasca en un portón y la horda le cae a {A} por la espalda. Aquí termina su cosecha."]
      }
    },
    "Arco compuesto profesional": {
      tag: "s",
      orda: {
        ok: [
          "{A} tensa el arco desde el techo: una flecha, un zombi, ni un ruido. ¦ El silencio es oro.",
          "Flechas a ritmo parejo desde la ventana: {A} va diezmando la horda sin hacer ruido."
        ],
        perde: ["El arco se cae por una ventana en plena huida. {A} no vuelve a buscarlo."],
        ferito: ["La cuerda del arco salta y le da un latigazo en el brazo a {A}: marca roja, pero adiós horda."],
        male: ["Se acaban las flechas con la horda a veinte metros. Los zombis suben al techo y {A} no verá el amanecer."]
      }
    },
    "Arpón de buceo": {
      orda: {
        ok: [
          "{A} dispara el arpón a una farola y trepa por la cuerda sobre las cabezas de la horda. ¦ Pesca de altura.",
          "El arpón clava al zombi más grande en una puerta, los demás tropiezan con él: {A} tiene vía libre."
        ],
        perde: ["El arpón se queda hundido en un camión y la cuerda no se suelta. {A} la corta y se va."],
        ferito: ["La cuerda del arpón le quema la mano a {A} al salir el tiro, pero el zombi cae."],
        male: ["La cuerda del arpón se le enreda en los pies a {A}, que rueda en plena horda. Su pesca termina ahí."]
      }
    },
    "Bate con clavos": {
      tag: "p",
      orda: {
        ok: [
          "{A} le da con el bate con clavos al primero, luego al segundo: el hueco se abre solo.",
          "El bate con clavos hace de ariete: {A} revienta la puerta del garaje y se encierra antes que la horda."
        ],
        perde: ["El bate se queda clavado en la puerta de un auto. {A} lo deja ahí y corre."],
        ferito: ["El bate rebota y un clavo se hunde en el guante de {A}. Arde, pero la horda ya quedó atrás."],
        male: ["El bate pesa demasiado para tanto golpe: a {A} le fallan los brazos y la horda se cierra."]
      }
    },
    "Extintor pesado": {
      tag: "p",
      orda: {
        ok: [
          "{A} vacía el extintor sobre la horda: una nube blanca, nadie ve nada y el callejón se despeja.",
          "El extintor suelta una nube y luego abre paso a golpes: {A} sale del callejón bajo la espuma."
        ],
        perde: ["El extintor se vacía y {A} se lo lanza a un zombi. Luego huye sin él."],
        ferito: ["El chorro del extintor hace que {A} resbale en la espuma: un moretón enorme, pero la horda se esfumó."],
        male: ["El extintor se vacía a la primera nube y la horda rodea a {A}, que solo tiene un tubo rojo. Fuera."]
      }
    },
    "Puño americano de latón": {
      orda: {
        ok: [
          "{A} se calza el puño americano y tumba a dos zombis antes de que lleguen: callejón libre. ¦ Brillante.",
          "Con el puño americano en los nudillos, {A} abre un hueco en la horda a puñetazos secos y lo cruza corriendo."
        ],
        perde: ["El puño americano se queda atascado en una mandíbula. {A} no piensa meter la mano ahí."],
        ferito: ["El puño da con un hueso duro y a {A} se le dobla la muñeca, pero la horda se despeja."],
        male: ["{A} termina en el centro de la horda, puño de latón en alto: demasiado cerca y sin salida alguna."]
      }
    },
    "Pistola de clavos de obra": {
      tag: "r",
      orda: {
        ok: [
          "TAC TAC TAC. {A} clava tablas a la entrada del callejón y los zombis chocan. ¦ Se oye en el barrio de al lado.",
          "{A} dispara clavos con la paciencia de un carpintero; el ruido, eso sí, hace girarse a toda la calle."
        ],
        perde: ["La pistola de clavos se recalienta y se apaga. {A} la deja echando humo en el asfalto."],
        ferito: ["Un clavo rebota y se le hunde en el zapato a {A}. Se va cojeando."],
        male: ["Se acaban los clavos y el taca-taca de la pistola se apaga en plena horda. {A} queda fuera."]
      }
    },
    "Hoz de trigo": {
      orda: {
        ok: [
          "{A} gira la hoz como en un trigal: la horda cae en abanico. ¦ Temporada de siega.",
          "Un amplio giro de hoz y {A} abre el callejón, pasando entre zombis como entre espigas."
        ],
        perde: ["La hoz se clava en el tronco de un árbol y el mango se parte. {A} deja todo y huye."],
        ferito: ["La hoz rebota en un poste y le roza el muslo a {A}: un corte para curar más tarde."],
        male: ["La hoz se atasca en una reja y la horda sepulta a {A}: aquí acaba su temporada."]
      }
    },
    "Porra antidisturbios de madera": {
      orda: {
        ok: [
          "{A} usa la porra como en una carga policial: golpes a las rodillas y los zombis caen en fila. ¦ Orden restablecido.",
          "La porra mantiene lejos a la horda mientras {A} avanza empujando un contenedor de basura como escudo."
        ],
        perde: ["La porra se cuela por una rejilla y cae a la alcantarilla. {A} no tiene tiempo de pescarla."],
        ferito: ["Un mal golpe rebota y la porra le pega a {A} en el codo: el brazo le hormiguea."],
        male: ["La porra se parte en el cuarto zombi y la horda arrolla a {A} sin dar explicaciones."]
      }
    },
    "Látigo de cuero": {
      orda: {
        ok: [
          "{A} hace restallar el látigo y amarra los pies de tres zombis: al suelo en un segundo. ¦ Domador nato.",
          "El látigo se enrosca en una farola: {A} se columpia sobre la horda como en una de aventuras."
        ],
        perde: ["El látigo se engancha en una rejilla y ahí se queda. {A} suelta la cuerda y corre."],
        ferito: ["El latigazo se devuelve y le cruza el brazo a {A}: arde, pero la calle queda libre."],
        male: ["El látigo se enrosca en el cuello equivocado y {A} pierde el equilibrio en manos de la horda."]
      }
    },
    "Escopeta recortada de caza": {
      tag: "r",
      orda: {
        ok: [
          "BANG. Desaparece el primer zombi y el segundo también: {A} recarga y repite. ¦ Ya se enteró toda la comarca.",
          "Un tiro seco y la horda del sendero se despeja. {A} recarga mientras el eco se oye a lo lejos."
        ],
        perde: ["La recortada se queda sin cartuchos, {A} se la lanza a un zombi y huye con las manos vacías."],
        ferito: ["El culatazo de la recortada le da a {A} en el hombro: un moretón oscuro, pero la horda está en el suelo."],
        male: ["El cartucho se atasca y la horda queda a un paso: {A} queda fuera, con la recortada en la mano."]
      }
    },
    "Cadena de hierro": {
      tag: "p",
      orda: {
        ok: [
          "{A} hace girar la cadena y barre la acera como con una escoba de hierro. ¦ Qué paliza.",
          "La cadena se enrosca en una farola y {A} la usa para cerrarles el callejón a los zombis."
        ],
        perde: ["La cadena se engancha en una reja y {A} la suelta antes de acabar a rastras. Huye."],
        ferito: ["Un eslabón de la cadena le machuca los dedos a {A} en pleno giro: duele, pero la calle queda libre."],
        male: ["La cadena pesa demasiado y a {A} le fallan los brazos: la horda pasa por encima, fin de la carrera."]
      }
    },
    "Calcetín lleno de piedras": {
      orda: {
        ok: [
          "{A} lanza el calcetín de piedras contra un escaparate: la horda corre al ruido y el callejón se vacía. ¦ El arma del pobre.",
          "Un calcetín, diez piedras, un tiro bien lejos: los zombis siguen el golpe y {A} se escurre por el otro lado."
        ],
        perde: ["El calcetín se rompe y las piedras ruedan por el asfalto. {A} huye con un calcetín vacío."],
        ferito: ["El calcetín rebota en un muro y una piedra le da a {A} en la mano: moretón de campeonato."],
        male: ["El calcetín se abre al primer golpe: {A} se queda con las piedras en el suelo y la horda encima. Fuera."]
      }
    },
    "Regla de plástico": {
      orda: {
        ok: [
          "{A} usa la regla para abrir un auto abandonado y se encierra dentro antes de que lleguen. ¦ Geometría aplicada.",
          "{A} mete la regla por la rendija de un portón y lo abre: pasa y lo cierra a sus espaldas."
        ],
        perde: ["La regla se parte dentro de la cerradura. {A} deja el pedazo y busca otro camino."],
        ferito: ["La regla se dobla y una astilla de plástico le corta el dedo a {A}, pero hay paso."],
        male: ["{A} intenta abrir un portón con la regla, pero se rompe y llega la horda: fuera."]
      }
    },
    "Paraguas roto": {
      orda: {
        ok: [
          "{A} abre el paraguas roto y lo deja volar: la horda lo persigue y la calle queda libre. ¦ Paraguas salvavidas.",
          "{A} se tapa con el paraguas entre los contenedores y la horda pasa de largo sin mirar."
        ],
        perde: ["Una ráfaga se lleva el paraguas. {A} lo ve perderse sobre un techo y sigue corriendo."],
        ferito: ["Una varilla del paraguas se le clava en la mano a {A} al cerrarlo con las prisas."],
        male: ["El paraguas se engancha en la baranda: sin refugio, {A} queda en plena horda. Aquí termina la huida."]
      }
    },
    "Guante de horno": {
      orda: {
        ok: [
          "{A} se pone el guante de horno y levanta una rejilla ardiendo: baja a la alcantarilla y la horda pasa. ¦ Calentito pero cómodo.",
          "Con el guante de horno, {A} agarra una olla hirviendo y la usa de escudo lo justo para largarse."
        ],
        perde: ["El guante de horno se queda pegado en una rejilla ardiente. {A} lo suelta y se va."],
        ferito: ["El guante de horno está agujereado y el metal le quema la palma a {A}, pero se pasa."],
        male: ["El guante de horno no basta: la rejilla quema, {A} la suelta y llega la horda. Fuera."]
      }
    },
    "Espada de madera balsa": {
      orda: {
        ok: [
          "{A} traba la manija de una puerta con la espada de balsa y se encierra: la horda queda fuera. ¦ Ligera pero terca.",
          "La espada de balsa hace de cuña bajo una puerta: {A} se atrinchera antes de que lleguen."
        ],
        perde: ["La espada de balsa se parte como galleta en la puerta. {A} la deja y huye."],
        ferito: ["La balsa se astilla y {A} acaba con una astilla bajo la uña, pero se corre."],
        male: ["{A} desenvaina la espada de balsa ante la horda. La horda no se impresiona: fuera de un solo golpe."]
      }
    },
    "Silbato que atrae zombis": {
      tag: "r",
      orda: {
        ok: [
          "{A} toca el silbato desde un camión y la horda corre allá, mientras se escapa por atrás. ¦ Funciona de más.",
          "Un silbatazo en lo alto del edificio: la horda se muda en masa y {A} camina en sentido contrario."
        ],
        perde: ["El silbato cae a una alcantarilla mientras {A} huye. El sonido, al menos, todavía se oye."],
        ferito: ["Con la carrera, el silbato se le clava entre los dientes a {A} y le parte un labio, pero se salva."],
        male: ["El silbato llama a la horda hasta de donde {A} quiere escapar: demasiados zombis, fuera en un segundo."]
      }
    },
    "Sable inflable": {
      orda: {
        ok: [
          "{A} pone el sable inflable de colchón bajo un balcón y salta sin un rasguño. ¦ Aterrizaje suave.",
          "{A} infla el sable contra un portón y se apoya en él para saltarlo, lejos de la horda."
        ],
        perde: ["El sable inflable se pincha con un clavo y se desinfla. {A} lo deja ahí."],
        ferito: ["{A} salta sobre el sable inflable, cae mal y se golpea la rodilla. La horda queda atrás."],
        male: ["{A} agita el sable inflable contra los zombis. Nadie se ríe, y ahí termina todo."]
      }
    },
    "Almohada de plumas": {
      orda: {
        ok: [
          "{A} aprieta la almohada contra el vidrio de una tienda y lo rompe sin ruido: adentro, a esconderse. ¦ Dulces sueños.",
          "La almohada amortigua el golpe en la ventana y {A} entra en la tienda sin despertar a nadie."
        ],
        perde: ["La almohada revienta y las plumas vuelan por todos lados. {A} la deja y huye entre la nube."],
        ferito: ["Un trozo de vidrio atraviesa la almohada y le araña el brazo a {A}, pero el escondite aguanta."],
        male: ["La almohada no amortigua nada y el vidrio cae con estrépito: la horda se le echa a {A} por todos lados."]
      }
    },
    "Chancla": {
      orda: {
        ok: [
          "{A} lanza la chancla al fondo de la calle: los zombis se giran y se abre la salida contraria. ¦ Vuelo directo.",
          "Una chancla contra un escaparate y toda la horda se da la vuelta: {A} se escurre por el otro lado."
        ],
        perde: ["La chancla aterriza en un techo altísimo. {A} sigue con un pie descalzo."],
        ferito: ["En la carrera, {A} pierde la otra chancla y se corta el pie con un vidrio."],
        male: ["La chancla cae a dos pasos y la horda se gira justo hacia {A}. Fin del juego."]
      }
    },
    "Periódico enrollado": {
      orda: {
        ok: [
          "{A} se sienta entre los contenedores con el periódico abierto ante la cara y la horda ni mira. ¦ Sin novedades.",
          "El periódico enrollado hace de catalejo: {A} descubre un hueco y se cuela por donde nadie mira."
        ],
        perde: ["El periódico se empapa y se deshace bajo la lluvia. {A} deja los jirones y sigue."],
        ferito: ["{A} tropieza con una rejilla por espiar tras el periódico y se raspa la rodilla, pero pasa."],
        male: ["El periódico se abre en la página equivocada: la horda huele a {A} tras las hojas y no perdona."]
      }
    },
    "Alabarda de torre": {
      tag: "p",
      orda: {
        ok: [
          "{A} planta la alabarda en el suelo y la horda se va ensartando fila por fila. ¦ Una cola casi civilizada.",
          "La alabarda mide dos metros: {A} empuja la horda hacia atrás hasta que no queda nada que empujar."
        ],
        perde: ["{A} hunde la alabarda en un portón y no logra sacarla. A correr con las manos vacías."],
        ferito: ["La alabarda se engancha en un cable y el tirón estampa a {A} contra un muro. Costillas doloridas, pero en pie."],
        male: ["En el pasillo estrecho la alabarda se atasca entre las paredes: llega la horda y {A} no sale. ¦ Muy larga para callejones."]
      }
    },
    "Cuchillo militar de supervivencia": {
      tag: "s",
      orda: {
        ok: [
          "{A} rodea a la horda a rastras y trabaja el cuchillo en silencio, zombi tras zombi.",
          "El cuchillo militar encuentra cada punto débil: la horda cae y {A} no hace ni un ruido. ¦ Casi elegante."
        ],
        perde: ["La hoja del cuchillo se parte contra un poste de acero y {A} huye con el puro mango en la mano."],
        ferito: ["Un segundo de prisa y el cuchillo resbala: {A} se corta la palma al esquivar al último zombi."],
        male: ["La horda es demasiado ancha para un cuchillo, por militar que sea: {A} queda en medio del corro y no sale. ¦ No es una valla."]
      }
    },
    "Martillo de herrero": {
      tag: "r",
      orda: {
        ok: [
          "{A} parte cráneos a martillazos: cada golpe retumba en el barrio como un campanario. ¦ Adiós a la discreción.",
          "El martillo de herrero cae, y cae, y vuelve a caer: {A} acaba con la horda, pero no con el escándalo."
        ],
        perde: ["El mango del martillo se parte en dos y la cabeza vuela a una alcantarilla. {A} huye con un palito."],
        ferito: ["Un rebote del martillo contra el asfalto le sacude el brazo a {A}. Muñeca hinchada, horda liquidada."],
        male: ["Los martillazos llaman a zombis de cada callejón y a {A} no le alcanzan los brazos: fin del juego."]
      }
    },
    "Espada bastarda forjada": {
      orda: {
        ok: [
          "La espada bastarda dibuja arcos enormes y {A} cruza la horda como quien cruza un trigal.",
          "{A} usa la espada a una mano en el callejón y a dos en la plazoleta: cada zombi recibe su tajo."
        ],
        perde: ["La espada bastarda se clava en una puerta de roble y ni se mueve. {A} corre sin ella."],
        ferito: ["Un tajo demasiado abierto y la espada se devuelve: {A} se lleva un planazo en el hombro."],
        male: ["Tras el muro no hay diez zombis, hay cientos: la espada se cansa y {A} queda fuera. ¦ Espadachín, no santo."]
      }
    },
    "Mandoble a dos manos": {
      tag: "p",
      orda: {
        ok: [
          "El mandoble gira sobre la cabeza de {A} y despeja un círculo en plena horda.",
          "{A} deja caer el mandoble como el hacha de un leñador, y la calle se despeja. ¦ Pesado, pero cumple."
        ],
        perde: ["Para saltar la valla, {A} abandona el mandoble en la acera. Con eso encima no salta nadie."],
        ferito: ["El peso del mandoble arrastra a {A} hacia delante y la rodilla da contra el cemento."],
        male: ["Cada mandoblazo cuesta aire: a mitad de horda {A} ya no logra levantarlo y no verá el amanecer."]
      }
    },
    "Tomahawk de combate": {
      orda: {
        ok: [
          "{A} lanza el tomahawk, da donde debe, lo recupera y repite. La horda no entiende nada.",
          "El tomahawk da dos vueltas en el aire y cae el zombi que {A} tiene delante. Uno a uno, a ritmo de baile."
        ],
        perde: ["El tomahawk vuela sobre el muro y acaba en el río. {A} lo ve hundirse y huye con las manos vacías."],
        ferito: ["Un mal golpe y {A} se tuerce la muñeca con el mango del tomahawk. Se sigue, algo más despacio."],
        male: ["Tras el lanzamiento {A} ya no tiene el tomahawk en la mano y la horda ya está ahí. Fuera, sin segundo tiro."]
      }
    },
    "Escudo antidisturbios y porra": {
      tag: "p",
      orda: {
        ok: [
          "{A} avanza tras el escudo antidisturbios como en una manifestación: la horda choca, rebota y se desploma.",
          "El escudo aguanta la marea y la porra hace el resto: {A} se abre paso entre las oleadas. ¦ Vuelve el orden."
        ],
        perde: ["{A} traba una puerta con el escudo para bloquearla. Funciona, pero el escudo se queda del otro lado."],
        ferito: ["Una oleada le aplasta el escudo en la cara a {A}: labio hinchado, pero la línea aguanta."],
        male: ["La horda rodea el escudo, por donde no hay nada, y {A} desaparece bajo el montón y no vuelve a salir."]
      }
    },
    "Cuchillo kukri gurkha": {
      orda: {
        ok: [
          "El kukri curvo suelta destellos bajo las farolas: {A} cruza la horda a tajos limpios.",
          "{A} se abre camino a golpes de kukri y pasa entre los zombis como entre cañas."
        ],
        perde: ["El kukri se clava en un tubo de acero y el mango se suelta. {A} huye con el puro mango."],
        ferito: ["El kukri resbala y {A} se raspa el antebrazo contra una esquina. Una venda y a seguir."],
        male: ["El kukri da para los primeros diez zombis, no para los ciento cincuenta de atrás: {A} no sale de esta."]
      }
    },
    "Bastón de combate": {
      orda: {
        ok: [
          "El bastón gira a toda velocidad en las manos de {A} y los zombis tropiezan unos con otros.",
          "{A} usa el bastón de palanca: aparta, pone zancadillas y pega. ¦ El secreto es tener aire."
        ],
        perde: ["El bastón se parte contra el bordillo. {A} huye con dos medios bastones que no sirven para nada."],
        ferito: ["Un giro demasiado amplio y el bastón le pega a {A} en los dedos. Nudillos hinchados, pero hay paso."],
        male: ["El bastón para un golpe, dos, diez, pero el undécimo no: {A} cae y ya no se levanta."]
      }
    },
    "Pistola 9 mm con pocas balas": {
      tag: "r",
      orda: {
        ok: [
          "Tres tiros, tres zombis al suelo: {A} guarda la última bala y los tiros retumban por todo el barrio.",
          "{A} cuenta las balas, dispara y corre mientras el eco llama a media ciudad. ¦ Contabilidad con estrés."
        ],
        perde: ["El cargador está vacío y {A} le lanza la pistola al último zombi. No vuelve por ella."],
        ferito: ["El tiro sale pegado a la oreja: a {A} le queda un pitido en la cabeza y la muñeca adolorida."],
        male: ["Clic. El cargador de la pistola está vacío y la horda no: aquí se acaba la carrera de {A}."]
      }
    },
    "Cuchillo de caza": {
      tag: "s",
      orda: {
        ok: [
          "{A} espera detrás de un árbol y ataca solo cuando hace falta: a cada zombi, un golpe de cuchillo.",
          "El cuchillo de caza entra justo donde debe y {A} pasa entre los zombis sin hacer ruido."
        ],
        perde: ["El cuchillo de caza se escurre a la cuneta. {A} lo ve perderse entre las hojas y sigue corriendo."],
        ferito: ["El cuchillo se le va de la mano y {A} se corta un dedo. Poca cosa, pero arde."],
        male: ["Un cuchillo sirve para un zombi, no para una manada: {A} queda fuera, tras el árbol equivocado."]
      }
    },
    "Pistola de bengalas": {
      tag: "r",
      orda: {
        ok: [
          "{A} lanza la bengala al fondo de la calle: nube roja, y los zombis corren hacia la luz. ¦ Todo un éxito de público.",
          "La bengala cruza los techos, la ve toda la zona, y {A} se escabulle por el otro lado. ¦ Fuegos fuera de temporada."
        ],
        perde: ["La bengala sale, pero la pistola de bengalas se prende fuego y {A} la tira a la calle."],
        ferito: ["La bengala rebota en una farola y le chamusca el brazo a {A}. Una quemadura, y a correr."],
        male: ["La bengala rebota de vuelta en una nube de humo rojo: la horda alcanza a {A} y aquí se acaba todo."]
      }
    },
    "Tirachinas reforzado": {
      tag: "s",
      orda: {
        ok: [
          "Una piedra, un tiro de tirachinas: el zombi cae y {A} se escapa de un brinco por el otro lado.",
          "Una piedra del tirachinas da en un letrero de metal: la horda corre al ruido y {A} se escurre."
        ],
        perde: ["La goma del tirachinas se rompe y lo que queda vuela a unas zarzas. {A} corre con las manos vacías."],
        ferito: ["La goma del tirachinas se devuelve y le da a {A} en la mejilla. Marca roja, pero blanco abatido."],
        male: ["Un tirachinas no basta contra un muro de zombis: se acaban las piedras y {A} queda fuera."]
      }
    },
    "Destornillador afilado": {
      tag: "s",
      orda: {
        ok: [
          "{A} se mete por un costado de la horda con el destornillador de estilete: pocos golpes, cero ruido.",
          "Por detrás de un zombi, {A} clava el destornillador donde toca. Luego otro. Luego se esfuma. ¦ Pura precisión."
        ],
        perde: ["El destornillador se dobla y queda trabado en un portón. {A} huye sin él."],
        ferito: ["El destornillador salta de lado y {A} se pincha la palma."],
        male: ["Un destornillador tiene una punta y la horda, doscientas. La carrera de {A} acaba al fondo del callejón."]
      }
    },
    "Sable de colección sin filo": {
      orda: {
        ok: [
          "{A} se esconde tras un mostrador abrazando el sable y la horda pasa de largo sin darse cuenta.",
          "{A} golpea una baranda con el pomo del sable: la horda sigue el ruido y la calle se despeja. ¦ Clase de museo."
        ],
        perde: ["El sable se le resbala a {A} en la huida y cae a una alcantarilla. Colección incompleta."],
        ferito: ["El pomo del sable rebota y le da a {A} en la frente. Un chichón, pero la calle queda libre."],
        male: ["El sable es precioso pero no corta: a mitad de la horda {A} descubre el error y queda fuera."]
      }
    },
    "Azadón de jardín": {
      orda: {
        ok: [
          "{A} labra a los primeros zombis como quien prepara el huerto: golpes parejos, ritmo de campo.",
          "{A} clava y saca el azadón, clava y saca: el callejón queda como un campo arado. ¦ Gran cosecha."
        ],
        perde: ["El azadón se hunde en una raíz de la acera y no hay quien lo saque. {A} sigue con las manos vacías."],
        ferito: ["El mango del azadón se astilla y una astilla le pincha la mano a {A}. Molesta, pero se sigue."],
        male: ["El azadón aguanta diez golpes, la horda pide cien: {A} queda fuera del huerto y del juego."]
      }
    },
    "Tubo de plomo oxidado": {
      tag: "p",
      orda: {
        ok: [
          "{A} deja caer el tubo de plomo como un mazo: un golpe, un zombi. Peso y paciencia.",
          "El tubo de plomo se balancea desde el hombro de {A}: cada golpe frena a la horda un suspiro."
        ],
        perde: ["El tubo de plomo se dobla a la mitad por un golpe demasiado fuerte. {A} lo tira y huye."],
        ferito: ["El tubo pesa tanto que tras un golpe le truena la espalda a {A}. Se sigue, pero despacito."],
        male: ["El tubo es lento y la horda no: a {A} le da tiempo de un solo golpe y después ya no hay calle."]
      }
    },
    "Ametralladora ligera": {
      tag: "r",
      orda: {
        ok: [
          "{A} barre la avenida a ráfagas cortas: la horda cae y el estruendo llega a todo el barrio.",
          "Una cinta entera de balas: {A} abre un pasillo en la horda. ¦ El vecindario ya se enteró."
        ],
        perde: ["La ametralladora se traba, echa humo, y {A} la abandona en la acera."],
        ferito: ["El retroceso hace bailar la ametralladora y {A} se disloca el hombro. Pero la avenida queda libre."],
        male: ["Se acaban las ráfagas, y también las excusas: sin una bala ante la horda, {A} queda fuera de carrera."]
      }
    },
    "Sartén agujereada": {
      orda: {
        ok: [
          "La sartén agujereada vuela contra un escaparate: el estruendo atrae a la horda y {A} sale por atrás.",
          "{A} suelta la sartén cuesta abajo: el escándalo se lleva a la horda al final de la calle. ¦ Para algo tenía que servir."
        ],
        perde: ["La sartén agujereada se cae de un techo en la huida y no aparece más. {A} escapa sin remordimientos."],
        ferito: ["{A} tropieza con la sartén y se pega en el codo con la baranda. Se salva, con un moretón."],
        male: ["{A} levanta la sartén de escudo, pero el zombi elige justo el agujero. Aquí termina el viaje."]
      }
    },
    "Cepillo del inodoro": {
      orda: {
        ok: [
          "El cepillo metido en un contenedor arma tal ruido que la horda va allá, y {A} pasa por detrás.",
          "Con el cepillo del inodoro, {A} hace golpear la puerta de un baño portátil: la horda va al ruido. ¦ Aroma a libertad."
        ],
        perde: ["El cepillo del inodoro cae a una cloaca abierta, y {A} no piensa bajar por él. Adiós."],
        ferito: ["El mango del cepillo del inodoro se parte contra una baranda y {A} se raspa la mano."],
        male: ["{A} blande el cepillo del inodoro contra la horda: los zombis no frenan y su carrera termina ahí."]
      }
    },
    "Tenedor de ensalada": {
      orda: {
        ok: [
          "{A} lanza el tenedor contra una chapa lejana: la horda va tras el tintineo y la calle se despeja.",
          "{A} clava el tenedor en la puerta de un auto: salta la alarma, la horda corre allá y queda paso libre."
        ],
        perde: ["El tenedor de ensalada se atasca entre dos barrotes. {A} lo deja ahí y se salva con las manos vacías."],
        ferito: ["{A} se pincha un dedo con el tenedor al saltar una cerca. Poca cosa, pero se recuerda."],
        male: ["Llega la horda y el tenedor tiene tres dientes en total: aquí acaba la carrera de {A}. ¦ Y sin ensalada."]
      }
    },
    "Pistola de dardos de juguete": {
      orda: {
        ok: [
          "Un dardo de espuma da en un letrero de metal: clac, la horda va a mirar y {A} se marcha.",
          "El dardo de juguete cae en un contenedor vacío: el golpe atrae a la horda y {A} pasa al otro lado. ¦ Qué puntería."
        ],
        perde: ["La pistola de juguete se cuela en una alcantarilla con dardo y todo. {A} huye con las manos vacías."],
        ferito: ["En la huida, {A} cae sobre la pistola de juguete y se raspa la rodilla. Aguanta en pie."],
        male: ["La pistola de dardos nunca ha parado nada, y esta vez tampoco: {A} sale de escena con un dardo en la mano."]
      }
    },
    "Cepillo para el pelo": {
      orda: {
        ok: [
          "Greñas revueltas y cabeza gacha: {A} se confunde con ellos y cruza la horda con el cepillo en el bolsillo. ¦ Mal día, pero útil.",
          "Un reflejo en el mango del cepillo atrae a la horda hacia un techo: {A} se larga por el lado contrario."
        ],
        perde: ["El cepillo se queda enredado en la malla de una cerca. {A} no vuelve por él."],
        ferito: ["{A} resbala en un charco por ir mirando el cepillo y se raspa un codo."],
        male: ["Ante la horda, {A} se peina para ganar tiempo. El tiempo no alcanza: fin del juego."]
      }
    },
    "Varita mágica de juguete": {
      orda: {
        ok: [
          "{A} apaga la estrellita de la varita justo a tiempo y no mueve un pelo: la horda pasa de largo. ¦ Magia barata.",
          "{A} enciende la varita tras una reja, la apaga y huye a oscuras: la horda se queda en la reja."
        ],
        perde: ["La varita mágica acaba bajo un auto en marcha: {A} le dice adiós y huye."],
        ferito: ["Hechizo falso, caída de verdad: {A} aterriza de manos y se raspa la muñeca."],
        male: ["{A} dice la palabra mágica con un gran ademán de varita. Los zombis no aplauden: fuera del juego."]
      }
    },
    "Goma para el pelo": {
      orda: {
        ok: [
          "{A} tensa la goma entre dos postes, el primer zombi tropieza y la horda se atasca. ¦ Trampa de patio.",
          "{A} dispara la goma contra una lata en un techo: el estruendo se lleva a la horda y la calle queda libre."
        ],
        perde: ["La goma para el pelo sale volando y va a parar a una rama altísima. {A} no la vuelve a ver."],
        ferito: ["La goma se devuelve y le da un latigazo en la mano a {A}. Marca roja, pero la horda ya está lejos."],
        male: ["La goma sujeta el pelo, no a los zombis. {A} queda fuera, con una coleta perfecta."]
      }
    },
    "Espagueti cocido": {
      orda: {
        ok: [
          "{A} se agacha detrás de un auto, con el espagueti cocido en el puño como un amuleto: la horda pasa de largo.",
          "Plaf: el espagueti cocido contra un muro hace que la horda se gire y {A} pasa por detrás. ¦ Al dente, tal vez."
        ],
        perde: ["El espagueti cocido se parte y resbala a una alcantarilla. {A} huye sin él."],
        ferito: ["{A} resbala justo en el espagueti cocido y cae de costado. Dolor y vergüenza."],
        male: ["Ante la horda, {A} azota el aire con el espagueti cocido. El público no se ríe, y aquí acaba todo."]
      }
    },
    "Percha de plástico": {
      orda: {
        ok: [
          "{A} cuelga la percha de un cable y sacude una chapa: la horda corre al escándalo y deja la vía libre.",
          "{A} engancha la percha en una rama y la sacude de lejos: la horda corre hacia el ruido."
        ],
        perde: ["La percha de plástico se parte en tres. {A} mira los tres pedazos y echa a correr."],
        ferito: ["Un pedazo de la percha se astilla y le corta el pulgar a {A}. Un cortecito de nada."],
        male: ["La percha se dobla al primer empujón y {A} sale de escena sin un mísero abrigo que colgar."]
      }
    },
    "Jeringa vacía sin aguja": {
      orda: {
        ok: [
          "{A} golpea un poste de hierro con la jeringa vacía: el tintineo se lleva a la horda y se abre el paso.",
          "{A} usa la jeringa de silbato: el sonido finito atrae a la horda a una calle vacía."
        ],
        perde: ["La jeringa vacía se atasca en una baranda. {A} no pierde tiempo en sacarla."],
        ferito: ["El plástico de la jeringa se rompe en la mano y un trocito araña a {A}. Nada grave."],
        male: ["{A} apunta la jeringa vacía a la horda. Nadie se impresiona y se cierra el turno. ¦ Sin aguja no hay esperanza."]
      }
    },
    "Faro en el islote": {
      notte: {
        ok: [
          "Desde lo alto del faro {A} vigila el islote: ni un zombi, solo olas y gaviotas. ¦ Noche de postal.",
          "El haz del faro va descubriendo zombis en las rocas uno a uno y {A} duerme hasta el alba sin pendientes."
        ],
        perde: ["Una marejada inunda la base del faro: {A} abandona el islote en una barquita."],
        ferito: ["{A} falla un escalón de la escalera de caracol y se raspa una rodilla, pero el faro aguanta."],
        male: ["La lámpara del faro se apaga de golpe y a oscuras nadie ve llegar al zombi. Para {A} se acabó."]
      },
      assedio: {
        ok: [
          "Los zombis llegan al muelle, pero al islote lo rodea el agua: {A} los mira desde arriba.",
          "{A} levanta el puente de madera del faro: los zombis se amontonan en la orilla. ¦ Parada equivocada."
        ],
        perde: ["Para alejarlos, {A} quema el muelle, pero un islote sin acceso ya no es hogar."],
        ferito: ["Una ola estrella a {A} contra la baranda, pero los zombis no pasan."],
        male: ["Con la marea baja asoman las rocas y los zombis llegan a la puerta del faro: {A} no verá el amanecer."]
      }
    },
    "Tienda de campaña": {
      notte: {
        ok: [
          "{A} apaga la linterna y no mueve un dedo: los zombis pasan junto a la tienda sin verla. ¦ Verde camuflaje.",
          "{A} cubre la tienda de campaña con ramas y hojas secas: al alba ningún zombi la ha notado."
        ],
        perde: ["El viento arranca las estacas y la tienda vuela a la zanja. {A} se queda con el cielo por techo."],
        ferito: ["Al cerrar la cremallera a oscuras, {A} se da un codazo en la cara, pero los zombis no lo oyen."],
        male: ["La cremallera suena en el silencio y del otro lado hay una cara que no sonríe: se acaba la noche de {A}."]
      },
      assedio: {
        ok: [
          "{A} calla en la tienda mientras los zombis olfatean la lona: un gato callejero los distrae y se van.",
          "{A} lanza la linterna encendida lejos de la lona: los zombis van tras la luz y la tienda queda en paz."
        ],
        perde: ["Los zombis desgarran la lona: {A} se escurre por un lado y abandona la tienda de campaña."],
        ferito: ["Al salir por detrás de la tienda, {A} se raspa los codos en la grava, pero hay vía libre."],
        male: ["La lona no es un muro: los zombis la rompen y para {A} todo termina a oscuras."]
      }
    },
    "Base militar fortificada": {
      notte: {
        ok: [
          "Las torres iluminan el patio como si fuera de día y {A} duerme tras tres portones. ¦ Silencio con alambrada.",
          "El reflector enfoca a la horda en el patio y las ametralladoras fijas hacen el resto. {A} duerme en su catre."
        ],
        perde: ["{A} vuela el puente levadizo para frenar a la horda: la base queda aislada y hay que abandonarla."],
        ferito: ["Un portón salta y se cierra sobre la mano de {A}: dedos adoloridos, pero la base aguanta."],
        male: ["{A} hace la ronda sin radio. La ronda acaba en el almacén, y de ahí no sale nadie."]
      },
      assedio: {
        ok: [
          "La horda se estrella contra el alambre de púas y {A} mira desde la muralla. ¦ Gratis y con vista.",
          "El mortero del techo arrasa la multitud al fondo de la avenida: {A} lo ve de lejos, tras los portones."
        ],
        perde: ["Los zombis derriban el muro norte y {A} deja la base con la mochila al hombro."],
        ferito: ["El parapeto se derrumba y {A} cae al techo de chapa: espalda magullada, pero la base resiste."],
        male: ["{A} enciende todos los reflectores para ver mejor y la luz llama a la horda al portón: fin de la guardia."]
      }
    },
    "Presa con energía infinita": {
      notte: {
        ok: [
          "La presa zumba de turbinas y luces: {A} duerme con los reflectores encendidos arriba. ¦ La cuenta de luz nunca llega.",
          "Las compuertas bajan de golpe y los pasillos húmedos quedan vacíos: {A} duerme bien calentito."
        ],
        perde: ["{A} abre las compuertas para barrer a la horda: la central de la presa se inunda y hay que dejarla."],
        ferito: ["{A} resbala en las escaleras mojadas de la presa y se pega en el costado, pero la luz sigue encendida."],
        male: ["{A} se asoma desde lo alto de la presa a mirar las luces de abajo. Está muy alto, y todo acaba rápido."]
      },
      assedio: {
        ok: [
          "Los zombis golpean la puerta de la central, pero son cuarenta toneladas de acero. {A} prepara café.",
          "Los zombis se amontonan en el talud y {A} abre un vertedero de la presa: la ola se los lleva río abajo."
        ],
        perde: ["Los zombis atascan las turbinas y {A} desconecta todo para salvarse: la presa se apaga y hay que dejarla."],
        ferito: ["Un tubo de vapor revienta de golpe sobre el brazo de {A}: quemadura fea, pero la presa aguanta."],
        male: ["{A} baja al túnel de servicio a reiniciar la turbina y ya no vuelve a subir. ¦ La turbina arranca, los zombis también."]
      }
    },
    "Plataforma petrolera en el océano": {
      notte: {
        ok: [
          "Las olas arrullan la plataforma y {A} duerme como un tronco a treinta metros del agua.",
          "El cabrestante sube la escalera y ya no sube nadie: {A} mira el mar negro y bosteza. ¦ Cero vecinos."
        ],
        perde: ["{A} derriba las grúas para frenar a los zombis en cubierta: la plataforma se ladea y toca irse en bote."],
        ferito: ["Una chapa oxidada le araña la pierna a {A} en la pasarela: poca cosa, la plataforma sigue siendo suya."],
        male: ["{A} baja a la cubierta inferior a revisar el agua y se cierra la escotilla. El mar, encantado."]
      },
      assedio: {
        ok: [
          "Los zombis llegan nadando, pero la escalerilla está arriba y {A} los ve patalear. ¦ El mar no hace rebajas.",
          "Una lancha llena de zombis se estrella contra los pilotes: {A} mira desde la cubierta con su taza."
        ],
        perde: ["{A} le prende fuego a la torre de perforación para rechazarlos: incendio enorme, adiós plataforma."],
        ferito: ["El viento estampa a {A} contra la baranda en plena ronda: costillas magulladas, pero la plataforma aguanta."],
        male: ["{A} se asoma a contar los zombis en el agua y pierde la cuenta. El equilibrio también."]
      }
    },
    "Base secreta en el glaciar": {
      notte: {
        ok: [
          "{A} duerme entre paredes de hielo y luces led: afuera aúlla el viento, adentro no entra ni una corriente de aire.",
          "La ventisca borra toda huella y nadie halla la entrada: {A} duerme tras una escotilla de hielo."
        ],
        perde: ["El techo de la base se agrieta bajo la nieve: {A} sale a toda prisa y la base queda sepultada."],
        ferito: ["{A} sale a ajustar la correa de la escotilla y se le congelan dos dedos: duele, pero la base sigue en pie."],
        male: ["{A} sale un momento a ver la aurora con la chaqueta abierta. La aurora es preciosa, el frío definitivo."]
      },
      assedio: {
        ok: [
          "Los zombis raspan la escotilla helada y resbalan por todos lados: {A} los ve por la cámara. ¦ Sin patines.",
          "La nieve fresca tapa el puente de hielo y los zombis se hunden: la base de {A} queda intacta."
        ],
        perde: ["La horda provoca un alud que tapa la entrada: {A} escapa por una salida de servicio y no vuelve."],
        ferito: ["Con las prisas, la escotilla se cierra sobre el pie de {A}: golpe doloroso, pero la base se salva."],
        male: ["{A} abre la escotilla para ver si pasó la tormenta: entran los zombis y la aventura polar se acaba."]
      }
    },
    "Isla privada sin puentes": {
      notte: {
        ok: [
          "La isla es puro playa y palmeras: {A} duerme en la terraza mientras las olas hacen guardia.",
          "Nadie camina sobre el agua: {A} duerme con la ventana abierta y el mar como única cerradura."
        ],
        perde: ["Un barco lleno de zombis encalla en la playa: {A} le prende fuego y arde la isla. A empezar de nuevo."],
        ferito: ["{A} tropieza con una raíz de palmera a oscuras y se tuerce el tobillo, pero la isla sigue suya."],
        male: ["{A} se da un chapuzón de medianoche en la laguna y ya no sale del agua. ¦ Había alguien adentro."]
      },
      assedio: {
        ok: [
          "Una balsa de zombis se estrella en las rocas: {A} mira el atardecer tomando un refresco.",
          "Los zombis varados no saben hacer puentes: {A} los mira desde la terraza. ¦ Gran sitio, cero vecinos."
        ],
        perde: ["Los zombis desembarcan en oleadas por el sur y {A} huye en canoa dejándoles la isla."],
        ferito: ["Una astilla del muelle roto se le clava en el brazo a {A}: fea, pero la isla sigue siendo suya."],
        male: ["{A} baja al muelle por la lancha y ya no vuelve: a bordo había una tripulación muerta de hambre."]
      }
    },
    "Búnker de la Casa de Moneda": {
      notte: {
        ok: [
          "{A} duerme entre pilas de lingotes tras una puerta con temporizador: ni una granada la mueve.",
          "La Casa de Moneda tiene cierre programado: nada abre hasta el alba y {A} duerme sobre un monte de monedas."
        ],
        perde: ["Un código mal puesto y la Casa de Moneda se sella por cien años: {A} se va con las manos vacías."],
        ferito: ["Un lingote resbala del estante y cae en el pie de {A}: grito ahogado, pero el búnker sigue suyo."],
        male: ["{A} sale un segundo a recoger una moneda y la puerta con temporizador se cierra. El resto lo hacen ellos."]
      },
      assedio: {
        ok: [
          "Los zombis golpean treinta centímetros de acero y hacen más ruido que daño. {A} le saca brillo a una moneda.",
          "El búnker no tiene ventanas ni rendijas: los zombis dan vueltas hasta el alba y {A} sigue contando."
        ],
        perde: ["{A} vuela el pasillo para frenarlos: se cae el techo y hay que dejar el búnker con todos los lingotes."],
        ferito: ["La pesada puerta le atrapa el codo a {A} un instante: moretón enorme, pero el búnker aguanta."],
        male: ["{A} abre la puerta para ver quién toca y ahí acaba su velada entre lingotes. ¦ Tocaban trescientos."]
      }
    },
    "Monasterio en la peña inaccesible": {
      notte: {
        ok: [
          "La peña es lisa y el monasterio tiene una sola escalera de mano: {A} la sube y duerme bajo una manta.",
          "El viento en la peña tapa todo ruido y las ventanas siguen a oscuras: {A} duerme en la celda más alta."
        ],
        perde: ["La escalera de roca se derrumba detrás de {A} en la huida: el monasterio queda allá arriba, sin acceso."],
        ferito: ["En la escalera de piedra gastada {A} resbala y se golpea la rodilla, pero el monasterio sigue suyo."],
        male: ["{A} toca la campana para saludar a la luna y la horda contesta: del campanario ya no baja nadie."]
      },
      assedio: {
        ok: [
          "Los zombis bajo la peña intentan trepar y resbalan: {A} les tira un balde de agua y se ríe.",
          "El portón de roble aguanta: los zombis golpean por horas y {A} amasa pan."
        ],
        perde: ["{A} derrumba la escalera para frenarlos: el monasterio se quedó sin entrada y hay que dejarlo."],
        ferito: ["Se suelta una piedra de la balaustrada y le da a {A} en el hombro: magulladura, pero el monasterio aguanta."],
        male: ["{A} se asoma al mirador a disfrutar la vista de la horda. El pretil era bajo."]
      }
    },
    "Portaaviones militar": {
      notte: {
        ok: [
          "El portaaviones es un mundo aparte: {A} duerme tras cinco compuertas estancas cerradas.",
          "El radar ve a la horda a seis kilómetros: {A} enciende las luces rojas y se vuelve a dormir."
        ],
        perde: ["Un incendio en el hangar obliga a {A} a dejar el portaaviones en bote. La cubierta arde toda la noche."],
        ferito: ["{A} resbala en la escalera de acero del hangar y se magulla un hombro, pero el portaaviones sigue suyo."],
        male: ["{A} deja abierta la compuerta del camarote para que entre aire: entra la horda y ahí acaba la travesía."]
      },
      assedio: {
        ok: [
          "Los zombis llegan a la pasarela del muelle, pero está levantada: el portaaviones de {A} es una isla de acero.",
          "Los zombis se apiñan ante un casco alto como un edificio: {A} los mira desde la pista. ¦ Sin escalera no hay visitas."
        ],
        perde: ["La horda rompe el muelle y {A} zarpa: el combustible se acaba a diez millas y hay que dejar el barco."],
        ferito: ["Un cable de acero le azota la pierna a {A} en la pista: moretón, pero el portaaviones sigue en pie."],
        male: ["{A} corre por la pista de vuelo para ver llegar a la horda. La pista se acaba, el mar no."]
      }
    },
    "Bóveda de un banco suizo": {
      notte: {
        ok: [
          "En la bóveda reina el silencio más caro del mundo: {A} duerme sobre una pila de certificados.",
          "La puerta con temporizador se cierra a las ocho y nadie la abre: {A} duerme con una almohada de billetes."
        ],
        perde: ["{A} vacía la caja equivocada y el sistema sella el banco: hay que salir por una rejilla de servicio."],
        ferito: ["Al pasar por los sensores, una reja le cae en la muñeca a {A}: marca morada, pero la bóveda aguanta."],
        male: ["{A} sale a estirar las piernas y la puerta con temporizador se cierra: fuera está la horda y ya no hay vuelta."]
      },
      assedio: {
        ok: [
          "Los zombis rascan la puerta de treinta centímetros y no le hacen ni un rayón. {A} saborea un café.",
          "Los zombis recorren el banco hasta que suena la alarma: la cerradura no cede y {A} echa una siesta."
        ],
        perde: ["{A} vuela la puerta de entrada para frenarlos: la bóveda se derrumba y ya no se puede cerrar."],
        ferito: ["La puerta blindada le roza el codo a {A} al cerrarse: moretón gordo, pero el banco es suyo."],
        male: ["{A} abre la puerta blindada para asomarse: entra la horda y todo acaba entre las cajas de seguridad."]
      }
    },
    "Mina subterránea": {
      notte: {
        ok: [
          "{A} duerme en una galería a doscientos metros bajo tierra: el único ruido es una gota por minuto.",
          "Las galerías se abren en diez direcciones y {A} duerme en la más escondida, tras una vagoneta."
        ],
        perde: ["El túnel principal se desploma detrás de {A} en la huida: la mina queda sepultada con todo dentro."],
        ferito: ["{A} se da con la cabeza en una viga de la galería a oscuras: chichón gigante, pero la mina es suya."],
        male: ["{A} sigue un ruido al fondo de la galería y de ahí no regresa. ¦ El ruido tenía dientes."]
      },
      assedio: {
        ok: [
          "Los zombis bajan al pozo, pero el ascensor está trabado arriba: {A} mira el hueco vacío.",
          "La boca tiene una reja y un derrumbe listo: {A} lo suelta sobre los primeros y los demás no pasan."
        ],
        perde: ["{A} vuela la boca de la mina y huye por la salida de emergencia: la mina ya es pura piedra."],
        ferito: ["Un zapapico cae del estante sobre el pie de {A}: dolor punzante, pero la mina sigue en pie."],
        male: ["{A} abre la reja de la boca para echar un ojo y entra la horda: ahí acaba su turno en la mina."]
      }
    },
    "Granja con cerca": {
      notte: {
        ok: [
          "{A} duerme en el granero y la cerca de alambre de púas deja todo fuera. ¦ El gallo hace de alarma.",
          "La cerca aguanta y el perro gruñe por gruñir: {A} duerme sobre el heno."
        ],
        perde: ["{A} prende fuego al granero para espantarlos: bonito espectáculo, pero hay que dejar la granja."],
        ferito: ["{A} tropieza a oscuras con un balde del bebedero y se tuerce el tobillo, pero la granja sigue suya."],
        male: ["{A} entra al granero a cerrar el portón y entre el heno ya no se levanta. ¦ Había más de una silueta."]
      },
      assedio: {
        ok: [
          "Los zombis se amontonan en la cerca y el alambre de púas los frena: {A} los vigila con la horqueta.",
          "El tractor de {A} bloquea la entrada y la tranca aguanta: los zombis hacen fila y ya. ¦ Sin boletos."
        ],
        perde: ["Una vaca asustada rompe la cerca y entran todos: {A} huye por atrás y la granja se pierde."],
        ferito: ["La horqueta resbala y le roza la pierna a {A}: hará falta una venda, pero la granja sigue suya."],
        male: ["{A} abre el portón para que entre un poco de luz: entra todo lo demás y del suelo ya no hay quien se levante."]
      }
    },
    "Iglesia de piedra": {
      notte: {
        ok: [
          "Las puertas de roble están atrancadas y {A} duerme entre los bancos con las velas apagadas.",
          "Los zombis rodean la iglesia, pero el ábside es alto y sin ventanas: {A} duerme al pie del altar."
        ],
        perde: ["Un derrumbe del campanario tapa la nave: {A} sale por la sacristía y la iglesia queda en ruinas."],
        ferito: ["{A} se cae de un banco a oscuras y se golpea el costado en la piedra, pero la iglesia sigue suya."],
        male: ["{A} tira de la cuerda de la campana para avisar a los vecinos: contestan en masa y de la iglesia no se sale."]
      },
      assedio: {
        ok: [
          "Los zombis golpean el portón de roble, que no cede ni un milímetro: {A} enciende una vela.",
          "Desde el ventanal de arriba {A} les echa un balde de agua helada: no hay milagro, pero el portón aguanta."
        ],
        perde: ["La horda revienta el rosetón: la iglesia se llena y {A} escapa por la sacristía."],
        ferito: ["Un vidrio del rosetón le pincha el brazo a {A}: un rasguño, pero la iglesia aguanta."],
        male: ["{A} entreabre el portón para oír mejor. Oye de maravilla, y luego ya nada."]
      }
    },
    "Rascacielos de oficinas": {
      notte: {
        ok: [
          "{A} duerme en el piso treinta con una estantería tapando la escalera. ¦ Por fin ayuda el ascensor roto.",
          "A oscuras, el rascacielos parece vacío: {A} duerme en la oficina del jefe, donde nunca entra nadie."
        ],
        perde: ["Un incendio en el piso veinte calienta el edificio: {A} baja por la escalera de emergencia y lo deja."],
        ferito: ["{A} se estrella con un escritorio a oscuras y se magulla la rodilla, pero el rascacielos sigue suyo."],
        male: ["{A} toma el ascensor para buscar una manta: se abre en la planta baja y ahí termina su noche. ¦ Última parada."]
      },
      assedio: {
        ok: [
          "La horda toma el vestíbulo, pero la escalera está tapada: {A} mira por la ventana con un café de máquina.",
          "Los zombis se amontonan en los torniquetes y no saben pasar la tarjeta: {A} los mira desde arriba."
        ],
        perde: ["{A} derrumba las escaleras para frenarlos: sin escaleras, toca huir del rascacielos por una cuerda."],
        ferito: ["Una ventana corrediza se cierra sobre el dedo de {A}: uña negra, pero el rascacielos sigue suyo."],
        male: ["{A} abre la puerta de emergencia para revisar y suben zombis por decenas: es su última escalera."]
      }
    },
    "Supermercado del barrio": {
      notte: {
        ok: [
          "Las cortinas metálicas están abajo y {A} duerme entre los estantes con reserva de galletas.",
          "{A} apaga las luces de las neveras y ni respira: la horda pasa ante la vitrina negra sin detenerse."
        ],
        perde: ["Las neveras hacen cortocircuito y arde el almacén: {A} sale por atrás y del supermercado queda poco."],
        ferito: ["Una torre de latas se le viene encima a {A} a oscuras: moretones enteros, pero el supermercado sigue suyo."],
        male: ["{A} sale por atrás a buscar un carrito y en el estacionamiento lleno de clientes no se le vuelve a ver."]
      },
      assedio: {
        ok: [
          "Los zombis aplastan la nariz contra la cortina y {A} les saluda desde la sección de congelados.",
          "Un carrito que {A} empuja contra la puerta refuerza la cortina: los zombis empujan y el carrito aguanta."
        ],
        perde: ["La cortina cede y {A} escapa por el montacargas: supermercado invadido, con ticket y todo."],
        ferito: ["{A} se raspa con la chapa de la cortina al trabarla: un cortecito, pero el supermercado sigue suyo."],
        male: ["{A} sube la cortina para revisar el estacionamiento: la fila entra en masa y ya no llega a la caja."]
      }
    },
    "Prisión abandonada por limpiar": {
      notte: {
        ok: [
          "Los barrotes ya están en su sitio: {A} cierra la celda donde duerme y tira la llave.",
          "Al pabellón cinco los zombis no entran: {A} duerme en una celda con puerta de hierro que nadie abre."
        ],
        perde: ["{A} sella el pabellón para frenarlos, pero la salida queda tapiada: hay que dejar la prisión."],
        ferito: ["Un barrote oxidado le cae en el hombro a {A} a oscuras: golpe seco, pero la prisión sigue suya."],
        male: ["{A} se refugia en una celda de castigo. La puerta se cierra sola, y nadie la volverá a abrir."]
      },
      assedio: {
        ok: [
          "Los zombis sacuden las rejas, pero son gruesas como una muñeca: {A} mira desde la caseta de guardia.",
          "El alambre de púas en el muro frena a los primeros y nadie sirve de escalera: {A} duerme en su celda."
        ],
        perde: ["{A} vuela el portón para frenar a la horda: la prisión queda sin puertas y hay que abandonarla."],
        ferito: ["Una reja salta sobre el brazo de {A}: moretón gigante, pero la prisión sigue suya."],
        male: ["{A} abre el portón principal para ver qué pasa fuera y acaba bajo la horda en el patio. ¦ Pasa de todo."]
      }
    },
    "Muelle con barricadas": {
      notte: {
        ok: [
          "Las barricadas de contenedores cierran el muelle y {A} duerme en un pesquero con el motor apagado.",
          "Al muelle solo lo alumbra la luna y los contenedores hacen de muro: {A} duerme en una lancha amarrada."
        ],
        perde: ["{A} derriba los contenedores para cerrar el acceso: el muelle queda obstruido y hay que dejarlo."],
        ferito: ["Un gancho de carga se balancea y le roza la espalda a {A}: golpe doloroso, pero el muelle sigue suyo."],
        male: ["{A} baja al atracadero a soltar un cabo y del atracadero ya no sube. ¦ Ya estaba concurrido."]
      },
      assedio: {
        ok: [
          "Los zombis golpean las barricadas, pero los contenedores tienen arena: {A} los mira desde el pesquero.",
          "Los zombis trastabillan por el muelle y caen al agua en cadena: {A} los saluda desde la proa."
        ],
        perde: ["La horda derriba las barricadas y {A} zarpa en el pesquero: el muelle se lo quedan ellos."],
        ferito: ["Un cabo tenso le azota la mano a {A} al soltarlo: quemadura de cuerda, pero el muelle sigue suyo."],
        male: ["{A} trepa las barricadas para ver la horda y baja del otro lado, en medio de ellos. ¦ Los estaban esperando."]
      }
    },
    "Crucero con posibles infectados": {
      notte: {
        ok: [
          "{A} se encierra en la suite con compuerta estanca y un cartel de “no molestar”. ¦ Por una vez funciona.",
          "Los pasillos están a oscuras y los pasajeros sospechosos duermen abajo: {A}, en un camarote blindado."
        ],
        perde: ["Un brote en la cubierta cuatro obliga a {A} a dejar el barco en un bote: se acabó el crucero."],
        ferito: ["{A} resbala al borde de la piscina vacía y se pega el codo en los azulejos, pero el barco sigue suyo."],
        male: ["{A} baja al bufé a medianoche y al camarote ya no vuelve. ¦ La fila ya era larga."]
      },
      assedio: {
        ok: [
          "Los zombis llegan al muelle y la pasarela ya está arriba: {A} agita un coctel desde el balcón.",
          "La horda apiñada en el muelle ve el barco apartarse medio metro: {A} mira desde la cubierta de sol."
        ],
        perde: ["Los zombis trepan por las cadenas del ancla y {A} se lanza al bote salvavidas: el barco se pierde."],
        ferito: ["Una compuerta le roza el costado a {A} al cerrarse: moretón, pero el barco aguanta."],
        male: ["{A} enciende la discoteca de a bordo a todo volumen y la música llama a la horda: es el último baile."]
      }
    },
    "Concesionaria de autos con ventanales": {
      notte: {
        ok: [
          "Los ventanales son negros como espejos: {A} duerme en un auto de lujo al fondo de la concesionaria.",
          "{A} apaga las luces y duerme en un sedán: nadie mira dentro de un auto estacionado."
        ],
        perde: ["La horda rompe los ventanales y {A} sale en una carretilla elevadora: la concesionaria queda abierta a todos."],
        ferito: ["Un vidrio de seguridad estalla cerca de {A} y le deja un rasguño en la cara: poca cosa, el local es suyo."],
        male: ["{A} toca de broma el claxon de una camioneta y la horda irrumpe en el salón: se acabó la broma."]
      },
      assedio: {
        ok: [
          "Los zombis golpean los ventanales, pero el vidrio es de un dedo de grueso: {A} mira la fila desde el salón.",
          "{A} arrima un auto a la puerta para reforzar el ventanal: los zombis empujan y el vidrio ni se mueve."
        ],
        perde: ["{A} echa a rodar un auto contra la horda: se viene abajo el ventanal y el salón se pierde."],
        ferito: ["Una astilla de vidrio le roza el brazo a {A}: un rasguño, pero la concesionaria sigue suya."],
        male: ["{A} sale a probar un convertible. La prueba es corta y sin regreso."]
      }
    },
    "Patio de trenes": {
      notte: {
        ok: [
          "{A} duerme en un vagón de carga con la compuerta cerrada por dentro: las vías callan.",
          "El portón está cerrado y los vagones en fila: {A} duerme en el último, tras tres llenos de cajas."
        ],
        perde: ["Una locomotora desbocada arrasa el patio de trenes: {A} huye por el paso bajo nivel y todo queda en ruinas."],
        ferito: ["{A} tropieza con los rieles a oscuras y se tuerce el tobillo, pero el patio de trenes sigue suyo."],
        male: ["{A} intenta arrancar la locomotora del patio. Arranca, y es un viaje solo de ida."]
      },
      assedio: {
        ok: [
          "Los zombis raspan las chapas de los vagones mientras {A} mueve el cambio de vía: el tren los barre.",
          "Los portones son altos y los vagones hacen barrera: {A} mira desde la garita y nadie pasa."
        ],
        perde: ["{A} lanza un tren fuera del patio para arrollarlos: se quedan sin trenes y sin razón para quedarse."],
        ferito: ["Un enganche de vagón golpea el brazo de {A}: golpazo, pero el patio de trenes aguanta."],
        male: ["{A} abre el portón para ver si llega un tren y halla un convoy de zombis: fin del recorrido."]
      }
    },
    "Banco del parque": {
      notte: {
        ok: [
          "{A} se acuesta en el banco bajo una manta de periódicos: en la luz naranja del parque nadie mira.",
          "{A} se tiende en el banco y hace de estatua: los zombis pasan de largo sin frenar."
        ],
        perde: ["De noche una farola cae sobre el banco y lo parte en dos: {A} huye con las manos vacías."],
        ferito: ["{A} rueda del banco en sueños y se da en el costado: duele, pero el banco sigue suyo."],
        male: ["{A} ronca como serrucho en el banco y acude público: de ese sueño ya no se despierta. ¦ Público con hambre."]
      },
      assedio: {
        ok: [
          "Los zombis rodean el banco buscando una puerta: {A} está bajo el asiento y no hay dónde tocar.",
          "{A} lanza una lata al césped del fondo y los zombis corren a ver: el banco vuelve a estar libre."
        ],
        perde: ["{A} usa el banco de escudo contra la horda y lo parte en dos: adiós asiento, pero se escapa."],
        ferito: ["Una astilla del banco le pincha la mano a {A}: arde mucho, pero el banco sigue suyo."],
        male: ["{A} le da una patada al banco para lucirse: el estruendo llama a todos y ahí acaba el show."]
      }
    },
    "Baño portátil": {
      notte: {
        ok: [
          "{A} se encierra en el baño portátil y aguanta la respiración: la peste tapa cualquier otro olor.",
          "En la obra a oscuras, el baño portátil parece un cubo cualquiera: {A} duerme de pie y nadie lo abre."
        ],
        perde: ["El baño portátil se vuelca con {A} dentro y se rompe: toca salir y echar a correr."],
        ferito: ["La puerta del baño portátil se cierra de golpe en la mano de {A}: dedo morado, pero el baño sigue en pie."],
        male: ["{A} abre la puerta para cambiar de aire y el aire trae compañía: de ese baño ya no se sale."]
      },
      assedio: {
        ok: [
          "Los zombis tocan el baño portátil, pero {A} ni respira: solo huelen la peste y pierden la pista. ¦ Útil, por una vez.",
          "{A} vuelca un balde frente a la puerta: el olor borra todo rastro y los zombis dan vueltas en vano."
        ],
        perde: ["Cuando la horda vuelca el baño portátil, {A} se lanza por la trampilla: adiós refugio, a huir."],
        ferito: ["El baño portátil se tambalea y le estampa la espalda a {A} contra la pared: magulladura, pero sigue en pie."],
        male: ["{A} le da un puñetazo a la puerta del baño portátil para desahogarse. El estruendo llama a todos, y es chiquito."]
      }
    },
    "Cabina telefónica": {
      notte: {
        ok: [
          "{A} se acurruca en la cabina telefónica con la luz apagada: tras los vidrios sucios nadie nota la silueta.",
          "{A} tapa con periódicos los vidrios de la cabina: por fuera es un cubo de papel y nadie mira dentro."
        ],
        perde: ["Un auto embiste la cabina telefónica y la ladea: {A} sale a duras penas y tiene que huir."],
        ferito: ["La puerta plegable de la cabina se cierra sobre el codo de {A}: moretón, pero la cabina aguanta."],
        male: ["{A} levanta el auricular para pedir ayuda y de la cabina ya no sale. ¦ Llega ayuda: muerta de hambre."]
      },
      assedio: {
        ok: [
          "Los zombis aprietan los vidrios de la cabina, pero no ceden: {A} no mueve un músculo ni respira.",
          "{A} desenrosca la bombilla y la cabina queda como un cubo negro: los zombis la ignoran y desfilan."
        ],
        perde: ["La horda empuja la cabina telefónica, que cae al suelo: {A} sale por el vidrio roto y ahí la deja."],
        ferito: ["Un pedazo de vidrio rajado le pincha la muñeca a {A}: rasguño, pero la cabina sigue en pie."],
        male: ["{A} marca un número para oír una voz y la cabina se vuelve su última llamada. ¦ Contesta la horda."]
      }
    },
    "Iglú de nieve en primavera": {
      notte: {
        ok: [
          "El iglú no se derrite hasta mediodía: {A} duerme al fresco y los zombis pasan sin notarlo.",
          "A oscuras el iglú parece un montón de nieve sucia: los zombis siguen de largo y {A} duerme dentro."
        ],
        perde: ["Con el calorcito, el iglú empieza a gotear y se hunde: {A} sale corriendo y se queda sin techo."],
        ferito: ["Un bloque de nieve blanda le cae en el pie a {A}: dolor sordo, pero el iglú aún tiene techo."],
        male: ["{A} enciende una estufita en el iglú: el techo chorrea, entra la horda y de ahí no se sale."]
      },
      assedio: {
        ok: [
          "{A} rocía agua en el muro del iglú y el hielo se refuerza: los zombis resbalan y se van.",
          "Los zombis rodean el iglú y no hallan puerta: {A} tapó la entrada con una losa de hielo."
        ],
        perde: ["La horda pisa el techo del iglú, que acaba hecho papilla: {A} huye y se queda sin casa."],
        ferito: ["{A} resbala en el piso de hielo del iglú y se pega en el codo: moretón, pero el iglú sigue en pie."],
        male: ["{A} sale por más nieve y fuera encuentra a la horda: al iglú ya no vuelve a entrar."]
      }
    },
    "Sombrilla de playa": {
      notte: {
        ok: [
          "{A} abre la sombrilla en el césped como una tienda: bajo la tela a rayas nadie mira, y la noche hace el resto.",
          "{A} se tapa con la sombrilla cerrada y se hace pasar por poste de luz: los zombis siguen de largo."
        ],
        perde: ["Una ráfaga le arranca la sombrilla a {A} y se la lleva: el refugio vuela y toca correr."],
        ferito: ["Una varilla de la sombrilla salta y le pincha el brazo a {A}: arde, pero la sombrilla aguanta."],
        male: ["{A} abre la sombrilla a rayas a la vista de todos: la horda converge y de ahí no sale. ¦ Colores que abren el apetito."]
      },
      assedio: {
        ok: [
          "{A} enciende una radio pequeña y la lanza lejos: los zombis corren a buscarla y dejan en paz la sombrilla.",
          "{A} mueve la sombrilla a cada rato hasta que la sombra confunde a los zombis: la horda gira en círculos."
        ],
        perde: ["Los zombis arrancan la sombrilla y {A} huye con el palo en la mano: al refugio le queda un hueco por techo."],
        ferito: ["El viento le estampa la sombrilla en el costado a {A}: moretón gigante, pero la pliega y sigue suya."],
        male: ["{A} abre la sombrilla de un golpe seco y la horda acude: ahí termina el día de playa."]
      }
    },
    "Invernadero de vidrio a la vista": {
      notte: {
        ok: [
          "El vapor en los vidrios borra toda silueta: el invernadero parece una nube y {A} duerme entre tomates.",
          "{A} se tumba entre las hojas y corre las cortinas: desde el vidrio solo se ve verde."
        ],
        perde: ["El granizo rompe los vidrios del invernadero y {A} huye de la lluvia de esquirlas: quedó como colador."],
        ferito: ["{A} apoya la mano en un vidrio rajado del invernadero: un cortecito, pero el invernadero sigue en pie."],
        male: ["{A} enciende una lámpara para ver mejor: la luz se ve a tres calles y ahí acaba la cosecha."]
      },
      assedio: {
        ok: [
          "Los zombis solo ven hojas tras el vidrio empañado y pierden el interés: {A} riega los tomates.",
          "{A} lanza una maceta contra el lado del fondo y los zombis corren a ver: su lado queda intacto."
        ],
        perde: ["La horda revienta un costado del invernadero: {A} sale por el otro y dentro quedan zombis y hojas."],
        ferito: ["Un vidrio se suelta del marco y le roza el hombro a {A}: cortecito, pero el invernadero aguanta."],
        male: ["{A} abre de par en par la puerta del invernadero para airear: entra la horda y entre las plantas se queda."]
      }
    },
    "Cama elástica de jardín": {
      notte: {
        ok: [
          "{A} se acuesta en la cama elástica colgada entre dos árboles: los zombis pasan debajo sin mirar arriba.",
          "Las hojas tapan la cama elástica y {A} duerme entre ramas: desde abajo parece un nido."
        ],
        perde: ["El viento arranca la cama elástica de los árboles y se la lleva: {A} se queda con una cuerda en la mano."],
        ferito: ["{A} rebota mal en la cama elástica y cae de espaldas: golpazo, pero la lona sigue tensa."],
        male: ["{A} salta alto en la cama elástica para contar zombis y aterriza en medio: es su último salto."]
      },
      assedio: {
        ok: [
          "{A} está en la cama elástica entre las ramas y los zombis no pueden subir: solo gruñen. ¦ Columpio exclusivo.",
          "{A} sube la cama elástica con una polea y los zombis se quedan abajo mirando el vacío."
        ],
        perde: ["Los zombis agarran la lona y bajan la cama elástica de los árboles: {A} salta y huye sin ella."],
        ferito: ["Una cuerda de la cama elástica salta y le azota el hombro a {A}: arde, pero la cama sigue ahí."],
        male: ["{A} rebota con todas sus fuerzas por diversión. El rebote es un llamado, y el aterrizaje, en medio de ellos."]
      }
    },
    "Castillo inflable": {
      notte: {
        ok: [
          "{A} duerme dentro del castillo inflable entre colores de feria: a oscuras parece un montón cualquiera.",
          "{A} desinfla el castillo y se tapa con la lona: la gran masa de plástico parece una mancha en el pasto."
        ],
        perde: ["Una espina pincha el castillo inflable y se desinfla: {A} sale por un agujero y ya no vuelve a entrar."],
        ferito: ["{A} rebota mal dentro del castillo inflable y se tuerce la muñeca: duele, pero el castillo sigue en pie."],
        male: ["{A} enciende el compresor del castillo inflable y la horda contesta al motor: se acabó la fiesta."]
      },
      assedio: {
        ok: [
          "Los zombis se lanzan al castillo inflable y rebotan hacia atrás como pelotas: {A} los mira desde arriba.",
          "{A} lanza lejos un globo de colores: los zombis van a corretearlo y el castillo queda en paz."
        ],
        perde: ["Un clavo pincha el castillo inflable y el aire sale en un largo suspiro: {A} huye entre los pliegues."],
        ferito: ["El castillo inflable se desploma de golpe y {A} cae de espaldas: golpazo, pero aún queda aire."],
        male: ["{A} grita “¡Mi casa!” desde la torrecita y la horda acude: de allá arriba ya no se baja."]
      }
    },
    "Caja de refrigerador": {
      notte: {
        ok: [
          "{A} se mete en la caja del refrigerador y cierra las solapas: parece un cartón tirado cualquiera.",
          "La caja parece basura entre la basura: los zombis siguen de largo y {A} duerme sin mover un dedo."
        ],
        perde: ["La lluvia ablanda la caja del refrigerador, que se desploma en el pasto: {A} a buscar otro refugio."],
        ferito: ["{A} se acomoda en la caja y se pega el codo contra la esquina: moretón, pero la caja aguanta."],
        male: ["{A} estornuda dentro de la caja y la horda llega a abrir el paquete: fin del envío. ¦ Peor que un claxon."]
      },
      assedio: {
        ok: [
          "Los zombis olfatean la caja y se van: {A} aguanta la respiración dentro y se salva.",
          "Entre cien cajas en el patio, los zombis abren dos al azar, pero no la de {A}."
        ],
        perde: ["La horda pisotea la caja, que queda como rebanada de queso: {A} se escabulle."],
        ferito: ["Una solapa de la caja se cierra sobre la mano de {A}: cortecito de papel, pero la caja aguanta."],
        male: ["{A} enciende una linterna en la caja para leer: la horda ve el farolito y ahí se acaba el libro."]
      }
    },
    "Cárcel de máxima seguridad": {
      notte: {
        ok: [
          "{A} cierra las celdas una a una y duerme tras tres rejas. Los zombis sacuden barrotes hasta el alba. ¦ Nadie pide otra.",
          "{A} pasa la noche en el pabellón más aislado, con las rejas eléctricas zumbando. De fuera no entra nadie."
        ],
        perde: ["Una reja se traba abierta y los zombis invaden todo. {A} sale por atrás y la cárcel se pierde."],
        ferito: ["{A} se estampa el hombro contra una puerta blindada en el pasillo a oscuras. La cárcel aguanta, el moretón también."],
        male: ["{A} se queda fuera del pabellón con las llaves adentro. Llega la horda y ahí termina su noche."]
      },
      assedio: {
        ok: [
          "Los zombis empujan la reja principal, pero quedan otras dos. {A} mira desde la torre con un café.",
          "{A} activa los cerrojos de emergencia: se cierran los pasillos y la horda empuja en el patio. ¦ Menudo embotellamiento."
        ],
        perde: ["El generador se apaga y se abren todas las puertas. {A} sale por atrás y la cárcel queda para la horda."],
        ferito: ["Un brazo asoma por la reja y le araña la espalda a {A}. Después la reja se cierra."],
        male: ["{A} abre la celda equivocada buscando una linterna. Adentro espera una horda. ¦ Servicio a la habitación."]
      }
    },
    "Barco de carga mar adentro": {
      notte: {
        ok: [
          "{A} retira la pasarela y duerme en el camarote entre contenedores. El agua frena a todo el que no nade.",
          "El barco se mece suave y {A} duerme como en vacaciones. En la orilla los zombis no hallan puente. ¦ Cuatro estrellas."
        ],
        perde: ["El ancla cede de noche y el barco se va hacia el puerto. {A} salta a un bote y el barco se pierde."],
        ferito: ["{A} resbala en la cubierta mojada y se da un golpazo en las costillas. El barco sigue bien anclado."],
        male: ["Una ola arranca la escotilla y {A} acaba en el agua entre contenedores. El mar no devuelve nada. ¦ El mar es muy grande."]
      },
      assedio: {
        ok: [
          "Los zombis llegan al muelle y ahí se quedan. {A} los mira desde la cubierta con una taza en la mano.",
          "La horda mira desde el muelle el barco inalcanzable. {A} abre una lata y come en primera fila. ¦ Palco de honor."
        ],
        perde: ["La horda se apiña en el muelle y el barco choca con él. {A} corta las amarras y el mar se lo lleva."],
        ferito: ["{A} cae de una escalerilla al subir el ancla y se tuerce el tobillo. El barco se salva."],
        male: ["{A} baja al muelle a recuperar una caja. El muelle estaba más lleno de lo previsto. ¦ La caja sigue ahí."]
      }
    },
    "Silo de misiles abandonado": {
      tag: "p",
      notte: {
        ok: [
          "{A} cierra la escotilla de una tonelada y duerme bajo tierra. Arriba los zombis pasean sobre el cemento.",
          "El silo es un tubo de cemento en la nada y {A} duerme entre cuarenta metros de roca. Ni eco hay."
        ],
        perde: ["La escotilla se traba a medias y {A} tiene que huir escaleras arriba. El silo queda abandonado para siempre."],
        ferito: ["{A} baja la escalera de mano a oscuras y se salta dos peldaños. El silo aguantó, el tobillo no tanto."],
        male: ["{A} aprieta un botón al azar para encender la luz. Se abre la escotilla y baja una horda. ¦ Muy bien iluminada."]
      },
      assedio: {
        ok: [
          "Los zombis arañan la escotilla de una tonelada. {A} sube la escalera, se sienta y espera a que se aburran.",
          "La horda halla el silo pero no la puerta: parece una alcantarilla gigante. {A} ya está en el piso más bajo. ¦ ¿Y la entrada?"
        ],
        perde: ["Una falla deja abiertas las escotillas del silo. {A} tiene que salir por la emergencia: silo perdido."],
        ferito: ["Al bajar, {A} se da con la cabeza en un tubo. Chichón, pero el silo sigue seguro."],
        male: ["{A} sube a revisar las cámaras rotas y arriba está la horda: del silo ya no se baja. ¦ Rotas ellas, no los zombis."]
      }
    },
    "Submarino nuclear": {
      notte: {
        ok: [
          "{A} baja a trescientos metros y apaga todo. Las olas no traen zombis, solo silencio.",
          "El submarino se desliza en la oscuridad y {A} duerme en una litera tamaño cajón. Arriba solo hay mar."
        ],
        perde: ["Una vía de agua obliga a {A} a subir y dejar el submarino en un bote. El casco queda a flor de agua."],
        ferito: ["El submarino vira y {A} se estrella contra el borde de un mamparo. La nave está bien, la cabeza no."],
        male: ["{A} abre la escotilla para tomar aire. La horda salta adentro desde el muelle: última inmersión."]
      },
      assedio: {
        ok: [
          "Los zombis miran el agua desde el muelle. El submarino está veinte metros abajo, con {A} oyendo música.",
          "{A} sumerge el submarino bajo el muelle y espera con las luces apagadas. La horda sigue de largo. ¦ Nada que ver."
        ],
        perde: ["La horda arrastra un cable y traba la hélice. {A} sale por un costado y el submarino queda en el fondo."],
        ferito: ["{A} choca con una válvula en la inmersión de emergencia y se hace un buen tajo. El submarino, intacto."],
        male: ["{A} emerge a revisar el muelle, pero la horda esperaba sobre la escotilla. No verá el amanecer."]
      }
    },
    "Fortaleza voladora en dirigible": {
      notte: {
        ok: [
          "{A} amarra el dirigible a una torre alta y duerme sobre los techos. Abajo, los zombis miran el cielo.",
          "El dirigible se mece en la niebla y {A} duerme entre nubes. Nadie sabe trepar a una nube."
        ],
        perde: ["Una ráfaga rompe las cuerdas y el dirigible se va a la deriva. {A} baja en paracaídas y lo pierde."],
        ferito: ["{A} pisa mal en la pasarela y se da en las costillas contra la baranda. El dirigible aguanta."],
        male: ["{A} se asoma por la borda a ver la ciudad. El viento decide que es el momento. ¦ Qué vista."]
      },
      assedio: {
        ok: [
          "Los zombis se amontonan bajo el dirigible con los brazos en alto. Faltan cuarenta metros y {A} se ríe.",
          "{A} tira una escala de cuerda para subir las provisiones. La horda mira desde abajo y ahí se queda."
        ],
        perde: ["Una antena rasga el globo sobre la horda. {A} salta a un techo y el dirigible se va por su cuenta."],
        ferito: ["Una escala de cuerda le azota la espalda a {A}: moretón enorme. El dirigible sigue en su sitio."],
        male: ["{A} baja por la escala de cuerda por una caja. La escala termina en plena horda: fin del descenso."]
      }
    },
    "Hospital fortificado y sellado": {
      notte: {
        ok: [
          "{A} traba las puertas con camillas y duerme en el cuarto piso. El ascensor no sirve, los zombis tampoco.",
          "{A} se tumba en una cama de verdad por primera vez en semanas. Las puertas cortafuego hacen guardia."
        ],
        perde: ["Un cortocircuito incendia la planta baja y {A} sale por las escaleras. Hospital perdido."],
        ferito: ["{A} choca a oscuras con el carrito de las medicinas y se da fuerte en la rodilla. El hospital aguanta."],
        male: ["{A} entra al quirófano por una gasa y la horda ya está ahí. Su noche termina en la sala."]
      },
      assedio: {
        ok: [
          "La horda se agolpa en la entrada de urgencias. {A} mira desde arriba y las puertas automáticas no ceden.",
          "Los zombis tocan el vidrio blindado y {A} baja las persianas con un botón. Hospital cerrado. ¦ Horario reducido."
        ],
        perde: ["La planta baja cede: {A} sube hasta el techo y se descuelga por una cuerda. El hospital es de los zombis."],
        ferito: ["Una puerta se cierra de golpe sobre el brazo de {A}. Moretón, pero el hospital sigue sellado."],
        male: ["{A} baja a buscar una enfermería y se topa con la horda en el pasillo. El hospital tiene un paciente menos."]
      }
    },
    "Ciudadela subterránea": {
      notte: {
        ok: [
          "{A} cierra las rejas de tres niveles y duerme veinte metros bajo tierra. Arriba, pasos lejanos.",
          "La ciudadela es fresca, callada y oscura: {A} enciende una lámpara y duerme toda la noche."
        ],
        perde: ["Un derrumbe tapa el nivel más bajo y {A} corre a la salida de emergencia. La ciudadela queda sepultada."],
        ferito: ["{A} tropieza con un tubo en el pasillo oscuro y se raspa un codo. Las galerías son seguras."],
        male: ["{A} busca agua en los túneles. El túnel se divide y del lado malo está la horda: de ahí no se vuelve."]
      },
      assedio: {
        ok: [
          "Los zombis bajan la rampa hasta la primera reja y ahí se quedan. {A} echa el cerrojo y se va a cenar.",
          "Los pasos arriba suenan cada vez más, pero {A} ya cerró tres niveles. No hallan la entrada. ¦ Sin mapa."
        ],
        perde: ["La horda halla una galería conectada y {A} vuela las escaleras a sus espaldas. Ciudadela perdida."],
        ferito: ["Un tubo cae del techo y le da a {A} en el hombro. Hay moretón, y sigue habiendo ciudadela."],
        male: ["{A} abre la última reja para echar un vistazo. La horda ya estaba enfrente: un habitante menos."]
      }
    },
    "Base aeroespacial cerrada": {
      notte: {
        ok: [
          "{A} traba las puertas de control con un código hallado de casualidad. Fuera crece la hierba, dentro se duerme.",
          "La base tiene un perímetro enorme: {A} le da una vuelta y se duerme. La cerca hace guardia."
        ],
        perde: ["Una chispa quema el tablero eléctrico y se abren las puertas. {A} deja la base en un auto eléctrico."],
        ferito: ["{A} se cae de la escalerilla de un hangar buscando mantas. El hangar quedó mejor que la espalda."],
        male: ["{A} se mete al simulador a descansar. El simulador se enciende y atrae a la horda: fin de la noche. ¦ Aterrizaje fallido."]
      },
      assedio: {
        ok: [
          "La horda se estrella contra la cerca eléctrica, de uno en uno. {A} mira desde la ventana de control.",
          "Los zombis rodean la base sin hallar entrada. {A} apaga los focos y los deja dar vueltas. ¦ Sin visitas."
        ],
        perde: ["La cerca cede y {A} escapa en un auto eléctrico. Ahora la base es toda de la horda."],
        ferito: ["Un cable se suelta y le azota el brazo a {A}. Duele, pero la base sigue cerrada."],
        male: ["{A} enciende una bengala de señales en la pista. La horda la ve y ahí termina su carrera."]
      }
    },
    "Torre de control": {
      notte: {
        ok: [
          "{A} sube la escalera de caracol y cierra la trampilla. Arriba hay un sofá y un panorama gratis.",
          "Desde la torre {A} ve toda la pista bajo la luna. Los zombis dan vueltas y no hallan la escalera."
        ],
        perde: ["Un vidrio de la cabina estalla con el viento y {A} tiene que bajar ya. Torre abandonada."],
        ferito: ["{A} sube corriendo la escalera y se pega en la rodilla con un peldaño de hierro. La torre aguanta."],
        male: ["{A} se asoma al balcón para sacar una foto. El balcón cede. ¦ Gran perspectiva."]
      },
      assedio: {
        ok: [
          "Los zombis empujan la puerta al pie de la escalera, pero la trampilla de arriba está cerrada. {A} mira la pista.",
          "La horda no sabe de escaleras y {A} aprovecha para comer. La de caracol es la pesadilla del que se tambalea."
        ],
        perde: ["Un incendio empieza abajo y {A} se descuelga del balcón por una cuerda. La torre arde."],
        ferito: ["{A} resbala en el piso encerado de la cabina y se golpea la espalda. La torre ni se inmuta."],
        male: ["{A} baja por la mochila que dejó al pie de la escalera. Abajo está la horda: ya no sube."]
      }
    },
    "Embajada blindada": {
      notte: {
        ok: [
          "{A} se encierra en la sala de juntas blindada y duerme sobre la mesa de tratados. Sueño neutral.",
          "Los vidrios antibalas aguantan y {A} pasa la noche bajo una bandera desconocida. Nadie viene a desalojar."
        ],
        perde: ["Un bote de humo automático llena los pasillos y {A} sale por la ventana. La embajada queda sellada."],
        ferito: ["{A} se cae de un sillón antiguo intentando dormir. El moretón es diplomático."],
        male: ["{A} le abre el portón a un señor con maletín: detrás venía la horda. Fin de la noche en la embajada."]
      },
      assedio: {
        ok: [
          "La horda empuja el portón y {A} ni respira. El alambre de púas no se salta, ni estando muerto.",
          "Los zombis buscan entrada y solo hallan muro y alambre. {A} toma té en el techo. ¦ Visa vencida."
        ],
        perde: ["El portón cede al empujón colectivo. {A} sale por la puerta de servicio y adiós embajada."],
        ferito: ["Una esquirla de vidrio blindado le roza el brazo a {A}. El vidrio aguantó, la piel no."],
        male: ["{A} sale al jardín a regar las rosas. Las rosas tendrán abono nuevo."]
      }
    },
    "Casa rodante blindada": {
      tag: "p",
      notte: {
        ok: [
          "{A} estaciona la casa rodante entre dos silos y corre las cortinas. La chapa reforzada aguanta.",
          "La casa rodante se mece un poco, pero la chapa resiste. {A} duerme en la litera con las botas puestas."
        ],
        perde: ["El motor se ahoga y {A} tiene que abandonar la casa rodante en plena calle. Ahí se queda."],
        ferito: ["{A} se da en el codo con el lavabito al darse la vuelta en sueños. La casa rodante, ni un rasguño."],
        male: ["{A} baja a buscar un baño de verdad y se topa con la horda haciendo fila. La casa rodante queda vacía."]
      },
      assedio: {
        ok: [
          "Los zombis arañan la chapa y {A} no dice ni pío. Arañan por horas, pero el blindaje aguanta.",
          "La horda rodea la casa rodante y la sacude, pero la chapa aguanta. {A} espera en silencio. ¦ Próxima parada."
        ],
        perde: ["Una rueda revienta con el empuje de la horda y {A} huye a pie. La casa rodante queda rodeada."],
        ferito: ["Una ventanilla blindada se raja y una esquirla le da a {A} en la muñeca. La casa rodante aguanta."],
        male: ["{A} abre la puerta para ver si queda alguien. Quedaba la horda entera: su carrera acaba en el estribo."]
      }
    },
    "Escuela secundaria": {
      notte: {
        ok: [
          "{A} se atrinchera en el gimnasio con pupitres y duerme en las colchonetas. Ni timbre ni zombis.",
          "En la biblioteca callada, {A} traba la puerta con un armario. Aquí al menos nadie pide la tarea."
        ],
        perde: ["La puerta cortafuego cede y {A} huye por el patio. Escuela perdida."],
        ferito: ["{A} resbala en el piso encerado y se pega el codo con un pupitre. Adiós examen."],
        male: ["{A} entra al auditorio por una silla. Ya estaba lleno de zombis y de ahí no se sale. ¦ Primera fila."]
      },
      assedio: {
        ok: [
          "{A} arrima pupitres contra el portón y sube al techo. La horda golpea la madera hasta aburrirse.",
          "Los zombis llenan el patio como en el último día de clases. {A} mira desde el tercer piso. ¦ Recreo."
        ],
        perde: ["El portón cede y la horda invade los pasillos. {A} escapa por la ventana y la escuela se pierde."],
        ferito: ["{A} se cae de la escalera de incendios y se raspa la rodilla. Suspenso en gimnasia, pero la escuela se salva."],
        male: ["{A} baja al aula por la mochila. La horda estaba pasando lista, y de esa clase no se sale."]
      }
    },
    "Estadio de fútbol": {
      tag: "r",
      notte: {
        ok: [
          "{A} duerme en los vestuarios con llave. La cancha vacía hace eco, pero nadie responde.",
          "En el césped bajo la luna, {A} tiende un saco de dormir en el banquillo. Las gradas vacías no molestan."
        ],
        perde: ["Un cortocircuito enciende los reflectores y atrae a media ciudad. {A} deja el estadio y no vuelve."],
        ferito: ["{A} resbala en el césped mojado dando la vuelta a la cancha y se tuerce la muñeca. El estadio sigue suyo."],
        male: ["{A} enciende el marcador para ver la hora. El ruido llena las gradas de zombis. ¦ Lleno total."]
      },
      assedio: {
        ok: [
          "La horda llena las gradas como en una final. {A} cierra las rejas de los túneles y mira desde el palco.",
          "Los zombis corren por la cancha buscando una salida. {A} apaga las luces y deja que choquen. ¦ Pitido final."
        ],
        perde: ["Las rejas ceden con el empuje del gentío. {A} sale por una puerta de servicio y adiós estadio."],
        ferito: ["{A} salta una valla y cae mal en el césped. El tobillo queda fuera de juego, el estadio no."],
        male: ["{A} entra a la cancha por un balón de recuerdo. La tribuna ya estaba llena: de ahí no se sale. ¦ Penalti."]
      }
    },
    "Universidad con campus": {
      notte: {
        ok: [
          "{A} se encierra en la facultad de química con un pizarrón contra la puerta. El campus, mudo como un examen.",
          "Entre los dormitorios desiertos {A} elige la cama con mejor vista. Nadie toca, ni el conserje."
        ],
        perde: ["Un incendio en el laboratorio destruye el ala norte y {A} huye por el jardín. Campus perdido."],
        ferito: ["{A} se estrella con la puerta de vidrio de una biblioteca que creyó abierta. Duele, pero el campus sigue en pie."],
        male: ["{A} entra al aula magna por mantas. Era la clase de la horda: de ahí no sale nadie. ¦ Presentes."]
      },
      assedio: {
        ok: [
          "La horda vaga por el jardín del campus. {A} cierra el portón de la rectoría y mira desde arriba.",
          "Los zombis entran a los pasillos, pero cada puerta pide tarjeta. {A} los ve por la ventana. ¦ Acceso denegado."
        ],
        perde: ["La horda halla una puerta abierta e invade la rectoría. {A} sale por atrás y el campus es de la horda."],
        ferito: ["{A} se cae de una escalera de la biblioteca sobre las revistas. La espalda protesta, el campus se salva."],
        male: ["{A} cruza el jardín para llegar al aula magna. Los zombis la habían reservado antes. ¦ Toca repetir curso."]
      }
    },
    "Complejo turístico cercado": {
      notte: {
        ok: [
          "{A} se acuesta en un bungaló con la puerta trabada y el aire apagado. La cerca cumple.",
          "El complejo está mudo y {A} eligió el bungaló más lejos de la entrada. Vacaciones sin animadores."
        ],
        perde: ["Un poste de la cerca cede de noche y {A} se sube a un bote de pedales. El complejo está invadido."],
        ferito: ["{A} pisa una raqueta de tenis a oscuras y se da en la muñeca con la tumbona. El complejo está seguro."],
        male: ["{A} va a la recepción por las llaves de un bungaló. Tras el mostrador estaba la horda: salida inmediata."]
      },
      assedio: {
        ok: [
          "Los zombis se apiñan contra la cerca. {A} toma algo junto a la piscina y se hace que no los ve.",
          "{A} cierra los candados y sube a la torre de la piscina. La horda, sin bufé. ¦ Todo incluido."
        ],
        perde: ["La cerca cede y la horda se mete en los bungalós. {A} huye en canoa y adiós complejo."],
        ferito: ["{A} rueda por las escaleras del tobogán acuático y se da un buen golpe. El complejo aguanta."],
        male: ["{A} baja a ver qué música suena en la discoteca. En la pista baila la horda y ahí termina la fiesta."]
      }
    },
    "Almacén industrial": {
      notte: {
        ok: [
          "{A} arma un fortín con tarimas de agua y cajas. El almacén huele a cartón y a paz.",
          "{A} trepa a un estante de seis metros y se duerme entre las tarimas. El que quiera subir, adelante."
        ],
        perde: ["Una carretilla elevadora vuelca y tapa la salida. {A} sale por el montacargas y adiós almacén."],
        ferito: ["{A} se da con la cabeza en una viga baja buscando una manta. El almacén sigue en pie."],
        male: ["{A} mueve una pila de cajas para hacer sitio. Detrás estaba la horda: de las cajas ya no se sale."]
      },
      assedio: {
        ok: [
          "La horda halla la cortina bajada y aporrea el metal. {A} del otro lado cuenta latas de frijoles.",
          "Los zombis se pierden entre pasillos largos e idénticos. {A} los mira desde un estante. ¦ Sección equivocada."
        ],
        perde: ["La cortina cede y un alud de tarimas aplasta la entrada. {A} huye por el techo: almacén perdido."],
        ferito: ["Una caja cae de un estante y le da a {A} en el hombro. El hombro protesta, el almacén no."],
        male: ["{A} entra a la cámara frigorífica por algo de tomar. De esa cámara nunca ha salido nadie."]
      }
    },
    "Mansión del alcalde": {
      notte: {
        ok: [
          "{A} cierra el portón eléctrico y duerme en la cama del alcalde. El parque hace de foso.",
          "{A} elige la recámara con vista al jardín y echa tres cerrojos. El alcalde no pone objeciones."
        ],
        perde: ["La lámpara de araña del salón cae y provoca un incendio. {A} huye por el garaje: mansión perdida."],
        ferito: ["{A} resbala en el parqué encerado y se pega en el costado con una consola. La mansión aguanta."],
        male: ["{A} baja a la bodega a escoger una botella. Allá abajo esperaba la horda: no se sube. ¦ Mala cosecha."]
      },
      assedio: {
        ok: [
          "Los zombis empujan el portón sin poder entrar. {A} brinda en el balcón con el vino del alcalde.",
          "La horda se pierde en el laberinto de setos. {A} cierra los ventanales y mira desde arriba. ¦ Sin propina."
        ],
        perde: ["Un auto derriba el portón y la horda inunda el parque. {A} deja la mansión por el invernadero."],
        ferito: ["{A} rueda por la escalera de mármol al huir y se lastima la muñeca. La mansión sigue en pie."],
        male: ["{A} sale al jardín a cerrar un último portón. La horda esperaba entre los setos: ya no se vuelve a entrar."]
      }
    },
    "Estación de metro": {
      notte: {
        ok: [
          "{A} duerme en un banco del andén con los torniquetes trabados. El último tren pasó hace mucho.",
          "La estación es un tubo de cemento y {A} se queda en el segundo nivel bajo tierra. Hay torniquetes de guardia."
        ],
        perde: ["El túnel se inunda de agua negra y {A} abandona la estación. No vuelve nunca más."],
        ferito: ["{A} cae a las vías buscando la luz y se tuerce la rodilla. La estación aguanta."],
        male: ["{A} se asoma a ver un tren que llega. Venía cargado de zombis y ahí termina el viaje."]
      },
      assedio: {
        ok: [
          "Los zombis bajan las escaleras mecánicas apagadas y topan con rejas. {A} mira desde el entrepiso.",
          "La horda empuja los torniquetes. {A} baja la cortina metálica. Nadie trae boleto. ¦ Multa."
        ],
        perde: ["La horda llega por las vías del túnel y {A} sube a la salida. Estación perdida."],
        ferito: ["Un letrero metálico se cae y le da a {A} en el brazo. La estación aguanta, el hueso no tanto."],
        male: ["{A} baja a revisar el último andén. La terminal estaba repleta de zombis: de ahí no se regresa."]
      }
    },
    "Refugio de montaña abarrotado": {
      tag: "r",
      notte: {
        ok: [
          "{A} se hace un rincón junto a la estufa en el refugio lleno. Con tanto barullo nadie nota sus ronquidos.",
          "{A} duerme en el banco mientras la nieve tapa los senderos. El refugio cruje pero sigue en pie."
        ],
        perde: ["Un alud aplasta el techo y {A} baja al valle a toda prisa. El refugio queda sepultado."],
        ferito: ["{A} resbala en la nieve helada junto a la puerta y cae mal sobre el codo. El refugio aguanta."],
        male: ["{A} sale con linterna a buscar leña. La luz atrae a la horda y del bosque no se vuelve. ¦ Se acabó la leña."]
      },
      assedio: {
        ok: [
          "La horda sube el sendero, pero la nieve la frena. {A} vigila desde la ventana, con la estufa crepitando.",
          "Los zombis suben penando la cuesta y {A} los mira como de excursión. La puerta tiene tres trancas. ¦ Última curva."
        ],
        perde: ["El peso de la nieve hunde el techo y {A} huye por el bosque. Refugio perdido."],
        ferito: ["{A} se cae en el pedregal frente al refugio y se raspa una mano. El refugio aguanta."],
        male: ["{A} sale a llamar a los otros montañistas. Del bosque llegan pasos arrastrados: eran zombis y no se vuelve."]
      }
    },
    "Casa del árbol": {
      tag: "s",
      notte: {
        ok: [
          "{A} sube la escala de cuerda y calla entre las hojas. Abajo, los zombis no alzan la cabeza.",
          "A oscuras, la casa del árbol es una sombra entre ramas. {A} duerme en las tablas, sin hacer ruido."
        ],
        perde: ["Una rama cede de noche y la casa se desploma. {A} se agarra al tronco y se queda sin casa."],
        ferito: ["{A} pisa mal en la escala de cuerda y se golpea la rodilla. La casa sigue en la rama."],
        male: ["{A} se asoma a ver las estrellas y la barandilla cede. Abajo está la horda y ahí acaba la noche. ¦ Vuelo corto."]
      },
      assedio: {
        ok: [
          "Los zombis olfatean el tronco pero no miran arriba. {A} tira un zapato lejos y los ve correr.",
          "{A} recoge la escala de cuerda y cubre el techo con una lona verde. La horda rodea el árbol y se va."
        ],
        perde: ["Los zombis sacuden el árbol hasta que la casa se suelta. {A} salta a una rama vecina: casa perdida."],
        ferito: ["{A} resbala recogiendo la escala de cuerda y se golpea la espalda. La casa ni se mueve."],
        male: ["{A} tose mientras los zombis pasan abajo. Alzan la vista, sacuden el árbol y de la rama se cae."]
      }
    },
    "Carpa de jardín": {
      notte: {
        ok: [
          "{A} apaga la lámpara y se tiende bajo la lona de la carpa. La oscuridad y las mesitas camuflan.",
          "Los zombis pasan junto a la carpa sin detenerse. {A} aguanta la respiración: parece un mueble abandonado."
        ],
        perde: ["Una ráfaga arranca la lona y la carpa vuela con el vecino. {A} se queda sin techo."],
        ferito: ["{A} tropieza a oscuras con una estaca y se tuerce el tobillo. La carpa se tambalea pero sigue."],
        male: ["{A} enciende un fósforo para ver. La lona arde y llega la horda: se acabó. ¦ Fogata."]
      },
      assedio: {
        ok: [
          "{A} tira una botella de vidrio al otro lado del seto. La horda corre a ver y se olvida de la carpa.",
          "{A} cierra las lonas de la carpa y se hace pasar por mantel de flores. Los zombis se alejan. ¦ Pícnic."
        ],
        perde: ["La horda tropieza con los tensores y la carpa se desploma. {A} se escabulle entre las plantas y no la vuelve a ver."],
        ferito: ["Un tubo de la carpa cae sobre el brazo de {A} al agacharse. Moretón garantizado."],
        male: ["{A} va a acomodar la lona que se mueve. Se movía porque detrás estaba la horda: de ahí no se vuelve."]
      }
    },
    "Casita del perro": {
      notte: {
        ok: [
          "{A} se mete en la casita del perro, demasiado chica para llamar la atención. Menos mal que no ladra.",
          "Los zombis pasan ante la casita sin mirar dentro. {A} respira bajito entre un plato y un hueso."
        ],
        perde: ["La casita del perro se le atasca en los hombros a {A} y hay que romperla para salir. Quedan las tablas."],
        ferito: ["{A} sale con prisa de la casita y se da con la cabeza en el techo bajo. El refugio queda entero."],
        male: ["{A} gruñe de broma desde la casita. La horda acude y ahí termina la velada. ¦ Gran imitación."]
      },
      assedio: {
        ok: [
          "{A} se enrosca en la casita y cuelga una manta peluda en la puerta. Los zombis huelen a perro y siguen.",
          "Un zombi mira en la casita y ve un plato vacío. {A} baja la vista y contiene el aliento."
        ],
        perde: ["Una patada de la horda manda la casita a la zanja. {A} huye a gatas y el refugio se pierde."],
        ferito: ["{A} se raspa un codo al salir de una casita demasiado estrecha. El refugio aún tiene techo."],
        male: ["{A} asoma la cabeza para ver si hay paso. Ante su hocico hay una horda, nada amistosa."]
      }
    },
    "Fuerte de cojines": {
      notte: {
        ok: [
          "{A} se entierra en un fuerte de cojines y mantas. La horda busca carne y halla un sofá.",
          "{A} arma un túnel de cojines hasta la chimenea. Dentro hace calor y los zombis pasan sin sospechar nada."
        ],
        perde: ["Una vela le prende fuego a un cojín y el fuerte arde en diez segundos. {A} se lanza fuera."],
        ferito: ["{A} se cae de una torre de cojines demasiado alta y se tuerce la muñeca. El fuerte aguanta apenas."],
        male: ["Un último cojín encima y el fuerte se viene abajo con estrépito. Llega la horda y {A} ya no se levanta."]
      },
      assedio: {
        ok: [
          "La horda pasa sobre el fuerte sin notar que hay alguien debajo. {A} se hace pasar por cojín.",
          "Los zombis pisan el fuerte y no sienten nada vivo. Abajo, entre plumas, {A} sonríe. ¦ Comodidad total."
        ],
        perde: ["La horda arranca los cojines y los lanza lejos. {A} se arrastra bajo una manta y adiós fuerte."],
        ferito: ["Una patada de la horda le da a {A} en el costado a través de los cojines. Duele, pero el fuerte aguanta."],
        male: ["{A} se asoma a ver si ya se fueron. Una cara gris está justo ahí esperando."]
      }
    },
    "Choza de chapa": {
      tag: "r",
      notte: {
        ok: [
          "{A} cierra la puerta de chapa y duerme en el suelo. Cada gota suena enorme, pero no hay nadie cerca.",
          "En la choza hace frío, pero nadie mira un montón de chatarra. {A} duerme entre tablas con capucha."
        ],
        perde: ["Una ráfaga arranca el techo de chapa con ruido de trueno. {A} se queda sin refugio."],
        ferito: ["{A} se corta un dedo a oscuras con un borde de chapa oxidada. La choza aguanta."],
        male: ["{A} mueve una chapa para arreglar el techo. El estrépito llama a la horda y la obra no se termina."]
      },
      assedio: {
        ok: [
          "Con una cuerda, {A} tira una chapa a la calle y la hace retumbar. La horda corre tras el ruido.",
          "Los zombis golpean la chapa, pero {A} espera en silencio. La choza parece pura chatarra."
        ],
        perde: ["Las chapas ceden a empujones y {A} sale por atrás. La choza se desploma y no queda nada."],
        ferito: ["Una chapa se suelta y le roza el brazo a {A}. El corte es largo, pero la choza sigue ahí."],
        male: ["{A} le pega a la chapa para espantar un gato. El estrépito llama a la horda y el refugio queda vacío."]
      }
    },
    "Autolavado abandonado": {
      notte: {
        ok: [
          "{A} se mete en el túnel del autolavado y traba los rodillos con una silla. Para los zombis es un túnel oscuro.",
          "{A} duerme en la oficina del autolavado entre alfombrillas. Nadie viene a pedir una ficha."
        ],
        perde: ["Revienta un tubo e inunda el autolavado. {A} sale nadando entre espuma y rodillos: el refugio es un lago."],
        ferito: ["{A} resbala en un charco de jabón y se pega en el costado. El autolavado nunca estuvo tan limpio."],
        male: ["{A} aprieta un botón para encender la luz. Arranca el lavado con todo su ruido: llega la horda. ¦ Lavado completo."]
      },
      assedio: {
        ok: [
          "{A} echa a andar los rodillos y sale por el otro lado. La horda entra al túnel y se atasca en los cepillos.",
          "Los zombis vagan entre bombas y mangueras. {A} los mira por una ventanita, a ver cuándo acaban. ¦ Sin fichas."
        ],
        perde: ["El portón corredizo se traba abierto y entra la horda. {A} huye por atrás y el refugio se pierde."],
        ferito: ["{A} resbala con un cepillo mojado y se raspa una rodilla. El autolavado sigue en pie."],
        male: ["{A} entra al túnel de lavado y del otro lado está la horda: por esa salida no se sale. ¦ Prelavado incluido."]
      }
    },
    "Rotonda de tráfico": {
      notte: {
        ok: [
          "{A} se tiende en el jardín del centro de la rotonda, entre el pasto alto. Todos pasan, nadie mira dentro.",
          "La rotonda parece el sitio menos habitable del mundo y por eso funciona. {A} duerme bajo una palmera falsa."
        ],
        perde: ["Un camión se vuelca en la rotonda y {A} tiene que huir. El jardín arde junto con el camión."],
        ferito: ["{A} tropieza con el borde al cruzar y se tuerce el tobillo. El jardín de la rotonda sigue igual."],
        male: ["{A} enciende una fogata en la rotonda. Se ve desde cada calle y la horda llega en masa. ¦ Letrero luminoso."]
      },
      assedio: {
        ok: [
          "Los zombis giran por la rotonda como autos sin rumbo. {A} se queda en el centro y los deja dar vueltas.",
          "La horda da vueltas, salida tras salida, y jamás entra al centro de la rotonda. {A} disfruta. ¦ Tome la tercera salida."
        ],
        perde: ["Un auto desbocado arrasa el jardín. {A} salta la barrera y la rotonda ya no es suya."],
        ferito: ["{A} cae a la cuneta al intentar cruzar y se raspa las manos. La rotonda sigue como estaba."],
        male: ["{A} intenta cruzar la calle con calma. En el paso peatonal está la horda: no llega al otro lado. ¦ Prohibido cruzar."]
      }
    },
    "Hoyo en la arena": {
      tag: "s",
      notte: {
        ok: [
          "{A} se entierra en un hoyo en la playa y se cubre de arena hasta la nariz. Las olas borran las huellas.",
          "A oscuras {A} cava un hoyo y se acuesta dentro. Los zombis pasan por la orilla sin mirar abajo."
        ],
        perde: ["La marea alta llena el hoyo de agua y {A} tiene que huir. El hoyo queda sumergido."],
        ferito: ["{A} se cae en el hoyo mientras lo cava y se tuerce la muñeca. La arena es blanda, pero no tanto."],
        male: ["La marea llena el hoyo en pleno sueño y {A} no verá el amanecer. ¦ El mar recupera su playa."]
      },
      assedio: {
        ok: [
          "{A} se cubre de arena y algas y deja de respirar. La horda camina encima sin notarlo. ¦ Salvavidas libre hoy.",
          "Los zombis pasan por la orilla olfateando el viento. Bajo la arena, {A} no dice ni pío."
        ],
        perde: ["El peso de la horda derrumba el hoyo y {A} huye hacia las dunas. El hoyo ya no existe."],
        ferito: ["Un pie zombi se hunde en la arena y le aplasta la pierna a {A}. Menudo moretón."],
        male: ["Un zombi en la orilla ve asomar de la arena la cabeza de {A}: se acabó."]
      }
    },
    "Parque infantil con tobogán": {
      notte: {
        ok: [
          "{A} se esconde bajo la plataforma del tobogán, tras el tubo de plástico. Los zombis solo ven oscuridad.",
          "{A} duerme en el túnel de plástico del parque. Los zombis no suben escaleritas ni miran en el tubo."
        ],
        perde: ["El peso de {A} hunde el viejo tobogán y el parque retumba. Refugio perdido."],
        ferito: ["{A} resbala del túnel de plástico y se da de espaldas en la arena. El tobogán sigue entero."],
        male: ["{A} se mece en el columpio para descansar. El chirrido llama a la horda y ahí acaba la vuelta. ¦ La última."]
      },
      assedio: {
        ok: [
          "{A} baja por el tobogán y desaparece en el túnel mientras los zombis suben la escalera. Acaban en el suelo.",
          "Los zombis intentan subir el tobogán al revés y se caen. {A} los mira desde la torrecita. ¦ Directo al suelo."
        ],
        perde: ["La horda tira la torrecita de un empujón. {A} huye por la reja del parque y no queda nada."],
        ferito: ["{A} baja mal por el tobogán y cae de costado. El parque sigue suyo, aunque el moretón es enorme."],
        male: ["{A} sube a lo alto del tobogán a echar un ojo. Arriba ya hacía fila la horda: es la última bajada."]
      }
    },
    "Autobús escolar amarillo": {
      tag: "p",
      fuga: {
        ok: [
          "{A} mete primera y hace zigzaguear el autobús escolar entre los autos, dejando atrás a los zombis. ¦ Última parada: lejos.",
          "{A} pisa a fondo el autobús escolar y los zombis de la calle salen volando como bolos."
        ],
        perde: ["El autobús amarillo se planta en una zanja. {A} lo abandona ahí y sigue a pie."],
        ferito: ["Un frenazo estampa a {A} contra el volante, pero el autobús vuelve a arrancar."],
        male: ["El autobús pesa demasiado para la bajada y no frena a tiempo: para {A} aquí termina el recorrido."]
      }
    },
    "Patines en camino de tierra": {
      fuga: {
        ok: [
          "{A} encuentra un tramo de asfalto liso y se desliza con los patines mientras los zombis miran a otro lado.",
          "{A} se agarra de una camioneta abandonada que rueda cuesta abajo y se deja remolcar en patines. ¦ Autostop sobre ruedas."
        ],
        perde: ["A los patines se les suelta una rueda en la tierra. {A} los deja y huye en calcetines."],
        ferito: ["{A} se cae con los patines y se pela las rodillas, pero se levanta a tiempo."],
        male: ["Una rueda se traba con una piedra y {A} se va al suelo. Los zombis, encantados. ¦ Para {A} se acabó."]
      }
    },
    "Todoterreno blindado": {
      tag: "r",
      fuga: {
        ok: [
          "{A} revienta el atasco de autos abandonados con el todoterreno y deja a la horda mascando polvo.",
          "El todoterreno salta la zanja con {A} a bordo y aterriza al otro lado, con la carrocería abollada. ¦ El motor se oye hasta el lago."
        ],
        perde: ["El todoterreno de {A} se hunde en el barro hasta los ejes y ahí se queda: toca seguir a pie."],
        ferito: ["{A} frena sobre hielo, la puerta pega un golpe y el hombro duele horrores. El todoterreno aguanta."],
        male: ["El todoterreno se queda seco en la plaza y las puertas ceden: para {A} aquí se acaba la carretera."]
      }
    },
    "Lancha rápida": {
      tag: "r",
      fuga: {
        ok: [
          "{A} acelera la lancha río abajo y deja a los zombis mirando la estela desde la orilla.",
          "El motor de la lancha ruge y {A} cruza el lago antes que la horda. ¦ El rugido avisó a medio lago."
        ],
        perde: ["{A} estrella la lancha contra un poste escondido: adiós hélice, a nadar hasta la orilla. La lancha se hunde."],
        ferito: ["{A} gira demasiado cerrado y se clava el tablero en la rodilla. La lancha sigue como si nada."],
        male: ["La lancha de {A} encalla bajo un puente y los zombis se dejan caer uno tras otro. Fuera del juego."]
      }
    },
    "Camión de caudales": {
      tag: "p",
      fuga: {
        ok: [
          "{A} pisa a fondo y el camión de caudales atraviesa la barricada de zombis como si fuera mantequilla.",
          "La chapa del camión de caudales aguanta cada manotazo y {A} conduce derecho al puente. ¦ Por fin un empleo blindado."
        ],
        perde: ["El camión de {A} queda encajado entre dos tráileres atravesados. Todos abajo, a correr, y el camión ahí."],
        ferito: ["Frenazo: {A} se lleva el cinturón en pleno pecho y un buen moretón. El camión sigue siendo suyo."],
        male: ["La puerta del camión de caudales se abre para cargar víveres y detrás está la horda: {A} no sale de esta."]
      }
    },
    "Avión de carga militar": {
      tag: "rp",
      fuga: {
        ok: [
          "{A} despega en el avión de carga desde la pista invadida y deja a los zombis diciendo adiós con los brazos.",
          "Las turbinas barren la horda de la pista y {A} despega las ruedas justo a tiempo. ¦ Ruido para despertar un continente."
        ],
        perde: ["{A} aterriza en un campo y deja ahí el avión, con el tren de aterrizaje doblado. Desde aquí, a pie."],
        ferito: ["Aterrizaje duro: {A} se estampa la cabeza contra el panel. El avión, por milagro, está entero."],
        male: ["El tanque del avión se vacía a media pista y la horda llega a la cabina: {A} ya no despega."]
      }
    },
    "Barco rompehielos": {
      tag: "p",
      fuga: {
        ok: [
          "El rompehielos abre el mar helado y {A} zarpa mar adentro sin que un solo zombi logre subir.",
          "{A} hace girar el rompehielos sobre sí mismo y la horda del muelle cae al agua fila tras fila. ¦ ¡Al agua, patos!"
        ],
        perde: ["El rompehielos de {A} se clava en el hielo y no se mueve más. Bajan el bote y el barco se queda ahí."],
        ferito: ["{A} resbala en la cubierta helada y se tuerce la muñeca. El rompehielos sigue igual."],
        male: ["El barco vira con una lentitud histórica, choca con el muelle y la horda salta a bordo: {A} queda fuera."]
      }
    },
    "Camión cisterna lleno": {
      tag: "rp",
      fuga: {
        ok: [
          "{A} embiste la barricada de zombis con el camión cisterna y el parachoques la barre: camino libre.",
          "El camión cisterna retumba por todo el valle, pero {A} ya está lejos cuando llega la horda. ¦ Buen cardio para zombis."
        ],
        perde: ["{A} abandona en un túnel el camión cisterna con el tanque goteando: quedarse es demasiado riesgo."],
        ferito: ["Salta una manguera y el combustible le baña la mano a {A}: arde que da gusto. El camión aguanta."],
        male: ["Una chispa, un bum: una bola de fuego se traga el camión cisterna. Para {A} la fuga acaba ahí."]
      }
    },
    "Róver de exploración espacial": {
      tag: "p",
      fuga: {
        ok: [
          "{A} conduce el róver entre los cráteres de una cantera y los zombis se quedan atrás, hundidos en la grava.",
          "Seis ruedas independientes: el róver de {A} trepa el muro caído y baja por el otro lado. ¦ Marte nunca estuvo tan cerca."
        ],
        perde: ["El róver de {A} se queda sin batería en medio de un campo. Toca abandonarlo y seguir a pie."],
        ferito: ["En un bache, {A} se da con el casco contra el techo del róver. Duele la cabeza, pero el róver anda."],
        male: ["El róver de {A} se clava en un hoyo y la horda no tarda nada: fin del juego."]
      }
    },
    "Submarino de bolsillo": {
      tag: "s",
      fuga: {
        ok: [
          "{A} se mete en el submarino de bolsillo y se escurre bajo el agua mientras la horda mira las burbujas.",
          "El submarino de {A} pasa calladito bajo el muelle lleno de zombis. ¦ Ni una burbuja fuera de lugar."
        ],
        perde: ["{A} sale a flote, pero la hélice del submarino se enreda en una red. Ahí se queda, en el fondo."],
        ferito: ["Al sumergirse, {A} se golpea el codo con una palanca. El submarino ni se entera."],
        male: ["El submarino de {A} pierde presión en un túnel inundado: se acaba el aire, y con él el viaje."]
      }
    },
    "Blindado antidisturbios": {
      tag: "rp",
      fuga: {
        ok: [
          "{A} lanza el blindado por el callejón: los zombis rebotan en las placas de acero y se abre el camino.",
          "El blindado de {A} esquiva los autos mal estacionados y pasa por donde nadie se atrevía. ¦ La sirena llega antes."
        ],
        perde: ["{A} choca contra un muro y el blindado se parte en dos: toca bajarse y dejarlo ahí."],
        ferito: ["La puerta del blindado se cierra sobre el brazo de {A}: moretón negro. El blindado, sanísimo."],
        male: ["El blindado se mete en un callejón sin salida y la horda entra por el techo: la última patrulla de {A}."]
      }
    },
    "Tren bala blindado": {
      tag: "rp",
      fuga: {
        ok: [
          "{A} pone el tren bala blindado a toda velocidad: las vías se vacían y la horda se queda en el andén.",
          "El tren blindado cruza la ciudad y {A} no para en ninguna estación. ¦ Retraso: cero."
        ],
        perde: ["El tren de {A} descarrila en un cambio de vía roto. Todos abajo y a seguir a pie."],
        ferito: ["Freno de emergencia: {A} se estampa el hombro contra el asiento. El tren, ni un rayón."],
        male: ["Un vagón de carga tapa las vías y el tren de {A} lo saluda a trescientos por hora. Fin del trayecto."]
      }
    },
    "Hidroavión": {
      fuga: {
        ok: [
          "{A} despega en hidroavión desde la bahía y deja a los zombis caminando con el agua por las rodillas.",
          "El hidroavión de {A} roza las olas y se eleva sobre las chimeneas de la ciudad. ¦ Por fin, vista al mar."
        ],
        perde: ["Se pincha un flotador del hidroavión de {A}. Logran bajar, pero el aparato queda a la deriva."],
        ferito: ["Amarizaje brusco: {A} se da con la barbilla contra los mandos. El hidroavión sigue a flote."],
        male: ["El hidroavión no despega del lago y va a dar a la orilla donde espera la horda: {A} no ve el amanecer."]
      }
    },
    "Bici de carreras: rápida pero frágil": {
      tag: "s",
      fuga: {
        ok: [
          "{A} pedalea como en plena vuelta ciclista y la bici de carreras deja a la horda a un kilómetro.",
          "La bici de carreras de {A} se desliza muda entre los zombis. ¦ Nadie llegó ni a silbar."
        ],
        perde: ["La rueda de la bici de {A} se parte en un bache: la bici se queda tirada en la orilla del camino."],
        ferito: ["{A} se cae de la bici sobre una rejilla y se pela la rodilla. La bici todavía rueda."],
        male: ["Una rueda pinchada y la bici de carreras no perdona: {A} se despide sobre la acera."]
      }
    },
    "Auto familiar": {
      fuga: {
        ok: [
          "{A} arranca el auto familiar con el maletero lleno de mochilas y desfila entre los zombis de la avenida.",
          "La sillita de bebé del asiento trasero da risa, pero el auto de {A} llega hasta el puente. ¦ Con aire acondicionado."
        ],
        perde: ["El auto de {A} se queda sin gasolina en una subida. Ahí se queda, en la orilla, con el maletero abierto."],
        ferito: ["{A} se machaca la mano al cerrar el maletero con prisa. El auto arranca igual."],
        male: ["El auto familiar de {A} se apaga en un semáforo y la horda toca las ventanillas. Se acabó el paseo en familia."]
      }
    },
    "Bote inflable a remos": {
      tag: "s",
      fuga: {
        ok: [
          "{A} rema despacito por el canal en el bote inflable: los zombis de las orillas miran el agua oscura.",
          "El bote inflable de {A} pasa bajo un puente sin hacer ni un ruido. ¦ Ni un remo a destiempo."
        ],
        perde: ["Un hierro pincha el bote de {A}: a nadar hasta la orilla, y el bote se desinfla ahí."],
        ferito: ["Un remo se resbala y le pega a {A} en el tobillo. El bote, eso sí, aguanta."],
        male: ["El bote se atasca bajo un muelle, los zombis se le suben encima y {A} no toca la otra orilla."]
      }
    },
    "Casa rodante de remolque, lentísima": {
      tag: "p",
      fuga: {
        ok: [
          "{A} saca el remolque del estacionamiento a paso de tortuga y por suerte los zombis van todavía más lentos.",
          "El remolque de {A} se bambolea, pero aguanta hasta la salida de la autopista. ¦ Hogar con ruedas, sin prisa."
        ],
        perde: ["El enganche cede y el remolque de {A} se suelta en una subida. Rueda para atrás y no hay quien lo recupere."],
        ferito: ["En un frenazo, {A} se da con la cabeza en el techo bajito del remolque. El remolque, entero."],
        male: ["La horda alcanza el remolque de {A} en una curva cerrada: de ese camping no vuelve nadie."]
      }
    },
    "Remolque de granja": {
      tag: "p",
      fuga: {
        ok: [
          "{A} carga todo en el remolque de granja y cruza los campos mientras los zombis se hunden en el barro.",
          "El remolque de {A} suelta una montaña de heno en el camino y la horda tropieza. ¦ Alfombra de heno."
        ],
        perde: ["El remolque de {A} vuelca en una zanja: todos abajo, y el remolque se queda criando óxido."],
        ferito: ["{A} se cae del remolque sobre un montón de heno y se tuerce la muñeca. El remolque sigue en pie."],
        male: ["El remolque se empantana en un campo inundado y llegan los zombis por los surcos: {A} queda fuera."]
      }
    },
    "Patinete eléctrico": {
      tag: "s",
      fuga: {
        ok: [
          "{A} zumba en el patinete eléctrico entre los autos parados y la horda se queda con los brazos en el aire.",
          "El patinete de {A} se sube a la acera y se pierde en un callejón antes de que nadie se dé la vuelta. ¦ Prohibido estacionar."
        ],
        perde: ["La batería del patinete de {A} muere en una bajada. {A} lo apoya en un muro y a correr."],
        ferito: ["{A} pilla una alcantarilla con el patinete y aterriza sobre el codo. El patinete está perfecto."],
        male: ["El patinete de {A} se queda sin batería en plena plaza y los zombis tienen todo el tiempo. Última vuelta."]
      }
    },
    "Camión hormigonera": {
      tag: "rp",
      fuga: {
        ok: [
          "{A} conduce la hormigonera por el puente y su mole barre a los zombis del carril.",
          "La hormigonera de {A} va soltando cemento y le corta el paso a la horda. ¦ El tambor retumba en todo el barrio."
        ],
        perde: ["El tambor de la hormigonera de {A} se traba lleno de cemento: el camión entero queda de monumento."],
        ferito: ["Un chorro de cemento le pega a {A} en la espalda: moretones. La hormigonera sigue girando."],
        male: ["La hormigonera se hunde en su propio cemento y la horda sube a la cabina: {A} queda fuera. ¦ Obra cerrada."]
      }
    },
    "Casa rodante de los ochenta": {
      tag: "rp",
      fuga: {
        ok: [
          "{A} gira la llave, la casa rodante tose y arranca: el camino se abre entre dos columnas de zombis.",
          "La casa rodante de {A} bufa en la subida y pasa a la horda con el escape tronando. ¦ Se oye en tres valles."
        ],
        perde: ["El motor de la casa rodante de {A} se incendia en una subida. Todos abajo, y ahí se queda ardiendo."],
        ferito: ["En una curva, {A} se quema la mano con la hornilla de la casa rodante. La casa rodante llega."],
        male: ["La casa rodante para a echar gasolina y la horda la rodea: {A} ya no arranca."]
      }
    },
    "Balsa improvisada": {
      tag: "s",
      fuga: {
        ok: [
          "{A} empuja la balsa a la corriente y se escurre lejos de la orilla llena de zombis.",
          "La balsa de {A} se mece, pero flota hasta la otra orilla. ¦ Impecable, para cuatro palés."
        ],
        perde: ["Un tronco parte la balsa de {A}: a la orilla colgando de un pedazo, y el resto al fondo."],
        ferito: ["{A} resbala en la balsa mojada y se raspa la mano. La balsa aguanta."],
        male: ["La balsa se deshace contra la compuerta y el río se lleva a {A}."]
      }
    },
    "Patineta rota": {
      tag: "r",
      fuga: {
        ok: [
          "{A} estampa la patineta rota contra un escaparate: la horda corre a ver y queda libre la otra calle.",
          "{A} manda la patineta rota raspando por una rampa: la horda persigue el crujido y se abre el paso."
        ],
        perde: ["La patineta de {A} termina de partirse en un escalón: quedan dos tablas y mucha prisa."],
        ferito: ["{A} se cae de la patineta al asfalto y se raspa las dos manos. La patineta, al menos, se salvó."],
        male: ["La patineta rota de {A} se traba en una alcantarilla y los zombis llegan en masa: para {A}, fin de los trucos."]
      }
    },
    "Cochecito de bebé": {
      fuga: {
        ok: [
          "{A} echa a rodar el cochecito vacío cuesta abajo: la horda va tras él y atrás queda libre.",
          "{A} hace chirriar el cochecito del otro lado de la calle y se escabulle mientras la horda va a mirar."
        ],
        perde: ["Una rueda del cochecito de {A} se suelta en un bache: a seguir a pie, y el cochecito ahí se queda."],
        ferito: ["{A} tropieza con el cochecito y se pega en la rodilla contra la acera. El cochecito, de pie."],
        male: ["El cochecito chirría como una sirena y la horda llega por tres lados: ahí termina el paseo de {A}."]
      }
    },
    "Silla de oficina con ruedas": {
      fuga: {
        ok: [
          "{A} toma carrera y se desliza en la silla de oficina por la rampa del garaje, lejos de los zombis.",
          "{A} se desliza en la silla por el pasillo liso y dobla antes de que los zombis giren la cabeza. ¦ Curva con estilo."
        ],
        perde: ["Una ruedita de la silla de {A} salta en el escalón: la silla se ladea y ahí se queda, con una rueda menos."],
        ferito: ["La silla gira de más y {A} se pega en el codo contra la pared. La silla, a todo esto, aguanta."],
        male: ["La silla de oficina se traba en una rejilla y los zombis ya están encima: {A} queda fuera."]
      }
    },
    "Carrito de pedales de juguete": {
      fuga: {
        ok: [
          "{A} pedalea en el carrito de juguete y se escurre bajo una barrera donde la horda solo cabe a rastras.",
          "El carrito de pedales de {A} rechina, pero es tan pequeño que los zombis ni lo miran. ¦ Y eso es un piropo."
        ],
        perde: ["Salta la cadena del carrito de pedales de {A} en un bache. El juguete se queda en la acera."],
        ferito: ["En una curva, {A} se da con las rodillas en el volante del carrito. El asiento sigue en su sitio."],
        male: ["El carrito de juguete se atasca en un bordillo y la horda lo rodea: es la última vuelta de {A}."]
      }
    },
    "Trineo sin nieve": {
      tag: "r",
      fuga: {
        ok: [
          "{A} lanza el trineo por una ladera de pasto mojado y se esfuma mientras los zombis suben a duras penas.",
          "{A} suelta el trineo por una chapa en bajada: la horda va tras el estruendo y queda libre el paso. ¦ Feliz Navidad."
        ],
        perde: ["El trineo de {A} se parte contra las piedras del sendero. Quedan dos patines y algunos recuerdos."],
        ferito: ["Sin nieve, el trineo choca con todo y {A} se lleva un golpe en la espalda. El trineo, entero."],
        male: ["El trineo de {A} se clava en el cemento y los zombis lo rodean. Esta bajada no tiene meta."]
      }
    },
    "Carretilla agujereada": {
      fuga: {
        ok: [
          "{A} deja caer latas por el agujero de la carretilla: la horda sigue el tintineo y {A} dobla la esquina.",
          "{A} se esconde tras la carretilla volcada en una obra y los zombis pasan de largo. ¦ Camuflaje casi perfecto."
        ],
        perde: ["El fondo de la carretilla de {A} cede del todo: ahí queda, vacía como un mal recuerdo."],
        ferito: ["{A} tropieza con la carretilla y se raspa el codo. La carretilla, agujereada como estaba, sigue ahí."],
        male: ["La carretilla va dejando provisiones y la horda sigue el rastro hasta {A}: aquí se acaba su fuga."]
      }
    },
    "Zancos de madera": {
      fuga: {
        ok: [
          "{A} camina en zancos por encima de los autos parados: los zombis, allá abajo, no llegan al piso de arriba.",
          "{A} se sube a los zancos y cruza una calle llena de zombis con paso de garza. ¦ Los jueces dan un ocho."
        ],
        perde: ["Un zanco de {A} se parte en una alcantarilla: el otro no sirve de nada y se queda ahí, paradito."],
        ferito: ["{A} se cae de los zancos sobre una pila de sacos y se tuerce el tobillo. Los zancos, intactos."],
        male: ["Los zancos de {A} se hunden en el barro y la horda los derriba como bolos. El show acaba en el suelo."]
      }
    },
    "Hoverboard sin batería": {
      fuga: {
        ok: [
          "{A} empuja el hoverboard cuesta abajo y salta encima: parece que vuela y desaparece en un segundo.",
          "{A} lanza el hoverboard contra un escaparate y aprovecha el estruendo para escurrirse. ¦ Para algo sirvió."
        ],
        perde: ["El hoverboard de {A} cae en una alcantarilla. Sin batería no valía mucho, pero era todo."],
        ferito: ["{A} se sube al hoverboard apagado y se tuerce la muñeca. El aparato sigue ahí, igual de inútil."],
        male: ["El hoverboard no se mueve y los zombis se acercan: {A} ya no va a ningún lado."]
      }
    },
    "Cubo con ruedas": {
      tag: "r",
      fuga: {
        ok: [
          "{A} empuja el cubo con ruedas cuesta abajo: el porrazo atrae a la horda a un lado y se huye por el otro.",
          "{A} vuelca el cubo con ruedas en la entrada de una tienda: el estrépito llama a los zombis. ¦ Siempre útil, un cubo."
        ],
        perde: ["Las ruedas del cubo de {A} se sueltan una tras otra. Queda un cubo normal, y encima agujereado."],
        ferito: ["{A} tropieza con el cubo y se golpea la rodilla. El cubo sale rodando, pero sigue siendo suyo."],
        male: ["El cubo rueda derechito al medio de la horda y {A} corre a buscarlo. No vuelve: queda fuera."]
      }
    },
    "Camión militar blindado": {
      tag: "p",
      fuga: {
        ok: [
          "{A} atraviesa la barricada de autos con el camión blindado y deja a la horda mascando polvo.",
          "El camión blindado de {A} pasa sobre tres filas de zombis como una apisonadora y ni frena. ¦ La caja de cambios, ni mu."
        ],
        perde: ["{A} salva el pellejo, pero el camión blindado queda encajado en un túnel demasiado bajo."],
        ferito: ["El camión salta un bache y {A} se da con la frente en el techo. Eso sí, el camión aguanta."],
        male: ["El camión blindado se queda seco en un cruce y la horda cierra el cerco: para {A} no hay otra calle."]
      }
    },
    "Helicóptero con piloto": {
      tag: "r",
      fuga: {
        ok: [
          "El helicóptero baja una cuerda y levanta a {A} por encima de la horda. El rotor se oye hasta el horizonte.",
          "El piloto despega con {A} a bordo mientras los zombis saltan y no agarran nada. ¦ El ruido despierta a todos."
        ],
        perde: ["Al helicóptero se le acaba el combustible y {A} aterriza de golpe en un campo. Toca seguir a pie."],
        ferito: ["El helicóptero se bambolea con el viento y {A} se pega en el hombro con la puerta. Siguen volando."],
        male: ["El helicóptero pierde altura sobre el centro y este aterrizaje de {A} es también el último."]
      }
    },
    "Tren de carga blindado": {
      tag: "p",
      fuga: {
        ok: [
          "{A} lanza el tren blindado por las vías: los vagones barren del puente a los zombis como bolos.",
          "El tren de carga de {A} cruza el paso a nivel sin parar y la horda se queda mirando las luces de cola. ¦ Paradas: cero."
        ],
        perde: ["Antes del choque, {A} salta del tren blindado. El tren sigue solito rumbo al barranco."],
        ferito: ["El tren blindado frena en seco y {A} rueda por todo el vagón. Moretones hasta en los moretones."],
        male: ["Un cambio de vía equivocado manda el tren de {A} derecho a un depósito lleno de zombis. Fin del trayecto."]
      }
    },
    "Vehículo anfibio": {
      fuga: {
        ok: [
          "{A} mete el vehículo anfibio en el río y cruza mientras la horda se queda en la orilla mirando.",
          "El anfibio de {A} pasa del prado al lago sin un solo brinco. ¦ El agua no es lo de los zombis."
        ],
        perde: ["{A} llega al otro lado, pero el vehículo anfibio se hunde en el barro de la orilla con un glup."],
        ferito: ["El vehículo anfibio choca con una roca sumergida y {A} se lleva un golpazo en las costillas."],
        male: ["El anfibio se atasca entre la orilla y el agua y llega la horda: para {A} aquí termina la travesía."]
      }
    },
    "Trineo oruga de nieve": {
      tag: "s",
      fuga: {
        ok: [
          "{A} vuela en el trineo oruga sobre el hielo, donde los zombis patinan y ni se acercan.",
          "El trineo de {A} corta la ventisca y deja atrás una fila de zombis todos blancos. ¦ Qué nieve tan fresca."
        ],
        perde: ["{A} sale a la carrera de la grieta donde el trineo oruga se queda clavado para siempre."],
        ferito: ["El trineo oruga derrapa en una placa de hielo y {A} se tuerce la muñeca contra los mandos."],
        male: ["La nieve cede bajo el trineo oruga y {A} desaparece en un barranco blanco. Gana el invierno."]
      }
    },
    "Tanque ligero": {
      tag: "rp",
      fuga: {
        ok: [
          "{A} aplasta con el tanque tres autos y una barricada: el estruendo llega hasta el fondo del valle.",
          "El tanque de {A} se mete en pleno centro de la horda y sale por el otro lado. ¦ Limpio, pero ruidoso."
        ],
        perde: ["El tanque ligero queda encajado entre dos edificios: {A} sale por la escotilla y sigue a pie."],
        ferito: ["El tanque cae en un bache y {A} se pega en el codo con la torreta."],
        male: ["El tanque de {A} vuelca en una zanja con la escotilla hacia abajo. De ahí no se sale."]
      }
    },
    "Aerodeslizador militar": {
      fuga: {
        ok: [
          "El aerodeslizador de {A} planea sobre un lago y un basurero como si fueran asfalto, y deja a la horda a pie.",
          "{A} acelera el aerodeslizador sobre los escombros: levanta una polvareda y nadie le sigue el ritmo. ¦ ¿Sin calle? Mejor."
        ],
        perde: ["La falda del aerodeslizador se rasga con una chapa y {A} termina la fuga a pie."],
        ferito: ["Una ráfaga de viento sacude el aerodeslizador y {A} se da con la barbilla en el tablero."],
        male: ["Sobre una mancha de aceite, el aerodeslizador de {A} gira como trompo y se estrella: nadie se levanta."]
      }
    },
    "Camioneta de los SWAT": {
      tag: "p",
      fuga: {
        ok: [
          "{A} revienta un retén de zombis con la camioneta de los SWAT y la chapa reforzada ni se inmuta.",
          "La camioneta de {A} entra marcha atrás en la horda, barre el callejón y arranca de nuevo. ¦ Estacionamiento perfecto."
        ],
        perde: ["La camioneta de los SWAT se incendia tras una curva y {A} salta a tiempo para ver subir el humo."],
        ferito: ["La camioneta de los SWAT frena pegada a un muro y {A} se da con la cabeza en el tablero."],
        male: ["La camioneta de los SWAT se clava en plena horda y no arranca: {A} queda fuera. ¦ Blindada sí, eterna no."]
      }
    },
    "Helicóptero de asalto": {
      tag: "r",
      fuga: {
        ok: [
          "{A} suelta una ráfaga desde el helicóptero de asalto y despeja la calle. El estruendo aturde al valle.",
          "El helicóptero de asalto de {A} sube en vertical y deja a la horda mirando arriba. ¦ Con todo el escándalo que hace."
        ],
        perde: ["El helicóptero de asalto se apaga sobre el río: {A} se lanza al agua y nada hasta la orilla."],
        ferito: ["El helicóptero de asalto baja en picada y {A} se pega en el codo con la ametralladora."],
        male: ["El helicóptero de {A} roza una antena y cae en picada detrás de los edificios. Nadie vuelve a subir."]
      }
    },
    "Jet privado": {
      tag: "r",
      fuga: {
        ok: [
          "El jet privado de {A} despega desde una pista llena de zombis, y el rugido tapa todo lo demás.",
          "El jet de {A} corre por el asfalto y despega a un metro de la horda. ¦ Saluditos desde arriba."
        ],
        perde: ["{A} aterriza de panza en un trigal y el jet privado se queda ahí, partido en dos. A pie."],
        ferito: ["Una turbulencia sacude todo el jet privado y {A} se clava el apoyabrazos en las costillas."],
        male: ["Al jet de {A} se le acaba la pista antes de despegar y se mete en la horda del fondo. Vuelo cancelado."]
      }
    },
    "Tractor robusto": {
      tag: "p",
      fuga: {
        ok: [
          "{A} mete el tractor por un campo arado donde los autos se plantan y los zombis se hunden en el barro.",
          "El tractor de {A} se lleva arrastrando un portón y un par de zombis, y sigue a su paso. ¦ Lento pero seguro."
        ],
        perde: ["El tractor se hunde en la zanja hasta los ejes y {A} salta para seguir a pie."],
        ferito: ["El tractor derrapa en un surco y {A} se lleva un golpe en la espalda contra el asiento de hierro."],
        male: ["El tractor sube la colina a ocho por hora, la horda va a nueve: el viaje de {A} acaba en la cima."]
      }
    },
    "Camioneta del pan": {
      fuga: {
        ok: [
          "{A} vuela en la camioneta del pan por las callecitas del mercado, donde la horda se enreda en los puestos.",
          "La camioneta del pan de {A} se mete en un callejón tan estrecho que atasca al zombi más veloz. ¦ Crujiente y lista."
        ],
        perde: ["La camioneta del pan vuelca en una curva y {A} sale por la puerta trasera entre panes desparramados."],
        ferito: ["La camioneta del pan frena de golpe y a {A} le cae una canasta de panes en el hombro."],
        male: ["La camioneta se apaga frente a una barricada de zombis y {A} no sale más. ¦ Fin del reparto."]
      }
    },
    "Ciclomotor de 50 cc": {
      tag: "r",
      fuga: {
        ok: [
          "{A} zigzaguea en el ciclomotor entre los autos parados: el zumbido se oye por todos lados, pero nadie lo alcanza.",
          "El ciclomotor de {A} trepa la escalinata chillando y deja a la horda abajo. ¦ Un mosquito con ruedas."
        ],
        perde: ["El ciclomotor queda encajado en una rejilla y {A} sigue a pie."],
        ferito: ["El ciclomotor patina en un charco y {A} se pela la rodilla contra la acera."],
        male: ["La horda alcanza el ciclomotor, que sube ahogado a veinte por hora: ahí termina la fuga de {A}."]
      }
    },
    "Pickup oxidada": {
      tag: "r",
      fuga: {
        ok: [
          "{A} acelera la pickup oxidada y el escape suelta una nube negra que tapa la calle.",
          "La pickup oxidada de {A} tose, rebota en el puente y arranca. ¦ El estallido despierta hasta a los vecinos."
        ],
        perde: ["La pickup se parte en dos en una alcantarilla y {A} se va con el volante en la mano."],
        ferito: ["La pickup cae en un bache y {A} se da con la nariz en el tablero."],
        male: ["La pickup se planta en plena curva con un estallido y la horda la rodea: {A} ya no va a ningún lado."]
      }
    },
    "Velero": {
      tag: "s",
      fuga: {
        ok: [
          "{A} zarpa en el velero desde un muelle lleno de zombis y el viento lo empuja en silencio mar adentro.",
          "El velero de {A} se desliza por el canal y la horda de la orilla no sabe nadar. ¦ El agua, gran puerta."
        ],
        perde: ["Una roca raja el velero y {A} nada hasta la orilla con un cabo en la mano."],
        ferito: ["La botavara gira de golpe y {A} se lleva un porrazo en el hombro."],
        male: ["Se muere el viento y el velero queda parado bajo el muelle, con la horda encima: {A} no termina el viaje."]
      }
    },
    "Moto de agua": {
      tag: "r",
      fuga: {
        ok: [
          "{A} vuela por el lago en la moto de agua dejando una estela de salpicones. El motor se oye en las dos orillas.",
          "La moto de agua de {A} salta entre dos barcas y se pierde lago adentro. ¦ Chorros y escándalo."
        ],
        perde: ["La moto de agua encalla en un banco de arena y {A} camina hasta la orilla."],
        ferito: ["La moto de agua pega un panzazo y {A} se tuerce la espalda en el salto."],
        male: ["Sin gasolina en medio del lago, la moto de agua deriva hacia la orilla llena de zombis: {A} no desembarca."]
      }
    },
    "Camioneta de helados con sirena": {
      tag: "r",
      fuga: {
        ok: [
          "{A} pasa volando en la camioneta de helados con la sirena chillando por el barrio, pero el motor cumple.",
          "La camioneta de helados de {A} se mete en el estacionamiento y despista a la horda. ¦ La musiquita la oyen todos."
        ],
        perde: ["La camioneta de helados vuelca contra un poste y {A} sale por la ventanilla de despacho."],
        ferito: ["En el frenazo, {A} se estampa la espalda contra el congelador de helados."],
        male: ["La sirena de la camioneta atrae a la horda a un callejón sin salida: para {A} se acaba la ronda. ¦ Helado derretido."]
      }
    },
    "Cuatrimoto ruidosa": {
      tag: "r",
      fuga: {
        ok: [
          "{A} exprime la cuatrimoto por los senderos y cruza las zarzas con un rugido que llega al pueblo vecino.",
          "La cuatrimoto de {A} sube una loma de escombros y baja con el motor a gritos. ¦ Discreta como un trombón."
        ],
        perde: ["La cuatrimoto queda encajada entre dos rocas y {A} sigue a pie."],
        ferito: ["La cuatrimoto rebota en un tronco y {A} cae de costado, con un tobillo resentido."],
        male: ["El rugido de la cuatrimoto llama a la horda del lado malo: la pista de {A} termina en un muro de zombis."]
      }
    },
    "Camión de la basura": {
      tag: "p",
      fuga: {
        ok: [
          "{A} revienta un bloqueo con el camión de la basura y la peste tapa el olor de cualquiera.",
          "El camión de la basura de {A} cruza los escombros dejando un montón de zombis por el suelo. ¦ Lo suyo es el trabajo sucio."
        ],
        perde: ["El camión de la basura queda encajado entre dos autos atravesados: {A} lo suelta y sale corriendo."],
        ferito: ["El camión de la basura frena y {A} se golpea la pierna contra la palanca de la prensa."],
        male: ["La prensa se traba en un cruce y la horda rodea el camión de la basura: {A} ya no baja."]
      }
    },
    "Camión cisterna de agua": {
      tag: "p",
      fuga: {
        ok: [
          "{A} lanza el camión de agua contra la barricada de zombis y la cisterna llena los tumba como bolos.",
          "El camión cisterna de {A} dobla por una calle mojada donde la horda patina. ¦ Limpieza municipal."
        ],
        perde: ["La manguera del camión cisterna se engancha en un poste y {A} salta mientras la cisterna queda goteando."],
        ferito: ["El camión cisterna toma una curva abierta y {A} se raspa el codo con la puerta."],
        male: ["El camión cisterna de {A} vuelca por un barranco. De ahí no se sube."]
      }
    },
    "Tándem oxidado": {
      tag: "s",
      fuga: {
        ok: [
          "{A} pedalea en el tándem oxidado por una ciclovía, en silencio, y los zombis miran a otro lado.",
          "{A} mete el tándem oxidado debajo de un tráiler parado y espera a que pase la horda. ¦ Bici para dos, basta uno."
        ],
        perde: ["Salta la cadena del tándem oxidado y {A} sale pitando, con la bici abandonada en una zanja."],
        ferito: ["El tándem oxidado frena en seco y {A} cae sobre el sillín con un señor moretón."],
        male: ["El tándem oxidado rechina una vez de más en mitad de la plaza y la horda se lanza: {A} queda fuera."]
      }
    },
    "Triciclo de niño": {
      fuga: {
        ok: [
          "{A} se mete en triciclo por el tubo de una zanja, por donde los zombis no pasan.",
          "El triciclo baja solo por la pendiente y la horda lo sigue, mientras {A} dobla por un callejón. ¦ Un éxito de público."
        ],
        perde: ["Una rueda del triciclo cae en una alcantarilla y {A} sigue a pie."],
        ferito: ["Tras un frenazo, {A} se da con las rodillas contra la parte delantera del triciclo."],
        male: ["Las ruedas del triciclo se atascan en una vía y la horda cae sobre {A}. Fin del paseo."]
      }
    },
    "Caballito de resorte portátil": {
      fuga: {
        ok: [
          "{A} hace balancear el caballito de resorte en un puente: los zombis miran eso y no la salida.",
          "{A} se agacha detrás del caballito entre los juegos y ni respira: la horda pasa de largo. ¦ Potrillo de trinchera."
        ],
        perde: ["El resorte del caballito se parte con un boing y {A} huye dejando las piezas por el suelo."],
        ferito: ["El caballito de resorte rebota y {A} se clava el asidero en pleno estómago."],
        male: ["{A} se mece en el caballito en medio del parque, y el chirrido llama a la horda. Fuga lentísima."]
      }
    },
    "Globo aerostático pinchado": {
      tag: "s",
      fuga: {
        ok: [
          "El globo pinchado no vuela, pero {A} se esconde debajo en un patio y la horda sigue de largo.",
          "El globo pinchado de {A} sube un minuto largo y aterriza justo pasando la cerca. ¦ No estaba planeado, pero valió."
        ],
        perde: ["El globo pinchado se desinfla sobre un lago y {A} salta hacia la orilla mientras la tela se va flotando."],
        ferito: ["El globo pinchado aterriza de golpe y {A} se pega en el costado contra la canasta de mimbre."],
        male: ["El globo de {A} se desinfla encima de la horda como globito al final de la fiesta."]
      }
    },
    "Monociclo de circo": {
      tag: "s",
      fuga: {
        ok: [
          "{A} pedalea en el monociclo por el murete de un canal, donde los zombis no logran subir.",
          "El monociclo de {A} desfila por el borde de una azotea y los zombis no dan con la escalera. ¦ Una rueda, una idea."
        ],
        perde: ["El monociclo de circo se atasca en una rejilla y {A} se va a pie."],
        ferito: ["El monociclo pisa una piedra y {A} aterriza con el trasero en la acera."],
        male: ["El monociclo de {A} se tambalea, duda y cae justo en medio de la horda. El aplauso no llegó."]
      }
    },
    "Zapatos de tacón de aguja": {
      fuga: {
        ok: [
          "Un zapato de tacón cae en la acera y la horda se queda mirándolo, mientras {A} dobla la esquina.",
          "De puntillas en sus tacones de aguja, {A} pasa sin un ruido y los zombis ni se enteran. ¦ Tacón alto, perfil bajo."
        ],
        perde: ["Un tacón se rompe en una alcantarilla y {A} deja ahí los dos zapatos y huye sin ellos."],
        ferito: ["En una curva cerrada, a {A} se le dobla el tobillo sobre el tacón de aguja."],
        male: ["El tacón de {A} se clava en una rejilla justo cuando llega la horda. No hay un paso más."]
      }
    },
    "Saltador de resorte": {
      fuga: {
        ok: [
          "{A} salta con el saltador por encima de un murete y los zombis, en fila, no logran seguirle.",
          "El saltador de {A} pega un brinco sobre un portón cerrado y la horda se queda mirando. ¦ Boing, y adiós."
        ],
        perde: ["El resorte del saltador de {A} se parte al aterrizar y el aparato se queda ahí."],
        ferito: ["El saltador resbala y {A} cae de trasero en el asfalto."],
        male: ["El saltador de {A} aterriza sobre un auto y la alarma llama a toda la horda. Último salto."]
      }
    },
    "Alfombra voladora falsa": {
      tag: "s",
      fuga: {
        ok: [
          "{A} usa la alfombra falsa como trineo por la rampa del garaje, mientras la horda sube por la escalera.",
          "{A} se tapa con la alfombra en un rincón oscuro y los zombis ven un montón de trapos. ¦ Vuela solo en teoría."
        ],
        perde: ["La alfombra voladora falsa se engancha en un portón y {A} se va con un retazo en la mano."],
        ferito: ["La alfombra falsa resbala en un escalón y {A} se pega en el codo."],
        male: ["{A} salta de un segundo piso en la alfombra voladora y descubre que es solo alfombra. Aterriza entre zombis. Fin."]
      }
    },
    "Go-kart de pista": {
      tag: "r",
      fuga: {
        ok: [
          "{A} quema llanta con el go-kart en la pista vacía y ningún zombi le sigue el ritmo entre rugidos y curvas.",
          "{A} mete el go-kart por un hueco entre las barreras de llantas, rugiendo más que ellos. ¦ Pole position."
        ],
        perde: ["El go-kart pierde una rueda en un bordillo y {A} huye a pie."],
        ferito: ["El go-kart choca contra una barrera de llantas y {A} se clava el volante en las costillas."],
        male: ["El go-kart se apaga en la última curva y la horda cruza la meta antes que {A}."]
      }
    },
    "Cocinero de campaña siempre con hambre": {
      fame: {
        ok: [
          "El cocinero halla una lata de frijoles tras un cartel y le hace la cena a {A}. ¦ Ya pensó en la guarnición.",
          "El cocinero olfatea el aire y lleva a {A} a una huerta abandonada: calabacines, tomates y cena de verdad."
        ],
        scappa: ["El cocinero huele la cocina de campaña de otro grupo y allá corre. {A} no vuelve a verlo."],
        ferito: ["Buscando comida, al cocinero se le cae una olla en el pie de {A}, pero hay cena."],
        male: ["El cocinero busca sin mirar y abre una despensa llena de zombis: ahí termina la aventura de {A}."]
      },
      ferita: {
        ok: [
          "El cocinero venda el corte de {A} con un trapo limpio y prepara una infusión. ¦ Caldo curativo.",
          "El cocinero encuentra vinagre en la mochila y desinfecta con calma la herida de {A}."
        ],
        scappa: ["El cocinero huele un estofado y sigue el rastro, dejando a {A} con las vendas en la mano."],
        ferito: ["La sopa hirviendo del cocinero cae en la mano de {A}: una quemadura, pero se sigue."],
        male: ["El cocinero busca comida en vez de ayudar a {A}: cuando vuelve con el caldo, ya es tarde."]
      },
      panico: {
        ok: [
          "El cocinero le planta a {A} un sándwich caliente en la mano: ante la comida, adiós pánico. ¦ El antiestrés.",
          "El cocinero lanza una olla contra un muro lejano: los zombis acuden y {A} huye por el otro lado."
        ],
        scappa: ["En el pánico, el cocinero suelta el cucharón y corre hacia un olor a asado. A {A} le queda la olla."],
        ferito: ["Con el pánico, {A} tropieza con un caldero: manos raspadas, pero se sigue."],
        male: ["El cocinero chilla de terror y llama a la horda: {A} no alcanza a huir y queda fuera."]
      }
    },
    "El que ronca como un tractor": {
      tag: "r",
      fame: {
        ok: [
          "Un rugido desde la carpa atrae a los zombis al prado, y {A} vacía la despensa del bar. ¦ Para algo sirve.",
          "El que ronca duerme en su bolsa, y bajo la almohada {A} encuentra dos barritas."
        ],
        scappa: ["Otro grupo, harto de tanto ruido, se lleva al que ronca. {A} no vuelve a verlo."],
        ferito: ["Buscando comida a oscuras, {A} se pela un codo, pero la despensa está llena."],
        male: ["Los ronquidos atraen una manada entera hasta la despensa y ahí se acaba la aventura de {A}."]
      },
      ferita: {
        ok: [
          "El rugido del roncador lleva a los zombis al cuarto de al lado y {A} se cura en paz. ¦ Por una vez sirve.",
          "El que ronca abriga a {A} con su manta y la herida deja de sangrar. ¦ Lástima el ruido."
        ],
        scappa: ["El que ronca arrastra su bolsa a otra habitación para dormir en paz y {A} no lo ve más."],
        ferito: ["En lo oscuro, {A} tropieza con la bolsa del roncador y se tuerce un tobillo."],
        male: ["Los ronquidos tapan los pasos de los zombis hasta que es tarde: {A} no los oye llegar y queda fuera."]
      },
      panico: {
        ok: [
          "El que ronca se duerme en pleno pánico: los zombis van al rugido y {A} se escurre. ¦ Ni la horda lo despierta.",
          "El ronquido hace de señuelo: los zombis corren hacia él y {A} sale sin ser visto. ¦ Héroe del sueño."
        ],
        scappa: ["En el pánico, el que ronca huye y sus ronquidos se pierden entre las casas. {A} se queda sin él."],
        ferito: ["En la confusión, {A} choca contra un farol, pero el pánico se pasa."],
        male: ["El ronquido llama a la horda en el peor momento y {A} acaba ahí, en pleno pánico."]
      }
    },
    "Soldado de élite entrenado": {
      fame: {
        ok: [
          "El soldado encuentra una bodega intacta y carga a {A} de latas hasta las orejas. ¦ Doble rancho, es una orden.",
          "El soldado divide las reservas al milímetro y {A} llega a la noche con el estómago a medio llenar."
        ],
        scappa: ["El soldado cuenta las latas que quedan, niega con la cabeza y busca un grupo mejor surtido que {A}."],
        ferito: ["El soldado trae comida, pero {A} se corta la palma con la tapa de una lata oxidada."],
        male: ["El soldado sale a buscar comida y no vuelve. {A} espera en una despensa vacía hasta el último suspiro."]
      },
      ferita: {
        ok: [
          "El soldado le venda la muñeca a {A} en cuarenta segundos exactos y sigue en formación.",
          "El soldado empuja a {A} detrás de un muro y aguanta la línea hasta que todo pasa. ¦ Ni un rasguño."
        ],
        scappa: ["El soldado recibe por radio una orden que solo él oye y deja a {A} en mitad de la calle."],
        ferito: ["El soldado frena el asalto, pero una esquirla de vidrio le abre el brazo a {A}."],
        male: ["Al soldado lo agarran desprevenido y para {A} la guerra termina detrás del contenedor."]
      },
      panico: {
        ok: [
          "Estalla el caos: el soldado agarra a {A} del cuello de la camisa y atranca un portón. ¦ Sin orden, nadie se mueve.",
          "El soldado hace tres señas con la mano y {A} obedece las tres: la horda pasa sin enterarse."
        ],
        scappa: ["En pleno pánico, el soldado se echa el arma al hombro, saluda a {A} y desaparece entre el humo."],
        ferito: ["El soldado abre paso entre la gente, pero {A} se cae y se golpea la rodilla en el asfalto."],
        male: ["El soldado ordena retirada, pero {A} corre para el otro lado y de la horda ya no sale."]
      }
    },
    "Excazador de supervivencia": {
      tag: "s",
      fame: {
        ok: [
          "El cazador vuelve con dos conejos y un puñado de bayas. {A} come a gusto. ¦ Lo demás corría demasiado.",
          "El cazador le enseña a {A} a reconocer las raíces buenas. Hay cena, y sin prisa."
        ],
        scappa: ["El cazador olfatea el viento, dice que aquí ya no queda qué cazar y se va, dejando a {A} en ayunas."],
        ferito: ["El cazador pesca una trucha enorme, pero {A} resbala en la piedra mojada y se pela un codo."],
        male: ["El cazador manda a {A} a revisar las trampas: dentro hay un zombi, y del bosque no se vuelve."]
      },
      ferita: {
        ok: [
          "El cazador mastica unas hierbas y unta la pasta en el tobillo de {A}. En una hora, a caminar.",
          "El cazador arma una camilla de ramas en diez minutos y saca a {A} del camino. ¦ Casi cómoda."
        ],
        scappa: ["El cazador dice que el olor a sangre atrae zombis, agarra la mochila y deja a {A} con sus problemas."],
        ferito: ["El cazador desinfecta, pero la cura quema y {A} se queda con la pierna latiendo."],
        male: ["El cazador no está cuando hace falta: una herida, el bosque oscuro y un zombi cierran la historia de {A}."]
      },
      panico: {
        ok: [
          "El cazador pide silencio y empuja a {A} a una zanja tapada de hojas. La horda no nota nada.",
          "El cazador imita a un ciervo y despista a los zombis, mientras {A} se escabulle. ¦ Sabe más por viejo."
        ],
        scappa: ["El cazador se esfuma entre los árboles en cuanto empiezan los gritos de {A}."],
        ferito: ["El cazador saca a {A} del montón, pero una rama baja le cruza la cara en plena carrera."],
        male: ["El cazador trepa a un árbol sin decir nada. {A} no: lo último que ve es la corteza del tronco."]
      }
    },
    "Botánico experto en hierbas medicinales": {
      tag: "s",
      fame: {
        ok: [
          "El botánico recoge diente de león y ortigas de la acera y le hace sopa a {A}. ¦ Sabe a césped. Pero llena.",
          "El botánico descubre una huerta abandonada tras un cobertizo y {A} vuelve con los bolsillos llenos de calabacines."
        ],
        scappa: ["El botánico ve un campo de hierbas raras y se va en éxtasis, dejando a {A} con la sopa."],
        ferito: ["El botánico recomienda una baya de aspecto delicioso. {A} la prueba: dolor de panza toda la noche."],
        male: ["El botánico confunde dos hongos. {A} come el que no era y no ve el amanecer."]
      },
      ferita: {
        ok: [
          "El botánico machaca llantén sobre un corte de {A}, que deja de sangrar al instante. ¦ Y sin hospital.",
          "El botánico prepara una infusión de sauce y en una hora a {A} casi no le duele el hombro."
        ],
        scappa: ["El botánico ve una flor rarísima en el techo de enfrente, sale corriendo y deja a {A} en la estacada."],
        ferito: ["El botánico aplica una pomada de hierbas equivocadas y {A} se hincha como un globo."],
        male: ["El botánico unta la planta equivocada en la herida de {A}, y la aventura acaba en un sueño sin despertar."]
      },
      panico: {
        ok: [
          "El botánico parte un ramo de lavanda bajo la nariz de {A}, que se calma de golpe y sigue el plan.",
          "En pleno caos, el botánico le ofrece a {A} un té de melisa. Increíblemente, funciona."
        ],
        scappa: ["El botánico tropieza con un parterre de orquídeas, se olvida de {A} y se pone a recogerlas."],
        ferito: ["El botánico marca el camino con pétalos, pero {A} tropieza con una raíz y se tuerce la muñeca."],
        male: ["En pleno ataque, el botánico se para a recoger hierbas y {A}, por esperar, queda en medio de la horda."]
      }
    },
    "Herrero artesano": {
      tag: "p",
      fame: {
        ok: [
          "El herrero enciende la fragua en un sótano sin ventanas y asa un pollo. {A} repite. ¦ El pollo, agradecido.",
          "El herrero forja un anzuelo con una cucharita y {A} saca tres bagres del canal."
        ],
        scappa: ["El herrero descubre un taller lleno de chatarra y se encierra a trabajar, dejando a {A} fuera."],
        ferito: ["El herrero le alcanza pan tostado a {A}, pero la sartén arde y le quema un dedo."],
        male: ["El herrero busca una fragua para cocinar. {A} abre el portón: detrás está la multitud. Fin para {A}."]
      },
      ferita: {
        ok: [
          "El herrero le fija a {A} una férula de acero con dos abrazaderas e ingenio. ¦ Firme como una viga.",
          "El herrero hace palanca con un tubo en la chapa que atrapaba la pierna de {A} y la levanta despacio."
        ],
        scappa: ["El herrero huye arrastrando el yunque y deja a {A} en la acera. ¦ Nadie le pidió el yunque."],
        ferito: ["El herrero libera a {A} de un portón doblado, pero los bordes le raspan la espalda."],
        male: ["El herrero tira demasiado de la cadena y la reja cede: el peso aplasta a {A}, y se acabó."]
      },
      panico: {
        ok: [
          "El herrero tranca una puerta con una viga y tres martillazos. {A} respira y los zombis quedan fuera.",
          "El herrero arrastra un portón hasta medio callejón y frena a la horda. {A} se escurre por el otro lado."
        ],
        scappa: ["El herrero no puede llevarse su amado yunque y se instala con él en un zaguán, dejando a {A}."],
        ferito: ["El herrero cierra la reja justo a tiempo, pero una astilla de hierro se le clava a {A} en la mano."],
        male: ["El herrero traba la puerta con un último martillazo. {A} queda del lado de fuera, y hasta aquí."]
      }
    },
    "Exagente de fuerzas especiales": {
      tag: "s",
      fame: {
        ok: [
          "El agente halla una despensa tras un muro falso. {A} come sin preguntar. ¦ Ni cómo lo supo.",
          "El agente hace un reconocimiento de veinte minutos y vuelve con sacos de arroz para {A}."
        ],
        scappa: ["El agente indica con un gesto que su misión con {A} ha concluido y se disuelve en la noche."],
        ferito: ["El agente encuentra las reservas, pero {A} se engancha en el alambre de púas de la entrada."],
        male: ["El agente señala una tienda con comida. {A} entra ignorando el cartel de “no abrir” y ya no sale."]
      },
      ferita: {
        ok: [
          "El agente cose la herida con aguja e hilo, con una calma de película, y {A} no siente nada. ¦ O casi.",
          "El agente corta el sangrado con un torniquete improvisado y lleva a {A} donde nadie les busca."
        ],
        scappa: ["El agente le explica a {A} que es un asunto de seguridad nacional y se esfuma a media frase."],
        ferito: ["El agente manda a {A} a esconderse, pero con la prisa {A} se da un cabezazo contra un estante."],
        male: ["El agente prevé todo menos un segundo zombi en el balcón: le salta encima a {A}, que no ve el amanecer."]
      },
      panico: {
        ok: [
          "El agente le susurra tres palabras en clave a {A}: cuerpo a tierra. La horda pisa sus sombras.",
          "El agente sale disparado, abre una salida de emergencia y mete a {A} antes de que nadie grite. ¦ Gran equipo."
        ],
        scappa: ["El agente decide que el riesgo es demasiado alto y se va por una trampilla, sin avisar a {A}."],
        ferito: ["El agente saca a {A} del tumulto de un tirón que cuesta un hombro dolorido."],
        male: ["El agente tiene un plan para cada imprevisto, menos para {A}, que elige la puerta equivocada y no vuelve."]
      }
    },
    "Arquero olímpico": {
      tag: "s",
      fame: {
        ok: [
          "El arquero baja un faisán a doscientos metros y {A} lo asa sin un hilo de humo. ¦ Oro en almuerzo.",
          "El arquero acierta a una manzana en la rama más alta y {A} la atrapa al vuelo."
        ],
        scappa: ["El arquero huele un torneo de tiro en alguna parte y allá va, con arco y gloria, dejando a {A} en ayunas."],
        ferito: ["El arquero le da a una lata de atún colgada, pero la flecha rebota y {A} se lleva un rasguño."],
        male: ["El arquero manda a {A} a buscar la presa. En medio del campo hay algo más, y es el final."]
      },
      ferita: {
        ok: [
          "El arquero usa una flecha de férula y venda la pierna de {A} con la cuerda del arco. ¦ Un trabajo olímpico.",
          "El arquero frena a los zombis con tres flechas mientras {A} se cura con calma."
        ],
        scappa: ["El arquero guarda el arco: su deporte no incluye sangre. Se va y deja a {A} con la herida."],
        ferito: ["Del susto, el arquero tira fuera de la diana y la flecha le roza la oreja a {A}."],
        male: ["Al arquero se le acaban las flechas y la barrera cede: la horda arrolla a {A}, y hasta aquí."]
      },
      panico: {
        ok: [
          "El arquero sube a un techo y clava tres flechas en los tres puntos justos: a {A} se le abre la salida.",
          "El arquero clava una soga a una torre con una flecha y {A} se desliza por encima de la multitud."
        ],
        scappa: ["En el caos, el arquero se queda sin flechas y sin paciencia, y deja a {A} en mitad de la plaza."],
        ferito: ["El arquero cubre la huida, pero {A} se cae del murete y apoya mal la mano."],
        male: ["El arquero apunta al zombi correcto, pero {A} tropieza en el paso, y ahí se vuelve a cerrar la horda."]
      }
    },
    "Veterinario experto": {
      fame: {
        ok: [
          "El veterinario halla un depósito de galletas para perros grandes. {A} las encuentra riquísimas. ¦ Con sal, todo va.",
          "El veterinario atrapa una gallina fugada y hay huevos para todos. {A} brinda con la cáscara."
        ],
        scappa: ["El veterinario oye ladridos a lo lejos y corre a ver a un perro en apuros, olvidando a {A}."],
        ferito: ["El veterinario consigue comida, pero una gallina muy enojada le picotea la mano a {A}."],
        male: ["El veterinario lleva a {A} a una perrera a buscar comida. Ni un perro, puros zombis: de ahí no se sale."]
      },
      ferita: {
        ok: [
          "El veterinario cose la pantorrilla de {A} con la misma calma con que cose a un labrador. ¦ Muy bien, muy bien.",
          "El veterinario limpia la herida de {A} con una esponja y paciencia infinita. Mañana, a correr."
        ],
        scappa: ["El veterinario ve un gato herido en el alféizar y lo sigue, dejando a {A} con la venda en la mano."],
        ferito: ["El veterinario desinfecta con demasiada energía y {A} pega un salto de caballo."],
        male: ["El veterinario usa sedante de caballo y yerra la dosis: {A} duerme en la calle y la horda no espera."]
      },
      panico: {
        ok: [
          "El veterinario le habla bajito a {A}, como a un perro asustado, y el pánico baja.",
          "El veterinario lleva a {A} a un trastero a paso lento, sin sobresaltos. La horda pasa sin mirar."
        ],
        scappa: ["El veterinario ve un cachorro perdido y corre tras él, entre los gritos de {A}."],
        ferito: ["El veterinario se tira encima de {A} para frenar la carrera, y a {A} se le tuerce la muñeca."],
        male: ["El veterinario aconseja no moverse. {A} hace caso al pie de la letra, y la horda se encarga del resto."]
      }
    },
    "Expolicía demasiado estricto": {
      fame: {
        ok: [
          "El policía organiza turnos de racionamiento, con acta y todo. {A} come a su hora. ¦ Con recibo.",
          "El policía abre una tienda abandonada según el reglamento y deja una nota. {A} se lleva todo."
        ],
        scappa: ["El policía declara ilegal el saqueo, le pone una multa a {A} y se va indignado."],
        ferito: ["El policía prohíbe saltar la cerca. {A} la salta igual y se pela las rodillas."],
        male: ["El policía quiere esperar a que abran. {A} entra antes: el turno de noche es de zombis y no se sale."]
      },
      ferita: {
        ok: [
          "El policía interroga a la herida de {A}: “¿desde cuándo?”. Luego la venda de manual. ¦ La herida colaboró.",
          "El policía toma el mando e impone a {A} reposo absoluto. Tres horas después, en pie."
        ],
        scappa: ["El policía detecta una infracción en la conducta de {A} y sale a buscar a quién multar."],
        ferito: ["El policía ordena detenerse, y {A} frena tan en seco que choca con un poste."],
        male: ["El policía le grita “¡Alto!” a la horda. Los zombis no paran: llegan hasta {A} y aquí acaba su noche."]
      },
      panico: {
        ok: [
          "El policía grita que mantengan la calma con una voz que no admite réplica, y {A} la mantiene.",
          "El policía forma un cordón con contenedores y saca a {A} por la puerta de servicio, en orden."
        ],
        scappa: ["El policía recuerda que está fuera de servicio, que el pánico no es cosa suya, y planta a {A}."],
        ferito: ["El policía señala la salida con tanta seguridad que {A} se lanza y se estrella contra el vidrio."],
        male: ["El policía ordena huir en fila. {A} obedece y queda al final, adonde la horda llega primero: adiós."]
      }
    },
    "Pescador paciente": {
      tag: "s",
      fame: {
        ok: [
          "El pescador echa el sedal al canal y a las dos horas saca una carpa. {A} la asa. ¦ Dos horitas de nada.",
          "El pescador hace cebo con migas y {A} cena tres truchas y una buena dosis de paciencia."
        ],
        scappa: ["El pescador dice que picó el grande y se deja arrastrar río abajo, lejos de {A}."],
        ferito: ["El pescador le pasa un lucio a {A}, que lo agarra mal y se lleva un mordisco en el pulgar."],
        male: ["El pescador dice que esperen un poco más. {A} espera en la orilla hasta que ya no hay más amaneceres."]
      },
      ferita: {
        ok: [
          "El pescador cose el corte de {A} con hilo de pescar y aguja de red. Aguanta. ¦ El hilo bueno, el finito.",
          "El pescador le prepara a {A} un emplasto de algas y espera con calma a que haga efecto."
        ],
        scappa: ["El pescador ve una sombra bajo el agua y sale tras ella, sin volver la vista hacia {A}."],
        ferito: ["El pescador da un tirón con prisas y {A} acaba con un anzuelo triple en la manga."],
        male: ["El pescador pide paciencia. La herida no tiene: para {A} la espera acaba sin retorno."]
      },
      panico: {
        ok: [
          "El pescador hace señas de no moverse y {A} se vuelve un tronco. La horda se va sin ver nada.",
          "El pescador empuja un bote al canal y {A} se deja llevar por la corriente, lejos del ruido."
        ],
        scappa: ["El pescador declara que con pánico no se pesca y se sienta a mirar el agua, lejos de {A}."],
        ferito: ["El pescador sube a {A} al bote a golpe de remo, pero el golpe da de lleno en el hombro."],
        male: ["El pescador aconseja esperar. {A} espera junto a una ventana rota, y es su última espera."]
      }
    },
    "Estudiante de medicina": {
      fame: {
        ok: [
          "El estudiante recuerda que la remolacha se come cruda y {A} halla un campo entero. ¦ Apuntes de segundo.",
          "El estudiante calcula las calorías de cada lata y {A} sale con un menú de dieta, pero abundante."
        ],
        scappa: ["El estudiante recuerda que tiene examen en tres días y se va a repasar, casi sin despedirse de {A}."],
        ferito: ["El estudiante busca comida en la enfermería, pero {A} se pincha con una aguja olvidada en un banco."],
        male: ["El estudiante lee mal una etiqueta. {A} se traga un frasco no apto para humanos y no ve el amanecer."]
      },
      ferita: {
        ok: [
          "El estudiante repasa en voz alta la anatomía de la pierna de {A} y la venda perfecta. ¦ En el libro era fácil.",
          "El estudiante hace un vendaje compresivo que le vio al profesor. En una hora, {A} camina."
        ],
        scappa: ["El estudiante mira la sangre de {A}, palidece y se esfuma sin decir ni una palabra."],
        ferito: ["El estudiante le pone una inyección a {A}, pero la aguja entra mal y el brazo se hincha."],
        male: ["El estudiante consulta sus apuntes para decidir la cura. Al pasar la hoja ya es tarde para {A}."]
      },
      panico: {
        ok: [
          "El estudiante le toma el pulso a {A}, dice “tranqui, es adrenalina” y el pánico se pasa de verdad.",
          "El estudiante aparta a {A} para tres respiraciones hondas a compás. Mientras, la horda se dispersa."
        ],
        scappa: ["El estudiante huye gritando que todavía no se ha graduado, y deja a {A} en mitad de la calle."],
        ferito: ["El estudiante saca a {A} del caos a rastras y con la prisa se rompe un ligamento."],
        male: ["El estudiante diagnostica ataque de pánico. En realidad a {A} le faltaba una puerta cerrada, y ya es tarde."]
      }
    },
    "Carnicero": {
      tag: "p",
      fame: {
        ok: [
          "El carnicero reabre su cámara frigorífica y halla salchichones todavía buenos. {A} hace acopio. ¦ Adiós, frijoles.",
          "El carnicero corta una mortadela gigante y {A} se come dos sándwiches de pie, entre risas."
        ],
        scappa: ["El carnicero se queda sin cuchillos buenos, se ofende a muerte con {A} y se va."],
        ferito: ["El carnicero le acerca la cortadora de fiambre a {A}, que se hace un tajito en el dedo."],
        male: ["El carnicero manda a {A} a buscar carne a la cámara. La puerta se cierra y ya no abre."]
      },
      ferita: {
        ok: [
          "El carnicero cose a {A} con precisión de cirujano y mano de carnicero. ¦ Mejor de lo que suena.",
          "El carnicero sujeta a {A} con un solo brazo y aprieta el vendaje. Hay quejas, pero todo bien."
        ],
        scappa: ["El carnicero ve la sangre de {A}, recuerda que tiene un pedido por entregar y se va."],
        ferito: ["El carnicero bromea demasiado con el cuchillo y {A} acaba con un cortecito de regalo."],
        male: ["El carnicero está tan ocupado cortando que no ve la horda, y para {A} ahí termina la noche."]
      },
      panico: {
        ok: [
          "El carnicero levanta solo un estante y lo cruza en el callejón. {A} pasa por debajo y se salva.",
          "El carnicero vuelca un cajón de huesos: los zombis paran a olfatear y {A} desaparece. ¦ Qué asco, qué éxito."
        ],
        scappa: ["El carnicero no aguanta la tensión, deja caer el delantal y se va sin despedirse de {A}."],
        ferito: ["El carnicero saca a {A} por una ventana, pero el vidrio deja un rasguño en el brazo."],
        male: ["El carnicero empuja a {A} en un carrito hacia la salida, pero derrapa contra la horda: fin para {A}."]
      }
    },
    "Guardia del centro comercial": {
      fame: {
        ok: [
          "El guardia abre con su manojo de llaves el depósito del súper y {A} compra gratis. ¦ Nadie pide el ticket.",
          "El guardia sabe a qué hora tiran cosas: {A} recoge cajas de yogur caducado ayer, buenísimo."
        ],
        scappa: ["El guardia recuerda que terminó su turno y se va a fichar la salida, entre las quejas de {A}."],
        ferito: ["El guardia acompaña a {A} a una estantería que cede y le vuelca una lluvia de latas."],
        male: ["El guardia cierra el depósito con llave por seguridad, con {A} dentro en compañía de zombis."]
      },
      ferita: {
        ok: [
          "El guardia abre el botiquín del centro comercial y venda a {A} de manual. ¦ Caducado, pero funciona.",
          "El guardia sienta a {A} en una silla de ruedas de la ortopedia y sale a toda velocidad."
        ],
        scappa: ["El guardia dice que la seguridad de {A} no entra en su contrato y se quita la credencial."],
        ferito: ["El guardia empuja la silla de ruedas, pero una rueda loca lanza a {A} contra un escaparate."],
        male: ["El guardia cierra las puertas corredizas por seguridad y {A} acaba en medio, entre las dos hojas."]
      },
      panico: {
        ok: [
          "El guardia grita “¡Evacuación!” con voz de estadio y {A} corre a la salida de emergencia sin mirar atrás.",
          "El guardia baja la persiana de la tienda justo a tiempo, con {A} dentro. ¦ Con el ruido justo."
        ],
        scappa: ["El guardia se quita el chaleco, se lo tira a {A} y desaparece en el estacionamiento subterráneo."],
        ferito: ["El guardia mete a {A} en el ascensor de servicio, que arranca de un tirón y le golpea la espalda."],
        male: ["El guardia recuerda que no se corre por los pasillos. {A} frena y la horda cierra el paso: fin."]
      }
    },
    "Profe de ciencias": {
      fame: {
        ok: [
          "El profe enseña a {A} que las papas brotan de sus yemas y monta una huerta en tres cajones. ¦ Sobresaliente.",
          "El profe sabe que la sal conserva la carne y {A} come guiso hasta hartarse."
        ],
        scappa: ["El profe dice que terminó la clase, que de tarea toca sobrevivir, y deja a {A} pensándolo."],
        ferito: ["El profe enseña a hacer pan sin levadura, pero {A} mete la mano en el horno todavía caliente."],
        male: ["El profe explica los hongos. Luego viene el examen: {A} elige mal y no ve el amanecer."]
      },
      ferita: {
        ok: [
          "El profe explica la coagulación mientras venda a {A}. La clase es larga, pero la herida sana. ¦ Con práctica.",
          "El profe prepara un desinfectante con vinagre y sal y se lo aplica a {A} con mimo de guardería."
        ],
        scappa: ["El profe ve un fenómeno científico al otro lado del jardín y va a estudiarlo, dejando a {A}."],
        ferito: ["El profe demuestra la sutura en {A} con demasiado entusiasmo y el hilo tira de la piel."],
        male: ["El profe insiste en explicar cómo se frena una hemorragia. {A} escucha atentamente, hasta que ya no escucha."]
      },
      panico: {
        ok: [
          "El profe le da a {A} una tarea precisa: contar respiraciones. El pánico se vuelve matemática y se pasa.",
          "El profe recuerda que el ruido atrae y el silencio salva. {A} aprieta los dientes y se salva."
        ],
        scappa: ["El profe oye la campana de una escuela lejana y se va a paso rápido, dejando a {A}."],
        ferito: ["El profe guía a {A} por la ruta prevista, que cruza un seto de zarzas: arañazos por todas partes."],
        male: ["El profe le reparte a {A} un esquema de huida. El esquema lleva derecho a la horda, y fin de la clase."]
      }
    },
    "Maratonista jubilado": {
      fame: {
        ok: [
          "El maratonista hace treinta kilómetros a paso parejo y vuelve con una mochila de comida para {A}. ¦ Con rodillas.",
          "El maratonista conoce todas las máquinas expendedoras de la zona y {A} come galletas hasta la medianoche."
        ],
        scappa: ["El maratonista oye el disparo de salida de una carrera, alarga el paso y se pierde en el horizonte, sin {A}."],
        ferito: ["El maratonista mete prisa a {A}, que se desgarra un músculo intentando seguirle el paso."],
        male: ["El maratonista corre a buscar comida y no vuelve. {A} lo espera hasta quedarse sin fuerzas."]
      },
      ferita: {
        ok: [
          "El maratonista le enseña a {A} a estirar y el tobillo se suelta enseguida. ¦ Treinta años de rodaje.",
          "El maratonista se carga a {A} en los hombros y sale corriendo del peligro, sin jadear."
        ],
        scappa: ["El maratonista nota que todavía tiene piernas y se larga sin esperar a que terminen de curar a {A}."],
        ferito: ["El maratonista lleva a {A} demasiado rápido y un paso en falso acaba en esguince."],
        male: ["El maratonista sale disparado por ayuda. {A} espera en la orilla mientras la calle se llena: no ve el amanecer."]
      },
      panico: {
        ok: [
          "El maratonista se lleva a la horda a dar una vuelta larguísima, mientras {A} se va por el otro lado.",
          "El maratonista toma a {A} de la mano y hacen un relevo perfecto hasta el garaje. ¦ El testigo es la vida."
        ],
        scappa: ["En el pánico, el maratonista sale como un cohete y, pasada la primera esquina, {A} no lo ve más."],
        ferito: ["El maratonista le da a {A} un empujón hacia la salvación, pero la caída cuesta un codo pelado."],
        male: ["El maratonista marca un ritmo demasiado rápido para {A}, que para a jadear justo donde llega la horda."]
      }
    },
    "Jinete experto": {
      fame: {
        ok: [
          "El jinete lleva a {A} a un establo abandonado y halla sacos de avena, riquísima en papilla. ¦ El caballo aprueba.",
          "El jinete galopa hasta una granja y vuelve con huevos y leche en una alforja para {A}."
        ],
        scappa: ["El jinete monta un corcel hallado por casualidad y se despide de {A} al galope."],
        ferito: ["El jinete le ofrece una manzana a {A}, que acaba con un dedo mordido por el caballo."],
        male: ["El jinete manda a {A} al establo por heno, pero dentro espera un zombi y no hay regreso."]
      },
      ferita: {
        ok: [
          "El jinete acuesta a {A} sobre la montura y sale al paso hacia un lugar seguro. ¦ Transporte de lujo.",
          "El jinete cura la herida de {A} con ungüento para caballos. Apesta, pero funciona."
        ],
        scappa: ["El jinete silba, un caballo contesta y se va al galope, dejando a {A}."],
        ferito: ["El jinete sube a {A} a la montura, y con la maniobra a {A} se le sale el hombro."],
        male: ["El jinete pone el caballo al trote. {A} resbala de la montura a medio camino, en plena horda."]
      },
      panico: {
        ok: [
          "El jinete planta el caballo ante el portón como un muro móvil. {A} corre por detrás y pasa.",
          "El jinete calma con una caricia al caballo encabritado: {A} monta y sale al galope."
        ],
        scappa: ["El jinete salta a la montura y galopa hacia campo abierto, sin volver la vista hacia {A}."],
        ferito: ["El jinete intenta salvar a {A}, pero el caballo se encabrita y un casco le pega de refilón."],
        male: ["El jinete sube a {A} al caballo sin domar, que se lanza hacia la horda: fin del recorrido."]
      }
    },
    "Influencer en directo": {
      tag: "r",
      fame: {
        ok: [
          "El influencer pregunta a sus seguidores dónde hay comida y {A} sigue las coordenadas. ¦ Lo oye media ciudad.",
          "El influencer hace un unboxing de atún ante mil personas y {A} le roba dos latas. ¦ Se oye todo, por desgracia."
        ],
        scappa: ["El influencer decide que sobrevivir no da vistas y se va a buscar público, dejando a {A}."],
        ferito: ["El influencer se saca una selfie con {A}, que retrocede, choca con un contenedor y se pela un codo."],
        male: ["El influencer transmite dónde hay provisiones. {A} llega, encuentra un gentío zombi y ya no sale."]
      },
      ferita: {
        ok: [
          "El influencer enfoca la herida de {A} y un médico del chat dicta los pasos. A todo volumen. ¦ ¡Gracias, gente!",
          "En directo, un seguidor del otro lado del mundo le explica a {A} cómo hacerse un vendaje."
        ],
        scappa: ["El influencer pierde la señal, sube a un techo a buscarla y no vuelve a bajar con {A}."],
        ferito: ["El influencer empuja a {A} buscando el mejor encuadre, y la caída cuesta una muñeca."],
        male: ["El influencer le pide a {A} que sonría a la cámara. Mientras posa, llega un zombi por detrás: escena final."]
      },
      panico: {
        ok: [
          "El influencer chilla en directo y los zombis corren hacia él. {A} se escurre por atrás. ¦ Eso sí es viral.",
          "El influencer lanza el teléfono encendido al otro lado de la calle. Los zombis van tras él y {A} se esfuma."
        ],
        scappa: ["El influencer dice que el pánico no es su público, salta a un patinete y desaparece, dejando a {A}."],
        ferito: ["El influencer transmite la huida, y {A} se enreda en el trípode y se raspa las manos."],
        male: ["El influencer llama a la horda con un alarido récord. {A}, a su lado, es la última toma."]
      }
    },
    "La ex rencorosa del jefe del grupo": {
      fame: {
        ok: [
          "La ex esconde la comida del jefe en su mochila, pero {A} la halla y se la come. ¦ El rencor alimenta.",
          "La ex cocina una sopa con mirada asesina. {A} la traga sin chistar y funciona."
        ],
        scappa: ["La ex descubre que el jefe se comió el último sándwich y se va dando portazos, dejando a {A}."],
        ferito: ["La ex le lanza una lata al jefe, erra el tiro y le parte la ceja a {A}."],
        male: ["La ex envenena la comida del jefe, pero {A} la roba antes que nadie y no se levanta más."]
      },
      ferita: {
        ok: [
          "La ex venda a {A} con el pañuelo que le regaló el jefe. ¦ Era el de las paces. Ya no.",
          "La ex cura a {A} en silencio, con los ojos clavados en el jefe, pero con gran precisión."
        ],
        scappa: ["La ex dice que mientras esté el jefe no cura a nadie y se va enfurruñada, lejos de {A}."],
        ferito: ["La ex aprieta la venda con rabia pensando en el jefe, y {A} paga el pato."],
        male: ["La ex tiene una última palabra para el jefe y pelea en la calle mientras la horda llega a {A}: queda fuera."]
      },
      panico: {
        ok: [
          "La ex le grita tanto al jefe que los zombis corren hacia ellos. {A} aprovecha y huye. ¦ Pelea útil.",
          "La ex saca al jefe por la puerta y la bloquea, pero {A} pasa por el otro lado. ¦ Ventaja inesperada."
        ],
        scappa: ["La ex murmura “total, es culpa suya” y se pierde en lo oscuro, lejos de {A} y del jefe."],
        ferito: ["La ex le tira un zapato al jefe y el zapato rebota en {A}."],
        male: ["La ex discute mientras avanza la horda. {A} intenta separarlos y queda en medio: la horda zanja el tema."]
      }
    },
    "El alcalde corrupto que exige respeto": {
      tag: "r",
      fame: {
        ok: [
          "El alcalde promete una cena a cambio de un voto y el callejón le cree. {A} come en el comedor municipal. ¦ Nadie pidió factura.",
          "El alcalde inaugura con la banda al pecho una lata de frijoles, y {A} se come dos antes del discurso."
        ],
        scappa: ["El alcalde huele una campaña electoral y sale a buscar una tarima, dejando a {A} en ayunas."],
        ferito: ["El alcalde da un discurso sobre la comida de una hora y {A} se cae de aburrimiento y se raspa las manos."],
        male: ["El alcalde obliga a {A} a esperar su turno en la fila. La fila es de zombis y no hay un después."]
      },
      ferita: {
        ok: [
          "El alcalde llama a un amigo de un hospital que ya no existe, mientras {A} se cura sin ayuda. ¦ Contactos.",
          "El alcalde firma un decreto de curación para {A} y, de pura casualidad, la herida deja de sangrar."
        ],
        scappa: ["El alcalde anuncia una reunión urgente y se va a toda prisa con su banda puesta, sin {A}."],
        ferito: ["El alcalde ordena abrir paso y {A} se estrella contra una columna."],
        male: ["El alcalde convierte la herida de {A} en cuestión de principios y debate sin fin. Para {A} ya es tarde."]
      },
      panico: {
        ok: [
          "El alcalde grita “¡Paso al alcalde!” y los zombis acuden. {A} se escabulle mientras lo rodean. ¦ Gran gestión.",
          "El alcalde tira billetes al aire y chilla para recuperarlos: los zombis van por él y {A} huye."
        ],
        scappa: ["El alcalde declara el estado de emergencia, se mete en un auto oficial y parte muy digno, sin {A}."],
        ferito: ["El alcalde aparta a {A} para pasar primero, y el aterrizaje es contra un escalón."],
        male: ["El alcalde exige respeto a los zombis. {A} está a su lado y corre la misma suerte."]
      }
    },
    "El pacifista extremo que quiere abrazarlos": {
      fame: {
        ok: [
          "El pacifista abraza a un viejo tendero, que a cambio regala una caja de manzanas. {A} come. ¦ La paz nutre.",
          "El pacifista medita ante una viña y le caen uvas maduras a los pies. {A} agradece la casualidad."
        ],
        scappa: ["El pacifista quiere compartir la comida con los zombis del barrio y parte en misión, dejando a {A}."],
        ferito: ["El pacifista reparte galletas a unas siluetas quietas, y un perro muerde a {A} por error."],
        male: ["El pacifista le habla a una silueta en una tienda cerrada. {A} espera fuera, pero sale otra cosa. Fin para {A}."]
      },
      ferita: {
        ok: [
          "El pacifista le toma la mano a {A} y canturrea, y la sangre deja de correr. ¦ Una vez funciona.",
          "El pacifista busca una planta de aloe y la pone en la herida de {A} con una sonrisa infinita."
        ],
        scappa: ["El pacifista corre con los brazos abiertos hacia una figura que se tambalea en la niebla. {A} no lo ve más."],
        ferito: ["El pacifista abraza a {A} con tanta emoción que estruja la herida."],
        male: ["El pacifista abre la puerta a un visitante con cara de cansado: es un zombi, y para {A} se acabó."]
      },
      panico: {
        ok: [
          "El pacifista corre hacia la horda con los brazos abiertos y {A} se escurre por otro lado. ¦ Abrazo oportuno.",
          "El pacifista se sienta a cantar en mitad de la calle y los zombis se le amontonan. {A} se escabulle."
        ],
        scappa: ["El pacifista se lanza hacia los zombis con los brazos abiertos y se pierde en la turba, lejos de {A}."],
        ferito: ["El pacifista se echa encima de {A} para frenar un gesto brusco y la acera hace el resto: rodillas peladas."],
        male: ["El pacifista convence a {A} de soltar el arma para hacer amigos. Una decisión tierna, y la última."]
      }
    },
    "El que estornuda fortísimo": {
      tag: "r",
      fame: {
        ok: [
          "Un estornudo tumba una pared falsa en la cocina y detrás hay latas para {A}. ¦ ¡Salud!",
          "Un estornudo feroz hace caer los frascos del estante, y {A} los recoge mientras la horda mira a otro lado."
        ],
        scappa: ["El estornudo es tan fuerte que hasta él se asusta, y sale corriendo dejando a {A} con las ganas."],
        ferito: ["Un estornudo revienta el paquete de harina en la cara de {A}, que tose y se golpea la cabeza."],
        male: ["Un estornudo en un almacén silencioso. Los zombis de dentro contestan y {A} no sale de esa cena."]
      },
      ferita: {
        ok: [
          "Un estornudo levanta el polvo de un viejo botiquín y {A} encuentra vendas y desinfectante.",
          "Un estornudo tumba una tabla sobre la puerta y la cierra ante la horda, mientras {A} se cura a salvo."
        ],
        scappa: ["Achís, achís, achís: demasiado para los nervios de todos. Él se va, avergonzado, lejos de {A}."],
        ferito: ["Un estornudo hace volar la venda, y {A} queda con la herida abierta."],
        male: ["Un estornudo justo cuando {A} se esconde. Llega la horda, y el resto es silencio."]
      },
      panico: {
        ok: [
          "Estornudo atronador: la horda corre hacia él. {A} aprovecha y se escabulle. ¦ Gran señuelo, por accidente.",
          "Un estornudo tumba con estruendo un cartel delante de los zombis, y {A} pasa por detrás, entre el polvo."
        ],
        scappa: ["Estornudo tras estornudo, el compañero se bate en retirada, y {A} lo ve doblar la esquina."],
        ferito: ["Un estornudo justo cuando {A} salta el murete: aterrizaje desastroso y el tobillo protesta."],
        male: ["Un estornudo a un metro de la horda. {A} está justo al lado, así que también acaba ahí."]
      }
    },
    "El que siempre llega tarde": {
      fame: {
        ok: [
          "Llega con todo ya repartido, pero trae una caja de galletas entera. {A} la parte en dos. ¦ Mejor tarde.",
          "Llega una hora tarde, pero detrás hay un camión de comida abandonado. {A} da gracias al cielo."
        ],
        scappa: ["El impuntual llega con la cena terminada, dice “¿ya está?” y sale a buscar otra, sin {A}."],
        ferito: ["Llega corriendo con un saco de papas, pero se lleva por delante a {A} en la puerta."],
        male: ["Llega con la comida justo cuando {A} sale a buscarla: entre aquellas siluetas no hay regreso."]
      },
      ferita: {
        ok: [
          "Llega al final, vendas en mano, pero la herida de {A} ya está bien. ¦ Puntual para disculparse.",
          "Llega tarde a la urgencia y a tiempo para el alta: {A} ya camina, y él carga la mochila."
        ],
        scappa: ["Llega cuando todo acabó, ve las caras, inventa una cita y da media vuelta, dejando a {A}."],
        ferito: ["Llega tarde, pero con tanta prisa que atropella a {A} con la mochila."],
        male: ["Llega con el botiquín cuando a {A} ya no le sirve de nada."]
      },
      panico: {
        ok: [
          "Llega con todo resuelto: los zombis ya se fueron y {A} recobra el aliento. ¦ Por fin, llega a punto.",
          "Llega tarde a la cita, detrás de la horda: {A} ya está a salvo en el sótano y él baja después, sin aire."
        ],
        scappa: ["Llega al final, ve la horda a dos pasos y da media vuelta, dejando a {A}. Será para la próxima."],
        ferito: ["Llega corriendo y tira la cerca justo cuando {A} la salta: caída y muñeca hinchada."],
        male: ["Llega cuando la horda ya decidió. {A} mira el reloj por última vez. ¦ Él sí que hizo bien en llegar tarde."]
      }
    },
    "Mecánico genial": {
      fame: {
        ok: [
          "El mecánico desarma una máquina expendedora y saca aperitivos a montones. {A} come a gusto.",
          "Con tres cables y un tornillo, el mecánico abre un camión frigorífico: {A} halla latas buenas. ¦ Ingeniería."
        ],
        scappa: ["El mecánico encuentra un motor más interesante que {A} y se esfuma en el garaje."],
        ferito: ["El mecánico lleva a {A} a buscar comida a un taller, pero una tabla cede: tobillo torcido."],
        male: ["El mecánico se fía de una nevera destartalada: dentro había zombis, no víveres. {A} queda fuera."]
      },
      ferita: {
        ok: [
          "El techo se le viene encima a {A}, pero el mecánico lo apuntala a tiempo con un gato. Ni un rasguño.",
          "Una chapa oxidada vuela hacia {A}: el mecánico la frena al vuelo con una llave inglesa."
        ],
        scappa: ["{A} se queda con un gato en la mano y sin mecánico: se fue detrás del ruido de un motor."],
        ferito: ["El mecánico llega tarde: {A} se corta la mano con la chapa, pero nada grave."],
        male: ["El mecánico lo arregla todo, pero el derrumbe sobre {A} no estaba en el manual. Fin del camino."]
      },
      panico: {
        ok: [
          "Estalla el caos, pero el mecánico mete a {A} en una camioneta ya encendida y arranca.",
          "En pleno pánico, el mecánico baja una cortina metálica a manivela: {A} y todos, a salvo. ¦ Gran trabajo."
        ],
        scappa: ["En el pánico, el mecánico salta un portón y se va para siempre. A {A} le queda su caja de herramientas."],
        ferito: ["La gente empuja: {A} choca contra un capó y acaba con el hombro dolorido, pero en pie."],
        male: ["El mecánico abre un portón para que salgan todos. Afuera estaba la horda: ahí termina el camino de {A}."]
      }
    },
    "Enfermera de guerra": {
      fame: {
        ok: [
          "La enfermera halla raciones en una ambulancia abandonada: {A} se come tres platos calientes.",
          "La enfermera reparte las reservas con rigor de hospital: {A} queda con la panza llena. ¦ No se repite."
        ],
        scappa: ["La enfermera sigue a un convoy sanitario con más comida y abandona a {A} a su suerte."],
        ferito: ["Buscando comida, {A} cae en una alcantarilla: la enfermera cura el tobillo, pero el hambre sigue."],
        male: ["La enfermera señala la despensa del hospital. Dentro había un pabellón entero de zombis: {A} queda fuera."]
      },
      ferita: {
        ok: [
          "Un zombi muerde el aire a un pelo de {A}: la enfermera tira a todos para atrás, ni un rasguño.",
          "Un bisturí cae hacia {A}, pero la enfermera lo caza al vuelo. Sonríe, como en el quirófano."
        ],
        scappa: ["La enfermera oye a un herido que llama y sale corriendo sin mirar atrás. A {A} le queda el botiquín."],
        ferito: ["La enfermera llega justo a tiempo: {A} tiene un corte en el brazo, pero el vendaje es perfecto."],
        male: ["La enfermera hace lo posible, pero esta vez no basta una venda. {A} no ve el amanecer."]
      },
      panico: {
        ok: [
          "La enfermera alza la voz en tono de sala de urgencias: la gente se frena y {A} sale sin prisa.",
          "En el caos, la enfermera halla un pasillo de servicio y guía a {A} a la salida. ¦ Sabe de hospitales."
        ],
        scappa: ["En el pánico, la enfermera se pierde entre la gente y no vuelve. {A} busca una cara amiga."],
        ferito: ["En el tumulto, {A} se lleva un codazo en la nariz, pero la enfermera la acomoda con dos dedos."],
        male: ["La enfermera cuenta los heridos, cuenta las salidas, y las cuentas le cuadran a todos menos a {A}."]
      }
    },
    "Francotirador entrenado": {
      tag: "s",
      fame: {
        ok: [
          "El francotirador le da a un cartel publicitario: cae y aparece una camioneta llena de latas para {A}.",
          "Desde un techo, el francotirador le marca a {A} la despensa libre. Se come sin un tiro. ¦ Paciencia profesional."
        ],
        scappa: ["El francotirador se acomoda en un techo lejano y ya no baja. {A} tiene comida, pero no francotirador."],
        ferito: ["Mientras el francotirador cubre desde arriba, {A} resbala en una escalera y se lastima una muñeca."],
        male: ["El francotirador marca vía libre a la despensa. No veía detrás de la puerta: {A} queda fuera."]
      },
      ferita: {
        ok: [
          "Un zombi sube una escalera a espaldas de {A}: un tiro seco desde el techo y la escalera queda vacía.",
          "El francotirador le da a un cable tenso: el farol cae lejos de {A}. Ni un rasguño."
        ],
        scappa: ["El francotirador se muda a un campanario más alto y deja a {A} cuidándose la espalda."],
        ferito: ["El tiro llega un instante tarde: {A} se lleva un mordisco de refilón en la manga."],
        male: ["Al francotirador le queda una sola bala y apunta al zombi equivocado. Fin para {A}."]
      },
      panico: {
        ok: [
          "Todos corren sin rumbo. El francotirador tumba a los que persiguen a {A} y el resto de la horda se pierde.",
          "El francotirador ubica un callejón libre y se lo señala a {A}. Se disuelve el pánico. ¦ Visión de futuro."
        ],
        scappa: ["En el pánico, el francotirador huye a un rascacielos y ya no le contesta a {A} por la radio."],
        ferito: ["En la carrera, {A} tropieza con un cable y se pela las rodillas, pero el francotirador cubre la retirada."],
        male: ["En el tumulto no hay ángulo de tiro: los zombis cierran el cerco sobre {A} y no hay salida."]
      }
    },
    "Experto militar en explosivos": {
      tag: "r",
      fame: {
        ok: [
          "El experto vuela una cortina metálica: minimercado intacto para {A}, pero el estallido se oye valle abajo.",
          "Una microcarga abre una expendedora blindada y {A} hace acopio. BUM: los zombis también oyeron."
        ],
        scappa: ["El experto huele pólvora a lo lejos y sale hacia un polvorín. A {A} le queda el pan."],
        ferito: ["La carga abre la despensa, pero una astilla de madera le pega a {A} en el muslo. Poca cosa."],
        male: ["El experto se pasa un poco con la dosis en la puerta de la despensa. El estallido se lleva también a {A}."]
      },
      ferita: {
        ok: [
          "El experto le quita de encima a {A} un zombi a empujones y vuela una alcantarilla al fondo. ¦ Barrio despierto.",
          "Un zombi va por {A}: el experto había minado el callejón y lo vuela desde la esquina. ¦ Se oye a kilómetros."
        ],
        scappa: ["El experto ve un polvorín a lo lejos y se olvida de {A}. Se va de lo más feliz."],
        ferito: ["El estallido salva a {A}, pero la onda expansiva tira al suelo: un hombro inutilizado, el resto bien."],
        male: ["El detonador cumple, pero la carga explota a un paso de {A}. Esta aventura termina aquí."]
      },
      panico: {
        ok: [
          "En el caos, el experto lanza un petardo al otro lado de la plaza: los zombis corren allá y {A} sale.",
          "El experto pone una carga en el muro y {A} se cubre tras un auto: se abre el paso. ¦ Lo oyen en el centro."
        ],
        scappa: ["En el pánico, el experto corre tras un estallido lejano y no vuelve. A {A} le queda la mecha."],
        ferito: ["Cae el muro, pero una esquirla le raspa la frente a {A}. Un cortecito y mucho polvo."],
        male: ["El experto enciende la mecha que no era. Del resto se encarga la física: {A} queda fuera."]
      }
    },
    "Maestro albañil": {
      tag: "p",
      fame: {
        ok: [
          "El maestro albañil monta en diez minutos una huerta vertical en una pared: {A} tiene verdura fresca.",
          "Con cuatro tablas, el albañil arma una trampa para ratas: hoy {A} cena asado. ¦ El chef, orgulloso."
        ],
        scappa: ["El albañil encuentra una obra vacía y decide quedarse ahí para siempre. {A} se va sin él."],
        ferito: ["El albañil hace una escalerita para el almacén, pero un peldaño cede y {A} se golpea la espalda."],
        male: ["El albañil construye una despensa perfecta, pero encima había un zombi. Ahí termina la aventura de {A}."]
      },
      ferita: {
        ok: [
          "Un andamio cede sobre {A}: el albañil lo sostiene con una viga y todos pasan por debajo.",
          "El albañil traba con un puntal una puerta que se caía: {A} pasa sin un solo moretón."
        ],
        scappa: ["El albañil ve una casa para reformar y deja a {A} en medio de la calle."],
        ferito: ["La viga aguanta, pero una astilla de madera se le mete a {A} en la palma. Nada grave."],
        male: ["El albañil lo construye todo como manda el oficio, menos el techo que le cae a {A}. Fin."]
      },
      panico: {
        ok: [
          "Estalla el pánico y el albañil levanta un muro de palés en dos minutos: {A} se pone detrás y respira.",
          "El albañil cierra un callejón con una puerta a presión: {A} pasa y los zombis quedan fuera."
        ],
        scappa: ["En el pánico, el albañil se lanza a construir un refugio a media hora de aquí. {A} no lo encuentra más."],
        ferito: ["El muro de palés aguanta, pero {A} se machaca un dedo clavando la última tabla."],
        male: ["El albañil levanta un buen muro de palés, pero {A} queda del lado de la horda. ¦ Muro perfecto, lado errado."]
      }
    },
    "Médico de campaña": {
      fame: {
        ok: [
          "El médico de campaña sabe qué hierbas se comen y cuáles no: {A} cena ensalada de pradera.",
          "El médico recuerda que las cáscaras de papa no son basura: {A} toma una sopa decente. ¦ Receta: paciencia."
        ],
        scappa: ["El médico oye quejarse a un enfermo en un edificio y va a curarlo, dejando a {A} en ayunas."],
        ferito: ["El médico señala una planta comestible, pero {A} toma otra y pasa la noche devolviendo."],
        male: ["El médico recomienda confiar en los hongos del bosque. Los que comió {A} eran otra cosa: queda fuera."]
      },
      ferita: {
        ok: [
          "El médico ve el vidrio del piso antes que {A} y lo aparta de una patada. Ni un rasguño.",
          "Una viga cae hacia {A}, pero el médico quita a todos de un hombrazo. Nadie se raspa siquiera."
        ],
        scappa: ["El médico oye una sirena de emergencia y sale como un cohete. A {A} le queda el maletín vacío."],
        ferito: ["El médico cose el corte de {A} en cuatro puntadas exactas: se puede caminar, pero con parche."],
        male: ["El médico hace lo máximo, pero hay heridas que no se curan con gasa. {A} no ve el amanecer."]
      },
      panico: {
        ok: [
          "El médico grita con voz de hospital “¡Respiren!” y la gente se calma. {A} sale sin prisa.",
          "El médico reparte una pastilla de azúcar y dice que es medicina: se apaga el pánico y {A} sale."
        ],
        scappa: ["En el pánico, el médico corre tras una camilla y desaparece con sus cosas. {A} mira."],
        ferito: ["En el tumulto, {A} se lleva un codazo en el ojo: hielo del médico y a seguir, con moretón."],
        male: ["El médico le toma el pulso a todos, pero en el tumulto {A} queda atrás: la horda llega antes que el médico."]
      }
    },
    "Fontanero experto": {
      fame: {
        ok: [
          "El fontanero desarma un sifón tras la barra y halla latas escondidas: {A} come.",
          "De las tuberías de un bar, el fontanero rescata latas caídas: {A} ya tiene cena. ¦ Secretos de cañería."
        ],
        scappa: ["El fontanero oye una fuga a lo lejos y la persigue, dejando a {A} con la cena a medias."],
        ferito: ["El fontanero abre una tubería: un chorro hirviendo le da a {A} en la mano. Hay comida, pero la mano arde."],
        male: ["El fontanero abre la trampilla de la cocina. Abajo no había un almacén: {A} queda fuera."]
      },
      ferita: {
        ok: [
          "Un tubo se desprende sobre {A}, pero el fontanero lo caza al vuelo con los alicates. Cero rasguños.",
          "El fontanero cierra una válvula justo cuando un chorro de vapor va hacia {A}. Todo seco."
        ],
        scappa: ["El fontanero baja por una alcantarilla con una idea genial y no sale más. {A} sigue sin él."],
        ferito: ["La válvula cierra con un segundo de retraso: {A} acaba con los dedos quemados."],
        male: ["El fontanero abre un tubo para hacer paso. Dentro había algo con hambre: ahí termina la aventura de {A}."]
      },
      panico: {
        ok: [
          "El pánico llena la calle: el fontanero destapa una alcantarilla y {A} desaparece por ahí con él.",
          "El fontanero halla un paso entre dos conductos y saca a {A} del tumulto. ¦ Y puntual."
        ],
        scappa: ["En el pánico, el fontanero baja a una alcantarilla y no vuelve a salir. {A} se queda arriba."],
        ferito: ["En el pasadizo estrecho, {A} se da con la cabeza en un tubo. Chichón y nada más."],
        male: ["El fontanero señala la cloaca como ruta segura. Al fondo había un comité de bienvenida: {A} no vuelve a ver la luz."]
      }
    },
    "Electricista": {
      fame: {
        ok: [
          "El electricista revive una nevera con una batería de auto: {A} come cosas todavía frescas.",
          "El electricista hace andar un microondas: {A} come caliente, por fin. ¦ Qué lujo."
        ],
        scappa: ["El electricista ve un cuadro eléctrico parpadeando y va a arreglarlo. {A} no vuelve a verlo."],
        ferito: ["La nevera arranca con una descarga que pasa por {A}: pelos de punta y hormigueo en la mano."],
        male: ["El electricista dice “este cable no tiene corriente”. Se equivocaba: la descarga fulmina a {A}."]
      },
      ferita: {
        ok: [
          "Un cable pelado chispea junto a {A}: el electricista corta la luz antes de lo peor.",
          "El electricista baja el interruptor general justo cuando cae una araña: {A} no se hace ni un rasguño."
        ],
        scappa: ["El electricista nota un transformador sobrecargado y corre a salvarlo. {A} se queda sin él."],
        ferito: ["La descarga es corta, pero se nota: a {A} le hormiguea el brazo y toca sentarse unos minutos."],
        male: ["El electricista apaga la luz por seguridad, pero en el pasillo {A} queda a oscuras con los zombis y no sale."]
      },
      panico: {
        ok: [
          "El electricista quema un fusible y el barrio queda a oscuras: {A} se escabulle entre la gente.",
          "El electricista enciende un letrero luminoso a lo lejos: los zombis van allá y {A} se va."
        ],
        scappa: ["El electricista corre tras un apagón por reparar y se olvida de {A}."],
        ferito: ["Salta un cortocircuito muy cerca: {A} se raspa la mano contra el muro, pero sigue en pie."],
        male: ["El electricista enciende una luz de emergencia: la ven todos, zombis incluidos. {A} queda fuera."]
      }
    },
    "Exrecluso forzudo y poco de fiar": {
      tag: "p",
      fame: {
        ok: [
          "El exrecluso abre un candado con una uña y vacía una despensa: {A} come, a cambio de no preguntar.",
          "El exrecluso “encuentra” un carrito lleno de latas. {A} no pregunta dónde. ¦ Mejor no saber."
        ],
        scappa: ["El exrecluso se pierde en la noche con la mitad de las reservas. A {A} le quedan las migas."],
        ferito: ["El exrecluso empuja a {A} para llegar primero a la comida: caída y codo pelado."],
        male: ["El exrecluso tiene un plan para las reservas. En el plan, {A} sobraba: queda fuera."]
      },
      ferita: {
        ok: [
          "Un zombi salta sobre {A}, pero el exrecluso lo agarra del cuello y lo manda a volar. Luego, silencio.",
          "El exrecluso lanza un armario contra la horda: {A} pasa sin un rasguño. ¦ Detalles: no preguntar."
        ],
        scappa: ["El exrecluso ve una ventana abierta y se va, llevándose la linterna de {A}."],
        ferito: ["El exrecluso calcula mal y el armario roza a {A}: un corte en el brazo y ya."],
        male: ["El exrecluso elige su pellejo y empuja a {A} hacia la horda. Fin del viaje."]
      },
      panico: {
        ok: [
          "En el pánico, el exrecluso abre paso a hombrazos y {A} le sigue hasta la salida.",
          "El exrecluso pone su mirada de celda: la gente se aparta y {A} pasa. ¦ No falla."
        ],
        scappa: ["En el pánico, el exrecluso huye con la mochila de {A} y no se le ve más."],
        ferito: ["El exrecluso empuja a todos: {A} va contra un poste y se lleva un buen golpe en las costillas."],
        male: ["El plan de fuga del exrecluso es para uno: {A} queda en el suelo y llega la horda. Telón."]
      }
    },
    "Radioaficionado": {
      tag: "s",
      fame: {
        ok: [
          "El radioaficionado capta una transmisión: hay un almacén lleno cerca. {A} llega y come.",
          "El radioaficionado sintoniza a unos sobrevivientes y cambia una radio por latas para {A}."
        ],
        scappa: ["El radioaficionado se obsesiona con una señal lejana y se va, dejando a {A} con un auricular vacío."],
        ferito: ["El radioaficionado guía a {A} a un depósito, pero cede una escalera: caída y muñeca torcida."],
        male: ["El radioaficionado pasa las coordenadas del almacén: era una trampa, y {A} desaparece de la frecuencia."]
      },
      ferita: {
        ok: [
          "El radioaficionado oye una advertencia y tira de {A} hacia atrás un instante antes del derrumbe.",
          "El radioaficionado escucha una onda que llega y avisa a {A}: a correr, sin un rasguño."
        ],
        scappa: ["El radioaficionado halla una frecuencia que le llama y se va sin saludar. A {A} le queda la antena."],
        ferito: ["El aviso llega a medias: {A} esquiva el derrumbe, pero se pela las manos."],
        male: ["La radio carraspea el aviso un segundo tarde. Cae todo, y aquí termina el viaje de {A}."]
      },
      panico: {
        ok: [
          "El radioaficionado pone su voz más serena y saca a {A} del tumulto a pura palabra.",
          "El radioaficionado conoce las salidas por una señal de auxilio: {A} corre sin mirar atrás. ¦ Qué oído."
        ],
        scappa: ["En el pánico, el radioaficionado se encierra en una camioneta con la radio y se va. {A} se queda en tierra."],
        ferito: ["En la carrera, {A} mete el pie en una alcantarilla abierta: tobillo hinchado, pero nada roto."],
        male: ["El radioaficionado da a todos la dirección errada. {A} le creyó demasiado y queda fuera."]
      }
    },
    "Carpintero": {
      fame: {
        ok: [
          "El carpintero talla una trampa para conejos en dos minutos: esta noche {A} cena asado.",
          "El carpintero hace una caña de pescar con un palo de escoba: {A} cena tres peces."
        ],
        scappa: ["El carpintero halla un bosque de roble perfecto y no vuelve más. {A} se queda sin cena."],
        ferito: ["El carpintero astilla un tronco para el fuego: una astilla se le clava a {A} en el dedo."],
        male: ["El carpintero marca un árbol para talar. Debajo había un nido de zombis: ahí termina la aventura de {A}."]
      },
      ferita: {
        ok: [
          "El carpintero ve caer la repisa y la frena de un martillazo al vuelo. {A}, ni un rasguño.",
          "Una puerta podrida se le viene encima a {A}, pero el carpintero la clava al muro de dos golpes. Intacto todo."
        ],
        scappa: ["El carpintero descubre una cómoda antigua y se la lleva, sin una palabra para {A}."],
        ferito: ["El carpintero arregla una escalera, pero cede un escalón y {A} se tuerce la rodilla."],
        male: ["El carpintero refuerza el techo, pero el que se derrumba sobre {A} es otro. Fin del juego."]
      },
      panico: {
        ok: [
          "En pleno pánico, el carpintero tranca una puerta con un palo de roble: {A} y todos, del otro lado.",
          "El carpintero cruza cuatro tablas en un pasillo y corta la persecución a {A}. ¦ Lo justo."
        ],
        scappa: ["En el pánico, el carpintero agarra su serrucho y se va a un taller lejano. {A} no lo encuentra más."],
        ferito: ["El carpintero clava a toda prisa: un clavo se escapa y le raspa el brazo a {A}."],
        male: ["El carpintero traba la puerta: lástima que {A} esté del lado de la horda. Fin de la carrera."]
      }
    },
    "Maestro de artes marciales sin armas": {
      tag: "s",
      fame: {
        ok: [
          "El maestro halla una huerta detrás de un templo: {A} cosecha y come en paz.",
          "El maestro le enseña a {A} a respirar despacio: se va el hambre y basta una manzana. ¦ Disciplina."
        ],
        scappa: ["El maestro se retira a meditar en el techo de una pagoda y ya no baja. {A} mira hacia arriba."],
        ferito: ["El maestro le muestra a {A} una llave nueva en un murete: caída y muñeca dolorida."],
        male: ["El maestro dice “no hace falta comer”. Eso vale para él: {A}, en ayunas, no se levanta más."]
      },
      ferita: {
        ok: [
          "Un zombi se abalanza sobre {A}: el maestro lo dobla con una llave y lo tumba sin un ruido.",
          "El maestro desvía un zarpazo zombi con dos dedos: {A} ni se entera del peligro."
        ],
        scappa: ["El maestro se cruza con un rival y va a retarlo. {A} ve cómo se va."],
        ferito: ["El maestro para el golpe, pero un empujón tira a {A}: codo pelado."],
        male: ["El maestro para, esquiva, vence. No ve al zombi a espaldas de {A}, que queda fuera."]
      },
      panico: {
        ok: [
          "En el pánico, el maestro toma a {A} de la muñeca y va pegado al muro, sin correr. Los zombis ni miran.",
          "El maestro traba una puerta con una sola llave de judo: {A} pasa y afuera está libre. ¦ Zen."
        ],
        scappa: ["En el pánico, el maestro sube a un techo de un salto y desaparece. {A} se queda abajo."],
        ferito: ["La gente empuja a {A} contra un letrero: un corte sobre el ojo y un susto tremendo."],
        male: ["El maestro respira, sereno. {A} no: entre el tumulto y el silencio, su historia se acaba."]
      }
    },
    "Enfermero en prácticas": {
      fame: {
        ok: [
          "El enfermero recuerda del curso que en un hospital siempre hay un carro de comida: {A} come.",
          "El enfermero halla una máquina en la sala de espera y la abre con su tarjeta. {A} sacia el hambre."
        ],
        scappa: ["El enfermero recibe una llamada de su antigua sala y se va. A {A} le quedan los apuntes."],
        ferito: ["El enfermero intenta empujar un carro: se vuelca y una rueda le cae a {A} en el pie."],
        male: ["El enfermero abre el comedor del hospital muy seguro. Dentro estaban los pacientes: {A} ya no sale."]
      },
      ferita: {
        ok: [
          "El enfermero halla los guantes justo cuando {A} roza un vidrio roto. Ningún corte, qué suerte.",
          "El enfermero repasa de memoria el manual y aparta a {A} de una camilla tambaleante. ¦ Página 12."
        ],
        scappa: ["El enfermero descubre que se equivocó de sala y corre a buscar la suya. {A} espera."],
        ferito: ["El enfermero hace su primera cura: {A} acaba con un vendaje rarísimo, pero aguanta."],
        male: ["El enfermero falla el procedimiento en el peor momento. Aquí se acaba la aventura de {A}. ¦ Error de manual."]
      },
      panico: {
        ok: [
          "El enfermero lee en voz alta el protocolo de emergencia y todos lo siguen, con {A} en primera fila.",
          "El enfermero cuenta hasta tres y señala la salida correcta: {A} la toma. ¦ Suerte de principiante."
        ],
        scappa: ["En el pánico, el enfermero se lanza a una ambulancia y huye. {A} ve perderse las luces."],
        ferito: ["El enfermero dirige la evacuación: {A} tropieza con una camilla y se pela una rodilla."],
        male: ["El enfermero anuncia la salida equivocada con voz firme. Todos le hacen caso, y {A} no vuelve más."]
      }
    },
    "Turista extranjero": {
      fame: {
        ok: [
          "El turista cambia una mochila llena de recuerdos por una caja de latas: {A} come.",
          "El turista trae una guía con todos los comedores de la zona: {A} halla uno lleno. ¦ Cinco estrellas."
        ],
        scappa: ["El turista ve un cartel de “Aeropuerto” y sale a pie. {A} se queda sin guía."],
        ferito: ["El turista invita a {A} a una bebida típica de su país: noche entera de retortijones."],
        male: ["El turista tiene mapas, pero de otro país. {A} sigue el mapa y da con la horda: fin para {A}."]
      },
      ferita: {
        ok: [
          "El flash de la cámara del turista encandila al zombi y {A} se aparta.",
          "El turista halla un portón entreabierto y le hace señas a {A}: pasan antes de que llegue el zombi."
        ],
        scappa: ["El turista confunde un autobús con un taxi y sube. {A} lo ve irse con su guía."],
        ferito: ["El turista tropieza con su mochila y le cae encima a {A}: moretón en el muslo."],
        male: ["El turista le pide indicaciones a un zombi. La respuesta le cae encima a {A}, que queda fuera."]
      },
      panico: {
        ok: [
          "El turista dice “¡Permiso!” con cara de saber adónde va: la gente lo sigue, y {A} también.",
          "El turista despliega un mapa enorme y lo agita lejos: los zombis siguen el movimiento y {A} pasa."
        ],
        scappa: ["En el pánico, el turista se pierde buscando la embajada y {A} no lo ve más."],
        ferito: ["El turista tira de la manga de {A} hacia el lado equivocado: porrazo contra un cartel."],
        male: ["El turista traduce mal “salida”. {A} hace el camino al revés y acaba en plena horda. ¦ Fin del tour."]
      }
    },
    "El mordisco falso que esconde una herida": {
      fame: {
        ok: [
          "El del mordisco falso hace de zombi: en los súper la gente huye y {A} arrasa con las latas.",
          "El del mordisco falso se roba el show: todos lo miran y {A} vacía la despensa. ¦ Qué sincronía."
        ],
        scappa: ["El del mordisco falso se harta de fingir y va a buscar un médico de verdad. {A} se queda con su venda."],
        ferito: ["El del mordisco falso tropieza y cae sobre {A}: golpe en el hombro, pero hay comida."],
        male: ["El del mordisco falso grita “¡Tengo hambre!” en lo oscuro. Los zombis llegan de verdad y ahí termina la aventura de {A}."]
      },
      ferita: {
        ok: [
          "El del mordisco falso gime como zombi y atrae a los de verdad hacia un lado: {A} pasa por el otro.",
          "El del mordisco falso avanza gruñendo y el zombi se va tras él: {A} pasa por el otro lado. ¦ Qué agallas."
        ],
        scappa: ["Otro grupo toma por zombi al del mordisco falso y lo persigue. {A} se queda mirando."],
        ferito: ["El del mordisco falso tira un puñetazo de mentira que llega de verdad: {A} acaba con el labio hinchado."],
        male: ["El del mordisco falso chilla “¡Soy contagioso!” y pone pies en polvorosa. Los zombis hallan a {A}: telón."]
      },
      panico: {
        ok: [
          "El del mordisco falso finge un ataque y la gente le abre paso: {A} se cuela en su estela.",
          "El del mordisco falso grita “¡Contagio!” y todos se apartan: {A} corre por el pasillo libre."
        ],
        scappa: ["En el pánico, el del mordisco falso huye gritando y no vuelve más. {A} se queda con la venda."],
        ferito: ["La gente huye y le pisa un pie a {A}. El del mordisco falso pide perdón: no estaba planeado."],
        male: ["El del mordisco falso corre agitando los brazos y atrae a la horda derecho a {A}. Fin."]
      }
    },
    "El sonámbulo que sale de noche": {
      tag: "s",
      fame: {
        ok: [
          "El sonámbulo sale de noche, abre una nevera en sueños y vuelve con latas. {A} las halla por la mañana.",
          "El sonámbulo camina dormido hasta una tienda abierta y vuelve con la bolsa llena. {A} desayuna. ¦ Dulces sueños."
        ],
        scappa: ["El sonámbulo sale de noche y sigue caminando hasta perderse. {A} despierta sin compañía."],
        ferito: ["El sonámbulo trae comida, pero se lleva por delante a {A} en lo oscuro: una pierna golpeada."],
        male: ["El sonámbulo sale a buscar comida y deja la puerta abierta de par en par. {A} no llega al desayuno."]
      },
      ferita: {
        ok: [
          "El sonámbulo camina dormido entre los escombros y aparta una viga que iba a caer sobre {A}.",
          "El sonámbulo, sin despertar, cierra la ventana antes de que entre un brazo. {A} duerme a gusto. ¦ Turno noche."
        ],
        scappa: ["El sonámbulo sale a la noche y se pierde en la oscuridad. {A} lo busca una hora, en vano."],
        ferito: ["El sonámbulo tropieza en lo oscuro y cae sobre {A}: nariz y labio golpeados, nada más."],
        male: ["El sonámbulo abre la puerta en sueños. La oscuridad estaba llena, y {A} queda fuera."]
      },
      panico: {
        ok: [
          "El sonámbulo camina dormido hacia la salida y {A} le sigue: en medio del caos nadie los ve.",
          "El sonámbulo canturrea en sueños y atrae a los zombis a otra parte. {A} se va. ¦ Raro pero cierto."
        ],
        scappa: ["En el pánico, el sonámbulo se duerme de pie y otro grupo se lo lleva a rastras. {A} observa."],
        ferito: ["El sonámbulo tira del brazo de {A} en sueños: hombro zafado, pero se sigue."],
        male: ["El sonámbulo sueña un lindo paseo, rumbo a la horda. {A} lo sigue por error y queda fuera."]
      }
    },
    "El vegano convencido que rechaza las latas": {
      fame: {
        ok: [
          "El vegano halla una huerta abandonada: {A} come calabacines y tomates hasta llenarse. ¦ ¡Orgánico!",
          "El vegano junta moras y raíces en un parque: {A} tiene una comida de verdad, sin una sola lata."
        ],
        scappa: ["El vegano descubre que la única despensa es “de carne” y se va indignado. {A} se queda sin guía."],
        ferito: ["El vegano le hace comer a {A} una raíz desconocida: dolor de panza todo el día."],
        male: ["El vegano rechaza la única despensa hallada, de latas. Se pierde tiempo y {A} queda fuera."]
      },
      ferita: {
        ok: [
          "El vegano ve el vidrio en el piso y aparta a {A} antes de que lo pise. Ni un rasguño.",
          "El vegano apaga con un cubo de agua una llama que subía hacia {A}. Ni una quemadura."
        ],
        scappa: ["El vegano se pone a discutir con un cazador y se aleja a zancadas. {A} mira."],
        ferito: ["El vegano aplica un emplasto de ortiga: {A} aúlla, pero la herida sana. Queda algo de comezón."],
        male: ["El vegano rechaza el antibiótico “porque no es natural”. Así termina la aventura de {A}."]
      },
      panico: {
        ok: [
          "El vegano se pone a cantar un mantra: la gente se calma y {A} sale. ¦ Funciona, quién sabe.",
          "El vegano tira una cesta de fruta a un escaparate: el ruido atrae a los zombis y {A} se va. ¦ Paz y amor."
        ],
        scappa: ["En el pánico, el vegano abraza un árbol y se niega a moverse. {A} se va sin él."],
        ferito: ["El vegano empuja a {A} a un arbusto espinoso para esconderse: un rasguño a lo largo del brazo."],
        male: ["El vegano aconseja no matar a nadie, ni a los zombis. {A} hace caso. Los zombis no."]
      }
    },
    "El abuelo sordo que no oye los peligros": {
      tag: "r",
      fame: {
        ok: [
          "El abuelo sordo halla una bodega de conservas y lo grita: {A} se da un atracón, pero se oye todo.",
          "El abuelo sordo pregunta “¿Eh?” a gritos ante una despensa: {A} aprovecha y hace acopio. ¦ Lo oyen todos."
        ],
        scappa: ["El abuelo sordo no oye que lo llaman y sigue caminando. {A} lo pierde de vista."],
        ferito: ["El abuelo sordo empuja un armario para mostrar la despensa: {A} se lleva un golpe en el pie."],
        male: ["El abuelo sordo abre la puerta cantando. Del otro lado alguien escuchaba: {A} queda fuera."]
      },
      ferita: {
        ok: [
          "El abuelo sordo ahuyenta un zombi con el bastón sin querer y {A} esquiva el mordisco. Qué gritos, eso sí.",
          "El abuelo sordo agita el bastón: el zombi tropieza con él y {A} se aparta. ¦ ¿Eh?"
        ],
        scappa: ["El abuelo sordo solo oye su bastón y se va por un camino propio. {A} lo llama en vano."],
        ferito: ["El bastón del abuelo sordo no le da al zombi sino al tobillo de {A}: moretón y sorpresa."],
        male: ["El abuelo sordo no oye el peligro ni cuando llega. {A} sí lo ve, pero ya es tarde."]
      },
      panico: {
        ok: [
          "El abuelo sordo canta a todo pulmón y los zombis van hacia él: {A} se escabulle en el barullo.",
          "El abuelo sordo grita “¡¿Y este escándalo?!” y el escándalo va todo hacia él: {A} sale por otra puerta."
        ],
        scappa: ["En el pánico, el abuelo sordo no oye nada y se va. A {A} le queda en la mano su sombrero."],
        ferito: ["El abuelo sordo tira de {A} hacia atrás por un brazo: porrazo contra un poste."],
        male: ["El abuelo sordo grita “¡Vengan!” a sus amigos. Llega la horda, y {A} queda fuera."]
      }
    },
    "El borracho pesado": {
      tag: "r",
      fame: {
        ok: [
          "El borracho derriba cantando la puerta de un bar: {A} arrasa con frutos secos y atún. Se oye a un kilómetro.",
          "El borracho entra tambaleándose a un restaurante y pide a gritos: {A} vacía la cocina. ¦ ¡Salud!"
        ],
        scappa: ["El borracho encuentra una botella y un sofá y no se mueve más. {A} se va sin él."],
        ferito: ["El borracho tira una botella para “brindar”: un vidrio le da a {A} en el brazo."],
        male: ["El borracho busca la bodega cantando a grito pelado. El coro contesta desde lo oscuro y {A} queda fuera."]
      },
      ferita: {
        ok: [
          "El borracho tropieza y le cae encima a un zombi: ruedan escalera abajo y {A} escapa.",
          "El borracho tira un estante sobre el zombi que ya agarraba a {A}. Aplausos y alaridos."
        ],
        scappa: ["El borracho descubre una fiesta en un edificio y allá se zambulle. {A} lo pierde de vista."],
        ferito: ["El borracho abraza a {A} para dar las gracias y aprieta tanto que duele una costilla."],
        male: ["El borracho resbala con aceite y arrastra a {A} derecho hacia el zombi. Fin de la noche."]
      },
      panico: {
        ok: [
          "El borracho baila en mitad de la plaza y los zombis lo miran: {A} se escurre. Qué escándalo.",
          "El borracho suelta una canción a grito pelado: los zombis van por él y {A} sale por atrás. ¦ Qué gallos."
        ],
        scappa: ["En el pánico, el borracho se duerme en una fuente y ya no hay quien lo despierte. {A} se va."],
        ferito: ["El borracho tropieza y cae sobre {A}: rodilla arruinada, pero se camina."],
        male: ["El borracho grita “¡Vengan, que somos muchos!” y los zombis vienen. {A} queda fuera para el brindis."]
      }
    },
    "La señora con veinte gatos detrás": {
      tag: "r",
      fame: {
        ok: [
          "Los gatos cazan ratones y se los traen a {A}: cena rara, pero cena. Maullidos en todo el barrio.",
          "La señora abre un saco de comida para gatos y la comparte con {A}: poco sabor, mucha panza. ¦ Miau."
        ],
        scappa: ["La señora peina a un minino y, al levantar la vista, los gatos huyeron. {A} no la vuelve a ver."],
        ferito: ["Veinte gatos le saltan a {A} por la comida: arañazos en los brazos, y ya no queda comida."],
        male: ["Los maullidos de los gatos atraen una manada de zombis. {A} queda fuera a la hora de la cena gatuna."]
      },
      ferita: {
        ok: [
          "Un zombi va por {A}, pero los veinte gatos maúllan a la vez en el patio de al lado y cambia de rumbo. ¦ Un lío de pelos.",
          "La señora tira comida lejos: los gatos corren, el zombi los persigue y {A} ni se despeina. ¦ Miau."
        ],
        scappa: ["La señora corre detrás de sus gatos, que huyen para otro lado. {A} se queda sin ellos."],
        ferito: ["Un gato asustado araña a {A} para saltar: tres rayas rojas y ya."],
        male: ["Los gatos se dispersan y la señora va tras ellos. Queda {A} frente al zombi: hasta aquí."]
      },
      panico: {
        ok: [
          "Los gatos huyen en veinte direcciones y los zombis los persiguen: {A} se escabulle entre maullidos.",
          "La señora silba a los gatos y corre con la tropa: los zombis siguen el jaleo y {A} sale. ¦ Michi, michi."
        ],
        scappa: ["En el pánico, la señora de los veinte gatos se pierde entre los autos. {A} solo oye maullidos lejanos."],
        ferito: ["Un gato le salta a la cara a {A}: arañazo en la nariz y pelos en la lengua."],
        male: ["Los gatos maúllan todos a la vez y la horda llega en bloque. {A} queda fuera, entre pelos."]
      }
    },
    "El primo con mala suerte": {
      fame: {
        ok: [
          "El primo sin suerte tropieza por error con una caja de latas. {A} tiene reservas para rato.",
          "El primo sin suerte pierde la cartera y halla un súper a la vuelta. {A} aprovecha. ¦ Pura suerte."
        ],
        scappa: ["El primo sin suerte sube al primer autobús que pasa. Iba a otra ciudad. {A} se queda."],
        ferito: ["El primo sin suerte abre la despensa: cae una pila de latas y {A} se lleva un golpe en la cabeza."],
        male: ["El primo sin suerte dice “¡Qué suerte, una despensa!”. Dentro estaba el zombi y {A} queda fuera."]
      },
      ferita: {
        ok: [
          "El primo sin suerte resbala con una cáscara de plátano: cae de lado y tumba al zombi que iba por {A}.",
          "El primo sin suerte tropieza con la alfombra y quita a {A} de debajo de un vidrio que cae. ¦ De chiripa."
        ],
        scappa: ["El primo sin suerte sube a la carreta equivocada y se pierde en el horizonte. {A} saluda."],
        ferito: ["El primo sin suerte tropieza y arrastra a {A} en la caída: dos rodillas peladas."],
        male: ["El primo sin suerte tropieza y tira a {A} justo entre los zombis. ¦ El primo, claro."]
      },
      panico: {
        ok: [
          "El primo sin suerte cae y traba una puerta: los zombis se atascan y {A} sale por atrás.",
          "El primo sin suerte pierde el equilibrio y cae en una camioneta: arranca sola con {A} a bordo. ¡Salvados!"
        ],
        scappa: ["En el pánico, el primo sin suerte sube al autobús equivocado y se va. {A} se queda en tierra."],
        ferito: ["El primo sin suerte cae y arrastra a {A}: un codo pelado y algo de vergüenza."],
        male: ["El primo sin suerte abre la salida de emergencia. Era la entrada de los zombis. {A} queda fuera."]
      }
    },
    "Agricultor experto en cultivos": {
      tag: "s",
      fame: {
        ok: [
          "El agricultor halla una huerta olvidada detrás del cobertizo y llena de verduras la mochila de {A}. ¦ Todo orgánico.",
          "El agricultor descubre un silo con harina intacta y mete un buen poco en la mochila de {A}. ¦ Pan de la zona."
        ],
        scappa: ["El agricultor dice que la cosecha no espera, vuelve a sus campos y deja a {A} sin ni una calabaza."],
        ferito: ["El agricultor limpia la maleza con la hoz y {A} se tuerce el pie en la tierra removida."],
        male: ["La cosecha todavía no está madura y gana el hambre: para {A} se acabó."]
      },
      ferita: {
        ok: [
          "El agricultor prepara un emplasto de hierbas del campo y el corte de {A} deja de arder.",
          "Con hojas de llantén y una venda improvisada, el agricultor pone a {A} de pie. ¦ La abuela aprueba."
        ],
        scappa: ["El agricultor ve en la herida una buena razón para volver a sus campos, y se va. {A} se queda con las hierbas."],
        ferito: ["El agricultor usa la hierba equivocada: {A} se salva, pero con la pierna hinchada y una comezón mortal."],
        male: ["La infección corre más que las hierbas del agricultor: {A} no ve el amanecer."]
      },
      panico: {
        ok: [
          "En el caos, el agricultor sigue tranquilo como ante un aguacero y saca a {A} por entre los surcos.",
          "El agricultor enciende una fogata de rastrojos a lo lejos: los zombis corren allá y {A} se va por el otro lado."
        ],
        scappa: ["Al primer grito, el agricultor se zambulle entre las calabazas y deja a {A} mirando los surcos."],
        ferito: ["Corriendo entre los surcos, {A} pisa un rastrillo y se lleva un señor golpe en la frente."],
        male: ["{A} sigue al agricultor al maizal, pero el maizal es una trampa sin salida: queda fuera."]
      }
    },
    "Ingeniero estructural": {
      fame: {
        ok: [
          "El ingeniero calcula dónde están los viejos almacenes y lleva a {A} a la puerta correcta. ¦ Se nota que estudió.",
          "El ingeniero desarma una máquina expendedora y saca para {A} una reserva entera de aperitivos."
        ],
        scappa: ["El ingeniero recalculó los riesgos, vio que con {A} las cuentas no salen y se fue."],
        ferito: ["El ingeniero calcula mal un estante y a {A} le cae una lata de frijoles en el hombro."],
        male: ["El ingeniero calcula que las reservas alcanzan para tres. Con {A} son cuatro, y {A} no ve el amanecer."]
      },
      ferita: {
        ok: [
          "El ingeniero arma una férula con dos tubos y cinta, y {A} camina. ¦ Margen de error: cero.",
          "Con una correa y una varilla de metal, el ingeniero le hace a {A} un soporte perfecto."
        ],
        scappa: ["El ingeniero dice que es un problema de cargas, se aleja a hacer un cálculo y no vuelve. {A} espera."],
        ferito: ["El soporte del ingeniero aguanta, casi: {A} camina, pero con una mueca a cada paso."],
        male: ["El ingeniero diseña una camilla, pero los zombis llegan antes de la prueba: {A} queda fuera."]
      },
      panico: {
        ok: [
          "El ingeniero ubica el muro de carga y derrumba la entrada tras ellos: {A} queda a salvo.",
          "El ingeniero halla el único punto donde el piso aguanta y lleva hasta ahí a {A}, entre gritos."
        ],
        scappa: ["El ingeniero calcula la salida más cercana, la usa y se olvida de decirle a {A} que le siga."],
        ferito: ["Un pedazo de pared que soltó el ingeniero le cae a {A} en la cabeza: chichón y jaqueca de récord."],
        male: ["El derrumbe que planeó el ingeniero tapa la salida equivocada: {A} acaba bajo los escombros."]
      }
    },
    "Maestro de supervivencia": {
      tag: "s",
      fame: {
        ok: [
          "El maestro saca larvas de un tronco y se las sirve a {A} con aire de chef. ¦ Crujientes por fuera.",
          "El maestro lee huellas, encuentra una laguna y alimenta a {A} con dos peces sacados a mano limpia."
        ],
        scappa: ["El maestro dice que para sobrevivir hay que viajar ligero, y deja a {A} con sus ollas."],
        ferito: ["El maestro señala un hongo casi seguro: {A} lo come y pasa la noche con el estómago en rebelión."],
        male: ["El maestro intenta explicar cuál es la baya buena. {A} ya se comió la mala: queda fuera."]
      },
      ferita: {
        ok: [
          "El maestro lava el corte con agua hervida y lo venda con su camiseta: {A} camina sin cojear.",
          "Con musgo, corteza y paciencia, el maestro le cura la pierna a {A}. ¦ Manual en mano."
        ],
        scappa: ["El maestro enseña que quien frena al grupo se queda, y aplica la lección. {A} ve cómo se aleja."],
        ferito: ["La férula del maestro es perfecta, salvo el nudo: {A} camina, pero con un dolor sordo en el tobillo."],
        male: ["El maestro tiene un método para cada herida, menos para esta: aquí se acaba la aventura de {A}."]
      },
      panico: {
        ok: [
          "El maestro pone una mano en el brazo de {A}, ordena respirar despacio y guía la huida sin un ruido.",
          "El maestro le explica a {A} cómo avanzar a gatas por el pasto alto, y nadie repara en eso."
        ],
        scappa: ["En el pánico, el maestro trepa a un árbol y desaparece entre las ramas, dejando a {A} a media lección."],
        ferito: ["El maestro enseña a reptar por los matorrales y {A} sale con los brazos llenos de arañazos de espinas."],
        male: ["El maestro dice que no se muevan. {A} obedece, pero los zombis llegan igual. Fin."]
      }
    },
    "Piloto de helicópteros": {
      tag: "r",
      fame: {
        ok: [
          "El piloto aterriza en el techo de un supermercado y carga cajas de latas para {A}. ¦ Se oye en el centro.",
          "El piloto sobrevuela los almacenes, halla uno intacto y baja a {A} justo delante de los víveres."
        ],
        scappa: ["El piloto anda corto de combustible, saluda con la mano y despega sin {A}."],
        ferito: ["El piloto aterriza con prisa y una caja le pega a {A} en la cara: ojo morado."],
        male: ["El piloto vuela en busca de comida, pero el combustible se acaba antes que los víveres y {A} queda fuera."]
      },
      ferita: {
        ok: [
          "El piloto sube a {A} al helicóptero y aterriza ante una clínica que nadie había vaciado.",
          "El piloto halla un botiquín en la guantera y cura a {A}. ¦ Hasta trae instrucciones."
        ],
        scappa: ["El piloto despega a buscar socorro y no vuelve: {A} ve cómo el helicóptero se hace pequeño."],
        ferito: ["El piloto sube a {A} demasiado rápido y el hombro choca con la puerta. El corte pasa, el moretón queda."],
        male: ["El helicóptero sale hacia el hospital, pero el motor se apaga sobre el río: ahí acaba el viaje de {A}."]
      },
      panico: {
        ok: [
          "El piloto despega al primer grito: {A} mira desde arriba la horda revuelta allá abajo. ¦ Eso sí, qué ruido.",
          "El piloto maniobra a ras del suelo y lleva a {A} al otro lado del río antes de que lleguen los zombis."
        ],
        scappa: ["El piloto decide huir en el helicóptero y no hay lugar para dos: {A} se queda en tierra."],
        ferito: ["En el despegue brusco, {A} choca con el fuselaje y se lleva un buen golpe en el hombro."],
        male: ["El piloto despega a toda prisa, sin esperar a {A}, que queda en tierra con la horda encima: queda fuera."]
      }
    },
    "Guía de montaña experta": {
      tag: "s",
      fame: {
        ok: [
          "La guía conoce un refugio de pastores y lleva hasta allí a {A}: hay queso y pan duro.",
          "La guía encuentra una marmota bajo la nieve y la comparte con {A}. ¦ Sabe a montaña."
        ],
        scappa: ["La guía dice que el sendero es muy empinado para dos, sube a una cresta y deja a {A} en el valle."],
        ferito: ["La guía lleva a {A} por un sendero helado en busca de comida y un resbalón cuesta un golpe en el costado."],
        male: ["La guía toma el camino de arriba, pero la altura y el hambre pueden con {A}: queda fuera."]
      },
      ferita: {
        ok: [
          "La guía inmoviliza el tobillo de {A} con dos bastones y una cuerda en menos de un minuto.",
          "La guía venda el corte con una venda de montaña y lleva a {A} al hombro hasta el refugio."
        ],
        scappa: ["La guía dice que hace falta un médico, parte hacia el paso y no vuelve jamás. {A} todavía espera."],
        ferito: ["La guía carga a {A} al hombro, pero tropieza y el tobillo malo pega contra una roca: empeora."],
        male: ["La guía busca el camino más seguro, pero la nieve cede y {A} desaparece en la avalancha."]
      },
      panico: {
        ok: [
          "La guía encorda a {A} y avanza por el filo del barranco, donde los zombis no logran seguirles.",
          "La guía lleva a {A} a una pared vertical: los zombis no saben escalar y se quedan mirando."
        ],
        scappa: ["En el caos, la guía corta por lo sano, y la cuerda también: desaparece y deja a {A} sin aliento."],
        ferito: ["La cordada se tensa de golpe y a {A} se le zafa un hombro, pero la cuerda aguanta."],
        male: ["La guía elige el camino rápido, pero una cornisa cede: {A} cae con su cuerda en la mano."]
      }
    },
    "Veterano de guerra": {
      fame: {
        ok: [
          "El veterano abre una ración militar de hace veinte años y la comparte con {A}. ¦ Sabe a goma, pero alimenta.",
          "El veterano recuerda un depósito del ejército y lleva a {A} derecho a las cajas buenas."
        ],
        scappa: ["El veterano ha visto demasiadas retiradas para quedarse: agarra la mochila y se va sin mirar a {A}."],
        ferito: ["El veterano manda comer todo, hasta lo caducado. {A} obedece y pasa una noche para olvidar."],
        male: ["El veterano recuerda sus fugas, pero todas las despensas están vacías: el hambre vence a {A}."]
      },
      ferita: {
        ok: [
          "El veterano cose la herida con hilo de campaña mientras {A} aprieta los dientes. ¦ Las vio peores.",
          "El veterano frena la hemorragia con un torniquete y dos frases secas: {A} se pone de pie."
        ],
        scappa: ["El veterano mira la herida de {A}, niega con la cabeza y se va. Para él es un caso ya visto."],
        ferito: ["El veterano cura a {A} con whisky y cinta adhesiva: la herida cierra, la pierna todavía arde."],
        male: ["El veterano hace lo que puede, pero la herida es muy honda y para {A} no hay nada que hacer."]
      },
      panico: {
        ok: [
          "El veterano grita una orden, una sola: {A} la cumple sin pensar y se salva.",
          "El veterano toma el mando, señala una puerta y saca a {A} del caos con toda calma."
        ],
        scappa: ["Al primer brote de pánico, el veterano se repliega al bosque sin dejar dirección. {A} se queda atrás."],
        ferito: ["El veterano tira a {A} al suelo para cubrirse: un codo pelado, pero la horda pasa de largo."],
        male: ["El veterano ordena no separarse, pero la horda parte el grupo y {A} queda fuera."]
      }
    },
    "Exbombero": {
      fame: {
        ok: [
          "El exbombero derriba a hachazos la puerta de un comedor y llena de conservas la mochila de {A}.",
          "El exbombero fuerza con una barreta una camioneta de reparto: hay comida para {A}. ¦ Justo para el almuerzo."
        ],
        scappa: ["El exbombero piensa en otro incendio por apagar y se va, dejando a {A} con su olla."],
        ferito: ["El exbombero abre un portón a hachazos y se le cae encima a {A}: espalda molida, sándwiches a salvo."],
        male: ["El exbombero tira abajo todas las puertas, pero detrás no hay nada que comer: {A} queda fuera."]
      },
      ferita: {
        ok: [
          "El exbombero sabe primeros auxilios de memoria: en dos minutos venda a {A} y siguen camino.",
          "El exbombero se echa a {A} al hombro, como en los viejos simulacros, y corre a cubierto."
        ],
        scappa: ["El exbombero oye una sirena, cree que es su turno y corre para allá. {A} se queda con la venda."],
        ferito: ["El exbombero carga a {A} al hombro, pero resbala en la escalera: un tobillo hinchado por cabeza."],
        male: ["El exbombero corre hacia el humo a buscar ayuda, pero no había nadie, y {A} queda fuera."]
      },
      panico: {
        ok: [
          "El exbombero abre un hidrante: la calle se inunda, la horda chapotea y {A} se escurre.",
          "El exbombero grita con voz de cuartel: la horda se gira hacia él y {A} aprovecha para largarse."
        ],
        scappa: ["El pánico se le pega también al exbombero, que se esfuma en una nube de humo. {A} se queda tosiendo."],
        ferito: ["Un hacha mal lanzada por el exbombero pasa rozando a {A}, que cae sobre un codo."],
        male: ["El exbombero entra a un edificio en llamas por {A}, pero la salida se derrumba y todo acaba en humo."]
      }
    },
    "Campeón de atletismo que huye rápido": {
      fame: {
        ok: [
          "El campeón corre al supermercado en diez minutos y vuelve con las mochilas llenas para {A}. ¦ Marca personal.",
          "El campeón salta la cerca de un almacén y le trae a {A} una caja de barritas."
        ],
        scappa: ["El campeón dice que un buen atleta no carga peso y sale volando. {A} lo pierde de vista en un segundo."],
        ferito: ["El campeón vuelve con comida, pero se la descarga encima a {A} con prisa: rodilla golpeada."],
        male: ["El campeón corre por todos lados y no halla nada: gana el hambre y {A} queda fuera."]
      },
      ferita: {
        ok: [
          "El campeón corre a la farmacia y vuelve con todo: la herida de {A} queda curada en un suspiro.",
          "El campeón se carga a {A} a la espalda y corre tres kilómetros sin parar."
        ],
        scappa: ["El campeón corre a buscar un médico para {A} y sigue corriendo. Ya no para."],
        ferito: ["El campeón corre demasiado con {A} a la espalda: la herida se abre a cada salto."],
        male: ["El campeón corre en busca de ayuda, pero vuelve tarde: para {A} es el fin."]
      },
      panico: {
        ok: [
          "El campeón toma a {A} de la mano y sale como un rayo: la horda queda atrás y el jadeo llega después.",
          "El campeón salta tres muretes seguidos y {A} le sigue, para sorpresa de todos. ¦ Medalla de oro."
        ],
        scappa: ["Al primer grito, el campeón corre los cien metros más rápidos de su vida. {A} se queda ahí."],
        ferito: ["El campeón tira del brazo de {A} en plena carrera: hombro torcido, pero escapan."],
        male: ["El campeón corre demasiado: {A} no aguanta el ritmo y ahí se acaba, con la horda en los talones."]
      }
    },
    "Cura de pueblo que reza a gritos": {
      tag: "r",
      fame: {
        ok: [
          "El cura llama a la puerta de una parroquia: dentro hay pan y vino para {A}. ¦ Y se oye hasta el coro.",
          "El cura halla las ofrendas de la sacristía y las comparte con {A}: galletas, muchas."
        ],
        scappa: ["El cura dice que esto es una prueba y se va solo en procesión, dejando a {A} en el atrio."],
        ferito: ["El cura bendice el pan, pero {A} lo muerde con tanta prisa que se rompe un diente."],
        male: ["El cura reza por el pan, pero la despensa sigue vacía y {A} queda fuera."]
      },
      ferita: {
        ok: [
          "El cura reza bajito y venda la herida de {A} con una estola del altar.",
          "El cura halla agua bendita ya lista y limpia el corte de {A}: arde, pero funciona."
        ],
        scappa: ["El cura decide rezar el rosario en otra parte, y su voz se pierde calle abajo. {A} se queda."],
        ferito: ["El cura reza tan fuerte que llegan los zombis: {A} se salva, pero se lastima al huir."],
        male: ["El cura reza a gritos para ayudar a {A}, pero la horda sigue la voz, y hasta aquí."]
      },
      panico: {
        ok: [
          "El cura entona un cántico que tapa los alaridos, y {A} se escurre en pleno barullo. ¦ Se oye de lejos.",
          "El cura lleva a {A} a la iglesia y atranca el portón: a esconderse tras el altar mientras la horda golpea."
        ],
        scappa: ["El cura se arrodilla en mitad de la calle y no hay quien lo mueva. {A} sigue sin él."],
        ferito: ["El cura empuja a {A} tras los bancos y la caída deja un moretón gigante en la pierna."],
        male: ["El cura reza a voz en cuello y atrae a la horda derecho hacia {A}, que queda fuera."]
      }
    },
    "Fontanero del barrio": {
      fame: {
        ok: [
          "El fontanero desmonta el panel de un viejo almacén y halla latas para {A}.",
          "El fontanero arregla la máquina del bar y de la nevera que aguantó salen sándwiches para {A}."
        ],
        scappa: ["El fontanero dice que tiene una gotera urgente y planta a {A} ahí con su caja."],
        ferito: ["El fontanero abre una rejilla y {A} mete el pie dentro: tobillo raspado."],
        male: ["El fontanero busca comida en las cloacas y {A} no vuelve de ese túnel: queda fuera."]
      },
      ferita: {
        ok: [
          "El fontanero sella la herida de {A} con cinta aislante y una pomada del fondo de la caja.",
          "El fontanero arma un soporte con un tubo de cobre y {A} camina. ¦ A prueba de fugas."
        ],
        scappa: ["El fontanero agarra la caja y baja por una alcantarilla: tiene una fuga en otra parte. {A} se queda."],
        ferito: ["El fontanero venda a {A} demasiado apretado: el pie le hormiguea toda la noche."],
        male: ["El fontanero lleva a {A} a huir por las cloacas, pero están llenas de zombis y {A} no sale."]
      },
      panico: {
        ok: [
          "El fontanero abre una trampilla y baja a {A} a las cloacas: los zombis no saben adónde ir.",
          "El fontanero revienta una tubería y el chorro de agua tapa la huida de {A}."
        ],
        scappa: ["El fontanero baja por una alcantarilla y cierra la tapa con él dentro. {A} se queda arriba."],
        ferito: ["El fontanero baja a {A} por la trampilla, pero la tapa le cae en un dedo: dolor y nada más."],
        male: ["El fontanero señala la trampilla, {A} baja, pero abajo había un nido: {A} no sale."]
      }
    },
    "Camionero": {
      tag: "p",
      fame: {
        ok: [
          "El camionero conoce un depósito junto a la carretera y llena el remolque de víveres para {A}.",
          "El camionero abre la caja: hay un cargamento de frascos y {A} ya les echó el ojo."
        ],
        scappa: ["El camionero mira el tanque, mira a {A}, y arranca sin explicar nada."],
        ferito: ["El camionero descarga una caja y la suelta sobre el pie de {A}: dos dedos morados."],
        male: ["El camión del camionero lleva arena, no comida: el hambre vence a {A}."]
      },
      ferita: {
        ok: [
          "El camionero lleva a {A} a la sala de urgencias más cercana: veinte años de carreteras en la cabeza.",
          "El camionero saca el botiquín, venda la herida de {A} y arranca sin perder tiempo."
        ],
        scappa: ["El camionero dice que tiene una entrega urgente y se va a fondo, dejando a {A}."],
        ferito: ["El camionero frena de golpe y {A} se da con el tablero: herida curada, chichón gratis."],
        male: ["El camionero corre al hospital, pero la carretera está cortada y {A} no lo logra: queda fuera."]
      },
      panico: {
        ok: [
          "El camionero hace rugir el motor y revienta la barrera: la horda queda atrás y {A} ya está lejos.",
          "El camionero toca la bocina tres veces y los zombis corren tras el camión, no tras {A}. ¦ Un clásico."
        ],
        scappa: ["El camionero salta a la cabina y sale volando: {A} ve el camión hacerse pequeño al final de la calle."],
        ferito: ["El camión choca un contenedor y a {A} le da una correa en la cara: labio hinchado."],
        male: ["El camión del camionero se planta en el barro, la horda se acerca y {A} queda fuera."]
      }
    },
    "Gato independiente": {
      tag: "s",
      fame: {
        ok: [
          "El gato desaparece y vuelve con un ratón todavía tibio para {A}. ¦ Un regalo, qué más quiere.",
          "El gato lleva a {A} detrás de una tienda, donde un plato de comida para gatos espera hace semanas."
        ],
        scappa: ["El gato decide que hay mejor comida en otra parte y se va, cola en alto. A {A} le queda la lata."],
        ferito: ["El gato le ofrece un ratón a {A}, que da las gracias y se lleva un arañazo en la mano."],
        male: ["El gato trae un solo ratón. No alcanza: gana el hambre y {A} queda fuera."]
      },
      ferita: {
        ok: [
          "El gato se enrosca sobre la herida de {A} y ronronea: se va el dolor, o quizá es la compañía.",
          "El gato lame el corte de {A} con aire profesional. ¦ Más higiénico de lo que parece."
        ],
        scappa: ["El gato se pierde por una cornisa y ya no contesta. {A} lo llama en vano."],
        ferito: ["El gato le salta a {A} encima de la herida en pleno sueño: el alarido despierta a todos."],
        male: ["El gato pasea entre los zombis como si nada. {A} va a rescatarlo y queda fuera."]
      },
      panico: {
        ok: [
          "El gato salta de techo en techo y {A} lo sigue sin un ruido, hasta que los zombis pierden el rastro.",
          "El gato se mete por una rendija y {A} detrás: no hay quien los encuentre."
        ],
        scappa: ["Al primer ruido, el gato trepa a un árbol y mira a {A} desde arriba, indiferente."],
        ferito: ["El gato sale disparado del susto y su garra le deja a {A} un buen surco en el brazo."],
        male: ["{A} persigue al gato por un callejón sin salida y la horda tapa la salida: {A} queda fuera."]
      }
    },
    "Entrenador de gimnasio": {
      fame: {
        ok: [
          "El entrenador tiene una taquilla lleno de barritas proteicas y le pasa tres a {A}. ¦ Cero azúcar, mucho sabor.",
          "El entrenador recuerda una tienda de suplementos y lleva allí a {A}: la mochila se llena en un segundo."
        ],
        scappa: ["El entrenador dice que a él le toca una dieta más dura y se va. {A} se queda con la despensa vacía."],
        ferito: ["El entrenador exige cincuenta flexiones antes de comer: {A} las hace y se desgarra un músculo."],
        male: ["El entrenador recomienda el ayuno intermitente. A {A} se le hace demasiado largo y no ve el amanecer."]
      },
      ferita: {
        ok: [
          "El entrenador venda el tobillo como a un boxeador antes de la pelea: {A} vuelve a ponerse de pie.",
          "El entrenador halla hielo instantáneo y una venda elástica: en cinco minutos {A} camina sin cojear."
        ],
        scappa: ["El entrenador le dice a {A} que el dolor es debilidad que sale del cuerpo, y se va a estirar."],
        ferito: ["El entrenador le dice a {A} que camine igual: la herida arde, pero se pasa."],
        male: ["El entrenador le grita a {A} que no afloje, pero la herida es muy grave: queda fuera."]
      },
      panico: {
        ok: [
          "El entrenador marca a gritos el ritmo de carrera y {A} lo sigue como en los buenos tiempos.",
          "El entrenador agarra a {A} de los hombros y grita “¡respira!” hasta que se va el pánico. ¦ Funcionó."
        ],
        scappa: ["El entrenador decide que primero va una hora de calentamiento y se va al gimnasio: {A} no llega a seguirlo."],
        ferito: ["El entrenador saca a {A} del peligro con demasiada fuerza: codo pelado."],
        male: ["El entrenador sigue gritando, los zombis lo oyen, y {A} queda fuera."]
      }
    },
    "Cantante de rock": {
      tag: "r",
      fame: {
        ok: [
          "El cantante sabe dónde guardaba provisiones un local de conciertos: {A} come galletas y refrescos al fondo.",
          "El cantante cambia un disco autografiado a un tendero atrincherado: {A} tiene víveres. ¦ Autógrafo comestible."
        ],
        scappa: ["El cantante dice que su público le espera y se va con la guitarra. {A} se queda en el estacionamiento."],
        ferito: ["El cantante dedica un tema y le lanza el sombrero a {A}, que lo para con un ojo."],
        male: ["El cantante se marca el solo, pero la despensa está vacía: {A} queda fuera."]
      },
      ferita: {
        ok: [
          "El cantante rasga una camiseta de la gira y venda a {A}. ¦ Edición limitada, encima.",
          "El cantante toca bajito una canción de cuna mientras {A} se venda con calma y se va el dolor."
        ],
        scappa: ["El cantante dice que le esperan en otra ciudad y deja a {A}."],
        ferito: ["El cantante canta tan fuerte que a {A} le zumban los oídos y le late la herida."],
        male: ["El cantante le grita a {A} que aguante, pero el ruido atrae a la horda y {A} queda fuera."]
      },
      panico: {
        ok: [
          "El cantante pega un agudo que tapa el caos: los zombis van por él y {A} se va por el otro lado.",
          "El cantante enciende el amplificador: los zombis van hacia la música y {A} se va en silencio."
        ],
        scappa: ["El cantante sube a un escenario improvisado, canta por última vez y se esfuma, dejando a {A}."],
        ferito: ["En el pánico, el cantante lanza la guitarra: {A} la esquiva a medias y el mástil le da en el hombro."],
        male: ["El cantante arranca el solo final y la horda llega al compás: {A} queda fuera."]
      }
    },
    "El del asma sin inhalador": {
      fame: {
        ok: [
          "El del asma halla de casualidad una despensa tras un armario: {A} la abre y come. ¦ Él, sin aire.",
          "El del asma sabe dónde guardaba las conservas la abuela: {A} se sienta y come. ¦ Sin correr, por favor."
        ],
        scappa: ["El del asma nota que no puede respirar y se aleja en busca de aire. {A} no vuelve a verlo."],
        ferito: ["El del asma se desmaya de hambre y cae sobre {A}, que se lleva un codazo."],
        male: ["El del asma jadea tan fuerte que los zombis llegan a la puerta: {A} queda fuera."]
      },
      ferita: {
        ok: [
          "El del asma recuerda un centro médico cercano: llega jadeando y {A} consigue vendas.",
          "El del asma susurra dónde están las gasas, porque no le da el aire para más, y {A} se cura."
        ],
        scappa: ["El del asma se queda sin aliento y se sienta en un murete: {A} sigue por su cuenta."],
        ferito: ["El del asma resopla sobre la herida de {A}, que la siente arder todavía más."],
        male: ["El del asma intenta correr a ayudar y se desploma, y {A} queda fuera."]
      },
      panico: {
        ok: [
          "El del asma tropieza con una pila de sillas: el estruendo atrae a la horda y {A} huye por el otro lado.",
          "El del asma se esconde en un armario y {A} en el de al lado. ¦ Respira bajito, porfa."
        ],
        scappa: ["El del asma se dobla, jadea y se va en busca de aire. {A} no vuelve a verlo."],
        ferito: ["El del asma se cuelga de {A} para sostenerse y le estira un brazo."],
        male: ["El resuello del asmático retumba en el silencio, y {A} queda fuera."]
      }
    },
    "El conspiranoico que cree que son actores": {
      tag: "r",
      fame: {
        ok: [
          "El conspiranoico dice que las reservas son un test del gobierno y halla una caja para {A}. ¦ Acertó, de pura suerte.",
          "El conspiranoico grita que el súper es un montaje: al entrar, {A} encuentra los estantes llenos."
        ],
        scappa: ["El conspiranoico desaparece, convencido de que el hambre es un invento. A {A} le queda la panza vacía."],
        ferito: ["El conspiranoico dice que la comida está trucada. {A} la come igual y se intoxica."],
        male: ["El conspiranoico rechaza la comida porque es una trampa y convence a {A}, que, por hambre, queda fuera."]
      },
      ferita: {
        ok: [
          "El conspiranoico dice que la herida es maquillaje y la limpia con un pañuelo: {A} se cura de rebote.",
          "El conspiranoico rompe su camiseta para vendar, diciendo que todo es una peli. {A} queda como nuevo."
        ],
        scappa: ["El conspiranoico dice que la herida es falsa y se va a buscar las cámaras. {A} se queda ahí."],
        ferito: ["El conspiranoico jura que es un efecto especial y limpia con un trapo sucio: {A} pilla una infección."],
        male: ["El conspiranoico dice que eso es pura salsa de tomate, y {A} queda fuera."]
      },
      panico: {
        ok: [
          "El conspiranoico les grita a las cámaras ocultas: la horda corre hacia la voz y {A} huye por el otro lado.",
          "El conspiranoico va hacia los zombis llamándolos actores: mientras lo entiende, {A} se esfuma."
        ],
        scappa: ["El conspiranoico ve una cámara en un poste y corre tras ella gritando. {A} no lo ve más."],
        ferito: ["El conspiranoico empuja a un zombi para desenmascararlo y {A} cae en el forcejeo."],
        male: ["El conspiranoico dice que se queden quietos, que son actores. No lo eran: {A} queda fuera."]
      }
    },
    "Loro parlanchín": {
      tag: "r",
      fame: {
        ok: [
          "El loro entra por una ventana rota, señala un estante con la pata y {A} halla latas. ¦ Y repite todo.",
          "El loro se mete en una panadería abandonada y vuelve con un mendrugo para {A}."
        ],
        scappa: ["El loro ve un huerto de frutales y se va sin decir ni una palabra. A {A} le queda un puñado de semillas."],
        ferito: ["El loro picotea la mano de {A} para robarle el pan: un pellizco que arde, y el pan es suyo."],
        male: ["El loro repite palabras de comida, pero no la encuentra: {A} queda fuera."]
      },
      ferita: {
        ok: [
          "El loro repite “doctor, doctor” y un médico asustado le tira a {A} una venda por la ventana.",
          "El loro vuela a buscar una gasa al techo de una ambulancia y la deja caer junto a {A}."
        ],
        scappa: ["El loro se va volando mientras repite la última frase de {A} y no vuelve."],
        ferito: ["El loro imita los gritos de dolor demasiado bien: llega la horda y {A} se salva por poco."],
        male: ["El loro repite los gritos de dolor y atrae a la horda: {A} queda fuera."]
      },
      panico: {
        ok: [
          "El loro imita una sirena desde un techo lejano: los zombis corren allá y {A} se larga. ¦ Qué talento.",
          "El loro chilla “¡todos fuera!” desde un balcón lejano: los zombis se giran hacia allá y {A} se va."
        ],
        scappa: ["El loro alza vuelo y se posa en un techo lejano. {A} lo ve desaparecer."],
        ferito: ["El loro se agarra al pelo de {A} y picotea de miedo: dolor tremendo y nada más."],
        male: ["El loro repite a todo volumen el grito de {A} y llega la horda: {A} queda fuera."]
      }
    },
    "El hipocondríaco en pánico": {
      fame: {
        ok: [
          "El hipocondríaco trae una mochila de vitaminas y galletas para cada enfermedad: {A} come gratis.",
          "El hipocondríaco dice que comer es peligroso, pero trae diez barritas: {A} se las queda todas."
        ],
        scappa: ["El hipocondríaco descubre que tiene todas las enfermedades y se va a buscar cama. {A} se queda."],
        ferito: ["El hipocondríaco le pasa a {A} una pastilla al azar: una noche entera de náuseas."],
        male: ["El hipocondríaco dice que comer hace mal, y con {A} funciona demasiado bien: queda fuera."]
      },
      ferita: {
        ok: [
          "El hipocondríaco lleva un kit de emergencia y cura a {A} con una meticulosidad perfecta.",
          "El hipocondríaco cuenta los síntomas de {A} uno por uno y da con el remedio. ¦ Cuarenta y dos chequeos."
        ],
        scappa: ["El hipocondríaco se descubre una herida imaginaria y corre a que lo revisen. {A} se queda ahí."],
        ferito: ["El hipocondríaco venda a {A} de pies a cabeza: se salva, pero no puede moverse por horas."],
        male: ["El hipocondríaco diagnostica una enfermedad rara. Mientras, llega la horda y {A} queda fuera."]
      },
      panico: {
        ok: [
          "El hipocondríaco tropieza con un carrito y el estrépito llama a la horda: {A} se va por el otro lado.",
          "El hipocondríaco se pone tres mascarillas y saca a {A} del caos: nadie los frena. ¦ La higiene sirve."
        ],
        scappa: ["El hipocondríaco nota un síntoma mortal y corre en busca de un hospital. {A} lo ve alejarse."],
        ferito: ["El hipocondríaco se aferra a {A} del terror: un hombro zafado, pero se sigue."],
        male: ["Frente a la horda, el hipocondríaco para a tomarse el pulso: {A} espera un segundo de más y queda fuera."]
      }
    },
    "El pillo que te roba las reservas": {
      tag: "s",
      fame: {
        ok: [
          "El pillo vacía un almacén y por una vez comparte con {A}. ¦ Caso único en la historia.",
          "El pillo le roba un carrito de víveres a otro grupo y le deja la mitad a {A} sin que nadie lo vea."
        ],
        scappa: ["El pillo roba las últimas reservas de {A} y se pierde en lo oscuro, con la mochila mucho más pesada."],
        ferito: ["El pillo roba las latas y {A} lo persigue: resbala con una cáscara y se lastima la rodilla."],
        male: ["El pillo roba la última lata de {A} justo cuando hacía falta: queda fuera."]
      },
      ferita: {
        ok: [
          "El pillo roba medicinas de una farmacia cerrada y se los lleva a {A} con sonrisa culpable.",
          "El pillo birla un botiquín a un grupo distraído y cura a {A}. ¦ Robo con buen fin."
        ],
        scappa: ["El pillo roba el botiquín y se escapa. {A} se queda con la herida."],
        ferito: ["El pillo le roba la venda a {A} y la herida queda al aire: doble dolor."],
        male: ["El pillo roba la única medicina que quedaba y {A} no lo logra: queda fuera."]
      },
      panico: {
        ok: [
          "El pillo lanza a la calle el botín robado: la horda va tras él y {A} se escabulle en el barullo.",
          "El pillo estrella una cartera contra un escaparate lejano: los zombis van allá y {A} pasa. ¦ Total, era robada."
        ],
        scappa: ["En el pánico, el pillo agarra la mochila de {A} y sale corriendo. La mochila desaparece con él."],
        ferito: ["El pillo empuja para pasar primero y {A} se lleva un buen golpe en el costado."],
        male: ["El pillo entrega a {A} a los zombis en vez de su mochila: queda fuera."]
      }
    },
    "El que confía en los zombis": {
      fame: {
        ok: [
          "El que confía en los zombis abre una despensa creyendo hallar amigos: hay comida para {A}.",
          "El que confía en los zombis explora un sótano oscuro y sale con conservas para {A}."
        ],
        scappa: ["El que confía en los zombis se cruza con un grupo y se va con ellos, seguro de que son amigos. {A} se queda."],
        ferito: ["El que confía en los zombis le ofrece un sándwich a uno: {A} se lleva sin querer un mordisco en el dedo."],
        male: ["El que confía en los zombis les regala toda la comida a sus nuevos amigos y {A}, sin comer, queda fuera."]
      },
      ferita: {
        ok: [
          "El que confía en los zombis saluda a gritos a un grupo lejano: los zombis van allá y {A} se cura.",
          "El que confía en los zombis toma la calle más tranquila y por suerte lleva a {A} a una clínica vacía."
        ],
        scappa: ["El que confía en los zombis va a saludar a una horda, seguro de conocerlos. {A} no vuelve a verlo."],
        ferito: ["El que confía en los zombis le da la mano a uno: {A} tira para apartarlo y se desgarra un músculo."],
        male: ["El que confía en los zombis lleva a {A} con un grupo de nuevos amigos, y {A} no vuelve."]
      },
      panico: {
        ok: [
          "El que confía en los zombis los llama desde un balcón: la horda se amontona abajo y {A} sale por atrás.",
          "El que confía en los zombis les abre la puerta de una tienda: la horda se mete y {A} sale por atrás."
        ],
        scappa: ["El que confía en los zombis ve un viejo amigo en la horda y corre a abrazarlo. {A} no vuelve a verlo."],
        ferito: ["El que confía en los zombis empuja a {A} hacia un nuevo amigo: mordisco en el hombro, pero de refilón."],
        male: ["El que confía en los zombis le presenta {A} a toda la horda, y {A} no sale de esa."]
      }
    }
  },
  senza: {
    orda: {
      ok: [
        "Ya sin arma, {A} trepa a un farol y espera a que la horda pierda el rastro.",
        "{A} se encierra en un auto con los seguros puestos hasta que pasa la horda. ¦ Sin radio, pero vale.",
        "Sin arma, {A} evita heroicidades: se mete bajo una camioneta y la horda pasa. ¦ Técnica alfombra.",
        "{A} tira una botella a un escaparate del otro lado: la horda corre allá, {A} para acá.",
        "{A} abre un hidrante a patadas: el chorro tumba la primera fila y la calle queda libre.",
        "Sin arma, {A} imita el andar zombi, brazos al frente: la horda no nota nada. ¦ Actuación de premio."
      ],
      ferito: [
        "A mano limpia contra la horda: {A} sale de esa, pero con un mordisco de refilón.",
        "{A} se defiende con un letrero arrancado al paso: sale de esa, pero con la mano raspada.",
        "{A} rechaza a un zombi con un cubo de basura y con el golpe se tuerce la muñeca.",
        "Sin arma, {A} huye abriendo una puerta a patadas: la puerta cede, el dedo gordo casi.",
        "{A} empuja un contenedor contra la horda y se abre paso, pero la tapa le cae en los dedos.",
        "Sin arma, {A} avanza a codazos: la horda queda atrás, el codo duele."
      ],
      male: [
        "Sin arma, {A} solo puede correr. No basta.",
        "{A} intenta saltar un portón sin nada con qué mantenerlos a raya. El portón es muy alto.",
        "Con las manos vacías, {A} da con un callejón sin salida: la horda lo cierra y fin.",
        "{A} busca un palo cualquiera, pero la horda llega antes que el palo. ¦ El palo llegó tarde.",
        "Sin arma, {A} confía en el silencio, pero rueda una lata. La horda entera se gira a la vez.",
        "{A} le tira a la horda un zapato, luego el otro. Se acaban los zapatos, los zombis no.",
        "{A} se esconde tras un cartel publicitario. El cartel se cae, la horda sigue en pie."
      ]
    },
    notte: {
      ok: [
        "Sin refugio, {A} pasa la noche en un contenedor. ¦ Nadie mira ahí, ni quiere.",
        "{A} pasa la noche en el techo de un autobús, con la escalera recogida. ¦ Estrellas incluidas.",
        "{A} duerme en lo alto de un tobogán: los zombis pasan debajo sin levantar la cabeza.",
        "Sin techo, {A} se encierra en la cabina de una grúa y espera el alba a veinte metros.",
        "Sin refugio, {A} duerme en un escaparate, entre los maniquíes. ¦ Nadie nota la diferencia.",
        "{A} pasa la noche en la canasta más alta de una noria parada: abajo, los zombis dan vueltas."
      ],
      ferito: [
        "{A} duerme a la intemperie: al alba tiembla de la cabeza a los pies.",
        "{A} duerme en un sótano inundado: al alba tiene fiebre y los huesos molidos.",
        "Sin techo, {A} duerme en un banco y despierta con la espalda agarrotada.",
        "{A} pasa la noche en un árbol y al alba baja de golpe: cede una rama, y el tobillo también.",
        "Sin techo, {A} duerme bajo un portal: al alba el cuello ya no gira.",
        "{A} se duerme en la caja de un camión de ladrillos. Al alba duele todo."
      ],
      male: [
        "Sin techo, la noche es larga: {A} no la ve terminar.",
        "{A} elige un zaguán cualquiera para dormir. Era el zaguán equivocado.",
        "Sin refugio, {A} se duerme en un auto con la ventanilla baja: al alba no queda a quién despertar.",
        "{A} enciende un fuego en medio del parque para calentarse. Se ve de lejos, y de noche no solo miran el fuego.",
        "Sin refugio, {A} camina toda la noche para no dormirse. Al alba las piernas ceden, la horda no.",
        "{A} halla cama en una tienda de colchones. En la cama de al lado alguien se incorpora.",
        "Sin techo, {A} se acuesta en una jardinera oscura. La jardinera no estaba vacía."
      ]
    },
    assedio: {
      ok: [
        "La horda pilla a {A} al descubierto, pero hay un auto: a meterse debajo hasta que pasen.",
        "Llega la horda, {A} trepa a una torre de luz y espera. ¦ Menos mal: los zombis no trepan.",
        "Sin muros, {A} baja por una alcantarilla y cierra la tapa: arriba la horda pasea.",
        "{A} entra a una lavandería de monedas y se encierra atrás: la horda golpea el cristal y se va.",
        "Sin refugio, {A} sube a un columpio altísimo de la feria y encoge las piernas: la horda pasa debajo.",
        "Llega la horda y {A} se mete en un conducto de aire: fuera, puñetazos; dentro, a reptar."
      ],
      ferito: [
        "Sin muros, {A} huye entre los autos y sale con un arañazo en la espalda.",
        "La horda sorprende a {A} en plena calle: a huir saltando de auto en auto, y un salto sale mal.",
        "{A} se atrinchera tras un puesto del mercado: aguanta, pero una caja de naranjas le cae en el hombro.",
        "Sin refugio, {A} rompe la puerta de una tienda para entrar y se corta la mano con el vidrio.",
        "{A} tranca la puerta de un bar con el congelador de helados: la puerta aguanta, la espalda no tanto.",
        "Sin refugio, {A} salta de un balcón a un seto: la horda queda arriba, los arañazos se quedan puestos."
      ],
      male: [
        "Sin refugio y con la horda alrededor, {A} no tiene adónde ir.",
        "{A} no tiene dónde encerrarse: la horda cierra el cerco en mitad de la plaza.",
        "{A} corre hacia la única puerta abierta de la calle. La horda llega un paso antes.",
        "Sin muros ni techo, a {A} el asedio le dura poco: la plaza se llena por todos lados.",
        "Sin refugio, {A} se encierra en un quiosco de diarios. Hasta las paredes son de papel.",
        "{A} llama a todas las puertas de la calle. Solo una se abre, y no es una cálida bienvenida.",
        "La horda cierra las dos salidas de la calle y {A} queda en medio, sin una puerta que trancar."
      ]
    },
    fuga: {
      ok: [
        "Sin transporte, {A} huye a pie, y corre bien: la horda queda atrás.",
        "{A} huye saltando de techo en techo: la horda se queda abajo mirando.",
        "A pie, {A} toma la senda de las vías: los zombis tropiezan en las traviesas, {A} no.",
        "{A} halla una bici sin cadena y se lanza cuesta abajo hasta el río. ¦ Frenos no incluidos.",
        "Sin transporte, {A} sigue el lecho seco del canal: la horda, en la ribera, se equivoca de rumbo.",
        "{A} se deja llevar por la cinta de una cantera hasta lo alto del cerro. ¦ El mejor viaje de la semana."
      ],
      ferito: [
        "A pie, {A} huye, pero salta un murete y cae mal sobre una rodilla.",
        "{A} huye a pie por una obra y se corta una pierna con una chapa.",
        "{A} baja corriendo una escalinata y hace el último tramo sobre el trasero.",
        "Sin transporte, {A} cruza un campo de zarzas: la horda frena, las piernas de {A} no. ¦ Puro arañazo.",
        "A pie, {A} corta por el bosque y una rama baja le da en la frente. La horda, al menos, está lejos.",
        "{A} salta de un puentecito al río: la horda no se zambulle, pero el agua era menos honda de lo previsto."
      ],
      male: [
        "A pie nadie escapa de una horda entera: para {A} la huida termina ahí.",
        "{A} corre y corre, pero la horda no se cansa nunca: al final de la calle hay un muro.",
        "Sin transporte, {A} prueba el atajo del paso subterráneo. El paso estaba lleno.",
        "{A} intenta huir en un auto sin llaves: el motor no arranca, la horda sí.",
        "A pie, {A} espera en la parada un autobús que no pasa hace semanas. La horda sí pasa.",
        "Sin transporte, {A} se cuela en el grupo que huye. El grupo corre más.",
        "{A} corre al puente, pero el puente está levantado. Detrás la horda, delante el vacío."
      ]
    },
    fame: {
      ok: [
        "Sin nadie al lado, {A} halla una lata de atún en un auto abandonado. ¦ Cena de gala.",
        "{A} halla una máquina expendedora llena y la abre de una pedrada. ¦ Menú: galletas y chocolate.",
        "Sin compañía, {A} vacía la despensa de un bar: patatas fritas, aceitunas y un refresco tibio.",
        "{A} encuentra una higuera en un patio y come mientras quede.",
        "{A} halla una huerta tras una escuela: tres zanahorias, una col y paz absoluta. ¦ Menú de guardería.",
        "Sin compañía, {A} abre la cesta de un picnic nunca empezado: hasta mantel hay."
      ],
      ferito: [
        "Sin nadie con quien buscar, {A} come lo que encuentra y la panza protesta toda la noche.",
        "{A} se come una lata hinchada. No era buena idea.",
        "{A} abre una lata con una piedra y se corta un dedo con el borde.",
        "Por unas galletas, {A} trepa a un estante que se vuelca. ¦ Las galletas, a salvo.",
        "{A} pelea con una gaviota por un sándwich: el sándwich se salva, el dedo no tanto.",
        "Sin compañía, {A} come bayas nunca vistas. Riquísimas, hasta medianoche."
      ],
      male: [
        "Sin nadie y con el hambre apretando, {A} entra en el peor sitio por un paquete de galletas.",
        "{A} sale a buscar comida demasiado lejos, y no encuentra el camino de vuelta.",
        "{A} huele pan en un horno. No era pan, y no era un horno cualquiera.",
        "Sin nadie que vigile, {A} se pone a comer en plena calle. La horda también tiene hambre.",
        "{A} sigue el humo de una parrillada. Alrededor hay diez de pie, y ninguno respira.",
        "{A} abre la cámara de un restaurante buscando comida. Dentro buscaban lo mismo.",
        "Por hambre, {A} sacude una máquina trabada. El ruido trae la golosina, y a toda la horda."
      ]
    },
    ferita: {
      ok: [
        "Sin nadie al lado, {A} desinfecta la herida con aguardiente de un bar y aprieta los dientes. ¦ Salud.",
        "{A} halla un botiquín en un auto de policía y se cura sin ayuda.",
        "{A} entra a una farmacia vacía y hay de todo: gasas, tiritas y una aspirina. ¦ Sin receta.",
        "Sin ayuda, {A} se venda la pierna con cinta de una obra: aguanta de maravilla.",
        "{A} halla una veterinaria abierta: gasas para perros, pero funcionan. ¦ Cono aparte.",
        "Sin ayuda, {A} sigue un viejo manual de primeros auxilios, página por página: la venda aguanta."
      ],
      ferito: [
        "Nadie que cure a {A}: la herida se queda, y arde.",
        "{A} se venda la herida con una camiseta. Aguanta, más o menos.",
        "{A} intenta coserse el brazo con hilo de pescar. No queda bonito, pero sujeta.",
        "Sin ayuda, la herida de {A} se hincha: a seguir cojeando.",
        "{A} limpia el corte con vinagre de cocina: arde, y quién sabe si sirve.",
        "Sin ayuda, {A} aprieta demasiado la venda: para la sangre, pero la mano hormiguea."
      ],
      male: [
        "Sin nadie que eche una mano, la herida de {A} empeora hasta el final.",
        "La herida de {A} se infecta, y sin nadie que ayude no hay nada que hacer.",
        "{A} busca una farmacia para la herida, pero la farmacia ya tiene clientes. ¦ Y hacen fila.",
        "Sin nadie que cubra la espalda, {A} para a vendarse en mitad de la calle. Demasiado rato.",
        "{A} para a descansar diez minutos por la herida. La horda no hace pausas.",
        "El olor de la herida viaja con el viento y {A} se entera cuando la calle ya está llena.",
        "Sin nadie que sostenga la linterna, {A} busca vendas a oscuras. A oscuras había algo más."
      ]
    },
    panico: {
      ok: [
        "Sin nadie al lado, {A} se encierra en un armario y cuenta hasta mil. Funciona.",
        "{A} se esconde en el tambor de una lavadora. Nadie mira ahí. ¦ Centrifugado evitado.",
        "{A} respira despacio dentro de una cabina telefónica hasta que la horda pasa de largo.",
        "En pleno pánico, {A} se mete en un cine cerrado y espera al fondo, a oscuras, a que haya silencio.",
        "{A} se detiene, cierra los ojos y cuenta respiraciones. Al abrirlos, la turba ya corrió a otra parte.",
        "En el pánico, {A} sigue las flechas verdes de la salida de emergencia. ¦ Por algo las ponen."
      ],
      ferito: [
        "Sin nadie al lado y con pánico, {A} huye escalera abajo y hace la mitad rodando.",
        "En el pánico, {A} tumba una puerta a hombrazos: se pasa, pero el hombro suena raro.",
        "En el pánico, {A} salta una baranda y se pela las dos rodillas.",
        "{A} se esconde corriendo en un trastero y se da con un estante. ¦ Chichón de autor.",
        "En el pánico, {A} empuja una puerta que dice “tire”. La nariz lo recordará.",
        "{A} se lanza bajo una mesa de mármol y el borde deja un buen chichón."
      ],
      male: [
        "En el pánico, sin nadie que diga “para”, {A} corre al medio de la horda.",
        "En el pánico, {A} abre la puerta equivocada. Del otro lado está la horda.",
        "En el pánico, {A} sube al último piso. Las escaleras terminan ahí, la horda no.",
        "Sin nadie que ponga calma, el pánico lleva a {A} derecho al centro de la plaza. ¦ Mal rumbo.",
        "En el pánico, {A} grita. Contestan muchos, y todos con el mismo gruñido.",
        "{A} sigue a la multitud sin mirar. La multitud iba para el lado malo.",
        "En el pánico, {A} se encierra en un ascensor. En la planta baja, las puertas se abren a la horda."
      ]
    }
  },
  ancora: {
    orda: {
      ok: ["Vuelve la horda, pero {A} ya se sabe el truco y cruza a la otra acera.", "{A} no cambia de método, y la horda no aprende: otra superada."],
      ferito: [
        "En la refriega, {A} se lleva un golpe en el hombro, pero la horda queda atrás.",
        "{A} sale de la horda a la carrera, con un corte en la barbilla y mucho polvo encima."
      ]
    },
    notte: {
      ok: ["Otra noche, las mismas manías: {A} revisa todo dos veces y duerme.", "Para {A} la noche pasa despacio, pero pasa: fuera, solo pasos lejanos."],
      ferito: [
        "{A} se levanta a oscuras, choca con una esquina y acaba la noche con la rodilla hinchada.",
        "Una pesadilla, una caída de la cama: {A} despierta con una costilla que protesta."
      ]
    },
    assedio: {
      ok: [
        "Los zombis llaman hasta el alba. {A} no abre, como siempre.",
        "{A} conoce cada ruido del lugar: la horda empuja, todo aguanta, y al alba hay silencio."
      ],
      ferito: [
        "Salta una astilla en pleno asedio y le da a {A} en el brazo. Las defensas aguantan.",
        "{A} hace guardia toda la noche y frena cada empujón: el sitio aguanta, el hombro mucho menos."
      ]
    },
    fuga: {
      ok: ["{A} ya conoce el camino: la horda queda como una mancha a lo lejos.", "Misma huida, otra dirección: {A} deja a la horda mirando."],
      ferito: [
        "Un bache, un brinco: {A} se da en la frente, pero la huida sigue.",
        "{A} despista a la horda, pero una maniobra brusca deja un moretón así de grande."
      ]
    },
    fame: {
      ok: [
        "Hay pocas reservas, pero bien repartidas: hoy {A} también come algo caliente.",
        "Al fondo de una alacena hay una caja olvidada: {A} y compañía van a medias."
      ],
      ferito: ["Buscando comida cede un estante y le cae a {A} en el pie.", "Aparece la cena, pero la navaja resbala y {A} se corta un dedo."]
    },
    ferita: {
      ok: [
        "Vendas limpias, manos firmes: esta vez {A} también se levanta.",
        "El compañero ya sabe dónde meter mano: la venda de {A} queda lista en un momento."
      ],
      ferito: ["La cura aguanta a medias: {A} sigue apretando los dientes.", "El corte de {A} se vuelve a abrir en el camino: se sigue, pero despacio."]
    },
    panico: {
      ok: [
        "Todos corren, pero {A} y compañía ya eligieron la salida buena.",
        "Basta una seña: {A} sigue al compañero fuera del tumulto antes de que se cierre."
      ],
      ferito: ["En el tumulto alguien le pisa el pie a {A}. Alguien con botas.", "{A} sale del gentío con una manga arrancada y un codo morado."]
    }
  },
  finale: {
    alba: [
      "Al alba llega el rescate y encuentra a {A}, en pie entre los escombros. ¦ Sin creérselo ni un poco.",
      "Sale el sol sobre una ciudad vacía. Se acercan las sirenas: {A} lo logró. ¦ Primera ducha en días.",
      "Al alba un camión del ejército frena ante {A}: hay un lugar, y es suyo. ¦ Con ventanilla.",
      "La radio carraspea: “Zona segura al norte”. La única voz que contesta es la de {A}. ¦ No queda nadie más.",
      "Al alba la ciudad calla. {A} sale a la calle, alza los brazos y nadie contesta con un gruñido. ¦ Qué paz.",
      "Un tren de rescate entra despacio: en el andén hay una sola persona, y es {A}. ¦ Y llegó puntual.",
      "Al alba {A} pinta en un muro “sigo aquí”. Una hora después, un avión pasa y mueve las alas.",
      "{A} abre la ventana: ni un gruñido, solo pajaritos. El apocalipsis perdió. ¦ Desayuno, por fin.",
      "Los soldados abren la zona segura: “¿Cuántos son?”. {A} mira alrededor: “Con una cama basta”. ¦ O dos.",
      "Al alba el mar trae un barco de rescate: desde el muelle, {A} agita la chaqueta.",
      "Las campanas suenan solas con el viento y {A} cruza la plaza vacía, sin prisa. Se terminó de verdad.",
      "Los rescatistas buscan casa por casa. En la última puerta abre {A}: “Ya era hora”. ¦ Y hay café."
    ],
    elicottero: [
      "Al alba llega el helicóptero, con lugar para una sola persona: sube {A}. Abajo saluda {B}. ¦ Sin mucho entusiasmo.",
      "El helicóptero baja al techo: un solo lugar, y sube {A}. Desde abajo mira {B}. ¦ Se llama suerte.",
      "El piloto cuenta los asientos y halla uno: le toca a {A}. En el techo queda, saludando, {B}.",
      "Una sola escalerilla, un solo lugar: arriba va {A}. Abajo, mirando al cielo, {B}. ¦ Suerte."
    ]
  },
  eventi: {
    incontro: {
      intro: [
        "En el súper queda una última lata: {A} y {B} le ponen la mano encima a la vez. ¦ Nadie suelta.",
        "En la farmacia, ante la última gasa, {A} y {B} se miran. {B} mira además la mochila de {A}.",
        "En la gasolinera {A} se topa con {B}, bidón en mano. {B} enseguida le echa el ojo a la mochila de {A}.",
        "{A} entra a un bar por agua: tras la barra ya está {B}, sin quitar ojo a las cosas de {A}. ¦ Tensión.",
        "Dos linternas se cruzan en un garaje: son {A} y {B}. Y la mochila de {A} está mucho más llena.",
        "En el mercado, {A} y {B} buscan la misma caja de agua. Entonces {B} ve lo que lleva {A}. ¦ Se le van los ojos.",
        "En una escuela vacía, {A} y {B} abren el mismo comedor por puertas distintas. La mochila de {A} tienta.",
        "{A} y {B} se cubren de la lluvia en la misma parada. {B} cuenta con la mirada las cosas de {A}.",
        "En un camping desierto hay una fogata apagada, {A} y {B}. A {B} se le van los ojos a la mochila.",
        "Al puente llegan {A} y {B} por lados opuestos. {B} mira la mochila de {A}, mucho más llena que la suya."
      ],
      ruba: {
        arma: [
          "Mientras {A} bebe, {B} saca el arma de la mochila y se pierde entre los estantes. ¦ Manos ágiles.",
          "{B} pide ver el arma “un momentito”. {A} la presta, y {B} sale corriendo con ella.",
          "Un ruido al fondo: {A} se gira, y al mirar de nuevo ya no está el arma. Ni {B}.",
          "{B} propone cambiar el arma de {A} por una linterna. La linterna no tiene pilas, y {B} ya está lejos.",
          "{A} apoya el arma para atarse un zapato. Lo que dura un nudo, y el arma ya es de {B}. ¦ La próxima, doble nudo."
        ],
        rifugio: [
          "{B} sigue a {A} hasta el refugio, espera a que salga por agua y tranca la puerta desde dentro.",
          "{B} avisa que viene una horda. {A} sale a mirar y al volver el refugio está cerrado por dentro.",
          "Al refugio de {A} llama {B}, muy sonriente. Media hora después, dentro está {B}, con la llave. ¦ Visita modelo.",
          "{B} cambia el candado del refugio mientras {A} busca leña. La llave vieja ya no gira.",
          "{A} le dibuja a {B} el camino al refugio, por amabilidad. {B} conoce un atajo. ¦ Saldrá caro."
        ],
        trasporto: [
          "{B} sube al vehículo de {A} con una excusa, gira la llave y arranca. ¦ Ni un adiós.",
          "Mientras {A} carga las provisiones, {B} salta al volante y se va con el vehículo.",
          "{B} se ofrece a llenarle el tanque a {A}: lleno el tanque, el vehículo dobla la esquina con {B}.",
          "{B} le pide a {A} una vuelta de prueba. La vuelta es larguísima, y no incluye regreso.",
          "{A} se baja a quitar una rama del camino. Al darse la vuelta, el vehículo se va con {B}."
        ],
        compagno: [
          "{B} le promete al compañero de {A} un sitio más seguro y más comida. El compañero cambia de equipo. ¦ Traición.",
          "{B} habla largo y bajito con el compañero de {A}. Al final se van juntos.",
          "{B} comparte su lata con el compañero de {A}. Con eso basta: se queda con {B}. ¦ Precio: una lata.",
          "{B} cuenta un chiste y el compañero de {A} ríe por primera vez. Se van juntos.",
          "El compañero de {A} pregunta a {B}: “¿Cuánto duermen allá?”. “Ocho horas”. Ya lleva la mochila puesta. ¦ Mejores condiciones."
        ]
      },
      guai: {
        arma: [
          "El compañero de {A} deja caer el arma con gran estruendo: la mano de {B} llega antes. ¦ Gracias, socio.",
          "El compañero de {A} le presta el arma a {B} “un momentito”. El momentito dura para siempre."
        ],
        rifugio: [
          "El compañero de {A} le abre el refugio a {B}, creyendo hacer bien. Ahora dentro manda {B}.",
          "El compañero de {A} le explica a {B} dónde está el refugio y cómo se abre. {B} agradece y llega antes."
        ],
        trasporto: [
          "El compañero de {A} deja las llaves puestas. {B} agradece y arranca con el vehículo. ¦ Ay, las llaves.",
          "El compañero de {A} se duerme vigilando el vehículo. Al despertar, se aleja con {B} al volante."
        ],
        compagno: [
          "El compañero de {A} se va detrás de {B} creyendo que es {A}. Nadie le corrige. ¦ Vista de águila.",
          "El compañero de {A} se pierde por los pasillos, lo encuentra {B} y se lo queda. ¦ Quien halla un amigo…"
        ]
      },
      difende: {
        arma: [
          "{B} estira la mano hacia la mochila, pero {A} muestra bien el arma. {B} recapacita. ¦ Bastó mirarse.",
          "{B} ronda la mochila, pero {A} tiene el arma a la vista todo el rato. Nada que hacer.",
          "{A} no dice nada: solo sostiene el arma. {B} saluda y se va con las manos vacías.",
          "{B} da un paso hacia la mochila. {A} cambia el arma de mano, y el paso vuelve atrás."
        ],
        compagno: [
          "{B} alarga las manos, pero el compañero de {A} se planta en medio: nada que hacer. ¦ Buen compañero.",
          "El compañero de {A} no le quita ojo a {B} ni un segundo. {B} capta la indirecta y cambia de rumbo.",
          "Mientras {A} descansa, el compañero monta guardia. {B} ronda la mochila una hora y se rinde.",
          "{B} señala algo a espaldas de {A}. El compañero de {A} ni se gira: truco viejo.",
          "El compañero de {A} se sienta sobre la mochila y ya no se levanta. {B} espera un rato y se despide."
        ],
        fortuna: [
          "{B} va por la mochila de {A}, pero suena un gruñido entre los estantes: a correr, cada cual con lo suyo.",
          "{B} espera el momento justo, pero {A} nunca suelta la mochila. El momento no llega.",
          "Salta la alarma de un auto y llega la horda: {A} y {B} huyen en direcciones opuestas, mochilas incluidas.",
          "{B} mete la mano en la mochila de {A} y halla una ratonera. ¦ Era para las ratas.",
          "{B} se acerca a la mochila de {A}, pero cruje el piso y {A} se gira. A disimular, y adiós."
        ]
      },
      allea: [
        "{A} y {B} se miran y parten la lata a la mitad: esta noche hacen equipo. ¦ Hasta mañana.",
        "En vez de pelear, {A} y {B} se encierran en el mismo sitio: esta noche se duerme por turnos.",
        "{B} propone un pacto: una noche juntos y después cada cual por su lado. {A} acepta. ¦ Sin compromiso.",
        "Fuera se oyen pasos arrastrados. {A} y {B} deciden que esta noche mejor ser dos.",
        "{A} le ofrece a {B} un sorbo de agua. La rivalidad sigue mañana.",
        "{A} tiene cerillas, {B} la leña. Por esta noche la guerra puede esperar. ¦ Cuentas claras.",
        "{A} y {B} tiran una moneda: sale “juntos”. Hasta el alba se cubren las espaldas.",
        "{B} tiende la mano y {A} la estrecha: esta noche cuatro ojos ven más que dos."
      ]
    },
    duello: {
      intro: [
        "Un helicóptero baja al techo del hospital. El piloto grita: “¡Un solo lugar!”. {A} y {B} corren.",
        "Una voz por radio: “Helicóptero en el techo de la alcaldía, un lugar”. {A} y {B} se miran y salen.",
        "Ruido de aspas sobre la ciudad: ¡el rescate! Pero el piloto alza un dedo: solo uno. {A} y {B} corren.",
        "La bengala funciona: llega un helicóptero, “¡Hay sitio para uno!”. {A} y {B} salen disparados.",
        "Un megáfono desde el cielo: “¡Último vuelo, un solo lugar!”. {A} y {B} sueltan todo y van al techo.",
        "Una luz gira sobre los edificios: un helicóptero con un asiento libre. {A} y {B} lo ven a la vez.",
        "Un helicóptero roza el techo de la estación: “¡Una persona, ya!”. {A} y {B} ya están en la calle."
      ],
      corsa: {
        con: [
          "Carrera al techo: con su vehículo, {A} llega antes y agarra la escalerilla. {B} va a medio camino.",
          "{A} exprime el vehículo y llega antes. {B} ve la escalerilla de lejos.",
          "El vehículo marca la diferencia: {A} ya está bajo el helicóptero y {B} aún debe doblar la esquina.",
          "{A} saca hasta el último metro del vehículo y llega bajo las aspas. A {B} apenas se le ve, calle abajo.",
          "{A} encuentra la calle libre, {B} un atasco de zombis. A la escalerilla llega antes {A}.",
          "{A} ni frena: deja el vehículo al pie del edificio y sube. {B} oye los pasos dos pisos más arriba."
        ],
        senza: [
          "Sin vehículo, solo piernas: {A} corre como nunca y llega antes que {B}.",
          "{A} corta por los patios y llega antes a pie, mientras {B} se mete en un callejón sin salida.",
          "A pie, {A} toma la escalera de incendios y llega antes. {B} eligió el ascensor. ¦ No funcionaba.",
          "{A} corre sin mirar atrás. Detrás, {B} tropieza con una tubería: al techo llega antes {A}.",
          "{A} halla abierta la escalera de servicio y sube de tres en tres. {B} todavía empuja el portón."
        ]
      },
      scaletta: {
        prima: {
          con: [
            "Las aspas llaman a la horda al techo: {A} la frena con el arma y sube. {B} llega tarde.",
            "{A} sube peldaño a peldaño frenando a la horda con el arma. Cuando llega {B}, la escalerilla ya subió.",
            "El rotor trae zombis al techo. {A} los aparta con el arma y trepa: para {B} no hay lugar.",
            "La horda sale por la puerta del techo: {A} la para con el arma y sube. {B} queda detrás de la puerta.",
            "{A} traba la puerta del techo con el arma y se cuelga de la escalerilla. {B} la revienta: {A} ya vuela."
          ],
          senza: [
            "Sin arma, {A} no se para a pelear: sube y punto. {B} llega un segundo tarde.",
            "{A} sube a mano limpia mientras la horda invade el techo. {B} llega y solo encuentra el viento de las aspas.",
            "{A} salta, agarra el último peldaño y no suelta. {B} llega justo para verle las suelas.",
            "El piloto tiende un brazo y sube a {A} un segundo antes que la horda. Para {B} el brazo no vuelve a bajar."
          ]
        },
        dopo: {
          con: [
            "{B} ya está en la escalerilla, pero la horda sube al techo y la traba. {A} se abre paso con el arma y sube.",
            "La horda rodea la escalerilla antes de que llegue {B}. {A} llega después, se abre paso con el arma y sube.",
            "{B} llega antes, pero debe bajar a defenderse de la horda. {A} sube arma en mano. ¦ Adelantamiento.",
            "{B} ya pisa el primer peldaño, pero un zombi le tira del otro pie. {A} frena a la horda con el arma y sube.",
            "{B} intenta subir, pero el viento mueve la escalerilla. {A} frena a la horda con el arma y la caza al vuelo."
          ],
          senza: [
            "{B} llega antes, pero se rompe un tramo de escalerilla. {A} caza la cuerda de reserva y sube. ¦ Qué suerte.",
            "La horda se le echa a {B}, que debe bajar a defenderse. {A}, a mano limpia, aprovecha y sube.",
            "{B} llega antes y agarra mal: la escalerilla se escapa y queda delante de {A}. Un salto, y arriba.",
            "La horda persigue a {B}, que hizo más ruido. {A} pasa por detrás de todos y trepa. ¦ De puntillas."
          ]
        }
      },
      fine: [
        "El helicóptero despega con {A}. {B} se queda en el techo viéndolo hacerse un puntito. ¦ No se va de pie.",
        "El piloto cierra la puerta: {A} vuela a la zona segura. {B} esperará el próximo viaje. ¦ Si es que hay.",
        "Las aspas se alejan y vuelve el silencio al techo: {A} se salvó, {B} sigue en tierra.",
        "Por la ventanilla, {A} ve encogerse la ciudad y a {B} hecho un puntito en el techo. ¦ Cinturón puesto.",
        "El helicóptero vira al norte con {A} a bordo. {B} baja el brazo y busca la escalera.",
        "“Destino, zona segura”, le dice el piloto a {A}. En el techo, {B} se sienta a esperar el siguiente.",
        "{A} mira abajo y saluda con la mano. {B}, desde el techo, contesta con un gesto menos amable."
      ]
    }
  }
};
// Le scritte dello zombie: in italiano stanno nel motore (js/asta-zombie.js: EMERGENZE, ZOMBIE.duello e ZOMBIE.testi)
window.SG_ASTA_ZOMBIE_SCRITTE = {
  emergenze: {
    orda: { posto: "arma", nome: "La horda", e: "🧟" },
    fuga: { posto: "trasporto", nome: "La huida", e: "🏃" },
    fame: { posto: "compagno", nome: "El hambre", e: "🥫" },
    notte: { posto: "rifugio", nome: "La noche", e: "🌙" },
    assedio: { posto: "rifugio", nome: "El asedio", e: "🚪" },
    ferita: { posto: "compagno", nome: "La herida", e: "🩸" },
    panico: { posto: "compagno", nome: "El pánico", e: "😱" }
  },
  duello: { nome: "El helicóptero" },
  testi: {
    posto: { arma: "🔪 Arma", rifugio: "🏠 Refugio", trasporto: "🚗 Transporte", compagno: "🤝 Compañero" },
    spiega: {
      orda: "Llega una horda: es el turno de las armas.",
      fuga: "Hay que huir: es el turno de los vehículos.",
      fame: "No queda comida: les toca a los compañeros.",
      notte: "Cae la noche: es el turno de los refugios.",
      assedio: "La horda llama a los refugios.",
      ferita: "Alguien se lastima: les toca a los compañeros.",
      panico: "Cunde el pánico: les toca a los compañeros.",
      elicottero: "Un solo lugar: deciden el vehículo y el arma."
    },
    ok: "✅ {n} se salva",
    cura: "💚 {n} se cura",
    male: "💀 {n} queda fuera",
    ferito: "🩹 {n}: una herida",
    scappa: "🏃 El compañero huye",
    perde: {
      arma: "❌ {n} pierde el arma",
      rifugio: "❌ {n} pierde el refugio",
      trasporto: "❌ {n} pierde el transporte",
      compagno: "❌ {n} pierde el compañero"
    },
    fuori: "💀",
    feritoIcona: "🩹",
    vivi: ["🧍", "en pie"],
    alba: "🌅 El alba",
    vince: "🏆 ¡{n} sobrevive!",
    att: "📢 El ruido de antes: ",
    coppia: "🤝 Esta noche en pareja con ",
    incontro: "🛒 El encuentro",
    allea: "🤝 Esta noche hacen equipo",
    sale: "🚁 {n} sube a bordo",
    senza: { trasporto: "A pie", arma: "A mano limpia" },
    classifica: { vince: "🌅 Sobrevive", terra: "🚁 Se queda en tierra", fuori: "💀 Fuera · " },
    chi: "🧟 ¿Quién sobrevive?",
    aCheSiamo: "🧟 el relato: ¿quién sobrevive?",
    maledetta: "atrae a los zombis"
  }
};
