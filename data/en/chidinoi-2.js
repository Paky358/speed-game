/* DATI in inglese americano — «Chi di Noi?», file 2
   Stessa forma del file italiano, SPENTO: non lo carica nessuno. Fatto con D:/SG-carte-lingue (24 dic 2026).
   Voci lasciate fuori: docs/inglese/ . Cosa serve al gioco per usarlo: docs/giochi/chidinoi.md, docs/giochi/sipero.md */
window.SG_CHIDINOI = window.SG_CHIDINOI || { posti: [], comuni: [] };

SG_CHIDINOI.posti.push({
  id: "matrimonio", cod: "mat", nome: "At Your Cousin's Wedding", emoji: "💒",
  adesivi: "🎩🎀💐👗💍🍰🕺💃📸🎻🕊️🍬",
  entrata: [
    "Your cousin's wedding. Table 14, the one by the speakers: {P}.",
    "The couple is an hour late. Meanwhile, all eyes are on {P}.",
    "Twelve courses, three aunts, one photographer. And {P} on the hot seat."
  ],
  immagini: [
    { id: "mat-i01", q: "Who's sitting next to {P} for the whole six-hour reception?", carte: [
      { chi: "zia", faccia: "furbo", t: "Has thoughts on everyone's outfit" },
      { chi: "nonno", faccia: "sonno", t: "Naps from appetizer to dessert" },
      { chi: "bimbo", faccia: "linguaccia", t: "Swipes your Jordan almonds" },
      { chi: "cugino", faccia: "indifferente", t: "Streams the game at full volume" }
    ] },
    { id: "mat-i02", q: "The couple stops by for a table photo right when {P}'s mouth is full. What now?", carte: [
      { e: "🗿📸", t: "Frozen smile, mouth clamped shut" },
      { e: "😵📸", t: "Swallows it whole, coughs in photo" },
      { e: "📜🙈", t: "Hides behind the menu" },
      { e: "😋👍", t: "Keeps chewing, gives a thumbs up" }
    ] },
    { id: "mat-i03", q: "What face does {P} make when the groom says, “Now some baby pictures. There are 400”?", carte: [
      { lui: "sonno", t: "Wakes up around number 380" },
      { lui: "finto", t: "“Aww!” at every single photo" },
      { lui: "esulta", t: "Hopes to be in at least 50" },
      { lui: "terrore", t: "Panics: there's the bathtub one" }
    ] },
    { id: "mat-i04", q: "Who corners {P} at the buffet and talks for a full hour?", carte: [
      { chi: "zio", faccia: "felice", t: "Relives his own wedding from '79" },
      { chi: "prof", faccia: "pensieroso", t: "Your old teacher, fixing grammar" },
      { chi: "cameriere", faccia: "estasi", t: "The waiter who dreams of singing" },
      { chi: "vicino", faccia: "sorpreso", t: "Grandma's neighbor: knows it all" }
    ] },
    { id: "mat-i05", q: "The photographer calls everyone in for the group shot. Where's {P}?", carte: [
      { e: "🎯📸", t: "Front row, dead center" },
      { e: "🫣🧍", t: "Invisible behind the tallest uncle" },
      { e: "🐰✌️", t: "Giving an uncle bunny ears" },
      { e: "🚽⏳", t: "In the bathroom: in zero photos" }
    ] },
    { id: "mat-i06", q: "The DJ needs a volunteer for a dance-off. Who shoves {P} onto the floor?", carte: [
      { chi: "sposo", f: "d", faccia: "esulta", t: "The bride herself, veil and all" },
      { chi: "nonna", faccia: "furbo", t: "Grandma, with a linebacker shove" },
      { chi: "cugino", faccia: "linguaccia", t: "Your cousin, getting revenge" },
      { chi: "animatore", faccia: "felice", t: "The emcee: “Let's give a hand!”" }
    ] },
    { id: "mat-i07", q: "After the palate cleanser, the waiter announces five more courses. And {P}?", carte: [
      { e: "💪🍽️", t: "Cheers: that was just the warm-up" },
      { e: "⏸️😮‍💨", t: "Asks for a half-hour timeout" },
      { e: "🚶🌳", t: "Does two laps around the garden" },
      { e: "🍬😋", t: "Starts on the Jordan almonds" }
    ] },
    { id: "mat-i08", q: "What face does {P} make finding out the whole wedding menu is raw fish?", carte: [
      { lui: "disgusto", t: "Secretly asks for plain pasta" },
      { lui: "estasi", t: "Orders another platter" },
      { lui: "finto", t: "“Delicious!” and hides it" },
      { lui: "pensieroso", t: "Looks up the nearest pizza place" }
    ] },
    { id: "mat-i09", q: "It's 4 a.m. Who drives {P} home from the wedding?", carte: [
      { chi: "zio", faccia: "esulta", t: "Your uncle: minivan, music cranked" },
      { chi: "nonna", faccia: "felice", t: "Grandma: wide awake and sharp" },
      { chi: "autista", faccia: "sonno", t: "A cabbie who already knows it all" },
      { chi: "cugino", faccia: "pensieroso", t: "Your cousin: three wrong turns" }
    ] },
    { id: "mat-i10", q: "The groom puts {P} in charge of the music for half an hour. What happens?", carte: [
      { e: "📼🕺", t: "Nothing but '80s, no mercy" },
      { e: "💃🎧", t: "Plays their faves, floor empties" },
      { e: "📝🎶", t: "Goes table to table for requests" },
      { e: "📻🍰", t: "Hits shuffle, heads to the buffet" }
    ] },
    { id: "mat-i11", q: "A guest nobody knows sits down right next to {P}. Who is it?", carte: [
      { chi: "re", faccia: "indifferente", t: "A king. Who invited him?" },
      { chi: "babbo", faccia: "felice", t: "Santa Claus, in June" },
      { chi: "vigile", faccia: "arrabbiato", t: "A parking guy: “That's five bucks”" },
      { chi: "mago", faccia: "furbo", t: "A magician: the cake disappears" }
    ] },
    { id: "mat-i12", q: "Right during the “I do,” {P}'s phone goes off at full volume. What does {P} do?", carte: [
      { e: "📵😠", t: "Silences it, glares at a neighbor" },
      { e: "🤫📞", t: "Answers: “Can't talk, vows!”" },
      { e: "👉🙄", t: "Acts like it's someone else's" },
      { e: "🎶🙂", t: "Lets it ring: it's a great song" }
    ] },
    { id: "mat-i13", q: "{P} slips off to the restroom. Who's in their seat when they get back?", carte: [
      { chi: "nonno", faccia: "felice", t: "Grandpa: he ate your plate too" },
      { chi: "bimbo", faccia: "linguaccia", t: "A kid: “Move your feet…”" },
      { chi: "sposo", f: "d", faccia: "sonno", t: "The bride: “Just resting a sec”" },
      { chi: "cameriere", faccia: "estasi", t: "A waiter on his lunch break" }
    ] },
    { id: "mat-i14", q: "The waiter spills red sauce all over {P}'s jacket. What does {P} do?", carte: [
      { e: "😂👔", t: "Laughs and rocks just the shirt" },
      { e: "🧂😤", t: "Scrubs it with salt for 30 minutes" },
      { e: "🗣️👨‍🍳", t: "Asks to speak to the manager" },
      { e: "🏠😳", t: "Doesn't notice until they're home" }
    ] },
    { id: "mat-i15", q: "What face does {P} make when the DJ yells, “Everybody up for the line dance!”?", carte: [
      { lui: "esulta", t: "Out there before he finishes" },
      { lui: "terrore", t: "Runs to hide in the restroom" },
      { lui: "finto", t: "Joins in, but moves only one foot" },
      { lui: "furbo", t: "Sends an aunt out instead" }
    ] },
    { id: "mat-i16", q: "At the dessert table, who grabs the last cannoli one second before {P}?", carte: [
      { chi: "nonna", faccia: "furbo", t: "Grandma: “Was that yours? Shame”" },
      { chi: "bimbo", faccia: "esulta", t: "A kid, lightning fast" },
      { chi: "sposo", faccia: "linguaccia", t: "The groom: “It's MY day”" },
      { chi: "cameriere", faccia: "indifferente", t: "The waiter: takes it to the back" }
    ] },
    { id: "mat-i17", q: "The wedding favor is a two-foot porcelain figurine. What does {P} do with it?", carte: [
      { e: "🗿🍽️", t: "“Forgets” it on the table" },
      { e: "🛋️✨", t: "Proudly displays it in the den" },
      { e: "🎁🎄", t: "Regifts it to an aunt at Christmas" },
      { e: "🔄🍬", t: "Asks to swap it for more almonds" }
    ] },
    { id: "mat-i18", q: "The bride tosses the bouquet and it flies straight at {P}. What does {P} do?", carte: [
      { e: "🙌💐", t: "Snags it midair, arms up" },
      { e: "🏃💐", t: "Dodges it like it's dodgeball" },
      { e: "🤝💐", t: "Hands it right off to a neighbor" },
      { e: "😵💐", t: "Fake-faints, overcome with joy" }
    ] },
    { id: "mat-i19", q: "In his speech, the groom thanks everyone by name… except {P}. What does {P} do?", carte: [
      { e: "😅🤷", t: "Laughs and plays it cool" },
      { e: "🎤🙋", t: "Grabs the mic: “And thank ME!”" },
      { e: "📅😤", t: "Will bring it up for ten years" },
      { e: "🍰🙉", t: "Misses it: they're at the desserts" }
    ] },
    { id: "mat-i20", q: "The wedding slideshow shows {P} at age seven in a bumblebee Halloween costume. Now what?", carte: [
      { e: "🙇🐝", t: "Stands up and takes a bow" },
      { e: "🙈🧻", t: "Disappears into their napkin" },
      { e: "🕵️🐝", t: "Hunts down whoever sent the photo" },
      { e: "📩🐝", t: "Immediately asks for a copy" }
    ] },
    { id: "mat-i21", q: "The groom left the rings at home and sends {P} to get them. What happens?", carte: [
      { e: "🏃💍", t: "Sprints back in fifteen minutes" },
      { e: "🍟💍", t: "Suggests two onion rings instead" },
      { e: "🍝⏩", t: "“Let's just start with dinner”" },
      { e: "☕🚗", t: "Goes, but stops for a coffee" }
    ] },
    { id: "mat-i22", q: "What face does {P} make seeing the next table gets double portions?", carte: [
      { lui: "arrabbiato", t: "Demands to switch tables" },
      { lui: "indifferente", t: "Who cares: already had thirds" },
      { lui: "furbo", t: "Moves over there for dessert" },
      { lui: "triste", t: "Stares at their plates in silence" }
    ] },
    { id: "mat-i23", q: "The bride puts {P} in charge of her train for the whole ceremony. What happens?", carte: [
      { e: "👣👗", t: "Trips over it. Twice" },
      { e: "💂👗", t: "Holds it like an honor guard" },
      { e: "📸👗", t: "Drops it to take pictures" },
      { e: "🌿👗", t: "Happily drags it across the lawn" }
    ] },
    { id: "mat-i24", q: "When the party's over, what's in {P}'s jacket pocket?", carte: [
      { e: "🍬🍬", t: "A fistful of Jordan almonds" },
      { e: "🩹👞", t: "Bandages for the new shoes" },
      { e: "🍰🧻", t: "Cake wrapped up in a napkin" },
      { e: "🎤🤫", t: "The DJ's microphone" }
    ] },
    { id: "mat-i25", q: "It's time for the newlywed trivia game. Who's on {P}'s team?", carte: [
      { chi: "nonno", faccia: "pensieroso", t: "Grandpa: answers “1963” to it all" },
      { chi: "zia", faccia: "esulta", t: "Auntie: knows more than the groom" },
      { chi: "bimbo", faccia: "felice", t: "A kid who keeps answering “cake”" },
      { chi: "prof", faccia: "indifferente", t: "Teacher: raises a hand and waits" }
    ] }
  ],
  scrivi: [
    { id: "mat-s01", q: "In the wedding toast, {P} admits: “When the groom told me he was getting married, I thought ___”", riserve: ["it was an April Fools' joke","goodbye, late-night video games","finally, someone who can put up with him"] },
    { id: "mat-s02", q: "{P} toasts the newlyweds: “I wish you a life full of love and ___”", riserve: ["relatives who call before dropping by","neighbors who don't own a drill","remotes that never go missing"] },
    { id: "mat-s03", q: "{P} writes a grade-school essay: “My cousin's wedding was fun because ___”", riserve: ["there were 12 courses and no homework","my aunt led the conga line","the groom cried more than me"] },
    { id: "mat-s04", q: "{P} makes the groom read a vow: “From this day forward, I solemnly swear to ___”", riserve: ["put the cap back on the toothpaste","never again say “I'll do it later”","learn where the washing machine is"] },
    { id: "mat-s05", q: "At the ceremony: “Speak now or forever hold your peace.” {P} raises a hand: “___”", riserve: ["What time do we eat, exactly?","I'm double-parked","Can I run to the bathroom real quick?"] },
    { id: "mat-s06", q: "In the toast, {P} reveals: “The night before the wedding, the groom ___”", riserve: ["tried on his tux six times","called his mom at 3 a.m.","memorized his vows, then lost them"] },
    { id: "mat-s07", q: "{P} leaves a message for the couple in the guest book. What does it say?", riserve: ["Congrats! FYI, the fish was raw","Love you guys. Where's the bathroom?","See you at your 25th. Same menu"] },
    { id: "mat-s08", q: "{P} grabs the band's mic and dedicates a song to the couple. What's it called?", riserve: ["I Love You Even Though You Snore","Somebody Finally Took My Cousin","Twenty Years of Loading the Dishwasher"] },
    { id: "mat-s09", q: "Along with the gift, {P} tucks a note into the card: “Dear newlyweds, ___”", riserve: ["spend it wisely, not on wedding favors","I'll pay the rest in hugs","I decorated the envelope: counts double"] },
    { id: "mat-s10", q: "For the fifth time, Auntie asks {P}: “So when is it your turn?” {P} says?", riserve: ["When the buffet runs out, Auntie","As soon as I find a caterer this good","When you quit asking"] },
    { id: "mat-s11", q: "The groom reads a letter {P} wrote him at age eight: “When I grow up ___”", riserve: ["I'll be your best man and your DJ","I'll give you back the bike I broke","I want a wedding with a hundred cakes"] },
    { id: "mat-s12", q: "Every table at the wedding has a name. What's {P}'s table called?", riserve: ["The “Going Back for Seconds” Table","The “Right by the Speakers” Table","The “Relatives to Keep an Eye On” Table"] },
    { id: "mat-s13", q: "The groom asks {P} to be in the wedding party. {P} agrees on one condition: “___”", riserve: ["you write my speech","I'm first in line at the buffet","no choreographed dancing, ever"] },
    { id: "mat-s14", q: "{P} sends a voice memo to the friend who skipped the wedding. What does it say?", riserve: ["Smart move: we're on course number nine","I saved you some cake. I ate it","Everyone's crying: groom, auntie, me"] },
    { id: "mat-s15", q: "{P} sticks a sign on the back of the getaway car: “Just Married, ___”", riserve: ["honk if you're hungry","follow us: the groom's buying","the honking is for Grandma"] },
    { id: "mat-s16", q: "The bride's grandma stops {P}: “And who do you belong to?” What does {P} say?", riserve: ["Table 14, ma'am","Nobody: I'm just here for the cake","The groom. He just doesn't know it"] },
    { id: "mat-s17", q: "The groom gives {P} a secret mission for the party. The note says: “___”", riserve: ["keep Uncle away from the microphone","hide the cake until I get there","get Grandma dancing, whatever it takes"] }
  ],
  disegna: [
    { id: "mat-d01", q: "Draw the outfit {P} wears to their cousin's wedding", su: "ritratto", adesivi: "👒🌸👞🦚" },
    { id: "mat-d02", q: "Draw the seven-tier wedding cake {P} picked out", su: "scena", adesivi: "🍓🍫🧁🕯️" },
    { id: "mat-d03", q: "Draw {P}'s table at 2 a.m., when the party's over", su: "scena", adesivi: "🧦👠🥖😴🍽️" },
    { id: "mat-d04", q: "Draw {P}'s disguise for crashing somebody else's wedding", su: "ritratto", adesivi: "🥸🎩🕶️🌹" },
    { id: "mat-d05", q: "Draw all the rice and confetti still stuck to {P} after the party", su: "ritratto", adesivi: "🍚🎊🍝" },
    { id: "mat-d06", q: "Draw the wedding photo booth that {P} set up", su: "scena", adesivi: "🪞🎈🦩🖼️" },
    { id: "mat-d07", q: "Draw the newlyweds' grand entrance, as planned by {P}", su: "scena", adesivi: "🐎🚁🎆🐘" },
    { id: "mat-d08", q: "Draw {P} in a fancy wedding-aunt hat, taller than the cake", su: "ritratto", adesivi: "🦚🍒🌺🎀" },
    { id: "mat-d09", q: "Draw the makeover {P} got from their five-year-old niece", su: "ritratto", adesivi: "💄🌈⭐🦄" },
    { id: "mat-d10", q: "Draw {P}'s dream dance floor: lights, fog, and…", su: "scena", adesivi: "🪩💡🌫️🦩🎆" },
    { id: "mat-d11", q: "Draw the candy table after {P} is done with it", su: "scena", adesivi: "🍬🫙😋" },
    { id: "mat-d12", q: "Draw the hairdo {P} got at 6 a.m. from the bride's stylist", su: "ritratto", adesivi: "💇🎀🌸✨" }
  ],
  chi: [
    { id: "mat-c01", q: "Who here would already be holding their shoes by the time they cut the cake?", titolo: "Barefoot by Cake Time" },
    { id: "mat-c02", q: "Which one of us would spend the wedding livestreaming for the relatives who weren't invited?", titolo: "Live From the Reception" },
    { id: "mat-c03", q: "Who would show up to the wedding with the gift still unwrapped in the car?", titolo: "Last-Minute Wrapper" },
    { id: "mat-c04", q: "Which one of us would end up at the kids' table… and have the time of their life?", titolo: "Head of the Kids' Table" },
    { id: "mat-c05", q: "Who here would taste the appetizer and say, “I had this caterer at another wedding”?", titolo: "The Catering Critic" },
    { id: "mat-c06", q: "Which one of us would show up to the wedding wearing white, “without even thinking”?", titolo: "Oops, All White" },
    { id: "mat-c07", q: "By the end of the night, who would know all the couple's relatives better than the couple does?", titolo: "Walking Family Tree" },
    { id: "mat-c08", q: "Who would burst into tears at the ceremony before the bride even does?", titolo: "Beat the Bride to Tears" },
    { id: "mat-c09", q: "Which one of us would sit down at the head table “because there was an empty chair”?", titolo: "Uninvited at the Head Table" },
    { id: "mat-c10", q: "Who here would take the flower centerpiece home, since “they're just gonna toss it”?", titolo: "Centerpiece To Go" },
    { id: "mat-c11", q: "Which one of us would start dancing before the couple, thinking it was their big moment?", titolo: "Stole the First Dance" },
    { id: "mat-c12", q: "Who would spend the party chatting up the waiters and end up bussing tables with them?", titolo: "Honorary Waitstaff" },
    { id: "mat-c13", q: "When everyone chants “kiss! kiss!”, who would be banging their fork on the glass the hardest?", titolo: "Chief Glass Clinker" },
    { id: "mat-c14", q: "Who would walk into the wrong room and sit through a stranger's wedding until dessert?", titolo: "Wrong Wedding" }
  ]
});

SG_CHIDINOI.posti.push({
  id: "pranzo", cod: "pra", nome: "Sunday Dinner at Grandma's", emoji: "🍝",
  adesivi: "🍝🍖🥖🧀🥗🍰☕🍊🍕🥘🕰️🍋",
  entrata: [
    "It's Sunday, 1 p.m., and Grandma cooked for thirty. At the table: {P}.",
    "The good tablecloth, sauce on since 6 a.m. At the head of the table: {P}.",
    "Dinner at Grandma's: done by six. Maybe. On the hot seat: {P}."
  ],
  immagini: [
    { id: "pra-i01", q: "At 1:30 the doorbell rings: a surprise relative sits down next to {P}. Who is it?", carte: [
      { chi: "zio", faccia: "esulta", t: "A faraway uncle loaded with gifts" },
      { chi: "cugino", faccia: "indifferente", t: "A cousin with empty containers" },
      { chi: "vicino", faccia: "estasi", t: "The neighbor: “I smelled sauce”" },
      { chi: "prof", faccia: "sorpreso", t: "Your old teacher, still quizzing" }
    ] },
    { id: "pra-i02", q: "Grandma refills {P}'s plate without asking: it's cannelloni round four. What does {P} do?", carte: [
      { e: "😋🙏", t: "Eats it all, so she's not hurt" },
      { e: "🤫🍽️", t: "Slides it onto a cousin's plate" },
      { e: "✋😩", t: "Says “no more” and finishes it" },
      { e: "🙋🍽️", t: "Asks for more: they're on a roll" }
    ] },
    { id: "pra-i03", q: "What face does {P} make when Grandma lifts the lid and it's tripe for twenty?", carte: [
      { lui: "estasi", t: "Holds out a plate before anyone" },
      { lui: "disgusto", t: "Suddenly isn't hungry anymore" },
      { lui: "finto", t: "“Smells great!” without inhaling" },
      { lui: "sorpreso", t: "Asks what it is. Regrets asking" }
    ] },
    { id: "pra-i04", q: "Grandma's on vacation. Who cooks Sunday dinner for {P}?", carte: [
      { chi: "papa", faccia: "esulta", t: "Dad: grill going since last night" },
      { chi: "zia", faccia: "felice", t: "Auntie: ranch dressing on it all" },
      { chi: "cugino", faccia: "indifferente", t: "Your cousin: tuna casserole for 20" },
      { chi: "cuoco", faccia: "finto", t: "A chef, with Grandma on the phone" }
    ] },
    { id: "pra-i05", q: "Mom announces: “No phones at the table today.” What does {P} do?", carte: [
      { e: "📵😣", t: "Hands it over and suffers quietly" },
      { e: "🧻📱", t: "Hides it under the napkin" },
      { e: "🚽🔁", t: "Bathroom trips every ten minutes" },
      { e: "📸🍝", t: "Snaps the lasagna, loses the phone" }
    ] },
    { id: "pra-i06", q: "After dinner, who takes {P} on a little walk “to digest”?", carte: [
      { chi: "nonno", faccia: "esulta", t: "Grandpa: five miles, marching pace" },
      { chi: "zia", faccia: "furbo", t: "Auntie: as far as the bakery" },
      { chi: "papa", faccia: "sonno", t: "Dad: to the mailbox, that's it" },
      { chi: "bimbo", faccia: "esulta", t: "A nephew on his bike, full speed" }
    ] },
    { id: "pra-i07", q: "The dishwasher breaks and there are dishes for twenty people. What does {P} do?", carte: [
      { e: "🎤🧽", t: "Washes it all, belting out songs" },
      { e: "🍽️💨", t: "Dries one plate and vanishes" },
      { e: "🏭🔁", t: "Sets up an assembly line" },
      { e: "🌙🚪", t: "“I'll do 'em tonight” and leaves" }
    ] },
    { id: "pra-i08", q: "After coffee, who drags {P} into a card game?", carte: [
      { chi: "nonno", faccia: "arrabbiato", t: "Grandpa: a rematch from '98" },
      { chi: "zia", faccia: "furbo", t: "Auntie, who cheats. Everyone knows" },
      { chi: "vicino", faccia: "felice", t: "A neighbor who only comes to play" },
      { chi: "bimbo", faccia: "pensieroso", t: "A little cousin who keeps score" }
    ] },
    { id: "pra-i09", q: "A little cousin spills soda on the good tablecloth. Everyone looks at {P}, sitting right there. Now what?", carte: [
      { e: "🦸🍊", t: "Takes the blame for the kid" },
      { e: "👉🧒", t: "Points straight at the cousin" },
      { e: "🧂🏃", t: "Runs to get the salt" },
      { e: "🍽️🤫", t: "Sets a plate over it, says nothing" }
    ] },
    { id: "pra-i10", q: "Who tells the whole table about {P}'s most embarrassing childhood moment?", carte: [
      { chi: "nonna", faccia: "felice", t: "Grandma, photo album in hand" },
      { chi: "zio", faccia: "esulta", t: "Your uncle, with sound effects" },
      { chi: "mamma", faccia: "estasi", t: "Mom, crying laughing" },
      { chi: "nonno", faccia: "pensieroso", t: "Grandpa, but it's the wrong kid" }
    ] },
    { id: "pra-i11", q: "A distant relative hugs {P}: “Remember me? I used to hold you!” What does {P} do?", carte: [
      { e: "😃❓", t: "“Of course!” with zero clue" },
      { e: "🤷", t: "Admits they don't remember at all" },
      { e: "🤗🔤", t: "Hugs back and gets the name wrong" },
      { e: "👀🆘", t: "Looks around frantically for Mom" }
    ] },
    { id: "pra-i12", q: "What face does {P} make when, at 6 p.m., Grandma asks, “So what should we have for supper?”", carte: [
      { lui: "estasi", t: "Already has a list of requests" },
      { lui: "sonno", t: "Goes back to sleep in protest" },
      { lui: "terrore", t: "Makes up plans for seven o'clock" },
      { lui: "pensieroso", t: "“Something light… like lasagna?”" }
    ] },
    { id: "pra-i13", q: "Who's watching over {P}'s shoulder to make sure that plate gets cleaned?", carte: [
      { chi: "nonna", faccia: "arrabbiato", t: "Grandma: she's counting the bites" },
      { chi: "zia", faccia: "furbo", t: "Auntie, seconds locked and loaded" },
      { chi: "bimbo", faccia: "linguaccia", t: "Little cousin: wants your fries" },
      { e: "🐶👀", t: "The dog, under the chair all along" }
    ] },
    { id: "pra-i14", q: "Uncle tells the same story for the tenth time. What does {P} do?", carte: [
      { e: "😮👂", t: "Acts like it's the very first time" },
      { e: "🏁🗣️", t: "Spoils the ending before he can" },
      { e: "🔁📖", t: "Asks him to tell another one" },
      { e: "🍽️🏃", t: "Clears the table just to escape" }
    ] },
    { id: "pra-i15", q: "The pasta hits the table and {P}'s phone rings. Who is it?", carte: [
      { chi: "capo", faccia: "finto", t: "The boss: “Just two quick minutes”" },
      { chi: "corriere", faccia: "indifferente", t: "Delivery guy: “I'm downstairs”" },
      { chi: "cugino", faccia: "felice", t: "Your cousin: “Be there in five”" },
      { chi: "nonna", faccia: "sorpreso", t: "Grandma, from the next room" }
    ] },
    { id: "pra-i16", q: "Table showdown: whose sauce is better, Grandma's or Auntie's? {P} has to decide. What do they say?", carte: [
      { e: "🤝😬", t: "“Both!” and ticks off everyone" },
      { e: "👵🏆", t: "Grandma, duh: it's her house" },
      { e: "😈🍝", t: "Auntie, just to see the faces" },
      { e: "🥄🥄", t: "Needs another taste. No rush" }
    ] },
    { id: "pra-i17", q: "After dinner everyone dives for the couch, but it only seats three. Where does {P} end up?", carte: [
      { e: "👑🛋️", t: "In the best spot, forever" },
      { e: "🧶😴", t: "On the rug, belly up" },
      { e: "🛋️🫠", t: "On the armrest, sliding off" },
      { e: "🛏️👵", t: "In Grandma's bed" }
    ] },
    { id: "pra-i18", q: "What face does {P} make when Grandpa announces, “I made the sauce today”?", carte: [
      { lui: "terrore", t: "Grabs bread as a survival tool" },
      { lui: "finto", t: "“Better than Grandma's!” (a lie)" },
      { lui: "esulta", t: "Asks for seconds to cheer him on" },
      { lui: "pensieroso", t: "Examines the plate with suspicion" }
    ] },
    { id: "pra-i19", q: "While everyone naps, {P} finds the “for tonight” tiramisu in the fridge. What happens?", carte: [
      { e: "🥄🤏", t: "One spoonful, then smooths it over" },
      { e: "🐶👉", t: "Eats half: “The dog did it”" },
      { e: "🚪😔", t: "Closes the fridge and suffers" },
      { e: "📣🍰", t: "Wakes everybody: “Tiramisu!”" }
    ] },
    { id: "pra-i20", q: "{P} snaps the spaghetti in half before cooking it. Grandma sees it all. What does {P} do?", carte: [
      { e: "🧪🤓", t: "“It was an experiment”" },
      { e: "🧎🙏", t: "Begs forgiveness on their knees" },
      { e: "👉🧑", t: "Blames it on a cousin" },
      { e: "🍝📏", t: "“So they fit in the pot”" }
    ] },
    { id: "pra-i21", q: "Mom announces: “Next Sunday, {P}'s cooking!” What happens?", carte: [
      { e: "📜🍽️", t: "A six-course menu" },
      { e: "🏪🤫", t: "Buys takeout and plays it off" },
      { e: "👵🤝", t: "Cooks with Grandma right there" },
      { e: "📅🤒", t: "Is suddenly busy next Sunday" }
    ] },
    { id: "pra-i22", q: "What face does {P} make seeing Uncle took the last meatball?", carte: [
      { lui: "triste", t: "Stares down Uncle's fork" },
      { lui: "arrabbiato", t: "Calls an emergency family meeting" },
      { lui: "furbo", t: "Already had three stashed away" },
      { lui: "indifferente", t: "Whatever, there's a second pot" }
    ] },
    { id: "pra-i23", q: "There's still some of Grandma's sauce on the plate. How does {P} mop it up?", carte: [
      { e: "🍴🥖", t: "With bread stabbed on a fork" },
      { e: "👆🤫", t: "With a finger, when no one looks" },
      { e: "🥖🥖🥖", t: "Half a loaf per plate" },
      { e: "🙅🎩", t: "Never: that's not classy" }
    ] },
    { id: "pra-i24", q: "Where does {P} sit at Sunday dinner?", carte: [
      { e: "👑🪑", t: "At the head, in Grandpa's chair" },
      { e: "📺⚽", t: "Back to the food, eyes on the game" },
      { e: "🧒🎈", t: "At the little kids' table" },
      { e: "🚪🏃", t: "Near the door, for a quick escape" }
    ] },
    { id: "pra-i25", q: "On the way out, Grandma sneaks a twenty into {P}'s pocket. What does {P} do?", carte: [
      { e: "🙅🔁", t: "Says no three times, then takes it" },
      { e: "🤗💶", t: "Takes it and gives her a big hug" },
      { e: "👜🤫", t: "Slips it back into her purse" },
      { e: "🍰🎁", t: "Buys pastries with it for Sunday" }
    ] },
    { id: "pra-i26", q: "Who asks {P} the most awkward question in front of the whole table?", carte: [
      { chi: "zia", faccia: "furbo", t: "Auntie: “So, any news?”" },
      { chi: "nonno", faccia: "pensieroso", t: "Grandpa: “When ya settling down?”" },
      { chi: "cugino", faccia: "linguaccia", t: "Cousin: “Tell 'em about the time…”" },
      { chi: "mamma", faccia: "estasi", t: "Mom: “Go on, tell them!”" }
    ] }
  ],
  scrivi: [
    { id: "pra-s01", q: "At 12:55, {P} sends a voice memo to the family group chat. What does it say?", riserve: ["Parking now. Drop the pasta","Grandma, set one more plate. Or three","Running late, but I've got dessert"] },
    { id: "pra-s02", q: "{P} posts a picture of Grandma's table. What's the caption?", riserve: ["Appetizers. Dessert in six hours","Light lunch at Grandma's (lies)","If I don't reply, send backup"] },
    { id: "pra-s03", q: "{P} writes an online review of dinner at Grandma's. What does it say?", riserve: ["5 stars. Service slow but loving","Huge portions. No one may leave","Strict chef: seconds are mandatory"] },
    { id: "pra-s04", q: "{P} explains their job to Grandpa. Grandpa sums it up: “___”", riserve: ["Oh, so you fix computers","So basically you're on your phone a lot","You work from home? In your pajamas?"] },
    { id: "pra-s05", q: "At the end of dinner, {P} raises a glass of soda: “To Grandma, who ___”", riserve: ["never said “that's enough” in her life","has more leftover tubs than grandkids","cooks for thirty and eats one apple"] },
    { id: "pra-s06", q: "A little cousin asks {P}, “Why do we eat so much on Sunday?” {P} says?", riserve: ["Because Monday we cry","It's Grandma's law","We're in training for Thanksgiving"] },
    { id: "pra-s07", q: "Mom calls {P} at eleven: “When you come over, bring ___”", riserve: ["chairs: there's twenty-two of us","bread, but the good kind","a tablecloth: the dog took the other one"] },
    { id: "pra-s08", q: "Napping on the couch, {P} talks in their sleep. What do they say?", riserve: ["Grandma, stop… okay, last one","The lasagna is chasing me","Uncle, you cheated at Go Fish"] },
    { id: "pra-s09", q: "{P} gets Grandma to try sushi. Grandma says: “___”", riserve: ["Nice. But who's gonna cook it?","And you call this lunch?","Lovely. Now let me make you some pasta"] },
    { id: "pra-s10", q: "Grandma dictates her meatball recipe to {P}. Under “amounts,” {P} writes: “___”", riserve: ["just enough, she said","eyeball it until it looks right","family secret, non-negotiable"] },
    { id: "pra-s11", q: "If the family dog under {P}'s chair could talk, it would say: “___”", riserve: ["I know you don't want that gristle","I saw that meatball. Let's talk","Last Sunday you gave me more"] },
    { id: "pra-s12", q: "{P} offers to set the table. Grandma takes one look and says: “___”", riserve: ["The fork goes on the left, sweetie","Sit down, you're only making it worse","Good. Now do it over"] },
    { id: "pra-s13", q: "{P} brings a friend to Sunday dinner for the first time. At the door, a warning: “___”", riserve: ["Say “enough” and Grandma doubles it","Never say “I'm full”","Grandpa always wins at cards"] },
    { id: "pra-s14", q: "The noon news covers dinner at {P}'s grandma's. The headline is: “___”", riserve: ["Record Grandma: 7 Courses, 0 Leftovers","Grandchild Out Cold on Couch Since 3","Meat Sauce Visible From Space"] },
    { id: "pra-s15", q: "At four, {P} tries to leave. Grandma blocks the door: “___”", riserve: ["What about coffee? Fruit? Dessert?","Wait, let me wrap you up a little plate","Already? There's still the roast!"] },
    { id: "pra-s16", q: "{P} writes the Sunday menu on the kitchen whiteboard. The last line says: “___”", riserve: ["Mandatory couch nap","Seconds may not be refused","Leftovers go home with you. All of them"] },
    { id: "pra-s17", q: "{P} has to make coffee for twenty with a three-cup pot. They announce: “___”", riserve: ["First round goes to the dish crew","Tiny cups, tiny sips","Relax, it's decaf. I think"] }
  ],
  disegna: [
    { id: "pra-d01", q: "Draw Grandma's table when {P} sits down: nine courses incoming", su: "scena", adesivi: "🍗🫕🍮🥟" },
    { id: "pra-d02", q: "Draw Grandma's fridge when {P} opens it at 5 p.m.", su: "scena", adesivi: "🧊🥫🍮🫙" },
    { id: "pra-d03", q: "Draw {P}'s seating chart to keep the relatives from fighting", su: "scena", adesivi: "👵👴👶🐶🧔👩" },
    { id: "pra-d04", q: "Draw Grandma's kitchen after {P} tried to help", su: "scena", adesivi: "🧯💥🧽🍅" },
    { id: "pra-d05", q: "Draw the world's biggest pan of lasagna, made just for {P}", su: "scena", adesivi: "🧀🍅📏🏗️" },
    { id: "pra-d06", q: "Draw where {P} hides the broccoli they don't want to eat", su: "scena", adesivi: "🥦🪴🐶👜" },
    { id: "pra-d07", q: "Draw {P} with a napkin bib and sauce absolutely everywhere", su: "ritratto", adesivi: "🍅🧻💦" },
    { id: "pra-d08", q: "Draw {P} in a suit of armor to fend off Grandma's fourth helping", su: "ritratto", adesivi: "🛡️⚔️🪖" },
    { id: "pra-d09", q: "Draw {P}'s face after mistaking a hot pepper for a bell pepper", su: "ritratto", adesivi: "🌶️🔥💦🧯" },
    { id: "pra-d10", q: "Draw {P} leaving with all the jars, lemons, and eggs Grandma handed out", su: "ritratto", adesivi: "🫙🍋🥚🧺" },
    { id: "pra-d11", q: "Draw {P} decked out in game-day gear, watching the game at the table", su: "ritratto", adesivi: "🧣📺⚽📣" },
    { id: "pra-d12", q: "Draw {P} in a sweater Grandma knit, with Grandpa's face on it", su: "ritratto", adesivi: "🧶❤️⭐" }
  ],
  chi: [
    { id: "pra-c01", q: "Who here would be at the table at 1 p.m. sharp, napkin already tucked into their collar?", titolo: "On Time, Bib On" },
    { id: "pra-c02", q: "Which one of us would get Grandpa telling how he met Grandma, and leave the whole table teary?", titolo: "The Sunday Storyteller" },
    { id: "pra-c03", q: "Who would take leftovers home in six of Grandma's containers and never bring them back?", titolo: "Leftover Tub Black Hole" },
    { id: "pra-c04", q: "Which one of us would steal meatballs out of the pot before they ever reach the table?", titolo: "Illegal Taste Tester" },
    { id: "pra-c05", q: "Who would bring a bakery cake and pass it off as homemade, with the box still in the car?", titolo: "“Homemade” Dessert" },
    { id: "pra-c06", q: "Who here would root against Uncle's team at the table just to get him riled up?", titolo: "Cheers Purely Out of Spite" },
    { id: "pra-c07", q: "Which one of us would spend the afternoon teaching Grandma to send voice memos?", titolo: "Tech Support for Grandma" },
    { id: "pra-c08", q: "Who would roll up to Grandma's at 2:30 saying “there was traffic”… on a Sunday?", titolo: "Sunday Traffic" },
    { id: "pra-c09", q: "Who here would get into a dinner-table argument with a nine-year-old cousin… and lose?", titolo: "Owned by a Nine-Year-Old" },
    { id: "pra-c10", q: "Which one of us would peel an apple in one long ribbon at dessert just to show off?", titolo: "Peel Artist" },
    { id: "pra-c11", q: "Who would make Grandma sit down and finish cooking dinner for her?", titolo: "Assistant Grandma" },
    { id: "pra-c12", q: "Which one of us could actually get Grandma to change the menu: baked ziti instead of soup?", titolo: "Menu Reformer" },
    { id: "pra-c13", q: "Who would still be there at seven at night, waiting for leftovers for supper?", titolo: "Lunch Into Supper" },
    { id: "pra-c14", q: "Who would bring Grandma a bouquet… picked from the flower bed right outside her house?", titolo: "Fresh From Her Own Yard" }
  ]
});

SG_CHIDINOI.posti.push({
  id: "condominio", cod: "con", nome: "In the Apartment Building", emoji: "🏢",
  adesivi: "🚪🪴📦🧺👟🐈🛵🔔📮🧹🗑️🪜",
  entrata: [
    "Building B, third floor, apartment 7. {P} lives here, and the neighbors know it all.",
    "Residents' meeting at 9 p.m. First item on the agenda: {P}.",
    "The elevator's been out since March. Huffing up on the fifth floor: {P}."
  ],
  immagini: [
    { id: "con-i01", q: "Who lives right across the hall from {P}?", carte: [
      { chi: "rockstar", faccia: "esulta", t: "Practices guitar at 11 p.m." },
      { chi: "bimbo", faccia: "linguaccia", t: "Rings the bell and runs away" },
      { chi: "mago", faccia: "furbo", t: "A magician: doves out the door" },
      { chi: "dottore", faccia: "felice", t: "A doctor: exams in the elevator" }
    ] },
    { id: "con-i02", q: "At 2 a.m., it sounds like marbles rolling around upstairs. What does {P} do?", carte: [
      { e: "🧹⬆️", t: "Bangs the ceiling with a broom" },
      { e: "🩳🔔", t: "Marches up there in pajamas" },
      { e: "📱😤", t: "A snippy message in the group chat" },
      { e: "👂🔇", t: "Earplugs in, sweet silence" }
    ] },
    { id: "con-i03", q: "What face does {P} make opening the door at 8 a.m. to a neighbor with something “to sign”?", carte: [
      { lui: "finto", t: "“Of course!” (read none of it)" },
      { lui: "arrabbiato", t: "Shuts the door mid-sentence" },
      { lui: "felice", t: "Reads every word, even the back" },
      { lui: "sonno", t: "“Be right back” and never returns" }
    ] },
    { id: "con-i04", q: "Who's the president of {P}'s residents' association?", carte: [
      { chi: "avvocato", faccia: "sonno", t: "Reads the minutes for two hours" },
      { chi: "nonno", faccia: "arrabbiato", t: "In office since 1974, won't quit" },
      { chi: "impiegato", faccia: "indifferente", t: "Only replies by certified mail" },
      { chi: "influencer", faccia: "estasi", t: "Livestreams every meeting" }
    ] },
    { id: "con-i05", q: "The neighbor {P} can't stand steps into the elevator. Six floors to go. What does {P} do?", carte: [
      { e: "📱🗣️", t: "A fake, super important phone call" },
      { e: "☁️☀️", t: "Starts chatting about the weather" },
      { e: "🚪🪜", t: "Bails early and takes the stairs" },
      { e: "👁️👁️", t: "Stares in silence all the way up" }
    ] },
    { id: "con-i06", q: "Sunday, 8 a.m. Who's ringing {P}'s doorbell?", carte: [
      { chi: "vicino", faccia: "finto", t: "Neighbor: “Got a spare egg?”" },
      { chi: "corriere", faccia: "indifferente", t: "Delivery guy with the wrong box" },
      { chi: "bimbo", faccia: "imbarazzo", t: "“Can we have our ball back?”" },
      { chi: "vigile", faccia: "arrabbiato", t: "A cop: “Whose scooter is that?”" }
    ] },
    { id: "con-i07", q: "Elevator's out: {P} lives on the sixth floor with a week's worth of groceries. Now what?", carte: [
      { e: "🧗🛍️", t: "Six flights, one bag at a time" },
      { e: "🧺🪢", t: "Hoists them up in a basket" },
      { e: "🔔🙏", t: "Asks the first-floor kid for help" },
      { e: "🛍️🍕", t: "Leaves it all there, orders pizza" }
    ] },
    { id: "con-i08", q: "The elevator gets stuck between floors. Who's trapped in there with {P}?", carte: [
      { chi: "cantante", faccia: "estasi", t: "An opera singer warming up" },
      { chi: "vicino", faccia: "pensieroso", t: "A neighbor doing crosswords aloud" },
      { chi: "corriere", faccia: "sonno", t: "A delivery guy with forty boxes" },
      { chi: "bimbo", faccia: "esulta", t: "A kid pushing every single button" }
    ] },
    { id: "con-i09", q: "There's a residents' meeting tonight at nine. What does {P} do?", carte: [
      { e: "📋⏰", t: "Shows up early with notes" },
      { e: "📝🏃", t: "Sends a proxy and disappears" },
      { e: "☕🍪", t: "Only goes for the cookies" },
      { e: "😮‍💨🪑", t: "Sits in the back, sighing" }
    ] },
    { id: "con-i10", q: "What face does {P} make when the elevator opens to a neighbor with a soaking wet dog?", carte: [
      { lui: "disgusto", t: "Holds their breath for five floors" },
      { lui: "felice", t: "Pets every inch and gets drenched" },
      { lui: "terrore", t: "Plasters themself to the mirror" },
      { lui: "indifferente", t: "Runs to fetch the dog a towel" }
    ] },
    { id: "con-i11", q: "When {P} isn't home, who takes in their packages?", carte: [
      { chi: "nonna", faccia: "furbo", t: "The 1F lady, who opens them all" },
      { chi: "vicino", faccia: "arrabbiato", t: "A neighbor who holds them hostage" },
      { chi: "bimbo", faccia: "esulta", t: "The 3B kid, who plays with them" },
      { e: "🐈📦", t: "The cat, who naps inside" }
    ] },
    { id: "con-i12", q: "{P} drops a sock onto the downstairs neighbor's patio, and she's never home. What now?", carte: [
      { e: "🔔🔁", t: "Buzzes her daily for a month" },
      { e: "🎣🧦", t: "Goes fishing for it with a pole" },
      { e: "🛒🧦", t: "Just buys a new pair" },
      { e: "🧦⬇️", t: "Drops the other one down too" }
    ] },
    { id: "con-i13", q: "Who's moving into the apartment right above {P}'s?", carte: [
      { chi: "ballerino", f: "d", faccia: "esulta", t: "A tap dancer" },
      { chi: "nonno", faccia: "felice", t: "A grandpa with 14 cuckoo clocks" },
      { chi: "contadino", faccia: "felice", t: "A farmer with six balcony hens" },
      { chi: "dj", faccia: "esulta", t: "A DJ who practices at home" }
    ] },
    { id: "con-i14", q: "Building group chat: “Who left the front door open?” It was {P}. What does {P} do?", carte: [
      { e: "🙋😅", t: "Confesses, with three emojis" },
      { e: "🙈📵", t: "Doesn't answer and hopes" },
      { e: "✋🙅", t: "First to type “Wasn't me!”" },
      { e: "👉📦", t: "Blames the delivery guy" }
    ] },
    { id: "con-i15", q: "What face does {P} make reading in the group chat: “Emergency meeting. Topic: {P}”?", carte: [
      { lui: "terrore", t: "Remembers that bike in the lobby" },
      { lui: "furbo", t: "Already has three proxies lined up" },
      { lui: "arrabbiato", t: "Preps a 40-minute speech" },
      { lui: "esulta", t: "Finally, a little fame" }
    ] },
    { id: "con-i16", q: "{P} has a wardrobe to assemble. Who offers to lend a hand?", carte: [
      { chi: "nonno", faccia: "pensieroso", t: "Grandpa from 2B, with 40 tools" },
      { chi: "vicino", faccia: "felice", t: "“I got it,” and breaks it" },
      { chi: "bimbo", faccia: "furbo", t: "A kid holding the instructions" },
      { chi: "meccanico", faccia: "esulta", t: "A mechanic: does it all backward" }
    ] },
    { id: "con-i17", q: "At 7 a.m. someone buzzes {P} looking for somebody else. What does {P} do?", carte: [
      { e: "🔓😴", t: "Buzzes them in without asking" },
      { e: "🎭🗣️", t: "Fake voice: “Nobody by that name”" },
      { e: "🛌🔇", t: "Rolls over, never heard a thing" },
      { e: "👨‍🏫🔔", t: "Explains which button to push" }
    ] },
    { id: "con-i18", q: "Who's the doorman at {P}'s building?", carte: [
      { chi: "buttafuori", faccia: "arrabbiato", t: "An ex-bouncer: “And you are?”" },
      { chi: "nonno", faccia: "furbo", t: "Has had all the dirt since 1980" },
      { chi: "cuoco", faccia: "estasi", t: "Simmers meatballs in the lobby" },
      { chi: "presentatore", faccia: "felice", t: "Announces guests on a microphone" }
    ] },
    { id: "con-i19", q: "{P}'s internet is down, and there's an open network: “Smith_Family.” What does {P} do?", carte: [
      { e: "📶🍿", t: "Connects and binges some shows" },
      { e: "🚪✊", t: "Knocks to ask permission" },
      { e: "📶🤏", t: "Just for one message, they swear" },
      { e: "🔢🔓", t: "Tries the password “Smith123”" }
    ] },
    { id: "con-i20", q: "{P} accidentally sends the building chat a voice memo griping about a neighbor. Now what?", carte: [
      { e: "🗑️🙏", t: "Deletes it and prays" },
      { e: "✍️🤥", t: "“Sorry, that was for my cousin”" },
      { e: "🚪🙇", t: "Goes right over to apologize" },
      { e: "🚪🏃", t: "Leaves the chat. Forever" }
    ] },
    { id: "con-i21", q: "In August the whole building leaves town and gives {P} their keys. What happens?", carte: [
      { e: "🔑🔑🔑", t: "Wears all 40 keys like a necklace" },
      { e: "🔑❓", t: "Loses a set the very first day" },
      { e: "🔦🏠", t: "Patrols every apartment nightly" },
      { e: "🔑👴", t: "Panics, hands them to the doorman" }
    ] },
    { id: "con-i22", q: "Outside {P}'s door: a cake and a note, “Sorry about the noise. Your neighbor.” And {P}?", carte: [
      { e: "😋🍰", t: "Eats it and forgives everyone" },
      { e: "👃🍰", t: "Sniffs it: doesn't trust it" },
      { e: "🎂🎂", t: "Returns fire with a bigger cake" },
      { e: "🍰🔊", t: "“Tasty. Still loud, though”" }
    ] },
    { id: "con-i23", q: "The doorman mistakes {P} for a TV star and tells the whole building. What does {P} do?", carte: [
      { e: "✍️⭐", t: "Signs autographs till evening" },
      { e: "😂🙅", t: "Laughs and sets him straight" },
      { e: "🕶️⭐", t: "Dark shades, and denies nothing" },
      { e: "🛍️⬆️", t: "Gets the groceries carried up" }
    ] },
    { id: "con-i24", q: "At midnight {P} gets off on the wrong floor, tries their key on a neighbor's door… and it opens. Now?", carte: [
      { e: "🤫🏃", t: "Eases it shut and runs" },
      { e: "👋🛋️", t: "Waves to the neighbor on the couch" },
      { e: "🏠🤷", t: "Walks in: swears it's their place" },
      { e: "🥐🙏", t: "Brings donuts over to say sorry" }
    ] },
    { id: "con-i25", q: "What face does {P} make when the buzzer says “Package for you!” and they ordered nothing?", carte: [
      { lui: "sorpreso", t: "Opens it, then wonders whose it is" },
      { lui: "esulta", t: "Keeps it: a gift from the universe" },
      { lui: "pensieroso", t: "Thinks back on late-night shopping" },
      { lui: "furbo", t: "Signs the neighbor's name" }
    ] },
    { id: "con-i26", q: "The residents are voting on a new paint color for the building. How does {P} vote?", carte: [
      { e: "🌈🏢", t: "Rainbow: “So people can find us”" },
      { e: "⬜😐", t: "Gray, same as before" },
      { e: "🍑🏖️", t: "Peach, for that vacation feel" },
      { e: "🤷🗳️", t: "Skips the vote, then complains" }
    ] }
  ],
  scrivi: [
    { id: "con-s01", q: "{P} posts a note in the elevator: “To the neighbor who sings in the shower at 6 a.m.: ___”", riserve: ["at least learn the words","do you take requests?","tomorrow I'm singing too, louder"] },
    { id: "con-s02", q: "{P} tapes a flyer to the front door: “Whoever ___, please report to apartment 7”", riserve: ["stole my doormat","parked a tricycle in the elevator","ate my basil plant"] },
    { id: "con-s03", q: "{P} meets the new neighbors: “Hi, I'm {P}, the one who ___”", riserve: ["sings in the elevator, but softly","has the nosiest cat in the building","loses their keys every Tuesday"] },
    { id: "con-s04", q: "{P} rings every doorbell: “I found ___ in the stairwell. Is it yours?”", riserve: ["a ladle with sauce still on it","one slipper, size 15","a hamster who already knows the way"] },
    { id: "con-s05", q: "{P} suggests naming the building, like a ship. What's the name?", riserve: ["Busted Elevator Manor","Sunday Power Drill Villas","The Who Left the Door Open Arms"] },
    { id: "con-s06", q: "{P} joins the building's group chat. What's their first message?", riserve: ["Hi! Anyone own a quiet drill?","Hey all! That's my cat on the roof","Heads up: singing practice tonight"] },
    { id: "con-s07", q: "For years, {P}'s doorbell has had the wrong name on it. What does it say?", riserve: ["The Johnsons (moved out in 1997)","Dr. Nobody","Aunt Peggy and her nine cats"] },
    { id: "con-s08", q: "At the meeting, {P} proposes a new rule: “From now on, no ___”", riserve: ["power drills before noon","saying hi in the elevator: too awkward","complaining unless you bring cookies"] },
    { id: "con-s09", q: "{P} takes the minutes at the residents' meeting. What's the last line?", riserve: ["Ended at 2 a.m. Decided nothing","The hedge stays. The peace doesn't","Mr. Peterson ate the last cookie"] },
    { id: "con-s10", q: "The delivery guy leaves a slip on {P}'s door: “Came by at 10:02, ___”", riserve: ["I know you're home: I hear the TV","package is with the nosy lady","will return when you're in the shower"] },
    { id: "con-s11", q: "The nosy neighbor is telling the whole building about {P}'s life. What's she saying?", riserve: ["A package a day. What IS their job?","Gets in at 3, singing on the stairs","Has a cat no one has ever seen"] },
    { id: "con-s12", q: "Someone's blocking {P}'s garage. {P} leaves a note on the windshield: “___”", riserve: ["I got your plate number and lots of time","I'm waiting. I packed a lunch","Next time I'm parking on top of you"] },
    { id: "con-s13", q: "On moving day, {P} says goodbye to the building chat. What do they write?", riserve: ["Bye! I'm leaving 4B my drill","I'll miss you all. Not the meetings","The marbles were mine. Forgive me"] },
    { id: "con-s14", q: "There's an anonymous note from the neighbors in {P}'s mailbox: “___”", riserve: ["Please, learn another song","Your cat's been having dinner with us","We saw you. Nice pajamas"] },
    { id: "con-s15", q: "It's {P}'s turn to mop the stairs. To the “Wet Floor” sign, they add: “___”", riserve: ["Walk on the handrail","Step here now, you mop it again","Mopped by me. Applause welcome"] },
    { id: "con-s16", q: "The downstairs neighbor knocks: “What are you doing up there all day?” {P} says?", riserve: ["Training turtles for the big race","Moving the couch. Again","Practicing my wedding dance"] },
    { id: "con-s17", q: "The neighbor's dog barks every time {P} walks by. To make friends, {P} tells it: “___”", riserve: ["Easy, I've got ham","We're neighbors. First names only, pal","Bark all you want, softly: it's Sunday"] }
  ],
  disegna: [
    { id: "con-d01", q: "Draw the hallway outside {P}'s door after they put all their stuff there", su: "scena", adesivi: "🚲🛋️🌵📦" },
    { id: "con-d02", q: "Draw {P}'s balcony as seen from the building across the street", su: "scena", adesivi: "🧦👕🌿🍅🪁" },
    { id: "con-d03", q: "Draw the lobby bulletin board covered in {P}'s notices", su: "scena", adesivi: "📌📝❗😡" },
    { id: "con-d04", q: "Draw the elevator after {P} decorated it “to make it cozy”", su: "scena", adesivi: "🛋️🖼️🕯️🪞" },
    { id: "con-d05", q: "Draw {P}'s mailbox after a month on vacation", su: "scena", adesivi: "✉️📰🍕📦" },
    { id: "con-d06", q: "Draw what {P} sees through the peephole when the bell rings at 3 a.m.", su: "scena", adesivi: "👁️🐒🎅👽" },
    { id: "con-d07", q: "Draw what {P} wears to take out the trash", su: "ritratto", adesivi: "🩴🧖🕶️🗑️" },
    { id: "con-d08", q: "Draw {P}'s look for the residents' meeting", su: "ritratto", adesivi: "📋👓📏🖊️" },
    { id: "con-d09", q: "Draw {P} hauling everything up from the basement in one trip", su: "ritratto", adesivi: "📦🚲🎄🧳🪆" },
    { id: "con-d10", q: "Draw the lobby Christmas tree, decorated by {P}", su: "scena", adesivi: "🎄⭐🎁🧦" },
    { id: "con-d11", q: "Draw {P}'s spy gear for listening in on the neighbors", su: "ritratto", adesivi: "👂🎧📡🔍" },
    { id: "con-d12", q: "Draw the bed {P} builds in the courtyard for the building cat", su: "scena", adesivi: "🐟🥛🛏️🧶" }
  ],
  chi: [
    { id: "con-c01", q: "Who here would drag out the hedge debate at the residents' meeting until midnight?", titolo: "The Hedge Trial" },
    { id: "con-c02", q: "Which one of us would post “Good morning everyone” in the building chat daily, with a flower GIF?", titolo: "Good Morning GIF Machine" },
    { id: "con-c03", q: "Who would dash to the peephole every time they hear the elevator coming?", titolo: "Eye on the Peephole" },
    { id: "con-c04", q: "Which one of us would get so many packages the doorman turns into their personal assistant?", titolo: "Package Avalanche" },
    { id: "con-c05", q: "Who would hang sopping wet laundry right above the downstairs neighbor's clean clothes?", titolo: "Third-Floor Rain Shower" },
    { id: "con-c06", q: "Which one of us would fire up the power drill Sunday at 8 a.m., “just to hang one picture”?", titolo: "Sunday Morning Driller" },
    { id: "con-c07", q: "Who here would greet every neighbor by name… including the cat on the fourth floor?", titolo: "Mayor of the Building" },
    { id: "con-c08", q: "Who would sort their recycling so well they start correcting the neighbors'?", titolo: "Recycling Bin Inspector" },
    { id: "con-c09", q: "Which one of us would get locked out in a bathrobe, having stepped out just to grab a package?", titolo: "Exiled in a Bathrobe" },
    { id: "con-c10", q: "Who would wait behind their door until the hallway is clear, just to avoid everyone?", titolo: "Hallway Ghost" },
    { id: "con-c11", q: "Who would leave their bike in the lobby, where it's banned, with a note: “just five minutes”?", titolo: "Five Minutes Since Forever" },
    { id: "con-c12", q: "Which one of us would offer to water a neighbor's plants… and kill every last one?", titolo: "The Building's Black Thumb" },
    { id: "con-c13", q: "Who would throw a building party in the courtyard, with karaoke till midnight?", titolo: "Courtyard Karaoke King" },
    { id: "con-c14", q: "Who here would bring new neighbors a cake the very day they move in?", titolo: "Welcome Wagon" }
  ]
});

SG_CHIDINOI.posti.push({
  id: "sagra", cod: "sag", nome: "At the County Fair", emoji: "🎡",
  adesivi: "🎡🎠🌭🍖🎈🎯🧸🎺🪗🍭🌽🎟️",
  entrata: [
    "The 47th Annual County Fair. Over by the bandstand: {P}.",
    "Lights, rides, the smell of funnel cake. Tonight the whole town's talking about {P}.",
    "The mayor cuts the ribbon, the band kicks off. On the hot seat: {P}."
  ],
  immagini: [
    { id: "sag-i01", q: "{P} hits the county fair. Who's on stage tonight?", carte: [
      { chi: "dj", faccia: "esulta", t: "A DJ who only plays polka" },
      { chi: "rockstar", faccia: "esulta", t: "The local band, always off-key" },
      { chi: "presentatore", faccia: "furbo", t: "A comic hunting for volunteers" },
      { chi: "clown", faccia: "felice", t: "A clown blowing giant bubbles" }
    ] },
    { id: "sag-i02", q: "There's a mechanical bull at the fair, and everyone looks at {P}. What happens?", carte: [
      { e: "🤠⏱️", t: "Lasts ten seconds: a legend" },
      { e: "💥🐂", t: "Bucked off in half a second" },
      { e: "🐷🙅", t: "“Not after that pulled pork”" },
      { e: "📣🙌", t: "Cheers from behind the fence" }
    ] },
    { id: "sag-i03", q: "What face does {P} make stepping off the Twirl-a-Hurl after ten rounds?", carte: [
      { lui: "esulta", t: "“One more time!”" },
      { lui: "disgusto", t: "Finds a bench, immediately" },
      { lui: "terrore", t: "Hands still clutching the bar" },
      { lui: "indifferente", t: "Had a snack during the ride" }
    ] },
    { id: "sag-i04", q: "Who manages to sell {P} the most useless thing at the fair?", carte: [
      { chi: "contadino", faccia: "furbo", t: "A farmer: ten pounds of zucchini" },
      { chi: "cuoco", faccia: "estasi", t: "The guy selling miracle pans" },
      { chi: "nonna", faccia: "felice", t: "A granny with crocheted doilies" },
      { chi: "bimbo", faccia: "finto", t: "A kid selling painted rocks" }
    ] },
    { id: "sag-i05", q: "At the raffle booth, {P} wins a family-size jar of pickles. What now?", carte: [
      { e: "🥳🫙", t: "Celebrates like it's a new car" },
      { e: "🤲👵", t: "Gives it to the lady beside them" },
      { e: "🔁🎟️", t: "Plays again for a better prize" },
      { e: "🫙🍴", t: "Cracks it open and shares" }
    ] },
    { id: "sag-i06", q: "Tug-of-war between neighborhoods. Who's on {P}'s team?", carte: [
      { chi: "nonno", faccia: "arrabbiato", t: "A grandpa who never lets go" },
      { chi: "calciatore", faccia: "esulta", t: "The high school's star athlete" },
      { chi: "bimbo", faccia: "pensieroso", t: "A very serious six-year-old" },
      { chi: "cuoco", faccia: "felice", t: "The BBQ guy, apron and all" }
    ] },
    { id: "sag-i07", q: "At the shooting gallery, {P} needs one more hit for the big prize. Last shot. What happens?", carte: [
      { e: "🎯😬", t: "Aims for ten seconds, and misses" },
      { e: "🕵️🎯", t: "“This game is rigged!”" },
      { e: "🎯🎉", t: "Bullseye! Jumps for joy" },
      { e: "🔁🎟️", t: "Keeps paying until they win" }
    ] },
    { id: "sag-i08", q: "The local TV station wants to interview {P} about the fair. Who's holding the mic?", carte: [
      { chi: "presentatore", faccia: "estasi", t: "An anchor in a shiny blazer" },
      { chi: "influencer", f: "d", faccia: "felice", t: "A totally lost influencer" },
      { chi: "nonno", faccia: "furbo", t: "Grandpa asking his own questions" },
      { chi: "bimbo", faccia: "esulta", t: "A kid with a toy microphone" }
    ] },
    { id: "sag-i09", q: "Bingo in the square: {P} needs one number. It's called, but someone else yells “Bingo!” first. And {P}?", carte: [
      { e: "📣🙋", t: "Yells “BINGO!” anyway" },
      { e: "🔍🔢", t: "Double-checks every number" },
      { e: "🗑️😔", t: "Crumples up the card" },
      { e: "👏😬", t: "“Congrats,” through gritted teeth" }
    ] },
    { id: "sag-i10", q: "It starts pouring in the middle of the fair. What does {P} do?", carte: [
      { e: "☔🐷", t: "Takes cover in the BBQ tent" },
      { e: "💃🌧️", t: "Dances in the rain" },
      { e: "🚗💨", t: "Runs to the car and peels out" },
      { e: "🗑️🧥", t: "Rocks a trash-bag poncho" }
    ] },
    { id: "sag-i11", q: "{P} loses the raffle by one number. Who's holding the winning ticket, the very next one?", carte: [
      { chi: "bimbo", faccia: "esulta", t: "A kid sobbing with joy" },
      { chi: "nonna", faccia: "furbo", t: "A grandma who wins every year" },
      { chi: "zio", faccia: "sorpreso", t: "Your uncle, who forgot he entered" },
      { chi: "vigile", faccia: "felice", t: "A deputy who was passing by" }
    ] },
    { id: "sag-i12", q: "{P} buys the biggest cotton candy at the fair. What becomes of it?", carte: [
      { e: "😋⚡", t: "Gone before they reach a table" },
      { e: "🤲☁️", t: "A tuft for everybody" },
      { e: "☁️💇", t: "Stuck in their hair in no time" },
      { e: "🏆☁️", t: "Carried around like a trophy" }
    ] },
    { id: "sag-i13", q: "What face does {P} make when the loudspeaker says, “We're out of pulled pork”?", carte: [
      { lui: "triste", t: "Sniffs the air, longingly" },
      { lui: "arrabbiato", t: "Wants a word with the organizers" },
      { lui: "indifferente", t: "Has three sandwiches in a bag" },
      { lui: "furbo", t: "The BBQ guy saved them some" }
    ] },
    { id: "sag-i14", q: "In the parade, who's driving the tractor with {P} on it?", carte: [
      { chi: "contadino", faccia: "sonno", t: "A farmer, at two miles an hour" },
      { chi: "nonno", faccia: "esulta", t: "Grandpa, passing the marching band" },
      { chi: "bimbo", faccia: "furbo", t: "A kid: “It's all straight anyway”" },
      { chi: "vigile", faccia: "arrabbiato", t: "A deputy chasing it on foot" }
    ] },
    { id: "sag-i15", q: "In the sack race, {P} is in the lead at the halfway mark. What happens?", carte: [
      { e: "🙌💥", t: "Celebrates too soon and wipes out" },
      { e: "🏆🛍️", t: "Takes a victory lap in the sack" },
      { e: "🧒🏁", t: "Slows down to let a kid win" },
      { e: "🔁😤", t: "Loses and demands a rematch" }
    ] },
    { id: "sag-i16", q: "The fair parking lot is one big field of mud. What does {P} do?", carte: [
      { e: "🚶📏", t: "Parks a mile away" },
      { e: "🚗💪", t: "Gets stuck: half the town pushes" },
      { e: "🧒🔑", t: "Hands the keys to some teenager" },
      { e: "🚲😎", t: "Rides up on a bike, waving" }
    ] },
    { id: "sag-i17", q: "On the swing ride, who's in the seat behind {P}?", carte: [
      { chi: "bimbo", faccia: "linguaccia", t: "A kid who pushes every lap" },
      { chi: "nonna", faccia: "esulta", t: "Grandma, shrieking with joy" },
      { chi: "cugino", faccia: "furbo", t: "A cousin filming just the screams" },
      { chi: "nonno", faccia: "sonno", t: "Grandpa, dozing off" }
    ] },
    { id: "sag-i18", q: "The fireworks start at eleven. What does {P} do?", carte: [
      { e: "📱🎆", t: "Films it all without looking" },
      { e: "🧐🎆", t: "“Last year's were better, though…”" },
      { e: "😮🎆", t: "“Oooh” louder than the kids" },
      { e: "🙉⏳", t: "Covers ears, counts the minutes" }
    ] },
    { id: "sag-i19", q: "There's a huge line at the funnel cake stand. What does {P} do?", carte: [
      { e: "🗣️🤝", t: "Makes friends with the whole line" },
      { e: "☝️🏃", t: "“Just getting one!” and cuts" },
      { e: "🚗🏘️", t: "Drives to the next county's fair" },
      { e: "📲🧍", t: "Sends a friend to wait in it" }
    ] },
    { id: "sag-i20", q: "{P} ends up marching with the band by mistake. Who's right beside them?", carte: [
      { chi: "nonno", faccia: "pensieroso", t: "Grandpa on drums, off the beat" },
      { chi: "bimbo", faccia: "indifferente", t: "A dead serious kid on triangle" },
      { chi: "vigile", faccia: "furbo", t: "A cop directing traffic and band" },
      { chi: "prof", f: "d", faccia: "estasi", t: "Your old music teacher" }
    ] },
    { id: "sag-i21", q: "{P} wins the grand prize in the fair raffle: a real live piglet. Now what?", carte: [
      { e: "🐷❤️", t: "Takes it home and names it" },
      { e: "🔄🚲", t: "Trades it for second prize" },
      { e: "🐷🏡", t: "Donates it to a local farm" },
      { e: "🐷🤗", t: "Cradles it all night long" }
    ] },
    { id: "sag-i22", q: "The fair makes {P} guest of honor, riding the flower float in a sash. What does {P} do?", carte: [
      { e: "👑👋", t: "Does the royal wave" },
      { e: "💐🫣", t: "Hides behind the flowers" },
      { e: "🍬🎯", t: "Pelts the kids with candy" },
      { e: "🙅➡️", t: "Says no and sends a friend" }
    ] },
    { id: "sag-i23", q: "The BBQ guy vanishes for an hour and leaves {P} in charge, with a line waiting. What happens?", carte: [
      { e: "🥪🥪", t: "Giant sandwiches, zero profit" },
      { e: "🤫🐷", t: "Crispy bits for friends only" },
      { e: "😋🐷", t: "Eats half the hog" },
      { e: "📈🏷️", t: "Jacks up prices and doubles sales" }
    ] },
    { id: "sag-i24", q: "The singer calls {P} on stage for a duet in front of the whole town. What does {P} do?", carte: [
      { e: "🎤🔁", t: "Sings, then demands an encore" },
      { e: "🎤👥", t: "Points the mic at the crowd" },
      { e: "🫣🐷", t: "Disappears behind the BBQ pit" },
      { e: "🎶🤏", t: "Only sings the chorus" }
    ] },
    { id: "sag-i25", q: "What face does {P} make when the fair magician pulls their wallet out of his hat?", carte: [
      { lui: "sorpreso", t: "Frantically pats every pocket" },
      { lui: "terrore", t: "“Put it back. Put it BACK!”" },
      { lui: "esulta", t: "Applauds: trick of the century" },
      { lui: "furbo", t: "Was in on it with the magician" }
    ] },
    { id: "sag-i26", q: "{P} is judging the pie contest. The worst one is by a friend's grandma. What do they do?", carte: [
      { e: "🔟🤝", t: "High score, out of friendship" },
      { e: "🗣️🪶", t: "The truth, very gently" },
      { e: "🍰🔁", t: "“Another bite, just to be sure”" },
      { e: "🙅🍴", t: "Declares themself unqualified" }
    ] }
  ],
  scrivi: [
    { id: "sag-s01", q: "At the dance in the square, the oldest lady asks {P} to dance. Mid-twirl she whispers: “___”", riserve: ["You've been on my feet for three songs","I danced better than this in '72","Smile: the whole town's watching"] },
    { id: "sag-s02", q: "{P} invents a brand-new festival for the town. What's it called?", riserve: ["The Rolling Meatball Festival","Never-Ending Sandwich Days","The Miracle Potato Peeler Jubilee"] },
    { id: "sag-s03", q: "{P} writes on the sign at their fair booth: “___”", riserve: ["Free samples: ONE each, Gary","If you're not buying, at least smile","Will trade for beef jerky"] },
    { id: "sag-s04", q: "At the BBQ stand, {P} orders a sandwich “just how I like it”: “___”", riserve: ["Double crispy bits, bun optional","Same as the mayor's, but taller","One for now, one for the ride home"] },
    { id: "sag-s05", q: "The town hands {P} the keys to the fair. What's the first decree?", riserve: ["Free BBQ on your birthday","No closing before 3 a.m.","The Twirl-a-Hurl now spins backward"] },
    { id: "sag-s06", q: "The head of the fair committee thanks {P} from the stage because they ___", riserve: ["ate half a hog, no bread","found the band's missing trombone","pushed twelve cars out of the mud"] },
    { id: "sag-s07", q: "{P} wins “Best Sauce in the County.” The secret, they say, is ___", riserve: ["a cup of patience and a pinch of Grandma","cooking it during the game","tasting it every five minutes"] },
    { id: "sag-s08", q: "The band asks {P} to name the march they should play. What do they pick?", riserve: ["March of the Victorious Hog","The Flying Funnel Cake Polka","Ode to the Corn Dog"] },
    { id: "sag-s09", q: "It's the town talent show. {P}'s talent is ___", riserve: ["doing turkey calls","cracking walnuts one-handed","naming all 50 states in a minute"] },
    { id: "sag-s10", q: "At the “Guess the Weight of the Ham” booth, {P} writes on their slip: “___”", riserve: ["Same as my vacation suitcase","Exactly one ham","Let me taste it and I'll tell you"] },
    { id: "sag-s11", q: "The mayor introduces {P} from the stage to the whole town: “Please welcome ___”", riserve: ["who cleaned out the funnel cakes by nine","the 2026 Twirl-a-Hurl legend","somebody's relative… just clap"] },
    { id: "sag-s12", q: "{P} can't find the car in the fair lot. How do they describe it to the deputy? “___”", riserve: ["Gray and muddy, like all of them","The one with my piglet in it","The radio's on. I think"] },
    { id: "sag-s13", q: "At 2 a.m. they're tearing down the booths and {P} is still there. What do they tell the volunteers?", riserve: ["Any leftover pork? Asking for a friend","I'll help, but sandwich first","I'm sleeping here, if that's okay"] },
    { id: "sag-s14", q: "{P} records the radio ad for the fair: “Come on down to the fair, ___”", riserve: ["where bingo goes till sunrise","parking's only a mile away","and the Twirl-a-Hurl shows no mercy"] },
    { id: "sag-s15", q: "{P} leaves the fair with a giant stuffed animal and names it. What's the name?", riserve: ["Sir Porkchop","Mr. Funnel Cake","Captain Twirl-a-Hurl"] },
    { id: "sag-s16", q: "{P} wants a free ride on the bumper cars. To the ticket guy: “___”", riserve: ["The mayor's my cousin","It's my birthday. Almost","I won't bump anyone, I swear"] },
    { id: "sag-s17", q: "{P} is volunteering at the fair. What does their name tag say?", riserve: ["STAFF (don't ask me anything)","Napkin Security","Head of Funnel Cakes (in training)"] }
  ],
  disegna: [
    { id: "sag-d01", q: "Draw {P} as the bandleader, with a feathered hat and a huge mustache", su: "ritratto", adesivi: "🪶🎺🥁" },
    { id: "sag-d02", q: "Draw {P} in their neighborhood's colors for the big donkey race", su: "ritratto", adesivi: "🐴🚩🛡️🎽" },
    { id: "sag-d03", q: "Draw {P} dressed as a vegetable for the float parade", su: "ritratto", adesivi: "🥕🍆🧅🌽🥬" },
    { id: "sag-d04", q: "Draw {P} wearing every prize they won at the shooting gallery", su: "ritratto", adesivi: "🐟🦄🎈🧸" },
    { id: "sag-d05", q: "Draw a caricature of {P}: blow up their biggest obsession", su: "ritratto", adesivi: "🎨🖌️👑" },
    { id: "sag-d06", q: "Draw the pig roast mascot that {P} came up with", su: "scena", adesivi: "🐷👑🧢🎉" },
    { id: "sag-d07", q: "Draw the brand-new carnival ride invented by {P}", su: "scena", adesivi: "🌀🚀🐉🎢" },
    { id: "sag-d08", q: "Draw the bumper car arena when {P} is driving", su: "scena", adesivi: "🚗💥🚧⭐" },
    { id: "sag-d09", q: "Draw {P}'s view from the Ferris wheel, stuck up there for half an hour", su: "scena", adesivi: "🎡🌭🐄⛪🎪" },
    { id: "sag-d10", q: "Draw the bounce house {P} wishes the fair had", su: "scena", adesivi: "🏰🐳🦖🎈" },
    { id: "sag-d11", q: "Draw {P}'s map of the fair: only the places to eat", su: "scena", adesivi: "🗺️📍🍕🥨" },
    { id: "sag-d12", q: "Draw the fair poster with {P} as the face of it", su: "bianco", adesivi: "📜⭐📣" }
  ],
  chi: [
    { id: "sag-c01", q: "Which one of us would enter the pie-eating contest and get disqualified for cheating?", titolo: "Banned From Pie" },
    { id: "sag-c02", q: "Who, after an hour at the fair, would know everyone by name and already have a local nickname?", titolo: "Honorary Townie" },
    { id: "sag-c03", q: "Which one of us would get stuck slow dancing with an 80-year-old lady and never escape?", titolo: "Slow Dance Hostage" },
    { id: "sag-c04", q: "Who would get in a bumper car just to hunt down the same person for the whole ride?", titolo: "Bumper Car Vendetta" },
    { id: "sag-c05", q: "Which one of us would climb onto the display tractor and get a hundred photos at the wheel?", titolo: "Farmer for a Day" },
    { id: "sag-c06", q: "Who here would get their palm read at a booth and believe every single word?", titolo: "Fortune Booth Believer" },
    { id: "sag-c07", q: "Which one of us would accidentally end up running next year's fair committee?", titolo: "Accidental Chairperson" },
    { id: "sag-c08", q: "Who would come home from the fair with a goldfish they won and nowhere to put it?", titolo: "Homeless Goldfish" },
    { id: "sag-c09", q: "Who could get the BBQ guy to hand over the crispy end piece, every single time?", titolo: "Crispy Bits VIP" },
    { id: "sag-c10", q: "Which one of us would make it to the top of the greased pole… and not be able to get down?", titolo: "Stuck on the Greased Pole" },
    { id: "sag-c11", q: "Who would challenge the town's old-timers at cornhole and get absolutely destroyed?", titolo: "Cornhole Humiliation" },
    { id: "sag-c12", q: "Which one of us would spend an hour at the sweets booth scoring free samples?", titolo: "Free Sample, Thank You" },
    { id: "sag-c13", q: "Who here would get talked into taking a spin on the kiddie ponies?", titolo: "Tiny Pony, Big Rider" },
    { id: "sag-c14", q: "Who would spend the whole fair looking for the fried pickle stand that was there “last year, I swear”?", titolo: "The Phantom Stand" }
  ]
});

SG_CHIDINOI.posti.push({
  id: "pronto", cod: "pro", nome: "At the Emergency Room", emoji: "🚑",
  adesivi: "🩹🩼🧊🌡️🛏️🍮☕🎈🖊️🧸🪑🔢",
  entrata: [
    "Waiting room, ticket number 214. They're calling 38. Hang in there, {P}.",
    "Lowest priority, plastic chair, vending machine coffee. {P}, you're up.",
    "Nothing serious, everyone swears. Except {P}, who already texted the whole family."
  ],
  immagini: [
    { id: "pro-i01", q: "Who takes {P} to the emergency room?", carte: [
      { chi: "mamma", faccia: "terrore", t: "Mom, with a packed suitcase" },
      { chi: "nonno", faccia: "furbo", t: "Grandpa: he knows every doctor" },
      { chi: "cugino", faccia: "esulta", t: "Your cousin, filming everything" },
      { chi: "vicino", faccia: "sonno", t: "A neighbor: the only one awake" }
    ] },
    { id: "pro-i02", q: "The ER tags {P} as non-urgent: a six-hour wait. What does {P} do?", carte: [
      { e: "🛋️🤝", t: "Gets comfy and befriends everyone" },
      { e: "⏰❓", t: "Asks “How much longer?” nonstop" },
      { e: "🏠🙄", t: "“I'm cured now,” and goes home" },
      { e: "📱🔴", t: "Livestreams the whole thing" }
    ] },
    { id: "pro-i03", q: "What face does {P} make finding out, after six hours, they've been waiting in the wrong wing?", carte: [
      { lui: "arrabbiato", t: "Demands to be seen right here, now" },
      { lui: "triste", t: "Gets back in line from scratch" },
      { lui: "sorpreso", t: "“But the sign said so!”" },
      { lui: "indifferente", t: "Was only there for coffee anyway" }
    ] },
    { id: "pro-i04", q: "They finally call {P}. Who's waiting in the exam room?", carte: [
      { chi: "dottore", faccia: "sonno", t: "A doctor 30 hours into a shift" },
      { chi: "dottore", f: "d", faccia: "estasi", t: "A doctor who laughs at everything" },
      { chi: "prof", faccia: "pensieroso", t: "A trainee holding the textbook" },
      { chi: "infermiere", faccia: "furbo", t: "A nurse who does impressions" }
    ] },
    { id: "pro-i05", q: "The nurse is about to give {P} a shot. What does {P} do?", carte: [
      { e: "👁️💉", t: "Stares at the needle, unblinking" },
      { e: "🙈🎶", t: "Looks away and hums a tune" },
      { e: "❓🔁", t: "“Do I really need it?” x5" },
      { e: "😂🃏", t: "Tells jokes to stay distracted" }
    ] },
    { id: "pro-i06", q: "Who's been in the waiting room even longer than {P}?", carte: [
      { chi: "calciatore", faccia: "triste", t: "A soccer player still flopping" },
      { chi: "bimbo", faccia: "imbarazzo", t: "A kid with a bucket on his head" },
      { chi: "supereroe", faccia: "finto", t: "A superhero who fell off a couch" },
      { chi: "nonna", faccia: "felice", t: "A grandma with lunch for everyone" }
    ] },
    { id: "pro-i07", q: "The doctor asks {P}, “You're getting a cast. What color?” What do they pick?", carte: [
      { e: "💗", t: "Hot pink, no hesitation" },
      { e: "🪖🌿", t: "Camo, action-movie style" },
      { e: "⬜✍️", t: "White, so everyone can sign it" },
      { e: "✨💎", t: "“Got one with glitter?”" }
    ] },
    { id: "pro-i08", q: "Who landed {P} in the emergency room?", carte: [
      { chi: "bimbo", faccia: "furbo", t: "A little nephew on his scooter" },
      { chi: "nonna", faccia: "felice", t: "Grandma: “Taste this, it's hot”" },
      { chi: "allenatore", faccia: "esulta", t: "A personal trainer, on day one" },
      { e: "🐕💨", t: "The dog, who spotted a cat" }
    ] },
    { id: "pro-i09", q: "The nurse asks {P}, “On a scale of 1 to 10, how bad is it?” What does {P} say?", carte: [
      { e: "🔟😭", t: "Ten, with tears in their eyes" },
      { e: "3️⃣😤", t: "Three, so they don't look weak" },
      { e: "🎭1️⃣1️⃣", t: "“Eleven,” very dramatically" },
      { e: "🤔7️⃣", t: "Ponders: “Seven and a half”" }
    ] },
    { id: "pro-i10", q: "What face does {P} make when the doctor looks at the X-ray and only says “Hmm”?", carte: [
      { lui: "terrore", t: "Calls Mom immediately" },
      { lui: "pensieroso", t: "Reads the X-ray upside down" },
      { lui: "indifferente", t: "Is already thinking about pudding" },
      { lui: "finto", t: "Smiles, hoping for a “never mind”" }
    ] },
    { id: "pro-i11", q: "Two hours of observation: who's in the bed next to {P}?", carte: [
      { chi: "nonno", faccia: "felice", t: "Shows you his X-rays since 1970" },
      { chi: "influencer", faccia: "finto", piu: { mano: "telefono" }, t: "Vlogging: “Day 1 in the hospital”" },
      { chi: "cuoco", faccia: "disgusto", t: "Rates the broth like a food critic" },
      { chi: "bimbo", faccia: "esulta", t: "Rides the electric bed up & down" }
    ] },
    { id: "pro-i12", q: "The doctor tells {P}, “Nothing serious, you can go home.” What does {P} do?", carte: [
      { e: "🦘🚪", t: "Skips right out the door" },
      { e: "🩻🙏", t: "Wants an X-ray anyway" },
      { e: "📄😏", t: "Asks for a two-day sick note" },
      { e: "😞🦴", t: "Is bummed: they wanted a cast" }
    ] },
    { id: "pro-i13", q: "{P}'s mom is there, answering all the doctor's questions for them. What does {P} do?", carte: [
      { e: "🤐👍", t: "Lets her talk: it's faster" },
      { e: "☝️🔁", t: "Corrects her on every detail" },
      { e: "🙅👩", t: "Mouths, “Don't listen to her”" },
      { e: "😳⬆️", t: "Stares at the ceiling, mortified" }
    ] },
    { id: "pro-i14", q: "{P} twisted an ankle and is wheeled to X-ray on a gurney. Who's pushing?", carte: [
      { chi: "infermiere", faccia: "esulta", t: "A nurse who takes corners fast" },
      { chi: "nonno", faccia: "furbo", t: "A grandpa passing everyone" },
      { chi: "cugino", faccia: "linguaccia", t: "Your cousin going “vroom vroom”" },
      { chi: "bimbo", faccia: "triste", t: "A kid who wants to trade places" }
    ] },
    { id: "pro-i15", q: "The doctor orders {P} a week of total rest. How do they spend it?", carte: [
      { e: "🛋️👑", t: "Gets it all delivered to the couch" },
      { e: "⚽🤫", t: "Playing pickup soccer by day two" },
      { e: "📞🔁", t: "Calls everyone to tell the story" },
      { e: "📸🩹", t: "Posts a daily bandage pic" }
    ] },
    { id: "pro-i16", q: "The nurse puts a name bracelet on {P}… spelled wrong. What does {P} do?", carte: [
      { e: "✏️🔤", t: "Gets every letter corrected" },
      { e: "🆕😎", t: "Keeps it: that's their name now" },
      { e: "👑📝", t: "Adds “Your Majesty” to it" },
      { e: "📸😂", t: "Snaps a pic for the group chat" }
    ] },
    { id: "pro-i17", q: "The board skips right past {P}'s number. Who's cutting in line?", carte: [
      { chi: "re", faccia: "indifferente", t: "A guy in a crown: “In a hurry”" },
      { chi: "nonno", faccia: "furbo", t: "“I golf with the chief of staff”" },
      { chi: "sposo", faccia: "imbarazzo", t: "A groom who slipped on the cake" },
      { chi: "cowboy", faccia: "triste", t: "A cowboy from a theme party" }
    ] },
    { id: "pro-i18", q: "The waiting room TV has been stuck on a mattress infomercial for three hours. What does {P} do?", carte: [
      { e: "🛏️📞", t: "Ends up ordering one" },
      { e: "🔍📺", t: "Hunts everywhere for the remote" },
      { e: "🎙️📺", t: "Does play-by-play for the room" },
      { e: "😴🛏️", t: "Dozes off: those mattresses work" }
    ] },
    { id: "pro-i19", q: "What face does {P} make when the cast starts itching and they can't scratch it?", carte: [
      { lui: "furbo", t: "Already has a knitting needle" },
      { lui: "triste", t: "Suffers, staring at the ceiling" },
      { lui: "arrabbiato", t: "Wants it off, right now" },
      { lui: "sonno", t: "Feels nothing: sound asleep" }
    ] },
    { id: "pro-i20", q: "The doctor recognizes {P}: “You again? That's three times this month!” What does {P} do?", carte: [
      { e: "😄👨‍⚕️", t: "Asks how the family's doing" },
      { e: "🙏🆕", t: "“This time's different, I swear”" },
      { e: "👉🧑‍🤝‍🧑", t: "“I'm here for a friend”" },
      { e: "💳🎁", t: "Asks if there's a punch card" }
    ] },
    { id: "pro-i21", q: "Someone in the waiting room mistakes {P} for the doctor and asks for advice. What does {P} do?", carte: [
      { e: "🩺🤓", t: "Very serious, totally made-up tips" },
      { e: "🙅🩺", t: "Sets them straight right away" },
      { e: "👉👨‍⚕️", t: "Sends them to the nurse" },
      { e: "👂😌", t: "Listens to it all and nods" }
    ] },
    { id: "pro-i22", q: "The nurse calls out {P}'s childhood nickname, since Mom filled out the form. What does {P} do?", carte: [
      { e: "🙋🌟", t: "Stands and waves like a star" },
      { e: "⏳🤐", t: "Waits for them to say the real one" },
      { e: "🧥🙈", t: "Gets up with their hood on" },
      { e: "😂🪑", t: "Laughs too hard to stand up" }
    ] },
    { id: "pro-i23", q: "Who visits {P} with the most ridiculous gift?", carte: [
      { chi: "zia", faccia: "felice", t: "Auntie, with a tray of lasagna" },
      { chi: "clown", faccia: "esulta", t: "A hospital clown, all to yourself" },
      { chi: "cugino", faccia: "indifferente", t: "Your cousin: the wrong charger" },
      { chi: "capo", faccia: "finto", t: "The boss: “Brought your laptop”" }
    ] },
    { id: "pro-i24", q: "What does {P} bring to survive the wait at the ER?", carte: [
      { e: "🧩✏️", t: "Grandpa's crossword book" },
      { e: "🥪🥪", t: "Sandwiches for the whole room" },
      { e: "🎧📺", t: "Headphones and three shows" },
      { e: "🛏️🧸", t: "A pillow and a stuffed animal" }
    ] },
    { id: "pro-i25", q: "{P} walks into the ER with a finger stuck in a jelly jar. What do they do?", carte: [
      { e: "🫙👋", t: "Waves hi with the jar" },
      { e: "🧥🤫", t: "Hides the hand in their jacket" },
      { e: "🔬🤓", t: "“It's a science experiment”" },
      { e: "🤳🫙", t: "A selfie for the memories" }
    ] }
  ],
  scrivi: [
    { id: "pro-s01", q: "The doctor asks {P}, “So how did this happen?” What does {P} say?", riserve: ["I did a cartwheel for Grandma","The couch moved on its own","I was chasing the cat. The cat won"] },
    { id: "pro-s02", q: "The nurse asks for an emergency contact. {P} says, “Call ___”", riserve: ["Grandma: she'll beat the ambulance","nobody, or the whole town will show up","my cousin, but don't say why"] },
    { id: "pro-s03", q: "Before going into the exam room, {P} tells whoever came along: “___”", riserve: ["If I scream, I'm faking","Hold my snack. I want it back whole","Whatever I say, just nod"] },
    { id: "pro-s04", q: "{P} has number 214 and they're calling 38. They text the group chat: “___”", riserve: ["Number 37 invited me to their wedding","Some old guy wants to adopt me","Bring dinner. For eight"] },
    { id: "pro-s05", q: "{P} fills out the check-in form. Under “Notes,” they write: “___”", riserve: ["I bite if you give me a shot","I like chocolate pudding","I'm just here as a plus-one"] },
    { id: "pro-s06", q: "{P} posts about the accident to impress people. What does it say?", riserve: ["Injured on a mission. Mission: kitchen","I saved a cat. The cat's fine","Can't say more. It's classified"] },
    { id: "pro-s07", q: "The nurse rips {P}'s bandage off in one go. What does {P} yell?", riserve: ["Mom! Mommyyyy!","Careful, that bandage was vintage","We had really bonded!"] },
    { id: "pro-s08", q: "In the waiting room, {P} starts a group chat with the other patients. What's it called?", riserve: ["The Non-Urgent Crew","Vending Machine Survivors","Plastic Chairs Forever"] },
    { id: "pro-s09", q: "The doctor writes {P} a prescription. It says: “___”", riserve: ["Couch and TV, three times a day","No dance challenges for six months","Ice cream, only when it hurts"] },
    { id: "pro-s10", q: "Before the X-ray the tech says, “Hold still.” {P} lasts three seconds, then: “___”", riserve: ["My nose itches, it's an emergency","Can I at least breathe?","Do it over, my eyes were closed"] },
    { id: "pro-s11", q: "{P} wants out in time to catch the game. They swear to the nurse: “___”", riserve: ["Look, I can walk just fine. Ow","It's just a scratch, casts are trendy","I'll be back tomorrow, with pizza"] },
    { id: "pro-s12", q: "The nurse asks {P}, “Any allergies?” {P} says, “Yes, ___”", riserve: ["to waits longer than six hours","to numbers that never get called","to shots. And questions"] },
    { id: "pro-s13", q: "{P} finally gets called, stands up, and tells the whole room: “___”", riserve: ["I made it! I love you all!","Farewell, my non-urgent friends","You can have my chair: it's warm"] },
    { id: "pro-s14", q: "The hospital vending machine eats {P}'s dollar. They stick a note on it: “___”", riserve: ["You owe me a dollar and my dignity","I gave you everything. You gave nothing","I'll get my pudding elsewhere"] },
    { id: "pro-s15", q: "A kid in the waiting room asks {P}, “What happened to you?” What do they say?", riserve: ["I fought a dragon. The dragon won","A penguin bit me, honest","I ate too many vegetables"] },
    { id: "pro-s16", q: "{P} asks the nurse for something special to get through the wait. What is it?", riserve: ["A pillow and the doctors' Wi-Fi","Pudding. Two. Make it three","To call me before number 38"] },
    { id: "pro-s17", q: "{P} shows up in an ambulance for something tiny. Climbing out, they tell the EMTs: “___”", riserve: ["Thanks for the ride, I'll walk from here","We coulda skipped the siren","Can you drop me off at home after?"] }
  ],
  disegna: [
    { id: "pro-d01", q: "Draw {P}'s arm cast covered in signatures, hearts, and messages", su: "ritratto", adesivi: "✍️❤️⭐" },
    { id: "pro-d02", q: "Draw {P} wrapped up like a mummy, with a bandage on their nose", su: "ritratto", adesivi: "🧻🩹" },
    { id: "pro-d03", q: "Draw {P} with a neck brace, a leg cast, and superfan crutches", su: "ritratto", adesivi: "🧣📣⚽" },
    { id: "pro-d04", q: "Draw {P} with the world's biggest bandage and a lollipop", su: "ritratto", adesivi: "🍭" },
    { id: "pro-d05", q: "Draw {P} in a white coat with a stethoscope and glasses, seeing patients", su: "ritratto", adesivi: "🩺👓📋" },
    { id: "pro-d06", q: "Draw {P} after nine hours in the waiting room: blanket and snacks", su: "ritratto", adesivi: "🧣🍫🛌" },
    { id: "pro-d07", q: "Draw the waiting room after {P} redecorated it to get comfy", su: "scena", adesivi: "🛋️🪴📺🛁" },
    { id: "pro-d08", q: "Draw the family's banner for {P} coming home from the ER", su: "scena", adesivi: "🎉🎈📣🏠" },
    { id: "pro-d09", q: "Draw the world's comfiest waiting chair, invented by {P}", su: "scena", adesivi: "☁️🛋️🔌🍿" },
    { id: "pro-d10", q: "Draw {P}'s hospital bed after a whole day of visitors", su: "scena", adesivi: "🎈💐🍫📦" },
    { id: "pro-d11", q: "Draw {P}'s custom ambulance", su: "scena", adesivi: "🚑🎵💡🌈" },
    { id: "pro-d12", q: "Draw {P}'s X-ray: you can see everything they ate today", su: "bianco", adesivi: "🍕🍝🍩🧦" }
  ],
  chi: [
    { id: "pro-c01", q: "Which one of us would land in the ER after slipping on the floor Mom just mopped?", titolo: "Wet Floor Wipeout" },
    { id: "pro-c03", q: "Who would go to the ER for a splinter and alert the entire family?", titolo: "Splinter Drama" },
    { id: "pro-c04", q: "Which one of us would show up at the ER in dinosaur pajamas without even noticing?", titolo: "Dino Pajamas" },
    { id: "pro-c05", q: "Who would tour the whole hospital during the wait and come back with a map of the best bathrooms?", titolo: "Best Restrooms Guide" },
    { id: "pro-c06", q: "Who here would look up a bruise online and walk in with three diagnoses ready to go?", titolo: "Dr. Internet" },
    { id: "pro-c07", q: "Which one of us would end up in the ER from trying a dance they saw online?", titolo: "Dance Challenge Casualty" },
    { id: "pro-c08", q: "Who would be in the waiting room applauding every time a number gets called?", titolo: "Cheering for Ticket Numbers" },
    { id: "pro-c09", q: "Which one of us would bring the whole family to the ER, cousins included?", titolo: "ER Motorcade" },
    { id: "pro-c10", q: "Who would take a friend to the ER and end up getting examined instead?", titolo: "Patient by Mistake" },
    { id: "pro-c11", q: "Which one of us would keep using the crutches long after that sprain healed?", titolo: "Crutches for Life" },
    { id: "pro-c12", q: "Who could get three pudding cups out of the nurse just by smiling?", titolo: "Three-Pudding Smile" },
    { id: "pro-c13", q: "Who would be five minutes into a nap on the chair right when their number finally gets called?", titolo: "Slept Through Their Number" },
    { id: "pro-c14", q: "Which one of us would go back to the ER the next day with donuts for the nurses?", titolo: "Donuts for the Night Shift" }
  ]
});
