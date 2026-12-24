/* DATI in inglese americano — «Chi di Noi?», file 4
   Stessa forma del file italiano, SPENTO: non lo carica nessuno. Fatto con D:/SG-carte-lingue (24 dic 2026).
   Voci lasciate fuori: docs/inglese/ . Cosa serve al gioco per usarlo: docs/giochi/chidinoi.md, docs/giochi/sipero.md */
window.SG_CHIDINOI = window.SG_CHIDINOI || { posti: [], comuni: [] };

SG_CHIDINOI.posti.push({
  id: "calcetto", cod: "cal", nome: "Thursday Night Pickup", emoji: "⚽",
  adesivi: "⚽🥅🧤👟🏆🧃📣🟨🟥🩹🍕🎽",
  entrata: [
    "Thursday, 9 p.m., Field 3. We were stuck at nine players: thank goodness for {P}.",
    "Picking teams: {P} is already in goal, and didn't ask to be.",
    "Lights on, torn net, gym bags on the bench: here comes {P}. Game on."
  ],
  immagini: [
    { id: "cal-i01", q: "You're one player short. Who's the last-minute friend {P} brings to the game?", carte: [
      { chi: "nonno", faccia: "esulta", piu: { cappello: "coppola" }, t: "Age 78, plays in loafers" },
      { chi: "cugino", faccia: "indifferente", piu: { cappello: "cuffie" }, t: "The cousin who keeps earbuds in" },
      { chi: "turista", faccia: "felice", t: "A tourist who was passing by" },
      { chi: "calciatore", faccia: "furbo", piu: { stampa: "numero" }, t: "Swears they played semi-pro" }
    ] },
    { id: "cal-i02", q: "Who's reffing {P}'s Thursday night game?", carte: [
      { chi: "arbitro", faccia: "arrabbiato", piu: { collo: "fischietto" }, t: "Calls everything, even sighs" },
      { chi: "nonno", faccia: "sonno", t: "Someone's grandpa, asleep on bench" },
      { chi: "bimbo", faccia: "furbo", t: "The goalie's kid: go, Daddy!" },
      { chi: "vigile", faccia: "felice", t: "A retired cop: hands out tickets" }
    ] },
    { id: "cal-i03", q: "For the bar league tournament, {P}'s team gets a coach. Who is it?", carte: [
      { chi: "allenatore", faccia: "arrabbiato", t: "Yells nonstop, even at own team" },
      { chi: "nonna", faccia: "felice", piu: { mano: "libro" }, t: "Grandma, with crocheted playbooks" },
      { chi: "mago", faccia: "pensieroso", piu: { cappello: "mago" }, t: "Picks subs with tarot cards" },
      { chi: "influencer", faccia: "estasi", piu: { mano: "telefono" }, t: "Just livestreams from the bench" }
    ] },
    { id: "cal-i04", q: "Game-winning penalty kick, last minute. Who's the goalie {P} has to beat?", carte: [
      { chi: "nonno", faccia: "sonno", t: "Leans on the post and dozes" },
      { chi: "ballerino", faccia: "linguaccia", t: "Dances on the line to distract" },
      { chi: "mago", faccia: "furbo", piu: { occhiali: "monocolo" }, t: "Claims to have seen the future" },
      { chi: "cuoco", faccia: "felice", piu: { mano: "pizza" }, t: "Promises pizza if you miss" }
    ] },
    { id: "cal-i05", q: "Postgame pizza. Who sits down next to {P}?", carte: [
      { chi: "allenatore", faccia: "pensieroso", t: "Replays the game on a napkin" },
      { chi: "cugino", faccia: "sonno", t: "Falls asleep on the garlic knots" },
      { chi: "calciatore", faccia: "esulta", piu: { mano: "trofeo" }, t: "Retells their goal: 14 times" },
      { chi: "arbitro", faccia: "arrabbiato", t: "The ref, still offended" }
    ] },
    { id: "cal-i06", q: "You get to the field and it's taken. Who's there instead of {P}'s team?", carte: [
      { chi: "ballerino", f: "d", faccia: "estasi", t: "A Zumba class running late" },
      { chi: "bimbo", faccia: "furbo", piu: { mano: "pallone" }, t: "Kids: “Winner stays. You scared?”" },
      { chi: "nonno", faccia: "indifferente", t: "Two grandpas playing bocce" },
      { chi: "scout", faccia: "felice", t: "Scouts pitching their tents" }
    ] },
    { id: "cal-i07", q: "A fan shows up to pickup night just for {P}. Who is it?", carte: [
      { chi: "mamma", faccia: "esulta", piu: { mano: "bandiera" }, t: "Mom, with a giant banner" },
      { chi: "zia", faccia: "sorpreso", t: "An aunt who keeps asking who won" },
      { chi: "vicino", faccia: "arrabbiato", t: "The neighbor, mad about the lights" },
      { chi: "influencer", faccia: "innamorato", piu: { mano: "telefono" }, t: "Influencer, only posting stories" }
    ] },
    { id: "cal-i08", q: "{P} brings a new friend, swearing they're “amazing.” Who takes the field?", carte: [
      { chi: "vichingo", faccia: "arrabbiato", t: "Slide-tackles all, teammates too" },
      { chi: "ballerino", faccia: "felice", t: "Pirouettes a lot, never shoots" },
      { chi: "prof", faccia: "pensieroso", piu: { occhiali: "tondi" }, t: "Explains the physics of each shot" },
      { chi: "supereroe", faccia: "esulta", t: "Celebrates own goals too" }
    ] },
    { id: "cal-i09", q: "Who runs the sports complex where {P} plays on Thursdays?", carte: [
      { chi: "capo", faccia: "indifferente", piu: { mano: "tazza" }, t: "Lights out at 10:59 on the dot" },
      { chi: "bidello", faccia: "sonno", t: "Lost the keys to the showers" },
      { chi: "nonna", faccia: "arrabbiato", t: "Bans cleats: “Not on my grass!”" },
      { chi: "cuoco", faccia: "felice", t: "Hands the winners mini pies" }
    ] },
    { id: "cal-i10", q: "Thursday, 8:55 p.m. What excuse does {P} text the group to bail?", carte: [
      { e: "🐶🎂", t: "It's the dog's birthday" },
      { e: "🧦❓", t: "Can't find the left sock" },
      { e: "👀💬", t: "None: leaves it on read" },
      { e: "👵🍝", t: "Dinner at Grandma's, end of story" }
    ] },
    { id: "cal-i11", q: "What's in {P}'s soccer bag, besides the cleats?", carte: [
      { e: "🥪🥪🥪", t: "Three sandwiches, just in case" },
      { e: "🧴🪞", t: "Gel and a mirror: going out after" },
      { e: "🧦🧦", t: "Socks from three games ago" },
      { e: "🧊🩹", t: "Ice packs and Band-Aids" }
    ] },
    { id: "cal-i12", q: "Teams get picked by odds or evens. Where does {P} end up playing?", carte: [
      { e: "🧤🥅", t: "Goalie, but leaves to dribble" },
      { e: "⚽🏃", t: "Forward: never comes back" },
      { e: "🧱🛡️", t: "Defense: stops all, even own team" },
      { e: "📣🪑", t: "On the bench, doing commentary" }
    ] },
    { id: "cal-i13", q: "Foul right outside the box, everyone's yelling. What does {P} do?", carte: [
      { e: "🌀😩", t: "Flops and rolls three times" },
      { e: "📜⚖️", t: "Quotes the rule book from memory" },
      { e: "🤝😇", t: "Sides with the other team" },
      { e: "📱🎬", t: "Calls for VAR on someone's phone" }
    ] },
    { id: "cal-i14", q: "Pizza after the game. What does {P} order?", carte: [
      { e: "🍕🍕", t: "Two pizzas: “I ran a lot”" },
      { e: "🥗🍟", t: "A salad, then steals your fries" },
      { e: "🍟🧀", t: "A fried sampler “for the table”" },
      { e: "☕📋", t: "Just coffee, and rewatches goals" }
    ] },
    { id: "cal-i15", q: "{P} scores in the top corner, first goal all year. What's the celebration?", carte: [
      { e: "🧎💨", t: "Knee slide all the way to the flag" },
      { e: "👕🙈", t: "Shirt over head, hits the post" },
      { e: "📞👵", t: "Calls Grandma from the field" },
      { e: "😐🤷", t: "Nothing: “That was easy”" }
    ] },
    { id: "cal-i16", q: "What's on {P}'s feet on the turf on Thursday night?", carte: [
      { e: "👟✨", t: "Neon cleats, bought yesterday" },
      { e: "👟🩹", t: "High school cleats, taped up" },
      { e: "🩴😅", t: "Flip-flops: forgot the cleats" },
      { e: "🧦📏", t: "Socks pulled way over the knees" }
    ] },
    { id: "cal-i17", q: "This time {P} is bringing the ball. What shows up at the field?", carte: [
      { e: "⚽🎈", t: "Deflated: bounces like a pillow" },
      { e: "🏐❓", t: "A volleyball: “Round's round”" },
      { e: "⚽✍️", t: "Autographed: no kicking allowed" },
      { e: "🛍️⚽", t: "Brand new, tag still on" }
    ] },
    { id: "cal-i18", q: "It ends 12 to 11, but nobody's sure of the score. What does {P} do?", carte: [
      { e: "📝🔢", t: "Logged every goal on their phone" },
      { e: "😤🗣️", t: "Swears their team won" },
      { e: "🤝🍕", t: "“Call it a tie, let's eat”" },
      { e: "🔁⚽", t: "Wants a tiebreaker. It's 11 p.m." }
    ] },
    { id: "cal-i19", q: "Game over, and the locker room has one shower. What does {P} do?", carte: [
      { e: "🚿🎤", t: "Sings in there for half an hour" },
      { e: "🏃💨", t: "Leaves sweaty, showers at home" },
      { e: "🧴🧴🧴", t: "Uses everybody's shampoo" },
      { e: "🧊😱", t: "Ice water: screams heard for miles" }
    ] },
    { id: "cal-i20", q: "Wednesday night, in the soccer group chat. What does {P} send?", carte: [
      { e: "📋⚽", t: "The lineups, already decided" },
      { e: "🎤🕐", t: "A 6-minute voice memo on the game" },
      { e: "😂🖼️", t: "A meme from last week's match" },
      { e: "👍", t: "Just a thumbs-up, as always" }
    ] },
    { id: "cal-i21", q: "What face does {P} make on getting teamed with the cousin who never passes?", carte: [
      { lui: "disgusto", t: "Asks to be subbed after 2 minutes" },
      { lui: "finto", t: "“Great! Let's play as a team!”" },
      { lui: "furbo", t: "Plans to do it too, but better" },
      { lui: "sonno", t: "Plays goalie and rests" }
    ] },
    { id: "cal-i22", q: "What face does {P} make when the ref calls a penalty against them in the last minute?", carte: [
      { lui: "terrore", t: "Can't look: asks how it ended" },
      { lui: "arrabbiato", t: "Argues all the way to the pizza" },
      { lui: "indifferente", t: "Already thinking about pizza" },
      { lui: "pensieroso", t: "Studies where the striker'll shoot" }
    ] },
    { id: "cal-i23", q: "What face does {P} make when, ten minutes in, someone says, “We rotate goalie. You first”?", carte: [
      { lui: "triste", t: "Goes, same as every week for years" },
      { lui: "esulta", t: "Dream come true: saves everything" },
      { lui: "furbo", t: "Agrees, then dribbles right out" },
      { lui: "sorpreso", t: "Didn't even know there was a goal" }
    ] },
    { id: "cal-i24", q: "What face does {P} make when only four people are there and the other six are “on the way”?", carte: [
      { lui: "arrabbiato", t: "Texts the group, in all caps" },
      { lui: "felice", t: "Two on two: even better" },
      { lui: "sonno", t: "Stretches out on the bench to wait" },
      { lui: "pensieroso", t: "Organizes a penalty shootout" }
    ] },
    { id: "cal-i25", q: "What face does {P} make watching the video of that wide-open goal {P} missed?", carte: [
      { lui: "imbarazzo", t: "“Offside!” swears up and down" },
      { lui: "linguaccia", t: "Makes it their profile picture" },
      { lui: "triste", t: "Rewatches it 40 times at night" },
      { lui: "esulta", t: "“But that dribble, though!”" }
    ] }
  ],
  scrivi: [
    { id: "cal-s01", q: "{P} creates the group chat for pickup soccer. What's it called?", riserve: ["Glass Knees FC","Huff and Puff United","Atletico Couch"] },
    { id: "cal-s02", q: "{P} plays goalie and lets in 15. What does {P} text the group after the game?", riserve: ["Torn net: half of those went wide","I let you score out of friendship","Floodlight number 3 blinded me"] },
    { id: "cal-s03", q: "The ref throws {P} out. What does {P} yell on the way off the field?", riserve: ["See you Thursday, with my lawyer","My grandma whistles better than you","It's my ball, and I'm taking it!"] },
    { id: "cal-s04", q: "In the soccer group chat, {P} has gone by the same nickname for years: “___”", riserve: ["The Rubber Wall","Golden Bench","The 2019 Penalty"], voto: "lui" },
    { id: "cal-s05", q: "{P} is on the bench, calling the game like a TV announcer. What's the big call?", riserve: ["Shot! It's out on the interstate","Unbelievable: somebody passed!","That goalie's hungry, you can tell"] },
    { id: "cal-s06", q: "On the back of {P}'s jersey, where the name should be, it says: “___”", riserve: ["BE RIGHT BACK","DON'T PASS TO ME","FORMER PRO (ALLEGEDLY)"] },
    { id: "cal-s07", q: "At the postgame pizza, {P} raises a glass of water for a toast: “To ___”", riserve: ["everyone who didn't bail tonight","the goalpost that saved me","next Thursday, and my poor knees"] },
    { id: "cal-s08", q: "Final whistle. {P}, who touched the ball twice in an hour, says: “___”", riserve: ["I ran a ton, just without the ball","My role was purely tactical","I touched those two really well"] },
    { id: "cal-s09", q: "At season's end, {P} hands out the group's awards. What award does {P} invent?", riserve: ["Best Dive With Zero Contact","Golden Boot for Showing Up on Time","Lifetime Achievement Dead Ball"] },
    { id: "cal-s10", q: "An opponent nutmegs {P}. {P} leaves a note on that person's bag: “___”", riserve: ["I have forgiven you. Maybe.","Next Thursday, you and me","I let you: I was studying you"] },
    { id: "cal-s11", q: "The field is flooded. What does {P} propose so the game can still happen?", riserve: ["Water polo, little goals","I'll bring the raft, you bring oars","Soccer in swim fins, who's in?"] },
    { id: "cal-s12", q: "The group rates everyone's game: {P} gets a 4 out of 10. The reason: “___”", riserve: ["Only ever passed to the ref","Great game… for the other team","Body on the field, brain on pizza"] },
    { id: "cal-s13", q: "{P} explains tonight's secret strategy to the team. What is it?", riserve: ["All of us in goal. They can't score","Give me the ball and pray","Make them laugh till they mess up"] },
    { id: "cal-s14", q: "After 20 years of Thursday soccer, the group gives {P} a plaque. What does it say?", riserve: ["Never bailed. Almost.","Brought the ball. Once.","Greatest Postgame Eater Alive"] },
    { id: "cal-s15", q: "{P} twists an ankle (the teeniest bit). What does {P} text the group?", riserve: ["Goodbye, all. It's been real.","I'm still in: goalie, in a chair","I need a sub and a pillow"] },
    { id: "cal-s16", q: "An opponent says {P} fouls way too much. {P} answers: “___”", riserve: ["Those are just cleat kisses","I play with heart, and elbows","Ask the ref. Oh wait, no ref"] },
    { id: "cal-s17", q: "{P} joins pickup soccer as the “new signing.” How does {P} introduce themselves?", riserve: ["Hi, I only play if we win","I'm a midfielder. What's that?","I've played pro soccer… on my couch"], voto: "lui" },
    { id: "cal-s18", q: "Before the game, {P} blasts a personal theme song on the speaker. What's the title?", riserve: ["Thursday Night Striker (Remix)","Magic Nights on Field 3","Pass It, Pass It, Pass It"] }
  ],
  disegna: [
    { id: "cal-d01", q: "Draw the soccer jersey of {P}'s dreams", su: "ritratto", adesivi: "🦄⭐🔥👑🌈" },
    { id: "cal-d02", q: "Draw the soccer field as {P} would design it", su: "scena", adesivi: "🛋️🎢🚽🍦🐊" },
    { id: "cal-d03", q: "Draw {P} in full protective gear, never to get hurt again", su: "ritratto", adesivi: "⛑️🧽🛡️🧸" },
    { id: "cal-d04", q: "Draw {P}'s superstar hairdo for the tournament final", su: "ritratto", adesivi: "⚡✨🌟💈" },
    { id: "cal-d05", q: "Draw the bench for {P}'s team: who's sitting on it?", su: "scena", adesivi: "🐶👵🧸🦆🐢" },
    { id: "cal-d06", q: "Draw the magic ball {P} wishes for, to never miss again", su: "bianco", adesivi: "✨🧲🌈🎯🪄" },
    { id: "cal-d07", q: "Draw {P}'s captain look, armband and all", su: "ritratto", adesivi: "🎖️👑💪🦁" },
    { id: "cal-d08", q: "Draw the goal {P} is guarding: what did {P} put in front of it?", su: "scena", adesivi: "🧱🛋️🐊🚧📦" },
    { id: "cal-d09", q: "Draw the locker room after {P} has been through it", su: "scena", adesivi: "🧦🧴👟🧻💨" },
    { id: "cal-d10", q: "Draw {P}'s war face before the Thursday rivalry game", su: "ritratto", adesivi: "⚡🔥😤🎨" },
    { id: "cal-d11", q: "Draw {P} playing on a January Thursday, in the snow", su: "scena", adesivi: "❄️🌨️🧣⛄🧤" },
    { id: "cal-d12", q: "Draw {P}'s trick for distracting the penalty kicker", su: "ritratto", adesivi: "🤡👀🌈🦄🎈" },
    { id: "cal-d13", q: "Draw the team photo after the tournament, with {P} in the middle", su: "scena", adesivi: "📸🥇😄🎉" }
  ],
  chi: [
    { id: "cal-c01", q: "Who would spend the whole game asking “what's the score?” and never actually know it?", titolo: "The Lost Scoreboard" },
    { id: "cal-c02", q: "Which one of us would get barely tapped and lie there waiting for a stretcher that doesn't exist?", titolo: "Best Actor in a Dive" },
    { id: "cal-c03", q: "Who would track every pickup player's stats in a spreadsheet, with charts?", titolo: "Spreadsheet Head Coach" },
    { id: "cal-c04", q: "Who here would show up an hour early to warm up while everyone else is still eating dinner?", titolo: "The Eternal Warm-Up" },
    { id: "cal-c05", q: "Which one of us would bring a water bottle with their name on it and guard it like a trophy?", titolo: "Bottle Bodyguard" },
    { id: "cal-c06", q: "Who would gather up all the sweaty pinnies after the game and take them home to wash?", titolo: "Laundry Hero" },
    { id: "cal-c07", q: "Who here would volunteer to play goalie every single week just to get out of running?", titolo: "Too Lazy to Leave the Goal" },
    { id: "cal-c08", q: "Which one of us would recreate every play over pizza with the salt shakers and bottles?", titolo: "Salt Shaker Replay" },
    { id: "cal-c09", q: "Who could manage to argue a foul call in a game with no referee?", titolo: "Appeals to Thin Air" },
    { id: "cal-c10", q: "Who would show up in a superstar's jersey, name and number, then botch every pass?", titolo: "Superstar by Jersey Only" },
    { id: "cal-c12", q: "Which one of us would blast the ball into the tennis court next door for the third time?", titolo: "Misfiring Cannon" },
    { id: "cal-c13", q: "Who would book the field for the wrong day and leave everybody standing at a locked gate?", titolo: "Mastermind of Disaster" },
    { id: "cal-c14", q: "Who here would still be playing at 45, swearing “one more season and I'm done”?", titolo: "One Last Season, Again" }
  ]
});

SG_CHIDINOI.posti.push({
  id: "sabato", cod: "sab", nome: "Saturday Night", emoji: "🪩",
  adesivi: "🪩🕺💃🎧🕶️💄👟🧥🍕🚕📱✨",
  entrata: [
    "Saturday, 11 p.m. Three hours of debating where to go: now it's up to {P}.",
    "Line at the door, bass thumping: {P} has been waiting for this since Tuesday.",
    "Pizza place open till 4, dance floor packed: tonight belongs to {P}."
  ],
  immagini: [
    { id: "sab-i01", q: "Who's the bouncer deciding whether {P} gets in?", carte: [
      { chi: "buttafuori", faccia: "indifferente", t: "Silent. Wants the password" },
      { chi: "nonna", faccia: "furbo", piu: { occhiali: "sole" }, t: "Only lets in the polite ones" },
      { chi: "prof", faccia: "pensieroso", piu: { occhiali: "tondi" }, t: "Asks a history question" },
      { chi: "buttafuori", f: "d", faccia: "felice", t: "Laughs at everything, then says no" }
    ] },
    { id: "sab-i02", q: "Who's DJing wherever {P} ends up tonight?", carte: [
      { chi: "dj", faccia: "estasi", t: "Only plays cartoon theme songs" },
      { chi: "nonno", faccia: "felice", piu: { cappello: "cuffie" }, t: "Only polka, but remixed" },
      { chi: "dj", f: "d", faccia: "sonno", t: "Same song for 40 minutes" },
      { chi: "cugino", faccia: "furbo", t: "Your cousin: ignores all requests" }
    ] },
    { id: "sab-i03", q: "Who walks into the club right with {P} and steals the whole show?", carte: [
      { chi: "re", faccia: "furbo", t: "Wears a crown: everyone bows" },
      { chi: "calciatore", faccia: "esulta", t: "A soccer star: cue the selfies" },
      { chi: "nonna", faccia: "estasi", piu: { occhiali: "stelle" }, t: "A granny beelining to the floor" },
      { chi: "cowboy", faccia: "felice", t: "A cowboy: “Y'all line dance?”" }
    ] },
    { id: "sab-i04", q: "Waiting to get in, who does {P} find right ahead in line?", carte: [
      { chi: "prof", f: "d", faccia: "sorpreso", t: "The middle school math teacher" },
      { chi: "mamma", faccia: "estasi", piu: { occhiali: "stelle" }, t: "Mom: she's going out tonight too" },
      { chi: "capo", faccia: "imbarazzo", t: "The boss, straight out of 1985" },
      { chi: "vicino", faccia: "arrabbiato", t: "The neighbor who hates noise" }
    ] },
    { id: "sab-i05", q: "At 3 a.m. only one pizza place is open, and in walks {P}. Who's running it?", carte: [
      { chi: "cameriere", faccia: "sonno", t: "Half asleep, serves random pizzas" },
      { chi: "cuoco", faccia: "estasi", t: "A pizza chef belting opera" },
      { chi: "nonna", faccia: "arrabbiato", t: "Granny: “Go to bed already!”" },
      { chi: "mago", faccia: "furbo", piu: { cappello: "mago" }, t: "Makes half the pizza disappear" }
    ] },
    { id: "sab-i06", q: "On the dance floor, who starts busting moves right next to {P}?", carte: [
      { chi: "ballerino", faccia: "estasi", t: "Drops into the splits nonstop" },
      { chi: "zio", faccia: "esulta", piu: { cappello: "borsalino" }, t: "Your uncle, who Twists all night" },
      { chi: "turista", faccia: "felice", t: "A tourist wanting dance lessons" },
      { chi: "supereroe", faccia: "furbo", t: "In a superhero suit, for no reason" }
    ] },
    { id: "sab-i07", q: "Who plays “mom” for {P}'s group all night long?", carte: [
      { chi: "mamma", faccia: "arrabbiato", t: "Counts heads every ten minutes" },
      { chi: "infermiere", faccia: "pensieroso", t: "Has Band-Aids, water, and mints" },
      { chi: "vigile", faccia: "furbo", piu: { collo: "fischietto" }, t: "Blows a whistle if someone strays" },
      { chi: "nonna", faccia: "sonno", t: "Ready to leave at midnight" }
    ] },
    { id: "sab-i08", q: "End of the night, {P} goes to get their jacket. Who's working coat check?", carte: [
      { chi: "elegante", faccia: "finto", t: "Hands back someone else's jacket" },
      { chi: "bidello", faccia: "sonno", t: "Asleep on everybody's coats" },
      { chi: "mago", faccia: "furbo", piu: { cappello: "mago" }, t: "“Jacket? What jacket?”" },
      { chi: "nonna", faccia: "felice", t: "Even ironed your jacket" }
    ] },
    { id: "sab-i09", q: "Tiptoeing in at 4 a.m., who's waiting for {P} in the kitchen?", carte: [
      { chi: "mamma", faccia: "arrabbiato", piu: { mano: "tazza" }, t: "Mom, clock in hand" },
      { chi: "papa", faccia: "sonno", t: "Dad, asleep in a chair" },
      { chi: "nonna", faccia: "felice", t: "Grandma: “Want some eggs, hon?”" },
      { chi: "cugino", faccia: "furbo", t: "Brother: “Silence costs one pizza”" }
    ] },
    { id: "sab-i10", q: "Saturday, 10 p.m.: nobody knows where to go. What does {P} suggest?", carte: [
      { e: "🎳🌭", t: "Bowling, like it's 2015" },
      { e: "🛋️🍿", t: "Their place, movie and couch" },
      { e: "🪩🚗", t: "A club two hours away" },
      { e: "🤷⏳", t: "Nothing: “Whatever's fine by me”" }
    ] },
    { id: "sab-i11", q: "9 p.m., in front of the mirror. How long does {P} take to get ready?", carte: [
      { e: "⏱️🚀", t: "4 minutes, shower included" },
      { e: "👔👕👗", t: "Two hours and six outfit changes" },
      { e: "📞👀", t: "Video calls everyone for opinions" },
      { e: "🧥🔁", t: "Heads out in yesterday's clothes" }
    ] },
    { id: "sab-i12", q: "First thing inside the club: what does {P} do?", carte: [
      { e: "🕺💨", t: "Straight to the floor, jacket on" },
      { e: "🔋🔌", t: "Hunts for a phone charger outlet" },
      { e: "🚻⏳", t: "Bathroom line: 40 minutes" },
      { e: "🛋️😌", t: "Claims a couch and never moves" }
    ] },
    { id: "sab-i13", q: "The bouncer looks at {P} and says, “Not in those shoes.” What does {P} do?", carte: [
      { e: "👟🔄", t: "Swaps shoes with a friend" },
      { e: "🗣️📜", t: "Debates fashion for 20 minutes" },
      { e: "🍕🏃", t: "Happily goes for pizza instead" },
      { e: "🏠👞", t: "Goes home to change: one hour" }
    ] },
    { id: "sab-i14", q: "The song of the summer comes on. What does {P} do on the floor?", carte: [
      { e: "🕺🔥", t: "Knows all the choreography" },
      { e: "🙈📱", t: "Hides behind a phone" },
      { e: "🎤😱", t: "Sings it, with made-up words" },
      { e: "🪑😒", t: "Stays seated: “Ugh, this one”" }
    ] },
    { id: "sab-i15", q: "Pizza at 3 a.m.: the group's too wiped to decide. What does {P} do?", carte: [
      { e: "🍕✋", t: "Orders for everyone, no questions" },
      { e: "📋🗣️", t: "Reads the whole menu out loud" },
      { e: "😴🍕", t: "Passes out holding a slice" },
      { e: "☝️🍕", t: "Does “one potato, two potato”" }
    ] },
    { id: "sab-i16", q: "{P} is driving home. What's the ride like?", carte: [
      { e: "🎶🔊", t: "Karaoke at full volume" },
      { e: "🐢🛣️", t: "25 miles an hour, “to be safe”" },
      { e: "📍🌀", t: "Wrong turn, three times" },
      { e: "🚕🗺️", t: "Drops everyone off: home by 6" }
    ] },
    { id: "sab-i17", q: "Sunday morning: what turns up on {P}'s phone?", carte: [
      { e: "🤳🤳🤳", t: "312 identical selfies" },
      { e: "🎥🪩", t: "A 10-minute video of just lights" },
      { e: "📞👵", t: "An hour-long call to Grandma" },
      { e: "🗒️✍️", t: "A note: “Great night, do again”" }
    ] },
    { id: "sab-i18", q: "Heading home. What has {P} lost over the course of the night?", carte: [
      { e: "🔑❓", t: "House keys (they were in a pocket)" },
      { e: "🧥👻", t: "A jacket, found again in December" },
      { e: "🧣❓", t: "A scarf, for the third time" },
      { e: "👟❓", t: "One shoe. No one knows how" }
    ] },
    { id: "sab-i19", q: "The club photographer's about to shoot. What pose does {P} strike?", carte: [
      { e: "✌️😎", t: "Peace sign, same as always" },
      { e: "😗📸", t: "Full influencer duck face" },
      { e: "🙈✋", t: "Hand up: “No pictures!”" },
      { e: "🤸✨", t: "Jumps, and lands on photographer" }
    ] },
    { id: "sab-i20", q: "It's 6 a.m. Where is {P}?", carte: [
      { e: "🌅🏖️", t: "At the beach, watching the sunrise" },
      { e: "🛏️😴", t: "In bed since 1:30: pure bliss" },
      { e: "🚌❓", t: "On the first bus, wrong direction" },
      { e: "🪩🧹", t: "Still at the club, helping clean" }
    ] },
    { id: "sab-i21", q: "What face does {P} make when the same dancer stomps on their foot for the fifth time?", carte: [
      { lui: "arrabbiato", t: "Stomps right back, on the beat" },
      { lui: "finto", t: "“No worries!” through clenched jaw" },
      { lui: "terrore", t: "Now only dances on tiptoe" },
      { lui: "esulta", t: "Turns it into a dance move" }
    ] },
    { id: "sab-i22", q: "What face does {P} make when the DJ plays their favorite song… as a 12-minute remix?", carte: [
      { lui: "estasi", t: "Dances all 12 minutes" },
      { lui: "disgusto", t: "Goes to ask for the original" },
      { lui: "sonno", t: "Sits down around minute 8" },
      { lui: "sorpreso", t: "Doesn't recognize it, still dances" }
    ] },
    { id: "sab-i23", q: "What face does {P} make seeing the pictures friends posted the morning after?", carte: [
      { lui: "imbarazzo", t: "Eyes shut in all 40" },
      { lui: "esulta", t: "Reposts every one, with hearts" },
      { lui: "arrabbiato", t: "Begs to have them taken down" },
      { lui: "innamorato", t: "Loves it: new profile pic" }
    ] },
    { id: "sab-i24", q: "What face does {P} make when, at 1 a.m., friends say, “Okay, now let's go dancing”?", carte: [
      { lui: "sonno", t: "Mentally already in pajamas" },
      { lui: "esulta", t: "Finally: been waiting since 8" },
      { lui: "finto", t: "“Sure!” And calls a cab home" },
      { lui: "pensieroso", t: "Counts the hours of sleep left" }
    ] },
    { id: "sab-i25", q: "What face does {P} make when you all reach the spot picked for tonight and it's shut tight?", carte: [
      { lui: "imbarazzo", t: "“It said open online…”" },
      { lui: "furbo", t: "Has a plan B, and a plan C" },
      { lui: "linguaccia", t: "“Pizza and a walk, let's go!”" },
      { lui: "triste", t: "Sits on the curb, all dressed up" }
    ] }
  ],
  scrivi: [
    { id: "sab-s01", q: "The bouncer asks, “You on the list?” {P} answers: “___”", riserve: ["Sure, under P for Please","The grocery list, yes","My cousin's the DJ… probably"] },
    { id: "sab-s02", q: "At 4 a.m., {P} looks in the club bathroom mirror and says: “___”", riserve: ["You're a legend. Now go to bed","Never going out again. As usual","Who did your hair? Oh, the wind"] },
    { id: "sab-s03", q: "The note {P} leaves on the fridge before going out says: “___”", riserve: ["Back soon. Soon as in tomorrow","Don't wait up, but leave a light on","If anyone calls, I'm studying"] },
    { id: "sab-s04", q: "{P} puts in a request with the DJ. What does the slip of paper say?", riserve: ["The one that goes doot-doot-doot","A slow one, I need a rest","The Chicken Dance, please"] },
    { id: "sab-s05", q: "The DJ asks, “Who's celebrating tonight?” {P}'s hand shoots up: “___”", riserve: ["Me! My half birthday, I think","I'm celebrating finding parking","My cousin, who didn't show up"] },
    { id: "sab-s06", q: "If {P} opened a nightclub, what would it be called?", riserve: ["The Comfy Couch","Midnight and a Half Pizza","My Place (Say Hi or Stay Out)"], voto: "lui" },
    { id: "sab-s07", q: "Out on the floor, {P} invents a new dance move. What's it called?", riserve: ["The Dishwasher","The Electric Chicken","The Where-Are-My-Keys"] },
    { id: "sab-s08", q: "At the bar, {P} orders an orange soda like it's the classiest drink on Earth: “___”", riserve: ["Orange soda. Shaken, not stirred","Ice, tiny umbrella, and dignity","The usual. You know, with a lemon"] },
    { id: "sab-s09", q: "{P} has been in line outside the club for an hour. What does {P} text the group?", riserve: ["I've befriended the entire line","It's nicer out here than inside","Two grandmas just cut me"] },
    { id: "sab-s10", q: "The club gives {P} a VIP card. What's printed under the name?", riserve: ["No conga lines","Free entry, difficult exit","Honorary Member of the Couch"] },
    { id: "sab-s11", q: "The music's deafening: {P} yells something in a friend's ear. The friend hears: “___”", riserve: ["Is that a cat in your pocket?","Your uncle's a pilot?","Grocery shopping tomorrow?"] },
    { id: "sab-s12", q: "On the way out, {P} tries to get a cabbie to take six people: “___”", riserve: ["The 3 a.m. pizza's on me","Two of us are tiny, I swear","Make two trips: second one's free"] },
    { id: "sab-s13", q: "Sunday, 2 p.m. {P} wakes up and texts the group. What?", riserve: ["Has anyone seen my voice?","Same thing tonight?","Why is there a menu in my pocket?"] },
    { id: "sab-s14", q: "{P} never dances. What's tonight's excuse?", riserve: ["Saving my energy for the pizza","I dance inside, you can't see it","New shoes, they'll get ruined"], voto: "lui" },
    { id: "sab-s15", q: "{P} is planning the night. The invite says: “___”", riserve: ["Dress code: comfy, lots of walking","Meet at 10, we leave at 11:40","Say “maybe” and you're staying home"] },
    { id: "sab-s16", q: "So friends can find them on the dance floor, {P} holds up a sign. What does it say?", riserve: ["Yes, that's me dancing like this","Cab at 3 a.m.: sign up here","Follow the smell of pizza"] },
    { id: "sab-s17", q: "{P} hits the dance floor and announces to the group: “Guys, ___”", riserve: ["stand back, I need room","make a circle, I'm doing The Move","can somebody hold my jacket?"] },
    { id: "sab-s18", q: "The morning after, {P} finds a note in their pocket, self-written at 3 a.m.: “___”", riserve: ["Remember: never that song again","You promised the DJ you'd be back","Not your jacket. Give it back"] }
  ],
  disegna: [
    { id: "sab-d01", q: "Draw {P}'s Saturday night outfit", su: "ritratto", adesivi: "🎩👑💎🌟🧣" },
    { id: "sab-d02", q: "Draw the nightclub of {P}'s dreams", su: "scena", adesivi: "🎢🛋️🐬🍦🎠" },
    { id: "sab-d03", q: "Draw what {P} packs in pockets and bag for Saturday night", su: "bianco", adesivi: "🔋🍬🧴🩹🔑🍫" },
    { id: "sab-d04", q: "Draw what's left of {P}'s look at 4 a.m.", su: "ritratto", adesivi: "🧦🌀💤🍕🩹" },
    { id: "sab-d05", q: "Draw the “{P}” pizza on the late-night menu, toppings and all", su: "bianco", adesivi: "🍍🍫🌭🥚🍓🍟" },
    { id: "sab-d06", q: "Draw the couch {P} conquered and decorated for the night", su: "scena", adesivi: "🛋️🍕🧸🔌🪴" },
    { id: "sab-d07", q: "Draw {P} dressed as the bouncer, now deciding who gets in", su: "ritratto", adesivi: "🕶️📋🎧🦺" },
    { id: "sab-d08", q: "Draw {P} covered in stamps and wristbands from every club of the night", su: "ritratto", adesivi: "🎟️⭐🌙🔖💜" },
    { id: "sab-d09", q: "Draw the red carpet {P} deserves at the door", su: "scena", adesivi: "🌹📸👑🎺🎈" },
    { id: "sab-d10", q: "Draw the perfect jacket for {P} to never freeze in line", su: "ritratto", adesivi: "🧣🧤🔥🧸☕" },
    { id: "sab-d11", q: "Draw the DJ booth if the DJ were {P}", su: "scena", adesivi: "🎹🔊🦆🍕🎺" },
    { id: "sab-d12", q: "Draw {P}'s glow-in-the-dark makeup for neon night", su: "ritratto", adesivi: "⚡🌈💚💖⭐" },
    { id: "sab-d13", q: "Draw {P}'s walk home at 4 a.m.", su: "scena", adesivi: "🌙🐈🏠🦉💡" }
  ],
  chi: [
    { id: "sab-c01", q: "Who would spend all Saturday night saying “let's go somewhere else” without ever going?", titolo: "GPS With No Destination" },
    { id: "sab-c02", q: "Which one of us would befriend the bouncer and leave the club with their number?", titolo: "The Bouncer's Sidekick" },
    { id: "sab-c03", q: "Who would go wild in the middle of the dance floor at 11:30, when nobody's there yet?", titolo: "Official Floor Opener" },
    { id: "sab-c04", q: "Which one of us would spend half the night chatting with the coat check guy?", titolo: "Coat Check Regular" },
    { id: "sab-c05", q: "Who here would get a selfie with the DJ every time, without even knowing the DJ's name?", titolo: "Any DJ's Biggest Fan" },
    { id: "sab-c06", q: "Who would always offer to drive and take everybody home, even the ones across town?", titolo: "The Friendly Cab" },
    { id: "sab-c07", q: "Which one of us could fall asleep on a club couch with the music at full blast?", titolo: "Lullaby by Subwoofer" },
    { id: "sab-c08", q: "Who here would know every line dance by heart, even the ones from 2006?", titolo: "Line Dance Library" },
    { id: "sab-c09", q: "Who would show up to the club in formal wear and find out it's costume night?", titolo: "Black Tie at a Costume Party" },
    { id: "sab-c10", q: "Who would end up in the kitchen at the 3 a.m. pizza place, slinging pies with the chef?", titolo: "Honorary Pizza Degree" },
    { id: "sab-c11", q: "Who'd be tiptoeing in at 4 a.m., knock over the umbrella stand, and wake the whole building?", titolo: "Umbrella Stand Ninja" },
    { id: "sab-c12", q: "Who would wait an hour in line and, one step from the door, decide to go eat instead?", titolo: "Cold Feet at the Door" },
    { id: "sab-c14", q: "Who would lose the group inside the club at 11 and only find them again at 3 a.m. pizza?", titolo: "Lost on the Dance Floor" }
  ]
});

SG_CHIDINOI.posti.push({
  id: "ufficio", cod: "uff", nome: "At the Office", emoji: "💼",
  adesivi: "💻🖨️📎☕🪴📁🗂️🖊️📞🍩🕰️🪑",
  entrata: [
    "Monday, 9:02. {P} badges in, already dreaming of Friday.",
    "The 10 a.m. meeting got moved to noon. {P} has been in the room since 9.",
    "The printer's blinking, the coffee maker's gurgling: here comes {P}."
  ],
  immagini: [
    { id: "uff-i01", q: "Who's {P}'s boss?", carte: [
      { chi: "capo", faccia: "furbo", piu: { mano: "tazza" }, t: "Meetings at 6:55 p.m. on Fridays" },
      { chi: "capo", f: "d", faccia: "estasi", t: "Says “synergy” in every sentence" },
      { chi: "nonno", faccia: "sonno", piu: { cappello: "coppola" }, t: "The founder: been there since '68" },
      { chi: "influencer", faccia: "felice", piu: { mano: "telefono" }, t: "Only does walking meetings" }
    ] },
    { id: "uff-i02", q: "Who's sitting at the desk next to {P}?", carte: [
      { chi: "impiegato", faccia: "pensieroso", t: "Crunches apples all day long" },
      { chi: "impiegato", f: "d", faccia: "estasi", piu: { mano: "telefono" }, t: "Shows you 600 vacation pics" },
      { chi: "cantante", faccia: "esulta", t: "Sings along to headphones, loudly" },
      { chi: "vicino", faccia: "indifferente", piu: { animale: "gatto" }, t: "Brought the cat “just for today”" }
    ] },
    { id: "uff-i03", q: "Who ambushes {P} at the coffee machine every morning?", carte: [
      { chi: "impiegato", faccia: "estasi", t: "Recaps last night's entire game" },
      { chi: "zia", faccia: "furbo", t: "Knows all the gossip on the floor" },
      { chi: "bidello", faccia: "sonno", t: "Yawns, and then you yawn too" },
      { chi: "prof", faccia: "pensieroso", piu: { occhiali: "tondi" }, t: "Explains what real coffee is" }
    ] },
    { id: "uff-i04", q: "At the company dinner, who keeps {P} chatting until 1 a.m.?", carte: [
      { chi: "capo", faccia: "felice", t: "The boss: only talks about work" },
      { chi: "elegante", faccia: "finto", t: "A stranger: “Me? Third floor”" },
      { chi: "clown", faccia: "esulta", t: "Plays napkin games for hours" },
      { chi: "nonna", faccia: "felice", t: "Somebody's grandma, out of nowhere" }
    ] },
    { id: "uff-i05", q: "The printer jams on {P}'s urgent document. Who shows up to fix it?", carte: [
      { chi: "meccanico", faccia: "pensieroso", t: "Takes it apart, has a part left" },
      { chi: "mago", faccia: "furbo", piu: { cappello: "mago" }, t: "Turns it off and on. Applause" },
      { chi: "impiegato", faccia: "arrabbiato", t: "Gives it a good whack on the side" },
      { chi: "nonno", faccia: "sorpreso", t: "The retiree: “It worked in '98”" }
    ] },
    { id: "uff-i06", q: "Company-wide video call: who pops up behind {P}?", carte: [
      { chi: "mamma", faccia: "felice", piu: { mano: "tazza" }, t: "Mom: “Want some coffee, sweetie?”" },
      { chi: "bimbo", faccia: "linguaccia", t: "The little brother making faces" },
      { chi: "vicino", faccia: "sorpreso", t: "A neighbor who never knocks" },
      { chi: "corriere", faccia: "felice", t: "A delivery guy, in the living room" }
    ] },
    { id: "uff-i07", q: "The boss hands {P} the new intern. Who is it?", carte: [
      { chi: "bimbo", faccia: "furbo", t: "Teaches everyone Excel, boss too" },
      { chi: "nonno", faccia: "felice", t: "Age 70: “I'm starting over here”" },
      { chi: "influencer", faccia: "innamorato", piu: { mano: "telefono" }, t: "Posts stories from every desk" },
      { chi: "vichingo", faccia: "esulta", t: "So pumped: yells “YES!” to all" }
    ] },
    { id: "uff-i08", q: "Who's running the Secret Santa at {P}'s office?", carte: [
      { chi: "babbo", faccia: "esulta", t: "In a Santa suit since November" },
      { chi: "capo", faccia: "furbo", t: "The boss: office supplies only" },
      { chi: "impiegato", f: "d", faccia: "pensieroso", piu: { mano: "libro" }, t: "Has written 4 pages of rules" },
      { chi: "animatore", faccia: "estasi", piu: { collo: "fischietto" }, t: "Mandatory group games" }
    ] },
    { id: "uff-i09", q: "{P} has to welcome the year's most important client. Who is it?", carte: [
      { chi: "re", faccia: "indifferente", t: "Wants coffee, but “not that one”" },
      { chi: "cowboy", faccia: "furbo", t: "Boots up on the conference table" },
      { chi: "turista", faccia: "felice", t: "Wrong office, but staying anyway" },
      { chi: "elegante", faccia: "sonno", t: "Sleeps through the presentation" }
    ] },
    { id: "uff-i10", q: "{P} is heating lunch in the office microwave. What's in the container?", carte: [
      { e: "🐟🔥", t: "Fish: the whole floor evacuates" },
      { e: "🍝🍝", t: "Sunday leftovers, serves four" },
      { e: "🥗🍪", t: "Salad… plus a coworker's cookies" },
      { e: "🍲👵", t: "Grandma's lasagna: five pounds" }
    ] },
    { id: "uff-i11", q: "{P} hits “Reply All” by mistake, and 400 coworkers get the email. What did it say?", carte: [
      { e: "🛒📝", t: "The grocery list: “onions”" },
      { e: "😴💬", t: "“When does this meeting end??”" },
      { e: "❤️😘", t: "“Hi babe, pizza tonight?”" },
      { e: "🐱📸", t: "Twenty photos of a pet cat" }
    ] },
    { id: "uff-i12", q: "Two-hour meeting, no one's listening. What is {P} secretly doing?", carte: [
      { e: "📱👟", t: "Shoe shopping online for an hour" },
      { e: "✏️🐱", t: "Doodling cats on a notepad" },
      { e: "🗺️✈️", t: "Planning a vacation for 2031" },
      { e: "📝⭐", t: "Taking notes. Actually. All of it" }
    ] },
    { id: "uff-i13", q: "Friday, 5:59 p.m. What is {P} doing?", carte: [
      { e: "🏃💨", t: "Been in the elevator for 2 minutes" },
      { e: "💻🔥", t: "Just now opening the urgent email" },
      { e: "🧥⏳", t: "Has had a coat on since 5:30" },
      { e: "👋💬", t: "Says bye to all: takes 40 minutes" }
    ] },
    { id: "uff-i14", q: "{P} is working from home. What's the outfit on the video call?", carte: [
      { e: "👔🩳", t: "Dress shirt on top, PJs below" },
      { e: "🛁🧖", t: "Bathrobe and a towel turban" },
      { e: "🎩👞", t: "Full formalwear, shoes and all" },
      { e: "📷🚫", t: "Nothing shown: “Camera's broken”" }
    ] },
    { id: "uff-i15", q: "{P} takes a “five-minute” break. Where is {P} half an hour later?", carte: [
      { e: "🌳🚶", t: "Two laps around the block" },
      { e: "🐦🌤️", t: "On the rooftop, watching pigeons" },
      { e: "🚽📱", t: "In the restroom, finishing a show" },
      { e: "🛋️😴", t: "On the couch in the lobby" }
    ] },
    { id: "uff-i16", q: "Karaoke starts up at the company dinner. What does {P} do?", carte: [
      { e: "🎤🔥", t: "Grabs the mic and won't let go" },
      { e: "🙈🪴", t: "Hides behind a plant" },
      { e: "🎶👔", t: "A love duet with the boss" },
      { e: "📱🎥", t: "Films everyone for the group chat" }
    ] },
    { id: "uff-i17", q: "The office AC is set to 64 degrees, in July. What does {P} do?", carte: [
      { e: "🧣🧤", t: "Wool scarf and gloves" },
      { e: "🕵️🌡️", t: "Secretly turns up the thermostat" },
      { e: "📜✍️", t: "Starts a petition to kill it" },
      { e: "👕😎", t: "Loving it, in short sleeves" }
    ] },
    { id: "uff-i18", q: "The boss asks the whole floor, “Who took my mug?” What does {P} do?", carte: [
      { e: "😇☕", t: "Is calmly drinking out of it" },
      { e: "🕵️🔍", t: "Interrogates every coworker" },
      { e: "🎁☕", t: "Gifts the boss a cat-shaped one" },
      { e: "🤐👀", t: "Knows who did it, not telling" }
    ] },
    { id: "uff-i19", q: "{P}'s badge won't work at the entrance. What does {P} do?", carte: [
      { e: "🔁😤", t: "Swipes it 40 times, harder" },
      { e: "🤝🚪", t: "Slips in right behind a coworker" },
      { e: "☕🏠", t: "Goes home: “I'll work from there”" },
      { e: "🪟🧗", t: "Climbs in a ground-floor window" }
    ] },
    { id: "uff-i20", q: "The boss announces: “Starting Monday, no assigned desks. Sit wherever.” What does {P} do?", carte: [
      { e: "🌅🏃", t: "Gets in at 7 for the good spot" },
      { e: "🧳🪴", t: "Roams with a rolling bag and plant" },
      { e: "📝🪑", t: "“Taken” stickies on every chair" },
      { e: "🏠💻", t: "Works from home from that day on" }
    ] },
    { id: "uff-i21", q: "What face does {P} make when the “ten-minute” meeting hits hour two?", carte: [
      { lui: "disgusto", t: "Checks the time every 40 seconds" },
      { lui: "finto", t: "Nods at everything, hears nothing" },
      { lui: "esulta", t: "Loves meetings: asks questions" },
      { lui: "triste", t: "Sketches an escape on the notepad" }
    ] },
    { id: "uff-i22", q: "What face does {P} make on realizing the mic has been on for the whole meeting?", carte: [
      { lui: "terrore", t: "Remembers singing two whole songs" },
      { lui: "imbarazzo", t: "Talked to the cat for an hour" },
      { lui: "indifferente", t: "Didn't say anything bad anyway" },
      { lui: "furbo", t: "On purpose: now they know" }
    ] },
    { id: "uff-i23", q: "What face does {P} make opening the office fridge to find the yogurt gone?", carte: [
      { lui: "arrabbiato", t: "Leaves a two-page note" },
      { lui: "triste", t: "Quietly mourns it until 6" },
      { lui: "furbo", t: "Eats someone else's yogurt" },
      { lui: "felice", t: "It was expired: justice is served" }
    ] },
    { id: "uff-i24", q: "What face does {P} make when the email lands: “Company dinner Friday, attendance mandatory”?", carte: [
      { lui: "estasi", t: "Already picked out an outfit" },
      { lui: "disgusto", t: "Sudden conflict: it's Grandma" },
      { lui: "finto", t: "Asks if the food's free" },
      { lui: "pensieroso", t: "Plots a seat far from the boss" }
    ] },
    { id: "uff-i25", q: "What face does {P} make finding the new hire in {P}'s chair, the one that spins just right?", carte: [
      { lui: "arrabbiato", t: "Stares until the new hire gets up" },
      { lui: "finto", t: "“No worries! It's all yours”" },
      { lui: "triste", t: "Works standing up, in silence" },
      { lui: "furbo", t: "Drops the chair to its lowest" }
    ] }
  ],
  scrivi: [
    { id: "uff-s01", q: "{P}'s automatic email signature says: “___”", riserve: ["Sent from my couch","Reply within 3-5 business days","Best, warmest, and deadlines"] },
    { id: "uff-s02", q: "{P}'s status in the office chat, all afternoon: “___”", riserve: ["Back soon (maybe tomorrow)","On coffee break since 2019","In a meeting (with the vending)"] },
    { id: "uff-s03", q: "The sticky note on {P}'s monitor says: “___”", riserve: ["Breathe. It's only Monday.","Don't touch, even if you're the boss","Not lazy: in power-saving mode"] },
    { id: "uff-s04", q: "{P} walks into the meeting late. What's the excuse?", riserve: ["The elevator took me to B3","I was here, just in the wrong room","My coffee was way too hot to chug"] },
    { id: "uff-s05", q: "The boss asks, “So what did you do this week?” {P} answers: “___”", riserve: ["I did a lot of really good thinking","I watered every plant on the floor","I opened 4 emails and answered one"] },
    { id: "uff-s06", q: "At the company dinner, {P} stands up to give a speech: “Dear colleagues, ___”", riserve: ["I don't know your names, but love ya","tonight let's discuss anything but Excel","who took my blue pen?"] },
    { id: "uff-s07", q: "{P} leaves for vacation and sets an out-of-office reply. What does it say?", riserve: ["I'm on vacation. My boss knows. Maybe.","Back on the 3rd. Don't email on the 2nd.","If it's urgent, ask my plant"] },
    { id: "uff-s08", q: "{P} renames the conference room. The sign on the door now reads: “___”", riserve: ["The Nap Room","Where We Decide to Decide","Room 404: Ideas Not Found"] },
    { id: "uff-s09", q: "By the coffee machine, {P} confides in a coworker: “I have to tell you something: ___”", riserve: ["the boss's plant is fake","I'm the one stealing the blue pens","third floor has better coffee"] },
    { id: "uff-s10", q: "{P} pitches the boss a project. The title page says: “___”", riserve: ["How to Work Less, But More","A Hammock in Every Office","Free Coffee: A Human Need"] },
    { id: "uff-s11", q: "{P} is working from home. What does the sign on the bedroom door say?", riserve: ["In a meeting: enter only with coffee","Quiet, I'm pretending to work","Open this door, you clean the toilet"] },
    { id: "uff-s12", q: "{P} is planning the office holiday lunch. On the invite, under “Dress code”: “___”", riserve: ["Reindeer sweaters, mandatory","Formal, but with slippers","Whatever, there's cookies either way"], voto: "lui" },
    { id: "uff-s13", q: "{P} answers the office phone with a made-up greeting. What is it?", riserve: ["Tony's Pizza, pickup or delivery?","Complaints department, go for it","Hello? If it's my boss, I'm not here"] },
    { id: "uff-s14", q: "In a welcome email to the new hire, {P} offers one piece of advice: “___”", riserve: ["Never sit in the blue chair","Hit the coffee machine from the left","If the boss laughs, you laugh. Always."] },
    { id: "uff-s15", q: "In a meeting, the boss asks everyone for a fun fact. {P}'s: “___”", riserve: ["I'm allergic to meetings","I can do the boss. Wanna hear?","I named the printer Debbie"] },
    { id: "uff-s16", q: "The boss launches “Idea Friday.” {P}'s first idea is: “___”", riserve: ["Standing meetings only, on the table","We work from the café downstairs","Two-hour lunch: better thinking"], voto: "lui" },
    { id: "uff-s17", q: "{P} nods off in a meeting and wakes with a jolt. What does {P} blurt out?", riserve: ["I agree with all of it!","Great question, I'll email you","Sorry, I thought it was Saturday"] },
    { id: "uff-s18", q: "On the shared calendar, {P} blocks off 2 to 3 p.m. every day as: “___”", riserve: ["Strategic Reflection (nap)","Long lunch, very long","Not here, but pretending"] }
  ],
  disegna: [
    { id: "uff-d01", q: "Draw {P}'s desk, fortified against pen-stealing coworkers", su: "scena", adesivi: "🖊️🔒🪤📎🚧" },
    { id: "uff-d02", q: "Draw {P}'s first-day-on-the-job look, out to impress", su: "ritratto", adesivi: "🎀🌟👑💼🌹" },
    { id: "uff-d03", q: "Draw how {P} redecorates the office while the boss is on vacation", su: "scena", adesivi: "🏓🛋️🍦🐶🎈" },
    { id: "uff-d04", q: "Draw {P}'s makeup trick for hiding sleepiness at 8 a.m. Monday", su: "ritratto", adesivi: "👀⚡🕶️🌞" },
    { id: "uff-d05", q: "Draw what comes out of the printer when {P} hits “print”", su: "scena", adesivi: "📄🐦🌈🍝🎉" },
    { id: "uff-d06", q: "Draw {P}'s costume for the office Halloween contest", su: "ritratto", adesivi: "🎃🦇🕸️👻" },
    { id: "uff-d07", q: "Draw the conference room after a four-hour meeting with {P}", su: "scena", adesivi: "🍕😴📊🧻💤" },
    { id: "uff-d08", q: "Draw the fake background {P} uses on video calls from home", su: "bianco", adesivi: "🏝️🏰🚀🐬🌋" },
    { id: "uff-d09", q: "Draw the whiteboard after {P}'s presentation", su: "scena", adesivi: "📈📉🖍️🤯" },
    { id: "uff-d10", q: "Draw the coffee machine the way {P} wishes it were", su: "scena", adesivi: "🍫🍩🌈🎵🥐" },
    { id: "uff-d11", q: "Draw {P} disguised as the boss for the year-end office skit", su: "ritratto", adesivi: "👔☕📊🥸" },
    { id: "uff-d12", q: "Draw the office chair {P} souped up for the hallway race", su: "scena", adesivi: "🚀🔥🏁💨" },
    { id: "uff-d13", q: "Draw everything {P} needs to not be disturbed", su: "ritratto", adesivi: "🎧🚫🔇📵" }
  ],
  chi: [
    { id: "uff-c01", q: "Who here would reply “Ok” to a four-page email without reading it?", titolo: "Ok, Didn't Read" },
    { id: "uff-c02", q: "Which one of us would book the conference room for the whole week “just in case”?", titolo: "Room B Is Private Property" },
    { id: "uff-c03", q: "Who would change the office phone ringtone to a cartoon theme song?", titolo: "Office DJ, Cartoon Edition" },
    { id: "uff-c04", q: "Who here would bring donuts for the whole floor on Monday, just because it's Monday?", titolo: "Monday Donut Fairy" },
    { id: "uff-c05", q: "Which one of us would join a video call as a potato and have no idea how to turn it off?", titolo: "Potato in the Meeting" },
    { id: "uff-c06", q: "Who would line up their desk with a ruler every morning before starting work?", titolo: "Desk Surveyor" },
    { id: "uff-c07", q: "Who here would know how to unjam the printer but never tell a soul?", titolo: "Keeper of the Printer" },
    { id: "uff-c08", q: "Which one of us would be at the coffee machine every single time the boss walked by?", titolo: "Coffee Machine Resident" },
    { id: "uff-c09", q: "Who could type “As per my last email” so savagely you'd feel it one floor down?", titolo: "Lethal Last Email" },
    { id: "uff-c10", q: "Who would end up best buddies with the boss's boss at the company dinner?", titolo: "Friends in High Places" },
    { id: "uff-c11", q: "Who would help the new hire survive week one, starting with where the cookies are?", titolo: "Cookie Tour Guide" },
    { id: "uff-c12", q: "Which one of us could work somewhere for three years and never learn a coworker's name?", titolo: "Hey… You!" },
    { id: "uff-c13", q: "Who would ask “Can I ask a quick question?” in a meeting and then talk for twenty minutes?", titolo: "Quick Question (20 Min)" },
    { id: "uff-c14", q: "Who would bring a mug, pillow, blanket, and lamp from home to the office?", titolo: "Moved Into the Office" }
  ]
});
