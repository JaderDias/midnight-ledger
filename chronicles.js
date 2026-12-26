"use strict";

// An edge's changes and requirements are keyed by the two tracks in its book.
// Numbered decisions are append-only within a save version. Replaying a path
// reconstructs both the journal and the meters without trusting stored scores.
const Chronicles = (() => {
  function scene(title, place, art, text, ...choices) {
    return {title, place, art, text, choices};
  }
  function pick(label, to, result, change = {}, need = {}) {
    return {label, to, result, change, need};
  }
  const giovanni = {
    id:"giovanni", name:"Giovanni", subtitle:"The Machiavelli Conundrum",
    date:"Spring 2003", published:"January 2003", location:"Venice & New York",
    by:"Robert Weinberg · Art by Richard Clark",
    blurb:"Guard your cousin at an auction where every bidder has arranged a different way to kill you.",
    role:"Madeleine Giovanni", cover:"venice",
    tracks:["Loyalty","Leverage"],
    advice:"Win allies to keep a promise in Milan. Gather leverage to turn your grandfather’s test against him. You’ll need four of either, or three of each to steal the painting.",
    scenes:{
      start:scene("Two beds","Milan · Sister Ursula’s shelter","shelter",
        "Christopher’s fist is shut so tight round his sister’s sleeve that you have to take her coat off inside out. Water streams from the hem onto the convent tiles.|“Miss Madeleine, do you have to take him somewhere else now?” Jane asks.|Sister Ursula has a vacancy in each of two houses. The telephone in the hall starts ringing. Only one person has that number at this hour. Your grandfather Pietro, head of a family of vampires, has a job for his favourite knife.",
        pick("Let Pietro wait. Move your things out of the spare room.","room","Ursula brings you a screwdriver. One bed has to come apart to get it through the door.",{Loyalty:1}),
        pick("Take the call. Make two beds the price of tonight’s work.","gate","You hear Pietro turn a page. “Put the second bed on the family account.”",{Leverage:1})),
      room:scene("An address in pencil","Milan · The dormitory","shelter",
        "Jane writes the address on the paper band round her toothbrush. Under it you can see two older addresses, rubbed nearly through.|“What if I come back from school and they’ve moved him?”|Christopher looks up from the screws he’s sorting by size. The last boy who asked you a question like that was called Junior.",
        pick("Give her your private number.","gate","She calls it while you’re still on the stairs. You answer on the first ring.",{Loyalty:1}),
        pick("Put both names on one admission form and pocket the carbon.","gate","You fold the copy inside your passport.",{Leverage:1})),
      gate:scene("The woman in the passport","Venice · Palazzo Giovanni, midnight","venice",
        "The guard compares your black hair to the blonde in the passport. Behind him the security monitor shows your cousin Isabel studying a marble likeness of you in Pietro’s gallery.|“Wait here, signorina.” He goes to ask another guard. He takes your passport and leaves you his gun.|Pietro likes to know how far an intruder could get. You’ve never had to come in by the canal twice.",
        pick("Cut the power. Put the gun on Pietro’s desk.","gallery","In the dark you count six doors. At the seventh, your grandfather strikes a match.",{Leverage:1}),
        pick("Show the guard the statue. Let him escort you in.","gallery","The guard introduces you by name and keeps his job.",{Loyalty:1})),
      gallery:scene("Cain and Abel","Venice · The private gallery","frame",
        "“Machiavelli gave a prince the choice,” Pietro says beneath a painting of the first murder. “If I can have only one, I’ll take fear. Wouldn’t you?”|Isabel saves you an answer. She has opened a catalogue to a canvas missing for a century and a half. If Thou Wilt But Worship Me, by Draco Rosselli. Pietro wants it authenticated and bought tomorrow night in New York. Isabel will bid. You will bring her home.|She holds the page by its very edges.",
        pick("Follow Isabel out and ask what the catalogue got wrong.","paris","“For a start,” she says, “they’ve put his death a day too early.”"),
        pick("Ask Pietro who in New York is under his protection.","list","He draws a line through one name on his guest list.",{Leverage:1})),
      paris:scene("Two nights away","Venice · The canal steps","venice",
        "“In Paris, Draco used to leave a thumbprint here.” Isabel touches the painted devil’s cuff. “His own blood in the red. I went away on family business for two nights. When I came back they told me he’d killed himself. The easel was empty.”|She closes the catalogue. For once she’s missed the water taxi on purpose.",
        pick("“If it’s his, you see it before Pietro does.”","driver","She tears the colour plate free and slips half of it into your glove.",{Loyalty:1}),
        pick("Ask who sent her away.","driver","Isabel looks up at the one light left on in the palazzo. “Who do you suppose?”",{Leverage:1})),
      list:scene("The welcoming committee","Venice · Pietro’s study","frame",
        "Don Anthony, proprietor of the Barracuda Club. Pietro has struck him out so hard the paper has split.|“Tony is arranging your car. His driver is Carl Giraldi. I’d hate to see you get into the wrong one.”|You turn the list over. In the margin Pietro has worked out the cost of shipping two coffins to New York, one way.",
        pick("Wire the club for a description of Carl.","driver","The night porter reads from a personnel file. Carl lost a finger in a lift.",{Leverage:1}),
        pick("Let Isabel read the list before you board.","driver","In exchange she tells you how her lover Rosselli mixed his own blood into the paint.",{Loyalty:1})),
      driver:scene("Arrivals","New York · Air freight terminal","newyork",
        "From the next coffin comes Isabel’s impatient double knock. You push the lid up. A man with a cardboard GIOVANNI sign offers a hand. Both hands, in fact. A pistol pokes out from under the cardboard.|The question of what happened to your real driver can wait until you’re clear of the loading bay.",
        pick("Break his wrist and search the car.","club","A receipt in the ashtray puts the car on Count Penz’s account.",{Leverage:1}),
        pick("Get Isabel clear and let the driver run.","club","She calls a cab while you wrestle the second coffin off the trolley. “I like to keep a spare.”",{Loyalty:1})),
      club:scene("The Barracuda","Manhattan · Tony’s office","bar",
        "Tony embraces you with both arms. Behind his back his hostess Jial mouths the word sorry.|“Carl was at the airport all evening,” Tony says. “Poor guy’s downstairs now, worried sick. Have a drink. You’re safe here.”|Jial puts a fresh glass down on a wet ring. A second ago there were three people drinking in this room.",
        pick("Ask Jial to watch the back door for you.","sale","Jial presses a matchbook into your hand. A service entrance is marked in lipstick.",{Loyalty:1}),
        pick("Take the lift down and meet Carl.","sale","Carl is still in uniform, bound at the ankles in the linen cupboard. You cut him loose.",{Leverage:1})),
      sale:scene("Under truce","Manhattan · Von Gelb’s auction rooms","frame",
        "Von Gelb guarantees peace until the buyers step off his carpet. Count Penz stands with one shoe exactly on the edge. Alvin Swayd has brought a bodyguard you know.|Junior used to sleep with a chair wedged against his door at the shelter. Now he wears a suit cut wide enough to hide a knife. You ask after Sam, the boy he shared a room with.|“Mr Swayd told me to do it,” Junior says. He can’t seem to look past your shoulder.",
        pick("Take him aside before the bidding starts.","junior","He follows you as far as the cloakroom."),
        pick("Stay at Isabel’s elbow. Watch the bidders.","bid","Penz and Swayd raise their paddles in turn without once looking at the canvas.",{Leverage:1})),
      junior:scene("A place at the table","Manhattan · The cloakroom","bar",
        "“He bought me dinner,” Junior says. “Sat me down in a place with linen napkins and asked what I wanted to be. You were always coming and going in those big cars. I said I wanted to be you.”|A bell sounds twice. He puts his hand inside his jacket.",
        pick("Write Ursula’s number on the back of his ticket.","bid","He mouths the digits once before he hands over his coat.",{Loyalty:1}),
        pick("Take his knife and make him name the ambush.","bid","“West side. Before you get to the Hudson tubes.” He has another knife in his shoe.",{Leverage:1})),
      bid:scene("Fifty million","Manhattan · The rostrum","frame",
        "Isabel bends until her lips almost brush the devil’s cuff. A rusty whorl shows through the varnish. “Draco,” she whispers. Then, quite distinctly, “Fifty million dollars.”|The hammer falls. Von Gelb rolls the painting into a watertight tube and wishes you a pleasant evening. A limousine with Tony’s crest on the door is waiting just beyond the carpet.|The locks drop together. The man at the wheel takes off a chauffeur’s cap. It’s one of Penz’s men.",
        pick("Smash the partition and steer into Penz’s escort car.","tunnel","Two wrecks block the count’s pursuit. You leave by the same broken window.",{Leverage:1}),
        pick("Shield Isabel through the crash. Go out on foot.","tunnel","Isabel drags you out of the wreck by your belt. The tube is still across your knees.",{Loyalty:1})),
      tunnel:scene("West side","New York · The Hudson approaches","newyork",
        "Junior comes out of a doorway, blade low. Swayd waits across the road, well outside the reach of either of you. He doesn’t see Isabel step into the street behind him.|Junior’s wrist turns in your hand. A little more pressure and the point will go in under his chin.|“Is this when you kill me?” he asks.",
        pick("Throw him through the gate. Give him time to run.","reckoning","The gate slams shut behind him. Across the road Isabel drops Swayd’s empty coat.",{Loyalty:1}),
        pick("Make him tell Tony you’re dead. Let him go.","reckoning","Tony answers on the first ring. “Bring me the tube.” You hear a roomful of guns being cocked.",{Leverage:1})),
      reckoning:scene("Ten thousand nights","New York · The darkened Barracuda","bar",
        "Tony turns on one lamp. His men line the walls. “With that picture in my safe, your grandfather and I can finally talk as equals.”|Isabel slowly takes off her earrings. You know Pietro’s punishment for betrayal. Each sundown, for ten thousand nights, someone comes to open the wounds again.|One man between you and the alley has started counting on his fingers.",
        pick("Describe the first night. Give the men a minute to leave.","price","Tony runs out of men before you run out of minutes. Behind you the Barracuda goes up in flames."),
        pick("Put the choice to the staff. Ask them to walk out together.","price","Jial takes the barman’s hand. One by one the others follow her into the alley. Tony is still calling their names.",{Loyalty:1},{Loyalty:4}),
        pick("Swap the tube for Tony’s signed orders and keep the canvas.","copy","He signs without opening the tube. Inside is a roll of drinks menus.",{},{Leverage:4})),
      price:scene("The commission","Venice · The private gallery","frame",
        "“Fear won,” Isabel says as you hang the picture. “They ran.”|“If they’d loved him they’d have stayed.”|Pietro corrects the angle of the frame. He commissioned the painting. He had Rosselli killed and the suicide arranged. Even the rumours that drove up the bidding were his. A test for Tony, a test for Isabel. For you, a lesson in what it costs to disappoint him.|The telephone rings. It’s Sister Ursula. Jane has packed again.",
        pick("Go to Milan and give Jane your word.","word","You leave your grandfather standing on the ladder."),
        pick("Call in every favour. Take the shelter off the family books.","deed","By morning the convent owns the freehold outright.",{},{Loyalty:4}),
        pick("Help Isabel take the painting back.","copy","The gallery guard lets you out by the canal.",{},{Loyalty:3,Leverage:3})),
      word:scene("The fourth address","Milan · The dormitory","shelter",
        "Jane is sitting on a shut suitcase. “If I like it here, that’s when they come.”|You sit beside her. “You and Christopher can stay here as long as you like. You have my word.”|“Even when I’m big?”|“Especially then.”|She gets the toothbrush out. This time she wants a pen."),
      deed:scene("In perpetuity","Milan · The convent gate","shelter",
        "Ursula reads the deed twice. “Madeleine, you’ve left us responsible for the roof.”|“I’ll come on Saturday.”|Jane opens the upstairs window to shout that Christopher has lost a tooth. She’s wearing your old shirt. It’s speckled with whitewash."),
      copy:scene("The missing man","Paris · A rented studio","frame",
        "On the back of the linen, under a strip of glue, you find Pietro’s commission and the date he paid to have the painter silenced. Isabel photographs both. She posts the photographs to every branch of the family.|Then she props Draco’s picture on a chair by the window. “Would you mind leaving us alone for a little while?”")
    }
  };

  const isabel = {
    id:"isabel", name:"Isabel", subtitle:"The Road Back",
    date:"Summer 2003", published:"January 2003", location:"Beijing",
    by:"Jason Henderson · Art by Steve Ellis",
    blurb:"Find a palace that moves between footsteps. Your guide is a ghost under orders to drown you.",
    role:"Isabel Giovanni", cover:"pagoda",
    tracks:["Pattern","Trust"],
    advice:"Count the intervals to find a way out. Earn Heng’s trust to let her choose where to go. Aim for four of each before the crossing. A wrong answer can cost progress.",
    scenes:{
      start:scene("The fifth day","Beijing · Dragon Boat Festival","pagoda",
        "A brush touches the eye of the dragon on the prow. The drums start. The crowd surges forward and five seconds go missing. Long enough to take a mouthful of blood and lower the man gently onto the steps.|Your travelling companion, Nicholas Pope, is counting the beats on his fingers. You brought him from Boston because he can do things with numbers that you can only do with the dead.|An old man bows. Behind him a drowned girl wrings out the end of one long sleeve. Nobody makes room for her.",
        pick("Introduce Nicholas to the girl first.","river","“Heng,” she says. The old man looks straight through her.",{Trust:1}),
        pick("Ask the old man why the drums skipped.","river","“You heard it too?” He makes a note beside your name.",{Pattern:1})),
      river:scene("Three emperors","Beijing · The river steps","pagoda",
        "Sung Li, mathematician to three emperors, has come on behalf of Ancestor Ch’ang. His court of Kuei-jin, the hungry dead of this city, needs a door opened before the Festival of Ghosts.|The door leads to Quinggong, the Tottering Palace. Its king ate dragons. The gods sent a flood after him. The palace still moves, just out of step with the world.|Sung pours a handful of confetti into Nicholas’s palms. Each scrap carries a single number.",
        pick("Send Nicholas down to the drummers with Heng.","count","You wave them off. A red scrap sticks to the wet stone."),
        pick("Take the court’s invitation to watch the sunrise.","dawn","You leave Nicholas the confetti. Sung offers you the seat nearest the shutters.")),
      dawn:scene("The road back","Beijing · The shuttered court · Sunrise near","pagoda",
        "A thread of grey appears beneath the shutters. The Kuei-jin keep talking. These dead have already been through hell. Some hope to live again, to be born into a new family. For a Western vampire like you, there’s no such road back.|“What can a dead king offer you that another life cannot?”|Sung tips a spoonful of earth into a bowl of water. The earth swells until the china cracks.",
        pick("Learn the name of the living earth.","count","“Shirang. Enough to dam the flood.” You scrape a grain into an envelope before retreating underground.",{Pattern:1}),
        pick("Ask whether a ghost could take that road.","count","“Her ashes would have to come with her.” Behind the screen a wet footprint dries.",{Trust:1})),
      count:scene("A missed beat","Nicholas · The river steps · Next evening","pagoda",
        "You’re Nicholas Pope. At Harvard your mother kept all the books you filled with numbers. Isabel just wants the answers.|Five beats to a stroke. Seven boats to a heat. The flags change, the cadence shifts. On strokes 1, 74 and 147 the same red scrap of paper rises from the paving stones and lands in your hand.|Heng comes up behind you. “When should I catch it?”",
        pick("On stroke 220.","stone","At 220 her fingers close on the scrap. For one beat you can feel her hand inside yours.",{Pattern:2}),
        pick("On stroke 221.","stone","You count the first stroke twice. At 221 the stone is bare. Heng sets the scrap on your sleeve.",{Pattern:-1}),
        pick("Give her the drumstick and follow her lead.","stone","She catches it on 220 and takes a bow. You clap until she laughs.",{Trust:1})),
      stone:scene("Half the distance","Nicholas · A footbridge","pagoda",
        "You throw a pebble. Before it can reach the water it has to fall half the distance. Then half the distance left. An infinity of little journeys. Heng reaches into one and takes the pebble away.|“Where did you put it?”|“Where the king put his house.” She sits on the rail. “You can get quite a lot into the space between things.”|When you lean over the side you see a face beneath the surface. It has your eyes.",
        pick("Ask Heng what happened in this river.","mother","She gets down off the rail and asks you to walk with her."),
        pick("Measure the gap before the reflection moves.","hunter","Your reflection turns its head five heartbeats after you do. You write the figure on your cuff.",{Pattern:1})),
      mother:scene("The book","Nicholas · Under the willows","pagoda",
        "“Twenty-one. My mother was on the bank. She looked right at me.” Heng folds a willow leaf down its spine. “She didn’t put her hand out.”|The Queen of Pestilence keeps Heng’s ashes in hell and sends her back to bring other people into the water.|“Sometimes I dream I’m a little girl with a book. I think it’s my book. I’ve never owned one.”",
        pick("Tear the figures out of your notebook. Give her the rest.","hunter","She turns to the first clean page. In the top corner she writes her name.",{Trust:2}),
        pick("Ask her to draw the queen’s chamber.","hunter","Under an enormous clam she draws a tiny jar, then a dragon curled round it.",{Pattern:1})),
      hunter:scene("A mouthful of feathers","Isabel · The courtyard","incense",
        "You’re Isabel again. One drop from the sacrificed bird reaches the last character in the circle. Zhong Kui, hunter of demons, arrives wiping feathers from his lips. A loop of your blood holds his ankle.|“What will open the palace?”|“Offer what the king loved best.” He grins. “He kept dragons in his kitchens. When the meat ran out he had the cooks boil the bones while the dragons watched.”",
        pick("“Cruelty. He loved making them watch.”","door","The hunter bows. His finger traces a street near Tiananmen Square in the dust.",{Pattern:1}),
        pick("“Dragon flesh.” Tighten the binding.","door","“And this?” He points to the cutting loop. “What do you call what you’re doing now?” You release him a little late.",{Pattern:-1}),
        pick("Undo the binding and ask what becomes of Heng.","door","“They’ll give the king his cruelty. They’ll make the boy give her up.”",{Trust:1})),
      door:scene("Order number seventy-three","Nicholas · Near Tiananmen Square","counter",
        "You’re Nicholas. There’s a fast-food restaurant where the two sets of figures meet. On every seventy-third order a door opens behind the fryers. Through it you see a flooded hall and a bank of earth rising out of the water like bread.|Sung calls the earth Shirang. The dragon Kun stole it to hold back a flood. To get it out, the court needs an act of cruelty.|A guard holds Heng’s head over the sink. Sung puts your hand on the back of her neck.",
        pick("Pull her free and count the guard’s pulse.","blood","There are two more guards between you and the back door."),
        pick("Wait for the next order and take Heng through the gap.","jade","For half a second you can smell hot oil and the deep sea together.",{},{Pattern:3}),
        pick("Tell Heng to do what she came here to do.","under","She closes her hand on your collar. The water in the sink rises to meet you.",{},{Trust:3})),
      blood:scene("Three times three","Nicholas · The service exit · Sunrise near","counter",
        "Nine pints in a man. Three guards, each standing a yard from the next. You can make the blood in the first one move. What you can’t do is put it back.|Heng takes your wrist. “There’s a bolt on the outside of that door. I can reach through.”",
        pick("Give her the three seconds she needs.","jade","The first blow costs you two teeth. The second hits the door as it swings shut.",{Trust:1}),
        pick("Rupture the first guard’s veins. Run in the confusion.","jade","The other two go down in a slick of blood. Heng won’t take your hand.",{Trust:-1,Pattern:1})),
      under:scene("The deep end","Nicholas · Beneath the restaurant","abyss",
        "“I was supposed to kill you,” she says. “I tried, on the bridge.”|In the water she’s solid. Her hands are warm. You’ve spent years remembering to breathe in front of people and it takes some effort to stop.|A green stone at her throat lights up. Far below it you see another green light answering.",
        pick("Ask her to take you to the ashes.","shell","She loops her jade necklace over both your heads. The two lights meet.",{Trust:1}),
        pick("Find the interval between the two flashes.","shell","The light takes the same route as the falling stone. You follow it down.",{Pattern:1})),
      jade:scene("A green thread","Nicholas · Behind the shutters","incense",
        "Heng admits what the queen sent her to do. “Every time you looked down into the river I was meant to pull.”|“Why didn’t you?”|She evades the question by trying to fasten her jade necklace round your neck. Her fingers keep passing through the clasp. Her ashes are all that bind her to the Queen of Pestilence. This piece of jade could bind you to her instead.",
        pick("Help her with the clasp. Go with her.","shell","The room dwindles to a bright green bead and slips through the hole in the jade.",{Trust:1}),
        pick("Mark the way back in numbers on the stone.","shell","You scratch the intervals into the jade with a tooth and fasten it yourself.",{Pattern:1})),
      shell:scene("The queen’s bed","Nicholas · Hell of Pestilence · Outside time","abyss",
        "Centuries may have passed since you came through. A blister on your thumb still hasn’t broken.|The queen sleeps between the valves of a giant clam. Under it is a little urn. A dragon guards the hinge. Thirty-five pints of blood pass through its heart. Three and five make eight. Power. Duty.|“Who told you to guard the jar?” you whisper. One eyelid lifts.",
        pick("Convince it the order was to guard the queen.","roof","The dragon turns to face the door. You slip the ashes out from under its tail.",{},{Pattern:4}),
        pick("Let Heng name herself and claim her remains.","roof","The dragon asks her mother’s name. Heng tells it. The great head moves aside.",{},{Trust:4}),
        pick("Wedge the shell with the jade and snatch the urn.","roof","The jade shatters. You have to follow the smell of frying oil home.",{Pattern:-1,Trust:-1})),
      roof:scene("Air express","Nicholas · Beijing rooftops · Sunrise near","pagoda",
        "The restaurant is still serving order seventy-three. You make it three roofs before you hear claws on the tiles. Isabel vaults the parapet and cuts the thing loose from your back. It falls seven storeys without a sound.|Below you, a courier is emptying a collection box. Isabel pushes an empty mailing tube into your hand. There’s an address on it in the looping hand you recognise from Isabel’s letters. Highborne Cemetery, Boston.|“Quickly,” Isabel says. “They’ll search us at the airport.”",
        pick("Seal the urn inside and drop the tube to the courier.","project","He signs for it on his own knee. Isabel watches the van all the way to the corner."),
        pick("Calculate a passage for the ashes without a courier.","return","You step between two strokes of the drum. For once you let Heng decide when to step out.",{},{Trust:4,Pattern:4}),
        pick("Ask Heng where she wants the parcel sent.","book","She whispers a different address. You turn the label over.",{},{Trust:6})),
      project:scene("Project Heng","Isabel · In flight · Over the Pacific · Night","plane",
        "You’re Isabel. Nicholas sleeps under an airline blanket. The court will look for the stolen earth in your luggage. Let them.|You put a photograph of the young mathematician beside a photograph of the drowned woman in the file. The difficult part was getting them to meet. After that he found his own way into hell, and even arranged the shipping.|In Boston your students of necromancy are waiting at the cemetery. You underline the first question on their worksheet. How did she stop the stone?"),
      return:scene("A new remainder","Nicholas · Boston · Sun down","incense",
        "A library clock ticks. You’re standing in the stacks at Harvard, a handful of grey dust trickling down your shirt. Somewhere a little girl asks a librarian where the books about dragons are.|You get a postcard from Isabel a month later. Both sides are covered with figures. For the first time since you’ve known her she’s made a mistake. She’s counted Heng twice."),
      book:scene("Return to sender","Nicholas · Beijing · The next night","pagoda",
        "Heng’s mother opens the parcel on the river steps. For a long time she sits with her hand inside the urn.|“I thought if I went in after her we’d both drown,” she says to the water.|A wet hand comes up through the stone. This time the old woman takes it.")
    }
  };

  const lucita = {
    id:"lucita", name:"Lucita", subtitle:"The Succubus Club",
    date:"Autumn 2003", published:"September 2003", location:"Chicago",
    by:"Bryan Edwards & Mike Reynolds · Pencils by Chris Marrinan · Inks by Keith Williams",
    blurb:"Deliver a pack of werewolves alive by midnight. Try to keep one mortal woman out of the bargain.",
    role:"Lucita de Aragón", cover:"chicago",
    tracks:["Hunt","Candour"],
    advice:"A clean hunt earns control of the club’s cages. Tell Mariko the truth to learn what she wants. Four in both can save a life. Some shortcuts cost you the pack’s trail.",
    scenes:{
      start:scene("Level four","Chicago · Wednesday, 10.45 pm","garage",
        "In the polished flank of a parked car you see a man drop to all fours. By the time he reaches the next car he’s too big to pass between them.|You’re Lucita de Aragón, of Clan Lasombra. When you reach for the dark beneath a sedan, it reaches back. A rope of shadow catches the first werewolf across the ribs. You hear something go.|“Josh!” The pack leader, Daniel, abandons the chase to lift his friend. Your employer was very particular about bringing the Garou in alive.",
        pick("Follow Daniel’s car to the emergency clinic.","clinic","He drives with one arm across Josh’s chest to keep him upright.",{Hunt:1}),
        pick("Leave a number for Daniel on the windscreen.","call","You write it with one finger in the steam on the glass.")),
      clinic:scene("Visiting hours","Chicago · The clinic","ward",
        "A curtain on plastic rings separates Josh from a cop with a broken thumb. Josh is back in human shape. A little silver syringe lies in the hollow of your palm.|There’s a necklace on the bedside cabinet. You remember Daniel winding it round Josh’s hand in the car.",
        pick("Sedate Josh. Take the necklace as bait.","contract","The orderly accepts a transfer form. A van from the club collects Josh at the loading dock.",{Hunt:1}),
        pick("Tell Josh who hired you. Ask him to get Daniel out of town.","contract","“He won’t leave without me.” He gives you the necklace to prove you spoke.",{Candour:1})),
      call:scene("A voice from the payphone","Chicago · Lower Wacker Drive","garage",
        "“Name your price,” Daniel says. Every few seconds a train drowns him out. You know the station and the only working phone on the platform.|“For what?”|“For leaving the boy in that hospital alone.”",
        pick("Trade the boy’s safety for a meeting with the pack.","contract","He gives you an alley and a time. You make him repeat both over the next train.",{Hunt:1}),
        pick("Tell him there’s a bounty on every one of them.","contract","Daniel asks who’s paying. You offer him a drink if he lives long enough to find out.",{Candour:1})),
      contract:scene("Guest list","Chicago · Thursday · The Succubus Club","club",
        "Sennuwy draws a fingernail down a seating plan. Ten years ago, in 1993, werewolves and the Sabbat tore through Chicago. The Succubus Club went down with them. On Sunday the vampires of the city will be invited back for a private reckoning.|“I want them breathing when the curtains open.” She puts a key on the plan.|Your pager vibrates. Mariko, the mortal who manages your investments, has finally agreed to meet you in person.",
        pick("Inspect the cages before you accept the key.","dinner","One key for the whole bank. You have a copy cut on the way to dinner.",{Hunt:1}),
        pick("Call Mariko and tell her your work could put her at risk.","dinner","“I’ve seen your portfolio,” she says. “I’d like to hear you explain that in person.”",{Candour:1})),
      dinner:scene("A bad investment","Chicago · Friday, 8.30 pm · Azteka’s","table",
        "Mariko puts a red line through a column of figures. “You told me never to buy a company that depends on one person. Then you put me in charge of everything.”|You’ve been listening to her voice on the telephone for years. In person you notice how she waits out a silence. You have to stop yourself counting the beats at her throat.|In all your centuries you’ve never made a childe. On the way here you caught yourself rehearsing the invitation.",
        pick("Let her see the date on your first account.","account","She holds the paper up to the candle to look for a watermark."),
        pick("Close the folder. Ask her to go dancing on Sunday.","alley","She writes her home number on the bill. Outside you catch the scent of wet fur.",{Hunt:1})),
      account:scene("Compound interest","Chicago · Azteka’s","table",
        "“Either you’re the fourth woman in your family to sign her name that way or you were making deposits before my grandmother was born.”|“Which would worry you more?”|“The first. Have you any idea how much work a succession like that makes for me?”|When she laughs you let her see your teeth. She stops laughing.",
        pick("Tell her what you are. Give her the weekend to decide about the dance.","alley","She takes the account sheet with her. “I’ll call on Sunday. Don’t call me first.”",{Candour:2}),
        pick("Say you’ll explain on Sunday. Get her a cab home.","alley","You memorise the plates of the two cars that follow her cab.",{Hunt:1})),
      alley:scene("The second car","Chicago · Saturday · Behind the club","chicago",
        "You turn into the alley and find the pack waiting. Daniel’s people know what a Lasombra can do in the dark. They’ve brought a bank of work lights and a portable generator.|A woman is watching from the second car. You recognise Chloe, the vampire Tyler made. A strip of photographs hangs from the mirror. Chloe and Mariko in a booth at the pier, pulling four ridiculous faces.",
        pick("Put a bullet through the fuel line. Take the pack in the dark.","dance","When the van leaves for the club, Daniel alone is missing from your count.",{Hunt:2}),
        pick("Kill the lights at the switch. Follow Chloe.","friend","The club’s men net several wolves. You lose Daniel’s trail in the rush.",{Hunt:-1})),
      friend:scene("The extension","Chicago · Outside Mariko’s building","window",
        "Through the open window you hear Chloe on the answering machine. “I thought Sundays were ours.” A click. Mariko has picked up the extension.|“One night, Chloe. You’ve cancelled on me every sunny afternoon since I’ve known you.”|On the pavement below, Tyler takes the phone out of her childe’s hand. “You do not have my leave to turn that girl.”",
        pick("Leave Mariko a warning about Chloe.","dance","She calls you after sunset on Sunday. Her first question is whether she can still trust you.",{Candour:2}),
        pick("Ask Tyler to keep her childe away from the club.","dance","Tyler gives you the number of the man watching the service entrance.",{Hunt:1})),
      dance:scene("One slow number","Chicago · Sunday · The dance floor","club",
        "Mariko kicks off her shoes and tucks them under your chair. For one song the job is somewhere else. Then her cheek brushes yours.|“You’re cold. Chloe’s cold too.”|At the far end of the floor a tall man in a borrowed dinner jacket is trying to catch your eye. Daniel. The bulge under his arm spoils the line of the suit.",
        pick("Take Mariko somewhere quiet. Tell her what an Embrace costs.","terms","She carries her shoes up to the mezzanine by their straps.",{Candour:1}),
        pick("Have her driven home. Set a trap in the empty ballroom.","blanks","The driver rings from her lobby. He saw her get into the lift.",{Hunt:1})),
      terms:scene("Her conditions","Chicago · The mezzanine","table",
        "“I’d have to drain you. You’d die. Then I’d give you some of my blood. You’d wake hungry and you’d never see the sun again.”|Mariko waits a long time. “If I say no, will you still come to dinner on Friday?”|You think of your sire, Monçada. You can’t remember him ever asking you anything he didn’t already know the answer to.",
        pick("“Yes. Friday, eight-thirty. And I’ll ask again before I do anything.”","blanks","“Good. I want to be awake when I answer.” She takes a cab home.",{Candour:1}),
        pick("Admit you don’t know. Have the driver take her home.","blanks","“Thank you for telling me.” On the way out she points out Daniel’s lookout.",{Hunt:1})),
      blanks:scene("A convincing death","Chicago · The ballroom","club",
        "Daniel kicks the doors in. Three shots. Your body hits the boards exactly as rehearsed. The club’s gunman used blanks. Daniel comes close enough to make sure.|You drive the stun gun into his side. He falls beside you. Under the stage, the cage lift starts to climb.|Your phone lights up. Mariko’s number. Over the line a cup breaks and a woman says, “Hold still, you’ll make it worse.”",
        pick("Leave the fee. Go straight to the apartment.","bite","The doorman is pointing at the stairs before you get through the door.",{Candour:1}),
        pick("Collect payment and get the override for the lift.","bite","Sennuwy signs for Daniel. You take the service exit two steps at a time.",{Hunt:1}),
        pick("Open the cages and take Daniel with you to stop Chloe.","rescue","You give Daniel the address. “My sister’s a nurse. She lives in that building.” He grabs his coat.",{},{Hunt:4,Candour:4})),
      bite:scene("The broken cup","Chicago · Mariko’s apartment","window",
        "Chloe slips down the fire escape with Mariko’s blood on her mouth. She’s fled before she could finish the Embrace. Mariko is breathing, shallow and fast. You lay her on the bed and press a towel to the wound.|On the telephone table is a photograph of Mariko’s father. You reach for it to turn it face down. Monçada used to do that to your pictures.|For months you’ve been trying to fill his empty chair. You’d even picked out someone to sit at his feet.",
        pick("Keep pressure on the wound and call an ambulance.","medic","The dispatcher asks you to count the breaths out loud.",{},{Candour:4}),
        pick("Get the neighbour to stay with her. Go back for Chloe.","curtain","A woman in a dressing gown takes over the towel. You tell her to call an ambulance and lock the door.")),
      curtain:scene("Sunday, 11.58 pm","Chicago · The Succubus Club","club",
        "The curtain rises on cages. Sennuwy raises a glass to 1993 and hands her guests the keys. The first scream cuts through the applause.|Tyler pushes Chloe towards you. “I warned her. Whatever you do now is between the two of you.”|“She asked me to stay,” Chloe says. “She didn’t want to be alone.”",
        pick("Take Chloe back to see what she’s done.","wolf","You make her climb the stairs. Outside Mariko’s door you can hear claws scoring the wood."),
        pick("Drop the cage lift below the stage. Offer Daniel a truce.","medic","You trade an unlocked service gate for safe passage to the hospital. Tyler takes Chloe back.",{},{Hunt:5})),
      wolf:scene("The last wolf","Chicago · The third floor","window",
        "The neighbour has fled. Outside, a siren is getting closer. You make Chloe look at the bed. When she turns on you, the dark closes round her throat. By the time it opens there’s only ash on the carpet.|The last free wolf comes through the door behind you. You drive it back through the window, but a sweep of its claws has opened Mariko’s side.|You bite your wrist. One swallow could bring her back. In the glass you can almost see Monçada watching you decide.",
        pick("Close your hand over the wound in your wrist.","shadow","You put your ear beside her mouth. She can no longer answer you."),
        pick("Keep her awake long enough to ask her yourself.","ask","You say her name the way you did on the telephone. Her eyes open.",{},{Candour:3})),
      ask:scene("Friday at eight-thirty","Chicago · Beside the bed","window",
        "“Is this the part where I die?”|You tell her yes. She asks you to put the choice in plain words. You tell her what your blood would do. She listens with her eyes shut.|“I want another Friday. I know what I’m asking for, Lucita. Do you?”",
        pick("Give her your blood. Stay for the waking.","childe","Her fingers close round your wrist of their own accord."),
        pick("Tell her you can’t do it. Hold her hand.","shadow","She asks you to leave the lamp burning.")),
      rescue:scene("Three flights","Chicago · Mariko’s building","window",
        "On the second landing Daniel scents the blood. You take the stairs in a single rush. Chloe has Mariko by the hair. Your shadow prises them apart.|Daniel’s sister pushes you both out of the way. “You in the expensive dress. Bring me the phone.”|From the carpet Mariko points at you. “She stays.”",
        pick("Make the call and wait with her.","medic","You ride in the ambulance. Daniel takes the pack out of the city.")),
      medic:scene("The visitor’s chair","Chicago · County hospital","ward",
        "The surgeon comes out in his socks. Someone’s walked away with his clogs. He tells you she’s going to live.|On Friday a nurse brings in two trays at eight-thirty. Mariko has ordered for you both. Under the second silver cover is the folder of accounts and a red pencil.|“You’re going to have to start doing some of this yourself,” she says."),
      childe:scene("Opening balance","Chicago · The following night","window",
        "You send the paramedics away. The next evening, Mariko wakes at the bottom of the wardrobe where you’ve hidden her from the sun. The first thing she hears is the man in the flat below cutting himself shaving.|“It hurts,” she says. “How do you stand it?”|You sit on the floor beside her. When you start to tell her how Monçada taught you, she stops you. “I asked how you do it.”"),
      shadow:scene("The empty chair","Chicago · Before dawn","chicago",
        "The paramedics work on her for twenty minutes. When they stop, you draw the sheet up over Mariko’s shoulders. It takes two tries to say goodbye.|Halfway down the block you realise you’re still carrying her shoes. You set them together on the step and walk on.|The shadows of the railings reach after you, one by one.")
    }
  };

  const books = [giovanni, isabel, lucita];
  const key = book => "midnight-ledger-chronicle-v1-" + book.id;
  const allowed = (state, choice) => Object.entries(choice.need).every(([k,n])=>state.scores[k]>=n);
  function replay(book, moves) {
    const scores = Object.fromEntries(book.tracks.map(k=>[k,0]));
    const state = {node:"start", scores, history:[]};
    if (!Array.isArray(moves)) return state;
    for (const index of moves) {
      if (!Number.isInteger(index)) break;
      const from = book.scenes[state.node];
      const choice = from.choices[index];
      if (!choice || !allowed(state,choice)) break;
      const changes = {};
      for (const [k,n] of Object.entries(choice.change)) {
        const before = scores[k];
        scores[k] = Math.max(0,before+n);
        changes[k] = scores[k]-before;
      }
      state.history.push({from,choice,index,changes});
      state.node = choice.to;
    }
    return state;
  }
  return {books, key, allowed, replay};
})();
if (typeof module !== "undefined") module.exports = Chronicles;
