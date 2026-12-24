/* =========================================================
   🎨 DISEGNA E INDOVINA — le parole in INGLESE (24 dic 2026)
   SPENTO: nessuno carica questo file. 1.903 parole: 977 facili e 926 difficili.
   Stessa forma delle liste italiane di js/games/scarabocchio.js: una voce per "|",
   dopo "/" le altre risposte che valgono uguale. In inglese AMERICANO (la forma britannica vale come risposta), non tradotte riga per riga.
   Decisioni e cosa manca per accenderle: docs/giochi/scarabocchio.md
   ========================================================= */
(function () {
  "use strict";
  var FACILI_TESTO = [
    // · animali
    "feather|peacock|squirrel|cat/kitten/kitty|dog/puppy/doggy|horse|cow|pig/piglet|sheep|hen/chicken|rooster/cockerel|chick/baby chick|duck/duckling|" +
    "rabbit/bunny|mouse/mice|frog|fish|goldfish|pufferfish/puffer fish/blowfish|bird|butterfly|bee/bumblebee|ant|spider|snail|snake|turtle/tortoise|" +
    "elephant|giraffe|lion|tiger|zebra|monkey|gorilla|bear|polar bear|panda|penguin|whale|dolphin|shark|octopus|crab|lobster|shrimp/prawn|" +
    "crocodile/alligator|dinosaur/T rex/tyrannosaurus|owl|fox|wolf/wolves|camel|kangaroo|koala|parrot|swan|lizard|hedgehog/porcupine|bat|jellyfish|starfish|" +
    "ladybug/ladybird|mosquito|fly|caterpillar|goat|donkey|deer/stag|reindeer|hippo/hippopotamus|rhino/rhinoceros|eagle|stork|scorpion|seal|walrus|oyster|" +
    "turkey|clownfish/clown fish|nest/bird nest|beehive/hive|wiener dog/sausage dog/dachshund|poodle|dalmatian|hammerhead shark/hammerhead|flying fish|" +
    "flamingo|seahorse/sea horse|spider web/cobweb/spiderweb|" +
    // · natura
    "branch/twig|roots/root|sprout/seedling|bush/hedge|bamboo|bonsai|Venus flytrap/flytrap|wheat|Earth/planet Earth/world|apple tree|dandelion|" +
    "tree stump/stump|sun|moon|star|shooting star/falling star|cloud|rain|snow|snowflake|lightning/lightning bolt|rainbow|mountain|volcano|island|beach|" +
    "sea/ocean|wave|river|waterfall|cave|seashell/shell|desert|forest/woods|tree|flower|tulip|daisy|rose|sunflower|four leaf clover/clover/shamrock|" +
    "leaf/leaves|grass/lawn|mushroom/toadstool|cactus|palm tree/palm|pine cone/pinecone|acorn|raindrop/drop/droplet|Saturn|snowman|tornado/twister|puddle|" +
    // · cibo
    "jello/jelly|waffle|shish kebab/kebab/skewer|Coke/Coca Cola/cola|beer/pint|wine/glass of wine/wine bottle|cocktail|taco|gingerbread man/gingerbread|" +
    "banana peel/banana skin|apple core|ice cube|tea bag/teabag|baguette/French bread|pretzel|peanut|wedding cake|candy apple/toffee apple|" +
    "fruit basket/fruit bowl|cereal/cornflakes|milk and cookies|chocolate fountain|box of chocolates|worm in apple/apple with worm|fishbone/fish bone|" +
    "cracked egg/broken egg|pancakes/pancake|candy cane|popsicle/ice lolly|sandwich|pumpkin|potato|croissant|pizza|ice cream/ice cream cone|cake|apple|" +
    "banana|pear|lemon|strawberry|cherry/cherries|grapes/grape|watermelon|pineapple|kiwi|coconut|chestnut|walnut|avocado|carrot|tomato|" +
    "chili pepper/chili/chilli|bell pepper/pepper/capsicum|eggplant/aubergine|cucumber/zucchini/courgette|onion|garlic|corn/sweetcorn|peas/pea pod|" +
    "lettuce/cabbage|broccoli|egg|fried egg|cheese|ham|salami/pepperoni|sausage|steak|drumstick/chicken leg|bread/loaf|toast|hot dog|hamburger/burger|" +
    "french fries/fries|cookie/biscuit|candy/sweet|lollipop/lolly|chocolate/chocolate bar|donut/doughnut|cupcake/muffin|coffee/espresso|honey|" +
    "spaghetti/pasta|popcorn|orange|apple pie/pie|" +
    // · corpo ed emozioni
    "wink/winking|sticking tongue out/tongue out|angry/anger/mad|sad/sadness|scared/afraid/fear|crying/cry|in love/love/heart eyes|" +
    "fingers crossed/crossed fingers|shush/shh/quiet/silence|pimple/zit/acne|wrinkles|fingernail|lungs/lung|eyebrows/eyebrow|shivering/cold/shiver|" +
    "sweating/sweat/sweaty|thumbs down/dislike|hair standing on end|curls/curly hair|big ears|ponytail|bald/bald head/baldness|unibrow/monobrow|" +
    "cross eyed/crosseyed/cross eyes|missing tooth/toothless|bump on the head/bump/lump|pregnant/pregnancy/baby bump|hairy legs|facepalm/face palm|" +
    "heart hands|thumbs up|yawn/yawning|mohawk/mohican|eye|nose|mouth|ear|hand|foot/feet|finger|leg|arm|belly/tummy/stomach|tooth/teeth|tongue|" +
    "mustache/moustache|beard|brain|heart|muscles/muscle/biceps|skeleton|skull|footprint|smile/smiling|tear/teardrop|black eye/shiner|" +
    "stinky feet/smelly feet|" +
    // · oggetti
    "chair|table|bed|couch/sofa/settee|wardrobe/closet/armoire|lamp|candle|key|door|window|ladder|stairs/staircase/steps|mirror|painting/picture|vase|" +
    "rug/carpet|pillow/cushion|crib/cot|hammock|fireplace|alarm clock|safe|toothbrush|toothpaste|comb|hair dryer/hairdryer/blow dryer|shower|" +
    "bathtub/bath/tub|sink/washbasin|faucet/tap|toilet/loo|toilet paper/toilet roll/loo roll|iron|broom|bucket/pail|" +
    "trash can/bin/dustbin/garbage can/rubbish bin|basket|fridge/refrigerator|oven/stove/cooker|pot/saucepan|frying pan/pan/skillet|teapot|ladle|funnel|jar|" +
    "mug/cup|bottle|fork|knife|spoon|plate/dish|box|light bulb/lightbulb/bulb|nightstand/bedside table|stool|rocking chair|bunk bed/bunk beds|chandelier|" +
    "doorknob/door handle|cuckoo clock|bottle opener|salt shaker/salt cellar|can/tin can/soda can|clothespin/clothes peg/peg|clothesline/washing line|" +
    "plunger|razor|cotton swab/cotton bud/q tip|false teeth/dentures|pickaxe/pick|pitchfork|thumbtack/drawing pin/pushpin/tack|" +
    "needle and thread/needle/sewing|ball of yarn/ball of wool/yarn/wool|building blocks/toy blocks/toy bricks/Lego/Legos/blocks|" +
    "Rubik's cube/Rubiks cube/puzzle cube|rocking horse|Russian doll/nesting doll/matryoshka|puppet/marionette|marbles/marble|" +
    "jump rope/skipping rope/skipping|hula hoop/hoop|disco ball/mirror ball|slot machine/fruit machine|coins/coin/money|lighter|candelabra/candlestick|" +
    "high chair/highchair|potty|fly swatter/flyswatter/swatter|shopping bag|bike pump/pump|ironing board|barrel|cane/walking stick|cannon|" +
    "drinking straw/straw|shopping cart/trolley/shopping trolley/cart|column/pillar|diamond/gem/jewel|dynamite/tnt|speech bubble/speech balloon|" +
    "gold bar/gold ingot/ingot|handcuffs|jackhammer/pneumatic drill|megaphone|knot|pipe|ashtray|bookshelf/bookcase|mop|spiral|gas can/jerry can/petrol can|" +
    "totem pole/totem|trident|vinyl record/record/vinyl|hoverboard|paint roller/roller|toolbox/tool box|first aid kit|spray bottle/sprayer|snorkel|tweezers|" +
    "pizza cutter|microwave|credit card/debit card/bank card|banknote/dollar bill/bill/cash|blender/liquidiser/liquidizer|radio|camera|antenna/aerial|" +
    "guitar|piano|drum/drums|trumpet|flute|harp|xylophone|maracas/maraca|music note/musical note|microphone/mic|ball|book|pencil|pen|" +
    "pencil sharpener/sharpener|pencil case|ruler|scissors|paintbrush/paint brush|paint palette/palette|blackboard/chalkboard|globe|hammer|nail|screwdriver|" +
    "saw|drill|pliers|wrench/spanner|axe/ax/hatchet|shovel/spade|rake|wheelbarrow|watering can|kite|doll|teddy bear/teddy|spinning top|yo yo/yoyo|pinwheel|" +
    "slingshot|water gun/water pistol/squirt gun|soap bubbles/bubbles|playing cards/cards/deck of cards|dice/die|bowling pins/skittles/pins/bowling pin|" +
    "mask|sword|shield|bow|arrow|flag|treasure map/map|treasure chest/treasure|compass|anchor|bomb|padlock/lock|bell|whistle|magnet|battery|binoculars|" +
    "magnifying glass|flashlight/torch|match/matchstick|chain|rope|wheel|band aid/bandage/plaster/bandaid|crutch/crutches|pacifier/dummy|baby bottle|" +
    "stroller/pram/pushchair/buggy|envelope/letter|postage stamp/stamp|newspaper|life preserver/life ring/lifebuoy/lifebelt/life buoy|" +
    "beach umbrella/parasol|beach chair/deck chair/deckchair/sun lounger|sandcastle/sand castle|fishing rod/fishing pole|fish hook/hook|cage|" +
    "doghouse/kennel|bone|bowl|horseshoe|mousetrap/mouse trap/trap|dustpan|toaster|kettle|washing machine/washer|hourglass/egg timer|piggy bank/money box|" +
    "birdcage/bird cage|jigsaw puzzle/jigsaw/puzzle/puzzle piece|rubber duck/rubber ducky|seesaw/see saw/teeter totter|barcode|" +
    "paper plane/paper airplane/paper aeroplane|maze/labyrinth|bullseye/target/dartboard|thermometer|folding fan/hand fan|butterfly net|chopsticks|" +
    "pitcher/jug|coffee machine/coffee maker|parachute|fan/electric fan|dominoes/domino|selfie stick|cauldron|ship's wheel/ships wheel/helm|" +
    "genie lamp/magic lamp/Aladdin's lamp|sunscreen/sun cream/suncream/sunblock/sun lotion/suntan lotion|pool float/lilo/air mattress|" +
    "floaties/armbands/water wings/arm bands|tambourine|cocktail umbrella|traffic cone/cone|hot tub/jacuzzi|stage curtain/curtains/curtain|" +
    "glass/drinking glass|clock/wall clock|" +
    // · vestiti
    "glasses/sunglasses/spectacles|zipper/zip|sleep mask/eye mask|tank top/vest top/singlet|bra|overalls/dungarees|shirt/blouse|sandals/sandal|" +
    "high heels/heels/high heel/stiletto|flip flops/flipflops|shoelaces/laces/shoelace|top hat|chef's hat/chef hat|sombrero|ski mask/balaclava|" +
    "fanny pack/bum bag|lipstick|pigtails/bunches|hanger/coat hanger|afro|grass skirt/hula skirt|bib|button|umbrella|hat/cap|shoe|boot/boots|" +
    "slipper/slippers|sock/socks|T shirt/tshirt/tee|jeans/pants/trousers|skirt|dress/frock|jacket/coat|pajamas/pyjamas/pjs|" +
    "underwear/underpants/briefs/knickers/boxers|swimsuit/bikini/swimming costume/bathing suit|belt|glove/gloves|scarf|tie/necktie|bow tie/bowtie|" +
    "cape/cloak|tutu|apron|helmet|crown|ring|necklace|bracelet|earrings/earring|purse/handbag|backpack/rucksack|suitcase|wallet|watch/wristwatch|hoodie|" +
    "party hat|" +
    // · personaggi
    "cheerleader/cheer leader|Minnie Mouse/Minnie|Donald Duck/Donald|Shrek|Puss in Boots|SpongeBob/Sponge Bob|Patrick Star/Patrick|Homer Simpson/Homer|" +
    "Bart Simpson/Bart|Marge Simpson/Marge|Peppa Pig/Peppa|Winnie the Pooh/Pooh/Winnie/Winnie Pooh|Dumbo|Rapunzel|genie/genie of the lamp|Captain Hook|" +
    "Mike Wazowski/Wazowski/Mike|minion/minions|Snoopy|Hello Kitty|Popeye|Smurf/Smurfs|Tom and Jerry|Spider Man/Spiderman|Batman|Hulk/Incredible Hulk|" +
    "Iron Man/Ironman|Captain America|Thor|Three Little Pigs|Frankenstein/Frankenstein's monster|King Kong|Loch Ness Monster/Nessie/Loch Ness|cyclops|" +
    "Pegasus/flying horse/winged horse|Mickey Mouse/Mickey|Super Mario/Mario|Pikachu|Pac Man/Pacman|Ninja Turtles/Ninja Turtle/TMNT|Cupid|" +
    "Pokeball/Poke Ball|Noah's Ark/Noahs Ark|Teletubbies/Teletubby|caveman/cavemen/cavewoman|Scooby Doo/Scooby|dragon|ghost|robot|alien/martian|mermaid|" +
    "unicorn|fairy/fairies|gnome/garden gnome|zombie|angel|devil|wizard/sorcerer|witch|pirate|king|queen|princess|knight|clown|superhero/super hero|" +
    "vampire/Dracula|mummy|ninja|cowboy|baby|grandpa/grandfather/granddad/grandad/gramps|grandma/grandmother/granny/gran/nana|bride|Pinocchio|" +
    // · film e serie
    "Harry Potter|Titanic|lightsaber/light saber|Yoda|Ghostbusters/ghost busters|Mary Poppins|Star Wars|Lion King/The Lion King/Simba|" +
    // · mestieri
    "bartender/barman/barmaid|garbage man/bin man/dustman/trash collector/garbage collector|shepherd|lumberjack/woodcutter|window washer/window cleaner|" +
    "fortune teller/psychic|DJ/disc jockey/deejay|matador/bullfighter/bullfighting|pizza chef/pizza maker|fire eater/fire breather|teacher|nurse|sailor|" +
    "snake charmer|astronaut/spaceman|chef/cook|firefighter/fireman/fire fighter|police officer/policeman/cop/policewoman/police|doctor|" +
    "mailman/postman/mail carrier|waiter/waitress|fisherman/fishermen|construction worker/builder/bricklayer|soccer player/footballer/football player|" +
    "ballerina/ballet dancer|singer|referee/ref|scuba diver/scuba diving|pizza delivery/pizza delivery guy/pizza guy/delivery guy/delivery driver|" +
    // · sport
    "volleyball/volley ball|red card|yellow card|penalty kick/penalty/penalty shot|goalie/goalkeeper/keeper|goal/goalposts/goal posts/goal net/goalpost|" +
    "baseball bat|ice hockey/hockey|badminton/shuttlecock/birdie|hurdles/hurdling/hurdle|Olympic rings/Olympics/Olympic Games|dumbbell/barbell/weights|" +
    "sumo/sumo wrestler/sumo wrestling|boxing gloves/boxing glove|pool table/snooker table/billiards/snooker|soccer field/football pitch/soccer pitch|" +
    "mini golf/minigolf/crazy golf|punching bag/punch bag|yoga|finish line/finishing line|checkered flag/chequered flag|water skiing/water ski/waterskiing|" +
    "Olympic torch/Olympic flame|baseball|archery/archer|darts|tug of war|arm wrestling/arm wrestle|snowboarding/snowboarder/snowboard|karate|" +
    "soccer/football|tennis|basketball|rugby|ping pong/table tennis/pingpong|swimming/swimmer|skiing/skier/ski|surfing/surfer/surf|golf/golfer|bowling|" +
    "podium|racket/racquet/tennis racket|flippers/fins|trophy|medal|sack race/potato sack race|" +
    // · internet e tecnologia
    "wifi/wi fi|VR headset/virtual reality/VR goggles|Tetris|Instagram/Insta|WhatsApp/whats app|YouTube/you tube|McDonald's/McDonalds/Maccies|" +
    "Nike/swoosh/Nike logo|Adidas|Mercedes/Mercedes Benz/Benz|Angry Birds|low battery/dead battery/flat battery|hashtag/pound sign|cursor/mouse pointer|" +
    "power button/on button/off button|drone|Minecraft|game controller/controller/joystick/gamepad|USB stick/flash drive/memory stick/USB/USB drive|" +
    "Game Boy/Gameboy|printer|computer mouse/mouse|cable/charging cable/usb cable/wire|keyboard/computer keyboard|" +
    "phone/telephone/mobile/cell phone/smartphone|computer/laptop/PC|TV/television/telly|headphones/earphones/earbuds|" +
    // · veicoli
    "car|bicycle/bike|tricycle/trike|motorcycle/motorbike|bus|taxi/cab|truck/lorry|tractor|excavator/digger|crane|ambulance|train|airplane/plane/aeroplane|" +
    "helicopter|rocket/rocket ship|flying saucer/UFO|ship|boat|sailboat/sailing boat/yacht|canoe/kayak|raft|gondola|submarine|scooter/kick scooter|" +
    "skateboard|roller skates/rollerblades/roller skate/roller blades/inline skates|sled/sledge|carriage/horse and carriage|hot air balloon|jet ski/jetski|" +
    "RV/camper van/motorhome/caravan/campervan|van|limousine/limo|fire truck/fire engine/firetruck|police car/cop car|" +
    "garbage truck/bin lorry/dustcart/trash truck|tow truck/breakdown truck|go kart/kart/gokart/go cart|paddle boat/pedal boat/pedalo|cable car|unicycle|" +
    "flying carpet/magic carpet|snowmobile/skidoo|forklift/fork lift/forklift truck|steamroller/road roller|snowplow/snowplough/snow plow|" +
    "convertible/cabriolet/cabrio|monster truck|race car/racing car/Formula One|double decker bus/double decker|ice cream truck/ice cream van|" +
    "tandem/tandem bike/bicycle for two|" +
    // · posti
    "train tracks/railway/railroad tracks/rails/railway tracks|Eiffel Tower|house/home|castle|church|hospital|bridge|lighthouse|skyscraper|tent|igloo|" +
    "pyramid|windmill|fence|wishing well/water well|fountain|statue|bench/park bench|street lamp/streetlight/lamppost|road sign/street sign|" +
    "crosswalk/zebra crossing/pedestrian crossing|traffic lights/traffic light/stoplight|prison/jail|swimming pool/pool|swings/swing|slide|" +
    "merry go round/carousel|Italy|roundabout/traffic circle/rotary|intersection/crossroads/crossroad/junction|no entry/do not enter|" +
    "gas station/petrol station/filling station/service station|bus stop|factory|bell tower/belfry/church tower|balcony|phone booth/phone box/telephone box|" +
    "city/skyline/cityscape/town|garage|chicken coop/henhouse|bike lane/cycle lane/bike path|haunted house|ski slope/ski run|" +
    "Leaning Tower of Pisa/Tower of Pisa/Pisa|Colosseum/Coliseum|Statue of Liberty|Big Ben|Ferris wheel/big wheel|aquarium/fish tank|" +
    // · azioni e momenti
    "brushing teeth/brush teeth/toothbrushing|shaving/shave|putting on makeup/makeup/make up|washing dishes/washing up/doing the dishes|" +
    "walking the dog/dog walking/walk the dog|sleeping/sleep/asleep|group photo/group picture|romantic dinner/candlelit dinner/date night|" +
    "holding hands/hand in hand|flat tire/flat tyre/puncture|sunbathing/tanning/sunbathe/suntan|changing a lightbulb/changing a light bulb|" +
    "slipping/slip/slip on a banana|tripping/trip over/trip|pie in the face/custard pie|shopping/grocery shopping|waiting in line/queue/queuing/queueing|" +
    "bathing the dog/washing the dog/dog bath|blowing your nose/blow nose/blowing nose/blow your nose|broken umbrella/inside out umbrella|" +
    "broken plate/smashed plate|popping a balloon/popped balloon/balloon pop|rock paper scissors|shoveling snow/shovelling snow/snow shoveling|" +
    "cheers/clinking glasses|marriage proposal/proposal/proposing|cracked screen/broken phone/broken screen/cracked phone|singing in the shower|" +
    "tying shoes/tying shoelaces/tie shoes/tie shoelaces/tying laces|eating/eat|digging/dig|driving/drive/driver|screaming/scream/shouting/shout/yelling|" +
    "stealing/steal/thief/robber|barking/bark|explosion/explode|washing hands/wash hands|running/run/runner|knocking/knock/knocking on the door|" +
    "phone in the toilet/phone down the toilet/dropped phone in the toilet|spilled drink/spilt drink/spill|jumping on the bed|buried in the sand|" +
    "broken window|packing/packing a suitcase|taking out the trash/taking out the rubbish/taking the bins out/taking out the bins|" +
    "hammering your thumb/hammered thumb|hug/hugging|selfie|picnic|laughing/laugh/laughter|kiss/kissing|handshake/shaking hands/hand shake|concert/gig|" +
    "massage|high five|punch/punching|bunny ears|nail biting/biting nails|slap/slapping|milking/milking a cow|diving/dive|" +
    // · modi di dire
    "raining cats and dogs/it's raining cats and dogs|broken heart/heartbroken/heartbreak|couch potato|" +
    "ants in your pants/ants in my pants/ants in the pants|money grows on trees/money tree/money doesn't grow on trees|two left feet/have two left feet|" +
    // · feste
    "opening presents/unwrapping/opening gifts/unwrapping presents/opening a present|graduation/graduate/graduating|bouquet toss/throwing the bouquet|" +
    "cutting the cake|wedding/marriage|Christmas stocking|Christmas ornament/bauble/Christmas ball|Christmas lights/fairy lights|" +
    "barbecue/BBQ/barbeque/cookout/grill|campfire/bonfire|Easter bunny/Easter rabbit|Santa's sleigh/sleigh|Christmas tree|Easter egg|" +
    "jack o lantern/carved pumpkin|fireworks/firework|egg hunt/Easter egg hunt|piñata/pinata|birthday cake|present/gift|balloon|" +
    "Santa Claus/Santa/Father Christmas"
  ].join("|");
  var DIFFICILI_TESTO = [
    // · animali
    "skunk|worm/earthworm|moose/elk|leopard/cheetah/jaguar|dragonfly|orca/killer whale|mole|raccoon|praying mantis/mantis|tadpole|squid|hermit crab|catfish|" +
    "claw|cocoon/chrysalis|flock of sheep|school of fish/shoal of fish/shoal|howl/howling|wagging tail/tail wagging|hatching egg/egg hatching/hatching|" +
    "rattlesnake|St Bernard/Saint Bernard|platypus|chameleon|sloth|llama/alpaca|ostrich|toucan|beaver|armadillo|anteater|bison/buffalo|pelican|woodpecker|" +
    "hummingbird|vulture|narwhal|manta ray/stingray|swordfish|piranha|centipede/millipede|beetle|firefly/glow worm/lightning bug|moth|cobra|pterodactyl|" +
    "mammoth/woolly mammoth|meerkat|chihuahua|goose/geese|wild boar/boar|seagull/gull|hamster|bull|" +
    // · natura
    "smoke|seaweed/algae|hill|tree trunk/trunk/log|fossil|storm/thunderstorm|eclipse|earthquake|tsunami/tidal wave|iceberg|meteor/meteorite/asteroid/comet|" +
    "galaxy|northern lights/aurora/aurora borealis|stalactite/stalagmite|sunset/sunrise|avalanche|wildfire/forest fire|solar system|black hole|oasis|" +
    "coral reef/coral|weeping willow/willow|water lily/lily pad|canyon/Grand Canyon|lava/magma|geyser|wind/windy|constellation|shadow|whirlpool/vortex|" +
    "olive branch|cliff|quicksand|icicle|lake/pond|rock/stone/boulder|flood/flooding/flooded house|snowball|" +
    // · cibo
    "omelet/omelette|banana split|pomegranate|juice/fruit juice/orange juice|ravioli|ketchup|artichoke|rotisserie/rotisserie chicken/spit roast|marshmallow|" +
    "olive oil|celery|nachos|noodles/ramen|fortune cookie|coffee bean|cotton candy/candyfloss/candy floss|bacon|pumpkin pie|fish and chips|pickle/gherkin|" +
    "asparagus|lasagna/lasagne|sushi|soup|milkshake/shake|bubble gum/chewing gum/bubblegum/gum|jam/jam jar/jelly|olive|milk|" +
    // · corpo ed emozioni
    "tattoo|spine/backbone|bangs/fringe|freckles|drool/drooling/dribble/saliva|belly button/navel/bellybutton|surprised/surprise/shocked|" +
    "blushing/blush/embarrassed|shrug/shrugging|dimples/dimple|knee|elbow|ankle|eye roll/rolling eyes|bad breath|comb over/combover|runny nose|" +
    "arms crossed/crossed arms/folded arms|six pack/abs|double chin|armpit/underarm|dark circles/bags under the eyes/eye bags|seasick/seasickness|" +
    "braids/braid/plaits/plait/braiding|sneeze/sneezing|" +
    // · oggetti
    "dreamcatcher/dream catcher|rubber stamp/stamper|scroll/parchment|egg cup/eggcup|crossword/crossword puzzle|barbed wire|bookmark|" +
    "windshield wiper/windscreen wiper/wiper|rearview mirror/wing mirror/side mirror/car mirror|snow globe|oven mitt/oven glove|toothpick|dishwasher|" +
    "meat grinder/mincer|sponge|shaving foam/shaving cream|dental floss/floss|nail file|nail clippers/nail clipper|level/spirit level|anvil|crowbar|" +
    "Scotch tape/sticky tape/tape/Sellotape|music stand|music box|abacus|pinball machine/pinball|" +
    "driver's license/driving licence/drivers license/driving license|tissues/tissue/tissue box|cassette tape/cassette|" +
    "leaky pipe/leaking pipe/leak/burst pipe|message in a bottle|seat belt/seatbelt|paper boat|coffee grinder|back scratcher/backscratcher|" +
    "cookie cutter/biscuit cutter|peeler/potato peeler|sprinkler|weather vane/weathervane/weathercock|club/caveman club|vending machine|propeller|jukebox|" +
    "monocle|mortar and pestle/pestle and mortar|paddle/oar|grandfather clock/pendulum clock|sheet music/music sheet|window blinds/blinds/shutters|" +
    "cymbals/cymbal|cave painting/cave drawing|power strip/extension lead/extension cord|metronome|banjo|bongos/bongo drums/bongo|camping stove|photo album|" +
    "car jack/jack|toilet brush|drain plug/bath plug/sink plug/plug|tape measure/measuring tape|cash register/till|vacuum cleaner/vacuum/hoover|stethoscope|" +
    "remote control/remote/TV remote|power outlet/socket/wall socket/outlet/plug socket|calculator|scale/weighing scales/scales|corkscrew|" +
    "grater/cheese grater|rolling pin|microscope|telescope|boomerang|catapult|stilts|scarecrow|paperclip/paper clip|stapler|periscope|juicer/lemon squeezer|" +
    "nutcracker|colander/strainer|sewing machine|typewriter|record player/turntable|gramophone/phonograph|projector|parking meter|fire hydrant/hydrant|" +
    "fire extinguisher/extinguisher|manhole cover/manhole|passport|receipt|keychain/keyring/key ring|pulley|wheelchair|x ray|cast/plaster cast|radiator|" +
    "can opener/tin opener|drawer|coat rack/coat stand/hat stand|doormat/welcome mat/door mat|lawn mower/lawnmower/mower|chainsaw/chain saw|ceiling fan|" +
    "whisk|hot water bottle|jack in the box|mailbox/postbox/letterbox|shelf/shelves|rubber gloves/washing up gloves|buoy|sticky note/post it|armchair|" +
    "hairbrush/brush|saxophone/sax|eraser/rubber|screw|fishing net/net|saddle|cocktail shaker/shaker|pizza oven|piping bag/pastry bag/icing bag|" +
    "chess/chessboard/chess board|checkers/draughts|bidet|doorbell/door bell|accordion|glue/glue stick|frisbee|leash/dog leash/dog lead|potion|stretcher|" +
    "treadmill/running machine|exercise bike/spin bike/stationary bike|ski goggles/snow goggles|robot vacuum/Roomba/robot hoover/robot vacuum cleaner|" +
    "solar panel|hieroglyphics/hieroglyphs/hieroglyph|porthole|warp pipe/Mario pipe/green pipe|deodorant|stopwatch|pumpkin carriage/Cinderella's carriage|" +
    "contact lens/contacts|soap/bar of soap|violin|lantern|sleeping bag|metal detector|house of cards/card castle|tablecloth/table cloth|bagpipes|" +
    "harmonica/mouth organ|triangle|disguise glasses/disguise/fake nose/Groucho glasses|laurel wreath/laurel crown|mechanical bull/rodeo bull|trampoline|" +
    // · vestiti
    "holey sock/hole in sock/hole in a sock/sock with a hole|bathrobe/dressing gown/robe|wig|suspenders/braces|piercing/nose ring|perfume/perfume bottle|" +
    "veil|tights/pantyhose/stockings|vest/waistcoat|poncho|kimono|armor/armour/suit of armor|ski boots/ski boot|swim cap/swimming cap|bandana/bandanna|" +
    "mascara|hair straightener/straighteners/flat iron|hair curlers/curlers/hair rollers|hair bun/bun|sideburns|goatee|" +
    "braces on teeth/braces/dental braces/teeth braces|waxing/hair removal/wax strip|mannequin|glass slipper|bunny slippers/rabbit slippers|kilt|" +
    "beanie/woolly hat/wool hat/bobble hat|sweater/jumper/pullover|knee pads/knee pad/kneepads|cleats/football boots/soccer cleats/soccer boots|" +
    "ugly sweater/Christmas sweater/Christmas jumper|" +
    // · personaggi
    "Cinderella|Stitch|werewolf/werewolves/wolfman|Barbie|sheriff|Lightning McQueen/McQueen|Tarzan|Frog Prince|Scrooge McDuck/Scrooge/Uncle Scrooge|" +
    "Lisa Simpson/Lisa|Peter Griffin|Olaf|Elsa|Aladdin|Peter Pan|Cheshire Cat|Maleficent|Cruella de Vil/Cruella|Buzz Lightyear/Buzz|Wall E/Walle|" +
    "Kung Fu Panda|Garfield|Charlie Brown|Naruto|Luffy|Sailor Moon|Tweety/Tweety Bird|Pink Panther|Superman|Wonder Woman|Flash/The Flash|Deadpool|Thanos|" +
    "Catwoman/cat woman|Robin Hood|Zorro|Hansel and Gretel|Sleeping Beauty|Beauty and the Beast|Godzilla|yeti/bigfoot/abominable snowman|centaur|minotaur|" +
    "phoenix|Michelin Man|hippie/hippy|musketeer/musketeers/D'Artagnan|castaway/shipwreck survivor|Sonic/Sonic the Hedgehog|Grinch|Trojan horse|" +
    "Quasimodo/Hunchback of Notre Dame/The Hunchback of Notre Dame|Donkey Kong|Excalibur/sword in the stone/the sword in the stone|Uncle Fester/Fester|" +
    "headless horseman|Paddington/Paddington Bear|Joker/The Joker|Baymax|Creeper|Dobby/house elf|Sherlock Holmes/Sherlock/Holmes|elf|Mad Hatter|" +
    "Little Red Riding Hood/Red Riding Hood|Goku/Son Goku|Wolverine/Logan|Groot|Darth Vader/Vader|Wednesday Addams/Wednesday|" +
    // · famosi
    "Charlie Chaplin/Chaplin|Isaac Newton/Newton|Frida Kahlo/Frida|Marilyn Monroe/Marilyn|Elvis Presley/Elvis|Beatles/The Beatles|Bob Marley/Marley|" +
    "Cristiano Ronaldo/Ronaldo|Usain Bolt/Bolt|Michael Jordan/Jordan|Vincent van Gogh/van Gogh|Salvador Dali/Dali|William Tell|Bruce Lee|" +
    "Albert Einstein/Einstein|Michael Jackson/Jackson|Freddie Mercury/Freddie|Elton John|Mozart/Wolfgang Amadeus Mozart|William Shakespeare/Shakespeare|" +
    "Napoleon/Napoleon Bonaparte|Cleopatra|Mona Lisa|" +
    // · film e serie
    "golden snitch/snitch|Edward Scissorhands|Gladiator|Squid Game|Gollum/Smeagol|hobbit/Frodo/Frodo Baggins|Voldemort/Lord Voldemort|Chewbacca/Chewie|" +
    "Death Star/deathstar|Jurassic Park|Back to the Future/DeLorean|Indiana Jones|Rocky/Rocky Balboa|Forrest Gump|Matrix/The Matrix|Men in Black/MIB|" +
    "Ice Age|Ratatouille|Willy Wonka/Chocolate Factory/Charlie and the Chocolate Factory|Wizard of Oz/The Wizard of Oz|Home Alone|Jack Skellington|" +
    "Pennywise|Avatar|Money Heist/La Casa de Papel|Game of Thrones|Mr Bean/Mister Bean|Transformers/Transformer|Toy Story|ET/E T/the extraterrestrial|Jaws|" +
    "Stranger Things|Lord of the Rings/The Lord of the Rings|Jack Sparrow/Captain Jack Sparrow|James Bond|Beetlejuice|Bat Signal/batsignal|" +
    "Freddy Krueger/Freddy|Snow White|Dragon Ball/Dragon Balls/Dragon Ball Z|Sorting Hat|Finding Nemo/Nemo|" +
    // · mestieri
    "farmer|tattoo artist/tattooist|sculptor/sculpting|sword swallower|gardener|plumber|hairdresser/barber/hair stylist|mechanic|photographer|" +
    "painter/artist|scientist|detective|dentist|vet/veterinarian|pilot|carpenter|baker|butcher|florist|lifeguard|chimney sweep|electrician|" +
    "conductor/orchestra conductor|mime/mime artist|magician/illusionist|juggler/juggling|lion tamer|tightrope walker/tightrope|archaeologist/archeologist|" +
    "beekeeper/bee keeper|miner|shoemaker/cobbler|jeweler/jeweller|optician/eye doctor|flight attendant/air hostess/stewardess/cabin crew|tour guide|" +
    "film director/director/movie director|astronomer|babysitter/nanny/baby sitter|trapeze artist/trapeze|jockey|welder/welding|rapper|" +
    "therapist/psychiatrist/psychologist/shrink|weatherman/weather forecast/weather forecaster|ventriloquist|knife thrower|hypnotist/hypnosis|" +
    "spy/secret agent|jester/court jester|judge|librarian|zookeeper/zoo keeper|blacksmith|tailor/seamstress|butler|news reporter/reporter/newsreader|" +
    "meter maid/traffic warden/parking officer/parking attendant|bouncer/doorman|" +
    // · sport
    "corner kick/corner|header|water polo|throw in|coach/manager|shin guards/shin pads/shinpads|American football/football|hole in one|slam dunk/dunk|" +
    "long jump|pole vault/pole vaulting|relay race/relay/baton|shot put/shotput|discus/discus throw|javelin/javelin throw|push up/pushup/press up/push ups|" +
    "boxing ring|rafting/white water rafting|bungee jumping/bungee jump/bungee|kitesurfing/kite surfing/kitesurf|snowshoes/snowshoe/snow shoes|rodeo|slalom|" +
    "synchronized swimming/artistic swimming/synchronised swimming|wrestling/wrestler|pit stop/pitstop|windsurfing/windsurf/windsurfer|cricket|" +
    "home run/homerun|touchdown/touch down|hat trick/hattrick|photo finish|fencing/fencer|rowing|figure skating/figure skater|ski jump/ski jumping|" +
    "skydiving/skydiver/sky diving|rock climbing/climbing/rock climber|curling|dodgeball/dodge ball|horse racing/horse race|marathon|" +
    "foosball/table football/table soccer|sit ups/sit up/crunches|slide tackle/sliding tackle|bicycle kick/overhead kick|" +
    "pull ups/chin ups/pull up/chin up/pullup|handstand|splits/the splits/doing the splits|ice skating/skating|horseback riding/horse riding|" +
    "weightlifting/weight lifting/weightlifter|high jump|" +
    // · internet e tecnologia
    "tablet/iPad|Android/Android logo|webcam/web cam|router/modem/wifi router|bluetooth speaker/speaker|smartwatch/smart watch/Apple Watch|TikTok/tik tok|" +
    "Snapchat|Spotify|Google Maps/GPS/sat nav/satnav|hacker|microchip/computer chip|video call/FaceTime/videocall|computer virus|" +
    "loading/buffering/loading bar|face ID/facial recognition/face scan|voice message/voice note|at sign/at symbol|flip phone/foldable phone|QR code|" +
    "satellite|airplane mode/flight mode|charger/phone charger|SIM card|video camera/camcorder/movie camera|" +
    // · veicoli
    "dirt bike/motocross/dirtbike|moped/Vespa/motor scooter|inflatable boat/dinghy/rubber boat|ski lift/chairlift/chair lift|" +
    "hippie van/hippie bus/hippy van|school bus|ATV/quad bike/quad/four wheeler|rickshaw|sidecar|cruise ship/cruise liner|subway/underground/metro/tube|" +
    "jetpack/jet pack|exhaust pipe/exhaust/tailpipe|ghost ship|fishing boat/trawler|bobsled/bobsleigh|Batmobile|blimp/airship/zeppelin|" +
    "hang glider/hang gliding|cement mixer/concrete mixer|speedboat/speed boat/motorboat|streetcar/tram|spare tire/spare wheel/spare tyre|" +
    "pickup truck/pickup|" +
    // · posti
    "treehouse/tree house|bumper cars/dodgems|farm|harbor/harbour/port/marina|parking lot/car park/parking|pumpkin patch|hut/shack|elevator/lift|escalator|" +
    "roller coaster/rollercoaster|amusement park/theme park/funfair/fairground|water park/waterpark|circus|library|supermarket/grocery store|" +
    "car wash/carwash|pharmacy/chemist/drugstore|gym/fitness center/fitness centre|nightclub/disco|market stall/market|" +
    "train station/station/railway station|highway/motorway/freeway|tunnel|railroad crossing/level crossing|dam|pier/jetty/dock|space station|restaurant|" +
    "movie theater/cinema/movie theatre/movies|Taj Mahal|Stonehenge|Mount Rushmore|road work/roadworks/road works|toll booth|" +
    "ice cream parlor/ice cream shop/ice cream parlour|casino|scaffolding|obelisk|pagoda|living room/lounge/sitting room|classroom|" +
    "laundromat/launderette/laundrette|junkyard/scrapyard/scrap yard/junk yard/dump|running track/athletics track|Sydney Opera House/Opera House|" +
    "Easter Island/Moai/Easter Island heads|sauna|North Pole/Arctic|Africa|Tower Bridge/London Bridge|Golden Gate Bridge/Golden Gate|" +
    "Great Wall of China/Great Wall|Niagara Falls|Sphinx/Great Sphinx|White House|Venice|Arc de Triomphe|skate park|stadium|stable/barn|zoo|airport|" +
    "lemonade stand|vegetable garden/vegetable patch|greenhouse|vineyard|dressing room/changing room/fitting room|construction site/building site|school|" +
    "playground/play park|chimney|" +
    // · azioni e momenti
    "pinch/pinching|coin toss/heads or tails/coin flip|hitchhiking/hitchhiker/hitchhike|door slam/slamming the door/door in the face/slam the door|" +
    "water fight|thinking/think|mosquito bite|ripped pants/ripped trousers/ripped jeans/split pants|making the bed/make the bed|" +
    "setting the table/set the table/laying the table|burnt dinner/burned dinner/burnt food|dreaming/dream|nightmare/bad dream|" +
    "argument/arguing/argue/fight/quarrel|serenade|parking ticket|missing the train/missed train/missed the train/miss the train|" +
    "pushing the car/pushing a car/push the car/car push|changing a diaper/changing a nappy/diaper/nappy|eavesdropping/eavesdrop|belly flop|" +
    "gum on your shoe/gum on shoe/stepping on gum/gum on my shoe|out of toilet paper/no toilet paper/empty roll|ring of fire/flaming hoop|" +
    "rabbit out of a hat|bank robbery/bank heist/heist|copying|dancing on the table|falling out of bed|piggyback/piggyback ride|whistling|" +
    "smelling/sniffing/sniff|chasing/chase|kneading/knead/dough|melting/melt/melted|stubbed toe/stubbing your toe|spoon feeding/spoonfeeding/feeding a baby|" +
    "bedtime story|breakfast in bed|snow angel|stuck in an elevator/stuck in a lift|car crash/accident/crash|knitting/knit/knitting needles|" +
    "recycling/recycle|electric shock/getting zapped/zapped|camping|tickling/tickle|applause/clapping/clap|bowing/curtsy/curtsey|somersault/forward roll|" +
    "hide and seek|ring around the rosie/ring a ring o roses/ring around the rosy|treasure hunt|karaoke|fashion show/catwalk/runway|traffic jam/traffic|" +
    "blind man's bluff/blind man's buff|honeymoon|ironing/iron clothes|safari|sleepwalking/sleepwalker|limbo|popping champagne/champagne|" +
    "moon landing/man on the moon|watering plants/watering|pillow fight|crawling/crawl|tiptoe/tiptoes/tiptoeing/on tiptoes|" +
    // · modi di dire
    "green thumb/green fingers|head in the clouds/head in clouds|fish out of water/a fish out of water/like a fish out of water|break a leg|crocodile tears|" +
    "fight like cats and dogs/fighting like cats and dogs|skeleton in the closet/skeleton in the cupboard/skeletons in the closet|" +
    "butterflies in stomach/butterflies in my stomach/butterflies in your stomach/butterflies in the stomach/butterflies in my tummy|" +
    "tear your hair out/pulling your hair out/pull your hair out/tearing your hair out|" +
    "cherry on top/cherry on the cake/cherry on top of the cake/icing on the cake|love at first sight|black sheep/black sheep of the family|" +
    "head in the sand/bury your head in the sand/burying your head in the sand|add fuel to the fire/fuel to the fire/adding fuel to the fire|" +
    "ace up your sleeve/ace up my sleeve/ace up his sleeve/an ace up your sleeve|when pigs fly/pigs might fly/pigs will fly|piece of cake/a piece of cake|" +
    "cold feet/getting cold feet|spill the beans/spilling the beans|break the ice/breaking the ice|needle in a haystack/needle in haystack|" +
    "tighten your belt/belt tightening/tightening your belt|throw in the towel/throwing in the towel|two peas in a pod/like two peas in a pod/peas in a pod|" +
    "bad hair day|eat like a pig/pig out/eating like a pig|seeing stars/see stars|kick yourself/kicking yourself|" +
    "grasping at straws/clutching at straws/clutch at straws/grasp at straws|two birds one stone/two birds with one stone/kill two birds with one stone|" +
    "bookworm|golden goose/the golden goose|memory like an elephant/elephant memory/an elephant never forgets|" +
    "eat a horse/I could eat a horse/hungry as a horse|frog in your throat/frog in my throat/frog in the throat/a frog in my throat|" +
    "walking on eggshells/walk on eggshells/walking on egg shells|wolf in sheep's clothing/wolf in sheeps clothing|" +
    "cat out of the bag/let the cat out of the bag|wrench in the works/spanner in the works/throw a spanner in the works/throw a wrench in the works|" +
    "third wheel/the third wheel|hands tied/my hands are tied/tied hands|talking to a brick wall/like talking to a brick wall|nose in the air/nose in air|" +
    "finger in every pie/a finger in every pie/fingers in every pie|smell a rat/smelling a rat/I smell a rat|sleep like a log/sleeping like a log|" +
    "salt in the wound/rub salt in the wound/rubbing salt in the wound/rub salt into the wound|" +
    "silver spoon/born with a silver spoon/born with a silver spoon in your mouth|knock on wood/touch wood/touching wood/knocking on wood|" +
    "rock bottom/hit rock bottom/hitting rock bottom|can of worms/open a can of worms/opening a can of worms|" +
    "breathing down your neck/breathe down your neck/breathing down my neck|quiet as a mouse/as quiet as a mouse|Achilles heel/Achilles' heel|" +
    "pins and needles/on pins and needles|costs an arm and a leg/an arm and a leg/cost an arm and a leg/arm and a leg|" +
    "under the weather/feeling under the weather|hit the nail on the head/nail on the head|hit the sack/hit the hay/hitting the sack/hitting the hay|" +
    "hit the road/hitting the road|elephant in the room/the elephant in the room|time flies|time is money|" +
    "pull your leg/pulling my leg/pulling your leg/pull my leg|all ears/I'm all ears|green with envy/green with jealousy|" +
    "feeling blue/feel blue/feeling the blues|bull in a china shop/like a bull in a china shop|big cheese/the big cheese|hot potato|open book/an open book|" +
    "apple of my eye/apple of your eye/apple of his eye/apple of her eye|" +
    "cry over spilled milk/cry over spilt milk/crying over spilled milk/crying over spilt milk/don't cry over spilt milk|" +
    "don't judge a book/don't judge a book by its cover/judge a book by its cover|bite the bullet/biting the bullet|" +
    "burn the midnight oil/burning the midnight oil|eggs in one basket/all your eggs in one basket/all eggs in one basket/put all your eggs in one basket|" +
    "on thin ice/skating on thin ice/walking on thin ice|tip of the iceberg/the tip of the iceberg|" +
    "light at end of tunnel/light at the end of the tunnel/light at the end of tunnel|jump on the bandwagon/jumping on the bandwagon|" +
    "barking up wrong tree/barking up the wrong tree/bark up the wrong tree|early bird/early bird catches the worm/the early bird|night owl/a night owl|" +
    "copycat/copy cat|busy bee/busy as a bee|monkey business|hold your horses/hold the horses|" +
    "from the horse's mouth/straight from the horse's mouth/horse's mouth|in the doghouse/in the dog house|cat got your tongue/the cat got your tongue|" +
    "money to burn/burning money|penny for your thoughts/a penny for your thoughts|hit the jackpot/jackpot/hitting the jackpot|" +
    "face the music/facing the music|chip on your shoulder/a chip on your shoulder|cold shoulder/the cold shoulder/giving the cold shoulder|" +
    "sweet tooth/a sweet tooth|heart of gold/a heart of gold|all thumbs/all fingers and thumbs|keep an eye on/keeping an eye on/keep an eye out|" +
    "head over heels/head over heels in love|blow your mind/mind blown/mind blowing|brainstorm/brainstorming/brain storm|tongue tied|" +
    "play it by ear/playing it by ear|see eye to eye/seeing eye to eye/eye to eye|under your nose/right under your nose/under my nose|" +
    "miss the boat/missing the boat/missed the boat|rock the boat/rocking the boat|in the same boat/all in the same boat/same boat|" +
    "burning bridges/burn your bridges/burn bridges/burning your bridges|water under the bridge|tempest in a teapot/storm in a teacup/storm in a tea cup|" +
    "chasing rainbows/chase rainbows|silver lining/every cloud/every cloud has a silver lining|once in a blue moon/blue moon|over the moon|" +
    "reach for the stars/reaching for the stars|rain on your parade/rain on my parade/raining on your parade|heart of stone|in deep water|" +
    "thorn in my side/thorn in your side/thorn in the side|eyes in the back/eyes behind your head/eyes in the back of your head/eyes in the back of my head|" +
    "scaredy cat|tail between legs/tail between the legs/tail between your legs|" +
    "heart on your sleeve/heart on sleeve/wear your heart on your sleeve/heart on my sleeve|" +
    // · feste
    "sleepover/pajama party/slumber party|conga line/conga|parade float/carnival float|letter to Santa|party blower/party horn/noisemaker|" +
    "Valentine's Day/Valentines|trick or treat/trick or treating|Halloween|Christmas/Xmas|mistletoe|advent calendar|confetti|Thanksgiving/turkey dinner|" +
    "New Year's Eve/New Years Eve/New Year/New Years/NYE|apple bobbing/bobbing for apples|wreath/Christmas wreath|pin the tail/pin the tail on the donkey|" +
    "musical chairs|costume party/fancy dress party/fancy dress|Oktoberfest|St Patrick's Day/St Patrick/St Patricks Day/Paddy's Day/St Paddy's Day|" +
    "baby shower|surprise party|party streamers/streamers"
  ].join("|");
  window.SG_SCARA_LINGUE = window.SG_SCARA_LINGUE || {};
  window.SG_SCARA_LINGUE.en = { facili: FACILI_TESTO, difficili: DIFFICILI_TESTO };
})();
