/* DATI in inglese americano — «Chi di Noi?», file 1
   Stessa forma del file italiano, SPENTO: non lo carica nessuno. Fatto con D:/SG-carte-lingue (24 dic 2026).
   Voci lasciate fuori: docs/inglese/ . Cosa serve al gioco per usarlo: docs/giochi/chidinoi.md, docs/giochi/sipero.md */
window.SG_CHIDINOI = window.SG_CHIDINOI || { posti: [], comuni: [] };

SG_CHIDINOI.posti.push({
  id: "prigione", cod: "pri", nome: "In the Slammer", emoji: "🔒",
  adesivi: "🛏️🪑🚽🧻🥄🕯️🖼️🪴📺🐀🔑⛓️",
  entrata: [
    "Cell 17, lovely view of the yard. New inmate: {P}. Crime: finished the coffee.",
    "{P}'s sentence: locked up until they learn to put the shopping cart back.",
    "Quiet on the block! Here's {P}, already asking what time dinner is."
  ],
  immagini: [
    { id: "pri-i01", q: "Who would {P}'s cellmate be?", carte: [
      { chi: "detenuto", faccia: "furbo", piu: { mano: "microfono" }, t: "Sings opera at 3 in the morning" },
      { chi: "nonno", faccia: "felice", piu: { mano: "libro" }, t: "In for 40 years, knows everything" },
      { chi: "mago", faccia: "pensieroso", t: "Swears he can walk through walls" },
      { chi: "contadino", faccia: "estasi", t: "Grows tomatoes in the sink" }
    ] },
    { id: "pri-i02", q: "Who's the public defender {P} gets stuck with?", carte: [
      { chi: "avvocato", faccia: "sonno", t: "Dozes off at “Good morning”" },
      { chi: "cugino", faccia: "finto", piu: { mano: "libro" }, t: "Your cousin, failed the bar twice" },
      { chi: "zio", faccia: "furbo", t: "Your uncle: “I watch crime shows”" },
      { chi: "avvocato", f: "d", faccia: "arrabbiato", t: "Fights with the judge. And you." }
    ] },
    { id: "pri-i03", q: "Who's the guard on the cell block where {P} ends up?", carte: [
      { chi: "secondino", faccia: "felice", piu: { mano: "tazza" }, t: "Brings you coffee and the gossip" },
      { chi: "secondino", faccia: "arrabbiato", t: "Blows the whistle when you snore" },
      { chi: "secondino", f: "d", faccia: "innamorato", piu: { mano: "libro" }, t: "Reads poetry out loud in the hall" },
      { chi: "secondino", faccia: "furbo", piu: { mano: "telefono" }, t: "Started a Block B group chat" }
    ] },
    { id: "pri-i04", q: "Who shows up to see {P} on visiting day?", carte: [
      { chi: "mamma", faccia: "arrabbiato", t: "Mom: “What did I tell you?”" },
      { chi: "nonna", faccia: "furbo", t: "Grandma, with a “special” cake" },
      { chi: "cugino", faccia: "indifferente", t: "Your cousin: he wants your room" },
      { chi: "zia", faccia: "sorpreso", t: "Your aunt: “Are they feeding you?”" }
    ] },
    { id: "pri-i05", q: "Who's the warden at the prison where {P} ends up?", carte: [
      { chi: "capo", faccia: "felice", piu: { mano: "tazza" }, t: "Holds Monday meetings with inmates" },
      { chi: "prof", faccia: "pensieroso", t: "Gives pop quizzes" },
      { chi: "re", faccia: "indifferente", t: "Insists on “Your Highness”" },
      { chi: "cuoco", faccia: "estasi", t: "Only cares about the Sunday menu" }
    ] },
    { id: "pri-i06", q: "Who keeps {P} company out in the yard?", carte: [
      { chi: "detenuto", faccia: "pensieroso", piu: { occhiali: "tondi" }, t: "The philosopher: only talks stars" },
      { chi: "detenuto", faccia: "esulta", t: "Makes you count his push-ups" },
      { chi: "nonno", faccia: "furbo", piu: { cappello: "coppola" }, t: "Escaped in '72, came back to eat" },
      { chi: "clown", faccia: "felice", t: "Juggles the lunch oranges" }
    ] },
    { id: "pri-i07", q: "Who's the witness that gets {P} locked up?", carte: [
      { chi: "vicino", faccia: "arrabbiato", t: "The downstairs guy: hears it all" },
      { chi: "nonna", faccia: "pensieroso", piu: { occhiali: "grandi" }, t: "The lady at the window since 1987" },
      { chi: "bimbo", faccia: "furbo", piu: { mano: "lecca" }, t: "The kid who filmed the whole thing" },
      { chi: "vigile", faccia: "indifferente", t: "The cop ticketing you since 2016" }
    ] },
    { id: "pri-i08", q: "Who's {P}'s partner for the big prison break?", carte: [
      { chi: "mago", faccia: "furbo", t: "The magician: “I'll vanish us”" },
      { chi: "scout", faccia: "esulta", t: "Had a bag packed for six months" },
      { chi: "nonno", faccia: "pensieroso", t: "Grandpa: knows every manhole" },
      { chi: "influencer", faccia: "estasi", t: "Wants to livestream the escape" }
    ] },
    { id: "pri-i09", q: "Who's the prison librarian picking out books for {P}?", carte: [
      { chi: "prof", faccia: "furbo", piu: { mano: "libro" }, t: "Only books on famous jailbreaks" },
      { chi: "nonno", faccia: "felice", t: "Reads you every one, out loud" },
      { chi: "mago", faccia: "pensieroso", t: "Lockpicking books, “as a hobby”" },
      { chi: "detenuto", faccia: "linguaccia", piu: { occhiali: "tondi" }, t: "Spoils the ending right away" }
    ] },
    { id: "pri-i10", q: "Who's the judge at {P}'s trial?", carte: [
      { chi: "giudice", faccia: "sonno", t: "Sleeps through the whole defense" },
      { chi: "giudice", f: "d", faccia: "arrabbiato", t: "Ten years for bad parking" },
      { chi: "giudice", faccia: "felice", piu: { mano: "pallone" }, t: "In a rush: the game's at 8" },
      { chi: "giudice", faccia: "estasi", piu: { mano: "microfono" }, t: "Sings the verdict" }
    ] },
    { id: "pri-i11", q: "It's meatloaf in the chow hall for the fourth night in a row. What does {P} do?", carte: [
      { e: "🍲😋", t: "Eats it and asks for seconds" },
      { e: "📝✊", t: "Starts an anti-meatloaf petition" },
      { e: "🍮🔁", t: "Trades it for a pudding cup" },
      { e: "🥖", t: "Lives on bread till Sunday" }
    ] },
    { id: "pri-i12", q: "The cell has one TV, two channels and one remote. How does {P} handle it?", carte: [
      { e: "📺👑", t: "Always picks what's on" },
      { e: "🤝📺", t: "Befriends whoever has the remote" },
      { e: "📖😤", t: "Reads and complains about volume" },
      { e: "📅📺", t: "Makes a schedule on the wall" }
    ] },
    { id: "pri-i13", q: "You need a tough nickname in the yard. What does {P} go by?", carte: [
      { e: "🦈", t: "“The Shark” (can't swim)" },
      { e: "🎓", t: "“Professor” (fixes the graffiti)" },
      { e: "🥄", t: "“Lil' Spoon”" },
      { e: "🙋", t: "Full name, please and thank you" }
    ] },
    { id: "pri-i14", q: "One night {P} finds a hole in the cell wall. What do they do?", carte: [
      { e: "🪥🤫", t: "Toothpastes it shut, tells no one" },
      { e: "🕳️😩", t: "Crawls in and gets stuck halfway" },
      { e: "🗣️🌙", t: "Chats with next door till sunrise" },
      { e: "🩴💨", t: "Bolts immediately, in flip-flops" }
    ] },
    { id: "pri-i15", q: "{P} gets thirty days in solitary. How do they spend them?", carte: [
      { e: "🧱💬", t: "Talks to the wall, names it Gary" },
      { e: "💪", t: "A thousand push-ups a day" },
      { e: "😴", t: "Sleeps: finally, some quiet" },
      { e: "🔢", t: "Counts the tiles. Then recounts." }
    ] },
    { id: "pri-i16", q: "{P}'s cell has bunk beds. How do you settle who gets the top?", carte: [
      { e: "🏃🛏️", t: "Climbs up before saying hello" },
      { e: "🙂😒", t: "“You pick!” Then complains" },
      { e: "💪🤝", t: "Arm wrestling, best of five" },
      { e: "🪙🔁", t: "Coin toss. Loses, says best of 3" }
    ] },
    { id: "pri-i17", q: "It's the prison Christmas pageant. What part does {P} play?", carte: [
      { e: "🌟🎭", t: "Demands the lead role" },
      { e: "🎬📝", t: "Directs and rewrites everything" },
      { e: "🎄", t: "Plays a tree. Zero lines." },
      { e: "🤒", t: "Stomachache the day before" }
    ] },
    { id: "pri-i18", q: "The new inmate sits in {P}'s spot at lunch. What happens?", carte: [
      { e: "📜🗣️", t: "Explains the rules for 30 minutes" },
      { e: "👀", t: "Stares until the new guy moves" },
      { e: "🥺", t: "Switches tables, feelings hurt" },
      { e: "🍮😈", t: "Steals his pudding as payback" }
    ] },
    { id: "pri-i19", q: "{P} actually escapes! Three hours later, they're found. Where?", carte: [
      { e: "👵🍝", t: "At the table at Mom's house" },
      { e: "🍕🧾", t: "At a pizza place, can't pay" },
      { e: "🚗🔄", t: "Circling the parking lot, lost" },
      { e: "🚪🛏️", t: "At the gate: forgot their pillow" }
    ] },
    { id: "pri-i20", q: "“Name the snack thief and you get out a month early.” {P} knows who it is. What now?", carte: [
      { e: "🗣️📅", t: "Talks instantly: a month's a month" },
      { e: "🤐", t: "Lips sealed: snitches get stitches" },
      { e: "🤝✌️", t: "Haggles: “Make it two months”" },
      { e: "🍫➗", t: "Takes half the snacks as a bribe" }
    ] },
    { id: "pri-i21", q: "Money's no good in prison. What does {P} use to pay for favors?", carte: [
      { e: "🍫", t: "Chocolate, one square at a time" },
      { e: "🧻✨", t: "Two-ply toilet paper: ultra rare" },
      { e: "✂️💇", t: "Haircuts (no mirror provided)" },
      { e: "🗣️👂", t: "Fresh gossip from Block B" }
    ] },
    { id: "pri-i22", q: "What is {P} hiding under their mattress?", carte: [
      { e: "📸🐱", t: "Laminated pictures of the cat" },
      { e: "🗺️✏️", t: "The escape map (it's wrong)" },
      { e: "🧀", t: "A big wedge of aged parmesan" },
      { e: "📒🎤", t: "Songs for their talent show debut" }
    ] },
    { id: "pri-i23", q: "The guard dozes off right outside {P}'s cell, keys in hand. What does {P} do?", carte: [
      { e: "🔑🤫", t: "Snags the keys on tiptoe" },
      { e: "👆😴", t: "Wakes him: “Sir, you're asleep”" },
      { e: "🛌💤", t: "Tucks a blanket around him" },
      { e: "📸😂", t: "Snaps a pic for the whole prison" }
    ] },
    { id: "pri-i24", q: "The warden's hat is missing. Everyone's looking at {P}. What do they do?", carte: [
      { e: "😰🙋", t: "Confesses: can't take the stares" },
      { e: "👉", t: "Blames the cellmate" },
      { e: "🎩😇", t: "Is literally wearing it right now" },
      { e: "🔍", t: "Launches their own investigation" }
    ] },
    { id: "pri-i25", q: "Instant freedom, but first {P} has to cook for the whole prison: 300 people. Then what?", carte: [
      { e: "🍝🔥", t: "Baked ziti for three hundred" },
      { e: "🚪💨", t: "Says yes, sneaks out the back" },
      { e: "🙅", t: "Hard pass: one more year is fine" },
      { e: "👵📞", t: "Calls Mom for the recipe" }
    ] },
    { id: "pri-i26", q: "What face does {P} make when the guard announces: “From now on, it's only boiled cauliflower”?", carte: [
      { lui: "disgusto", t: "Already planning a hunger strike" },
      { lui: "arrabbiato", t: "Writes the governor, by hand" },
      { lui: "indifferente", t: "Whatever, has a secret stash" },
      { lui: "furbo", t: "Has a plan: sell it to the others" }
    ] },
    { id: "pri-i27", q: "What face does {P} make in their mugshot?", carte: [
      { lui: "felice", t: "“Did you get my good side?”" },
      { lui: "furbo", t: "Smirk straight out of a mob movie" },
      { lui: "terrore", t: "Worse than the driver's license" },
      { lui: "linguaccia", t: "They have to retake it 3 times" }
    ] },
    { id: "pri-i28", q: "What face does {P} make when the judge adds: “…and no phone for your entire sentence”?", carte: [
      { lui: "terrore", t: "Begs to renegotiate" },
      { lui: "triste", t: "Says goodbye to the phone, crying" },
      { lui: "indifferente", t: "Battery was dead anyway" },
      { lui: "furbo", t: "Already has a second one hidden" }
    ] },
    { id: "pri-i29", q: "What face does {P} make when Grandma shows up to visit with six pairs of hand-knit wool socks?", carte: [
      { lui: "innamorato", t: "Puts on all six at once" },
      { lui: "finto", t: "“I love them!” (so itchy)" },
      { lui: "felice", t: "Trades them: one pudding a pair" },
      { lui: "imbarazzo", t: "Models them all over Block B" }
    ] },
    { id: "pri-i30", q: "What face does {P} make when the judge says “a hundred years of household chores”?", carte: [
      { lui: "terrore", t: "Asks to speak to their mom" },
      { lui: "furbo", t: "Easy. One word: dishwasher" },
      { lui: "indifferente", t: "Didn't do them at home either" },
      { lui: "esulta", piu: { cappello: "chef" }, t: "Finally, a steady job" }
    ] }
  ],
  scrivi: [
    { id: "pri-s01", q: "{P} gets one phone call from prison. What do they say?", riserve: ["Mom, whatever you do, don't tell Grandma","One large pepperoni to cell 17","Guess where I'm calling from!"] },
    { id: "pri-s02", q: "On the cell wall, {P} carves: “{P} slept here, and ___”", riserve: ["left dirty dishes everywhere","used up the whole block's toilet paper","will be back for Friday pizza night"], voto: "lui" },
    { id: "pri-s03", q: "The police report lists {P}'s crime: “The suspect ___”", riserve: ["spoiled the finale for the entire bus","took the last glazed donut","rang every doorbell in the building"] },
    { id: "pri-s04", q: "On visiting day, {P} whispers to Mom: “Next time, bring me ___”", riserve: ["lasagna inside a hollowed-out book","the cat, disguised as a scarf","my pillow with my name on it"] },
    { id: "pri-s05", q: "{P}'s letter to the warden begins: “Dear Warden, ___”", riserve: ["my mattress is shaped like Florida","the meatloaf is looking at me","I'd like an ocean-view cell"] },
    { id: "pri-s06", q: "{P} gets out after ten years. What's the first thing they say on the outside?", riserve: ["Who's been sitting in my spot?","Did anybody feed my fish?","Does anyone remember my PIN?"] },
    { id: "pri-s07", q: "The guard writes {P}'s report card: “Excellent behavior, but ___”", riserve: ["sings in the shower at 5 a.m.","redecorated the hallway","calls everyone “hon,” even me"] },
    { id: "pri-s08", q: "The sign hanging on {P}'s cell door says: “___”", riserve: ["Do not disturb: escaping in progress","Knock three times and bring cookies","Warning: bites when hungry"] },
    { id: "pri-s09", q: "On trial, {P} pleads: “Your Honor, I was only there because ___”", riserve: ["somebody said there was a free buffet","I was tailing a very suspicious cat","I thought it was the line for ice cream"] },
    { id: "pri-s10", q: "{P} writes the escape plan on a napkin. Step 1 is: “___”", riserve: ["Have a snack","Find a bigger spoon","Ask the guard where the exit is"] },
    { id: "pri-s11", q: "After breaking out, {P} sends the prison a postcard. What does it say?", riserve: ["Food's better out here, but I miss y'all","Save my bunk, back for Christmas","Returning your spoon, my bad"] },
    { id: "pri-s12", q: "The book {P} writes behind bars is titled: “___”", riserve: ["A Hundred Days Without Cheese","Meatloaf: A True Story","Jailbreaks for Beginners, Volume 3"] },
    { id: "pri-s13", q: "So Grandma won't worry, {P} tells her a little fib. What is it?", riserve: ["Grandma, it's a hotel with a gate","I'm shooting a movie with prop bars","I'm taking a class called Yard Time"] },
    { id: "pri-s14", q: "The song {P} sings every night behind bars is called “___”", riserve: ["Meatloaf, My Love","Dig With Me, Little Spoon","Free (Friday at Ten)"] },
    { id: "pri-s15", q: "{P} wins Inmate of the Month. The plaque explains why: ___", riserve: ["learned every rat's name","made the guard's bed too","no tunneling since Tuesday"] },
    { id: "pri-s16", q: "The guard finds a note hidden in {P}'s bunk. What does it say?", riserve: ["If you found this, the snack is mine","Shopping list: file, cake, rope","Dear diary, the rat smiled at me today"] },
    { id: "pri-s17", q: "The judge lets {P} keep exactly one thing in the cell. What do they ask for?", riserve: ["A hot tub, just a little one","The cat, at least on weekends","Mom, but only to do the ironing"] },
    { id: "pri-s18", q: "The guard asks {P} why they're laughing in the dark at 3 a.m. What's the answer?", riserve: ["I dreamed the meatloaf escaped","I was picturing the judge's face","The rat told me a joke"] }
  ],
  disegna: [
    { id: "pri-d01", q: "Draw what {P}'s cell looks like a year later", su: "scena", adesivi: "🎮🧸🛋️" },
    { id: "pri-d02", q: "Draw on {P} the disguise they use to try to escape", su: "ritratto", adesivi: "🥸👵🧹" },
    { id: "pri-d03", q: "Draw on {P} some tough-guy tattoos… but it's all hearts and kittens", su: "ritratto", adesivi: "❤️🐱🌈🦄" },
    { id: "pri-d04", q: "Draw on {P} the beard and hair after thirty years in the cell", su: "ritratto", adesivi: "🐦🪺✂️" },
    { id: "pri-d05", q: "Draw on {P} a guard uniform: hat, whistle and a huge mustache", su: "ritratto", adesivi: "🔑📋☕" },
    { id: "pri-d06", q: "Draw on {P} the innocent look for the judge: halo and puppy eyes", su: "ritratto", adesivi: "😇✨🌸" },
    { id: "pri-d07", q: "Draw {P} as the snack bandit: mask, sack and loot", su: "ritratto", adesivi: "🍫🍩🥐🎒" },
    { id: "pri-d08", q: "Draw {P}'s cell all decked out for Christmas", su: "scena", adesivi: "🎄🎁⭐🧦" },
    { id: "pri-d09", q: "Draw {P}'s cell on the day Grandma comes to visit", su: "scena", adesivi: "🧹💐🍰🧽" },
    { id: "pri-d10", q: "Draw {P}'s office the day they take over the prison", su: "scena", adesivi: "👑🛋️🍰🏆" },
    { id: "pri-d11", q: "Draw the cake Grandma brings {P}, with a full escape kit inside", su: "scena", adesivi: "🎂🪚🪢🗺️" },
    { id: "pri-d12", q: "Draw the cell rat that {P} has trained", su: "scena", adesivi: "🧀🎩🎪🏆" }
  ],
  chi: [
    { id: "pri-c01", q: "Which one of us would dig a tunnel with a spoon for two years… and pop up in the warden's office?", titolo: "Unluckiest Mole" },
    { id: "pri-c02", q: "Who here would run a black market in mayo packets behind bars?", titolo: "Mayo Kingpin" },
    { id: "pri-c03", q: "Who would spend the whole visiting hour complaining about the pillow in their cell?", titolo: "One-Star Review" },
    { id: "pri-c04", q: "Which one of us would end up playing Go Fish with the guard every single night?", titolo: "Guard's Card Buddy" },
    { id: "pri-c05", q: "Who here would tell everyone they're in for “a big heist”… when it was an unpaid parking ticket?", titolo: "Parking Ticket Godfather" },
    { id: "pri-c06", q: "Who would turn their cell into a magazine-worthy studio apartment, with curtains and a little plant?", titolo: "Cell Makeover of the Year" },
    { id: "pri-c07", q: "Who would plan the perfect escape for months, then push it back because the big game's on tonight?", titolo: "Escape Postponed" },
    { id: "pri-c08", q: "Which one of us would sign up for every prison class: pottery, crochet, theater and yoga?", titolo: "Class Collector" },
    { id: "pri-c09", q: "Who here would write love letters for every inmate on the block, free of charge?", titolo: "Free Love Letters" },
    { id: "pri-c10", q: "Who would whip up an amazing carbonara on a cell hot plate and share it with the whole hall?", titolo: "Cellblock Chef" },
    { id: "pri-c11", q: "Who would get out early because the guards just can't take it anymore?", titolo: "Too Annoying for Jail" },
    { id: "pri-c12", q: "Which one of us, on release day, would ask to stay till Friday because it's pizza night?", titolo: "Released After Pizza" },
    { id: "pri-c13", q: "Who would get searched and turn out to have twelve snack cakes stashed in their socks?", titolo: "Stuffed Sock" },
    { id: "pri-c14", q: "Who here would do anything to get locked up, “just to see what it's like”?", titolo: "In for the Experience" }
  ]
});

SG_CHIDINOI.posti.push({
  id: "bosco", cod: "bos", nome: "Out in the Woods", emoji: "⛺",
  adesivi: "⛺🔥🪵🌲🐻🦝🍄🎒🔦🦟🌭🛶",
  entrata: [
    "Deep in the woods: no signal, tons of mosquitoes. In the hot seat: {P}.",
    "The tent is up (sort of). Tonight, out in the woods, it's {P}'s turn.",
    "Fire's lit, hot dogs coming, tent's crooked. Tonight we roast {P}."
  ],
  immagini: [
    { id: "bos-i01", q: "Who's the guide leading {P} through the woods?", carte: [
      { chi: "scout", faccia: "esulta", t: "Sings camp songs for six hours" },
      { chi: "nonno", faccia: "furbo", t: "“Almost there” for three hours now" },
      { chi: "influencer", faccia: "finto", t: "Stops every ten feet to film" },
      { chi: "contadino", faccia: "indifferente", t: "Only talks to the cows" }
    ] },
    { id: "bos-i02", q: "Who pitches a tent right next to {P}'s?", carte: [
      { chi: "vicino", faccia: "felice", t: "Shows up in slippers, with a TV" },
      { chi: "bimbo", faccia: "furbo", t: "Plays hide-and-seek in your tent" },
      { chi: "zia", faccia: "estasi", t: "Brought a fridge and a tablecloth" },
      { chi: "dj", faccia: "esulta", t: "Sets up speakers and disco lights" }
    ] },
    { id: "bos-i03", q: "{P} gets lost in the woods. Who comes to the rescue?", carte: [
      { chi: "scout", faccia: "indifferente", t: "An 8-year-old scout: “Wrong way”" },
      { chi: "contadino", faccia: "sorpreso", t: "A farmer: you were 50 yards away" },
      { chi: "nonna", faccia: "arrabbiato", t: "Mushroom-picking granny, scolding" },
      { chi: "cuoco", faccia: "felice", t: "The chef: “Just follow the smell!”" }
    ] },
    { id: "bos-i04", q: "Who's the survival expert {P} follows blindly?", carte: [
      { chi: "cowboy", faccia: "furbo", t: "Lights campfires with one look" },
      { chi: "prof", faccia: "pensieroso", piu: { mano: "libro" }, t: "Read everything, done nothing" },
      { chi: "vichingo", faccia: "esulta", t: "Refuses to use a tent" },
      { chi: "cugino", faccia: "finto", piu: { mano: "telefono" }, t: "Your cousin, with a tutorial open" }
    ] },
    { id: "bos-i05", q: "Early morning at the campground water pump. Who does {P} find there?", carte: [
      { chi: "nonno", faccia: "felice", t: "Shaving while belting opera" },
      { chi: "mamma", faccia: "arrabbiato", t: "Washing dishes for four tents" },
      { chi: "influencer", faccia: "finto", t: "Doing makeup for a 7 a.m. stream" },
      { chi: "bimbo", faccia: "linguaccia", t: "Splashing everyone for sport" }
    ] },
    { id: "bos-i06", q: "Who checks {P}'s backpack before heading out?", carte: [
      { chi: "mamma", faccia: "arrabbiato", t: "Adds three backup sweaters" },
      { chi: "allenatore", faccia: "indifferente", t: "Weighs it: “Too heavy. Ditch it.”" },
      { chi: "scout", faccia: "furbo", t: "Makes you redo every knot" },
      { chi: "papa", faccia: "felice", t: "Sneaks a whole salami in there" }
    ] },
    { id: "bos-i07", q: "In the woods, {P} meets a hermit who's lived there for twenty years. Who is it?", carte: [
      { chi: "nonno", faccia: "pensieroso", t: "Knows everything, says nothing" },
      { chi: "impiegato", faccia: "finto", t: "Ex-office guy: emails the pines" },
      { chi: "mago", faccia: "furbo", t: "Claims he can talk to trees" },
      { chi: "contadino", faccia: "felice", t: "Has 14 chickens, all with names" }
    ] },
    { id: "bos-i08", q: "Who's the park ranger who catches {P} with a campfire where it's not allowed?", carte: [
      { chi: "vigile", faccia: "arrabbiato", t: "Fines the squirrels too" },
      { chi: "poliziotto", faccia: "sonno", t: "Sits down and asks for a hot dog" },
      { chi: "prof", faccia: "pensieroso", t: "One-hour lecture on wildfires" },
      { chi: "arbitro", faccia: "furbo", t: "Blows the whistle: yellow card" }
    ] },
    { id: "bos-i09", q: "Who's {P} sharing a tent with?", carte: [
      { chi: "bimbo", faccia: "linguaccia", t: "Little cousin who kicks all night" },
      { chi: "nonno", faccia: "sonno", t: "Grandpa, snoring like a chainsaw" },
      { chi: "influencer", faccia: "felice", t: "Watches videos with the light on" },
      { chi: "cugino", faccia: "furbo", t: "Eats crackers in the sleeping bag" }
    ] },
    { id: "bos-i10", q: "There's no bathroom in the woods. What does {P} do?", carte: [
      { e: "⏳🏠", t: "Holds it until they get home" },
      { e: "🚶🗺️", t: "Hikes a mile for the perfect spot" },
      { e: "🌲😌", t: "First tree, no problem" },
      { e: "👀🙏", t: "Needs someone to stand guard" }
    ] },
    { id: "bos-i11", q: "At 2 a.m. a mosquito is buzzing in {P}'s tent. What do they do?", carte: [
      { e: "🔦🦟", t: "Hunts it for a full hour" },
      { e: "🛌🙈", t: "Zips the sleeping bag over head" },
      { e: "😌", t: "Lets it be: it'll bite the others" },
      { e: "📣😩", t: "Wakes everyone: send backup" }
    ] },
    { id: "bos-i12", q: "The group is lost in the woods. What does {P} do?", carte: [
      { e: "👉😎", t: "“This way, trust me”" },
      { e: "🌳🔍", t: "Checks the trees for moss" },
      { e: "🪨⏳", t: "Sits down and waits for rescue" },
      { e: "🥪🔢", t: "Counts the remaining sandwiches" }
    ] },
    { id: "bos-i13", q: "It's {P}'s job to start the fire. How'd it go?", carte: [
      { e: "⏰🔥", t: "Two hours in, still refuses help" },
      { e: "🔥😎", t: "Instantly, and brags all night" },
      { e: "🔥🤫", t: "Secretly used a lighter" },
      { e: "📰💨", t: "Burned a whole newspaper. Nothing." }
    ] },
    { id: "bos-i14", q: "A storm hits and {P}'s tent floods. What do they do?", carte: [
      { e: "🚗💤", t: "Goes to sleep in the car" },
      { e: "⛺➡️", t: "Crawls into someone else's tent" },
      { e: "💧😴", t: "Sleeps anyway, in the puddle" },
      { e: "🖐️🌊", t: "Digs a trench with bare hands" }
    ] },
    { id: "bos-i15", q: "{P} finds a lost puppy in the woods. What do they do?", carte: [
      { e: "🐶🏠", t: "Takes it home, end of story" },
      { e: "🔍🐶", t: "Searches all over for the owner" },
      { e: "🌭🐶", t: "Gives it their whole dinner" },
      { e: "📸📱", t: "Thirty pics, sent to everyone" }
    ] },
    { id: "bos-i16", q: "The campground only has cold showers. What does {P} do?", carte: [
      { e: "🚿😱", t: "Showers while screaming" },
      { e: "🙅🧼", t: "Doesn't wash for three days" },
      { e: "🍝💧", t: "Heats the water in the pasta pot" },
      { e: "🏞️", t: "Goes to wash off in the lake" }
    ] },
    { id: "bos-i17", q: "A spider the size of your hand crawls into {P}'s tent. What happens?", carte: [
      { e: "🏃🌙", t: "Flees and sleeps outside" },
      { e: "🥛🕷️", t: "Traps it in a cup, sets it free" },
      { e: "🕷️💬", t: "Names it Kevin and keeps it" },
      { e: "📣", t: "Screams until someone shows up" }
    ] },
    { id: "bos-i18", q: "{P} is in charge of the camping menu. What's for dinner?", carte: [
      { e: "🌭🔥", t: "Flame-grilled hot dogs for all" },
      { e: "🥫🔥", t: "Canned stuff, warmed on the fire" },
      { e: "🍝⏱️", t: "Camp-stove pasta, al dente" },
      { e: "🍄🫐", t: "Whatever we find in the woods" }
    ] },
    { id: "bos-i19", q: "{P} goes fishing in the lake for dinner. What do they bring back to camp?", carte: [
      { e: "🌿🍽️", t: "Some seaweed: “The appetizer”" },
      { e: "🐟🔙", t: "Nothing: threw it back, poor guy" },
      { e: "🎣😴", t: "Naps with the rod in hand" },
      { e: "🏪🐟", t: "Frozen fish sticks from town" }
    ] },
    { id: "bos-i20", q: "{P} gets the first night watch. How'd it go?", carte: [
      { e: "😴", t: "Asleep in five minutes" },
      { e: "🚨", t: "Wakes everyone at every noise" },
      { e: "🌅😎", t: "Makes it to dawn, then brags" },
      { e: "🤝💤", t: "Passes it to whoever's awake" }
    ] },
    { id: "bos-i21", q: "The zipper on {P}'s tent breaks. How do they close it for the night?", carte: [
      { e: "🧷🧷", t: "Twenty safety pins" },
      { e: "🩹🌀", t: "Duct tape: the entire roll" },
      { e: "🧦🧦", t: "Hangs socks up like a curtain" },
      { e: "😴🌙", t: "Leaves it open: “Nice breeze”" }
    ] },
    { id: "bos-i22", q: "The trail crosses a wobbly rope bridge. How does {P} get across?", carte: [
      { e: "🤸", t: "Bouncing, to freak everyone out" },
      { e: "🙈", t: "Eyes shut, last in line" },
      { e: "🔄⏱️", t: "Nope: takes the two-hour detour" },
      { e: "🐒", t: "Crawling, hugging the ropes" }
    ] },
    { id: "bos-i23", q: "{P} goes to get firewood and comes back three hours later. What happened?", carte: [
      { e: "🗺️❓", t: "Long way: “It was a shortcut”" },
      { e: "☕🏘️", t: "Found a coffee shop in town" },
      { e: "😴🌳", t: "Nap under a tree" },
      { e: "🏕️🤝", t: "Made friends with the scouts" }
    ] },
    { id: "bos-i24", q: "What does {P} pack for camping and never, ever use?", carte: [
      { e: "📚", t: "Textbooks, “to study a little”" },
      { e: "🎤🎶", t: "The karaoke mic" },
      { e: "🧴🧴🧴", t: "Six lotions, all emergencies" },
      { e: "🎮", t: "The game console and 3 chargers" }
    ] },
    { id: "bos-i25", q: "What face does {P} make when they open the bag and realize the sandwiches are still at home?", carte: [
      { lui: "arrabbiato", t: "Looks for someone to blame" },
      { lui: "triste", t: "Scrolls through sandwich pics" },
      { lui: "furbo", t: "Has secret snacks in their pockets" },
      { lui: "indifferente", t: "Eats random berries, no big deal" }
    ] },
    { id: "bos-i26", q: "What face does {P} make when they wake up in the tent with a frog sitting on their chest?", carte: [
      { lui: "terrore", t: "Screams the whole forest awake" },
      { lui: "felice", t: "Has already named it" },
      { lui: "sonno", t: "Moves it and rolls over" },
      { lui: "disgusto", t: "One-hour shower (cold)" }
    ] },
    { id: "bos-i27", q: "What face does {P} make when someone suggests: “Six-hour hike tomorrow, all uphill”?", carte: [
      { lui: "esulta", piu: { schiena: "zaino" }, t: "Backpack's already on" },
      { lui: "terrore", t: "Already looking for a ride" },
      { lui: "finto", t: "“Yay!” (has a spa booked)" },
      { lui: "sonno", t: "Wakes up in time for lunch" }
    ] },
    { id: "bos-i28", q: "What face does {P} make tasting the pasta a friend just boiled over the fire for an hour?", carte: [
      { lui: "disgusto", t: "Sneaks it to the dog" },
      { lui: "finto", t: "“So good!” (tearing up)" },
      { lui: "estasi", t: "Asks for seconds (starving)" },
      { lui: "pensieroso", t: "Tries to figure out what it is" }
    ] },
    { id: "bos-i29", q: "What face does {P} make hearing the tent zipper slooowly open at three in the morning?", carte: [
      { lui: "terrore", t: "Pretends to be a sleeping bag" },
      { lui: "furbo", t: "Knows who it is: the chip thief" },
      { lui: "sonno", t: "Sleeps right through this too" },
      { lui: "sorpreso", t: "Grabs a flashlight: it's a cow" }
    ] }
  ],
  scrivi: [
    { id: "bos-s01", q: "The sign stuck in front of {P}'s tent says: “___”", riserve: ["No bears or cousins allowed","Snoring zone: enter at your own risk","Wi-Fi: no. Chips: maybe"] },
    { id: "bos-s02", q: "{P} is giving tourists a forest tour. They point at a tree and explain: “___”", riserve: ["This is a pine. Or a fir. It's a tree","This is where I got lost. Three times","Don't touch: that's the backup toilet"] },
    { id: "bos-s03", q: "{P} tells a scary story around the campfire. It starts like this: “___”", riserve: ["It was a dark night with no Wi-Fi","A camper opened the cooler: empty","The mosquito returned. With friends"] },
    { id: "bos-s04", q: "A raccoon raids {P}'s backpack every night. {P} leaves it a note: “___”", riserve: ["At least zip it back up","The chocolate chip cookies are mine","We'll split it, but I get the big half"] },
    { id: "bos-s05", q: "{P}'s journal, day three in the woods: “___”", riserve: ["Yesterday's deer was a bush","Talked to a mushroom for two hours","I dream about my own toilet"] },
    { id: "bos-s06", q: "The forest ants have a nickname for {P}. What is it?", riserve: ["The Flying Crumb","The Walking Grocery Store","Your Royal Jamness"] },
    { id: "bos-s07", q: "An owl has been staring at {P} for an hour. {P} starts talking. What do they say?", riserve: ["Keep it down, people are sleeping","You're up anyway: where's the bathroom?","Hoo-hoo. I mean, good evening"] },
    { id: "bos-s08", q: "The sign said “Easy trail, 1 hour.” After 5 hours, {P} writes underneath: “___”", riserve: ["Easy for a goat, maybe","One hour there. Back: never","Whoever wrote this never hiked it"] },
    { id: "bos-s09", q: "A magic firefly grants {P} one wish in the woods. What do they ask for?", riserve: ["One electrical outlet, just one","A bathroom with a door and a lock","Mosquitoes that only bite my cousin"] },
    { id: "bos-s10", q: "{P} yells their name from the mountaintop. But the echo answers: “___”", riserve: ["You again?","Who? Never heard of you","You left the stove on"] },
    { id: "bos-s11", q: "{P} writes the campsite rules. Rule number 1: “___”", riserve: ["Snorers sleep with the raccoon","Chocolate is never shared","No saying “almost there”"] },
    { id: "bos-s12", q: "After the first night in a tent, {P} texts Mom: “___”", riserve: ["Come get me, bring a blanket","I'm fine. The spider is a friend","Slept on a tree root. Loved it"] },
    { id: "bos-s13", q: "After the camping trip, {P} gets a T-shirt printed. What's on it?", riserve: ["Mosquitoes 214, Me 0","I Saw a Deer (Maybe)","Fire and I: It's Complicated"] },
    { id: "bos-s14", q: "{P} wants to talk the group into one more night. What do they say?", riserve: ["Stay and meet the talking mushroom","Found a river: it's basically a shower","Those hot dogs won't eat themselves"] },
    { id: "bos-s15", q: "The survival guide written by {P} has a chapter called: “___”", riserve: ["Getting Lost in Style","Sleeping Bags: How to Get Out","Mosquitoes: Can You Negotiate?"] },
    { id: "bos-s16", q: "From the park ranger's log: “Warning issued to {P}: ___”", riserve: ["asked a pine tree for the Wi-Fi password","gave cookies to a squirrel","pitched a tent right across the trail"] },
    { id: "bos-s17", q: "{P} puts up the tent without reading the instructions. An hour later they announce: “___”", riserve: ["I have six parts left over. Normal?","It's a modern tent: it leans","Tonight we sleep under the stars"] }
  ],
  disegna: [
    { id: "bos-d01", q: "Draw what's really outside {P}'s tent at 3 a.m.", su: "scena", adesivi: "🦔🐗👀🔦" },
    { id: "bos-d02", q: "Draw {P}'s campsite if they'd brought everything from home", su: "scena", adesivi: "🛋️📺🍝🧺" },
    { id: "bos-d03", q: "Draw the stick shelter {P} builds when the tent blows away", su: "scena", adesivi: "🍃🪨🌧️" },
    { id: "bos-d04", q: "Draw {P}'s campfire cookout: what's on the fire?", su: "scena", adesivi: "🌽🍗🧀🍕🍢" },
    { id: "bos-d05", q: "Draw the forest map according to {P} (with the wrong route)", su: "scena", adesivi: "🗺️❌➡️🏁" },
    { id: "bos-d06", q: "Draw the forest animals camping out with {P}", su: "scena", adesivi: "🦊🐿️🦉🐸" },
    { id: "bos-d07", q: "Draw {P}'s mosquito bites connected into constellations", su: "ritratto", adesivi: "🦟⭐✨" },
    { id: "bos-d08", q: "Draw on {P} a bush disguise for spying on deer", su: "ritratto", adesivi: "🌿🍃🦌🔭" },
    { id: "bos-d09", q: "Draw on {P} the look after 3 days unshowered: leaves, twigs and guests", su: "ritratto", adesivi: "🍂🐛🐌🪶" },
    { id: "bos-d10", q: "Draw on {P} the full explorer gear for a 20-minute stroll", su: "ritratto", adesivi: "🧭🔭🪢🥾" },
    { id: "bos-d11", q: "Draw on {P} a camping hat with everything attached to it", su: "ritratto", adesivi: "🧲🔔🌭🧦" },
    { id: "bos-d12", q: "Draw on {P} a forest crown: pine cones, leaves and mushrooms", su: "ritratto", adesivi: "👑🌰🍂" }
  ],
  chi: [
    { id: "bos-c01", q: "Who would pitch their tent on a slope and spend the night sliding out of it?", titolo: "Downhill Sleeper" },
    { id: "bos-c02", q: "Which one of us would climb a tree in the woods, phone held high, hunting for a signal?", titolo: "Human Antenna" },
    { id: "bos-c03", q: "Who here would hug a 300-year-old oak and chat with it like it's Grandpa?", titolo: "Grandchild of the Oak" },
    { id: "bos-c04", q: "Who would burn every single marshmallow and swear that's exactly how they like them?", titolo: "Marshmallow Cremator" },
    { id: "bos-c05", q: "Which one of us would name every squirrel in the forest within the first hour?", titolo: "Squirrel Census Bureau" },
    { id: "bos-c06", q: "Who would pick a whole basket of mushrooms and then toss them all “just to be safe”?", titolo: "Safety First, Mushrooms Last" },
    { id: "bos-c07", q: "Who would set an alarm to catch the sunrise… and shut it off without opening their eyes?", titolo: "Sunrise With Eyes Closed" },
    { id: "bos-c08", q: "Who here would lend their sleeping bag to someone who's cold and sleep in just their jacket?", titolo: "Sleeping Bag Saint" },
    { id: "bos-c09", q: "Which one of us, if a deer wandered into camp, would go straight for a selfie with it?", titolo: "Deer Selfie" },
    { id: "bos-c10", q: "Who would end up in a wolf pack and within a week be howling better than the wolves?", titolo: "Leader of the Pack" },
    { id: "bos-c11", q: "Who would imitate every bird call in the forest… getting them all wrong with total confidence?", titolo: "Wrong Bird, Big Confidence" },
    { id: "bos-c12", q: "Who here would swear “never again” after one night camping, then buy all the gear a month later?", titolo: "Never Again (Until June)" },
    { id: "bos-c13", q: "Who would wash dishes in the creek and watch the pot float away downstream?", titolo: "Pot Overboard" },
    { id: "bos-c14", q: "Which one of us would bring a coffee maker camping and wake everyone at six with the smell?", titolo: "Campground Barista" }
  ]
});

SG_CHIDINOI.posti.push({
  id: "treno", cod: "tre", nome: "On the Night Train", emoji: "🚆",
  adesivi: "🛏️🧳🥪🎧😴🧦📚🕶️🪟🎫☕🧸",
  entrata: [
    "The 11:40 night train. Expected delay: long. In the sleeper car: {P}.",
    "Six people, four suitcases, one stuck window. And then there's {P}.",
    "Next stop: who knows. Meanwhile, in the hot seat: {P}."
  ],
  immagini: [
    { id: "tre-i01", q: "Who's in the bunk next to {P}?", carte: [
      { chi: "nonno", faccia: "felice", t: "War stories… from his HOA" },
      { chi: "cantante", faccia: "estasi", t: "Does vocal warm-ups at 6 a.m." },
      { chi: "impiegato", faccia: "finto", piu: { mano: "telefono" }, t: "On the phone with the boss till 1" },
      { chi: "bimbo", faccia: "linguaccia", t: "Up and down the ladder, nonstop" }
    ] },
    { id: "tre-i02", q: "Who's the conductor on {P}'s night train?", carte: [
      { chi: "controllore", faccia: "sonno", t: "Wakes you hourly: “Ticket?”" },
      { chi: "controllore", faccia: "felice", piu: { mano: "microfono" }, t: "Sings the station announcements" },
      { chi: "controllore", f: "d", faccia: "arrabbiato", t: "Fines you for breathing too loud" },
      { chi: "controllore", faccia: "pensieroso", t: "Sits down and unloads his problems" }
    ] },
    { id: "tre-i03", q: "Who boards at midnight and sits right across from {P}?", carte: [
      { chi: "mago", faccia: "furbo", t: "Vanishes your sandwich. For real" },
      { chi: "nonna", faccia: "felice", t: "Whips out a tray of hot lasagna" },
      { chi: "turista", faccia: "sorpreso", t: "Has the map for a different train" },
      { chi: "rockstar", faccia: "esulta", t: "Tunes his guitar nonstop" }
    ] },
    { id: "tre-i04", q: "Who's the mystery passenger in cabin 6 that {P} has been suspicious of all night?", carte: [
      { chi: "elegante", faccia: "furbo", piu: { occhiali: "monocolo" }, t: "Monocle, briefcase, not one word" },
      { chi: "nonna", faccia: "finto", t: "Knits, but watches everyone" },
      { chi: "cuoco", faccia: "indifferente", t: "Carries a ladle. Nobody knows why" },
      { chi: "capo", faccia: "pensieroso", piu: { occhiali: "sole" }, t: "Sunglasses at two in the morning" }
    ] },
    { id: "tre-i05", q: "Who's pushing the snack cart past {P}?", carte: [
      { chi: "cameriere", faccia: "furbo", t: "Makes up prices on the spot" },
      { chi: "cameriere", f: "d", faccia: "sonno", t: "Comes by at 4 a.m. On purpose." },
      { chi: "cuoco", faccia: "estasi", t: "Whips up carbonara on the fly" },
      { chi: "nonno", faccia: "felice", t: "Only has butterscotch candies" }
    ] },
    { id: "tre-i06", q: "Who's the celebrity traveling undercover in {P}'s cabin?", carte: [
      { chi: "calciatore", faccia: "triste", piu: { occhiali: "sole" }, t: "The star who missed the penalty" },
      { chi: "cantante", f: "d", faccia: "finto", piu: { occhiali: "sole" }, t: "A pop diva with zero makeup" },
      { chi: "presentatore", faccia: "esulta", t: "The game show host: quizzes you" },
      { chi: "re", faccia: "indifferente", t: "A king undercover. Wearing a crown" }
    ] },
    { id: "tre-i07", q: "Who wakes {P} at 5 a.m. on the night train?", carte: [
      { chi: "animatore", faccia: "esulta", t: "“Aerobics in the hallway, people!”" },
      { chi: "corriere", faccia: "indifferente", t: "A delivery guy: “Package for you”" },
      { chi: "vicino", faccia: "arrabbiato", t: "The neighbor, missing his slippers" },
      { chi: "bimbo", faccia: "felice", t: "The kid up top: “Wanna play?”" }
    ] },
    { id: "tre-i08", q: "Who sees {P} off at the station before the night train?", carte: [
      { chi: "mamma", faccia: "triste", t: "Sobbing: “Are you going to Mars?”" },
      { chi: "nonna", faccia: "felice", piu: { mano: "pizza" }, t: "Passes sandwiches through windows" },
      { chi: "papa", faccia: "indifferente", t: "Already worried about parking" },
      { chi: "cugino", faccia: "furbo", piu: { mano: "telefono" }, t: "Filming: “Farewell forever!”" }
    ] },
    { id: "tre-i09", q: "The train pulls in at dawn. Who's waiting for {P} on the platform?", carte: [
      { chi: "zia", faccia: "estasi", t: "Your aunt, with a gigantic sign" },
      { chi: "nonno", faccia: "sonno", t: "Grandpa: been there since four" },
      { chi: "autista", faccia: "finto", t: "A driver with someone else's name" },
      { e: "🤷🚉", t: "No one: they got the day wrong" }
    ] },
    { id: "tre-i10", q: "The bunk neighbor takes off his shoes and the whole car can smell it. What does {P} do?", carte: [
      { e: "🪟❄️", t: "Opens the window, even if freezing" },
      { e: "🙂💬", t: "Tells him, with a nice smile" },
      { e: "🌸💦", t: "Sprays perfume on the pillow" },
      { e: "🚶🌙", t: "Goes to sleep in the hallway" }
    ] },
    { id: "tre-i11", q: "A man shows up with the same ticket as {P}: same bunk. What does {P} do?", carte: [
      { e: "🙏", t: "Gives it up to avoid a fight" },
      { e: "🎫📣", t: "Calls the conductor, stays put" },
      { e: "😴🛏️", t: "Sleeps: finders keepers" },
      { e: "✂️🌙", t: "Offers to split the night" }
    ] },
    { id: "tre-i12", q: "It's 6 a.m. and {P}'s train is four hours late. What do they do?", carte: [
      { e: "📝", t: "Writes a two-page complaint" },
      { e: "😴😊", t: "Thrilled: more time to sleep" },
      { e: "😤📣", t: "Complains to the whole car" },
      { e: "🍿🤝", t: "Breaks out snacks with neighbors" }
    ] },
    { id: "tre-i13", q: "{P} gets the top bunk, about four inches from the ceiling. What do they do?", carte: [
      { e: "🛏️⬆️", t: "Climbs up, stays till arrival" },
      { e: "🥺", t: "Asks to swap, with puppy eyes" },
      { e: "💺", t: "Sleeps on a seat in the hallway" },
      { e: "🤕", t: "Bonks their head three times" }
    ] },
    { id: "tre-i14", q: "A man asks {P} to watch his dog until Boston. How did it go?", carte: [
      { e: "🐶🛏️", t: "The dog sleeps in their bunk" },
      { e: "🐶🥪", t: "The dog ate their sandwich" },
      { e: "🐶❤️", t: "Now they won't give it back" },
      { e: "🐶🏃", t: "A chase through three train cars" }
    ] },
    { id: "tre-i15", q: "A stranger in {P}'s cabin snores like a busted leaf blower. What does {P} do?", carte: [
      { e: "😗🎵", t: "Whistles until it stops" },
      { e: "📹", t: "Records it, for future generations" },
      { e: "🗣️", t: "Fake coughs until he wakes up" },
      { e: "😴🔇", t: "Earplugs, out like a light" }
    ] },
    { id: "tre-i16", q: "{P} wakes up: the train is at their stop and it's pulling out! What do they do?", carte: [
      { e: "🩳🧳", t: "Jumps off, suitcase and pajamas" },
      { e: "🤷", t: "Stays on, gets off at the next one" },
      { e: "🧳🚀", t: "Throws the suitcase, then jumps" },
      { e: "🆘🪟", t: "Yells for help out the window" }
    ] },
    { id: "tre-i17", q: "The cabin has one outlet for six phones. What does {P} do?", carte: [
      { e: "🔌👑", t: "Hogs it from New York to Miami" },
      { e: "📋🔌", t: "Sets up twenty-minute turns" },
      { e: "🔋😇", t: "Gives it up: “I'm at 90%”" },
      { e: "🔌🎒", t: "Pulls out a four-plug power strip" }
    ] },
    { id: "tre-i18", q: "A lady wants to tell {P} her entire family history. What does {P} do?", carte: [
      { e: "👂👪", t: "Hears it all, cousins included" },
      { e: "😴", t: "Fake sleeps after 5 minutes" },
      { e: "🗣️🗣️", t: "Tells their own, even longer" },
      { e: "📝🌳", t: "Draws her a family tree" }
    ] },
    { id: "tre-i19", q: "The bunk neighbor is talking in his sleep and says {P}'s name. What does {P} do?", carte: [
      { e: "👆", t: "Shakes him: “What'd you dream?”" },
      { e: "💬", t: "Answers back to keep him talking" },
      { e: "🏃", t: "Switches bunks, fast" },
      { e: "👀🌙", t: "Acts normal. Never sleeps again" }
    ] },
    { id: "tre-i20", q: "{P} wakes up on the wrong train, headed to Canada. What do they do?", carte: [
      { e: "🔙", t: "Hops off next stop and heads back" },
      { e: "🏔️😊", t: "Stays: it's a vacation now" },
      { e: "📞😱", t: "Calls Mom in a full panic" },
      { e: "🎫🤝", t: "Makes friends with the conductor" }
    ] },
    { id: "tre-i21", q: "A stranger in the cabin asks {P}: “So what do you do?” What does {P} do?", carte: [
      { e: "📜", t: "The truth, every last detail" },
      { e: "🚀", t: "“I'm an astronaut”" },
      { e: "❓❓", t: "Asks questions to dodge it" },
      { e: "🕵️", t: "“Can't say.” (dead serious)" }
    ] },
    { id: "tre-i22", q: "A stranger offers cannoli to everyone in the cabin except {P}. What does {P} do?", carte: [
      { e: "🙋", t: "Straight up asks: “What about me?”" },
      { e: "😒", t: "Pouts all the way to Philly" },
      { e: "🍿🙅", t: "Opens own snacks. Shares nothing" },
      { e: "🌙🤏", t: "Waits till he's asleep, grabs one" }
    ] },
    { id: "tre-i23", q: "Halfway there, {P} realizes their suitcase is still on the platform. What do they do?", carte: [
      { e: "📞🔟", t: "Calls the station ten times" },
      { e: "🛍️", t: "Oh well: buys new stuff there" },
      { e: "👕🤝", t: "Borrows everybody's clothes" },
      { e: "🔙🚉", t: "Gets off and goes back for it" }
    ] },
    { id: "tre-i24", q: "At 3 a.m. {P} steps out in pajamas and the cabin door locks behind them. Now what?", carte: [
      { e: "🚪✊", t: "Pounds till the whole car's up" },
      { e: "🧳😴", t: "Sleeps in the hall on a suitcase" },
      { e: "🩴🔍", t: "Hunts down the conductor, in socks" },
      { e: "🤝🌙", t: "Makes friends with the night owls" }
    ] },
    { id: "tre-i25", q: "What does {P} pull out of their bag to sleep well in the bunk?", carte: [
      { e: "🎧🌊", t: "Headphones playing ocean sounds" },
      { e: "🍪🌙", t: "Midnight cookies" },
      { e: "🩴", t: "Slippers, always and everywhere" },
      { e: "🧣🏠", t: "The giant blanket from home" }
    ] },
    { id: "tre-i26", q: "At 5 a.m. your neighbor opens the shade on a gorgeous mountain sunrise. What does {P} do?", carte: [
      { e: "📸🌄", t: "A hundred identical photos" },
      { e: "🙈😴", t: "Yanks the shade down, rolls over" },
      { e: "🥺🌄", t: "Gets quietly choked up" },
      { e: "📞👵", t: "Video calls Mom, at 5 a.m." }
    ] },
    { id: "tre-i27", q: "What face does {P} make when the bunk neighbor pulls out a flute at eleven at night?", carte: [
      { lui: "sorpreso", t: "“Can you play Free Bird?”" },
      { lui: "arrabbiato", t: "Plotting where to hide that flute" },
      { lui: "esulta", t: "Grabs two spoons and jams along" },
      { lui: "sonno", t: "Sleeps anyway, even better" }
    ] },
    { id: "tre-i28", q: "What face does {P} make when the bunk neighbor unwraps a tuna and garlic sandwich?", carte: [
      { lui: "disgusto", t: "Scarf over nose till the last stop" },
      { lui: "innamorato", t: "Asks for half" },
      { lui: "finto", t: "“Mmm, smells yummy…”" },
      { lui: "sorpreso", t: "“Who brings tuna on a train?”" }
    ] },
    { id: "tre-i29", q: "What face does {P} make at 6 a.m. when the conductor flips on all the lights?", carte: [
      { lui: "sonno", t: "Sleep mask down, back to sleep" },
      { lui: "arrabbiato", t: "Asks for the conductor's name" },
      { lui: "felice", t: "Already had breakfast" },
      { lui: "indifferente", t: "Feels nothing: earplugs" }
    ] },
    { id: "tre-i30", q: "What face does {P} make when they open their eyes to the neighbor's face four inches away?", carte: [
      { lui: "terrore", t: "Screams the whole car awake" },
      { lui: "sorpreso", t: "“Do I know you?”" },
      { lui: "sonno", t: "Rolls over and hugs him" },
      { lui: "finto", t: "Smiles, slowly shuts eyes again" }
    ] },
    { id: "tre-i31", q: "What face does {P} make when the conductor says: “There's an empty car, all yours”?", carte: [
      { lui: "esulta", t: "Throws a dance party in it" },
      { lui: "terrore", t: "An empty car, at night? Nope" },
      { lui: "furbo", t: "Brings all their friends" },
      { lui: "sonno", t: "Stretches out across six seats" }
    ] }
  ],
  scrivi: [
    { id: "tre-s01", q: "At 2 a.m., from the top bunk, {P} whispers to the person below: “___”", riserve: ["You up? I am. For three hours now","Did you hear that cow too?","If I fall, catch me. Thanks"] },
    { id: "tre-s02", q: "{P} leaves the bunk neighbor a note: “Sorry about last night, I don't usually ___”", riserve: ["talk about my aunt in my sleep","sleep with my feet on your pillow","sing show tunes at four a.m."] },
    { id: "tre-s03", q: "The head conductor announces: “We have a special passenger: {P}, who ___”", riserve: ["ordered breakfast at 2 a.m.","snores louder than the engine","has adopted all of car 9"] },
    { id: "tre-s04", q: "At three in the morning {P} grabs the conductor's microphone. What do they announce?", riserve: ["Whoever has chips, report to cabin 4","Next stop: my own bed","Guy in 6 is snoring: somebody wake him"] },
    { id: "tre-s05", q: "Train stopped in the middle of nowhere at 4 a.m. {P} texts the group chat: “___”", riserve: ["If I don't make it, the couch is yours","There's a cow. It's staring. Help","Stuck for an hour. Sending dark pics"] },
    { id: "tre-s06", q: "The conductor asks {P} why they don't have a ticket. What's the excuse?", riserve: ["A dog ate it on the platform","I thought this was the pizza train","My grandma's driving this thing"] },
    { id: "tre-s07", q: "The lady in cabin 3 is missing her pie. {P} investigates and accuses: “___”", riserve: ["You, sir! You've got crumbs on your chin","The kid: way too quiet","Me. Sorry, it was looking at me"] },
    { id: "tre-s08", q: "{P} writes a postcard from the night train: “Hi everyone, here ___”", riserve: ["the bed is as wide as a breadstick","a guy snores in C major","the conductor is my new best friend"] },
    { id: "tre-s09", q: "At 3 a.m. the train stops and a man on the platform holds a sign for {P}. What does it say?", riserve: ["You left the iron on","Mom says: put on a sweater","Welcome to Vegas! Oh, wrong person"] },
    { id: "tre-s10", q: "{P} and the cabin neighbors form a team to survive the night. What's it called?", riserve: ["The Sleepless Six","Bunks Gone Wild","Friends of the Cold Sandwich"] },
    { id: "tre-s11", q: "{P} writes instructions for the top bunk: “To climb up, ___”", riserve: ["ask for help and pray","remove your shoes and your dignity","two rungs, then just wing it"] },
    { id: "tre-s12", q: "{P} wakes up at a station they've never seen. What do they ask the first person they see?", riserve: ["What year is it?","Is there a train back to my bed?","Hold my bag? Be back at Christmas"] },
    { id: "tre-s13", q: "{P}'s travel journal: “2:14 a.m. ___”", riserve: ["The neighbor is snoring again","Out of cookies. The crisis begins","I see town lights. Bye, town"] },
    { id: "tre-s14", q: "The neighbor asks: “Mind if I open the window?” What does {P} say?", riserve: ["Only if you open that sandwich too","Please do, I love the Arctic","Sure, but then you're tucking me in"] },
    { id: "tre-s15", q: "Three-minute stop: {P} hops off and climbs back on with ___", riserve: ["a coffee and a dog","three pretzels and a new friend","somebody else's suitcase"] },
    { id: "tre-s16", q: "{P} makes up a bedtime story for the kid next door: “Once upon a time ___”", riserve: ["there was a train afraid of the dark","a conductor lost his own ticket","a bunk bed refused to make itself"] },
    { id: "tre-s17", q: "After 12 hours on the train, {P} calls home on arrival. First sentence?", riserve: ["I slept a grand total of four minutes","The guy in 6 says hi","Come get me: my legs are gone"] },
    { id: "tre-s18", q: "With one finger, {P} writes on the foggy train window: “___”", riserve: ["Help, my neighbor snores in German","Bye cows, bye towns, bye","A legend slept here"] }
  ],
  disegna: [
    { id: "tre-d01", q: "Draw {P}'s bunk after a 12-hour ride", su: "scena", adesivi: "🍫🍌📱🧻" },
    { id: "tre-d02", q: "Draw what {P} sees out the window at 3 a.m.", su: "scena", adesivi: "🌙🐄🏰🛸" },
    { id: "tre-d03", q: "Draw {P}'s cabin turned into a nightclub", su: "scena", adesivi: "🪩🎶💡🕺" },
    { id: "tre-d04", q: "Draw {P}'s bunk fort, built from blankets and suitcases", su: "scena", adesivi: "🧳🛡️🚫" },
    { id: "tre-d05", q: "Draw {P}'s dream train: what's in each car?", su: "scena", adesivi: "🍕🎢🛁🎠" },
    { id: "tre-d06", q: "Draw the middle-of-nowhere station where {P} gets off by mistake at 4 a.m.", su: "scena", adesivi: "🐄🌾🪧🦉" },
    { id: "tre-d07", q: "Draw on {P} the serious travel gear: fanny pack, neck pillow and…", su: "ritratto", adesivi: "🎒🧣🗺️🔦" },
    { id: "tre-d08", q: "Draw on {P} the mysterious night train passenger look", su: "ritratto", adesivi: "🎩🧥🗝️🔍" },
    { id: "tre-d09", q: "Draw on {P} the pajamas they roam the hallway in at 3 a.m.", su: "ritratto", adesivi: "🦄🐻⭐🌙" },
    { id: "tre-d10", q: "Draw on {P} all the souvenirs bought at every stop", su: "ritratto", adesivi: "🧲🎩🧁🗿" },
    { id: "tre-d11", q: "Draw on {P} the “I slept great” face at 6 a.m.", su: "ritratto", adesivi: "☕😎✨💤" },
    { id: "tre-d12", q: "Draw on {P} a conductor's hat and that in-charge attitude", su: "ritratto", adesivi: "🚂🚦🎺" }
  ],
  chi: [
    { id: "tre-c01", q: "Who would strike up a chat with a stranger on the night train and know their life story by two?", titolo: "Bunk Bed Therapist" },
    { id: "tre-c02", q: "Which one of us would board with a suitcase so huge it blocks the hallway for the whole car?", titolo: "Oversized Baggage" },
    { id: "tre-c03", q: "Who here would pack a four-course dinner from home, tablecloth and all?", titolo: "Private Dining Car" },
    { id: "tre-c04", q: "Who would hop off for a coffee at a stop and watch the train leave, cup in hand?", titolo: "Coffee on the Platform" },
    { id: "tre-c05", q: "Which one of us would fall asleep on the shoulder of the stranger in the next seat?", titolo: "A Stranger's Pillow" },
    { id: "tre-c06", q: "Who would film an hour of pitch black out the window “because it's poetic”?", titolo: "Director of Darkness" },
    { id: "tre-c07", q: "Who would ask “Are we there yet?” at every stop, waking up the whole cabin?", titolo: "Are We There Yet?" },
    { id: "tre-c08", q: "Who here would go to sleep in a stranger's bunk, swearing it's theirs?", titolo: "Bunk Squatter" },
    { id: "tre-c09", q: "Who would answer “Here!” like it's roll call when the conductor comes by at night?", titolo: "Present, Conductor!" },
    { id: "tre-c10", q: "Which one of us would board the wrong train and talk the whole car into changing destinations?", titolo: "Friendly Hijacker" },
    { id: "tre-c11", q: "Who would give an old lady the bottom bunk and climb up top without a word?", titolo: "Heart of Gold Bunk" },
    { id: "tre-c12", q: "Who would have a super loud phone call at 11 p.m. in a cabin for six?", titolo: "Human Speakerphone" },
    { id: "tre-c13", q: "Who here would get off the train with the window frame printed on half their face?", titolo: "Window Face" },
    { id: "tre-c14", q: "Who would make silly faces until the crying kid in the next cabin calms down?", titolo: "Train Car Babysitter" }
  ]
});

SG_CHIDINOI.posti.push({
  id: "villa", cod: "vil", nome: "In the Haunted Mansion", emoji: "🕯️",
  adesivi: "👻🕯️🕸️🦇🪞🔮🗝️🎃🐈‍⬛🧹📜🪑",
  entrata: [
    "Shivers Manor, midnight. A door creaks open: it's {P}.",
    "The candles flicker, the portrait grins. In the hot seat tonight: {P}.",
    "The house ghost welcomes you all. He specifically asked to meet {P}."
  ],
  immagini: [
    { id: "vil-i01", q: "Who's the butler who opens the mansion door for {P}?", carte: [
      { chi: "cameriere", faccia: "indifferente", piu: { mano: "tazza" }, t: "“We've expected you since 1823”" },
      { chi: "nonno", faccia: "sonno", t: "Dozes off mid-sentence" },
      { chi: "cameriere", f: "d", faccia: "furbo", piu: { collo: "papillon" }, t: "Giggles when she really shouldn't" },
      { chi: "mago", faccia: "pensieroso", t: "Your jacket? Gone. Forever" }
    ] },
    { id: "vil-i02", q: "Who's the ghost haunting {P}'s room?", carte: [
      { chi: "re", faccia: "arrabbiato", t: "A king who wants his throne back" },
      { chi: "cuoco", faccia: "pensieroso", t: "A chef seeking salt since 1800" },
      { chi: "ballerino", faccia: "estasi", t: "A dancer: waltzes at three a.m." },
      { chi: "nonna", faccia: "felice", t: "A granny who tucks you in" }
    ] },
    { id: "vil-i03", q: "{P} opens the closet to hide. Who's already in there?", carte: [
      { chi: "cugino", faccia: "furbo", t: "Your cousin, with a bag of chips" },
      { chi: "bimbo", faccia: "arrabbiato", t: "A kid: “This is MY spot”" },
      { chi: "clown", faccia: "felice", t: "A clown. Since when? No idea" },
      { chi: "vicino", faccia: "indifferente", t: "The neighbor, here to complain" }
    ] },
    { id: "vil-i04", q: "Who does {P} bring to the haunted mansion for moral support?", carte: [
      { chi: "nonna", faccia: "arrabbiato", t: "Grandma, slipper in hand" },
      { chi: "supereroe", faccia: "terrore", t: "A superhero who screams loudest" },
      { chi: "calciatore", faccia: "furbo", t: "The goalie: can block ghosts too" },
      { chi: "papa", faccia: "finto", t: "Dad: “It's just the wind”" }
    ] },
    { id: "vil-i05", q: "Midnight: the parlor piano is playing by itself. Who's sitting there when {P} walks in?", carte: [
      { chi: "rockstar", faccia: "esulta", t: "A rock star from 1700, on tour" },
      { chi: "bimbo", faccia: "pensieroso", t: "A kid who only knows “Chopsticks”" },
      { chi: "cantante", f: "d", faccia: "estasi", t: "A soprano who shatters the glasses" },
      { e: "🐈‍⬛🎹", t: "The cat, strolling across the keys" }
    ] },
    { id: "vil-i06", q: "Who's the mansion cook making dinner for {P}?", carte: [
      { chi: "cuoco", faccia: "furbo", t: "Soup of the day: “Don't ask”" },
      { chi: "mamma", faccia: "felice", t: "Meatballs for the ghosts too" },
      { chi: "vichingo", faccia: "esulta", t: "Wild boar for breakfast" },
      { chi: "mago", faccia: "furbo", t: "Cooks in a cauldron: green smoke" }
    ] },
    { id: "vil-i07", q: "One of the mansion ghosts falls in love with {P}. Who is it?", carte: [
      { chi: "elegante", faccia: "innamorato", t: "A count: writes poems on windows" },
      { chi: "cowboy", faccia: "furbo", t: "A cowboy: intense stare-downs" },
      { chi: "pirata", faccia: "felice", t: "A pirate: gifts you gold buttons" },
      { chi: "cantante", faccia: "triste", t: "A singer: wails just for you" }
    ] },
    { id: "vil-i08", q: "At 3 a.m. {P} heads down to the kitchen. Who's standing at the fridge?", carte: [
      { chi: "nonno", faccia: "sonno", t: "Sleepwalking grandpa in a robe" },
      { chi: "bimbo", faccia: "linguaccia", t: "A kid, spoon in the frosting" },
      { chi: "mago", faccia: "sorpreso", t: "A wizard hunting ingredients" },
      { chi: "vicino", faccia: "finto", t: "The neighbor: “I saw the light”" }
    ] },
    { id: "vil-i09", q: "There's an extra place set at dinner for the invisible “master of the house.” What does {P} do?", carte: [
      { e: "🪑🙋", t: "Sits there: nobody's using it" },
      { e: "🗣️👻", t: "Makes small talk with the chair" },
      { e: "🍖🤏", t: "Eats his portion too" },
      { e: "🚪🍽️", t: "Asks for room service" }
    ] },
    { id: "vil-i10", q: "The group splits up to explore the mansion. What does {P} do?", carte: [
      { e: "🕵️", t: "Goes solo: “Me? Scared?”" },
      { e: "🧲", t: "Sticks to the bravest one" },
      { e: "🚪🛡️", t: "Stays by the door, “on guard”" },
      { e: "🎬☝️", t: "“Split up? Seen any movies?”" }
    ] },
    { id: "vil-i11", q: "In the attic there's a porcelain doll that will not stop staring at {P}. What does {P} do?", carte: [
      { e: "🪆↩️", t: "Turns it to face the wall" },
      { e: "📸📱", t: "Takes a pic, sends it to everyone" },
      { e: "🎒🪆", t: "Takes it home as a souvenir" },
      { e: "🏃💨", t: "Flies down the stairs" }
    ] },
    { id: "vil-i12", q: "The power goes out in the mansion. What does {P} do?", carte: [
      { e: "🔦👉", t: "Phone flashlight, leads the way" },
      { e: "😱", t: "Screams and never stops" },
      { e: "👻😈", t: "Goes “Boo!” at people in the dark" },
      { e: "🤝", t: "Grabs the nearest arm" }
    ] },
    { id: "vil-i13", q: "The butler offers {P} a “special house tea.” What does {P} do?", carte: [
      { e: "🍵⚡", t: "Chugs it in one go" },
      { e: "🍵👉", t: "Has a friend try it first" },
      { e: "🪴", t: "Pours it into the potted plant" },
      { e: "🍪❓", t: "Asks if it comes with a cookie" }
    ] },
    { id: "vil-i14", q: "On a bet, the group dares {P} to sleep in the cursed room. How did it go?", carte: [
      { e: "😴😎", t: "Takes it and sleeps like a baby" },
      { e: "🕑🏃", t: "Takes it. Back with us by 2 a.m." },
      { e: "🃏", t: "Raises it with a new bet" },
      { e: "🧸🔦", t: "Only with 3 flashlights and Teddy" }
    ] },
    { id: "vil-i15", q: "{P} wakes up to find their clothes perfectly folded. Nobody did it. What now?", carte: [
      { e: "😍👕", t: "Tries to hire the ghost" },
      { e: "🧳💨", t: "Suitcase shut: we're leaving now" },
      { e: "🕵️☕", t: "Grills everyone over breakfast" },
      { e: "👕🌪️", t: "Messes them up again out of spite" }
    ] },
    { id: "vil-i16", q: "A storm traps everyone in the mansion till morning. What does {P} do?", carte: [
      { e: "🗺️", t: "Explores every single room" },
      { e: "🍰🔓", t: "Raids the kitchen" },
      { e: "🃏🕯️", t: "Card games by candlelight" },
      { e: "⚡🔢", t: "Stays up counting thunderclaps" }
    ] },
    { id: "vil-i17", q: "In a closet, {P} finds a hundred-year-old ball gown. What do they do?", carte: [
      { e: "👗💃", t: "Tries it on and works the runway" },
      { e: "🚪💥", t: "Slams that closet shut" },
      { e: "🙈👻", t: "Hides inside it to jump out" },
      { e: "💍🔍", t: "Checks the pockets for treasure" }
    ] },
    { id: "vil-i18", q: "The ghost pops up in front of {P} and goes: “Boo.” What does {P} do?", carte: [
      { e: "📢", t: "Goes “BOO!” back, louder" },
      { e: "📸⚡", t: "Takes its picture with the flash" },
      { e: "🏃💨", t: "Runs and leaves friends behind" },
      { e: "🥱", t: "“That's it?”" }
    ] },
    { id: "vil-i19", q: "To get even for the scare, {P} pranks the others. How did it go?", carte: [
      { e: "🚪⏳", t: "Three hours waiting in the closet" },
      { e: "👻🛏️", t: "Bedsheet over head, in the hall" },
      { e: "🧵🚪", t: "Creaking doors, rigged with string" },
      { e: "😱🪞", t: "Gets scared by their own prank" }
    ] },
    { id: "vil-i20", q: "The mansion has a locked room, and {P} has the key. What do they do?", carte: [
      { e: "🔓", t: "Opens it right up, in front of all" },
      { e: "🌙🤫", t: "Sneaks in alone at night" },
      { e: "🗝️🕳️", t: "Tosses the key down the well" },
      { e: "🔨🗝️", t: "Auctions off the key" }
    ] },
    { id: "vil-i21", q: "The group flees the mansion, but {P} comes out last. Why?", carte: [
      { e: "🚪🔒", t: "Wanted to shut the door properly" },
      { e: "🎥", t: "Was still filming" },
      { e: "🧥", t: "Looking for their favorite jacket" },
      { e: "👋👻", t: "Saying bye to the ghost" }
    ] },
    { id: "vil-i22", q: "What does {P} use to fight off the ghost?", carte: [
      { e: "🧄", t: "A string of Grandma's garlic" },
      { e: "🍳", t: "Mom's good frying pan" },
      { e: "🧹", t: "The broom, like a sword" },
      { e: "🧂", t: "Rock salt, by the fistful" }
    ] },
    { id: "vil-i23", q: "What does {P} take from the mansion as a souvenir?", carte: [
      { e: "🕯️", t: "A candelabra, “on loan”" },
      { e: "🖼️👀", t: "The painting whose eyes move" },
      { e: "📖✨", t: "The spell book (you never know)" },
      { e: "🗝️", t: "A key to who knows what" }
    ] },
    { id: "vil-i24", q: "If {P} were the mansion ghost, what would they do all night?", carte: [
      { e: "⛓️😩", t: "Chains and moaning, by the book" },
      { e: "🔔🏃", t: "Ring the doorbell and run" },
      { e: "🍪", t: "Steal cookies from the pantry" },
      { e: "🧦", t: "Hide one sock from every pair" }
    ] },
    { id: "vil-i25", q: "What face does {P} make when the group decides: “{P} opens the attic door”?", carte: [
      { lui: "terrore", t: "Holds the flashlight. From below" },
      { lui: "finto", t: "“Sure!” Starts tying their shoes…" },
      { lui: "esulta", t: "Races up: maybe there's treasure?" },
      { lui: "pensieroso", t: "Already mapping the escape route" }
    ] },
    { id: "vil-i26", q: "What face does {P} make finding out the ghost that had everyone screaming was the house cat?", carte: [
      { lui: "imbarazzo", t: "“I was screaming FOR the cat”" },
      { lui: "felice", t: "Cuddles the cat: all forgiven" },
      { lui: "arrabbiato", t: "No longer speaking to that cat" },
      { lui: "indifferente", t: "“I totally knew” (they didn't)" }
    ] },
    { id: "vil-i27", q: "What face does {P} make when the group photo from the mansion has one extra person in it?", carte: [
      { lui: "terrore", t: "Deletes the photo. Twice" },
      { lui: "sorpreso", t: "Counts: are we six or seven?" },
      { lui: "pensieroso", t: "Zooms in: nice sweater on him" },
      { lui: "linguaccia", t: "Posts it immediately" }
    ] },
    { id: "vil-i28", q: "What face does {P} make when the butler says: “Your room is the one where the bed rocks itself”?", carte: [
      { lui: "terrore", t: "Sleeping in the car. Done deal" },
      { lui: "furbo", t: "Sends their cousin to sleep there" },
      { lui: "sonno", t: "Perfect: out like a light" },
      { lui: "estasi", t: "Always dreamed of a bed like that" }
    ] }
  ],
  scrivi: [
    { id: "vil-s01", q: "On the mansion door there's a note from the ghost for {P}: “___”", riserve: ["Wipe your feet, I just mopped","You're two hundred years late","Those are my cobwebs, hands off"] },
    { id: "vil-s02", q: "The ghost wants {P}'s bed. {P} tries to cut a deal: “___”", riserve: ["We take turns: you get it till three","You can have the pillow, not the blanket","Fine, but no chains after 10"] },
    { id: "vil-s03", q: "During the séance, the glass moves and spells out a message for {P}. What does it say?", riserve: ["Give me back my slippers","Was it you who finished the cookies?","Close the window, there's a draft"] },
    { id: "vil-s04", q: "The plaque under the cursed portrait reads: “{P}, ___”", riserve: ["looking for the bathroom for 300 years","just wanted to take one picture","asked for the Wi-Fi in 1823"] },
    { id: "vil-s05", q: "{P} calls the “Ghosts in Your House? Call Us” hotline. What do they say?", riserve: ["One of them keeps finishing my milk","Come over, but bring pizza","No rush: he's actually nice"] },
    { id: "vil-s06", q: "{P} puts the haunted mansion up for sale. The listing says: “___”", riserve: ["Mansion for sale, free roommate included","Great acoustics: screams really carry","Energy saver: lights turn themselves on"] },
    { id: "vil-s07", q: "The ghost complains about {P} to the other ghosts: “Someone like that ___”", riserve: ["doesn't get scared, offers me tea","snores louder than my chains","asks me to iron their shirts"] },
    { id: "vil-s08", q: "{P} finds a secret passage. At the end there's a door that says: “___”", riserve: ["Restroom. Finally.","Cookie holders only","Exit. LOL, just kidding"] },
    { id: "vil-s09", q: "The second they're out of the mansion, {P} texts the group: “Guys, I swear, ___”", riserve: ["the painting winked at me","the ghost was wearing slippers","I heard the chandelier giggle"] },
    { id: "vil-s10", q: "{P} questions the mansion's magic mirror. The mirror answers: “___”", riserve: ["Not now: I'm reflecting","Ask me after coffee","Wipe me off first, then we'll talk"] },
    { id: "vil-s11", q: "{P} hears a noise and yells into the dark: “___”", riserve: ["If you're a burglar, we've got nothing","If you're a ghost, call first","I've got a slipper and I will use it"] },
    { id: "vil-s12", q: "{P} writes the mansion's travel guide: “Don't miss: ___”", riserve: ["the attic, if you have a flashlight","the 3 a.m. ghost, always on time","the kitchen: cookies are still good"] },
    { id: "vil-s13", q: "Before vanishing, the ghost gives {P} one single gift. What is it?", riserve: ["A chain, gently used","A TV remote from 1950","A bedsheet, washed on extra hot"] },
    { id: "vil-s14", q: "{P} answers the mansion's intercom. A voice says: “___”", riserve: ["Let me in. Never mind, I'm already in","Pizza for a Mr. Ghost","Did you book for three hundred years?"] },
    { id: "vil-s15", q: "The mansion's black cat follows {P} everywhere. What does {P} whisper to it?", riserve: ["If you see something, you run first","You know where the cookies are, right?","I'm not the ghost, I swear"] },
    { id: "vil-s16", q: "{P} makes a packing list for the next night at the mansion. Number one: ___", riserve: ["a flashlight that doesn't randomly die","a cousin to send in first","Grandma, who fears nothing"] },
    { id: "vil-s17", q: "Midnight: the grandfather clock strikes thirteen. {P} remarks: “___”", riserve: ["That clock runs fast","Thirteen? Then I'm running late","I'm not sleeping here. Bye"] },
    { id: "vil-s18", q: "The ghost offers {P} a swap: “You stay here and I ___”", riserve: ["take your spot on the couch","answer your texts. All of them","go to lunch at your mom's"] }
  ],
  disegna: [
    { id: "vil-d01", q: "Draw on {P} a gold frame and eyes that follow whoever walks by", su: "ritratto", adesivi: "🖼️👀✨" },
    { id: "vil-d02", q: "Draw {P} as the ghost living in the painting: sheet and chains", su: "ritratto", adesivi: "⛓️😴" },
    { id: "vil-d03", q: "Draw on {P} the 300-year-old noble look: wig, ruffled collar, beauty mark", su: "ritratto", adesivi: "🎩🌹📜" },
    { id: "vil-d04", q: "Draw on {P} cobwebs, dust and the spider who's lived there for centuries", su: "ritratto", adesivi: "🕷️🐀" },
    { id: "vil-d05", q: "Draw on {P} vampire fangs, a cape and perfect hair", su: "ritratto", adesivi: "🧛🌙🦇" },
    { id: "vil-d06", q: "Draw on {P} a servant's uniform: candelabra and one raised eyebrow", su: "ritratto", adesivi: "🎩🛎️" },
    { id: "vil-d07", q: "Draw {P}'s room at the mansion, decorated by the ghost", su: "scena", adesivi: "🛏️⛓️🕰️🧸" },
    { id: "vil-d08", q: "Draw the ghost party in the ballroom, with {P} as guest of honor", su: "scena", adesivi: "🎉🎻🍰🎈" },
    { id: "vil-d09", q: "Draw the mansion after {P} turns it into a bed and breakfast", su: "scena", adesivi: "🛎️🥐⭐🌷" },
    { id: "vil-d10", q: "Draw the ghost trap built by {P}", su: "scena", adesivi: "🧲🪤🍪🧺" },
    { id: "vil-d11", q: "Draw {P}'s hiding spot during the ghost hunt", su: "scena", adesivi: "🛋️🧺🪴🔦" },
    { id: "vil-d12", q: "Draw {P}'s hair after a night at the mansion: standing straight up", su: "ritratto", adesivi: "⚡💫🕷️🌪️" }
  ],
  chi: [
    { id: "vil-c01", q: "Who would mistake a suit of armor for a ghost and challenge it to a duel with an umbrella?", titolo: "Knight of the Umbrella" },
    { id: "vil-c02", q: "Which one of us would try to befriend the ghost, asking its name and where it's from?", titolo: "Tea With a Ghost" },
    { id: "vil-c03", q: "Who here would hear a noise in the attic and send the others first “to watch their backs”?", titolo: "The Brave Rear Guard" },
    { id: "vil-c04", q: "Who would get scared by their own reflection in the dusty hallway mirror?", titolo: "Mirror, Mirror, Aaah!" },
    { id: "vil-c05", q: "Which one of us would go through the ghost's drawers looking for jewelry?", titolo: "Nosiest in the Afterlife" },
    { id: "vil-c06", q: "Who would swear that creak was “just the house settling,” while shaking like a leaf?", titolo: "Just the House Settling" },
    { id: "vil-c07", q: "Who would sing at the top of their lungs to get up the nerve to cross the dark hallway?", titolo: "Loudest Courage" },
    { id: "vil-c08", q: "Who here would spend the night filming a video for social media, in a documentary voice?", titolo: "Ghost Hunter for Likes" },
    { id: "vil-c09", q: "Who would offer to cook for everyone and make a soup scarier than the ghosts?", titolo: "Soup of Horrors" },
    { id: "vil-c10", q: "Which one of us, with a ghost on their heels, would stop halfway down the hall to apologize to it?", titolo: "Excuse Me, Mr. Ghost" },
    { id: "vil-c11", q: "Who would hold a scared friend's hand in the dark and never tell a soul?", titolo: "Steady Hand in the Dark" },
    { id: "vil-c12", q: "Who would read the spell from the dusty old book out loud, “just to see what happens”?", titolo: "Just to See What Happens" },
    { id: "vil-c13", q: "Who would sleep with the light on for a month afterward, swearing they're not scared?", titolo: "Night-Light Forever" },
    { id: "vil-c14", q: "Who here would make everyone scream by wandering around at night in a face mask?", titolo: "The Ghost Was You" }
  ]
});

SG_CHIDINOI.posti.push({
  id: "isola", cod: "iso", nome: "On a Desert Island", emoji: "🏝️",
  adesivi: "🌴🥥🪵🔥🐚🦀🐢🍌⛵📜🪁🦜",
  entrata: [
    "Shipwreck confirmed. Food supply: one coconut. On the hot seat: {P}.",
    "The island: blue sea, white sand, zero pizza places. {P}, you're up.",
    "Day 1 on the island. {P} has already asked where the tiki bar is."
  ],
  immagini: [
    { id: "iso-i01", q: "Who gets shipwrecked on the island with {P}?", carte: [
      { chi: "cuoco", faccia: "triste", t: "A chef. With no pans" },
      { chi: "influencer", faccia: "finto", piu: { mano: "telefono" }, t: "Looks for Wi-Fi under every rock" },
      { chi: "prof", faccia: "pensieroso", piu: { mano: "libro" }, t: "An expert, but only from books" },
      { chi: "nonna", faccia: "felice", t: "A grandma who rescued the sauce" }
    ] },
    { id: "iso-i02", q: "After three weeks, who shows up to rescue {P}?", carte: [
      { chi: "capitano", faccia: "sorpreso", t: "A captain who's also lost" },
      { chi: "pescatore", faccia: "indifferente", t: "A fisherman, after one more cast" },
      { chi: "bagnino", faccia: "arrabbiato", t: "The lifeguard: “Out of the water!”" },
      { chi: "mamma", faccia: "arrabbiato", t: "Mom, on a pedal boat" }
    ] },
    { id: "iso-i03", q: "Who lives in the hut next to {P}'s?", carte: [
      { chi: "pirata", faccia: "sonno", t: "A retired pirate" },
      { chi: "vicino", faccia: "arrabbiato", t: "A neighbor who hates your smoke" },
      { chi: "turista", faccia: "felice", t: "A tourist who thinks it's a resort" },
      { chi: "dj", faccia: "esulta", t: "A DJ: nightly raves with the crabs" }
    ] },
    { id: "iso-i04", q: "{P} heads to the other side of the island. Who's there?", carte: [
      { chi: "re", faccia: "furbo", t: "The island king: he wants a bow" },
      { chi: "corriere", faccia: "indifferente", t: "A delivery guy: “Sign here”" },
      { chi: "scout", faccia: "esulta", t: "A scout: just here for the badge" },
      { chi: "vichingo", faccia: "sorpreso", t: "A Viking who took the wrong ocean" }
    ] },
    { id: "iso-i05", q: "Back home at last. Who interviews {P} about the shipwreck?", carte: [
      { chi: "presentatore", faccia: "estasi", t: "Makes you cry on prime time" },
      { chi: "presentatore", f: "d", faccia: "sonno", t: "Only asks what you ate" },
      { chi: "cugino", faccia: "furbo", piu: { mano: "telefono" }, t: "Your cousin, livestreaming it" },
      { chi: "mamma", faccia: "arrabbiato", t: "Mom: “Did you wear sunscreen?”" }
    ] },
    { id: "iso-i06", q: "Who climbs onto the raft with {P}?", carte: [
      { chi: "capitano", faccia: "furbo", t: "Gives orders but can't row" },
      { chi: "nonno", faccia: "felice", t: "Rows alone and sings the whole way" },
      { chi: "bimbo", faccia: "esulta", t: "Wants a swim every five minutes" },
      { chi: "turista", faccia: "sonno", t: "Falls asleep hugging the oar" }
    ] },
    { id: "iso-i07", q: "Who swims up to {P}'s island like it's no big deal?", carte: [
      { chi: "clown", faccia: "sorpreso", t: "A clown: “Where's the circus?”" },
      { chi: "mago", faccia: "imbarazzo", t: "A magician whose trick went wrong" },
      { chi: "impiegato", faccia: "finto", piu: { collo: "cravatta" }, t: "An office guy: “Vacation at last”" },
      { chi: "supereroe", faccia: "pensieroso", t: "A superhero who missed his flight" }
    ] },
    { id: "iso-i08", q: "A cruise ship sails past the island and doesn't stop. Who waves at {P} from the deck?", carte: [
      { chi: "animatore", faccia: "esulta", t: "The cruise director, doing a dance" },
      { chi: "capitano", faccia: "felice", t: "The captain: waves and floors it" },
      { chi: "cantante", f: "d", faccia: "estasi", piu: { mano: "microfono" }, t: "A singer: “This one's for you!”" },
      { chi: "cameriere", faccia: "furbo", t: "A waiter showing off the buffet" }
    ] },
    { id: "iso-i09", q: "Who finds the message in a bottle that {P} threw out to sea?", carte: [
      { chi: "nonna", faccia: "felice", t: "A grandma: she sends back a recipe" },
      { chi: "bimbo", faccia: "linguaccia", t: "A kid: draws all over it" },
      { chi: "pescatore", faccia: "indifferente", t: "A fisherman: tosses it right back" },
      { chi: "prof", faccia: "pensieroso", t: "A professor: fixes your spelling" }
    ] },
    { id: "iso-i10", q: "The tide carries off {P}'s flip-flops, the only pair on the island. What does {P} do?", carte: [
      { e: "🏊🩴", t: "Swims half an hour to save them" },
      { e: "🍃👣", t: "Makes a new pair out of leaves" },
      { e: "🦶😎", t: "Goes barefoot forever now" },
      { e: "🦀👉", t: "Blames the crab. Publicly" }
    ] },
    { id: "iso-i11", q: "There's only one banana tree on the island. What does {P} do?", carte: [
      { e: "🍌➗", t: "Splits them perfectly evenly" },
      { e: "🍌🕳️", t: "Buries half of them in the sand" },
      { e: "🪧🍌", t: "Hangs a sign on it: “Private”" },
      { e: "🍌😋", t: "Eats every one on the first day" }
    ] },
    { id: "iso-i12", q: "Ten days without a plate of pasta. What does {P} do?", carte: [
      { e: "🌿🍝", t: "Seaweed spaghetti" },
      { e: "🍕✏️", t: "Draws a pizza and stares at it" },
      { e: "🐟🥥", t: "Fish and coconut, and loving it" },
      { e: "😤", t: "Fights over every little thing" }
    ] },
    { id: "iso-i13", q: "{P} finds a broken radio on the beach. What happens to it?", carte: [
      { e: "🔧📻", t: "Spends days trying to fix it" },
      { e: "🪑📻", t: "It's a stool now" },
      { e: "🎧🎶", t: "Pretends it works and plays DJ" },
      { e: "🐟🪤", t: "Turns it into a fish trap" }
    ] },
    { id: "iso-i14", q: "Time to split up the island chores. What does {P} take?", carte: [
      { e: "📣👑", t: "Being the boss. That's the chore" },
      { e: "🎣", t: "Fishing, far away from everyone" },
      { e: "🍳", t: "Cooking: you get to taste it all" },
      { e: "🪵☕", t: "Firewood, with lots of breaks" }
    ] },
    { id: "iso-i15", q: "After a week on the island, who does {P} start talking to?", carte: [
      { e: "🥥✏️", t: "A coconut with a face drawn on it" },
      { e: "🦀🦀", t: "The crabs, each one by name" },
      { e: "🗣️", t: "Agrees with their own shadow" },
      { e: "🌊🌅", t: "The ocean, every night at sunset" }
    ] },
    { id: "iso-i16", q: "A giant turtle strolls down the beach. What does {P} do?", carte: [
      { e: "🐢👣", t: "Follows it to see where it goes" },
      { e: "🐢👋", t: "Names it Linda and always says hi" },
      { e: "🐢📜", t: "Trusts it to deliver a message" },
      { e: "🐢🏁", t: "Challenges it to a race. And loses" }
    ] },
    { id: "iso-i17", q: "A trunk full of fancy clothes washes ashore. What does {P} do?", carte: [
      { e: "🤵🥥", t: "Black tie for coconut dinner" },
      { e: "⛺👗", t: "Turns them into a tent" },
      { e: "🧥🧥", t: "Puts them all on at once" },
      { e: "💃🏖️", t: "Fashion show on the beach" }
    ] },
    { id: "iso-i18", q: "Three gigantic eggs turn up on the island. What does {P} do?", carte: [
      { e: "🍳", t: "Omelets for everybody" },
      { e: "🥚🔥", t: "Sits on them to see what hatches" },
      { e: "🦖😰", t: "Backs away: the mom must be huge" },
      { e: "🥚🖌️", t: "Paints all our faces on them" }
    ] },
    { id: "iso-i19", q: "A month in, there's a five-star resort right behind the hill. What does {P} do?", carte: [
      { e: "🥐🏨", t: "Goes straight there for breakfast" },
      { e: "🤫🏨", t: "Sneaks over and tells no one" },
      { e: "🙅🏝️", t: "Refuses: it's an adventure now" },
      { e: "😡📅", t: "Is furious about the wasted month" }
    ] },
    { id: "iso-i20", q: "The rescue boat arrives, but there's only room for half the group. What does {P} do?", carte: [
      { e: "🚢👋", t: "Hops on first: “I'll send help!”" },
      { e: "🙏", t: "Stays behind and lets others go" },
      { e: "🎲", t: "Suggests drawing straws" },
      { e: "🤝", t: "Only boards with their best friend" }
    ] },
    { id: "iso-i21", q: "A new castaway builds a hut way nicer than {P}'s. What does {P} do?", carte: [
      { e: "🛖📏", t: "Adds a whole yard to theirs. Now" },
      { e: "🍌🤝", t: "Goes to work for them, for bananas" },
      { e: "😤🪧", t: "Puts up a sign: “No permit”" },
      { e: "🛖🏃", t: "Moves right in: “We're roommates”" }
    ] },
    { id: "iso-i22", q: "After a year on the island, {P} gets home. What's the very first thing they do?", carte: [
      { e: "🍕", t: "A whole pizza, immediately" },
      { e: "📱🔔", t: "Turns on the phone: 4,000 alerts" },
      { e: "🤗", t: "Runs to give Mom a huge hug" },
      { e: "🚿⏳", t: "A three-hour shower" }
    ] },
    { id: "iso-i23", q: "What does {P} find on the beach and treat like buried treasure?", carte: [
      { e: "🧴", t: "A half-full bottle of shampoo" },
      { e: "🐚", t: "A pink seashell: “It's mine”" },
      { e: "🕶️", t: "Sunglasses missing one lens" },
      { e: "🦆", t: "A rubber ducky" }
    ] },
    { id: "iso-i24", q: "What flag does {P} plant on the highest point of the island?", carte: [
      { e: "🍕🚩", t: "A pizza on a stick" },
      { e: "🧦", t: "A sock, the cleanest one" },
      { e: "🏳️", t: "A white flag, immediately" },
      { e: "🩲", t: "Their very best underwear" }
    ] },
    { id: "iso-i25", q: "What does {P} use as a pillow on the island?", carte: [
      { e: "🥥", t: "A coconut, hard as a rock" },
      { e: "🦺", t: "The life jacket" },
      { e: "👟", t: "Their shoes, socks included" },
      { e: "🐢", t: "A very patient turtle" }
    ] },
    { id: "iso-i26", q: "The ship is sinking. What does {P} save first?", carte: [
      { e: "🔌", t: "The phone charger (no outlet)" },
      { e: "🧴☀️", t: "The SPF 50 sunscreen" },
      { e: "🍝", t: "A box of spaghetti" },
      { e: "🧸", t: "Their trusty old stuffed animal" }
    ] },
    { id: "iso-i27", q: "What face does {P} make after three hours of opening a coconut, only to find it empty?", carte: [
      { lui: "arrabbiato", t: "Hurls it in the sea. Wants it back" },
      { lui: "triste", t: "Hugs it anyway" },
      { lui: "indifferente", t: "Cracks another: nothing but time" },
      { lui: "sorpreso", t: "Calls everyone to see the mystery" }
    ] },
    { id: "iso-i28", q: "What face does {P} make waking up with a crab clamped on their big toe?", carte: [
      { lui: "terrore", t: "Screams so loud Ohio hears it" },
      { lui: "arrabbiato", t: "Declares war on all crabs" },
      { lui: "sonno", t: "Rolls over, crab and all" },
      { lui: "sorpreso", t: "“Well, good morning to you too”" }
    ] },
    { id: "iso-i29", q: "What face does {P} make when a monkey runs off with their sunglasses?", carte: [
      { lui: "arrabbiato", t: "Chases it up the palm tree" },
      { lui: "linguaccia", t: "Makes faces at it from below" },
      { lui: "triste", t: "Is doomed to squint forever" },
      { lui: "furbo", t: "Offers a banana as a trade" }
    ] },
    { id: "iso-i30", q: "What face does {P} make when the first rain hits the hut they just finished?", carte: [
      { lui: "triste", t: "Waves bye as the hut floats away" },
      { lui: "arrabbiato", t: "Argues with the cloud" },
      { lui: "esulta", t: "A free shower, finally" },
      { lui: "indifferente", t: "Sits under a leaf and just waits" }
    ] }
  ],
  scrivi: [
    { id: "iso-s01", q: "After a month on the island, {P} has one tip for future castaways: “___”", riserve: ["You can't open a coconut with your teeth","Make friends with the crabs right away","Bring a couch"] },
    { id: "iso-s02", q: "{P}'s message in a bottle: “Mom, I'm fine. The only thing I miss is ___”", riserve: ["your Sunday pot roast","the couch with my butt print","fighting with my brother"] },
    { id: "iso-s03", q: "{P} explains to everyone why the boat sank: “___”", riserve: ["I only wanted to steer for a second","I was taking a selfie","I tried to pull a U-turn"] },
    { id: "iso-s04", q: "{P} uses a coconut as a phone to call for help. What do they say?", riserve: ["Hello? Can you put Mom on?","One pizza. Address: uh, an island","I'll hold. I've got time"] },
    { id: "iso-s05", q: "All day long, the island parrot repeats one thing {P} says. What is it?", riserve: ["Who ate the last banana?","Five more minutes and I'm up","Just so we're clear, I'm the boss"] },
    { id: "iso-s06", q: "{P} draws a map of the island and gives it a name. What is it?", riserve: ["Isle of the Eternal Nap","Coconut Beach Resort (zero stars)","The Island Where Nobody Calls Me"] },
    { id: "iso-s07", q: "{P} opens the island's only “restaurant.” Today's special: ___", riserve: ["offended crab with a side of seaweed","coconut-crusted coconut on coconut","banana flambé (by accident)"] },
    { id: "iso-s08", q: "{P} has been trying to start a fire for three hours. To the stick: “___”", riserve: ["Please, do it for my mom","If you don't light, I'm eating it raw","You're the island's last twig, ya know"] },
    { id: "iso-s09", q: "{P} gets a bottle from another castaway. The note inside says: “___”", riserve: ["Got a can opener? I've got beans","No Wi-Fi either? Write me","I'm on the island across from yours. Hi!"] },
    { id: "iso-s10", q: "{P} spots a ship coming and rehearses a speech for the rescuers: “___”", riserve: ["Finally! Did you bring any ranch?","Oh. I was expecting the pizza guy","One sec, I'm finishing my tan"] },
    { id: "iso-s11", q: "{P} opens a souvenir shop on the island. The bestseller is ___", riserve: ["a coconut that says “Hi”","sand in a bottle with a seaweed cork","a photo with the crab, you pick the pose"] },
    { id: "iso-s12", q: "Years later, {P} tells the grandkids about the shipwreck, stretching it a bit: “___”", riserve: ["I wrestled crabs every single day","Hundred-foot waves. Okay, maybe six","I beat a shark. It was a tuna"] },
    { id: "iso-s13", q: "A tourist paddles up in a canoe and asks {P} the way to the hotel. {P} says: “___”", riserve: ["Hotel? I've lived here six months","Take me with you and I'll show you","Straight ahead, left at the big coconut"] },
    { id: "iso-s14", q: "You need a password to get into {P}'s hut. What is it?", riserve: ["Yours is the prettiest coconut","Crab is friend, friend is crab","I washed my feet, I swear"] },
    { id: "iso-s15", q: "On the day they leave, {P} leaves the island a note: “___”", riserve: ["Thanks for all the sand everywhere","Sorry about the palm tree I knocked over","I'd write, but I don't have a stamp"] },
    { id: "iso-s16", q: "Every day a seagull steals {P}'s fish. Today {P} yells at it: “___”", riserve: ["At least leave me the bones!","I know you: you're yesterday's guy","Let's partner up: you fish, I cook"] },
    { id: "iso-s17", q: "{P} orders from the island's imaginary waiter: “I'll have ___”", riserve: ["a coconut, but hold the coconut","the usual: nothing, well done","whatever the crab's having"] }
  ],
  disegna: [
    { id: "iso-d01", q: "Draw {P}'s hut after a month on the island", su: "scena", adesivi: "🛖🪑🛁🍍" },
    { id: "iso-d02", q: "Draw {P}'s contraption for catching fish without getting wet", su: "scena", adesivi: "🎣🐟🪝🪵🧺" },
    { id: "iso-d03", q: "Draw the friends {P} makes on the island: crabs, turtles, and…", su: "scena", adesivi: "🐒🐬🐙🦩" },
    { id: "iso-d04", q: "Draw the treasure {P} digs up under the palm tree", su: "scena", adesivi: "👑🪙🧦🍝" },
    { id: "iso-d05", q: "Draw the dream ship that shows up to rescue {P}", su: "scena", adesivi: "🚢🍕🎉🛟" },
    { id: "iso-d06", q: "Draw the pool {P} digs right by the ocean", su: "scena", adesivi: "🏊🪣🛟🌊" },
    { id: "iso-d07", q: "Draw {P}'s protection against coconuts falling out of the trees", su: "ritratto", adesivi: "🥥⛑️🪵🍃" },
    { id: "iso-d08", q: "Draw the parrot that lives on {P}'s head, nest and all", su: "ritratto", adesivi: "🪺🪶🍌" },
    { id: "iso-d09", q: "Draw {P} with island-made sunglasses, watch, and handbag", su: "ritratto", adesivi: "🌺🪢🍂" },
    { id: "iso-d10", q: "Draw {P} dressed up as the Crab King, fake claws included", su: "ritratto", adesivi: "🦞👑✨" },
    { id: "iso-d11", q: "Draw {P}'s gear for climbing the palm tree to get coconuts", su: "ritratto", adesivi: "🪢🧤🐒🪜" },
    { id: "iso-d12", q: "Draw {P} wearing a snorkel mask made from two coconut shells", su: "ritratto", adesivi: "🥥🐠🫧🐙" }
  ],
  chi: [
    { id: "iso-c01", q: "Which one of us would write “HELP” in the sand so small you can't even read it from the palm tree?", titolo: "Itty-Bitty SOS" },
    { id: "iso-c02", q: "Who here would take over the island and start carving laws into tree bark?", titolo: "The Palm Tree Throne" },
    { id: "iso-c03", q: "Which one of us would spend the whole shipwreck tanning, because “a ship will come eventually”?", titolo: "Castaway on Vacation" },
    { id: "iso-c04", q: "Who here would go spearfishing and come back all proud holding a flip-flop?", titolo: "Catch of the Day: Flip-Flop" },
    { id: "iso-c05", q: "Which one of us would count the days with notches on a palm tree… and lose track at four?", titolo: "Four Notches and Done" },
    { id: "iso-c06", q: "Who would keep everyone's spirits up with a nightly coconut puppet show?", titolo: "Coconut Puppet Master" },
    { id: "iso-c07", q: "Which one of us would split the last coconut with everybody, even the people who did nothing?", titolo: "Heart of Coconut" },
    { id: "iso-c08", q: "Who here would train a monkey to fetch bananas… and end up fetching bananas for the monkey?", titolo: "Employee of the Monkey" },
    { id: "iso-c09", q: "Which one of us would make a vine hammock on day one and never get out of it?", titolo: "Permanent Hammock Resident" },
    { id: "iso-c10", q: "Who would build a raft and watch it sink six feet from shore, in front of everyone?", titolo: "The Six-Foot Voyage" },
    { id: "iso-c11", q: "Which one of us would try to make pizza on a hot rock with coconut flour?", titolo: "Coconut Crust Chef" },
    { id: "iso-c12", q: "Who here would still be talking like a pirate six months after getting home?", titolo: "Arrr You Still Doing That?" },
    { id: "iso-c13", q: "Which one of us would get up before everybody else, every morning, to keep the fire going?", titolo: "Keeper of the Flame" },
    { id: "iso-c14", q: "Who would be homesick for traffic jams and car horns after two days on the island?", titolo: "Misses the Honking" }
  ]
});
