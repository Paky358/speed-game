/* DATI in inglese americano — «Chi di Noi?», file 3
   Stessa forma del file italiano, SPENTO: non lo carica nessuno. Fatto con D:/SG-carte-lingue (24 dic 2026).
   Voci lasciate fuori: docs/inglese/ . Cosa serve al gioco per usarlo: docs/giochi/chidinoi.md, docs/giochi/sipero.md */
window.SG_CHIDINOI = window.SG_CHIDINOI || { posti: [], comuni: [] };

SG_CHIDINOI.posti.push({
  id: "crociera", cod: "cro", nome: "On a Cruise", emoji: "🛳️",
  adesivi: "🎩🎀👑💎🦞🍰🛟⚓🕶️🌺🎻🐬",
  entrata: [
    "Anchors aweigh! {P} found the buffet before the cabin.",
    "The ship's horn blows, we're off. {P} is already asking for the Wi-Fi password.",
    "Seven days at sea. The captain is relaxed: he hasn't met {P} yet."
  ],
  immagini: [
    { id: "cro-i01", q: "Who's sharing a cabin with {P} for seven days?", carte: [
      { chi: "nonno", faccia: "sonno", t: "Snores in time with the waves" },
      { chi: "vichingo", faccia: "esulta", t: "Cold shower at 6 a.m., singing" },
      { chi: "turista", faccia: "estasi", piu: { occhiali: "sole" }, t: "Up at 5 for every shore trip" },
      { chi: "mago", faccia: "furbo", t: "Makes all the slippers vanish" }
    ] },
    { id: "cro-i02", q: "At formal night, fate seats {P} next to who?", carte: [
      { chi: "zia", faccia: "felice", t: "Retells her entire 1998 cruise" },
      { chi: "capitano", faccia: "sonno", t: "The captain. So who's steering?" },
      { chi: "bimbo", faccia: "linguaccia", t: "Shoots peas through a straw" },
      { chi: "elegante", faccia: "finto", piu: { occhiali: "monocolo" }, t: "Only talks about his own yacht" }
    ] },
    { id: "cro-i03", q: "{P} falls in the deck pool in dinner clothes. Who dives in first?", carte: [
      { chi: "bagnino", faccia: "sonno", piu: { mano: "pizza" }, t: "A lifeguard, once the pizza's gone" },
      { chi: "capitano", faccia: "esulta", t: "The captain, with a swan dive" },
      { chi: "nonna", faccia: "furbo", piu: { cappello: "fiori" }, t: "Grandma in a swim cap, backstroke" },
      { chi: "animatore", faccia: "estasi", t: "The crew host: “Cannonball!”" }
    ] },
    { id: "cro-i04", q: "At the evening show, {P} gets called up in front of 2,000 people. What for?", carte: [
      { chi: "mago", faccia: "furbo", piu: { mano: "bacchetta" }, t: "To get sawed in half in a box" },
      { chi: "cantante", faccia: "innamorato", t: "For an off-key love duet" },
      { chi: "clown", faccia: "linguaccia", t: "For a pie in the face" },
      { chi: "ballerino", faccia: "esulta", t: "For a tango with a big dip" }
    ] },
    { id: "cro-i05", q: "Shooting stars over the deck tonight. Who lies down to watch next to {P}?", carte: [
      { chi: "prof", faccia: "pensieroso", piu: { occhiali: "tondi" }, t: "Explains the stars until 3 a.m." },
      { chi: "bimbo", faccia: "esulta", t: "Makes 40 wishes, out loud" },
      { chi: "influencer", faccia: "innamorato", piu: { mano: "telefono" }, t: "Goes live: the screen is all black" },
      { chi: "nonno", faccia: "sonno", t: "Names every star, then snores" }
    ] },
    { id: "cro-i06", q: "Who's {P}'s guide for the day trip on shore?", carte: [
      { chi: "prof", faccia: "pensieroso", t: "Talks 20 minutes about each rock" },
      { chi: "animatore", faccia: "esulta", t: "Starts a conga line in the ruins" },
      { chi: "autista", faccia: "sorpreso", t: "Gets lost, with great enthusiasm" },
      { chi: "nonno", faccia: "felice", piu: { cappello: "coppola" }, t: "A passenger who was here in '62" }
    ] },
    { id: "cro-i07", q: "Latin dance contest on deck. Who's {P}'s partner?", carte: [
      { chi: "ballerino", faccia: "furbo", t: "A salsa instructor who brags" },
      { chi: "nonna", faccia: "estasi", t: "A grandma who never stops" },
      { chi: "cameriere", faccia: "sonno", t: "Your waiter, just off his shift" },
      { chi: "bimbo", faccia: "felice", t: "A very proud three-foot-tall kid" }
    ] },
    { id: "cro-i08", q: "{P} opens the wrong door and walks into somebody else's cabin. Who's in there?", carte: [
      { chi: "capitano", faccia: "sorpreso", t: "The captain in his pajamas" },
      { chi: "cantante", faccia: "imbarazzo", piu: { mano: "microfono" }, t: "A diva belting notes in the shower" },
      { chi: "nonno", faccia: "felice", t: "Two grandpas: “Our fourth player!”" },
      { chi: "re", faccia: "indifferente", t: "A vacationing king in a bathrobe" }
    ] },
    { id: "cro-i09", q: "Who won't leave {P} alone for the entire cruise?", carte: [
      { chi: "animatore", faccia: "esulta", piu: { collo: "fischietto" }, t: "The water aerobics lady, 8 a.m." },
      { chi: "dj", faccia: "furbo", t: "Keeps dedicating songs to you" },
      { chi: "presentatore", faccia: "felice", t: "Shouts your name at bingo nightly" },
      { chi: "clown", faccia: "innamorato", t: "A clown who got attached" }
    ] },
    { id: "cro-i10", q: "The buffet closes in five minutes and {P} is still on round one. What now?", carte: [
      { e: "🍽️🗼", t: "One last plate, two feet high" },
      { e: "🥖👖", t: "Rolls in their pockets for later" },
      { e: "😴🥐", t: "No stress: breakfast is coming" },
      { e: "🙏⏳", t: "Begs the waiter: “One sec!”" }
    ] },
    { id: "cro-i11", q: "In the cabin, {P} discovers the porthole is fake: it's a painting of the sea. What now?", carte: [
      { e: "📢🛎️", t: "Marches down to Guest Services" },
      { e: "📸😂", t: "Sends a photo to the group chat" },
      { e: "📅🤦", t: "Enjoys the view anyway" },
      { e: "📝🌊", t: "Sticks a label on it: “Ocean”" }
    ] },
    { id: "cro-i12", q: "The ship's photographer displays a hideous photo of {P}, for 20 bucks. And {P}?", carte: [
      { e: "💸🙈", t: "Buys it so nobody else sees" },
      { e: "🖼️😎", t: "Makes it their profile pic" },
      { e: "🕵️❓", t: "Pretends it's someone else" },
      { e: "🔁📸", t: "Demands ten retakes" }
    ] },
    { id: "cro-i13", q: "The ship docks in Athens for three hours. How does {P} spend them?", carte: [
      { e: "🏛️⏱️", t: "Climbs the Acropolis on a timer" },
      { e: "☕🔍", t: "Hunts for coffee like back home" },
      { e: "🏊😌", t: "Stays on board: empty pool" },
      { e: "🧲🧲🧲", t: "Fridge magnets for every relative" }
    ] },
    { id: "cro-i14", q: "Late at night {P} gets off on the wrong deck and ends up in the ship's kitchen. What happens?", carte: [
      { e: "🥪😋", t: "Gets the chef to make a sandwich" },
      { e: "🍰🤫", t: "Tiptoes out with a dessert" },
      { e: "🍝🌅", t: "Kneads dough with them till dawn" },
      { e: "🗺️😵", t: "Asks the way and gets lost again" }
    ] },
    { id: "cro-i15", q: "Two hours at the port markets. What does {P} bring back on board?", carte: [
      { e: "🧶🧳", t: "A rug that won't fit in the cabin" },
      { e: "👒", t: "A gigantic straw hat" },
      { e: "🥁", t: "A drum, to play in the cabin" },
      { e: "👀🚶", t: "Nothing: just browsing" }
    ] },
    { id: "cro-i16", q: "The ship's Wi-Fi costs 30 bucks a day. What does {P} do?", carte: [
      { e: "💳📶", t: "Pays up: can't live without it" },
      { e: "📅😩", t: "Holds out three days, then caves" },
      { e: "📶⚓", t: "Hunts for free Wi-Fi at each port" },
      { e: "📵😌", t: "A whole week phone-free" }
    ] },
    { id: "cro-i17", q: "It's dinner with the captain and {P} only packed flip-flops. What now?", carte: [
      { e: "🩴😎", t: "Wears the flip-flops with pride" },
      { e: "👞🙏", t: "Borrows someone's shoes" },
      { e: "🛍️👠", t: "Buys a pair at the ship's shop" },
      { e: "🛏️🍕", t: "Skips dinner for room service" }
    ] },
    { id: "cro-i18", q: "“Engine trouble: we'll be stuck at sea for three days.” What does {P} do?", carte: [
      { e: "📋🍽️", t: "Sets up shifts for the buffet" },
      { e: "🔧⚓", t: "Goes to give the captain tips" },
      { e: "🎤💪", t: "Gives a morale-boosting speech" },
      { e: "😎☀️", t: "Sunbathes: still on vacation" }
    ] },
    { id: "cro-i19", q: "{P} gets back from the excursion just as the ship pulls away. What do they do?", carte: [
      { e: "🚤💨", t: "Rents a dinghy and gives chase" },
      { e: "🙌📢", t: "Screams and flails on the dock" },
      { e: "🍦🤷", t: "Gets ice cream, worries later" },
      { e: "🚆⚓", t: "Takes a train to the next port" }
    ] },
    { id: "cro-i20", q: "The neighbor {P} always fights with over parking is on the same ship. Now what?", carte: [
      { e: "🙈🚪", t: "Dodges them for seven days" },
      { e: "🤝❤️", t: "They become best buds" },
      { e: "🕵️🔭", t: "Spends the cruise spying on them" },
      { e: "🚗💬", t: "Brings up the parking right away" }
    ] },
    { id: "cro-i21", q: "It's “all white” night. What does {P} show up in?", carte: [
      { e: "🤍👟", t: "All white, even the shoes" },
      { e: "🖤😎", t: "All black, to stand out" },
      { e: "🍅👕", t: "Red sauce on it by course one" },
      { e: "🛏️🏛️", t: "A toga made from the cabin sheet" }
    ] },
    { id: "cro-i22", q: "Day one on board: what does {P} sign up for?", carte: [
      { e: "💃🔥", t: "Salsa class, front row" },
      { e: "🎨🌅", t: "Sunset painting on deck" },
      { e: "🧘🌅", t: "Sunrise yoga (goes once)" },
      { e: "🎤🎶", t: "Karaoke, every single night" }
    ] },
    { id: "cro-i23", q: "What face does {P} make learning their cabin is right above the nightclub?", carte: [
      { lui: "arrabbiato", t: "Pounds the floor with a shoe" },
      { lui: "esulta", t: "Heads down to dance in pajamas" },
      { lui: "sonno", t: "Sleeps anyway, to the beat" },
      { lui: "triste", t: "Asks for a different… ship" }
    ] },
    { id: "cro-i24", q: "The ship lurches and {P}'s cappuccino lands all over their shirt. What face do they make?", carte: [
      { lui: "arrabbiato", t: "Wants to sue the ocean" },
      { lui: "linguaccia", t: "Licks the shirt: good coffee" },
      { lui: "imbarazzo", t: "Turns the shirt inside out" },
      { lui: "indifferente", t: "It was yesterday's shirt anyway" }
    ] },
    { id: "cro-i25", q: "What face does {P} make on the last day when the bill for a week of drinks shows up?", carte: [
      { lui: "terrore", t: "Reads the bill three times" },
      { lui: "indifferente", t: "Signs without looking" },
      { lui: "pensieroso", t: "Counts the slushies one by one" },
      { lui: "arrabbiato", t: "“I never ordered any tea!”" }
    ] },
    { id: "cro-i26", q: "The captain announces, “Tomorrow is a full day at sea, no ports.” What face does {P} make?", carte: [
      { lui: "esulta", t: "Claims a lounge chair tonight" },
      { lui: "triste", t: "Despair: no fridge magnets!" },
      { lui: "sonno", t: "Already dreaming of a 14-hour nap" },
      { lui: "pensieroso", t: "Plans a field trip… to the pool" }
    ] }
  ],
  scrivi: [
    { id: "cro-s01", q: "The captain finds {P} at the wheel, all alone. {P}'s excuse: “___”", riserve: ["I was looking for the bathroom, I swear","I brought you a croissant, Captain","The wheel was just sitting there, lonely"] },
    { id: "cro-s02", q: "{P} reviews the cruise: one star. Why?", riserve: ["They wouldn't let me drive the ship","Too much water, not enough land","The ocean moved too much"] },
    { id: "cro-s03", q: "Over the loudspeaker: “Will {P}, cabin 7, please ___”", riserve: ["return the steering wheel","exit the lifeboat: we're docked","stop calling the whales"] },
    { id: "cro-s04", q: "The captain puts {P} in command for an hour. What's the first order?", riserve: ["Set a course for my mom's house","Buffet stays open all night","Everyone in the pool, crew included"] },
    { id: "cro-s05", q: "From deck 12, {P} sees another cruise ship pass and yells: “___”", riserve: ["Got room? My aunt is over here","Have you seen my cabin?","Wanna trade? You've got the water slide"] },
    { id: "cro-s06", q: "At shipboard karaoke, {P} grabs the mic: “This one goes out to ___”", riserve: ["the midnight buffet chef","my life jacket, always by my side","the lady who stole my lounge chair"] },
    { id: "cro-s07", q: "There's a towel animal in the cabin, with a card: “For {P}, who ___”", riserve: ["snores like this elephant","hits the buffet like this swan","hides just like this turtle"] },
    { id: "cro-s08", q: "Shipwide scavenger hunt: {P} finds the final envelope. Inside it says: “___”", riserve: ["You win: buffet for life","The treasure was friendship. And gelato","Go to your cabin: they've been looking"] },
    { id: "cro-s09", q: "During the emergency drill, {P} starts yelling: “___”", riserve: ["Save the buffet first!","I'm not leaving without my sunscreen","Finally, my chance to drive"] },
    { id: "cro-s10", q: "Back at the local bar, {P} talks about the cruise: “The best part? ___”", riserve: ["my third round of lobster","the dolphin (it was a plastic bag)","when the ship actually waited for me"] },
    { id: "cro-s11", q: "The ship's chef names a dish after {P}. What's it called?", riserve: ["“Be Right Back to the Buffet” Risotto","Seven-Layer Cake, One Per Day","Rogue Wave Spaghetti"] },
    { id: "cro-s12", q: "Sunrise yoga on deck. Halfway through, {P} tells the instructor: “___”", riserve: ["I call this pose “the nap”","Does Downward Dog get breakfast?","The ocean's moving, I'm not"] },
    { id: "cro-s13", q: "{P} books next year's cruise on one condition: “___”", riserve: ["My cabin is inside the kitchen","No drills at 8 a.m.","The captain greets me by name"] },
    { id: "cro-s14", q: "In the passenger talent show, {P}'s act is called “___”", riserve: ["My Impression of the Ship's Engine","Twenty Croissants in One Minute","The Choppy Seas Tango"] },
    { id: "cro-s15", q: "On a shore trip, {P} gets a temporary tattoo. What does it say?", riserve: ["Deck 7, Cabin Who Knows","Mom, I'm in the middle of the ocean","Captain of the Lounge Chair"] },
    { id: "cro-s16", q: "Day one: {P} stops a waiter and asks, “Excuse me, ___”", riserve: ["does this boat have reverse?","can I hop off for a sec?","which way is the ocean?"], voto: "lui" },
    { id: "cro-s17", q: "Last night: {P} says goodbye to the waiter who served their table all week. What do they say?", riserve: ["I'm taking you home in my suitcase","I'll miss you more than the buffet. Ish","Next year, same table"] },
    { id: "cro-s18", q: "Getting off the ship, security opens {P}'s suitcase. What's inside?", riserve: ["Twenty swan-shaped towels","All the sugar packets from the buffet","A six-foot inflatable dolphin"], voto: "lui" }
  ],
  disegna: [
    { id: "cro-d01", q: "Draw {P} dressed for formal night: bow tie or pearls", su: "ritratto", adesivi: "🎀📿🌹" },
    { id: "cro-d02", q: "Draw {P} in a captain's hat, with medals won at the buffet", su: "ritratto", adesivi: "🎖️🏅🍤" },
    { id: "cro-d03", q: "Draw {P} with a parrot and an eye patch for pirate night", su: "ritratto", adesivi: "🦜🏴‍☠️🗡️" },
    { id: "cro-d04", q: "Draw {P} in the wig and makeup of the ship's lounge singer", su: "ritratto", adesivi: "🎤💄✨" },
    { id: "cro-d05", q: "Draw {P} dressed as a mermaid for the pool show", su: "ritratto", adesivi: "🧜🐚🫧" },
    { id: "cro-d06", q: "Draw {P} loaded with seasickness cures: lemons, patches…", su: "ritratto", adesivi: "🍋🩹🍬🧲" },
    { id: "cro-d07", q: "Draw the pool deck when {P} shows up with their pool float", su: "scena", adesivi: "🦩🛟🍉🕶️" },
    { id: "cro-d08", q: "Draw what {P} sees out the porthole first thing in the morning", su: "scena", adesivi: "🐙🦈🏝️🐋" },
    { id: "cro-d09", q: "Draw the plate {P} piles up at the midnight buffet", su: "scena", adesivi: "🍝🍕🍦🥐🍤" },
    { id: "cro-d10", q: "Draw {P}'s poolside lounge chair, defended from everyone else", su: "scena", adesivi: "🧴📚🚧🧱" },
    { id: "cro-d11", q: "Draw the lifeboat {P} furnished, just in case", su: "scena", adesivi: "🛋️📺🍕🪴" },
    { id: "cro-d12", q: "Draw the ice sculpture {P} carves in the class on deck", su: "scena", adesivi: "🧊🦢🐬🔨" }
  ],
  chi: [
    { id: "cro-c01", q: "Who would spend the whole cruise saying last year's ship was “way nicer”?", titolo: "Last Year's Ship" },
    { id: "cro-c02", q: "Which one of us would soak in the deck hot tub so long they'd come out like a raisin?", titolo: "Hot Tub Raisin" },
    { id: "cro-c03", q: "Who would still be asking the crew where their cabin is on day six?", titolo: "Cabin Not Found" },
    { id: "cro-c04", q: "Who would still be doing the cruise line dance at every party a year later?", titolo: "Cruise Dance for Life" },
    { id: "cro-c05", q: "Which one of us would get adopted by the retirees and go home with ten new grandparents texting them?", titolo: "Ten Bonus Grandparents" },
    { id: "cro-c06", q: "Who here would put their life jacket on backward at the emergency drill?", titolo: "Backward Life Jacket" },
    { id: "cro-c07", q: "Who would learn towel swans from the steward and fill the entire cabin with them?", titolo: "Swan Factory" },
    { id: "cro-c08", q: "Which one of us would sign up for every contest on board, even the grannies' bingo tournament?", titolo: "Entered Everything" },
    { id: "cro-c09", q: "Who would ask at the captain's dinner if they can blow the ship's horn “just once”?", titolo: "Just One Little Honk" },
    { id: "cro-c10", q: "Which one of us would spend the whole day in Barcelona hunting for a decent slice of pizza?", titolo: "Pizza in Barcelona" },
    { id: "cro-c11", q: "Who would send the family group chat 40 pictures of the same sunset from the deck?", titolo: "Sunset on Repeat" },
    { id: "cro-c12", q: "Who would hide in the cabin at the end of the cruise to go around again for free?", titolo: "Professional Stowaway" },
    { id: "cro-c13", q: "Who here would swim in the deck pool during a storm, because “water is water”?", titolo: "Storm Swimmer" },
    { id: "cro-c14", q: "At the farewell night, who would hug the waiter like a long-lost brother and cry?", titolo: "Goodbye, Dear Waiter" }
  ]
});

SG_CHIDINOI.posti.push({
  id: "reality", cod: "rea", nome: "On a Reality Show", emoji: "📺",
  adesivi: "🎥💡🛋️🚪📺🌟💄🧸🪞🎤🏆📢",
  entrata: [
    "Day 1 in the house: {P} has already picked a fight with the coffee maker.",
    "Cameras rolling. Smile, {P}: all of America is watching.",
    "New contestant: {P}. Place your bets on the first nomination."
  ],
  immagini: [
    { id: "rea-i01", q: "Midseason, a new contestant moves into the bed next to {P}'s. Who is it?", carte: [
      { chi: "mago", faccia: "furbo", t: "Makes everyone's groceries vanish" },
      { chi: "nonno", faccia: "sonno", t: "Out by nine. Snores" },
      { chi: "influencer", faccia: "innamorato", piu: { mano: "telefono" }, t: "Only talks to the camera" },
      { chi: "cuoco", faccia: "pensieroso", t: "A great cook, but only for himself" }
    ] },
    { id: "rea-i02", q: "For the finale, {P} can bring just one guest to the studio. Who gets picked?", carte: [
      { chi: "mamma", faccia: "estasi", t: "Mom, sobbing in the front row" },
      { chi: "cugino", faccia: "linguaccia", t: "Your cousin, to stir things up" },
      { chi: "nonna", faccia: "sorpreso", t: "Grandma: “Wait, are we live?”" },
      { e: "🐶🎀", t: "The dog, in a bow tie" }
    ] },
    { id: "rea-i03", q: "Who's hosting {P}'s reality show?", carte: [
      { chi: "presentatore", faccia: "finto", t: "Fake-laughs at every joke" },
      { chi: "nonna", faccia: "arrabbiato", t: "Scolds contestants on live TV" },
      { chi: "mago", faccia: "furbo", t: "Makes losers vanish. For real" },
      { chi: "capo", faccia: "indifferente", piu: { mano: "tazza" }, t: "Wants a written essay every night" }
    ] },
    { id: "rea-i04", q: "It's medieval week. What character does {P} get stuck with?", carte: [
      { chi: "re", faccia: "furbo", t: "The king, who won't wash a dish" },
      { chi: "cuoco", faccia: "sorpreso", t: "The royal cook, slightly singed" },
      { chi: "mago", faccia: "pensieroso", t: "The court wizard: botches spells" },
      { chi: "clown", faccia: "triste", t: "The jester who isn't funny" }
    ] },
    { id: "rea-i05", q: "Which contestant does {P} fight with all season long?", carte: [
      { chi: "cantante", faccia: "estasi", t: "Does vocal warm-ups at 6 a.m." },
      { chi: "ballerino", faccia: "estasi", t: "Rehearses dances on the table" },
      { chi: "cuoco", faccia: "furbo", t: "Puts onion in everything" },
      { chi: "nonno", faccia: "indifferente", t: "Hides the remote in his vest" }
    ] },
    { id: "rea-i06", q: "Who's running the campaign back home to save {P} from the viewer vote?", carte: [
      { chi: "nonna", faccia: "furbo", piu: { mano: "telefono" }, t: "Votes 400 times from a landline" },
      { chi: "zio", faccia: "esulta", t: "Flyers in every bar in town" },
      { chi: "cugino", faccia: "pensieroso", t: "Makes 30 fake accounts" },
      { chi: "mamma", faccia: "arrabbiato", t: "Calls the producers every hour" }
    ] },
    { id: "rea-i07", q: "Production sends a guest into the house to pump {P} up. Who shows up?", carte: [
      { chi: "allenatore", faccia: "arrabbiato", piu: { collo: "fischietto" }, t: "Coach: push-ups at seven sharp" },
      { chi: "prof", faccia: "indifferente", piu: { mano: "libro" }, t: "Your old teacher, with a gradebook" },
      { chi: "calciatore", faccia: "felice", t: "A sports champ who signs pillows" },
      { chi: "babbo", faccia: "estasi", t: "Santa Claus, in August" }
    ] },
    { id: "rea-i08", q: "Challenge: “Survive 24 hours with a guest.” Who comes in to keep {P} company?", carte: [
      { chi: "clown", faccia: "esulta", t: "A clown who laughs at everything" },
      { chi: "zia", faccia: "pensieroso", t: "An aunt who reorganizes it all" },
      { chi: "vicino", faccia: "arrabbiato", t: "A guy who whines if you breathe" },
      { chi: "bimbo", faccia: "furbo", t: "A 5-year-old with a drum" }
    ] },
    { id: "rea-i09", q: "{P} leaves the house after three months. Who's waiting outside the studio?", carte: [
      { chi: "mamma", faccia: "felice", t: "Mom, with a tray of lasagna" },
      { chi: "cugino", faccia: "estasi", t: "A fan in a custom T-shirt" },
      { chi: "presentatore", faccia: "finto", piu: { mano: "microfono" }, t: "A reporter: “Just 30 seconds!”" },
      { chi: "vigile", faccia: "indifferente", t: "A cop: “Is that your car?”" }
    ] },
    { id: "rea-i10", q: "{P} gets a surprise nomination from the person they thought was their friend. Now what?", carte: [
      { e: "😊🤐", t: "Plays it cool and smiles" },
      { e: "🎥😭", t: "Vents for an hour on the diary cam" },
      { e: "👉😤", t: "Calls them out, right at dinner" },
      { e: "📅😈", t: "Plots revenge for Saturday" }
    ] },
    { id: "rea-i11", q: "This week's challenge: 12 hours balancing on one leg. How does {P} do?", carte: [
      { e: "🦩💪", t: "Holds on: pride comes first" },
      { e: "🛏️💤", t: "Falls after two minutes, naps" },
      { e: "🧱🤫", t: "Sneakily leans on the wall" },
      { e: "📣🛋️", t: "Cheers from the couch with chips" }
    ] },
    { id: "rea-i12", q: "There's one pack of cookies left for eight contestants. What does {P} do?", carte: [
      { e: "🛏️🍪", t: "Stashes it under the bed" },
      { e: "📏🍪", t: "Divides it up with a ruler" },
      { e: "🌙🤫", t: "Eats it at night, denies it all" },
      { e: "🔨🍪", t: "Auctions it off for favors" }
    ] },
    { id: "rea-i13", q: "Production asks {P} to wake the house at 6 a.m. with a song. How do they do it?", carte: [
      { e: "🍳🎤", t: "Sings while banging a pan" },
      { e: "🤫🎶", t: "Whispers it so nobody wakes up" },
      { e: "⏰🛏️", t: "Sets an alarm and goes to bed" },
      { e: "🙅🌅", t: "Refuses: “I'm not a 6 a.m. person”" }
    ] },
    { id: "rea-i14", q: "TV airs {P}'s 3 a.m. kitchen dance. How do they react?", carte: [
      { e: "💃🏆", t: "Makes it their signature move" },
      { e: "🙅📺", t: "“That wasn't me, that's a double”" },
      { e: "🚪🙈", t: "Won't leave the bedroom all day" },
      { e: "🎵📢", t: "Asks for the right music this time" }
    ] },
    { id: "rea-i15", q: "It's an '80s party in the house, with costumes made from whatever's there. What does {P} wear?", carte: [
      { e: "🪟👗", t: "A dress made from the curtains" },
      { e: "🩳😎", t: "Sweatpants: “It's so '80s, swear”" },
      { e: "🎧👑", t: "Plays DJ, no costume needed" },
      { e: "🛏️🔟", t: "In bed by ten, party or not" }
    ] },
    { id: "rea-i16", q: "The group is plotting against the strongest player and wants {P} in. And {P}?", carte: [
      { e: "👑📋", t: "Joins and takes over the plot" },
      { e: "🏃📢", t: "Runs to warn the target" },
      { e: "👍😏", t: "Says yes, then goes rogue" },
      { e: "🙉🛋️", t: "Pretends they didn't hear" }
    ] },
    { id: "rea-i17", q: "Cooking challenge: {P} has to make a dish for the judges. What happens?", carte: [
      { e: "👵🍝", t: "Grandma's pasta recipe, and wins" },
      { e: "🔥💧", t: "Manages to burn the water" },
      { e: "👀🍳", t: "Copies the next person's plate" },
      { e: "🥄😋", t: "Lets others cook, does the tasting" }
    ] },
    { id: "rea-i18", q: "An envelope arrives: {P} can save a nominated friend or take $10,000. What's the call?", carte: [
      { e: "🛟❤️", t: "Saves the friend, no hesitation" },
      { e: "💰🙏", t: "Takes the money and says sorry" },
      { e: "🎥🤔", t: "Agonizes for an hour on camera" },
      { e: "✂️💰", t: "“Can we go half and half?”" }
    ] },
    { id: "rea-i19", q: "Production shows everyone what {P} said about them in the diary room. And {P}?", carte: [
      { e: "✂️📹", t: "“They totally edited that”" },
      { e: "🙏🙏", t: "Apologizes, one by one" },
      { e: "🔁🗣️", t: "Says it again, right to their face" },
      { e: "😂🙌", t: "Cracks up and admits everything" }
    ] },
    { id: "rea-i20", q: "The vote is clear: America loves {P}, but nobody in the house does. Now what?", carte: [
      { e: "😎🌟", t: "Just soaks up the fame" },
      { e: "🍰🙏", t: "Bakes a cake to make up for it" },
      { e: "😈📈", t: "Gets even more annoying on purpose" },
      { e: "🤔🪞", t: "Wonders what they ever did wrong" }
    ] },
    { id: "rea-i21", q: "The fight of the century breaks out over the remote. The cameras look for {P}: where are they?", carte: [
      { e: "📢😤", t: "Right in the middle, yelling most" },
      { e: "☕😌", t: "Bringing both of them chamomile" },
      { e: "🎙️⚽", t: "Calling it like a boxing match" },
      { e: "😴🚪", t: "Asleep in the other room" }
    ] },
    { id: "rea-i22", q: "There are no clocks in the house. How does {P} tell what time it is?", carte: [
      { e: "🍝⏰", t: "By hunger: it's always lunchtime" },
      { e: "🐓☀️", t: "By the sun, like a farmer" },
      { e: "📺🎤", t: "Asks the cameras" },
      { e: "😴🤷", t: "Who cares: they sleep anyway" }
    ] },
    { id: "rea-i23", q: "What face does {P} make when the host says “There's a surprise in the yard” and it's their aunt?", carte: [
      { lui: "estasi", t: "Runs out in pajamas to hug her" },
      { lui: "terrore", t: "Hides behind the couch" },
      { lui: "finto", t: "“How nice!” (It's not nice)" },
      { lui: "imbarazzo", t: "Prays she didn't bring photos" }
    ] },
    { id: "rea-i24", q: "What face does {P} make when a voice memo from Grandma plays on live TV?", carte: [
      { lui: "innamorato", t: "Blows kisses with both hands" },
      { lui: "imbarazzo", t: "Dreads it: here comes the nickname" },
      { lui: "triste", t: "Real tears, for the first time" },
      { lui: "terrore", t: "“Grandma, do NOT say that thing!”" }
    ] },
    { id: "rea-i25", q: "What face does {P} make when the host opens the envelope: “Going home tonight is…”?", carte: [
      { lui: "terrore", t: "Shakes everyone's hand, sweating" },
      { lui: "indifferente", t: "Already has a suitcase packed" },
      { lui: "pensieroso", t: "Rehearses the exit speech" },
      { lui: "furbo", t: "Already knows the result, somehow" }
    ] },
    { id: "rea-i26", q: "What face does {P} make learning this week's groceries are just rice and cauliflower?", carte: [
      { lui: "disgusto", t: "Sniffs a cauliflower, gives up" },
      { lui: "triste", t: "Writes a letter home to Mom" },
      { lui: "arrabbiato", t: "Hunger strike (until dinner)" },
      { lui: "finto", t: "“I love cauliflower,” live on air" }
    ] }
  ],
  scrivi: [
    { id: "rea-s01", q: "On the diary cam, {P} whispers: “Last night I did something terrible: ___”", riserve: ["I ate the birthday cake","I turned off everybody's alarms","I sang the anthem to the camera"] },
    { id: "rea-s02", q: "{P} on the diary cam: “If I go home, tell America that ___”", riserve: ["I made the pasta way better","I'm the one who hid the remote","the big couch is still mine"] },
    { id: "rea-s03", q: "{P} tells the camera: “My plan to win is simple: ___”", riserve: ["sleep while everyone else fights","win everyone over through the stomach","always nominate whoever snores"] },
    { id: "rea-s04", q: "On the diary cam, {P} swears: “In this house I have never ___”", riserve: ["cried, that was the onion","stolen cookies: I borrowed them","slept on the couch, I was focusing"] },
    { id: "rea-s05", q: "{P} ends the diary session with their motto: “In life, as in this house, ___”", riserve: ["you can't nominate the sleeping","last slice goes to whoever sees it","smile: you're on camera"] },
    { id: "rea-s06", q: "A dog joins the house. {P} teaches it its first command: “___”", riserve: ["Bark when the nominations come","Steal their cookies, not mine","Sit. But not on my couch"] },
    { id: "rea-s07", q: "{P} gets voted out. Last words at the front door: “___”", riserve: ["The sauce in the fridge is mine, got it","Water my little plant","It's not over: Grandma's still voting"] },
    { id: "rea-s08", q: "{P} gets only five seconds to plead for votes. What do they say?", riserve: ["Vote for me, I left the stove on","Grandma, call a hundred more times","If I go, who's doing the shopping?"] },
    { id: "rea-s09", q: "What's the first thing {P} says after setting foot in the house?", riserve: ["Where's the fridge?","The bed by the window is mine","Hi Mom! Oh, we're live"] },
    { id: "rea-s10", q: "On live TV: “{P}, what do you miss most about home?” The answer?", riserve: ["My lumpy pillow","Mom yelling “Dinner's ready!”","Wi-Fi. And also Mom"] },
    { id: "rea-s11", q: "{P}'s letter home gets edited down to a single line. Which one?", riserve: ["Don't touch anything in my room","Is the dog okay? Tell him hi","Send the sauce recipe, now"] },
    { id: "rea-s12", q: "Someone in the studio audience holds up a sign for {P}. What does it say?", riserve: ["I love you! (I'm your aunt)","It's your cousins, say hi!","Make your bed"] },
    { id: "rea-s13", q: "{P} cooks for the whole house, muttering. The show's subtitles read: “___”", riserve: ["Who used my pan? Who?","Salt… oh no, that was sugar","I'm still calling it carbonara"] },
    { id: "rea-s14", q: "{P} wins the show. First message to the friends' group chat: “___”", riserve: ["Told you: sleeping pays off","You guys voted for me? You're nuts","Pizza's on me. No rush"] },
    { id: "rea-s15", q: "The recap voice-over says: “This week, {P} ___”", riserve: ["fought the washing machine and lost","nominated the coffee maker","slept 90 hours out of 168"] },
    { id: "rea-s16", q: "Pairs challenge: {P} is tied at the wrist to someone for a week. After one day: “___”", riserve: ["Cut it. Cut everything","At least I pick what we eat","We've said it all already. Twice"] },
    { id: "rea-s17", q: "Secret nomination: {P} writes a name and a reason. “I nominate ___”", riserve: ["the fridge, always empty","whoever stole my slippers","the 7 a.m. alarm, obviously"] },
    { id: "rea-s18", q: "{P}'s first gossip magazine interview. What's the headline?", riserve: ["Me and the Couch: The True Story","Cauliflower Changed My Life","The Truth About the Remote"] }
  ],
  disegna: [
    { id: "rea-d01", q: "Draw the house couch with {P}'s spot marked off and defended", su: "scena", adesivi: "🛋️🚧🧸📺🍿" },
    { id: "rea-d02", q: "Draw the backyard after {P} rearranged it", su: "scena", adesivi: "🌻🏊⛺🦩" },
    { id: "rea-d03", q: "Draw the diary room as decorated by {P}", su: "scena", adesivi: "🕯️🍫🧻🪴" },
    { id: "rea-d04", q: "Draw {P}'s bed after the others pranked it overnight", su: "scena", adesivi: "🧻🪶🐸💦" },
    { id: "rea-d05", q: "Draw the weekly challenge {P} will never, ever pass", su: "scena", adesivi: "🧗🥚🧊⏱️" },
    { id: "rea-d06", q: "Draw the house fridge after {P}'s midnight raid", su: "scena", adesivi: "🧀🥚🍕🥫" },
    { id: "rea-d07", q: "Draw {P}'s look for the first Saturday night live show", su: "ritratto", adesivi: "✨👗🎀💎" },
    { id: "rea-d08", q: "Draw {P}'s costume for the “jungle animals” theme party", su: "ritratto", adesivi: "🦁🐒🦓🌿" },
    { id: "rea-d09", q: "Draw {P} in a superhero costume made from household stuff", su: "ritratto", adesivi: "🧺🍳🧻🥄" },
    { id: "rea-d10", q: "Draw {P} with their face painted in their fan club's colors", su: "ritratto", adesivi: "💖⭐📣" },
    { id: "rea-d11", q: "Draw {P} covered in what's left of the gelatin dive challenge", su: "ritratto", adesivi: "🍮🍓🫧" },
    { id: "rea-d12", q: "Draw {P}'s winning look for the live finale", su: "ritratto", adesivi: "🏆🕶️🎤👑" }
  ],
  chi: [
    { id: "rea-c01", q: "On a reality show, who would get everyone's nomination for finishing the last of the coffee?", titolo: "Nominated for the Coffee" },
    { id: "rea-c02", q: "Which one of us would spend all day chatting with the camera like it's their bestie?", titolo: "Camera Confidant" },
    { id: "rea-c03", q: "Who here would make a secret alliance with every single contestant the first night?", titolo: "Allies With Everyone" },
    { id: "rea-c04", q: "Which one of us would cry on the diary cam because the pasta is mushy?", titolo: "Mushy Pasta Meltdown" },
    { id: "rea-c05", q: "Who would go full Olympics in the weekly challenge just to win a pizza?", titolo: "The Pizza Olympics" },
    { id: "rea-c06", q: "Who, after getting voted out, would refuse to leave, clinging to the couch?", titolo: "Couch Cling" },
    { id: "rea-c07", q: "Which one of us would spend three months in pajamas, even on the Saturday night live show?", titolo: "Prime-Time Pajamas" },
    { id: "rea-c08", q: "Who would organize a house strike because there's no chocolate in the groceries?", titolo: "Snack Union Rep" },
    { id: "rea-c09", q: "Who would practice their surprised face in the mirror for when the surprises come?", titolo: "Rehearsed Surprise" },
    { id: "rea-c10", q: "Which one of us, fresh out of the house, would start a channel to tell “the whole truth”?", titolo: "The Untold Truth" },
    { id: "rea-c11", q: "Who would stay up whispering nomination strategies like a general at war?", titolo: "Whisper Strategist" },
    { id: "rea-c12", q: "When the food runs out, who could whip up dinner for ten from two eggs and an onion?", titolo: "Two-Egg Miracle" },
    { id: "rea-c13", q: "Who would vote to save their house enemy because “aw, poor thing misses home”?", titolo: "Softhearted Voter" },
    { id: "rea-c14", q: "Which one of us would win the show after doing absolutely nothing for three months?", titolo: "Won From the Couch" }
  ]
});

SG_CHIDINOI.posti.push({
  id: "gita", cod: "git", nome: "On the Class Trip", emoji: "🚌",
  adesivi: "🚌🎒📸🗿🏛️🧃🍫🧢📚🎟️🗺️🧸",
  entrata: [
    "Bus leaves at 6 a.m.! {P} already ate the sandwiches packed for lunch.",
    "Roll call: {P}? {P}?! Oh, still inside at the rest stop.",
    "Class trip to D.C. The teacher already knows who to keep an eye on: {P}."
  ],
  immagini: [
    { id: "git-i01", q: "Who's sharing {P}'s hotel room on the class trip?", carte: [
      { chi: "cugino", faccia: "sonno", t: "Sings all night with headphones on" },
      { chi: "scout", faccia: "felice", piu: { schiena: "zaino" }, t: "Packed a sleeping bag and compass" },
      { chi: "mago", faccia: "furbo", t: "Does card tricks until 4 a.m." },
      { chi: "supereroe", faccia: "furbo", t: "Sleeps in a cape, seriously" }
    ] },
    { id: "git-i02", q: "Who's the chaperone stuck with {P}'s class?", carte: [
      { chi: "prof", faccia: "furbo", t: "Counts heads every 5 minutes" },
      { chi: "allenatore", faccia: "esulta", piu: { collo: "fischietto" }, t: "The gym coach: we walk everywhere" },
      { chi: "nonno", faccia: "sonno", t: "Retires next month: anything goes" },
      { chi: "cantante", f: "d", faccia: "estasi", t: "Music teacher: nonstop sing-alongs" }
    ] },
    { id: "git-i03", q: "Who's driving the bus on {P}'s class trip?", carte: [
      { chi: "autista", faccia: "arrabbiato", t: "Bans chips anywhere near the seats" },
      { chi: "rockstar", faccia: "esulta", t: "Sings louder than the whole class" },
      { chi: "nonno", faccia: "pensieroso", t: "Does 40 on the interstate" },
      { chi: "cowboy", faccia: "furbo", t: "Calls the bus “my beast”" }
    ] },
    { id: "git-i04", q: "At the museum, who's giving {P}'s class the tour?", carte: [
      { chi: "prof", faccia: "pensieroso", piu: { occhiali: "tondi" }, t: "Explains every painting twice" },
      { chi: "presentatore", faccia: "felice", t: "Turns paintings into a game show" },
      { chi: "nonna", faccia: "sonno", t: "Whispers. Nobody hears a thing" },
      { chi: "influencer", faccia: "linguaccia", t: "Selfies with statues, everybody" }
    ] },
    { id: "git-i05", q: "At the hotel, who's staying in the room next to {P}'s?", carte: [
      { chi: "prof", faccia: "arrabbiato", t: "The teacher, knocking every hour" },
      { chi: "calciatore", faccia: "esulta", t: "A soccer team, singing all night" },
      { chi: "nonna", faccia: "estasi", t: "A bunch of grannies dancing" },
      { chi: "mago", faccia: "sorpreso", t: "A magician who lost his rabbit" }
    ] },
    { id: "git-i06", q: "Who sits next to {P} on the bus for the six-hour ride?", carte: [
      { chi: "cugino", faccia: "sonno", t: "Dozes off on your shoulder" },
      { chi: "dj", faccia: "esulta", t: "Brought a speaker. Uses it" },
      { chi: "prof", faccia: "indifferente", t: "The teacher. As punishment" },
      { chi: "cuoco", faccia: "felice", t: "Peels a hard-boiled egg at 7 a.m." }
    ] },
    { id: "git-i07", q: "Who's in {P}'s photo in front of the most famous monument?", carte: [
      { chi: "mago", faccia: "finto", t: "A living statue: moves for tips" },
      { chi: "bidello", faccia: "felice", t: "The janitor, here just for this" },
      { chi: "turista", faccia: "estasi", t: "A tourist squeezing into the shot" },
      { chi: "prof", faccia: "sonno", t: "The teacher, eyes shut" }
    ] },
    { id: "git-i08", q: "Rest stop, the bus leaves in 3 minutes. Who's ahead of {P} in line at the register?", carte: [
      { chi: "nonna", faccia: "felice", t: "A granny paying in nickels" },
      { chi: "cuoco", faccia: "pensieroso", t: "Orders 12 subs, one at a time" },
      { chi: "turista", faccia: "pensieroso", t: "Wants every ingredient list" },
      { chi: "prof", faccia: "indifferente", piu: { mano: "tazza" }, t: "The teacher, in no hurry at all" }
    ] },
    { id: "git-i09", q: "What's {P} secretly bringing on the class trip?", carte: [
      { e: "🍕🧊", t: "Half of last night's cold pizza" },
      { e: "🔊🎶", t: "A speaker for the hotel room" },
      { e: "🧸", t: "A stuffed animal, very well hidden" },
      { e: "📚✍️", t: "Homework to copy on the bus" }
    ] },
    { id: "git-i10", q: "In the official class photo, who ends up right behind {P}?", carte: [
      { chi: "clown", faccia: "linguaccia", t: "Sticks a tongue out on “cheese”" },
      { chi: "calciatore", faccia: "esulta", t: "Jumps right as the camera clicks" },
      { chi: "prof", faccia: "sonno", t: "The teacher, eyes closed" },
      { chi: "influencer", faccia: "innamorato", t: "Doing full duck face" }
    ] },
    { id: "git-i11", q: "The museum guide has spent an hour on one broken vase. What does {P} do?", carte: [
      { e: "📝🤓", t: "Listens and takes notes" },
      { e: "📱🪑", t: "Sits on the floor, on the phone" },
      { e: "🎭😂", t: "Does impressions of the guide" },
      { e: "🛍️🏃", t: "Sneaks off to the gift shop" }
    ] },
    { id: "git-i12", q: "2 a.m., a knock from next door: a pillow fight just broke out. What about {P}?", carte: [
      { e: "🛏️⚔️", t: "Charges in with the biggest pillow" },
      { e: "🔒😴", t: "Locks the door and sleeps" },
      { e: "🔦🏁", t: "Referees with a flashlight" },
      { e: "📞🚨", t: "Goes to get the teacher" }
    ] },
    { id: "git-i13", q: "{P} sees the Statue of Liberty for the very first time. Then what?", carte: [
      { e: "📸📸📸", t: "Two hundred photos, every angle" },
      { e: "🤏😐", t: "“I thought she'd be bigger”" },
      { e: "😶✨", t: "Just stares at her in silence" },
      { e: "🍕❓", t: "Asks where we're eating" }
    ] },
    { id: "git-i14", q: "The bus sits in highway traffic for two hours. How does {P} pass the time?", carte: [
      { e: "🎤❓", t: "Makes up a quiz and hosts it" },
      { e: "😮💤", t: "Sleeps with mouth wide open" },
      { e: "🍫⏱️", t: "Snacks all gone in ten minutes" },
      { e: "🃏💺", t: "Cards on the seat with friends" }
    ] },
    { id: "git-i15", q: "Dinner on the trip is a whole fish, head and all. What does {P} do?", carte: [
      { e: "🐟😋", t: "Eats everything, head included" },
      { e: "🧻🍞", t: "Napkin over it, just eats bread" },
      { e: "🐟🗣️", t: "Makes it talk like a puppet" },
      { e: "🔄🍽️", t: "Swaps plates with the neighbor" }
    ] },
    { id: "git-i16", q: "At the hotel, {P}'s room has four beds for six kids. What does {P} do?", carte: [
      { e: "🛁😴", t: "Sleeps in the bathtub, happy" },
      { e: "🪑🪑", t: "Two chairs, one pillow, done" },
      { e: "🧸🛏️", t: "Splits a bed, teddy in the middle" },
      { e: "🛎️😤", t: "Marches to the front desk" }
    ] },
    { id: "git-i17", q: "At the museum, {P} brushes a statue and the alarm goes off. Now what?", carte: [
      { e: "🚶👥", t: "Blends into another school's group" },
      { e: "🙏🏛️", t: "Apologizes to the entire museum" },
      { e: "🗿🧍", t: "Strikes a pose: now a statue too" },
      { e: "📱🚨", t: "Films the alarm going off" }
    ] },
    { id: "git-i18", q: "Class trip to New York, and the teacher says “Pizza only at dinner.” What's {P} eating for lunch?", carte: [
      { e: "🥪😇", t: "The sandwich from home" },
      { e: "🍕🏃", t: "Runs off for a dollar slice" },
      { e: "📝✊", t: "Starts a petition for pizza" },
      { e: "🍕👀", t: "Steals a bite of teacher's pizza" }
    ] },
    { id: "git-i19", q: "3 a.m.: the teacher walks into {P}'s room and finds half the class in the closet. What does {P} do?", carte: [
      { e: "📚😇", t: "“We were just studying history”" },
      { e: "🦸🙋", t: "Takes all the blame" },
      { e: "😴👁️", t: "Fakes sleep, snoring loudly" },
      { e: "👉🚪", t: "Blames the room next door" }
    ] },
    { id: "git-i20", q: "“Who stuck gum on the driver's seat?” It was {P}. Now what?", carte: [
      { e: "🙋", t: "Raises a hand right away" },
      { e: "🎶🪟", t: "Whistles, looking out the window" },
      { e: "👉😴", t: "Blames a kid who's asleep" },
      { e: "🖼️🎨", t: "“It's modern art”" }
    ] },
    { id: "git-i21", q: "The teacher dozes off on the bus, snoring into the live mic. What does {P} do?", carte: [
      { e: "📱📤", t: "Records it for the whole school" },
      { e: "🤫🎤", t: "Gently switches off the mic" },
      { e: "🎶👥", t: "Leads a choir over the snoring" },
      { e: "⏰❓", t: "Wakes them up: “Are we there yet?”" }
    ] },
    { id: "git-i22", q: "What does {P} buy at the museum gift shop?", carte: [
      { e: "✏️", t: "A giant pencil, never to be used" },
      { e: "🦕", t: "A rubber dinosaur" },
      { e: "📚💸", t: "The $40 coffee table book" },
      { e: "🧲🖼️", t: "A fridge magnet of that painting" }
    ] },
    { id: "git-i23", q: "What face does {P} make when the teacher says: “Up at 5 tomorrow to watch sunrise over the ruins”?", carte: [
      { lui: "sonno", t: "Goes, but sleeps standing up" },
      { lui: "arrabbiato", t: "Starts a revolt" },
      { lui: "esulta", t: "Sets three alarms, just in case" },
      { lui: "finto", t: "“Can't wait!” And goes back to bed" }
    ] },
    { id: "git-i24", q: "What face does {P} make opening the bag lunch and finding an egg salad and onion sandwich?", carte: [
      { lui: "estasi", t: "Inhales it on the bus at 8 a.m." },
      { lui: "disgusto", t: "Trades it for the first snack cake" },
      { lui: "imbarazzo", t: "Opens it and stinks up the bus" },
      { lui: "indifferente", t: "Hungry is hungry" }
    ] },
    { id: "git-i25", q: "What face does {P} make when the bus driver plays the same song for the fourth time?", carte: [
      { lui: "sonno", t: "Out cold by the third chorus" },
      { lui: "arrabbiato", t: "Wants to confiscate the radio" },
      { lui: "esulta", t: "Knows every word, sings it all" },
      { lui: "linguaccia", t: "Stands on the seat and dances" }
    ] },
    { id: "git-i26", q: "What face does {P} make when Mom is waiting with a giant sign, in front of the whole class?", carte: [
      { lui: "imbarazzo", t: "Pretends not to know her" },
      { lui: "esulta", t: "Runs over for a huge hug" },
      { lui: "terrore", t: "Hides behind the bus" },
      { lui: "finto", t: "A tiny one-finger wave from afar" }
    ] },
    { id: "git-i27", q: "What face does {P} make when the teacher announces: “Tomorrow, a museum, then a museum, then a museum”?", carte: [
      { lui: "triste", t: "“Mom, come pick me up”" },
      { lui: "estasi", t: "Loves museums. Truly" },
      { lui: "sonno", t: "Dreaming of those museum benches" },
      { lui: "furbo", t: "Knows where every museum café is" }
    ] }
  ],
  scrivi: [
    { id: "git-s01", q: "Last night: {P} writes in the class journal, “On this trip I learned that ___”", riserve: ["the teacher snores in D minor","statues don't want hugs","one sandwich can last three days"] },
    { id: "git-s02", q: "{P} leaves a note on the teacher's pillow. What does it say?", riserve: ["Wake-up call at 10, thanks","See you at breakfast. Maybe.","Toothpaste? Never heard of it"] },
    { id: "git-s03", q: "The museum guide asks, “Any questions?” {P}'s hand shoots up: “___”", riserve: ["What floor is the snack bar on?","Did somebody break this statue?","Can we touch? Not even one finger?"] },
    { id: "git-s04", q: "On the rooming form, under “special requests,” {P} writes: “___”", riserve: ["No feet anywhere near my pillow","Bed by the bathroom and mini-fridge","Snorers sleep in the hallway"] },
    { id: "git-s05", q: "Note from the teacher's trip report: “During the tour, {P} ___”", riserve: ["mistook a statue for the teacher","tried to adopt a pigeon","finished lunch at 8:15"] },
    { id: "git-s06", q: "Everyone gets a caption under the class photo. {P}'s says: “___”", riserve: ["Present in photo only","Blinked here too","Teacher still has no idea"] },
    { id: "git-s07", q: "{P}'s essay about the class trip is titled: “___”", riserve: ["Washington Through a Bus Window","Six Sandwiches and One Lincoln","How I Survived Room 12"] },
    { id: "git-s08", q: "The museum lets {P} record the audio guide. What does it say?", riserve: ["This painting is old. The end.","Snacks on the right, restroom left","Don't touch anything. I already did"] },
    { id: "git-s09", q: "On the last night, {P}'s thank-you speech to the teacher begins: “___”", riserve: ["Dear teacher, sorry about the bus","You're like a dad to us: you snore","Thanks for not losing all of us"] },
    { id: "git-s10", q: "At dinner on the trip, {P} does an impression of the teacher. The catchphrase: “___”", riserve: ["People, this is not a vacation","Who touched the painting?","Head count: 23… 22… 24"] },
    { id: "git-s11", q: "In the middle of the night, {P} calls the front desk: “Hello, ___”", riserve: ["there's a teacher in our hallway","can we get breakfast right now?","the top bunk is moving"] },
    { id: "git-s12", q: "{P} hides a little note in the roommate's suitcase: “___”", riserve: ["I ate your cookies","I took your socks, bye","Check under the bed. Boo!"] },
    { id: "git-s13", q: "{P} tries to talk the teacher into a rest stop: “Please, ___”", riserve: ["it's an emergency: they have snacks","it's for the driver, he looks tired","pull over or I sing for three hours"] },
    { id: "git-s14", q: "Inside the backpack, {P} finds a note from Mom: “___”", riserve: ["Clean underwear. Every day. I mean it","If you get lost, find the food court","That sandwich is for lunch, not 8 a.m"] },
    { id: "git-s15", q: "On the end-of-trip survey, {P} grades the teacher. What grade, and why?", riserve: ["B: only lost us twice","C minus: too many museums","A plus: paid for the pizza"] },
    { id: "git-s16", q: "Trip's over: {P}'s last message to the class group chat. What does it say?", riserve: ["Who has my toothbrush?","Again tomorrow, minus the museums","The teacher already texted my mom"] },
    { id: "git-s17", q: "The teacher gives {P} one official job for the whole trip. What is it?", riserve: ["Head of head counts","Keeper of the sandwiches","Bus bathroom security"], voto: "lui" }
  ],
  disegna: [
    { id: "git-d01", q: "Draw the class photo with {P} ruining the shot", su: "scena", adesivi: "🙃🐰🤳🤧" },
    { id: "git-d02", q: "Draw {P}'s hotel room at 3 a.m. on the last night", su: "scena", adesivi: "🛏️🍕🔦🧦" },
    { id: "git-d03", q: "Draw the teachers' room the way {P} imagines it", su: "scena", adesivi: "🛏️📚☕🎻🧦" },
    { id: "git-d04", q: "Draw the famous monument the way {P} remembers it", su: "scena", adesivi: "🗼🏰🍕🦖" },
    { id: "git-d05", q: "Draw {P}'s secret map for escaping the museum to the café", su: "scena", adesivi: "☕🥐🚩❌" },
    { id: "git-d06", q: "Draw the class trip bus after {P} decorated it for the ride home", su: "scena", adesivi: "🎈🏁🎶🦖" },
    { id: "git-d07", q: "Draw a tourist look on {P}: bucket hat, fanny pack, and map", su: "ritratto", adesivi: "👝🗺️📸🕶️" },
    { id: "git-d08", q: "Draw a tour guide outfit on {P}, with a little flag and a microphone", su: "ritratto", adesivi: "🚩🎤🧢🗺️" },
    { id: "git-d09", q: "Draw the marker pranks on {P} from the last night in the room", su: "ritratto", adesivi: "🖊️😴⭐" },
    { id: "git-d10", q: "Draw {P} in the gladiator helmet and cape from the museum gift shop", su: "ritratto", adesivi: "⚔️🛡️🏛️" },
    { id: "git-d11", q: "Draw {P} disguised as a Greek statue to hide from the teacher", su: "ritratto", adesivi: "🏛️🍇🌿🏺" },
    { id: "git-d12", q: "Draw {P} disguised as a teacher to sneak out of the hotel at night", su: "ritratto", adesivi: "👓📚🥸☕" }
  ],
  chi: [
    { id: "git-c01", q: "Who here would claim the back of the bus and start the chants within two minutes?", titolo: "Boss of the Back Row" },
    { id: "git-c02", q: "Which one of us would blow all their trip money in New York on day one, on magnets and foam crowns?", titolo: "Broke by Day One" },
    { id: "git-c03", q: "Who would ask the museum guide questions so weird the guide has a meltdown?", titolo: "A Tour Guide's Nightmare" },
    { id: "git-c04", q: "Which one of us would fall asleep standing up in front of the museum's most famous painting?", titolo: "Masterpiece Napper" },
    { id: "git-c05", q: "Who would tell scary stories in the hotel room until 4 a.m. and then be too scared to sleep?", titolo: "4 A.M. Ghost Stories" },
    { id: "git-c06", q: "Which one of us would vanish in the museum and turn up an hour later at the café, eating a muffin?", titolo: "Found at the Café" },
    { id: "git-c07", q: "Who would get their air horn confiscated by the teacher ten minutes into the bus ride?", titolo: "Confiscated Air Horn" },
    { id: "git-c08", q: "Which one of us would get caught in the hotel hallway at 2 a.m. holding a bag of chips?", titolo: "Busted With the Chips" },
    { id: "git-c09", q: "Who here would call Mom three times a day from the trip just to report what they ate?", titolo: "Live Updates for Mom" },
    { id: "git-c10", q: "Who would take fifty photos “pinching” the top of the Washington Monument until one is perfect?", titolo: "Monument Pincher" },
    { id: "git-c11", q: "Which one of us would somehow end up leading a group of retired tourists around?", titolo: "Accidental Tour Guide" },
    { id: "git-c12", q: "If the bus broke down in the middle of nowhere, who would throw a picnic with the leftover food?", titolo: "Emergency Picnic Planner" },
    { id: "git-c14", q: "Which one of us would comfort a homesick roommate on the very first night of the trip?", titolo: "Official Roommate Hugger" }
  ]
});

SG_CHIDINOI.posti.push({
  id: "spiaggia", cod: "spi", nome: "Packed Beach on July 4th", emoji: "🏖️",
  adesivi: "⛱️🩴🕶️🧴🍉🏐🦀🐚🪣🌊🍦🩱",
  entrata: [
    "July 4th, 100 degrees, zero space. {P} brought an umbrella from home.",
    "The shoreline's packed like a concert. Here comes {P} with a cooler.",
    "The lifeguard's whistled three times. Nobody knows why, but he's staring at {P}."
  ],
  immagini: [
    { id: "spi-i01", q: "Who's the lifeguard at {P}'s beach?", carte: [
      { chi: "bagnino", faccia: "sonno", t: "Asleep in the tower by 11 a.m." },
      { chi: "bagnino", faccia: "esulta", piu: { collo: "fischietto" }, t: "Never turns the megaphone off" },
      { chi: "allenatore", faccia: "arrabbiato", t: "Mandatory stretching at 9, people" },
      { chi: "nonno", faccia: "felice", piu: { cappello: "paglia" }, t: "On duty since 1974: knows all" }
    ] },
    { id: "spi-i02", q: "Who walks past {P}'s umbrella every ten minutes?", carte: [
      { chi: "contadino", faccia: "esulta", t: "“WATERMELOOON!” Three hours now" },
      { chi: "cuoco", faccia: "felice", t: "Hot fresh donuts at 2 p.m." },
      { chi: "animatore", faccia: "estasi", piu: { collo: "fischietto" }, t: "Wants everyone playing cornhole" },
      { chi: "clown", faccia: "furbo", piu: { mano: "palloncino" }, t: "Shark-shaped balloons" }
    ] },
    { id: "spi-i03", q: "Who interrupts {P}'s nap under the umbrella?", carte: [
      { chi: "bimbo", faccia: "furbo", t: "A kid with an icy cold bucket" },
      { chi: "nonna", faccia: "felice", t: "“The baked ziti's ready!”" },
      { chi: "dj", faccia: "esulta", t: "The speaker one umbrella over" },
      { chi: "pescatore", faccia: "estasi", t: "A guy showing everyone his octopus" }
    ] },
    { id: "spi-i04", q: "At the July 4th bonfire, who sits down next to {P}?", carte: [
      { chi: "rockstar", faccia: "estasi", t: "Knows three chords. Three hours in" },
      { chi: "nonno", faccia: "pensieroso", t: "Tells shark stories in the dark" },
      { chi: "scout", faccia: "felice", t: "Starts the fire with two rocks" },
      { chi: "cuoco", faccia: "furbo", t: "Roasts hot dogs and marshmallows" }
    ] },
    { id: "spi-i05", q: "Which beach neighbor has fate assigned to {P}?", carte: [
      { chi: "nonno", faccia: "felice", piu: { mano: "libro" }, t: "Replays a card game from 1978" },
      { chi: "bimbo", faccia: "furbo", piu: { mano: "gelato" }, t: "Fills your flip-flops with sand" },
      { chi: "influencer", faccia: "innamorato", t: "Six hours into a livestream" },
      { chi: "vicino", faccia: "arrabbiato", piu: { cappello: "paglia" }, t: "Moves their umbrella nonstop" }
    ] },
    { id: "spi-i06", q: "Cliff diving contest off the rocks: who beats {P}?", carte: [
      { chi: "bimbo", faccia: "esulta", t: "A six-year-old's cannonball" },
      { chi: "nonna", faccia: "indifferente", piu: { cappello: "fiori" }, t: "A granny's perfect pencil dive" },
      { chi: "supereroe", faccia: "furbo", t: "A guy in a cape, for the drama" },
      { chi: "pirata", faccia: "linguaccia", t: "A pirate, off a paddle boat" }
    ] },
    { id: "spi-i07", q: "Who's feeding {P} the big July 4th lunch under the umbrella?", carte: [
      { chi: "zia", faccia: "estasi", t: "An aunt with lasagna for 30" },
      { chi: "nonno", faccia: "furbo", t: "Grandpa: melon chilled in the surf" },
      { chi: "papa", faccia: "felice", t: "Dad: bologna sandwiches, period" },
      { chi: "cuoco", faccia: "esulta", t: "The neighbor: 18 pounds of BBQ" }
    ] },
    { id: "spi-i08", q: "{P} swims past the buoys. Who notices first?", carte: [
      { chi: "bagnino", faccia: "arrabbiato", piu: { collo: "fischietto" }, t: "The lifeguard: stadium-loud blast" },
      { chi: "pescatore", faccia: "arrabbiato", t: "A fisherman: “Shh! My fish!”" },
      { chi: "capitano", faccia: "sorpreso", t: "The ferry captain" },
      { chi: "bimbo", faccia: "linguaccia", t: "A kid who's even farther out" }
    ] },
    { id: "spi-i09", q: "Who's teaching {P} to surf (or at least to try)?", carte: [
      { chi: "bagnino", faccia: "furbo", t: "Shows it once. Then goes to lunch" },
      { chi: "nonno", faccia: "estasi", t: "Surfed back in '70, or so he says" },
      { chi: "bimbo", faccia: "indifferente", t: "An 8-year-old, already a champ" },
      { chi: "influencer", faccia: "linguaccia", piu: { mano: "telefono" }, t: "Films every single wipeout" }
    ] },
    { id: "spi-i10", q: "It's July 4th and there's not one free spot for an umbrella. What does {P} do?", carte: [
      { e: "🤝⛱️", t: "Squeezes in between two families" },
      { e: "🦎🪨", t: "Lies on the rocks like a lizard" },
      { e: "🏠🙄", t: "Goes home: too much beach" },
      { e: "🗣️⛱️", t: "Sweet-talks the lifeguard for room" }
    ] },
    { id: "spi-i11", q: "The neighbor kids' ball lands in {P}'s lunch for the third time. What about {P}?", carte: [
      { e: "⚽😄", t: "Joins the game" },
      { e: "🔒⚽", t: "Holds the ball hostage till sunset" },
      { e: "📢🛟", t: "Goes to get the lifeguard" },
      { e: "🧺🚶", t: "Relocates and eats in peace" }
    ] },
    { id: "spi-i12", q: "{P} wades in and feels something slimy underfoot. What happens?", carte: [
      { e: "🦶💨", t: "Tiptoes out at top speed" },
      { e: "😱🪼", t: "Screams “Jellyfish!” Ocean empties" },
      { e: "😂🌿", t: "Laughs: it's probably seaweed" },
      { e: "🤿👀", t: "Dives down to see what it is" }
    ] },
    { id: "spi-i13", q: "The sunscreen's gone and there's half a day of sun left. What does {P} do?", carte: [
      { e: "🌯🏖️", t: "Rolls up in a beach towel" },
      { e: "🙏🧴", t: "Begs some off the next umbrella" },
      { e: "😎🔥", t: "“I don't burn anyway”" },
      { e: "⛱️🌑", t: "Stays in the shade until dark" }
    ] },
    { id: "spi-i14", q: "After a swim, {P} realizes the car keys are lost somewhere in the sand. Now what?", carte: [
      { e: "🖐️⏳", t: "Sifts the beach for hours" },
      { e: "📢🚨", t: "Puts the whole beach on high alert" },
      { e: "📞🔑", t: "Calls someone to bring the spare" },
      { e: "😌🌅", t: "Tomorrow's problem. Today: beach" }
    ] },
    { id: "spi-i15", q: "{P}'s flip-flop breaks 300 yards from the car, on scorching sand. How does {P} get there?", carte: [
      { e: "🔥🦘", t: "Hopping: “Ow! Ow! Ow!”" },
      { e: "🧺👣", t: "Towel to towel to towel" },
      { e: "🛍️🦶", t: "Grocery bags tied over both feet" },
      { e: "🚶😐", t: "Strolls: feels nothing at all" }
    ] },
    { id: "spi-i16", q: "{P} borrows the neighbor kids' inflatable raft and pops it on a rock. What happens?", carte: [
      { e: "🛒🛟", t: "Confesses and buys a new one" },
      { e: "🍦🎁", t: "Returns it limp, with ice cream" },
      { e: "🦀👉", t: "Blames a crab" },
      { e: "🩹🙏", t: "Patches it with a Band-Aid" }
    ] },
    { id: "spi-i17", q: "Friends toss {P} in the ocean fully dressed, phone still in pocket. How does {P} take it?", carte: [
      { e: "😂📱", t: "Laughs: it was an old phone" },
      { e: "🤐🌅", t: "Silent treatment till sunset" },
      { e: "🍚🙏", t: "Phone in rice, hands in prayer" },
      { e: "🌊😈", t: "Drags in the first one who laughs" }
    ] },
    { id: "spi-i18", q: "The lifeguard goes to lunch and leaves {P} the tower and whistle for half an hour. What does {P} do?", carte: [
      { e: "📯😤", t: "Whistles at all, seagulls included" },
      { e: "👑🪑", t: "Sits up there like it's a throne" },
      { e: "🚫🌊", t: "Orders everybody out of the water" },
      { e: "🙅😰", t: "Hands it back: way too stressful" }
    ] },
    { id: "spi-i19", q: "The next umbrella over offers {P} a whole watermelon for doing their line dance. What about {P}?", carte: [
      { e: "💃🍉", t: "Dances and demands an encore" },
      { e: "🙅🍉", t: "“No dancing. Not even for melon”" },
      { e: "👉🕺", t: "Sends a friend instead" },
      { e: "🤪💃", t: "Dances terribly, on purpose" }
    ] },
    { id: "spi-i20", q: "The current is slowly carrying {P}'s paddle boat out to sea. What does {P} do?", carte: [
      { e: "🚲💦", t: "Pedals like mad for shore" },
      { e: "😎🛟", t: "Kicks back and waits for rescue" },
      { e: "🏊💪", t: "Jumps in and swims back" },
      { e: "📱🌊", t: "Posts a video: “Cuba, here I come”" }
    ] },
    { id: "spi-i21", q: "One umbrella over, in a swimsuit: the strictest teacher from {P}'s middle school. What does {P} do?", carte: [
      { e: "👋😊", t: "Says hi like it's no big deal" },
      { e: "🏖️🙈", t: "Dives under the sand" },
      { e: "🙏📝", t: "Apologizes for copying homework" },
      { e: "🫡", t: "Snaps to attention" }
    ] },
    { id: "spi-i23", q: "What face does {P} make when a just-bought ice cream cone lands in the sand?", carte: [
      { lui: "triste", t: "Stares at it for a full minute" },
      { lui: "arrabbiato", t: "Wants to sue the sand" },
      { lui: "indifferente", t: "Picks it up and blows on it" },
      { lui: "linguaccia", t: "Licks whatever's left on the cone" }
    ] },
    { id: "spi-i24", q: "What face does {P} make on finding out that towel is sitting on an anthill?", carte: [
      { lui: "terrore", t: "Does the ant dance for an hour" },
      { lui: "disgusto", t: "Trashes the towel. No, burns it" },
      { lui: "sorpreso", t: "Surrenders the sandwich too" },
      { lui: "indifferente", t: "Says hi and lies back down" }
    ] },
    { id: "spi-i25", q: "What face does {P} make when the lifeguard announces: “Red flag, no swimming today”?", carte: [
      { lui: "triste", t: "Gazes at the ocean and sighs" },
      { lui: "arrabbiato", t: "Argues with the lifeguard an hour" },
      { lui: "esulta", t: "Finally: a nap-only day" },
      { lui: "sonno", t: "“Wasn't gonna get wet anyway”" }
    ] },
    { id: "spi-i26", q: "A friend asks, “You were bringing lunch, right?” What face does {P} make?", carte: [
      { lui: "terrore", t: "“Lunch? What lunch?”" },
      { lui: "furbo", t: "Has a plan: the neighbors' cooler" },
      { lui: "triste", t: "Hungry. Just so hungry" },
      { lui: "indifferente", t: "Already ate it at 10" }
    ] }
  ],
  scrivi: [
    { id: "spi-s01", q: "In the wet sand, {P} writes in giant letters: “___”", riserve: ["My towel used to be here","SOS: OUT OF SUNSCREEN","Lifeguard, I love you"] },
    { id: "spi-s02", q: "{P} tries floating on their back. One minute later, {P} announces: “___”", riserve: ["A fish gave me a dirty look","I'm near Cuba, come get me","I've nailed the sinking part"] },
    { id: "spi-s03", q: "{P} picks the wrong umbrella and stretches out on a stranger's chair. {P} tells the owner: “___”", riserve: ["I was keeping it warm for you","Nice chair. How much you want?","Sorry, they all look the same"] },
    { id: "spi-s04", q: "{P} writes the song of the summer. The chorus goes: “___”", riserve: ["Sand in my swimsuit, oh oh oh","Umbrella, baby, don't you blow away","Watermelon, you're my only one"] },
    { id: "spi-s05", q: "{P} spends a day as a beach vendor. What's the sales pitch?", riserve: ["Cold drinks, free advice!","Shade for rent, five minutes!","Melted ice cream, half off!"] },
    { id: "spi-s06", q: "{P}'s excuse for not going in the water: “___”", riserve: ["I just put on sunscreen","There's a crab watching me","The water's way too wet today"] },
    { id: "spi-s07", q: "{P} makes the packing list for the beach on July 4th. The last item is: “___”", riserve: ["Grandma, plus her chair","a backup plan: the mall","patience for parking"] },
    { id: "spi-s08", q: "The lifeguard grabs the megaphone and yells at {P}: “___”", riserve: ["Get off other people's paddle boats!","You left Grandma at the umbrella!","Buoys are not diving boards!"] },
    { id: "spi-s09", q: "At sunset the whole beach applauds the sun going down. {P}, though, yells: “___”", riserve: ["Encore! Encore!","Same time tomorrow, don't be late","Yesterday's was better"] },
    { id: "spi-s10", q: "The beach ice cream stand creates a flavor in {P}'s honor. What's it called?", riserve: ["Coconut Sunscreen Swirl","Watermelon Sand Crunch","Warm Potato Salad"] },
    { id: "spi-s11", q: "The biggest wave of the day flattens {P}. First words on coming up for air?", riserve: ["I lost a flip-flop and my dignity","Again! Do it again!","Did the sandwich make it?"] },
    { id: "spi-s12", q: "{P} dozes off in the sun, and friends write on {P}'s back in sunscreen: “___”", riserve: ["Flip in one hour","Do not disturb: still cooking","Property of the lifeguard"] },
    { id: "spi-s13", q: "{P} adopts a crab for the afternoon. What's its name?", riserve: ["Pinchy the Second","The Accountant","Uncle Clawrence"] },
    { id: "spi-s14", q: "It's 7 p.m., everyone's packing up, and {P} says: “___”", riserve: ["Five more minutes, I swear","Right now is the best swim time","Has anyone seen my car?"], voto: "lui" },
    { id: "spi-s15", q: "{P} shakes a towel into the wind and sandblasts the family next door. The apology: “___”", riserve: ["That's gourmet sand, my treat","Now you're exfoliated, too","The wind did it all by itself"] },
    { id: "spi-s16", q: "{P} does a crossword under the umbrella. For 12 Across, {P} writes: “___”", riserve: ["WATERMELON (it sort of fit)","DUNNO, five letters","the lifeguard's name"] },
    { id: "spi-s17", q: "{P} takes a midnight swim and texts the group chat: “___”", riserve: ["Get here, the ocean's all mine","Water's warm. But there's something","Lost my flip-flops, bring a light"] }
  ],
  disegna: [
    { id: "spi-d01", q: "Draw {P}'s tan lines from the sunglasses and watch", su: "ritratto", adesivi: "⌚👓☀️" },
    { id: "spi-d02", q: "Draw {P}'s swim cap, arm floaties, and everything else it takes to get in", su: "ritratto", adesivi: "🦆🛟🥽🧴" },
    { id: "spi-d03", q: "Draw {P} with a red nose, sunscreen stripes, and a straw hat", su: "ritratto", adesivi: "👒🔴🤍" },
    { id: "spi-d04", q: "Draw the lifeguard look on {P}: whistle, life ring, and megaphone", su: "ritratto", adesivi: "🛟📢🚩" },
    { id: "spi-d05", q: "Draw {P}'s cures for 100-degree heat: newspaper hat and more", su: "ritratto", adesivi: "📰🧊🍉💦" },
    { id: "spi-d06", q: "Draw sand, seaweed, and a bucket on {P}'s head after the biggest wave", su: "ritratto", adesivi: "🌿🐟⭐" },
    { id: "spi-d07", q: "Draw {P}'s beach umbrella, fully equipped to stay from 6 a.m. to 8 p.m.", su: "scena", adesivi: "🧊📺🛋️🍝" },
    { id: "spi-d08", q: "Draw the beach shower after {P}'s been in it for 30 minutes: who's in line?", su: "scena", adesivi: "🚿🧴⏳🧽😤" },
    { id: "spi-d09", q: "Draw the ocean on July 4th, as seen from {P}'s umbrella", su: "scena", adesivi: "🦩🛟🚤🐬" },
    { id: "spi-d10", q: "Draw the lunch {P} pulls out of the cooler", su: "scena", adesivi: "🍝🥘🍗🥖" },
    { id: "spi-d11", q: "Draw the pool float of {P}'s dreams", su: "scena", adesivi: "🦄🦩🍩🐊" },
    { id: "spi-d12", q: "Draw what {P} sees when the diving mask goes underwater", su: "scena", adesivi: "🐠🐙🦑👟" }
  ],
  chi: [
    { id: "spi-c01", q: "Who here would get to the beach at 6 a.m. just to claim a front-row spot with a towel?", titolo: "Dawn Patrol" },
    { id: "spi-c02", q: "Which one of us would haul a still-warm baked ziti to the beach in the family casserole dish?", titolo: "Beach Casserole Hero" },
    { id: "spi-c03", q: "Who would time the full 30 minutes after eating with a stopwatch before going back in the water?", titolo: "Stopwatch Swimmer" },
    { id: "spi-c04", q: "Who here would play paddleball right at the water's edge, where everybody has to walk?", titolo: "Paddleball in Traffic" },
    { id: "spi-c05", q: "Which one of us would spend July 4th on the beach blasting the ballgame on a radio?", titolo: "Voice of the Ballgame" },
    { id: "spi-c06", q: "Who would fall asleep reading under the umbrella and wake up with a book-shaped tan line?", titolo: "Paperback Tan Line" },
    { id: "spi-c07", q: "Who here would build a giant sandcastle and then pick a fight with the waves wrecking it?", titolo: "Castle vs. Ocean" },
    { id: "spi-c08", q: "Which one of us would get buried in sand up to the neck and then be unable to get out?", titolo: "Human Sand Statue" },
    { id: "spi-c09", q: "Who here would have the guts to nail the lifeguard with a water balloon on July 4th?", titolo: "Water Balloon Ace" },
    { id: "spi-c10", q: "Who would inch into the water yelling “it's freezing!” in the middle of August?", titolo: "One Inch at a Time" },
    { id: "spi-c11", q: "In beach soccer with flip-flops for goalposts, who'd scoot them closer while playing goalie?", titolo: "The Moving Goalposts" },
    { id: "spi-c12", q: "If a dolphin swam up close to shore, who would name it on the spot and make friends?", titolo: "Dolphin Godparent" },
    { id: "spi-c13", q: "Which one of us would befriend the whole family next door and end up eating lunch with them?", titolo: "Honorary Beach Cousin" },
    { id: "spi-c14", q: "Who would swim against the waves to rescue the little kids' ball?", titolo: "Beach Ball Rescue Squad" }
  ]
});

SG_CHIDINOI.posti.push({
  id: "appuntamento", cod: "app", nome: "On a First Date", emoji: "💘",
  adesivi: "🌹🕯️🍝💌🎻🍰🕶️👔🎀💐🍫📱",
  entrata: [
    "Table for two, candle lit. {P} showed up half an hour early.",
    "Here comes the violinist. {P} has been reading the same menu for ten minutes.",
    "{P}'s first date with someone new. The waiter has already figured it all out."
  ],
  immagini: [
    { id: "app-i01", q: "Who's the waiter at {P}'s table?", carte: [
      { chi: "cameriere", faccia: "furbo", t: "Just stands there, hearing it all" },
      { chi: "cantante", faccia: "estasi", t: "Sings while pouring the water" },
      { chi: "mago", faccia: "linguaccia", t: "Makes the bread disappear" },
      { chi: "nonno", faccia: "pensieroso", t: "“In my day, people danced”" }
    ] },
    { id: "app-i02", q: "Who's at the next table, spying on {P}'s first date?", carte: [
      { chi: "zia", faccia: "furbo", t: "An aunt, taking notes" },
      { chi: "vicino", faccia: "sorpreso", t: "A neighbor who'll tell everyone" },
      { chi: "influencer", f: "d", faccia: "innamorato", piu: { mano: "telefono" }, t: "A woman livestreaming her dinner" },
      { chi: "prof", faccia: "indifferente", t: "Math teacher, checking the bill" }
    ] },
    { id: "app-i03", q: "Who shows up to play at {P}'s table to “set the mood”?", carte: [
      { chi: "rockstar", faccia: "esulta", piu: { schiena: "chitarra" }, t: "Electric guitar, full blast" },
      { chi: "cantante", faccia: "triste", t: "Only sings breakup songs" },
      { chi: "nonno", faccia: "felice", t: "A grandpa with an accordion" },
      { chi: "dj", faccia: "furbo", t: "A DJ with a speaker on a cart" }
    ] },
    { id: "app-i04", q: "Who stops {P} at the restaurant door?", carte: [
      { chi: "buttafuori", faccia: "indifferente", t: "“No tie? No entry”" },
      { chi: "cameriere", faccia: "sorpreso", t: "“That reservation was yesterday”" },
      { chi: "vigile", faccia: "arrabbiato", t: "A cop writing a parking ticket" },
      { chi: "nonna", faccia: "estasi", t: "Grandma, who just happened by" }
    ] },
    { id: "app-i05", q: "Who drives {P} home after the date?", carte: [
      { chi: "autista", faccia: "felice", t: "A cabbie who takes the long way" },
      { chi: "papa", faccia: "sonno", t: "Dad, who was waiting outside" },
      { chi: "cugino", faccia: "esulta", t: "A cousin, leaning on the horn" },
      { e: "🚌💨", t: "The last bus, caught just in time" }
    ] },
    { id: "app-i06", q: "Someone at the restaurant recognizes {P} and comes over to say hi. Who is it?", carte: [
      { chi: "cuoco", faccia: "felice", t: "The chef: “The usual? Carbonara?”" },
      { chi: "prof", f: "d", faccia: "sorpreso", t: "Old teacher: “Homework done?”" },
      { chi: "bimbo", faccia: "linguaccia", t: "Little cousin: “I'm telling!”" },
      { chi: "corriere", faccia: "felice", t: "Delivery guy: “See you tomorrow!”" }
    ] },
    { id: "app-i07", q: "Before the date, {P} asks for advice. From whom?", carte: [
      { chi: "nonno", faccia: "felice", piu: { mano: "fiore" }, t: "Grandpa: “Always bring flowers”" },
      { chi: "influencer", faccia: "furbo", t: "An influencer: “Make 'em wait”" },
      { chi: "mago", faccia: "pensieroso", t: "A magician: do the coin trick" },
      { chi: "zia", faccia: "esulta", t: "Auntie: “Bring up marriage early”" }
    ] },
    { id: "app-i08", q: "{P} finds out the date has an unusual job. What is it?", carte: [
      { chi: "clown", faccia: "esulta", t: "Party clown, still in character" },
      { chi: "capitano", faccia: "pensieroso", t: "Sea captain: only talks waves" },
      { chi: "giudice", faccia: "arrabbiato", t: "Pie contest judge: scores it all" },
      { chi: "vigile", faccia: "furbo", t: "Meter cop: ticketed the whole lot" }
    ] },
    { id: "app-i09", q: "On the after-dinner stroll, who does {P} run into?", carte: [
      { chi: "vicino", faccia: "sonno", piu: { animale: "cane" }, t: "The neighbor in PJs, with the dog" },
      { chi: "zio", faccia: "furbo", t: "An uncle: “And who's this, huh?”" },
      { chi: "cugino", faccia: "felice", t: "A cousin who tags right along" },
      { chi: "allenatore", faccia: "arrabbiato", t: "The coach: “Laps at 8 tomorrow!”" }
    ] },
    { id: "app-i10", q: "Halfway through dinner, {P} realizes there's lettuce stuck in their teeth. What does {P} do?", carte: [
      { e: "🚻🏃", t: "Makes an excuse, runs to restroom" },
      { e: "🧻🤧", t: "Fakes a cough and picks it out" },
      { e: "😂🥬", t: "Laughs and announces it" },
      { e: "😐🤐", t: "No more smiling for the night" }
    ] },
    { id: "app-i11", q: "The check arrives. What does {P} do?", carte: [
      { e: "💳🤫", t: "Already paid it on the sly" },
      { e: "➗🧾", t: "Splits it down to the penny" },
      { e: "👖🔍", t: "Hunts for the wallet… for show" },
      { e: "✊✋", t: "Rock-paper-scissors for it" }
    ] },
    { id: "app-i12", q: "The date shows up forty minutes late. What does {P} do?", carte: [
      { e: "🍝😋", t: "Has already finished the appetizer" },
      { e: "🙂🕐", t: "“No worries, I was late too”" },
      { e: "🧊😒", t: "Flashes an ice-cold smile" },
      { e: "🏠🛌", t: "Is already home, in pajamas" }
    ] },
    { id: "app-i13", q: "Ten long seconds of awkward silence hit the table. How does {P} break it?", carte: [
      { e: "☁️🗣️", t: "Really commits to the weather" },
      { e: "🎬📖", t: "Retells a movie. All of it" },
      { e: "📱⏰", t: "Checks the phone “for the time”" },
      { e: "♈❓", t: "“So… what's your sign?”" }
    ] },
    { id: "app-i14", q: "{P}'s plate arrives and it's huge: a two-pound steak. What happens?", carte: [
      { e: "🥩💪", t: "Finishes it all, with pride" },
      { e: "📦🥩", t: "Gets half of it boxed up" },
      { e: "🍴💕", t: "Feeds the date a bite" },
      { e: "🥔😇", t: "Only eats the potatoes" }
    ] },
    { id: "app-i15", q: "There's an after-dinner walk, but {P}'s new shoes are torture. What does {P} do?", carte: [
      { e: "😬👠", t: "Walks on, smiling through the pain" },
      { e: "👣🌙", t: "Carries on barefoot" },
      { e: "🍦🪑", t: "Suggests ice cream, sitting down" },
      { e: "😴⏰", t: "“I have to be up super early”" }
    ] },
    { id: "app-i16", q: "The date tells a joke that isn't funny at all. What does {P} do?", carte: [
      { e: "😂😂", t: "Laughs way too hard, to be nice" },
      { e: "🤡🔁", t: "Tells an even worse one" },
      { e: "❓🤔", t: "Asks to have it explained" },
      { e: "🙂➡️", t: "Smiles and changes the subject" }
    ] },
    { id: "app-i17", q: "“Try this, it's my favorite!” It's something {P} hates. What does {P} do?", carte: [
      { e: "😋👍", t: "Swears it's delicious" },
      { e: "🙅🗣️", t: "Admits to hating it right away" },
      { e: "🤧🚫", t: "Invents a sudden allergy" },
      { e: "🙈🥗", t: "Hides it under the salad" }
    ] },
    { id: "app-i18", q: "Dessert time. What does {P} order?", carte: [
      { e: "🍰🍰", t: "One each, thanks" },
      { e: "🍰🥄🥄", t: "Just one, with two spoons" },
      { e: "🙅🍴", t: "Nothing, then eats off your plate" },
      { e: "🍰🍰🍰", t: "Three: one's a backup" }
    ] },
    { id: "app-i19", q: "End of the night, at the front door: time to say goodbye. What does {P} do?", carte: [
      { e: "💋", t: "Goes in for the kiss" },
      { e: "🤝📜", t: "A firm, businesslike handshake" },
      { e: "🤗⏳", t: "A very, very long hug" },
      { e: "👋🏃", t: "“Byeee!” and bolts" }
    ] },
    { id: "app-i20", q: "The waiter goofs and brings {P} a birthday cake with candles, singing. What does {P} do?", carte: [
      { e: "🎂🌬️", t: "Blows out the candles. Thanks!" },
      { e: "📢🙏", t: "Explains the mix-up to everyone" },
      { e: "👉🎂", t: "Says it's the date's birthday" },
      { e: "🎤🎶", t: "Sings along, even louder" }
    ] },
    { id: "app-i21", q: "After dinner the date says, “Want to go salsa dancing?” What about {P}?", carte: [
      { e: "💃✨", t: "Makes up moves all night long" },
      { e: "🦶🤕", t: "Suddenly has a bad ankle" },
      { e: "🙋📚", t: "Admits it and asks for a lesson" },
      { e: "🕺🚶", t: "Already dancing on the sidewalk" }
    ] },
    { id: "app-i22", q: "What present does {P} bring on the first date?", carte: [
      { e: "📼🎶", t: "A playlist made just for the date" },
      { e: "🍫", t: "Chocolates (half of them missing)" },
      { e: "🎟️⚽", t: "Two tickets to the soccer game" },
      { e: "🌵", t: "A little cactus: it lasts longer" }
    ] },
    { id: "app-i23", q: "Where does {P} take the date the first time out?", carte: [
      { e: "🍕", t: "To the usual pizza place" },
      { e: "⛳", t: "Mini golf: “Romantic, I swear”" },
      { e: "👵🍝", t: "Lunch at Grandma's" },
      { e: "🎢", t: "On a roller coaster" }
    ] },
    { id: "app-i24", q: "What face does {P} make when the date says, “I put ketchup on my steak”?", carte: [
      { lui: "disgusto", t: "Asks for the check. Now" },
      { lui: "finto", t: "“Interesting…” (it is not)" },
      { lui: "sorpreso", t: "Rethinks the entire evening" },
      { lui: "innamorato", t: "“Me too!” It's fate" }
    ] },
    { id: "app-i25", q: "What face does {P} make on noticing the date is wearing the exact same T-shirt?", carte: [
      { lui: "esulta", t: "Photo together, right now" },
      { lui: "imbarazzo", t: "Zips the jacket up to the chin" },
      { lui: "sorpreso", t: "“So we're a team now”" },
      { lui: "furbo", t: "“All part of the plan”" }
    ] },
    { id: "app-i26", q: "What face does {P} make when the date orders for both of them without asking?", carte: [
      { lui: "arrabbiato", t: "Calls the waiter back, redoes it" },
      { lui: "felice", t: "Less work for me, thanks" },
      { lui: "finto", t: "“Perfect!” (mushrooms. Hates them)" },
      { lui: "pensieroso", t: "Takes notes for revenge" }
    ] },
    { id: "app-i27", q: "What face does {P} make when the date's mom “just happens” to walk into the restaurant?", carte: [
      { lui: "terrore", t: "Sits up like it's a final exam" },
      { lui: "finto", t: "Puts on a wedding-photo smile" },
      { lui: "esulta", t: "Immediately asks for a recipe" },
      { lui: "imbarazzo", t: "Hides behind the menu" }
    ] }
  ],
  scrivi: [
    { id: "app-s01", q: "Next day, {P} texts: “Last night was so much fun, especially when ___”", riserve: ["they brought us the wrong check","you laughed at my tuna joke","the waiter tripped over your bag"] },
    { id: "app-s02", q: "The violinist asks {P} for a request. {P} whispers, “Play ___”", riserve: ["that song from the pizza commercial","louder: my stomach's growling","softer, I'm about to say something"] },
    { id: "app-s03", q: "{P} reads the date a love poem written for the occasion. The first line: “___”", riserve: ["You're sweeter than tiramisu","Roses are red, the check's on you","Your eyes melt me like ice cream"] },
    { id: "app-s04", q: "{P} texts the next day: “I told my grandma about you. All she said was: ___”", riserve: ["sure, but can they cook?","Sunday dinner, no excuses","great, I already booked the church"] },
    { id: "app-s05", q: "{P} texts the group chat: “How'd it go? All I'll say is ___”", riserve: ["they ordered for me. All wrong","we talked about cats for 3 hours","the waiter finally kicked us out"] },
    { id: "app-s06", q: "The date texts, “See you again?” {P} replies, “Yes, but only if ___”", riserve: ["we get a whole dessert this time","you pay the violinist this time","you bring your dog"] },
    { id: "app-s07", q: "In front of the mirror, {P} rehearses an icebreaker: “___”", riserve: ["Did you know octopuses have 3 hearts?","You breathe too? What are the odds","The bread here is free, right?"] },
    { id: "app-s08", q: "{P} shuts the menu and orders with total confidence: “For me, ___”", riserve: ["the cheapest thing, said fancy","the dish I can't pronounce","whatever that table's having"] },
    { id: "app-s09", q: "“Tell me something about yourself.” And {P} shares: “___”", riserve: ["I can do a dolphin noise","I won a pie contest at age 9","My houseplant's name is Gary"] },
    { id: "app-s10", q: "Before {P} heads out, Mom gives last-minute instructions: “___”", riserve: ["No spaghetti, you'll get it on you","Send me a picture so I can see","Let your date talk. You eat"] },
    { id: "app-s11", q: "{P} asks a friend for a rescue call in case things go bad: “___”", riserve: ["Call at 9:30 with a cat emergency","If I text “banana,” save me","Pretend you're my boss"] },
    { id: "app-s12", q: "{P}'s dating app profile says: “I'm the kind of person who ___”", riserve: ["makes carbonara (almost)","loves long walks to the fridge","shares fries only with loved ones"] },
    { id: "app-s13", q: "Back home, {P} tells the dog all about the night. What does {P} say?", riserve: ["We have a problem: they like cats","They asked about you. You're famous","It went great. I think"] },
    { id: "app-s14", q: "“What's your favorite dish?” To impress, {P} answers: “___”", riserve: ["Risotto with Himalayan saffron","Carbonara, but make it sushi","Whatever's on your plate"] },
    { id: "app-s15", q: "The waiter asks, “Everything okay here?” {P} answers: “___”", riserve: ["Yes, if you bring more bread","You tell us, you've watched all night","The violinist can go, thanks"] },
    { id: "app-s16", q: "That night, in a secret diary, {P} writes: “___”", riserve: ["I laughed way too loud, four times","Spilled nothing. New record","They said “see you soon.” Meaning?"] },
    { id: "app-s17", q: "{P} picks the wrong chat and sends the date a text meant for Mom: “___”", riserve: ["Mom, I wore the nice shirt","Save me some tiramisu","Relax, I didn't mention the trains"] }
  ],
  disegna: [
    { id: "app-d01", q: "Draw {P}'s first date look: flower, bow tie, ribbon", su: "ritratto", adesivi: "🌹🎀💎" },
    { id: "app-d02", q: "Draw {P}'s look ruined by a downpour, right before walking in", su: "ritratto", adesivi: "☔💧🌧️🍃" },
    { id: "app-d03", q: "Draw {P}'s “way too fancy” outfit for a pizza place", su: "ritratto", adesivi: "🎩👑💎🧥" },
    { id: "app-d04", q: "Draw {P}'s face the next day: hearts, stars, dreamy eyes", su: "ritratto", adesivi: "💘✨🦋" },
    { id: "app-d05", q: "Draw the outfit {P} threw together in three minutes, in the dark", su: "ritratto", adesivi: "🧦👟🧢" },
    { id: "app-d06", q: "Draw a chocolate mustache on {P}, right at goodbye time", su: "ritratto", adesivi: "🍫🍰💋" },
    { id: "app-d07", q: "Draw the table {P} set up to wow the date", su: "scena", adesivi: "🦢🎆🎈🎶" },
    { id: "app-d08", q: "Draw the secret spot where {P} takes the date on the second date", su: "scena", adesivi: "🎡🌙🍦🎢" },
    { id: "app-d09", q: "Draw the dish {P} orders to impress (and has no idea how to eat)", su: "scena", adesivi: "🦞🦀🍝🥢" },
    { id: "app-d10", q: "Draw what's going on under {P}'s table during dinner", su: "scena", adesivi: "👠🐈🧦👟" },
    { id: "app-d11", q: "Draw the “restaurant” {P} booked, with the wrong address", su: "scena", adesivi: "🔧🛞🐄🏚️" },
    { id: "app-d12", q: "Draw {P}'s front door, with the family peeking out to watch the goodbye", su: "scena", adesivi: "👵👴🪟🐈🔦" }
  ],
  chi: [
    { id: "app-c01", q: "Which one of us would talk about their cat for half an hour on a first date?", titolo: "The Cat Monologue" },
    { id: "app-c02", q: "Who would keep a list of conversation topics on their phone to sneak a peek at under the table?", titolo: "Cue Cards Under the Table" },
    { id: "app-c03", q: "Who here would order the messiest dish on a first date: spaghetti with mussels?", titolo: "Brave Enough for Mussels" },
    { id: "app-c04", q: "Which one of us would spend dinner photographing the food and asking the date to move for the light?", titolo: "Food Photos First" },
    { id: "app-c05", q: "When the violinist comes to the table, who would start belting along at the top of their lungs?", titolo: "Violinist's Duet Partner" },
    { id: "app-c06", q: "Who would invent a love of opera to impress a date, without ever having heard one?", titolo: "Opera Buff for One Night" },
    { id: "app-c07", q: "Who here would order in French to impress, and butcher every word on the menu?", titolo: "Menu French" },
    { id: "app-c08", q: "Which one of us would bring friends along, hiding at the next table in dark sunglasses?", titolo: "Secret Service Detail" },
    { id: "app-c09", q: "Who would get so nervous they'd call the waiter “babe”?", titolo: "Check, Please, Babe!" },
    { id: "app-c10", q: "Who would send the group chat a full play-by-play before dessert even arrived?", titolo: "Live From the Table" },
    { id: "app-c11", q: "Who here would spray on half a bottle of fragrance and make the waiter's eyes water?", titolo: "Walking Perfume Cloud" },
    { id: "app-c12", q: "If the date went great, who'd be picking the honeymoon destination by dessert?", titolo: "Engaged by Dessert" },
    { id: "app-c14", q: "If the date knocked over a glass, who would spill one on purpose so they wouldn't feel bad?", titolo: "Solidarity Spill" }
  ]
});
