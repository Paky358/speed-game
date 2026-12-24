/* DATI in inglese americano — «Chi di Noi?», file 5
   Stessa forma del file italiano, SPENTO: non lo carica nessuno. Fatto con D:/SG-carte-lingue (24 dic 2026).
   Voci lasciate fuori: docs/inglese/ . Cosa serve al gioco per usarlo: docs/giochi/chidinoi.md, docs/giochi/sipero.md */
window.SG_CHIDINOI = window.SG_CHIDINOI || { posti: [], comuni: [] };

SG_CHIDINOI.posti.push({
  id: "compleanno", cod: "cmp", nome: "At the Birthday Party", emoji: "🎂",
  adesivi: "🎂🕯️🎈🎁🎉🎊🥳🍰🧁👑🎀🍭",
  entrata: [
    "{P}'s party! Balloons blown up, cake ready, guests… running late.",
    "Lights off, candles lit, everybody hush: here comes {P}!",
    "The “Gift for {P}” group chat has 300 messages and zero ideas."
  ],
  immagini: [
    { id: "cmp-i01", q: "Friends book an entertainer for {P}'s party. Who shows up?", carte: [
      { chi: "animatore", faccia: "esulta", piu: { mano: "microfono" }, t: "“I can't hear you!” on repeat" },
      { chi: "clown", faccia: "triste", t: "Gets teary at every candle" },
      { chi: "mago", faccia: "furbo", piu: { animale: "coniglio" }, t: "Makes the cake vanish. Forever" },
      { chi: "dj", faccia: "indifferente", t: "Only plays songs from 1997" }
    ] },
    { id: "cmp-i02", q: "One guest shows up to {P}'s party an hour early. Who is it?", carte: [
      { chi: "zia", faccia: "felice", piu: { mano: "fiore" }, t: "“Let me help!” Moves everything" },
      { chi: "nonno", faccia: "indifferente", t: "Sits down: “So when do we eat?”" },
      { chi: "bimbo", faccia: "esulta", t: "Already opened a present. Yours." },
      { chi: "cugino", faccia: "sonno", t: "Got the time wrong: naps on couch" }
    ] },
    { id: "cmp-i03", q: "“Happy Birthday” starts up for {P}. Who wrecks the sing-along?", carte: [
      { chi: "nonna", faccia: "estasi", piu: { mano: "microfono" }, t: "Starts in a totally different key" },
      { chi: "cantante", faccia: "esulta", t: "Holds the last note for a minute" },
      { chi: "zio", faccia: "furbo", t: "Switches to Spanish halfway" },
      { chi: "bimbo", faccia: "linguaccia", t: "Blows out the candles mid-song" }
    ] },
    { id: "cmp-i04", q: "{P}'s party ended an hour ago, but one guest won't leave. Who is it?", carte: [
      { chi: "nonno", faccia: "sonno", t: "On the couch: “Just five minutes”" },
      { chi: "cugino", faccia: "furbo", t: "Polishing off every last leftover" },
      { chi: "vicino", faccia: "felice", piu: { mano: "tazza" }, t: "Recounting a vacation from 1999" },
      { chi: "zio", faccia: "esulta", t: "Helps clean up: breaks two plates" }
    ] },
    { id: "cmp-i05", q: "Friends are planning a surprise party for {P}. Who blows it?", carte: [
      { chi: "mamma", faccia: "felice", piu: { mano: "telefono" }, t: "Sends you the invitation too" },
      { chi: "influencer", faccia: "innamorato", t: "Posts the surprise on their story" },
      { chi: "zio", faccia: "esulta", t: "Yells “Surprise!” at the mailman" },
      { chi: "nonno", faccia: "sonno", t: "Falls asleep behind the couch" }
    ] },
    { id: "cmp-i06", q: "Who's making the cake for {P}'s party?", carte: [
      { chi: "cuoco", faccia: "estasi", t: "Five tiers, for six guests" },
      { chi: "nonna", faccia: "felice", t: "The usual pound cake: 9 pounds" },
      { chi: "papa", faccia: "imbarazzo", t: "Tried a tutorial: not even close" },
      { chi: "cugino", faccia: "furbo", t: "Video game themed: it collapsed" }
    ] },
    { id: "cmp-i07", q: "Who wins “Best Dressed Guest” at {P}'s party?", carte: [
      { chi: "elegante", faccia: "felice", piu: { collo: "papillon" }, t: "A tux, for pizza night" },
      { chi: "nonno", faccia: "finto", t: "Shoes shined like mirrors" },
      { chi: "rockstar", faccia: "indifferente", t: "A leather jacket, even in July" },
      { chi: "bimbo", faccia: "esulta", piu: { collo: "papillon" }, t: "A bow tie and light-up sneakers" }
    ] },
    { id: "cmp-i08", q: "Who's taking pictures at {P}'s party?", carte: [
      { chi: "influencer", faccia: "innamorato", t: "Takes selfies with your cake" },
      { chi: "nonno", faccia: "sorpreso", piu: { mano: "telefono" }, t: "A finger over every single one" },
      { chi: "zia", faccia: "furbo", t: "Always catches you mid-bite" },
      { chi: "papa", faccia: "pensieroso", t: "Vertical video, flash on" }
    ] },
    { id: "cmp-i09", q: "Who stays glued to {P} the whole party, never letting go for a second?", carte: [
      { chi: "nonno", faccia: "felice", t: "Tells you gas was 90 cents once" },
      { chi: "bimbo", faccia: "furbo", piu: { mano: "lecca" }, t: "Steals the chips off your plate" },
      { chi: "zia", faccia: "sorpreso", piu: { collo: "perle" }, t: "“Fix my phone? It keeps beeping”" },
      { chi: "cugino", faccia: "indifferente", t: "Wants the Wi-Fi password" }
    ] },
    { id: "cmp-i10", q: "Who calls {P} at 7 a.m. to say happy birthday?", carte: [
      { chi: "nonna", faccia: "estasi", piu: { mano: "telefono" }, t: "Sings the whole song. Twice" },
      { chi: "zio", faccia: "felice", t: "Guesses your age, ten years over" },
      { chi: "mamma", faccia: "innamorato", t: "Relives your birth, play-by-play" },
      { chi: "capo", faccia: "indifferente", piu: { mano: "tazza" }, t: "“Happy birthday! About that file…”" }
    ] },
    { id: "cmp-i11", q: "At the party, who drags {P} out to dance?", carte: [
      { chi: "ballerino", faccia: "estasi", t: "Salsa, spins, and a big final dip" },
      { chi: "nonna", faccia: "esulta", t: "Polka, and she never lets go" },
      { chi: "animatore", faccia: "esulta", piu: { collo: "fischietto" }, t: "Conga line, and you're the engine" },
      { chi: "bimbo", faccia: "felice", t: "Dances on your feet, barefoot" }
    ] },
    { id: "cmp-i12", q: "{P} remembers a friend's party at the last minute. What gift does {P} bring?", carte: [
      { e: "🌹⛽", t: "Flowers from the gas station" },
      { e: "💌🤗", t: "A coupon: “good for one hug”" },
      { e: "🧴🛒", t: "Body wash from the supermarket" },
      { e: "🖼️🤳", t: "A rush-printed photo of you two" }
    ] },
    { id: "cmp-i13", q: "The gift {P} brought to the party is a regift. What gives it away?", carte: [
      { e: "🏷️👵", t: "Inside: “To Buddy, love Aunt Sue”" },
      { e: "🎄📦", t: "Christmas wrapping. It's July." },
      { e: "🧾📅", t: "A receipt from three years ago" },
      { e: "🎁🔁", t: "It was a gift from tonight's host" }
    ] },
    { id: "cmp-i14", q: "Lights go out and the cake arrives, candles blazing. What does {P} do?", carte: [
      { e: "💨🕯️", t: "All in one breath: applause" },
      { e: "🌬️🕯️", t: "Blows a full minute, gets two" },
      { e: "👶💨", t: "Lets the little kids blow them out" },
      { e: "🤳🕯️", t: "Photo first: they all melt" }
    ] },
    { id: "cmp-i15", q: "The day after the party, what does {P} do?", carte: [
      { e: "🧹🎊", t: "Finds confetti until Christmas" },
      { e: "🍰🛌", t: "Cake for breakfast in bed" },
      { e: "📝🎁", t: "Writes down who gave what" },
      { e: "🛍️🔁", t: "Exchanges three gifts out of four" }
    ] },
    { id: "cmp-i16", q: "{P} is planning their own party. Where?", carte: [
      { e: "🍕🏠", t: "The corner pizza place, as always" },
      { e: "🎳👟", t: "Bowling, with the rental shoes" },
      { e: "🛋️🍿", t: "At home: couch, pizza, and a movie" },
      { e: "🏰🎉", t: "A rented mansion for 80 people" }
    ] },
    { id: "cmp-i17", q: "It's evening and no one has remembered {P}'s birthday. What does {P} do?", carte: [
      { e: "📢📱", t: "Posts ten stories with a candle" },
      { e: "🤐📅", t: "Says nothing. For a whole year." },
      { e: "✍️💬", t: "Texts the group, “It's the 12th”" },
      { e: "🎂🍴", t: "Buys a cake and finishes it solo" }
    ] },
    { id: "cmp-i18", q: "Everyone's chipping in for a friend's gift. What does {P} do?", carte: [
      { e: "💶⏳", t: "“I'll pay you later.” Never does." },
      { e: "📊📝", t: "Makes a chart of who's paid" },
      { e: "💡🙅", t: "Shoots down ideas, offers none" },
      { e: "🎁🤷", t: "Pays, no clue what the gift is" }
    ] },
    { id: "cmp-i19", q: "What does {P} bring to a party, besides the present?", carte: [
      { e: "🥤🍟", t: "Two bottles of soda and chips" },
      { e: "🔊🎶", t: "A speaker, and their own playlist" },
      { e: "🎲⏳", t: "A board game that takes 3 hours" },
      { e: "🐶❓", t: "The dog, without asking anyone" }
    ] },
    { id: "cmp-i20", q: "For the big 100th birthday party, what does {P} want?", carte: [
      { e: "📺🎤", t: "Live coverage in prime time" },
      { e: "🎂💨", t: "100 candles, one single breath" },
      { e: "🪩💃", t: "Dancing till sunrise" },
      { e: "🛋️😴", t: "No party: sleep, at last" }
    ] },
    { id: "cmp-i21", q: "{P}'s helium balloon floats away. What does {P} do?", carte: [
      { e: "🏃🎈", t: "Chases it all over town" },
      { e: "🪜🌳", t: "Goes to get the neighbor's ladder" },
      { e: "😢👋", t: "Waves it off like a kid to college" },
      { e: "🤷🎈", t: "“I set it free on purpose”" }
    ] },
    { id: "cmp-i22", q: "At {P}'s party the speaker breaks and the music dies. What does {P} do?", carte: [
      { e: "🎤🗣️", t: "Sings every song a cappella" },
      { e: "📱🥛", t: "Phone in a cup, full blast" },
      { e: "🥁🍳", t: "Drum solo on the pots and pans" },
      { e: "🏃🛒", t: "Runs out to buy a new speaker" }
    ] },
    { id: "cmp-i23", q: "{P}'s present is build-it-yourself furniture: 2,000 pieces. What happens?", carte: [
      { e: "📜🧐", t: "Reads the manual from line one" },
      { e: "🔨😤", t: "Wings it: 12 screws left over" },
      { e: "📦🗄️", t: "Stays in the basement, boxed" },
      { e: "📞🧰", t: "Calls the uncle who “fixes all”" }
    ] },
    { id: "cmp-i24", q: "Everyone yells “Surprise!” and the lights flip on. What face does {P} make?", carte: [
      { lui: "terrore", t: "Flings the groceries in the air" },
      { lui: "finto", t: "Has known for a week" },
      { lui: "estasi", t: "Hugs everyone, even strangers" },
      { lui: "arrabbiato", t: "“I'm in sweats, a heads-up?!”" }
    ] },
    { id: "cmp-i25", q: "{P} unwraps a hideous gift right in front of the giver. What face does {P} make?", carte: [
      { lui: "finto", t: "“Just what I always wanted!”" },
      { lui: "pensieroso", t: "“Love it! Um… what is it?”" },
      { lui: "furbo", t: "Already looking for the receipt" },
      { lui: "imbarazzo", t: "Tries it on right away, politely" }
    ] },
    { id: "cmp-i26", q: "The invitation says “costume party.” How does {P} show up?", carte: [
      { lui: "esulta", piu: { schiena: "mantello" }, t: "Cape: the sheet off the bed" },
      { lui: "indifferente", piu: { occhiali: "sole" }, t: "Shades: “I'm a movie star”" },
      { lui: "innamorato", piu: { cappello: "coniglio" }, t: "Bunny ears, every single year" },
      { lui: "imbarazzo", piu: { cappello: "vichingo" }, t: "Viking helmet. Theme: pajamas" }
    ] },
    { id: "cmp-i27", q: "Someone asks {P}, “So how old are you now?” in front of everyone. What face does {P} make?", carte: [
      { lui: "furbo", t: "Calmly knocks off five years" },
      { lui: "sorpreso", t: "Has to count on their fingers" },
      { lui: "indifferente", t: "Gives the exact age, plus months" },
      { lui: "linguaccia", t: "“Twenty-one! Same as every year”" }
    ] },
    { id: "cmp-i28", q: "Everyone's singing “Happy Birthday” and staring at {P}. What face does {P} make?", carte: [
      { lui: "imbarazzo", t: "No idea where to put those hands" },
      { lui: "esulta", t: "Conducts the choir, arms wide" },
      { lui: "finto", t: "Frozen smile for 40 seconds" },
      { lui: "felice", t: "Sings: “Happy birthday to meee!”" }
    ] }
  ],
  scrivi: [
    { id: "cmp-s01", q: "The baker messes up the message on {P}'s cake. It says: “___”", riserve: ["Happy Birthday, Bertha","Enjoy Your Retirement, Gary","Welcome to the World, 7 lbs. 3 oz."] },
    { id: "cmp-s02", q: "{P} sends a 4-minute birthday voice memo. How does it start?", riserve: ["Okay, so, real quick, no time…","Hang on, let me get out of this tunnel","Was it yesterday? Eh, happy birthday!"] },
    { id: "cmp-s03", q: "An aunt comments “HBD!!!” on every single photo. {P} finally replies: “___”", riserve: ["Thanks, Auntie, yes, I'm eating","Auntie, that's a picture of the dog","Auntie, my birthday was in March"] },
    { id: "cmp-s04", q: "{P} stands up to make a speech at the party. What's the first line?", riserve: ["Thanks, all, except you know who","I'll be brief. Point one…","First of all: where's the bathroom?"] },
    { id: "cmp-s05", q: "{P} writes a new verse: “Happy birthday to you, ___”", riserve: ["you're buying the food","where's the present for me?","there's still cake for two"] },
    { id: "cmp-s06", q: "A giant card goes around the party. {P} writes: “___”", riserve: ["Happy birthday! (Sorry, who are you?)","I took two slices, forgive me","Many happy returns, plus paid time off"] },
    { id: "cmp-s07", q: "{P} writes a “How well do you know the birthday star?” quiz. The hardest question is: “___”", riserve: ["What was the hamster's name?","What was Tuesday's lunch?","How many times was cake refused?"] },
    { id: "cmp-s08", q: "{P} hid the surprise cake in the car. When the guest of honor tries to get in, {P} says: “___”", riserve: ["Don't get in, there's a bee. Huge","The back is full of… homework","The car is closed for the holidays"] },
    { id: "cmp-s09", q: "{P} forgot a best friend's birthday. What excuse does {P} text?", riserve: ["It was a test, and you passed","I'm just really early for next year","My calendar was stuck on February"] },
    { id: "cmp-s10", q: "{P} shows up with the last balloon left in the store. It says: “___”", riserve: ["Welcome Back From Vacation","It's a Boy!","Happy 81st, Walter"] },
    { id: "cmp-s11", q: "{P} RSVPs to a party {P} doesn't want to go to. What's the reply?", riserve: ["I'm in! Oh wait, Grandma's visiting","I'll come, but only for the cake","I have prior plans: my couch"] },
    { id: "cmp-s12", q: "The birthday banner reads: “{P}, remember when you ___”", riserve: ["blew out someone else's candles?","opened your gifts before the party?","made us sing three times?"] },
    { id: "cmp-s13", q: "While everyone's singing, {P} makes the wish out loud: “___”", riserve: ["Please, no speech from my uncle","Another cake, all for me","Vacation from now till September"] },
    { id: "cmp-s14", q: "At the bottom of {P}'s party invitation there's one rule: “Absolutely no ___”", riserve: ["showing up before 9 (Auntie)","bringing your guitar (Kevin)","saying “back in my day”"] },
    { id: "cmp-s15", q: "It's truth or dare at the party. The group dares {P} to: “___”", riserve: ["call Grandma and sing to her","do the polka with your uncle","eat the marzipan candle"] },
    { id: "cmp-s16", q: "Inside Grandma's birthday card to {P}, it says: “___”", riserve: ["Here's $10, don't spend it","Bundle up, winter's coming","Eat more. Love, Grandma"] },
    { id: "cmp-s17", q: "The candles are the trick kind that relight. On the third try, {P} says: “___”", riserve: ["Fine, I'll keep the extra year","Call the fire department, now","The wish still counts, right?"], voto: "lui" },
    { id: "cmp-s18", q: "The friends chip in on a slightly weird group gift for {P}. What is it?", riserve: ["Yodeling lessons, already paid","A goat, adopted long-distance","A hundred jars of Grandma's sauce"] }
  ],
  disegna: [
    { id: "cmp-d01", q: "Draw {P}'s birthday cake, the one {P} really dreams of", su: "scena", adesivi: "🍓🍫🍩🦄🏰🍕" },
    { id: "cmp-d02", q: "Draw {P} in a birthday cake costume, candles on head", su: "ritratto", adesivi: "🎂🕯️🍓🍫" },
    { id: "cmp-d03", q: "Draw where the friends are hiding for {P}'s surprise party", su: "scena", adesivi: "🛋️🚪🪴🧥🙈🦶" },
    { id: "cmp-d04", q: "Draw {P} after taking a cake to the face", su: "ritratto", adesivi: "🍰🍓🧁💥🍫🍒" },
    { id: "cmp-d05", q: "Draw the present {P} has wanted for years and never gets", su: "scena", adesivi: "🐶🚗🏝️🎮🛵🐴" },
    { id: "cmp-d06", q: "Draw {P} covered in birthday notes stuck on by friends", su: "ritratto", adesivi: "💌📝⭐❤️🎀" },
    { id: "cmp-d07", q: "Draw a present wrapped by {P}: you can tell exactly what it is", su: "scena", adesivi: "📰🧻🎀🩹📦🎸" },
    { id: "cmp-d08", q: "Draw the living room the morning after {P}'s party", su: "scena", adesivi: "🥤🍕🧹😴🧦🍿" },
    { id: "cmp-d09", q: "Draw {P} in a superhero suit with the new age on the chest", su: "ritratto", adesivi: "🦸⚡🎂⭐" },
    { id: "cmp-d10", q: "Draw the bounce house {P} rented for the party", su: "scena", adesivi: "🏰🦖🤸🎪🐙🌈" },
    { id: "cmp-d11", q: "Draw {P} with crown, sash, and cape: it's their big day", su: "ritratto", adesivi: "🎖️✨💎🦚🌹🏆" },
    { id: "cmp-d12", q: "Draw the goody bag {P} hands every guest", su: "bianco", adesivi: "🍬🪀🧸🍭🎈" },
    { id: "cmp-d13", q: "Draw what falls out of the piñata at {P}'s party", su: "scena", adesivi: "🍬🧦🐸🪀🍫🦆" }
  ],
  chi: [
    { id: "cmp-c01", q: "Who would remember everyone's birthday, even the neighbor's dog's, but forget their own?", titolo: "Human Calendar" },
    { id: "cmp-c02", q: "Which one of us would swipe the cherry off the cake before the candles were even lit?", titolo: "Cherry Bandit" },
    { id: "cmp-c03", q: "Who would give something handmade, so lopsided that it turns out beautiful?", titolo: "Crooked Crafts, Big Heart" },
    { id: "cmp-c04", q: "Who'd offer to entertain at a kid's party and end up held hostage with silly string?", titolo: "Hostage of the Kids" },
    { id: "cmp-c05", q: "Which one of us would spend two hours at a friend's party chatting with the friend's grandma?", titolo: "Adopted Grandchild" },
    { id: "cmp-c06", q: "Who would unwrap gifts so slowly, peeling every bit of tape, that everyone loses it?", titolo: "Gift-Wrap Sloth" },
    { id: "cmp-c07", q: "Who here would show up an hour late carrying a melted ice cream cake?", titolo: "Fashionably Melted" },
    { id: "cmp-c08", q: "Which one of us would still want a clown and cotton candy at a 30th birthday party?", titolo: "Forever Seven Years Old" },
    { id: "cmp-c09", q: "Who would set an alarm just to text happy birthday at midnight on the dot?", titolo: "The Midnight Texter" },
    { id: "cmp-c10", q: "Who here would walk into the wrong place and sing “Happy Birthday” to a table of strangers?", titolo: "Random Party Crasher" },
    { id: "cmp-c11", q: "Who would trip in the dark holding the cake… and save it with a last-second dive?", titolo: "Goalie of the Cake" },
    { id: "cmp-c12", q: "Which one of us would stay to help clean up at 2 a.m., after everyone else vanished?", titolo: "Cleanup Angel" },
    { id: "cmp-c13", q: "Who would bring the same gift as another guest… and claim they make a set?", titolo: "Collectible Duplicate" },
    { id: "cmp-c14", q: "Who would blow up every balloon by mouth and have no voice left by cake time?", titolo: "Human Balloon Pump" }
  ]
});

SG_CHIDINOI.posti.push({
  id: "macchina", cod: "mac", nome: "On a Road Trip", emoji: "🚗",
  adesivi: "🚗🗺️🧭⛽🎵🍔🧳🐶🛞🚧🧃🛣️",
  entrata: [
    "Leaving at 6 sharp. It's 8, and {P} is still loading a suitcase.",
    "Tank full, playlist ready, GPS on. Behind the wheel: {P}.",
    "Mile 2. From the back seat, already: “{P}, are we there yet?”"
  ],
  immagini: [
    { id: "mac-i01", q: "A friend bails at the last minute. Who takes that seat, right next to {P}?", carte: [
      { chi: "nonno", faccia: "pensieroso", t: "Each turn: “I'd have braked there”" },
      { chi: "bimbo", faccia: "furbo", piu: { mano: "lecca" }, t: "Kicks the seat for three states" },
      { chi: "dj", faccia: "estasi", t: "Sings off-key in headphones, happy" },
      { chi: "influencer", faccia: "innamorato", t: "Goes live at every toll booth" }
    ] },
    { id: "mac-i02", q: "{P} is lost and asks a passerby for directions. Who is it?", carte: [
      { chi: "contadino", faccia: "felice", piu: { cappello: "paglia" }, t: "“Past where the video store was”" },
      { chi: "vigile", faccia: "arrabbiato", t: "Whistles and points three ways" },
      { chi: "nonna", faccia: "felice", t: "No clue, but offers you cookies" },
      { chi: "turista", faccia: "sorpreso", t: "A tourist more lost than you are" }
    ] },
    { id: "mac-i03", q: "{P}'s GPS switches voices. Whose voice is it now?", carte: [
      { chi: "zia", faccia: "sorpreso", piu: { mano: "telefono" }, t: "“Slow down! And did you eat?”" },
      { chi: "allenatore", faccia: "esulta", t: "“Blinker! YES! That's my driver!”" },
      { chi: "presentatore", faccia: "estasi", t: "“Aaand here comes… exit number 2!”" },
      { chi: "prof", faccia: "pensieroso", t: "Quiz: “Capital of South Dakota?”" }
    ] },
    { id: "mac-i04", q: "Who's lending {P} a car for the trip?", carte: [
      { chi: "nonno", faccia: "felice", t: "Has a '91 wagon: “She flies!”" },
      { chi: "zia", faccia: "furbo", piu: { collo: "perle" }, t: "Hands you twelve written rules" },
      { chi: "cugino", faccia: "linguaccia", t: "Radio's stuck on the polka station" },
      { chi: "papa", faccia: "terrore", piu: { mano: "telefono" }, t: "Calls hourly: “How's the clutch?”" }
    ] },
    { id: "mac-i05", q: "Who calls {P} every half hour during the trip?", carte: [
      { chi: "mamma", faccia: "sorpreso", piu: { mano: "telefono" }, t: "“Did you get there? Did you eat?”" },
      { chi: "nonna", faccia: "felice", t: "“Stop by: I made meatballs”" },
      { chi: "vicino", faccia: "pensieroso", t: "“You left a window open”" },
      { chi: "zio", faccia: "furbo", t: "Explains a shortcut to you" }
    ] },
    { id: "mac-i06", q: "The line at the toll booth goes on forever. Who's right in front of {P}?", carte: [
      { chi: "zio", faccia: "indifferente", t: "Pays it all in nickels" },
      { chi: "cowboy", faccia: "arrabbiato", t: "Fights the gate arm, and loses" },
      { chi: "nonna", faccia: "felice", t: "Chats up the toll lady: 10 minutes" },
      { chi: "autista", faccia: "sonno", t: "Wrong lane: now backing up" }
    ] },
    { id: "mac-i07", q: "300 miles in, who offers to take over the wheel from {P}?", carte: [
      { chi: "capitano", faccia: "esulta", t: "“Hard to starboard, crew!”" },
      { chi: "re", faccia: "estasi", t: "Drives like there's a motorcade" },
      { chi: "pirata", faccia: "furbo", t: "“I know a shortcut” (it's dirt)" },
      { chi: "scout", faccia: "felice", piu: { schiena: "zaino" }, t: "Has map, compass, and snacks ready" }
    ] },
    { id: "mac-i08", q: "An officer pulls {P} over. What's this officer like?", carte: [
      { chi: "vigile", f: "u", faccia: "arrabbiato", t: "Same as yesterday. Remembers you." },
      { chi: "vigile", f: "d", faccia: "felice", t: "Compliments the playlist" },
      { chi: "vigile", f: "u", faccia: "furbo", t: "Asks for a ride home" },
      { chi: "vigile", f: "d", faccia: "sonno", t: "Dozes off reading the license" }
    ] },
    { id: "mac-i09", q: "At the red light, who's in the car next to {P}?", carte: [
      { chi: "nonno", faccia: "esulta", piu: { occhiali: "sole" }, t: "Their music's louder than yours" },
      { chi: "sposo", f: "d", faccia: "esulta", t: "Newlyweds, tin cans in tow" },
      { chi: "prof", faccia: "arrabbiato", t: "Singing the exact same song" },
      { chi: "poliziotto", faccia: "finto", t: "Signals at you: “Seat belt!”" }
    ] },
    { id: "mac-i10", q: "{P} is driving, so {P} picks the music. What's playing?", carte: [
      { e: "📻⚽", t: "The soccer game on the radio, loud" },
      { e: "🎤🌸", t: "Power ballads from 1980 to today" },
      { e: "🎧📚", t: "A six-part podcast on the Vikings" },
      { e: "📻🎙️", t: "Local radio with shout-outs" }
    ] },
    { id: "mac-i11", q: "The luggage won't fit in the trunk. What does {P} do?", carte: [
      { e: "🧳🦵", t: "Climbs on top and jumps" },
      { e: "🧳📐", t: "Repacks it all, with a system" },
      { e: "🗑️👕", t: "Leaves other people's stuff behind" },
      { e: "🛍️😬", t: "Bags on everybody's lap" }
    ] },
    { id: "mac-i12", q: "Time to decide who rides up front. How does {P} claim the seat?", carte: [
      { e: "🏃📢", t: "Yells “Shotgun!” from 100 yards" },
      { e: "🤢💺", t: "“I get carsick in the back”" },
      { e: "📜✋", t: "Called it a week ago" },
      { e: "😇💺", t: "Lets someone else have it. Always." }
    ] },
    { id: "mac-i13", q: "What does {P} eat on the trip?", carte: [
      { e: "🥪🍳", t: "Egg sandwiches from home" },
      { e: "🍬🌿", t: "Breath mints for 200 miles" },
      { e: "🍫☀️", t: "Chocolate melted on the dashboard" },
      { e: "🍔🍟", t: "The entire gas station snack aisle" }
    ] },
    { id: "mac-i14", q: "What's hanging from the rearview mirror in {P}'s car?", carte: [
      { e: "🌲👃", t: "A pine freshener, dead since 2019" },
      { e: "🧸🔑", t: "Twenty jingling key chains" },
      { e: "🎲🎲", t: "Fuzzy dice, straight from the '80s" },
      { e: "🌶️🍀", t: "A lucky red chili pepper" }
    ] },
    { id: "mac-i15", q: "What do you find under the seat in {P}'s car?", carte: [
      { e: "🍟📅", t: "A French fry from last year" },
      { e: "🧦❓", t: "A sock. Whose? A mystery." },
      { e: "🪙🅿️", t: "Quarters for every parking meter" },
      { e: "✨🧽", t: "Nothing: vacuumed every Saturday" }
    ] },
    { id: "mac-i16", q: "What excuse does {P} come up with to not drive?", carte: [
      { e: "👓🌙", t: "“I can't see well at night”" },
      { e: "🚗❓", t: "“I don't know this car”" },
      { e: "😴🛋️", t: "“I sleep better in the back”" },
      { e: "🎵👑", t: "“I'm on music. That's a job”" }
    ] },
    { id: "mac-i17", q: "{P} has to park in a super tight spot. How does it go?", carte: [
      { e: "🅿️👏", t: "First try. A whole patio applauds" },
      { e: "🔁⏱️", t: "Twelve moves and twenty minutes" },
      { e: "🚶🅿️", t: "Gives up: parks a mile away" },
      { e: "🙋🔑", t: "Passes a friend the keys: “You”" }
    ] },
    { id: "mac-i18", q: "{P} controls the temperature in the car. What's it like?", carte: [
      { e: "🥶❄️", t: "AC cranked down to 60 degrees" },
      { e: "🥵🔥", t: "Heater on in August" },
      { e: "🌬️🪟", t: "Windows down, hair everywhere" },
      { e: "🔁🌡️", t: "Changes every two minutes" }
    ] },
    { id: "mac-i19", q: "{P}'s car is making a weird noise. What does {P} do?", carte: [
      { e: "🔊🎵", t: "Turns up the radio: noise gone" },
      { e: "🔧🧐", t: "Pops the hood, nods: “Yep”" },
      { e: "📞🗣️", t: "Imitates the noise to a mechanic" },
      { e: "🤞🚗", t: "Fingers crossed till we get there" }
    ] },
    { id: "mac-i20", q: "On the road, how often does {P} want to stop?", carte: [
      { e: "🚫⏱️", t: "Never: straight through" },
      { e: "☕🔁", t: "Every 30 miles, for coffee" },
      { e: "🌄📸", t: "At every view, for a photo" },
      { e: "🚻🙋", t: "At every restroom in sight" }
    ] },
    { id: "mac-i21", q: "Time to hit the road again, and {P} can't find the keys. Where are they?", carte: [
      { e: "🔑🚗", t: "Locked inside the car" },
      { e: "🔑👖", t: "In a pocket. The whole time." },
      { e: "🔑🍔", t: "Tossed out with the burger bag" },
      { e: "🔑🧊", t: "In the fridge at the beach rental" }
    ] },
    { id: "mac-i22", q: "You're leaving at 5 a.m. What face does {P} make getting in the car?", carte: [
      { lui: "sonno", t: "Asleep before leaving the driveway" },
      { lui: "esulta", t: "Already singing, full volume" },
      { lui: "arrabbiato", t: "“Who picked FIVE?!”" },
      { lui: "finto", t: "“I'm up, I'm up…” (not up)" }
    ] },
    { id: "mac-i23", q: "The GPS says “Recalculating” for the fifth time. What face does {P} make?", carte: [
      { lui: "arrabbiato", t: "Talks back to the GPS. Rudely." },
      { lui: "indifferente", t: "Keeps going: knows the way" },
      { lui: "triste", t: "“You're leaving me too?”" },
      { lui: "furbo", t: "Shuts it off and goes by gut" }
    ] },
    { id: "mac-i24", q: "From the back seat, for the tenth time: “Are we there yet?” What face does {P} make?", carte: [
      { lui: "arrabbiato", t: "Pulls over: “We're going home”" },
      { lui: "pensieroso", t: "Does the ETA math out loud" },
      { lui: "finto", t: "“Almost!” (6 hours to go)" },
      { lui: "linguaccia", t: "“Where's 'there'?”" }
    ] },
    { id: "mac-i25", q: "Friends are belting a song {P} can't stand. What face does {P} make?", carte: [
      { lui: "disgusto", t: "Plugs both ears for 100 miles" },
      { lui: "finto", t: "Mouths along, faking the words" },
      { lui: "esulta", t: "Out-yells everyone on the chorus" },
      { lui: "sonno", t: "Fakes sleeping the rest of the way" }
    ] },
    { id: "mac-i26", q: "120 miles from home, {P} realizes the suitcase is still on the bed. What face does {P} make?", carte: [
      { lui: "terrore", t: "“Turn around. Now.”" },
      { lui: "indifferente", t: "“I'll just buy it all there”" },
      { lui: "furbo", t: "Dresses in everyone else's stuff" },
      { lui: "triste", t: "Cries over the new swimsuit" }
    ] }
  ],
  scrivi: [
    { id: "mac-s01", q: "{P} makes the playlist for the trip. What's it called?", riserve: ["Songs So Nobody Fights","Hits Only. Do Not Touch.","Road Trip 2026 (FINAL) (for real)"] },
    { id: "mac-s02", q: "The plan was to leave at 6. At 6:40, {P} opens the door in PJs and says: “___”", riserve: ["Wait, wasn't it tomorrow?","Five minutes, I just have to pack","Go ahead, I'll swim and meet you"] },
    { id: "mac-s03", q: "The toll gate won't go up. {P} says into the help intercom: “___”", riserve: ["Hi, the gate has it out for me","The dog ate my ticket","If I sing for you, will you open up?"] },
    { id: "mac-s04", q: "Another car steals {P}'s parking spot. What does {P} yell out the window?", riserve: ["Great job using that blinker!","I hope you only hit red lights","Fine, but karma's watching"] },
    { id: "mac-s05", q: "You reach the beach and {P} pops the trunk. The first thing {P} pulls out is ___", riserve: ["the coffee maker, before the swimsuit","Grandma's pillow, just in case","somebody else's suitcase"] },
    { id: "mac-s06", q: "{P} finally passes a tractor and calls it like a sportscaster: “___”", riserve: ["And they pass! No. Trying again.","Folks, we've hit 25 miles an hour!","The tractor waves. What a champ"] },
    { id: "mac-s07", q: "{P} is riding shotgun as navigator. The directions: “___”", riserve: ["Turn! No, the other right","There! Where? There! That was it.","Follow the red one, it seems nice"] },
    { id: "mac-s08", q: "{P} explains to an officer why they were crawling down the highway. What's the explanation?", riserve: ["I was admiring the view","New car, I'm still breaking it in","I didn't want to reach my in-laws"] },
    { id: "mac-s09", q: "There's a bumper sticker on {P}'s car: “___”", riserve: ["Baby on Board (age 34)","If you can read this, back off","Don't honk, I'm thinking"] },
    { id: "mac-s10", q: "The gas light's been on for 40 miles. {P}, at the wheel, reassures everyone: “___”", riserve: ["On this reserve I can reach Florida","The light's just a suggestion","Relax, it's all downhill from here"] },
    { id: "mac-s11", q: "{P}'s car has a new horn. When it honks, you hear: “___”", riserve: ["“Excuse me, pardon me,” very gently","A cartoon theme song","Grandma calling everyone to dinner"] },
    { id: "mac-s12", q: "Rule number one in {P}'s car: “Whoever's in the back ___”", riserve: ["does not pick the music","only sings on the chorus","doesn't ask if we're there yet"] },
    { id: "mac-s13", q: "{P} suggests a game to pass the miles. How does it work?", riserve: ["We count yellow cars","First one asleep pays for gas","First one to talk drives home"] },
    { id: "mac-s14", q: "Heading home, {P} finds a ticket on the windshield. What does {P} write on the back?", riserve: ["Dear officer, I swear it was foggy","I'll pay, but you're buying coffee","Not mine, the car came like this"] },
    { id: "mac-s15", q: "{P}'s GPS has a new option: “Avoid ___”", riserve: ["roads where my aunt drives","relatives along the route","my cousin's songs"] },
    { id: "mac-s16", q: "If {P}'s car could talk, what would it say?", riserve: ["This song again?","These crumbs are making me itch","Slow down, I'm from 2003"], voto: "lui" },
    { id: "mac-s17", q: "The sign {P} holds up in the window for friends in the other car: “___”", riserve: ["Do YOU have the chips?","Pull over: I have to pee","Passing you? No. Bye."] },
    { id: "mac-s18", q: "{P} sums up the trip in a story on their phone. What does it say?", riserve: ["8 hours, 3 fights, 1 sandwich","The ocean exists, I swear","GPS and I are no longer speaking"] }
  ],
  disegna: [
    { id: "mac-d01", q: "Draw {P}'s car, pimped out for the perfect road trip", su: "scena", adesivi: "🛋️🎮🍕🛁🚀🎡" },
    { id: "mac-d02", q: "Draw {P}'s race driver look for driving Grandma's little old car", su: "ritratto", adesivi: "🏁🧤🏆🕶️🏎️🔥" },
    { id: "mac-d03", q: "Draw the view {P} swears they saw while everyone else was asleep", su: "scena", adesivi: "🐉🌋🏔️🛸🐋🌈" },
    { id: "mac-d04", q: "Draw everything {P} puts on to sleep in the car", su: "ritratto", adesivi: "😴🧸🛏️🎧💤🧣" },
    { id: "mac-d05", q: "Draw the vacation rental when {P} arrives: for real, not the photos", su: "scena", adesivi: "🏚️🕸️🐜🚿🐐🪑" },
    { id: "mac-d06", q: "Draw {P} as a human GPS, with arrows and road signs", su: "ritratto", adesivi: "⬅️➡️⬆️🚧📍🔊" },
    { id: "mac-d07", q: "Draw where {P} parked, because “it's just for a minute”", su: "scena", adesivi: "🚒🐄🏛️⛲🌳🛒" },
    { id: "mac-d08", q: "Draw what's in front of {P} in the three-mile backup", su: "scena", adesivi: "🚜🐑🚒🛵🦆🚛" },
    { id: "mac-d09", q: "Draw {P}'s look after 60 miles in a convertible", su: "ritratto", adesivi: "👒🕶️🧣💨🦋🍃" },
    { id: "mac-d10", q: "Draw {P} in helmet and goggles for riding with a terrible driver", su: "ritratto", adesivi: "⛑️🥽🙏🧸" },
    { id: "mac-d11", q: "Draw the road sign invented just for {P}", su: "scena", adesivi: "⚠️🛑🐢🍕🔺❗" },
    { id: "mac-d12", q: "Draw {P} covered in travel stickers, like an old suitcase", su: "ritratto", adesivi: "🗼🏔️🍕🗽🏖️🗿" },
    { id: "mac-d13", q: "Draw the pet {P} brought on the trip, and where it ended up", su: "scena", adesivi: "🐱🐢🐔🦜🐹🐰" }
  ],
  chi: [
    { id: "mac-c01", q: "Who would read every road sign out loud, including all the weirdest town names?", titolo: "Voice of the Road Signs" },
    { id: "mac-c02", q: "Who here would drive 200 miles to the wrong town because it has the same name?", titolo: "Twin Town Tourist" },
    { id: "mac-c03", q: "Which one of us would belt it out at a red light, window down and zero shame?", titolo: "Red Light Rock Star" },
    { id: "mac-c04", q: "After a rest stop, who would calmly climb into an identical car… full of strangers?", titolo: "Wrong Car, No Worries" },
    { id: "mac-c05", q: "Who would stay up all night chatting to keep the driver company?", titolo: "Night Shift Copilot" },
    { id: "mac-c06", q: "Who would replay the same song 14 times in a row until somebody confiscates the phone?", titolo: "Broken Record" },
    { id: "mac-c07", q: "Which one of us would forget where we parked and wander for an hour clicking the key fob?", titolo: "Beep Hunter" },
    { id: "mac-c08", q: "Who here would draw up a trip schedule with times and stops, down to the minute?", titolo: "Road Trip Dispatcher" },
    { id: "mac-c09", q: "Who would spend the whole trip photographing scenery out the window, every shot blurry?", titolo: "Master of the Blur" },
    { id: "mac-c10", q: "On a two-car road trip, which one of us would lose the others at the very first toll booth?", titolo: "Lost at Toll Booth One" },
    { id: "mac-c11", q: "Who would go around the roundabout three times before picking an exit?", titolo: "Roundabout Forever" },
    { id: "mac-c12", q: "Who would pass the cookies around the car until there isn't a single one left for themselves?", titolo: "Heart of Cookie Dough" },
    { id: "mac-c13", q: "Which one of us would wave out the window at every trucker like they're old friends?", titolo: "Truckers' Fan Club" },
    { id: "mac-c14", q: "Who could get gas, clean the windshield, and buy ice cream during a two-minute stop?", titolo: "One-Person Pit Crew" },
    { id: "mac-c15", q: "Who would stop in every small town for local cheese until the car smells like a barn?", titolo: "Cheese Shop on Wheels" }
  ]
});

SG_CHIDINOI.comuni.push(
  { id: "fin-001", tipo: "missione", q: "the mermaid who missed the ferry" },
  { id: "fin-002", tipo: "missione", q: "the champion of the county fair hot dog contest" },
  { id: "fin-003", tipo: "missione", q: "the seasick pirate hugging a bucket" },
  { id: "fin-004", tipo: "missione", q: "the vampire who sleeps with a night-light on" },
  { id: "fin-005", tipo: "missione", q: "the retired superhero in fuzzy slippers" },
  { id: "fin-006", tipo: "missione", q: "the five-star chef who burned the pasta" },
  { id: "fin-007", tipo: "missione", q: "the astronaut on spring break in Florida" },
  { id: "fin-008", tipo: "missione", q: "the cowboy riding a rocking horse" },
  { id: "fin-009", tipo: "missione", q: "the magician whose rabbit got away" },
  { id: "fin-010", tipo: "missione", q: "the queen of the HOA in hair rollers" },
  { id: "fin-011", tipo: "missione", q: "the ghost hanging its sheets out to dry" },
  { id: "fin-012", tipo: "missione", q: "the alien sightseeing in Venice" },
  { id: "fin-013", tipo: "missione", q: "the gladiator armed with an ice cream cone" },
  { id: "fin-014", tipo: "missione", q: "the knight in cardboard armor" },
  { id: "fin-015", tipo: "missione", q: "the clown with six-foot-long shoes" },
  { id: "fin-016", tipo: "missione", q: "the park statue covered in pigeons" },
  { id: "fin-017", tipo: "missione", q: "the dinosaur riding a bike" },
  { id: "fin-018", tipo: "missione", q: "the Olympic champion of flip-flop throwing" },
  { id: "fin-019", tipo: "missione", q: "the race car driver on a tricycle" },
  { id: "fin-020", tipo: "missione", q: "the orchestra conductor waving a soup ladle" },
  { id: "fin-021", tipo: "missione", q: "the scientist right after the explosion" },
  { id: "fin-022", tipo: "missione", q: "the caveman discovering a cell phone" },
  { id: "fin-023", tipo: "missione", q: "the rock star with a salami-shaped guitar" },
  { id: "fin-024", tipo: "missione", q: "the detective with three magnifying glasses" },
  { id: "fin-025", tipo: "missione", q: "the penguin at the beach on the Fourth of July" },
  { id: "fin-026", tipo: "missione", q: "the rusty robot out in the rain" },
  { id: "fin-027", tipo: "missione", q: "the prince who's still half frog" },
  { id: "fin-028", tipo: "missione", q: "the lumberjack with baby birds in his beard" },
  { id: "fin-029", tipo: "missione", q: "the ski instructor in flip-flops" },
  { id: "fin-030", tipo: "missione", q: "the closet monster with a security blanket" },
  { id: "fin-031", tipo: "missione", q: "the paparazzo disguised as a bush" },
  { id: "fin-032", tipo: "missione", q: "the soccer player celebrating an own goal" },
  { id: "fin-033", tipo: "missione", q: "the lion fresh from the salon" },
  { id: "fin-034", tipo: "missione", q: "the witch flying on a vacuum cleaner" },
  { id: "fin-035", tipo: "missione", q: "the ice cream man with a scoop on his head" },
  { id: "fin-036", tipo: "missione", q: "the tourist with six cameras" },
  { id: "fin-037", tipo: "missione", q: "the pop diva on the red carpet in a feather dress" },
  { id: "fin-038", tipo: "missione", q: "the grandpa DJing at the club" },
  { id: "fin-039", tipo: "missione", q: "the ninja wearing jingle bells" },
  { id: "fin-040", tipo: "missione", q: "the princess fixing a tractor" },
  { id: "fin-042", tipo: "missione", q: "the cat that just stole the fish" },
  { id: "fin-043", tipo: "missione", q: "the Mona Lisa taking a selfie" },
  { id: "fin-044", tipo: "missione", q: "Santa's reindeer with a burned-out nose" },
  { id: "fin-046", tipo: "missione", q: "the King of Hearts with a crooked crown" },
  { id: "fin-047", tipo: "missione", q: "the horse that just won the big derby" },
  { id: "fin-048", tipo: "missione", q: "the influencer stuck with the kitten filter" },
  { id: "fin-049", tipo: "missione", q: "the goalie who makes saves with their face" },
  { id: "fin-050", tipo: "missione", q: "the firefighter rescuing a cat from a chandelier" },
  { id: "fin-051", tipo: "missione", q: "the lifeguard wearing water wings" },
  { id: "fin-052", tipo: "missione", q: "the queen bee running late for work" },
  { id: "fin-053", tipo: "missione", q: "the dragon that only breathes soap bubbles" },
  { id: "fin-054", tipo: "missione", q: "the explorer lost in the supermarket" },
  { id: "fin-055", tipo: "missione", q: "the Roman emperor in a bathrobe" },
  { id: "fin-056", tipo: "missione", q: "the scuba diver who found a treasure chest of buttons" },
  { id: "fin-057", tipo: "missione", q: "the barbecue king with the grill on fire" },
  { id: "fin-058", tipo: "missione", q: "the team mascot out in the rain" },
  { id: "fin-059", tipo: "missione", q: "the mime trapped in an invisible box" },
  { id: "fin-060", tipo: "missione", q: "the bear that just finished off the honey" },
  { id: "fin-061", tipo: "missione", q: "the zebra that got its stripes wrong" },
  { id: "fin-062", tipo: "missione", q: "the Viking who's scared of water" },
  { id: "fin-063", tipo: "missione", q: "the chameleon sitting on a plaid tablecloth" },
  { id: "fin-064", tipo: "missione", q: "the biker grandma in a flowered helmet" },
  { id: "fin-065", tipo: "missione", q: "the genie whose lamp battery died" },
  { id: "fin-066", tipo: "missione", q: "the scarecrow that got a makeover from crows" },
  { id: "fin-067", tipo: "missione", q: "the karaoke king singing into a banana" },
  { id: "fin-068", tipo: "missione", q: "the sailor covered in little heart tattoos" },
  { id: "fin-069", tipo: "missione", q: "the puppy in a tiny coat and booties" },
  { id: "fin-070", tipo: "missione", q: "the pizza chef spinning dough on one finger" },
  { id: "fin-071", tipo: "missione", q: "the fortune teller with a foggy crystal ball" },
  { id: "fin-072", tipo: "missione", q: "the guy serenading the wrong balcony" },
  { id: "fin-073", tipo: "missione", q: "the ship captain in a bathtub" },
  { id: "fin-074", tipo: "missione", q: "the tennis player with a spaghetti racket" },
  { id: "fin-075", tipo: "missione", q: "the fairy godmother who botched the spell" },
  { id: "fin-076", tipo: "missione", q: "the official ice cream taster" },
  { id: "fin-077", tipo: "missione", q: "the cover star of “Tractor Monthly”" },
  { id: "fin-078", tipo: "missione", q: "the owl after an all-nighter" },
  { id: "fin-079", tipo: "missione", q: "the koala that refuses to leave the tree" },
  { id: "fin-080", tipo: "missione", q: "the weightlifter lifting balloons" },
  { id: "fin-081", tipo: "missione", q: "the Sun King slathered in sunscreen" },
  { id: "fin-082", tipo: "missione", q: "the athlete with a chocolate medal" },
  { id: "fin-083", tipo: "missione", q: "the octopus juggler" },
  { id: "fin-084", tipo: "missione", q: "the crocodiles' dentist" },
  { id: "fin-085", tipo: "missione", q: "the prize cow at the fair, ribbon and all" },
  { id: "fin-086", tipo: "missione", q: "the swimmer with a swim cap and a rubber ducky" },
  { id: "fin-087", tipo: "missione", q: "the weather forecaster getting blown away" },
  { id: "fin-088", tipo: "missione", q: "the angler who reeled in a boot" },
  { id: "fin-089", tipo: "missione", q: "the food processor that came to life" },
  { id: "fin-090", tipo: "missione", q: "a living, breathing disco ball" },
  { id: "fin-091", tipo: "missione", q: "the parrot hosting a game show" },
  { id: "fin-092", tipo: "missione", q: "the camel with suitcases on its hump" },
  { id: "fin-093", tipo: "missione", q: "the baker whose dough rose way too much" },
  { id: "fin-094", tipo: "missione", q: "the hide-and-seek champion behind a lamppost" },
  { id: "fin-095", tipo: "missione", q: "the birthday cake with legs" },
  { id: "fin-096", tipo: "missione", q: "the circus flea tamer" },
  { id: "fin-097", tipo: "missione", q: "the mail carrier being chased by a goose" },
  { id: "fin-098", tipo: "missione", q: "the Tooth Fairy on an electric scooter" },
  { id: "fin-099", tipo: "missione", q: "the hen that just laid a golden egg" },
  { id: "fin-100", tipo: "missione", q: "the volcano with a head cold" },
  { id: "fin-101", tipo: "missione", q: "the rain cloud in a bad mood" },
  { id: "fin-102", tipo: "missione", q: "the traffic light that can't pick a color" },
  { id: "fin-103", tipo: "missione", q: "the cactus that wants a hug" },
  { id: "fin-104", tipo: "missione", q: "the jockey who came in last, but in style" },
  { id: "fin-105", tipo: "missione", q: "a face a preschooler decorated with markers" },
  { id: "fin-106", tipo: "missione", q: "a newlywed covered in confetti" },
  { id: "fin-107", tipo: "missione", q: "the professor searching for the glasses on their own head" },
  { id: "fin-108", tipo: "missione", q: "the firework that won't go off" },
  { id: "fin-109", tipo: "missione", q: "the ogre baking homemade bread" },
  { id: "fin-110", tipo: "missione", q: "the turbocharged snail" },
  { id: "voc-01", tipo: "voce", quando: "tutti", q: "Everybody agrees! {P}, you're an open book to us." },
  { id: "voc-02", tipo: "voce", quando: "tutti", q: "Unanimous! You don't even agree this much on Thanksgiving." },
  { id: "voc-03", tipo: "voce", quando: "tutti", q: "Everyone on the same card. No doubts about {P}." },
  { id: "voc-04", tipo: "voce", quando: "tutti", q: "Perfect harmony. If this were a talent show, you'd win." },
  { id: "voc-05", tipo: "voce", quando: "tutti", q: "All the same! {P}, you're as predictable as taco Tuesday." },
  { id: "voc-06", tipo: "voce", quando: "tutti", q: "Total agreement. Mark the date: it won't happen again." },
  { id: "voc-07", tipo: "voce", quando: "tutti", q: "Everyone agrees. Did you copy, or do you know each other too well?" },
  { id: "voc-08", tipo: "voce", quando: "anarchia", q: "Anarchy! Apparently {P} has a thousand faces." },
  { id: "voc-09", tipo: "voce", quando: "anarchia", q: "No two alike. Are you sure you're all friends?" },
  { id: "voc-10", tipo: "voce", quando: "anarchia", q: "Nobody agrees: it sounds like an HOA meeting." },
  { id: "voc-11", tipo: "voce", quando: "anarchia", q: "Total anarchy. {P}, you're a mystery even to them." },
  { id: "voc-12", tipo: "voce", quando: "anarchia", q: "Everyone for themselves. The group chat's gonna blow up tonight." },
  { id: "voc-13", tipo: "voce", quando: "anarchia", q: "What a mess! We need a referee with a whistle in here." },
  { id: "voc-14", tipo: "voce", quando: "anarchia", q: "Zero agreement. Great: at least nobody copied." },
  { id: "voc-15", tipo: "voce", quando: "jolly", q: "Jokers raining on the same card! Somebody knew something." },
  { id: "voc-16", tipo: "voce", quando: "jolly", q: "A full house of jokers! Such faith… or such luck." },
  { id: "voc-17", tipo: "voce", quando: "jolly", q: "All those jokers in one spot: you'd swear to it about {P}." },
  { id: "voc-18", tipo: "voce", quando: "jolly", q: "It's pouring jokers! Points are flying like confetti." },
  { id: "voc-19", tipo: "voce", quando: "jolly", q: "Jokers slapped down like aces. Big score!" },
  { id: "voc-20", tipo: "voce", quando: "jolly", q: "So many jokers on one card: now that's teamwork." },
  { id: "voc-21", tipo: "voce", quando: "vuoto", q: "Nobody had the guts… Let's move on in silence." },
  { id: "voc-22", tipo: "voce", quando: "vuoto", q: "A blank page. They call it modern art." },
  { id: "voc-23", tipo: "voce", quando: "vuoto", q: "Zip, zilch, nada. Even the pencils are on strike tonight." },
  { id: "voc-24", tipo: "voce", quando: "vuoto", q: "Zero answers. Did you all see a ghost?" },
  { id: "voc-25", tipo: "voce", quando: "vuoto", q: "Total silence! {P} has left you speechless." },
  { id: "voc-26", tipo: "voce", quando: "vuoto", q: "The void. We'll hang it in a museum and move along." },
  { id: "voc-27", tipo: "voce", quando: "sintonia", q: "{P} thinks like you do: you've known each other way too long." },
  { id: "voc-28", tipo: "voce", quando: "sintonia", q: "Same card for {P} and the group. Such harmony." },
  { id: "voc-29", tipo: "voce", quando: "sintonia", q: "Even {P} picked that one. At least nobody's offended." },
  { id: "voc-30", tipo: "voce", quando: "sintonia", q: "{P} agrees with you. Was that a confession?" },
  { id: "voc-31", tipo: "voce", quando: "sintonia", q: "Perfectly in sync: {P} has serious self-awareness." },
  { id: "voc-32", tipo: "voce", quando: "sintonia", q: "{P} confirms it. The group is always right." },
  { id: "voc-33", tipo: "voce", quando: "sintonia", q: "{P} and the rest of you, same card: group selfie time." },
  { id: "voc-34", tipo: "voce", quando: "solo", q: "{P}, that pick is all yours. Who really knows you?" },
  { id: "voc-35", tipo: "voce", quando: "solo", q: "{P} sees it one way, the group another. Wanna talk about it?" },
  { id: "voc-36", tipo: "voce", quando: "solo", q: "{P} on one side, everybody else on the other. Classic." },
  { id: "voc-37", tipo: "voce", quando: "solo", q: "Only {P} picked that one. The rest of you aren't buying it." },
  { id: "voc-38", tipo: "voce", quando: "solo", q: "{P}, that's a lovely fairy tale you're telling yourself." },
  { id: "voc-39", tipo: "voce", quando: "solo", q: "Nobody sees you that way, {P}. Not even your mom." },
  { id: "voc-40", tipo: "voce", quando: "solo", q: "{P} went rogue. The mystery continues." }
);
