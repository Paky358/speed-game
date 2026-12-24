/* =========================================================
   🎨 DISEGNA E INDOVINA — le parole in SPAGNOLO (24 dic 2026)
   SPENTO: nessuno carica questo file. 1.750 parole: 923 facili e 827 difficili.
   Stessa forma delle liste italiane di js/games/scarabocchio.js: una voce per "|",
   dopo "/" le altre risposte che valgono uguale. Pensate per chi parla spagnolo, non tradotte riga per riga.
   Decisioni e cosa manca per accenderle: docs/giochi/scarabocchio.md
   ========================================================= */
(function () {
  "use strict";
  var FACILI_TESTO = [
    // · animali
    "pluma|pavo real|ardilla|gato/gatito/minino|perro/perrito|caballo|vaca|cerdo/puerco/cochino/chancho/marrano|oveja|gallina|gallo|pollito/polluelo/pollo|" +
    "pato/patito|conejo/conejito|ratón|rana/sapo|pez/pescado|pez dorado/pez naranja/goldfish|pez globo|pájaro/ave|mariposa|abeja/abejorro|hormiga|araña|" +
    "caracol|serpiente/culebra/víbora|tortuga|elefante|jirafa|león|tigre|cebra|mono/chango/mico/simio|gorila|oso|oso polar|oso panda/panda|pingüino|ballena|" +
    "delfín|tiburón|pulpo|cangrejo/jaiba|langosta/bogavante|gamba/camarón/langostino|cocodrilo/caimán|dinosaurio/T rex/tiranosaurio|búho/lechuza/tecolote|" +
    "zorro|lobo|camello/dromedario|canguro|koala|loro/papagayo/perico/cotorra/guacamayo|cisne|lagarto/lagartija|erizo/puercoespín|murciélago|" +
    "medusa/aguamala/aguaviva|estrella de mar|mariquita/catarina/vaquita de San Antonio|mosquito/zancudo|mosca|oruga|cabra/chivo|burro/asno|ciervo/venado|" +
    "reno|hipopótamo|rinoceronte|águila|cigüeña|escorpión/alacrán|foca/león marino/lobo marino|morsa|ostra/ostión|pavo/guajolote|pez payaso|nido|" +
    "colmena/panal|perro salchicha/teckel|dálmata|pez martillo/tiburón martillo|flamenco/flamingo|caballito de mar/hipocampo|telaraña|" +
    // · natura
    "rama|raíz/raíces|bambú|bonsái|planta carnívora|trigo/espiga|planeta Tierra/Tierra/mundo|manzano/árbol de manzanas|sol|luna|estrella|estrella fugaz|" +
    "nube|lluvia|copo de nieve/copo/nieve|rayo/relámpago|arcoíris/arco iris|montaña|volcán|isla|playa|mar/océano|ola|río|cascada/catarata|cueva/caverna|" +
    "caracola/caracol de mar|desierto|bosque|árbol|flor|tulipán|margarita|rosa|girasol|trébol/trébol de cuatro hojas|hoja|césped/pasto/hierba/grama/zacate|" +
    "seta/hongo/champiñón|cactus/cacto|palmera/palma|bellota|gota/gota de agua|Saturno|muñeco de nieve|tornado|charco|" +
    // · cibo
    "gofre/waffle/wafle|brocheta/pincho/kebab/anticucho|refresco/gaseosa/soda|cerveza/birra/chela|vino/copa de vino/botella de vino|cóctel/coctel|taco|" +
    "galleta de jengibre/hombre de jengibre|cáscara de plátano/cáscara de banana/piel de plátano/cáscara de banano|cubito de hielo/hielo/cubito|" +
    "bolsita de té/sobre de té|baguette/barra de pan|cacahuete/maní/cacahuate|" +
    "tarta de bodas/pastel de bodas/torta de bodas/tarta de boda/pastel de boda/torta de boda|frutero/cesta de frutas/canasta de frutas|cereales/cereal|" +
    "bombones/caja de bombones/bombón|espina de pescado/raspa/raspa de pescado/espinas|tortitas/panqueques/hotcakes/pancakes|bastón de caramelo|" +
    "polo/paleta/paleta helada/helado de palo|sándwich/bocadillo/emparedado|calabaza/zapallo/auyama|patata/papa|cruasán/croissant/medialuna/cuernito|pizza|" +
    "helado/cucurucho|tarta/pastel/torta|manzana|plátano/banana/banano/guineo|pera|limón|fresa/frutilla|cereza/guinda|uvas/uva|sandía|piña/ananá|kiwi|coco|" +
    "nuez|aguacate/palta|zanahoria|tomate/jitomate|chile/guindilla/ají|pimiento/pimentón/morrón/pimiento morrón/chile morrón|berenjena|pepino|cebolla|ajo|" +
    "maíz/mazorca/choclo/elote|guisantes/arvejas/chícharos/alverjas|lechuga|brócoli/brécol|huevo|huevo frito|queso|jamón|salchicha|" +
    "filete/bistec/bife/churrasco/chuleta|muslo de pollo/pata de pollo/muslito/pierna de pollo|pan|tostada/pan tostado|" +
    "perrito caliente/perro caliente/hot dog/pancho|hamburguesa|patatas fritas/papas fritas/papitas|galleta/galletita|caramelo/dulce/golosina|" +
    "piruleta/chupetín/chupeta/colombina/pirulí/paleta de dulce|chocolate/tableta de chocolate|dónut/dona/rosquilla|magdalena/cupcake/muffin/mantecada|café|" +
    "miel|espaguetis/pasta/espagueti/tallarines|palomitas/pochoclo/crispetas/cotufas/pororó/canguil|naranja|paella|churros/churro|" +
    // · corpo ed emozioni
    "guiño/guiñar/guiñar un ojo/guiñando/picar el ojo|enfadado/enojado/furioso/enfado/enojo|triste/tristeza|miedo/asustado/susto|llorar/llorando/llanto|" +
    "enamorado/amor/enamorada|silencio/callar/shh/chitón|grano/espinilla/acné|arrugas/arruga|uña|pulmones/pulmón|cejas/ceja|frío/tiritar/escalofrío|" +
    "sudor/sudar/sudando/sudado|pulgar abajo/no me gusta/dislike|rizos/chinos/pelo rizado/crespos|coleta/cola de caballo/colita|" +
    "calvo/pelado/pelón/calva/calvicie|bizco/bizquear/ojos bizcos|chichón|embarazada/embarazo|pulgar arriba/me gusta/like|bostezo/bostezar/bostezando|" +
    "cresta/mohicano/mohawk|ojo|nariz|boca|oreja/oído|mano|pie/pies|dedo|pierna|brazo|barriga/panza/tripa/estómago|diente/dientes/muela|" +
    "lengua/sacar la lengua|bigote/mostacho|barba|cerebro|corazón|músculo/músculos/bíceps|esqueleto|calavera/cráneo|huella/pisada|sonrisa/sonreír/sonriendo|" +
    "ojo morado/ojo moro/ojo en compota|" +
    // · oggetti
    "silla|mesa|cama|sofá/sillón|armario/ropero/clóset/placard|lámpara|vela|llave|puerta|ventana|escalera/escaleras|espejo|cuadro/pintura|jarrón/florero|" +
    "alfombra/tapete|almohada/cojín|cuna|hamaca|chimenea|despertador|caja fuerte|cepillo de dientes|pasta de dientes/dentífrico/crema dental|peine/peinilla|" +
    "secador de pelo/secador/secadora de pelo|ducha|bañera/tina/bañadera|lavabo/lavamanos|grifo/canilla/llave de agua|inodoro/váter/retrete/excusado/wáter|" +
    "papel higiénico/papel de baño|plancha|escoba|cubo/balde/cubeta|basurero/cubo de basura/bote de basura/tacho de basura/papelera/caneca|" +
    "cesta/canasta/cesto|nevera/refrigerador/heladera/frigorífico/refri|horno|olla/cacerola|sartén|tetera|cucharón|embudo|frasco/tarro|taza|botella|tenedor|" +
    "cuchillo|cuchara|plato|caja|bombilla/foco/bombillo/lamparita/ampolleta|mesita de noche/mesa de luz/buró/velador/mesa de noche|taburete/banquito|" +
    "mecedora|litera/cucheta/camarote|lámpara de araña/candil|pomo/picaporte/manija|reloj de cuco/reloj cucú/cucú|abrebotellas/destapador/abridor|salero|" +
    "lata|pinza de la ropa/pinza/broche/pinza de ropa|tendedero|desatascador/destapacaños/sopapa/destapador de baño|" +
    "maquinilla de afeitar/afeitadora/rasuradora|bastoncillo/hisopo/cotonete/copito|dentadura postiza/dentadura|chincheta/tachuela/chinche|" +
    "aguja/aguja e hilo|ovillo/ovillo de lana/madeja/estambre|bloques/bloques de construcción/cubos de juguete|cubo de Rubik/cubo mágico|" +
    "caballito de madera/caballo balancín|matrioska/muñeca rusa/mamushka|marioneta/títere|canicas/canica/bolitas/metras|" +
    "comba/cuerda de saltar/saltar la cuerda/saltar la soga/saltar a la comba|hula hula/hula hoop/ula ula|bola de discoteca/bola disco/bola de espejos|" +
    "tragaperras/tragamonedas/máquina tragamonedas|moneda/monedas|mechero/encendedor/yesquero/briquet|candelabro|trona/silla de bebé/periquera|" +
    "orinal/pelela/bacinica|matamoscas|bolsa de la compra/bolsa/bolsa de compras|inflador/bombín/bomba de aire|tabla de planchar/burro de planchar|barril|" +
    "bastón|pajita/popote/pitillo/sorbete|carrito de la compra/carrito/changuito/carro de la compra|columna/pilar|diamante|" +
    "globo de diálogo/globo de texto/bocadillo de cómic|lingote/lingote de oro|esposas|martillo neumático/taladro neumático|megáfono|nudo|pipa|cenicero|" +
    "estantería/librero/repisa/estante|fregona/trapeador/mopa/trapero|espiral|bidón/garrafa|tótem|tridente|disco de vinilo/vinilo/acetato|" +
    "hoverboard/patineta eléctrica|rodillo/rodillo de pintar/rodillo de pintura|caja de herramientas|botiquín/primeros auxilios/kit de primeros auxilios|" +
    "pulverizador/atomizador/rociador/spray|snorkel/esnórquel/tubo de buceo|pinzas de depilar/pinza de depilar/pinza de cejas|cortapizzas/cortador de pizza|" +
    "microondas|tarjeta de crédito/tarjeta bancaria/tarjeta de débito|billete|licuadora/batidora|radio|cámara de fotos/cámara|antena|guitarra|piano|tambor|" +
    "trompeta|flauta|arpa|xilófono|maracas/maraca|nota musical/nota|micrófono/micro|pelota/balón/bola|libro|lápiz|" +
    "bolígrafo/boli/lapicero/birome/pluma/esfero|sacapuntas/tajador|estuche/cartuchera|regla|tijeras/tijera|pincel/brocha|" +
    "paleta de pintor/paleta de colores|pizarra/pizarrón|globo terráqueo/bola del mundo/mapamundi|martillo|clavo|destornillador/desarmador/atornillador|" +
    "sierra/serrucho|taladro|alicates/alicate/tenazas|llave inglesa|hacha|pala|rastrillo|carretilla|regadera|cometa/papalote/barrilete/volantín|muñeca|" +
    "osito de peluche/peluche/oso de peluche/osito|peonza/trompo|yoyó|molinete/molinillo de viento/rehilete|tirachinas/resortera/gomera/honda|" +
    "pistola de agua|pompas de jabón/burbujas/pompas/burbujas de jabón|cartas/naipes/baraja|dado/dados|máscara/careta|espada|escudo|arco|flecha|bandera|" +
    "mapa del tesoro|cofre del tesoro/cofre/tesoro|brújula|ancla|candado|campana|silbato|imán|pila/batería|prismáticos/binoculares/largavistas|lupa|" +
    "linterna|cerilla/fósforo/cerillo|cadena|cuerda/soga|rueda|tirita/curita|muleta/muletas|chupete/chupón/chupo|biberón/mamadera/tetero|" +
    "cochecito/carriola/coche de bebé/carrito de bebé|sobre|sello/estampilla/timbre postal|periódico/diario|salvavidas/flotador|sombrilla/parasol|" +
    "tumbona/reposera/silla de playa/perezosa|castillo de arena|caña de pescar|anzuelo|jaula|caseta del perro/casa del perro/cucha/casita del perro|hueso|" +
    "cuenco/tazón/bol|herradura|ratonera/trampa para ratones|recogedor|tostadora/tostador|hervidor/pava|lavadora/lavarropas|reloj de arena|" +
    "hucha/alcancía/chanchito|rompecabezas/puzzle|patito de goma/patito de hule/pato de goma|balancín/subibaja/sube y baja|código de barras|" +
    "avión de papel/avioncito de papel|laberinto|diana/tiro al blanco|termómetro|abanico|cazamariposas/red de mariposas|palillos chinos/palillos|jarra|" +
    "cafetera|paracaídas|ventilador|dominó|palo selfie/palo de selfie/bastón selfie|caldero|timón|lámpara mágica/lámpara de Aladino/lámpara del genio|" +
    "crema solar/protector solar/bloqueador/bloqueador solar/bronceador|manguitos/flotis/flotadores de brazo|pandereta/pandero|triángulo|" +
    "cono/cono de tráfico/cono de tránsito|jacuzzi/yacuzzi|cortina/telón|vaso|reloj de pared/reloj|castañuelas|" +
    // · vestiti
    "gafas/lentes/anteojos/gafas de sol|cremallera/cierre/zíper|antifaz|camiseta de tirantes/musculosa/camisilla/camiseta sin mangas|" +
    "sujetador/sostén/brasier/corpiño|peto/overol/mameluco|camisa/blusa|sandalias/sandalia|tacones/tacón/zapato de tacón|" +
    "chanclas/ojotas/chancletas/chanclas de dedo|cordones/agujetas/pasadores|sombrero de copa/chistera/galera|gorro de cocinero/gorro de chef|" +
    "sombrero mexicano/sombrero charro/sombrero de charro|pasamontañas|riñonera/cangurera|pintalabios/lápiz labial/labial|percha/gancho de ropa|" +
    "pelo afro/peinado afro/afro|falda hawaiana|babero|botón|paraguas/sombrilla|sombrero|zapato/zapatos|bota/botas|pantufla/pantuflas/zapatillas de casa|" +
    "calcetín/calcetines|camiseta/playera/remera/polera|pantalón/pantalones/jeans/vaqueros/tejanos|falda/pollera|vestido|chaqueta/abrigo/chamarra/campera|" +
    "pijama|calzoncillos/bragas/calzones|bañador/traje de baño/vestido de baño/bikini/malla|cinturón|guante/guantes|bufanda|corbata|" +
    "pajarita/corbata de moño/corbatín/moñito|capa|tutú|delantal/mandil|casco|corona|anillo/sortija|collar|pulsera/brazalete|" +
    "pendientes/aretes/aros/zarcillos|bolso/bolso de mano/cartera|mochila|maleta/valija|cartera/billetera/monedero|reloj de pulsera/reloj|" +
    "sudadera/buzo/polerón/buzo con capucha|gorro de fiesta/gorro de cumpleaños|vestido de novia|sombrero vaquero/sombrero de vaquero|" +
    // · personaggi
    "animadora/porrista/cheerleader|Minnie Mouse/Minnie/Mimí|Pato Donald/Donald|Shrek|Gato con botas|Bob Esponja|Patricio Estrella/Patricio|" +
    "Homer Simpson/Homero Simpson/Homer/Homero|Bart Simpson/Bart|Marge Simpson/Marge|Peppa Pig/Peppa/Pepa Pig|Winnie the Pooh/Winnie Pooh/Pooh/Winnie|Dumbo|" +
    "Rapunzel|genio de la lámpara/genio|Capitán Garfio/Garfio|Mike Wazowski/Wazowski/Mike|minion/minions|Snoopy|Hello Kitty|Popeye|pitufo/pitufos|" +
    "Tom y Jerry|Spiderman/Spider Man/Hombre Araña|Batman|Hulk/increíble Hulk|Iron Man/Ironman/Hombre de Hierro|Capitán América|Thor|" +
    "tres cerditos/tres cochinitos/tres chanchitos|Frankenstein|King Kong|Mickey Mouse/Mickey|Super Mario/Mario/Mario Bros|Pikachu|Pac Man/Pacman/comecocos|" +
    "Tortugas Ninja/Tortuga Ninja|Cupido|pokebola/pokeball/poke ball|Teletubbies/Teletubby|cavernícola/hombre de las cavernas|Piolín|Pantera Rosa|" +
    "Superman/Supermán|Scooby Doo/Scooby|dragón|fantasma|robot|extraterrestre/alien/marciano/alienígena|sirena|unicornio|hada/hada madrina|" +
    "gnomo/enano de jardín/enanito|zombi/zombie|ángel|diablo/demonio|mago/hechicero/brujo|bruja|pirata|rey|reina|princesa|caballero|payaso|superhéroe|" +
    "vampiro/Drácula|momia|ninja|vaquero/cowboy|bebé|abuelo/abuelito/anciano|abuela/abuelita/anciana|Pinocho|" +
    "luchador enmascarado/luchador mexicano/lucha libre|Pájaro Loco|Bugs Bunny/conejo de la suerte|" +
    // · film e serie
    "Harry Potter|Titanic|sable láser/espada láser|Yoda|Cazafantasmas/Ghostbusters|El rey león/rey león/Simba|Frozen/Elsa|" +
    // · mestieri
    "barman/cantinero/bartender/coctelero|pastor/pastor de ovejas|leñador|adivina/adivino/vidente/pitonisa|DJ/pinchadiscos/disc jockey|torero/matador|" +
    "pizzero|tragafuegos/escupefuego|profesor/maestro/maestra/profesora|enfermera/enfermero|marinero/marino|astronauta|cocinero/chef|bombero|policía|" +
    "médico/doctor/doctora|cartero|camarero/mesero/mozo/mesonero|pescador|albañil/obrero|futbolista|bailarina de ballet/bailarina|cantante|árbitro|" +
    "buzo/submarinista/buceo|repartidor de pizza/repartidor|mariachi|barrendero|heladero|" +
    // · sport
    "voleibol/vóley/voley/balonvolea|tarjeta roja|tarjeta amarilla|portero/arquero/guardameta|portería/arco de fútbol|bate de béisbol/bate|" +
    "hockey sobre hielo/hockey|bádminton|carrera de vallas|aros olímpicos/olimpiadas/juegos olímpicos|pesas/mancuernas/mancuerna/halterofilia|" +
    "sumo/luchador de sumo|guantes de boxeo|billar/mesa de billar|campo de fútbol/cancha de fútbol|saco de boxeo/costal de boxeo|yoga|línea de meta/meta|" +
    "bandera a cuadros|antorcha olímpica/llama olímpica|béisbol|tiro con arco/arco y flecha|dardos|tira y afloja/tirar de la cuerda/cinchada|" +
    "pulso/vencidas/pulseada/fuercitas|snowboard|kárate|fútbol|tenis|baloncesto/básquet/básquetbol/basket|rugby|ping pong/tenis de mesa|" +
    "natación/nadar/nadador|esquí/esquiar/esquiador|surf/surfista/surfear|golf|bolos/boliche|podio|raqueta|aletas/patas de rana|trofeo/copa|medalla|" +
    "carrera de sacos/carrera de costales|" +
    // · internet e tecnologia
    "wifi/wi fi|Tetris|Instagram/Insta|WhatsApp/wasap|YouTube|McDonald's/McDonalds|Nike|Adidas|Mercedes/Mercedes Benz|Angry Birds|" +
    "batería baja/sin batería/poca pila|cursor/puntero|dron/drone|Minecraft|mando de consola/joystick/gamepad/mando|pendrive/memoria USB/USB|" +
    "Game Boy/Gameboy|impresora|mouse/ratón de computadora/ratón de ordenador|cable|cargador|teclado|móvil/celular/teléfono/smartphone|" +
    "ordenador/computadora/portátil/PC/computador|televisión/tele/televisor/TV|auriculares/audífonos/cascos|selfie/selfi/autofoto|" +
    // · veicoli
    "coche/auto/carro/automóvil|bicicleta/bici|triciclo|motocicleta/moto|autobús/bus/guagua/colectivo|taxi|camión|tractor|excavadora/retroexcavadora|grúa|" +
    "ambulancia|tren|avión|helicóptero|cohete/nave espacial|ovni/platillo volador/platillo volante|barco/buque/barca/bote|velero/barco de vela|" +
    "canoa/kayak/piragua|góndola|submarino|patinete/scooter|monopatín/patineta/skate|patines/patines en línea/rollers|" +
    "trineo/trineo de Papá Noel/trineo de Santa|carruaje|globo aerostático|moto acuática/moto de agua/jet ski|autocaravana/casa rodante/caravana|" +
    "furgoneta/furgón/combi/van|limusina|camión de bomberos|coche de policía/patrulla/patrullero|camión de basura/camión de la basura|kart/go kart/karting|" +
    "bote de pedales/hidropedal|teleférico/funicular|monociclo|alfombra mágica/alfombra voladora|moto de nieve|montacargas/carretilla elevadora|" +
    "apisonadora/aplanadora|quitanieves/barredora de nieve|descapotable/convertible|monster truck/camión monstruo|" +
    "coche de carreras/auto de carreras/Fórmula Uno|autobús de dos pisos/bus de dos pisos|camión de helados/carrito de helados|tándem/bicicleta doble|" +
    "carreta|" +
    // · posti
    "vías del tren/vías/riel/rieles/ferrocarril|Torre Eiffel|casa|castillo|iglesia|hospital|puente|faro|rascacielos|" +
    "tienda de campaña/carpa/casa de campaña/tienda de acampar|iglú|pirámide|molino de viento/molino|valla/cerca/reja|pozo de los deseos/pozo/pozo de agua|" +
    "fuente|estatua|banco del parque/banco/banca|farola/poste de luz|señal de tráfico/señal/señal de tránsito|" +
    "paso de cebra/paso peatonal/senda peatonal/cruce peatonal|semáforo|cárcel/prisión|piscina/alberca/pileta de natación|columpio/columpios|" +
    "tobogán/resbaladilla/resbalín|tiovivo/carrusel/calesita|Italia|rotonda/glorieta/redoma|gasolinera/estación de servicio/bencinera|" +
    "parada de autobús/parada/paradero/parada de bus/parada del colectivo|fábrica|campanario/torre de iglesia|balcón|" +
    "cabina telefónica/cabina/cabina de teléfono|ciudad/pueblo|garaje/cochera/garage|casa embrujada/mansión embrujada/casa encantada|pista de esquí|" +
    "Torre de Pisa/Pisa/torre inclinada/torre inclinada de Pisa|Coliseo/Coliseo romano|Estatua de la Libertad|Big Ben|" +
    "noria/rueda de la fortuna/vuelta al mundo/rueda de Chicago|acuario/pecera|" +
    // · azioni e momenti
    "cepillarse los dientes/lavarse los dientes|afeitarse/afeitado/rasurarse|maquillarse/maquillaje/pintarse|lavar los platos/fregar los platos/fregar|" +
    "pasear al perro/sacar al perro|dormir/durmiendo/dormido|foto de grupo/foto grupal|cena romántica/cena con velas|" +
    "ir de la mano/tomados de la mano/de la mano/agarrados de la mano|rueda pinchada/pinchazo/llanta ponchada/goma pinchada|" +
    "tomar el sol/broncearse/tomando el sol/asolearse|cambiar la bombilla/cambiar el foco/cambiar la lamparita|resbalón/resbalar/resbalarse|" +
    "tropezón/tropezar/tropezarse|tartazo/pastelazo/tarta en la cara|hacer la compra/hacer las compras/ir de compras|hacer cola/hacer fila/fila|" +
    "bañar al perro/baño del perro|sonarse la nariz/sonarse/sonarse los mocos|plato roto|explotar un globo/reventar un globo/pinchar un globo|" +
    "piedra papel o tijera/piedra papel tijera/cachipún/yan ken po|brindis/brindar|pedida de mano/propuesta de matrimonio/pedir matrimonio|" +
    "pantalla rota/móvil roto/celular roto|cantar en la ducha|atarse los cordones/amarrarse los cordones/amarrarse los zapatos/atarse los zapatos|" +
    "comer/comiendo|cavar/excavar|conducir/manejar|gritar/grito/gritando|robar/robo/ladrón/ratero|explosión/explotar|lavarse las manos/lavado de manos|" +
    "correr/corriendo|llamar a la puerta/tocar la puerta/golpear la puerta|bebida derramada/derramar/vaso derramado|saltar en la cama/brincar en la cama|" +
    "enterrado en la arena/enterrar en la arena|ventana rota/cristal roto/vidrio roto|hacer la maleta/hacer las maletas/empacar/hacer la valija|" +
    "sacar la basura/tirar la basura/botar la basura|martillazo/martillazo en el dedo|abrazo/abrazar|picnic/día de campo|risa/reír/reírse/carcajada|" +
    "beso/besar/besos|apretón de manos/saludo de manos/dar la mano|concierto/recital|masaje|chocar los cinco/choca esos cinco/chócala/high five|puñetazo|" +
    "morderse las uñas/comerse las uñas|bofetada/cachetada/bofetón/cachetazo|ordeñar/ordeñar una vaca|tirarse de cabeza/clavado/zambullida|" +
    "colgar la ropa/tender la ropa|barrer/barriendo|" +
    // · modi di dire
    "corazón roto/romper el corazón|" +
    // · feste
    "abrir regalos/abrir un regalo|graduación/graduado|lanzar el ramo/tirar el ramo/ramo de novia|cortar la tarta/cortar el pastel/partir el pastel|" +
    "boda/casamiento/matrimonio|calcetín de Navidad/bota de Navidad|bola de Navidad/esfera de Navidad/bolita de Navidad|luces de Navidad/luces navideñas|" +
    "barbacoa/parrillada/asado/carne asada|hoguera/fogata/fogón/fuego de campamento|conejo de Pascua|árbol de Navidad/arbolito/arbolito de Navidad|" +
    "huevo de Pascua|calabaza de Halloween|fuegos artificiales/pirotecnia|piñata|tarta de cumpleaños/pastel de cumpleaños/torta de cumpleaños|regalo|globo|" +
    "Papá Noel/Santa Claus/Santa/Viejito Pascuero|Reyes Magos/los Reyes Magos|soplar las velas/apagar las velas"
  ].join("|");
  var DIFFICILI_TESTO = [
    // · animali
    "mofeta/zorrillo/zorrino|gusano/lombriz|leopardo/guepardo/jaguar/chita|libélula|orca/ballena asesina|topo|caniche/poodle/french poodle|pez volador|" +
    "mapache|mantis religiosa/mantis|renacuajo|calamar|cangrejo ermitaño|pez gato/bagre|banco de peces/cardumen|aullido/aullar/aullando|" +
    "serpiente de cascabel/víbora de cascabel/cascabel|san bernardo|ornitorrinco|camaleón|perezoso/oso perezoso|llama/alpaca|avestruz|tucán|castor|" +
    "armadillo/mulita/quirquincho|oso hormiguero|bisonte/búfalo|pelícano|pájaro carpintero|colibrí/picaflor|buitre/zopilote|mantarraya/manta raya/raya|" +
    "pez espada|piraña|ciempiés/milpiés|escarabajo|luciérnaga|cobra|pterodáctilo|mamut|suricata/suricato|chihuahua|jabalí|hámster|toro|" +
    "capibara/carpincho/chigüiro/chigüire|" +
    // · natura
    "humo|alga/algas|tronco|fósil|tormenta/tempestad|eclipse|terremoto/temblor/sismo|tsunami/maremoto|iceberg|meteorito/asteroide/meteoro|galaxia|" +
    "aurora boreal|estalactita/estalagmita|atardecer/amanecer/puesta de sol|avalancha/alud|incendio forestal/incendio|sistema solar|" +
    "agujero negro/hoyo negro|oasis|arrecife/coral/arrecife de coral|diente de león|sauce llorón/sauce|nenúfar/flor de loto/loto|cañón/Gran Cañón|" +
    "lava/magma|géiser|viento|constelación|sombra|acantilado/precipicio/barranco|arenas movedizas|lago/laguna/estanque|roca/piedra|inundación|" +
    // · cibo
    "banana split|granada|zumo/jugo/zumo de naranja/jugo de naranja|raviolis/ravioles/ravioli|kétchup/cátsup|gelatina|alcachofa/alcaucil|" +
    "manzana de caramelo/manzana acaramelada/manzana caramelizada|pollo asado/pollo rostizado|fuente de chocolate|malvavisco/masmelo/marshmallow|nachos|" +
    "ramen/fideos chinos/fideos|galleta de la fortuna/galleta de la suerte|grano de café|algodón de azúcar/algodón dulce/copo de azúcar|" +
    "beicon/tocino/panceta/bacon|espárrago|lasaña|sushi|sopa|batido/malteada/licuado|chicle|mermelada|aceituna/oliva|leche|" +
    "tortilla/tortilla de patatas/tortilla de papas/tortilla española|mango|flan|empanada/empanadilla|guacamole|" +
    // · corpo ed emozioni
    "tatuaje|columna vertebral/espina dorsal|flequillo/fleco/cerquillo/capul|pecas|baba/babear/babeando|ombligo/pupo|cruzar los dedos/dedos cruzados|" +
    "pelos de punta/pelo de punta|uniceja/cejijunto/monoceja/unicejo|mellado/chimuelo/desdentado/diente caído/mueco|" +
    "sonrojarse/vergüenza/sonrojo/ruborizarse|hoyuelos/camanances/hoyitos|rodilla|codo|ojos en blanco/poner los ojos en blanco|mal aliento/halitosis|" +
    "mocos/moco|brazos cruzados/cruzar los brazos/cruzado de brazos|abdominales/cuadritos/six pack|axila/sobaco|ojeras|mareo/mareado/mareada|trenzas/trenza|" +
    "estornudo/estornudar/achís/achú|cuello|cosquillas|hombro|" +
    // · oggetti
    "atrapasueños/cazasueños|pergamino|huevera|crucigrama|alambre de púas/alambre de espino|marcapáginas/separador/señalador|retrovisor/espejo retrovisor|" +
    "globo de nieve/esfera de nieve|manopla/guante de cocina/agarradera|mondadientes/escarbadientes/palillo de dientes|lavavajillas/lavaplatos/lavavajilla|" +
    "esponja|hilo dental/seda dental|lima de uñas/lima|cortaúñas|nivel de burbuja/nivel|yunque|cinta adhesiva/celo/cinta scotch/diurex/cinta pegante|atril|" +
    "caja de música/cajita de música|ábaco|pinball/máquina de pinball/flipper|carnet de conducir/licencia de conducir/licencia/carné de conducir|" +
    "caja de pañuelos/pañuelos|casete/cassette|gotera/fuga de agua|mensaje en una botella/botella con mensaje|cinturón de seguridad|" +
    "barco de papel/barquito de papel|molinillo de café/moledora de café|rascaespaldas/rascador de espalda|aspersor/regador|veleta|" +
    "máquina expendedora/expendedora|hélice|rocola/gramola/rockola/jukebox|monóculo|mortero/molcajete|remo|reloj de péndulo/reloj de pie|partitura|" +
    "persiana/persianas|platillos/címbalos|pintura rupestre/arte rupestre|regleta/multicontacto/alargador|banjo|bongós/bongó|álbum de fotos|" +
    "gato hidráulico/gato mecánico|escobilla del baño/escobilla/cepillo del baño|tapón/corcho/tapón de corcho|cinta métrica/metro/flexómetro/huincha|" +
    "caja registradora|aspiradora/aspirador|estetoscopio/fonendoscopio/fonendo|control remoto/mando a distancia/mando/control|" +
    "enchufe/tomacorriente/toma de corriente|calculadora|báscula/balanza|sacacorchos|rallador|rodillo de cocina/palo de amasar/uslero/amasador|microscopio|" +
    "telescopio|bumerán/búmeran/boomerang|catapulta|zancos|espantapájaros|clip/sujetapapeles|grapadora/engrapadora/abrochadora/corchetera|periscopio|" +
    "exprimidor|cascanueces|colador/escurridor|máquina de coser|máquina de escribir|tocadiscos|gramófono/fonógrafo/vitrola|proyector|parquímetro|" +
    "boca de incendios/hidrante/boca de incendio|extintor/extinguidor/matafuegos|alcantarilla/tapa de alcantarilla/coladera|pasaporte|" +
    "ticket/recibo/tique/boleta|llavero|polea|silla de ruedas|radiografía|yeso/escayola|radiador|abrelatas|cajón/gaveta|perchero|felpudo|" +
    "cortacésped/podadora/cortadora de césped/cortadora de pasto|motosierra|ventilador de techo|batidor/varillas|bolsa de agua caliente/guatero|" +
    "caja sorpresa|buzón|guantes de goma/guantes de hule/guantes de látex|boya|nota adhesiva/post it/posit|cepillo/cepillo de pelo|saxofón/saxo|" +
    "goma de borrar/borrador/goma|tornillo|red de pescar/red|silla de montar/montura|coctelera|manga pastelera/manga|ajedrez/tablero de ajedrez|bidé/bidet|" +
    "timbre|acordeón|pegamento/barra de pegamento/pegante|disco volador/frisbee|correa/correa del perro|poción|camilla|cinta de correr/caminadora/trotadora|" +
    "bicicleta estática/bicicleta fija|gafas de esquí/gafas de nieve/antiparras|robot aspirador/robot aspiradora|panel solar/placa solar|" +
    "jeroglífico/jeroglíficos|ojo de buey/escotilla|tubería/cañería|desodorante|cronómetro|carroza de calabaza/carruaje de calabaza/carroza de Cenicienta|" +
    "jabón|violín|farol/farolillo|saco de dormir/bolsa de dormir|detector de metales|castillo de naipes/castillo de cartas|gaita|armónica|corona de laurel|" +
    "toro mecánico|cama elástica/trampolín/brincolín/saltarín|flauta de pan/zampoña/flauta andina|" +
    // · vestiti
    "albornoz/bata|peluca|tirantes/suspensores/tiradores|piercing|perfume|velo|medias/pantimedias/pantis|chaleco|poncho|kimono|armadura|botas de esquí|" +
    "gorro de baño/gorro de natación/gorra de natación|bandana/pañuelo en la cabeza|rímel/máscara de pestañas|plancha de pelo|rulos/ruleros/tubos|" +
    "moño/chongo/lazo/rodete|patillas|perilla/chiva/barba de chivo|aparato dental/brackets/frenillos/frenos|maniquí|zapato de cristal/zapatilla de cristal|" +
    "falda escocesa/kilt|gorro de lana/gorro|jersey/suéter/pulóver/chompa|rodilleras/rodillera|botines/botas de fútbol/chimpunes/guayos|" +
    "jersey navideño/suéter navideño|traje de flamenca/vestido de flamenca/traje de sevillana|botas vaqueras/botas de vaquero/botas texanas|" +
    // · personaggi
    "Cenicienta|Stitch|hombre lobo/licántropo|Barbie/muñeca Barbie|Rayo McQueen/McQueen|Tarzán|monstruo del lago Ness/Nessie/lago Ness|cíclope|" +
    "Pegaso/caballo alado/caballo volador|príncipe rana/príncipe sapo/rey rana|Tío Gilito/Rico McPato/Tío Rico/Gilito|Lisa Simpson/Lisa|Olaf|" +
    "Aladdín/Aladino|Peter Pan|gato de Cheshire/gato Cheshire/gato risón|Maléfica|Cruella de Vil/Cruella|Buzz Lightyear/Buzz|Wall E/Walle|Kung Fu Panda|" +
    "Garfield|Charlie Brown/Carlitos|Naruto|Luffy|Sailor Moon|Mujer Maravilla/Wonder Woman|Flash|Deadpool|Thanos|Gatúbela/Catwoman/Mujer Gato|Robin Hood|" +
    "Hansel y Gretel|Bella Durmiente/La Bella Durmiente|La Bella y la Bestia/Bella y Bestia|Godzilla|yeti/pie grande/hombre de las nieves|centauro|" +
    "minotauro|ave fénix/fénix|muñeco Michelin/Michelin/Bibendum|hippie/jipi|mosquetero/mosqueteros/D'Artagnan|náufrago|Sonic|Grinch/El Grinch|" +
    "caballo de Troya|Quasimodo/jorobado de Notre Dame|Excalibur/espada en la piedra|jinete sin cabeza|Joker/Guasón|Dobby/elfo doméstico|" +
    "Sombrerero Loco/sombrerero|Caperucita Roja/Caperucita|Goku/Son Goku|Lobezno/Wolverine/Logan|Groot|Darth Vader/Vader|Merlina/Miércoles/Miércoles Addams|" +
    "Don Quijote/Quijote/Don Quijote de la Mancha|Mafalda|Ratoncito Pérez/Ratón Pérez|Chapulín Colorado/Chapulín|Correcaminos|" +
    "Pedro Picapiedra/Picapiedra/Los Picapiedra|Astérix|Obélix|Tintín|Doraemon|Shin Chan/Shinchan|El Zorro/Zorro/la máscara del Zorro|" +
    // · famosi
    "Charles Chaplin/Charlie Chaplin/Chaplin/Charlot|Isaac Newton/Newton|Frida Kahlo/Frida|Marilyn Monroe/Marilyn|Elvis Presley/Elvis|Beatles/Los Beatles|" +
    "Bob Marley/Marley|Cristiano Ronaldo/Ronaldo/Cristiano/CR|Usain Bolt/Bolt|Michael Jordan/Jordan|Van Gogh/Vincent van Gogh|Salvador Dalí/Dalí|" +
    "Guillermo Tell|Bruce Lee|Albert Einstein/Einstein|Michael Jackson|Freddie Mercury/Freddie|Mozart|Napoleón/Napoleón Bonaparte|Cleopatra|" +
    "Mona Lisa/Monalisa/Gioconda|Messi/Lionel Messi/Leo Messi|Shakira|Picasso/Pablo Picasso|Rafa Nadal/Nadal/Rafael Nadal|Cantinflas|Cristóbal Colón/Colón|" +
    // · film e serie
    "snitch dorada/snitch|Eduardo Manostijeras/Manos de tijera|Mary Poppins|Gladiador|El juego del calamar/juego del calamar|Gollum/Smeagol|" +
    "Voldemort/Lord Voldemort|Chewbacca/Chewie|Estrella de la Muerte|Parque Jurásico/Jurassic Park|Regreso al futuro/Volver al futuro|Indiana Jones|" +
    "Hombres de negro/Men in Black|La era del hielo/Ice Age/La era de hielo|Ratatouille|Willy Wonka/fábrica de chocolate|Mago de Oz/El mago de Oz|" +
    "Solo en casa/Mi pobre angelito|Jack Skellington/Pesadilla antes de Navidad|Pennywise/payaso It/It/payaso Eso|Avatar|La casa de papel/casa de papel|" +
    "Juego de tronos/Game of Thrones|Mr Bean/Míster Bean|Transformers/Transformer|ET/E T|El señor de los anillos/señor de los anillos|" +
    "Jack Sparrow/Capitán Jack Sparrow|batiseñal/señal de Batman|Freddy Krueger/Freddy|Blancanieves|Dragon Ball/Dragon Ball Z/bola de dragón|" +
    "sombrero seleccionador/sombrero que habla|El Chavo del Ocho/El Chavo/Chavo|" +
    // · mestieri
    "granjero/agricultor|tatuador/tatuadora|escultor/escultora|limpiavidrios/limpiacristales|tragasables/traga espadas|jardinero|fontanero/plomero/gasfíter|" +
    "peluquero/barbero/estilista|mecánico|fotógrafo|pintor/artista|científico|detective|dentista|veterinario/veterinaria|piloto|carpintero|panadero|" +
    "carnicero|florista|socorrista/guardavidas|deshollinador|electricista|director de orquesta|mimo|malabarista|domador/domador de leones|" +
    "equilibrista/funambulista|arqueólogo|apicultor|minero|zapatero|joyero|azafata/sobrecargo/aeromoza|director de cine|astrónomo|trapecista|soldador|" +
    "rapero|meteorólogo/hombre del tiempo|ventrílocuo|hipnotizador/hipnotista|espía/agente secreto|bufón/arlequín|juez/jueza|bibliotecario/bibliotecaria|" +
    "herrero|sastre/costurera/modista|mayordomo|reportero/periodista|encantador de serpientes|cirujano|recolector de basura/basurero|" +
    // · sport
    "córner/saque de esquina/tiro de esquina|penalti/penal/penalty|cabezazo/remate de cabeza|minigolf|waterpolo|esquí acuático|saque de banda|" +
    "entrenador/director técnico|espinilleras/canilleras|fútbol americano|clavada/mate/volcada/donqueo|salto de longitud/salto largo|" +
    "salto con pértiga/salto con garrocha|carrera de relevos/relevos|lanzamiento de peso/lanzamiento de bala|lanzamiento de disco|" +
    "jabalina/lanzamiento de jabalina|flexiones/lagartijas/flexión|ring/cuadrilátero|rafting|puenting/bungee/bungee jumping|rodeo|" +
    "natación sincronizada/nado sincronizado|parada en boxes/pits/pit stop|windsurf|esgrima|patinaje artístico/patinaje sobre hielo|salto de esquí|" +
    "escalada/escalar/alpinismo|carrera de caballos|maratón|futbolín/metegol/futbolito/taca taca|chilena/chalaca|dominadas|" +
    "parada de manos/hacer el pino/vertical|split/spagat/espagat|equitación/montar a caballo|salto de altura/salto alto|ciclismo/ciclista|" +
    "hincha/aficionado/fanático|" +
    // · internet e tecnologia
    "tablet/tableta/iPad|realidad virtual/gafas virtuales/lentes VR|hashtag/almohadilla/numeral|botón de encendido/botón de apagado|webcam/cámara web|" +
    "router/módem|altavoz/parlante/bocina|reloj inteligente/smartwatch/Apple Watch|TikTok|Spotify|GPS/Google Maps/navegador GPS|hacker/pirata informático|" +
    "microchip/chip|videollamada/facetime|virus informático|cargando/barra de carga|reconocimiento facial/Face ID|nota de voz/mensaje de voz/audio|" +
    "móvil plegable/celular plegable|código QR/QR|satélite|modo avión|tarjeta SIM/SIM|videocámara/filmadora|" +
    // · veicoli
    "moto de cross/motocross|Vespa/ciclomotor/motoneta|balsa|telesilla/aerosilla|furgoneta hippie/combi hippie|autobús escolar/bus escolar|" +
    "cuatrimoto/quad/cuatriciclo|sidecar/moto con sidecar|crucero/transatlántico|metro/subte/subterráneo|mochila cohete/jetpack|" +
    "tubo de escape/escape/exosto/mofle|barco fantasma/barco pirata fantasma|barco pesquero/barco de pesca|batimóvil|zepelín/dirigible/zeppelin|" +
    "ala delta/parapente|hormigonera/revolvedora/mezcladora|lancha/lancha motora|tranvía|camioneta/pickup|" +
    // · posti
    "casa del árbol/casita del árbol/casa en el árbol|coches de choque/carros chocones/carritos chocones/autos chocadores/autitos chocadores|granja|" +
    "puerto/puerto marítimo/muelle de barcos|aparcamiento/estacionamiento/parking/parqueadero|choza/cabaña|ascensor/elevador|" +
    "escalera mecánica/escaleras mecánicas/escalera eléctrica|montaña rusa|parque de atracciones/parque de diversiones/feria|parque acuático/aquapark|circo|" +
    "biblioteca|supermercado/súper|lavadero de coches/autolavado/lavado de autos|farmacia|gimnasio/gym|discoteca/disco/antro|" +
    "mercado/mercadillo/tianguis/puesto de mercado|estación de tren/estación/estación de trenes|autopista/autovía/carretera|túnel|presa/represa/dique|" +
    "estación espacial|restaurante|cine|cruce/intersección/esquina|prohibido el paso/prohibido/dirección prohibida/prohibido pasar/no pasar|gallinero|" +
    "carril bici/ciclovía/bicisenda/ciclorruta|Taj Mahal|Stonehenge|Monte Rushmore|peaje/caseta de peaje/caseta de cobro|heladería|casino|andamio/andamios|" +
    "obelisco|pagoda|salón/sala/living/sala de estar|aula/salón de clases/clase|lavandería|pista de atletismo|Ópera de Sídney/Ópera de Sydney|" +
    "Isla de Pascua/moái/moáis|sauna|Polo Norte/Ártico|África|Golden Gate/puente Golden Gate|Gran Muralla China/Muralla China|Esfinge/Esfinge de Guiza|" +
    "Venecia|Arco del Triunfo|skatepark/pista de patinaje|estadio|establo/cuadra/caballeriza|zoológico/zoo|aeropuerto|huerto/huerta|invernadero|viñedo/viña|" +
    "probador/vestidor|construcción/obra/obra en construcción/en obras|escuela/colegio|parque infantil/parque de juegos/plaza de juegos|" +
    "Sagrada Familia/La Sagrada Familia|Machu Picchu/Machupicchu|Chichén Itzá/Chichén|acueducto/Acueducto de Segovia|quiosco/kiosco|panadería|" +
    "peluquería/barbería/salón de belleza|chiringuito/bar de playa|" +
    // · azioni e momenti
    "pellizco/pellizcar|cara o cruz/águila o sol/cara o sello/volado|hacer autostop/autostop/pedir aventón/hacer dedo|guerra de agua|pensar/pensando|" +
    "ladrido/ladrar|picadura/picadura de mosquito/piquete|pantalón roto/pantalones rotos/se rompió el pantalón|hacer la cama/tender la cama|poner la mesa|" +
    "comida quemada/quemar la comida|soñar/sueño/soñando|pesadilla|discusión/discutir/pelea/pelear|serenata/dar serenata|multa/multa de aparcamiento|" +
    "perder el tren/se fue el tren|empujar el coche/empujar el carro/empujar el auto|cambiar un pañal/cambio de pañal/pañal|panzazo/planchazo/panzada|" +
    "chicle en el zapato/pisar un chicle|aro de fuego/aro en llamas|conejo en la chistera/truco de magia/sacar un conejo|" +
    "atraco/robo al banco/asalto al banco|copiar/copiarse/copiar en el examen|bailar en la mesa|caerse de la cama|" +
    "a caballito/caballito/a cuestas/a cococho/a tuta|silbar/silbido/chiflar|oler/olfatear|persecución/perseguir|amasar/amasando/masa|derretirse/derretido|" +
    "dar de comer al bebé/avioncito|cuento antes de dormir/leer un cuento|desayuno en la cama|accidente/choque|tejer/tejiendo/hacer punto|" +
    "reciclar/reciclaje|calambre/descarga eléctrica/electrocutarse/toque|acampada/acampar/camping/campamento|aplauso/aplaudir|reverencia|" +
    "voltereta/maroma/marometa/pirueta/vuelta carnero|escondite/escondidas/escondidillas|búsqueda del tesoro|karaoke|desfile de moda/pasarela|" +
    "atasco/embotellamiento/trancón/tráfico|gallinita ciega/gallito ciego|luna de miel|safari|sonámbulo/sonambulismo|limbo/bailar el limbo|" +
    "abrir el champán/descorchar/champán|llegada a la luna/hombre en la luna|regar las plantas/regar|guerra de almohadas/pelea de almohadas|gatear|" +
    "andar de puntillas/de puntillas/caminar de puntitas|siesta/echar la siesta/dormir la siesta|sacar una muela/sacarse una muela/sacamuelas|" +
    // · modi di dire
    "estar en las nubes/en las nubes|como pez en el agua|lágrimas de cocodrilo|llover a cántaros/llueve a cántaros|" +
    "como perro y gato/llevarse como perro y gato|mariposas en el estómago/mariposas en la panza/sentir mariposas|" +
    "tirarse de los pelos/jalarse los pelos/arrancarse los pelos|" +
    "la guinda del pastel/la cereza del pastel/la frutilla del postre/la frutilla de la torta/la cereza de la torta|amor a primera vista/flechazo|" +
    "oveja negra/la oveja negra|esconder la cabeza/como el avestruz/esconder la cabeza como el avestruz|echar leña al fuego|" +
    "as bajo la manga/un as en la manga|cuando las vacas vuelen/cuando las vacas vuelan|pan comido/ser pan comido|romper el hielo|" +
    "aguja en un pajar/buscar una aguja en un pajar|apretarse el cinturón|tirar la toalla|como dos gotas de agua/dos gotas de agua|" +
    "comer como un cerdo/comer como un cochino/comer como un chancho/comer como un puerco|ver las estrellas|matar dos pájaros/matar dos pájaros de un tiro|" +
    "ratón de biblioteca|huevos de oro/la gallina de los huevos de oro|memoria de elefante|lobo con piel de cordero/lobo con piel de oveja|" +
    "gato encerrado/hay gato encerrado|atado de manos/manos atadas/atado de pies y manos|hablar con la pared/hablarle a una pared|" +
    "dormir como un tronco/como un tronco|sal en la herida/echar sal en la herida/poner sal en la herida|tocar madera|talón de Aquiles|" +
    "costar un ojo de la cara/un ojo de la cara/valer un ojo de la cara|dar en el clavo|el tiempo vuela/cómo vuela el tiempo|el tiempo es oro|" +
    "tomar el pelo/tomadura de pelo|ser todo oídos/todo oídos|un libro abierto/libro abierto/ser un libro abierto|" +
    "la niña de mis ojos/niña de mis ojos/la niña de sus ojos/la niña de tus ojos/niña de sus ojos|quemarse las pestañas|" +
    "punta del iceberg/la punta del iceberg|luz al final del túnel/la luz al final del túnel|" +
    "con las manos en la masa/pillado con las manos en la masa/atrapado con las manos en la masa|ponerse las pilas|meter la pata|" +
    "echar una mano/dar una mano|estar como una cabra/loco como una cabra|ser uña y carne/uña y mugre|" +
    "caballo regalado/a caballo regalado/a caballo regalado no se le mira|pájaro en mano/más vale pájaro en mano/más vale pájaro en mano que cien volando|" +
    "piel de gallina/ponerse la piel de gallina|pájaros en la cabeza/tener pájaros en la cabeza|sudar la gota gorda/la gota gorda/sudando la gota gorda|" +
    "quedarse de piedra|tener la lengua larga/lengua larga|morderse la lengua|en la punta de la lengua/tenerlo en la punta de la lengua|" +
    "chuparse los dedos/para chuparse los dedos|sin pelos en la lengua/no tener pelos en la lengua|sartén por el mango/tener la sartén por el mango|" +
    "ahogarse en un vaso/ahogarse en un vaso de agua|contra la corriente/nadar contra la corriente|ir viento en popa/viento en popa|" +
    "la espada y la pared/entre la espada y la pared|cartas sobre la mesa/cartas en la mesa/poner las cartas sobre la mesa/poner las cartas en la mesa|" +
    "la casa por la ventana/echar la casa por la ventana|nudo en la garganta/tener un nudo en la garganta|andarse por las ramas/irse por las ramas|" +
    "pedir la luna/bajar la luna|dar gato por liebre/gato por liebre|tres pies al gato/buscarle tres pies al gato/buscar tres pies al gato|" +
    "aburrido como una ostra/aburrirse como una ostra|terco como una mula|el toro por los cuernos/agarrar al toro por los cuernos|dormirse en los laureles|" +
    "pisar los talones|tener el agua al cuello/agua al cuello/con el agua al cuello|" +
    // · feste
    "fiesta de pijamas/pijamada|la conga/conga/trenecito|carroza/carro alegórico|carta a los Reyes/carta a Papá Noel/carta a Santa|" +
    "matasuegras/espantasuegras/silbato de fiesta|San Valentín/día de los enamorados|truco o trato/truco o treta/pedir dulces|Halloween/noche de brujas|" +
    "Navidad|muérdago|búsqueda de huevos|confeti/papel picado|Nochevieja/Año Nuevo/fin de año|corona de Navidad/corona navideña/corona de adviento|" +
    "ponle la cola al burro/ponle el rabo al burro|sillas musicales/juego de las sillas|fiesta de disfraces/disfraz|Oktoberfest/fiesta de la cerveza|" +
    "baby shower|fiesta sorpresa|serpentina/serpentinas|las doce uvas/doce uvas/comer las uvas|carnaval|quinceañera/quince años/fiesta de quince|" +
    "San Fermín/encierro/Sanfermines|la Tomatina/Tomatina/guerra de tomates|bengala/luces de bengala/estrellitas"
  ].join("|");
  window.SG_SCARA_LINGUE = window.SG_SCARA_LINGUE || {};
  window.SG_SCARA_LINGUE.es = { facili: FACILI_TESTO, difficili: DIFFICILI_TESTO };
})();
