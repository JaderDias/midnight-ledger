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
  function favour(...args) {
    return {...pick(...args), favour:true};
  }
  const giovanni = {
    favour:{name:"Jial", first:"bid", last:"reckoning", hint:"Bypass the ambush now, or let Jial fetch evidence against Tony."},
    id:"giovanni", name:"Giovanni", subtitle:"The Machiavelli Conundrum",
    date:"Spring 2003", published:"January 2003", location:"Venice & New York",
    by:"Robert Weinberg · Art by Richard Clark · Colours by Thomas Mason",
    blurb:"Guard your cousin at an auction where every bidder has arranged a different way to kill you.",
    role:"Madeleine Giovanni", cover:{width:675, height:327, alt:"Two faces in shafts of blue light"},
    coverBy:"Eddy Newell",
    tracks:["Loyalty","Leverage"],
    advice:"Win allies to keep a promise in Milan. Gather leverage to turn your grandfather’s test against him. You’ll need four of either, or three of each to steal the painting.",
    scenes:{
      start:scene("Two beds","Milan · Sister Ursula’s shelter",{width:278, height:224, alt:"A woman in the rain outside the shelter"},
        "Christopher’s fist is shut so tight round his sister’s sleeve that you have to take her coat off inside out. Water streams from the hem onto the convent tiles.|“Miss Madeleine, do you have to take him somewhere else now?” Jane asks.|Sister Ursula has a vacancy in each of two houses. The telephone in the hall starts ringing. Only one person has that number at this hour. Your grandfather Pietro, head of a family of vampires, has a job for his favourite knife.",
        pick("Let Pietro wait. Move your things out of the spare room.","room","Ursula brings you a screwdriver. One bed has to come apart to get it through the door.",{Loyalty:1}),
        pick("Take the call. Make two beds the price of tonight’s work.","gate","You hear Pietro turn a page. “Put the second bed on the family account.”",{Leverage:1})),
      room:scene("An address in pencil","Milan · The dormitory",{width:168, height:257, alt:"The children gather around Madeleine"},
        "Jane writes the address on the paper band round her toothbrush. Under it you can see two older addresses, rubbed nearly through.|“What if I come back from school and they’ve moved him?”|Christopher looks up from the screws he’s sorting by size. The last boy who asked you a question like that was called Junior.",
        pick("Give her your private number.","gate","She calls it while you’re still on the stairs. You answer on the first ring.",{Loyalty:1}),
        pick("Put both names on one admission form and pocket the carbon.","gate","You fold the copy inside your passport.",{Leverage:1})),
      gate:scene("The woman in the passport","Venice · Palazzo Giovanni, midnight",{width:303, height:333, alt:"Madeleine disguised in black"},
        "The guard compares your black hair to the blonde in the passport. Behind him the security monitor shows your cousin Isabel studying a marble likeness of you in Pietro’s gallery.|“Wait here, signorina.” He goes to ask another guard. He takes your passport and leaves you his gun.|Pietro likes to know how far an intruder could get. You’ve never had to come in by the canal twice.",
        pick("Cut the power. Put the gun on Pietro’s desk.","gallery","In the dark you count six doors. At the seventh, your grandfather strikes a match.",{Leverage:1}),
        pick("Show the guard the statue. Let him escort you in.","gallery","The guard introduces you by name and keeps his job.",{Loyalty:1})),
      gallery:scene("Cain and Abel","Venice · The private gallery",{width:556, height:278, alt:"Pietro greets Isabel in his gallery"},
        "“Machiavelli gave a prince the choice,” Pietro says beneath a painting of the first murder. “If I can have only one, I’ll take fear. Wouldn’t you?”|Isabel saves you an answer. She has opened a catalogue to a canvas missing for a century and a half. If Thou Wilt But Worship Me, by Draco Rosselli. Pietro wants it authenticated and bought tomorrow night in New York. Isabel will bid. You will bring her home.|She holds the page by its very edges.",
        pick("Follow Isabel out and ask what the catalogue got wrong.","paris","“For a start,” she says, “they’ve put his death a day too early.”"),
        pick("Ask Pietro who in New York is under his protection.","list","He draws a line through one name on his guest list.",{Leverage:1})),
      paris:scene("Two nights away","Venice · The canal steps",{width:169, height:236, alt:"Isabel with her hair cut in a dark fringe"},
        "“In Paris, Draco used to leave a thumbprint here.” Isabel touches the painted devil’s cuff. “His own blood in the red. I went away on family business for two nights. When I came back they told me he’d killed himself. The easel was empty.”|She closes the catalogue. For once she’s missed the water taxi on purpose.",
        pick("“If it’s his, you see it before Pietro does.”","driver","She tears the colour plate free and slips half of it into your glove.",{Loyalty:1}),
        pick("Ask who sent her away.","driver","Isabel looks up at the one light left on in the palazzo. “Who do you suppose?”",{Leverage:1})),
      list:scene("The welcoming committee","Venice · Pietro’s study",{width:203, height:295, alt:"Pietro looks out over his gallery"},
        "Don Anthony, proprietor of the Barracuda Club. Pietro has struck him out so hard the paper has split.|“Tony is arranging your car. His driver is Carl Giraldi. I’d hate to see you get into the wrong one.”|You turn the list over. In the margin Pietro has worked out the cost of shipping two coffins to New York, one way.",
        pick("Wire the club for a description of Carl.","driver","The night porter reads from a personnel file. Carl lost a finger in a lift.",{Leverage:1}),
        pick("Let Isabel read the list before you board.","driver","In exchange she tells you how her lover Rosselli mixed his own blood into the paint.",{Loyalty:1})),
      driver:scene("Arrivals","New York · Air freight terminal",{width:342, height:262, alt:"A figure rising from a coffin in an airport hangar"},
        "From the next coffin comes Isabel’s impatient double knock. You push the lid up. A man with a cardboard GIOVANNI sign offers a hand. Both hands, in fact. A pistol pokes out from under the cardboard.|The question of what happened to your real driver can wait until you’re clear of the loading bay.",
        pick("Break his wrist and search the car.","club","A receipt in the ashtray puts the car on Count Penz’s account.",{Leverage:1}),
        pick("Get Isabel clear and let the driver run.","club","She calls a cab while you wrestle the second coffin off the trolley. “I like to keep a spare.”",{Loyalty:1})),
      club:scene("The Barracuda","Manhattan · Tony’s office",{width:422, height:363, alt:"The painted walls of the Barracuda Club"},
        "Tony embraces you with both arms. Behind his back his hostess Jial mouths the word sorry.|“Carl was at the airport all evening,” Tony says. “Poor guy’s downstairs now, worried sick. Have a drink. You’re safe here.”|Jial puts a fresh glass down on a wet ring. A second ago there were three people drinking in this room.",
        pick("Ask Jial to watch the back door for you.","sale","Jial presses a matchbook into your hand. A service entrance is marked in lipstick.",{Loyalty:1}),
        pick("Take the lift down and meet Carl.","sale","Carl is still in uniform, bound at the ankles in the linen cupboard. You cut him loose.",{Leverage:1})),
      sale:scene("Under truce","Manhattan · Von Gelb’s auction rooms",{width:422, height:338, alt:"Guests at the auction"},
        "Von Gelb guarantees peace until the buyers step off his carpet. Count Penz stands with one shoe exactly on the edge. Alvin Swayd has brought a bodyguard you know.|Junior used to sleep with a chair wedged against his door at the shelter. Now he wears a suit cut wide enough to hide a knife. You ask after Sam, the boy he shared a room with.|“Mr Swayd told me to do it,” Junior says. He can’t seem to look past your shoulder.",
        pick("Take him aside before the bidding starts.","junior","He follows you as far as the cloakroom."),
        pick("Stay at Isabel’s elbow. Watch the bidders.","bid","Penz and Swayd raise their paddles in turn without once looking at the canvas.",{Leverage:1})),
      junior:scene("A place at the table","Manhattan · The cloakroom",{width:407, height:272, alt:"A spiked-haired bidder calls from the floor"},
        "“He bought me dinner,” Junior says. “Sat me down in a place with linen napkins and asked what I wanted to be. You were always coming and going in those big cars. I said I wanted to be you.”|A bell sounds twice. He puts his hand inside his jacket.",
        pick("Write Ursula’s number on the back of his ticket.","bid","He mouths the digits once before he hands over his coat.",{Loyalty:1}),
        pick("Take his knife and make him name the ambush.","bid","“West side. Before you get to the Hudson tubes.” He has another knife in his shoe.",{Leverage:1})),
      bid:scene("Fifty million","Manhattan · The rostrum",{width:288, height:206, alt:"Von Gelb with the hammer raised"},
        "Isabel bends until her lips almost brush the devil’s cuff. A rusty whorl shows through the varnish. “Draco,” she whispers. Then, quite distinctly, “Fifty million dollars.”|The hammer falls. Von Gelb rolls the painting into a watertight tube and wishes you a pleasant evening. A limousine with Tony’s crest on the door is waiting just beyond the carpet.|The locks drop together. The man at the wheel takes off a chauffeur’s cap. It’s one of Penz’s men.|Your phone vibrates. Jial’s voice is barely audible over the engine. “I’m in the car behind you. Flash the brake lights and I’ll block the drive. Otherwise I’ll head back and get those orders out of Tony’s safe. He changes the combination at midnight.”",
        pick("Smash the partition and steer into Penz’s escort car.","tunnel","The driver heads west. At the turn for the tunnels you wrench the wheel sideways. Two wrecks block the count’s pursuit. You and Isabel climb out through the same broken window.",{Leverage:1}),
        pick("Shield Isabel through the crash. Go out on foot.","tunnel","The driver runs a red light on the West Side and the escort car hits you broadside. Isabel drags you out of the wreck by your belt. The tube is still across your knees.",{Loyalty:1}),
        favour("Have Jial block the drive and take you straight to Tony.","reckoning","You kick the back of the driver’s seat. He hits the brakes. Jial pulls across the drive. The chauffeur gets out to move her car and you break the lock with your elbow. On the ride back you tell Jial what Junior said about Swayd. She lets you and Isabel into Tony’s office by the back stairs.",{"Loyalty":1,"Leverage":1},{"Loyalty":2})),
      tunnel:scene("West side","New York · The Hudson approaches",{width:337, height:347, alt:"Junior confronts Madeleine with a knife"},
        "Junior comes out of a doorway, blade low. Swayd waits across the road, well outside the reach of either of you. He doesn’t see Isabel step into the street behind him.|Junior’s wrist turns in your hand. A little more pressure and the point will go in under his chin.|“Is this when you kill me?” he asks.",
        pick("Throw him through the gate. Give him time to run.","reckoning","The gate slams shut behind him. Across the road Isabel drops Swayd’s empty coat. You take a cab back to the Barracuda with the tube between you.",{Loyalty:1}),
        pick("Make him tell Tony you’re dead. Let him go.","reckoning","Tony answers on the first ring. “Bring me the tube.” You hear a roomful of guns being cocked. You borrow Junior’s jacket and carry the tube up the back stairs at the Barracuda.",{Leverage:1})),
      reckoning:scene("Ten thousand nights","New York · The darkened Barracuda",{width:477, height:293, alt:"Armed men in the dark"},
        "Tony turns on one lamp. His men line the walls. “With that picture in my safe, your grandfather and I can finally talk as equals.”|Isabel slowly takes off her earrings. You know Pietro’s punishment for betrayal. Each sundown, for ten thousand nights, someone comes to open the wounds again.|One man between you and the alley has started counting on his fingers.",
        pick("Describe the first night. Give the men a minute to leave.","price","Tony runs out of men before you run out of minutes. Behind you the Barracuda goes up in flames."),
        pick("Put the choice to the staff. Ask them to walk out together.","price","Jial takes the barman’s hand. One by one the others follow her into the alley. Tony is still calling their names.",{Loyalty:1},{Loyalty:4}),
        pick("Swap the tube for Tony’s signed orders and keep the canvas.","copy","He signs without opening the tube. Inside is a roll of drinks menus.",{},{Leverage:4}),
        favour("Signal Jial to bring the orders from the safe to the alley.","copy","Three taps at the service door. You crack it just wide enough to take the papers. “Your signature, Tony. Shall I read this to your men?” When he reaches for the orders, Isabel slips through the door with the painting. You follow her into the rain.",{},{"Loyalty":3,"Leverage":2})),
      price:scene("The commission","Venice · The private gallery",{width:277, height:336, alt:"Pietro turns away in the gallery"},
        "“Fear won,” Isabel says as you hang the picture. “They ran.”|“If they’d loved him they’d have stayed.”|Pietro corrects the angle of the frame. He commissioned the painting. He had Rosselli killed and the suicide arranged. Even the rumours that drove up the bidding were his. A test for Tony, a test for Isabel. For you, a lesson in what it costs to disappoint him.|The telephone rings. It’s Sister Ursula. Jane has packed again.",
        pick("Go to Milan and give Jane your word.","word","You leave your grandfather standing on the ladder."),
        pick("Call in every favour. Take the shelter off the family books.","deed","By morning the convent owns the freehold outright.",{},{Loyalty:4}),
        pick("Help Isabel take the painting back.","copy","The gallery guard lets you out by the canal.",{},{Loyalty:3,Leverage:3})),
      word:scene("The fourth address","Milan · The dormitory",{width:427, height:453, alt:"Madeleine and Jane embrace"},
        "Jane is sitting on a shut suitcase. “If I like it here, that’s when they come.”|You sit beside her. “You and Christopher can stay here as long as you like. You have my word.”|“Even when I’m big?”|“Especially then.”|She gets the toothbrush out. This time she wants a pen."),
      deed:scene("In perpetuity","Milan · The convent gate",{width:462, height:451, alt:"Madeleine in the cold blue light of the dormitory"},
        "Ursula reads the deed twice. “Madeleine, you’ve left us responsible for the roof.”|“I’ll come on Saturday.”|Jane opens the upstairs window to shout that Christopher has lost a tooth. She’s wearing your old shirt. It’s speckled with whitewash."),
      copy:scene("The missing man","Paris · A rented studio",{width:750, height:417, alt:"Rosselli’s canvas on display"},
        "On the back of the linen, under a strip of glue, you find Pietro’s commission and the date he paid to have the painter silenced. Isabel photographs both. She posts the photographs to every branch of the family.|Then she props Draco’s picture on a chair by the window. “Would you mind leaving us alone for a little while?”")
    }
  };

  const isabel = {
    favour:{name:"Boatman", first:"door", last:"roof", hint:"Sail past the guards now, or keep a crossing for the ashes."},
    id:"isabel", name:"Isabel", subtitle:"The Road Back",
    date:"Summer 2003", published:"January 2003", location:"Beijing",
    by:"Jason Henderson · Art by Steve Ellis · Greytone by Wally Lowe",
    blurb:"Find a palace that moves between footsteps. Your guide is a ghost under orders to drown you.",
    role:"Isabel Giovanni", cover:{width:650, height:326, alt:"Isabel before an enormous green moon"},
    coverBy:"Dennis Calero",
    tracks:["Pattern","Trust"],
    advice:"Count the intervals to find a way out. Earn Heng’s trust to let her choose where to go. Aim for four of each before the crossing. A wrong answer can cost progress.",
    scenes:{
      start:scene("The fifth day","Beijing · Dragon Boat Festival",{width:606, height:216, alt:"A carved river dragon at the festival"},
        "A brush touches the eye of the dragon on the prow. The drums start. The crowd surges forward and five seconds go missing. Long enough to take a mouthful of blood and lower the man gently onto the steps.|Your travelling companion, Nicholas Pope, is counting the beats on his fingers. You brought him from Boston because he can do things with numbers that you can only do with the dead.|An old man bows. Behind him a drowned girl wrings out the end of one long sleeve. Nobody makes room for her.",
        pick("Introduce Nicholas to the girl first.","river","“Heng,” she says. The old man looks straight through her.",{Trust:1}),
        pick("Ask the old man why the drums skipped.","river","“You heard it too?” He makes a note beside your name.",{Pattern:1})),
      river:scene("Three emperors","Beijing · The river steps",{width:283, height:318, alt:"Sung Li behind round glasses"},
        "Sung Li, mathematician to three emperors, has come on behalf of Ancestor Ch’ang. His court of Kuei-jin, the hungry dead of this city, needs a door opened before the Festival of Ghosts.|The door leads to Quinggong, the Tottering Palace. Its king ate dragons. The gods sent a flood after him. The palace still moves, just out of step with the world.|Sung pours a handful of confetti into Nicholas’s palms. Each scrap carries a single number.",
        pick("Send Nicholas down to the drummers with Heng.","count","You wave them off. A red scrap sticks to the wet stone."),
        pick("Take the court’s invitation to watch the sunrise.","dawn","You leave Nicholas the confetti. Sung offers you the seat nearest the shutters.")),
      dawn:scene("The road back","Beijing · The shuttered court · Sunrise near",{width:492, height:372, alt:"The court under a tiered roof"},
        "A thread of grey appears beneath the shutters. The Kuei-jin keep talking. These dead have already been through hell. Some hope to live again, to be born into a new family. For a Western vampire like you, there’s no such road back.|“What can a dead king offer you that another life cannot?”|Sung tips a spoonful of earth into a bowl of water. The earth swells until the china cracks.",
        pick("Learn the name of the living earth.","count","“Shirang. Enough to dam the flood.” You scrape a grain into an envelope before retreating underground.",{Pattern:1}),
        pick("Ask whether a ghost could take that road.","count","“Her ashes would have to come with her.” Behind the screen a wet footprint dries.",{Trust:1})),
      count:scene("A missed beat","Nicholas · The river steps · Next evening",{width:203, height:219, alt:"Nicholas working out the pattern"},
        "You’re Nicholas Pope. At Harvard your mother kept all the books you filled with numbers. Isabel just wants the answers.|Five beats to a stroke. Seven boats to a heat. The flags change, the cadence shifts. On strokes 1, 74 and 147 the same red scrap of paper rises from the paving stones and lands in your hand.|Heng comes up behind you. “When should I catch it?”",
        pick("On stroke 220.","stone","At 220 her fingers close on the scrap. For one beat you can feel her hand inside yours.",{Pattern:2}),
        pick("On stroke 221.","stone","You count the first stroke twice. At 221 the stone is bare. Heng sets the scrap on your sleeve.",{Pattern:-1}),
        pick("Give her the drumstick and follow her lead.","stone","She catches it on 220 and takes a bow. You clap until she laughs.",{Trust:1})),
      stone:scene("Half the distance","Nicholas · A footbridge",{width:651, height:300, alt:"Two pairs of feet dangling together above the drop"},
        "You throw a pebble. Before it can reach the water it has to fall half the distance. Then half the distance left. An infinity of little journeys. Heng reaches into one and takes the pebble away.|“Where did you put it?”|“Where the king put his house.” She sits on the rail. “You can get quite a lot into the space between things.”|When you lean over the side you see a face beneath the surface. It has your eyes.",
        pick("Ask Heng what happened in this river.","mother","She gets down off the rail and asks you to walk with her."),
        pick("Measure the gap before the reflection moves.","hunter","Your reflection turns its head five heartbeats after you do. You write the figure on your cuff.",{Pattern:1})),
      mother:scene("The book","Nicholas · Under the willows",{width:671, height:274, alt:"Heng lowering her eyes"},
        "“Twenty-one. My mother was on the bank. She looked right at me.” Heng folds a willow leaf down its spine. “She didn’t put her hand out.”|The Queen of Pestilence keeps Heng’s ashes in hell and sends her back to bring other people into the water.|“Sometimes I dream I’m a little girl with a book. I think it’s my book. I’ve never owned one.”",
        pick("Tear the figures out of your notebook. Give her the rest.","hunter","She turns to the first clean page. In the top corner she writes her name.",{Trust:2}),
        pick("Ask her to draw the queen’s chamber.","hunter","Under an enormous clam she draws a tiny jar, then a dragon curled round it.",{Pattern:1})),
      hunter:scene("A mouthful of feathers","Isabel · The courtyard",{width:367, height:387, alt:"The demon hunter with his sword"},
        "You’re Isabel again. One drop from the sacrificed bird reaches the last character in the circle. Zhong Kui, hunter of demons, arrives wiping feathers from his lips. A loop of your blood holds his ankle.|“What will open the palace?”|“Offer what the king loved best.” He grins. “He kept dragons in his kitchens. When the meat ran out he had the cooks boil the bones while the dragons watched.”",
        pick("“Cruelty. He loved making them watch.”","door","The hunter bows. His finger traces a street near Tiananmen Square in the dust.",{Pattern:1}),
        pick("“Dragon flesh.” Tighten the binding.","door","“And this?” He points to the cutting loop. “What do you call what you’re doing now?” You release him a little late.",{Pattern:-1}),
        pick("Undo the binding and ask what becomes of Heng.","door","“They’ll give the king his cruelty. They’ll make the boy give her up.”",{Trust:1})),
      door:scene("Order number seventy-three","Nicholas · Near Tiananmen Square",{width:183, height:242, alt:"A poster at the restaurant"},
        "You’re Nicholas. There’s a fast-food restaurant where the two sets of figures meet. On every seventy-third order a door opens behind the fryers. Through it you see a flooded hall and a bank of earth rising out of the water like bread.|Sung calls the earth Shirang. The dragon Kun stole it to hold back a flood. To get it out, the court needs an act of cruelty.|A guard holds Heng’s head over the sink. Sung puts your hand on the back of her neck.|In the steel of the sink you see a boatman lift an oar. A red thread runs from his wrist to Isabel’s finger in the reflection. “He owes me one crossing,” she says. “The Queen of Pestilence keeps Heng’s ashes under her bed. I can send you in. Or I can save the fare to bring the ashes home.”",
        pick("Pull her free and count the guard’s pulse.","blood","There are two more guards between you and the back door."),
        pick("Wait for the next order and take Heng through the gap.","jade","For half a second you can smell hot oil and the deep sea together.",{},{Pattern:3}),
        pick("Tell Heng to do what she came here to do.","under","She closes her hand on your collar. The water in the sink rises to meet you.",{},{Trust:3}),
        favour("Let Heng steer the boat straight to the queen.","shell","You catch the guard’s wrist in both hands. Heng pulls you through the reflection. She knows every turn of the flooded passage. At the last bend you count the strokes it takes for the boatman’s oar to touch bottom twice. Heng helps you ashore and slips her jade necklace over your head. The red thread parts.",{"Trust":1,"Pattern":1},{"Trust":2,"Pattern":1})),
      blood:scene("Three times three","Nicholas · The service exit · Sunrise near",{width:427, height:428, alt:"A fanged guardian lunges"},
        "Nine pints in a man. Three guards, each standing a yard from the next. You can make the blood in the first one move. What you can’t do is put it back.|Heng takes your wrist. “There’s a bolt on the outside of that door. I can reach through.”",
        pick("Give her the three seconds she needs.","jade","The first blow costs you two teeth. The second hits the door as it swings shut.",{Trust:1}),
        pick("Rupture the first guard’s veins. Run in the confusion.","jade","The other two go down in a slick of blood. Heng won’t take your hand.",{Trust:-1,Pattern:1})),
      under:scene("The deep end","Nicholas · Beneath the restaurant",{width:606, height:464, alt:"Nicholas and Heng suspended in the dark"},
        "“I was supposed to kill you,” she says. “I tried, on the bridge.”|In the water she’s solid. Her hands are warm. You’ve spent years remembering to breathe in front of people and it takes some effort to stop.|A green stone at her throat lights up. Far below it you see another green light answering.",
        pick("Ask her to take you to the ashes.","shell","She loops her jade necklace over both your heads. The two lights meet.",{Trust:1}),
        pick("Find the interval between the two flashes.","shell","The light takes the same route as the falling stone. You follow it down.",{Pattern:1})),
      jade:scene("A green thread","Nicholas · Behind the shutters",{width:272, height:404, alt:"Nicholas and Heng with the jade"},
        "Heng admits what the queen sent her to do. “Every time you looked down into the river I was meant to pull.”|“Why didn’t you?”|She evades the question by trying to fasten her jade necklace round your neck. Her fingers keep passing through the clasp. Her ashes are all that bind her to the Queen of Pestilence. This piece of jade could bind you to her instead.",
        pick("Help her with the clasp. Go with her.","shell","The room dwindles to a bright green bead and slips through the hole in the jade.",{Trust:1}),
        pick("Mark the way back in numbers on the stone.","shell","You scratch the intervals into the jade with a tooth and fasten it yourself.",{Pattern:1})),
      shell:scene("The queen’s bed","Nicholas · Hell of Pestilence · Outside time",{width:253, height:338, alt:"The dragon guarding the ashes"},
        "Centuries may have passed since you came through. A blister on your thumb still hasn’t broken.|The queen sleeps between the valves of a giant clam. Under it is a little urn. A dragon guards the hinge. Thirty-five pints of blood pass through its heart. Three and five make eight. Power. Duty.|“Who told you to guard the jar?” you whisper. One eyelid lifts.",
        pick("Convince it the order was to guard the queen.","roof","The dragon turns to face the door. You slip the ashes out from under its tail.",{},{Pattern:4}),
        pick("Let Heng name herself and claim her remains.","roof","The dragon asks her mother’s name. Heng tells it. The great head moves aside.",{},{Trust:4}),
        pick("Wedge the shell with the jade and snatch the urn.","roof","The jade shatters. You have to follow the smell of frying oil home.",{Pattern:-1,Trust:-1})),
      roof:scene("Air express","Nicholas · Beijing rooftops · Sunrise near",{width:656, height:616, alt:"A rooftop pursuit through Beijing"},
        "The restaurant is still serving order seventy-three. You make it three roofs before you hear claws on the tiles. Isabel vaults the parapet and cuts the thing loose from your back. It falls seven storeys without a sound.|Below you, a courier is emptying a collection box. Isabel pushes an empty mailing tube into your hand. There’s an address on it in the looping hand you recognise from Isabel’s letters. Highborne Cemetery, Boston.|“Quickly,” Isabel says. “They’ll search us at the airport.”",
        pick("Seal the urn inside and drop the tube to the courier.","project","He signs for it on his own knee. Isabel watches the van all the way to the corner."),
        pick("Calculate a passage for the ashes without a courier.","return","You step between two strokes of the drum. For once you let Heng decide when to step out.",{},{Trust:4,Pattern:4}),
        pick("Ask Heng where she wants the parcel sent.","book","She whispers a different address. You turn the label over.",{},{Trust:6}),
        favour("Call the boatman. Let Heng choose the other bank.","return","The boat noses up against the tiles. Heng whispers a destination in the boatman’s ear. You count him into the gap between beats. As the red thread snaps, the oar rasps against a row of books.",{},{"Trust":3,"Pattern":3})),
      project:scene("Project Heng","Isabel · In flight · Over the Pacific · Night",{width:432, height:175, alt:"Isabel’s Project Heng folder"},
        "You’re Isabel. Nicholas sleeps under an airline blanket. The court will look for the stolen earth in your luggage. Let them.|You put a photograph of the young mathematician beside a photograph of the drowned woman in the file. The difficult part was getting them to meet. After that he found his own way into hell, and even arranged the shipping.|In Boston your students of necromancy are waiting at the cemetery. You underline the first question on their worksheet. How did she stop the stone?"),
      return:scene("A new remainder","Nicholas · Boston · Sun down",{width:362, height:232, alt:"The plane silhouetted against the open sky"},
        "A library clock ticks. You’re standing in the stacks at Harvard, a handful of grey dust trickling down your shirt. Somewhere a little girl asks a librarian where the books about dragons are.|You get a postcard from Isabel a month later. Both sides are covered with figures. For the first time since you’ve known her she’s made a mistake. She’s counted Heng twice."),
      book:scene("Return to sender","Nicholas · Beijing · The next night",{width:248, height:327, alt:"Heng looks up"},
        "Heng’s mother opens the parcel on the river steps. For a long time she sits with her hand inside the urn.|“I thought if I went in after her we’d both drown,” she says to the water.|A wet hand comes up through the stone. This time the old woman takes it.")
    }
  };

  const lucita = {
    favour:{name:"Cab driver", first:"alley", last:"bite", hint:"Follow both leads tonight, or keep the cab on call for Sunday."},
    id:"lucita", name:"Lucita", subtitle:"The Succubus Club",
    date:"Autumn 2003", published:"September 2003", location:"Chicago",
    by:"Bryan Edwards & Mike Reynolds · Pencils by Chris Marrinan · Inks by Keith Williams · Greytone by Corey Greene",
    blurb:"Deliver a pack of werewolves alive by midnight. Try to keep one mortal woman out of the bargain.",
    role:"Lucita de Aragón", cover:{width:680, height:333, alt:"Lucita outside a taxi in Chicago"},
    coverBy:"Eddy Newell",
    tracks:["Hunt","Candour"],
    advice:"A clean hunt earns control of the club’s cages. Tell Mariko the truth to learn what she wants. Four in both can save a life. Some shortcuts cost you the pack’s trail.",
    scenes:{
      start:scene("Level four","Wednesday, 10.45 pm · Chicago · Parking garage",{width:935, height:216, alt:"A werewolf bears down on Lucita between parked cars"},
        "In the polished flank of a parked car you see a man drop to all fours. By the time he reaches the next car he’s too big to pass between them.|You’re Lucita de Aragón, of Clan Lasombra. When you reach for the dark beneath a sedan, it reaches back. A rope of shadow catches the first werewolf across the ribs. You hear something go.|“Josh!” The pack leader, Daniel, abandons the chase to lift his friend. Daniel bundles Josh into a car. You let them go. Sennuwy, the vampire who runs the Succubus Club, is paying you to deliver the whole pack alive by midnight on Sunday. You need Daniel to lead you to the others.",
        pick("Follow Daniel’s car to the emergency clinic.","clinic","You follow his tail lights down four ramps and across town. Daniel gets Josh through the clinic doors, then heads out to move the car. You slip through the ambulance entrance.",{Hunt:1}),
        pick("Leave a number for Daniel on the windscreen.","call","Before Daniel gets behind the wheel, you tuck your card under his wiper. On the back you’ve written, “Call me about Josh.” Forty-five minutes later, parked under the streetlights on Lower Wacker, you get a call.")),
      clinic:scene("Visiting hours","Wednesday, 11.30 pm · Emergency clinic",{width:845, height:282, alt:"Lucita leaning over a hospital bed"},
        "A curtain on plastic rings separates Josh from a cop with a broken thumb. Josh is back in human shape. A little silver syringe lies in the hollow of your palm.|There’s a necklace on the bedside cabinet. You saw Daniel wrap it round Josh’s hand before he went out. Josh catches you looking. “He gave it to me the night I joined the pack.”",
        pick("Sedate Josh. Take the necklace as bait.","contract","Josh’s eyes close as you empty the syringe. You pocket the necklace and sign a false transfer order. Once the club’s van has Josh, you call Sennuwy. She wants to hear your plan in person tomorrow night.",{Hunt:1}),
        pick("Tell Josh who hired you. Ask him to get Daniel out of town.","contract","“Daniel won’t leave without me.” Josh presses the necklace into your hand. “Show him this. He’ll listen.” You leave Josh in the care of the night nurse. Tomorrow you’ll have to explain the empty van to Sennuwy.",{Candour:1})),
      call:scene("A voice from the payphone","Wednesday, 11.30 pm · Lower Wacker Drive",{width:242, height:411, alt:"A member of the pack by a car"},
        "“Name your price,” Daniel says when you answer. Every few seconds a train drowns him out. You know the station and the only working payphone on the platform.|“For what?”|“For leaving the boy in that hospital alone.”",
        pick("Trade the boy’s safety for a meeting with the pack.","contract","“Leave Josh alone and I’ll bring the others. Saturday at ten, behind the club.” You promise. You ask Sennuwy for a meeting on Thursday. You’ll have to sell her on a pack one wolf short.",{Hunt:1}),
        pick("Tell him there’s a bounty on every one of them.","contract","“Who’s paying?” You give him the name of the club and tell him to get his people out of Chicago. When you hang up, there’s a message from Sennuwy asking for a progress report tomorrow night.",{Candour:1})),
      contract:scene("Guest list","Thursday night · The Succubus Club",{width:542, height:419, alt:"The proprietor at her desk"},
        past => [
          past.clinic===0 ? "You lay Josh’s necklace on Sennuwy’s desk. “Daniel will come for this. Have your men ready behind the club on Saturday.”" :
          past.clinic===1 ? "“You let him go?” Sennuwy asks. You show her the necklace. “If I’d taken him, Daniel would have come here shooting. Give me until Saturday to bring him in.”" :
          past.call===0 ? "“Josh stays in hospital,” you tell Sennuwy. “That was the price of getting Daniel here on Saturday.” She crosses one name off the list. “It comes out of your fee.”" :
          "Sennuwy turns her security monitor towards you. Daniel is outside, photographing the loading bay. “Someone told him where to find me.” You keep your eyes on the screen. He’s chosen to fight.",
          "She unrolls a seating plan. Ten years ago, werewolves and the Sabbat tore through Chicago. The Succubus Club went down with them. On Sunday the vampires of the city will be invited back for a private reckoning.",
          "“The cages go under the stage. I want the wolves breathing when the curtain goes up.” She puts a key on the plan.",
          "Your pager vibrates. Mariko, the mortal who manages your investments, has finally agreed to meet you in person. Dinner tomorrow at Azteka’s. You’ve spent years wondering what you’d say to her."
        ].join("|"),
        pick("Inspect the cages before you accept the key.","dinner","You try the key in every lock. It opens them all. On Friday evening you have a copy cut, then take a cab to Azteka’s. You recognise Mariko by the red pencil tucked behind her ear.",{Hunt:1}),
        pick("Call Mariko and tell her your work could put her at risk.","dinner","“I’ve seen your portfolio,” she says. “Explain the dangerous part over dinner.” On Friday she’s waiting at Azteka’s with two glasses of water and a folder with your name on it.",{Candour:1})),
      dinner:scene("A bad investment","Friday, 8.30 pm · Azteka’s",{width:377, height:453, alt:"Lucita arrives at the restaurant"},
        "Mariko puts a red line through a column of figures. “You told me never to buy a company that depends on one person. Then you put me in charge of everything.”|You’ve been listening to her voice on the telephone for years. In person you notice how she waits out a silence. You have to stop yourself counting the beats at her throat.|You meant to ask her to dance at the club on Sunday, before the private party. Now you’re thinking about a second invitation. In all your centuries you’ve never made a childe. How do you ask someone if she’d like to be a vampire?",
        pick("Let her see the date on your first account.","account","You slide the oldest deposit slip across the table. Mariko checks the date, then the signature. She holds it up to the candle to look for a watermark."),
        pick("Close the folder. Ask her to go dancing on Sunday.","alley","“One dance. Then you tell me what you do for a living.” She writes her number on the bill. Outside, a man from Daniel’s pack watches you put her in a cab.",{Hunt:1})),
      account:scene("Compound interest","Friday · Over dessert at Azteka’s",{width:333, height:393, alt:"Mariko checks a file"},
        "“Either you’re the fourth woman in your family to sign her name that way or you were making deposits before my grandmother was born.”|“Which would worry you more?”|“The first. Have you any idea how much work a succession like that makes for me?”|You ask if she’ll come dancing with you on Sunday. “Only if you tell me how old you are.” When she laughs you let her see your teeth. She stops laughing.",
        pick("Tell her what you are. Give her the weekend to decide about the dance.","alley","“I’m a vampire, Mariko.” She folds the slip into a neat square. “I’ll call on Sunday. Don’t call me first.” You wait at the kerb until her taxi turns the corner.",{Candour:2}),
        pick("Say you’ll explain on Sunday. Get her a cab home.","alley","“Sunday, then. One dance and a straight answer.” You walk her to the taxi and take down the number of the car that follows it.",{Hunt:1})),
      alley:scene("The second car","Saturday, 10 pm · Behind the Succubus Club",{width:935, height:258, alt:"Lucita faces a charging werewolf"},
        past => [
          past.clinic===0 ? "On Saturday you send Daniel the necklace in a matchbox. Inside the lid you write, “Come for Josh. Club loading bay. Ten tonight.” At ten, headlights sweep across the loading bay." :
          past.clinic===1 ? "On Saturday you call Daniel and offer to return Josh’s necklace. At ten he pulls up beside the loading bay. You pass it through his window. “Josh said you’d listen,” you tell him. “Take him and go.” Daniel looks up at the windows. He’s spotted Sennuwy’s men." :
          past.call===0 ? "You’re at the loading bay a minute early for your meeting. “You kept your word about Josh,” Daniel says, stepping out of the first car. “Now let’s see who’s hiding in that van.”" :
          "On Saturday the doorman calls. Daniel’s back with the pack. By the time you get to the loading bay they’ve cut the phone line and blocked both ends of the alley.",
          "Daniel whistles. A generator sputters to life and work lights blaze down the alley. The pack know what a Lasombra can do in the dark. Your shadow shrinks to a puddle under your shoes.",
          "A second car pulls up behind Daniel’s. You know the driver. Chloe, a young vampire whose sire, Tyler, is upstairs with Sennuwy. A strip of photographs swings from Chloe’s mirror. In all four, she’s cheek to cheek with Mariko.",
          "The cab at the kerb flashes its lights twice. The cabbie owes you a favour for getting his brother off Sennuwy’s payroll. He’ll follow one car for you, or stay on call tomorrow night."
        ].join("|"),
        pick("Put a bullet through the fuel line. Take the pack in the dark.","dance","The generator coughs out. Your shadows pin the wolves while the club’s men drag them inside. Daniel gets away. Before dawn you have Sennuwy’s gunman put a box of blanks aside. Daniel will come back for his pack.",{Hunt:2}),
        pick("Kill the lights at the switch. Follow Chloe.","friend","In the dark the club’s men net several wolves. Daniel gets away while you follow Chloe’s tail lights to Mariko’s street. She parks by a payphone. A second pair of footsteps stops just behind her.",{Hunt:-1}),
        favour("Send the cab after Chloe while you take the pack.","dance","You point to Chloe’s car and shoot out the generator. Your shadows pin the wolves until the club’s men arrive. Daniel escapes, but the rest go into the cages. The driver calls from Mariko’s street. He heard Tyler forbid Chloe to turn her. You leave a warning on Mariko’s answering machine. Before dawn you arrange for the club’s gunman to have blanks ready when Daniel comes back.",{"Hunt":1,"Candour":1},{"Hunt":1,"Candour":1})),
      friend:scene("The extension","Saturday, 10.30 pm · Outside Mariko’s building",{width:303, height:364, alt:"Chloe on a payphone"},
        "Chloe dials. Through Mariko’s open window you hear the answering machine take the call. “I thought Sundays were ours.” A click as Mariko picks up.|“One night, Chloe. You’ve cancelled on me every sunny afternoon since I’ve known you.”|Tyler steps out of the doorway behind Chloe and takes the receiver from her. “You do not have my leave to turn that girl.”",
        pick("Leave Mariko a warning about Chloe.","dance","You leave a message warning Mariko that Chloe means to turn her. When Mariko calls on Sunday she asks, “Can I trust you?” You tell her to pick a public place. “Your club,” she says. “In front of everybody.”",{Candour:2}),
        pick("Ask Tyler to keep her childe away from the club.","dance","Tyler calls the doormen herself and gives them Chloe’s description. On Sunday Mariko rings to confirm your date. You arrange to meet under the mirror ball, well before Sennuwy’s guests arrive.",{Hunt:1})),
      dance:scene("One slow number","Sunday, 11 pm · The Succubus Club",{width:596, height:625, alt:"Two women at the club"},
        past => [
          past.alley===2 ? "On Sunday Mariko asks to meet you in public. Under the mirror ball she tells you she’s known Chloe since school. “She said she could keep us both young. Is that what you meant by turning me?”" : past.alley===0 ? "On Sunday evening Mariko calls. “Does that offer of a dance still stand?” You give her the club’s address. At eleven you find her under the mirror ball. You ask about the photographs. “Chloe’s my best friend. Why?”" : past.friend===0 ? "Under the mirror ball Mariko offers you her hand. “I came because I want to hear this from you. What would Chloe have to do to turn me?”" : "Mariko’s waiting under the mirror ball. “Chloe tried to come with me,” she says. “What did she do to get herself barred?”",
          "The dance floor is still open to the public. Behind the velvet rope, Sennuwy’s men are setting up for midnight. Mariko kicks off her shoes and tucks them under your chair.",
          past.alley===2 ? "“Yes. It would kill you first.” Mariko takes her hand out of yours. “And you? Is that why you asked me here?” “I’m a vampire too, Mariko. I wanted to know if you’d ever ask me to do it.”" : past.account===0 ? "Her cheek brushes yours. “Chloe’s skin feels just like yours. Is she a vampire too?” You nod. Mariko misses a step." : "Her cheek brushes yours. “You’re cold. Chloe’s cold too.” You owe her a straight answer. “We’re both vampires, Mariko.”",
          "At the far end of the floor a tall man in a borrowed dinner jacket lifts his lapel just enough to show you a gun. Daniel has come for the prisoners."
        ].join("|"),
        pick("Take Mariko somewhere quiet. Tell her what an Embrace costs.","terms","You signal the bouncer to keep Daniel on the public side of the rope. Mariko carries her shoes upstairs. “Start with what happens to me,” she says.",{Candour:1}),
        pick("Have her driven home. Set a trap in the empty ballroom.","blanks","You give Mariko her shoes and put her in the club car. When the driver calls from her lobby to say she’s safely upstairs, you send word to Daniel that you’ll meet him in the ballroom.",{Hunt:1})),
      terms:scene("Her conditions","Sunday · Above the dance floor",{width:208, height:270, alt:"Mariko on the mezzanine"},
        "“It’s called the Embrace. I’d have to drain you. You’d die. Then I’d give you some of my blood. You’d wake hungry and you’d never see the sun again.”|Mariko waits a long time. “If I say no, will you still come to dinner on Friday?”|You think of your sire, Monçada. You can’t remember him ever asking you anything he didn’t already know the answer to.",
        pick("“Yes. Friday, eight-thirty. And I’ll ask again before I do anything.”","blanks","“Good. I want to be awake when I answer.” You see her into a taxi and ask her to ring when she’s home. Downstairs, Daniel’s demanding to see his pack. You tell the bouncer to send him to the ballroom.",{Candour:1}),
        pick("Admit you don’t know. Have the driver take her home.","blanks","“Thank you for telling me.” On her way to the car she points out Daniel’s lookout at the bar. You lean over his shoulder. “Tell Daniel he can have his friends back. Ballroom. Come alone.”",{Hunt:1})),
      blanks:scene("A convincing death","Sunday, 11.35 pm · The club’s private ballroom",{width:333, height:320, alt:"Daniel with his weapon drawn"},
        past => [
          "The ballroom is empty except for you and Sennuwy’s gunman. “When Daniel comes in,” you tell him, “aim at me. Let him see me fall.” He shows you the blanks in his revolver.",
          "Daniel kicks the doors in. Three shots. Your body hits the boards. He steps over you to reach the cage lift. You drive the stun gun into his side. He falls beside you.",
          "As the guards buckle Daniel into the last cage, your phone rings. Mariko’s number. A cup breaks. You hear Mariko gasp, “Chloe, get off me.” Then the line goes dead.",
          (past.contract===0 ? "You’ve still got the duplicate key." : "The guard leaves the key in the lock.")+" Daniel, coming round, hears you give the driver Mariko’s address. “My sister lives there. I know a quicker way in.”"
        ].join("|"),
        pick("Leave the fee. Go straight to the apartment.","bite","You leave Sennuwy holding your pay envelope and run the three blocks to Mariko’s building. The doorman points upstairs. On the third floor you find her door standing open.",{Candour:1}),
        pick("Collect payment and get the override for the lift.","bite","Sennuwy signs for Daniel and hands you the envelope and the lift override. By the time you reach Mariko’s building, the doorman has already heard the scream. You run up to the third floor.",{Hunt:1}),
        pick("Open the cages and take Daniel with you to stop Chloe.","rescue","You unlock the cages. Daniel sends the pack out through the loading bay and leads you across the adjoining roofs. He rings his sister on the way. “She’s a nurse. She’ll meet us on the stairs.”",{},{Hunt:4,Candour:4})),
      bite:scene("The broken cup","Sunday, 11.45 pm · Mariko’s apartment",{width:462, height:512, alt:"Lucita bending over Mariko on the sofa"},
        "Chloe looks up from the sofa with Mariko’s blood on her mouth. Before you can reach her she’s out of the window and down the fire escape. You hear her on her phone. “Tyler, I’ve done something awful.”|Mariko is still breathing. Chloe drained her but ran before giving her blood in return. You carry Mariko to bed and press a towel to the wound.|There’s a photograph of Mariko’s father by the telephone. You reach to turn it face down. Your sire, Monçada, used to do that to your pictures.|Your phone buzzes. A message from Tyler. “I’ve brought Chloe to the stage door. Come and get her.” The neighbour knocks to ask about the noise.",
        pick("Keep pressure on the wound and call an ambulance.","medic","The dispatcher has you count Mariko’s breaths aloud until the paramedics take over. You ride beside her to County. The operating theatre doors swing shut between you.",{},{Candour:4}),
        pick("Get the neighbour to stay with her. Go back for Chloe.","curtain","The neighbour takes over the towel and calls an ambulance. You hear her give the address before you leave. You run back to the club and find Tyler holding Chloe by the stage door."),
        favour("Call the cabbie to clear the stairs for the paramedics. Stay with Mariko.","medic","You give him the address. “Call an ambulance and get the crew up here. Third floor.” He wedges the street door open and meets the crew at the kerb. You keep both hands on the towel until someone kneels beside you. At County you wait outside the theatre.",{},{"Hunt":2,"Candour":2})),
      curtain:scene("Sunday, 11.58 pm","Sunday · The Succubus Club",{width:227, height:327, alt:"The hostess addresses her guests"},
        past => [
          "The curtain rises on cages. Sennuwy raises a glass to the dead of 1993 and hands her guests the keys. The first scream cuts through the applause.",
          "Tyler pushes Chloe towards you. “I warned her. Whatever you do now is between the two of you.”",
          "“She asked me to stay,” Chloe says. “She didn’t want to be alone.”",
          (past.blanks===1 ? "Your thumb finds the lift override in your pocket." : "The stagehand leaves the lift controls to join the crowd.")+" Daniel catches your eye through the bars. “One of mine’s out. He followed you to the girl’s flat. Let us go and I’ll call him off.”"
        ].join("|"),
        pick("Take Chloe back to see what she’s done.","wolf","You drag Chloe out past the doorman and back up Mariko’s street. The neighbour runs past you on the stairs. From the third floor comes the sound of claws scoring the door."),
        pick("Drop the cage lift below the stage. Offer Daniel a truce.","medic","You lower the cages out of sight and open the service gate. Daniel calls off the wolf outside Mariko’s door. You leave Chloe with Tyler and get back in time to ride with Mariko to County. They take her straight into surgery.",{},{Hunt:5})),
      wolf:scene("The last wolf","Monday, just after midnight · Mariko’s apartment",{width:462, height:296, alt:"A shadow in the shattered window"},
        "You chase the wolf down the landing and slam the door behind you. Outside, a siren is getting closer. You make Chloe look at the bed. When she turns on you, the dark closes round her throat. By the time it opens there’s only ash on the carpet.|The wolf doubles back and splinters the door. You drive it back through the window, but a sweep of its claws has opened Mariko’s side.|Mariko’s pulse is fading. You bite your wrist. To make her a vampire, you’d have to take the last of her blood and give her yours. Monçada made that decision for you once.",
        pick("Close your hand over the wound in your wrist.","shadow","You cover the bite in your wrist and press both hands to Mariko’s side. When the paramedics burst in you move aside to give them room."),
        pick("Keep her awake long enough to ask her yourself.","ask","You kneel beside the bed and say her name the way you did on the telephone. Her eyes open. “I can give you my blood,” you tell her. “But you have to choose now.”",{},{Candour:3})),
      ask:scene("One more Friday","Monday · Beside Mariko’s bed",{width:323, height:528, alt:"Lucita looks down at Mariko"},
        "“Is this the part where I die?”|You tell her yes. She asks you to put the choice in plain words. You tell her what your blood would do. She listens with her eyes shut.|“I want another Friday. I know what I’m asking for, Lucita. Do you?”",
        pick("Give her your blood. Stay for the waking.","childe","Mariko draws your wrist to her lips. You drink from her throat until her heart stops. For a moment she lies still. Then you feel her swallow."),
        pick("Tell her you can’t do it. Hold her hand.","shadow","“Leave the lamp on,” she says. You hold her hand while the paramedics unpack their bags on the bed.")),
      rescue:scene("Three flights","Sunday, 11.40 pm · Mariko’s building",{width:392, height:512, alt:"The car waiting in the street"},
        "Daniel kicks open the roof door. On the landing he scents blood. You take the last flight down in a single rush. Chloe has Mariko by the hair. Your shadow prises them apart.|Daniel’s sister pushes you both out of the way. “You in the expensive dress. Bring me the phone.”|From the carpet Mariko points at you. “She stays.”",
        pick("Make the call and wait with her.","medic","You call for an ambulance. Daniel and his sister keep Chloe away while you ride with Mariko to County. A nurse shows you where to wait outside the operating theatre.")),
      medic:scene("The visitor’s chair","Later that night · County hospital",{width:278, height:359, alt:"Mariko with the accounts"},
        "The surgeon comes out in his socks. Someone’s walked away with his clogs. He tells you she’s going to live.|On Friday evening at eight-thirty, a nurse brings in two trays. Mariko has ordered for you both. Under the second silver cover is the folder of accounts and a red pencil.|“You’re going to have to start doing some of this yourself,” she says."),
      childe:scene("Opening balance","Monday after sunset · Mariko’s apartment",{width:402, height:297, alt:"Lucita holding Mariko’s face"},
        "You hear the paramedics on the stairs and pull the dark across the bedroom door. They pass within a yard of you. Before sunrise you carry Mariko into the windowless walk-in wardrobe and shut yourself in beside her.|After sunset on Monday she wakes with her hand still round your wrist. The first thing she hears is the man in the flat below cutting himself shaving.|“It hurts,” she says. “How do you stand it?”|You sit up beside her. When you start to tell her how Monçada taught you, she stops you. “I asked how you do it.”"),
      shadow:scene("The empty chair","Monday before dawn · Mariko’s street",{width:318, height:459, alt:"Lucita with her back to the room"},
        "The paramedics work on her for twenty minutes. When they stop, you draw the sheet up over Mariko’s shoulders. It takes two tries to say goodbye.|At the door you pick up the shoes she wore to the dance. Halfway down the block you stop. You go back, set them together on her step and walk on.|The shadows of the railings reach after you, one by one.")
    }
  };

  const beckett = {
    favour:{name:"Museum attendant", first:"alarm", last:"train", hint:"Take the van past the gunmen now, or save the workshop drawings for the station."},
    id:"beckett", name:"Beckett", subtitle:"Nights Remembered",
    date:"World War II & 2002", published:"July 2002", location:"Berlin",
    by:"Mike Reynolds · Art by Greg Scott · Colours by Felix Serrano",
    blurb:"Steal a puzzle box from a Berlin museum. The last time you saw its trail, a hunter was laughing at you under a fallen wall.",
    role:"Beckett", cover:{width:677, height:282, alt:"A white wolf beside a white-haired figure"},
    coverBy:"Guy Davis & Vince Locke",
    tracks:["Research","Mercy"],
    advice:"A hunter’s testimony can be worth more than a relic. Four Mercy can win you a witness. Five Research can help you spot a forgery. Keep something of both for the station.",
    scenes:{
      start:scene("A man in the rain","Berlin · Museum steps",{width:433, height:323, alt:"Beckett in dark glasses under an umbrella"},
        "They’ve put a photograph of your missing puzzle box on the side of a bus.|For half a century you’ve paid dealers, opened graves and endured some perfectly dreadful dinners for a glimpse of it. Tonight, for the price of admission, you can have a good long look. The museum promises lost treasures of the Second World War.|You fold your umbrella. A young man on the steps offers to buy your ticket for twice its value. He’s wearing a carnation in his lapel. You can smell the blood on the pin.",
        pick("Take his money. Follow him in by the staff entrance.","staff","He pays you in old marks. You wonder how long he’s been dead.",{Research:1}),
        pick("Warn the attendant that a vampire is working the queue.","case","“Another one?” She unclips the velvet rope and waves the last school party through.",{Mercy:1})),
      staff:scene("The loan register","Berlin · Receiving hall",{width:626, height:358, alt:"The grand staircase in the museum"},
        "The man with the carnation goes upstairs. A trolley bumps over the threshold behind you. On it, under a wool blanket, is a crate marked for collection at midnight.|The loan register says the box arrived with a coin, a gift from visiting Japanese officials. Two objects. One empty recess in the packing straw.|The porter looks down at your hand in his trolley. “May I help you?”",
        pick("Let him show you how the pieces fit together.","case","He draws the coin edge-on. There’s a notch in the rim, barely the width of a hair.",{Research:1}),
        pick("Tip him to take his tea somewhere off the premises.","case","He pockets the money. “Don’t stand by the doors when the alarm goes.”",{Mercy:1})),
      case:scene("A gift between governments","Berlin · East gallery",{width:335, height:217, alt:"A decorated puzzle box in its glass case"},
        "The painted woman on the box has been facing east for as long as you’ve known her. Tonight she faces west. The coin sits in a slot by her sleeve.|Alexander thought the two together might unlock a passage in the Book of Nod, the fragmentary history of our kind. He was going to explain it to you in Berlin.|On the other side of the glass, a watchman flicks a lighter. For a second the flame is a whole street on fire.",
        pick("Remember the night Alexander missed your appointment.","statue","You can still feel the grit of brick dust between your teeth."),
        pick("Remember the woman you saw fighting in the street.","fire","For years you remembered her by the sound she made pulling the pin from a grenade.")),
      fire:scene("The hunting party","Wartime Berlin · A ruined street",{width:404, height:308, alt:"The hunters carry a wounded companion"},
        "A vampire goes up in flames. A woman staggers out of the smoke carrying a man twice her size. “Marie!” somebody calls. “Leave him!”|She gets his arm over her shoulder and keeps walking. The man’s boot drags a line in the ash. Two others follow with a canvas bag between them.|A tiny brass disc rolls out of the bag. Marie’s busy trying to get her wounded friend down a flight of steps.",
        pick("Kick the disc back into her path and melt into the dark.","statue","She puts her heel on it. For one instant she looks directly at you.",{Mercy:1}),
        pick("Read the edge before she comes back for it.","statue","There’s a nick on one side. Dirt in the groove, bright metal on either side. It turns in a lock.",{Research:1})),
      statue:scene("The rendezvous","Wartime Berlin · The statue",{width:622, height:435, alt:"A patrol in the ruined square"},
        "The monument has lost its head since you arranged to meet beneath it. You decide to allow Alexander a little latitude.|By two in the morning you’ve counted every paving stone twice. A patrol crosses the square. Above the crunch of boots comes a very small sound. Paper scraping stone in the wind.|Alexander used to leave marginal notes in books you hadn’t finished. Often in languages you hadn’t learned.",
        pick("Climb the plinth while the patrol has its back to you.","letter","A round chips the stone beside your thumb. You pocket the paper and drop out of sight.",{Research:1}),
        pick("Draw the patrol away from the families hiding in the cellar first.","letter","You let them chase you for three streets. When you circle back the cellar door is shut.",{Mercy:1})),
      letter:scene("In his own hand","Wartime Berlin · A boarded doorway",{width:582, height:242, alt:"A folded message in Beckett’s hands"},
        "The first line apologises for being late. The last wishes you luck. In between, Alexander says he’s being followed. Hunters have the coin and box in an abandoned bakery near the centre of town. He stayed away to keep his pursuer off their scent.|You read it twice. Alexander has never in his life apologised for anything.|Through a crack in the boards you catch a flash of plum wool, then the glint of a green bottle. You’ve seen Sascha, the vampire who collects other people’s blood, hand those out to servants.",
        pick("Go round the back and meet your shadow.","servant","A woman in a plum-coloured coat takes a bottle from her pocket."),
        pick("Fly to the bakery before your shadow can follow.","bakery","Fingers shorten, ribs draw in. Your coat gives way to wings. Once you’re above the chimneys you can hear every rat in Berlin.",{Research:1})),
      servant:scene("A little green bottle","Wartime Berlin · A courtyard",{width:434, height:262, alt:"A servant in a plum coat reaching for a small bottle"},
        "“Sascha said you’d recognise the scent.”|The cork comes out. Old paper. Clove tobacco. Alexander. What little blood is left of him coats the inside of the glass.|Sascha’s servant smiles. A ghoul will do a great deal for a taste of vampire blood. This one has been promised another bottle in exchange for you.",
        pick("Break the bottle. Leave her alive to carry a warning.","bakery","“Tell Sascha to come in person.” You hear her scraping glass out of the snow long after you’ve taken wing.",{Mercy:1}),
        pick("Take the bottle and make her tell you where she got it.","bakery","She describes a cellar full of instruments. You tuck what’s left of your friend inside your coat and fly.",{Research:1})),
      bakery:scene("The fourth customer","Wartime Berlin · Above the bakery",{width:715, height:662, alt:"A bat flying across the moon"},
        "From the gutter opposite, you count three people entering a bakery that hasn’t sold a loaf in months. Then a fourth. A woman carrying a paper sack, taking extraordinary care to avoid a wire at ankle height.|The uniformed man coming round the corner hasn’t seen it. Neither have the two men behind him.|You have just enough time to take your own shape again.",
        pick("Shout a warning to the men at the corner.","rubble","They drop. A burst of gunfire finds the wire. The whole front of the bakery comes down.",{Mercy:1}),
        pick("Keep your eyes on the woman’s sack.","rubble","The first shot tears it open. Potatoes spill out. Then the blast lifts you clean off the roof.",{Research:1})),
      rubble:scene("Terms of rescue","Wartime Berlin · The bakery · Sunrise near",{width:542, height:465, alt:"A heavy beam above a trapped hunter"},
        "The woman is pinned beneath a section of wall. Someone has sewn the name Marie inside her collar. You get a shoulder under it. She can breathe again, which she uses to call you a monster.|“Beckett,” you suggest.|“I know who you are.”|That’s interesting. So is the fact that she’s trying to reach a knife instead of pulling her legs free. Beyond the roofs the sky is beginning to thin.",
        pick("Lift the wall all the way. Sit down out of reach.","joke","She puts the knife away and offers you the clean end of a handkerchief.",{Mercy:1}),
        pick("Offer to lift it in exchange for the whereabouts of the relics.","joke","“Done.” You toss the bricks aside. She crawls free, shaking with laughter.",{Research:1})),
      joke:scene("Last week","Wartime Berlin · The bakery · Sunrise near",{width:399, height:253, alt:"The hunter and Beckett seated in the rubble"},
        "“Right under your feet,” she says. “Start digging.”|You turn over one brick before she loses her composure. “Sorry. You should have seen your face. We sent them out of Berlin last week.”|The smell of blood rises from her torn coat. You’re hungry. You’re also about six minutes from becoming a streak of soot on the pavement.",
        pick("Leave her in peace. Find cover.","alarm","Her laughter follows you down the cellar steps. Decades later you hear it again in the squeak of a polished shoe.",{Mercy:1}),
        pick("Take enough blood to get underground fast.","alarm","Her pulse stumbles. You leave her breathing. Decades later you still know the taste of her blood.",{Mercy:-1,Research:1})),
      alarm:scene("Glass under glass","Berlin · East gallery",{width:621, height:399, alt:"Beckett opening the glass display"},
        "The watchman snaps his lighter shut. The reflections settle into place. For a moment you see a woman in a plum coat behind you. When you turn, the gallery is empty.|You lift the case. The coin slips neatly into your palm. The box is heavier than you expected. So is the glass plate underneath it.|A bell starts ringing somewhere inside the wall.|The attendant at the side door has her finger on the alarm panel. Years ago you carried her father out of a burning cellar. She points at the security monitor. Three men on the steps are drawing guns. “I can give you a lift to the station,” she says. “Or ring me from the station. I’ll have the workshop drawings by then.”",
        pick("Cut the lights and slip out through the frightened crowd.","square","You put a hand on a child’s shoulder and steer him out of the crush. He thanks you in three languages.",{Mercy:1}),
        pick("Check the coin against the painted sleeve before you run.","square","The notch only engages when the woman faces west. You feel a spring tighten inside the lid.",{Research:1}),
        favour("Ride out with the attendant in the museum van.","train","You pull the doors shut from inside. Through the slit between them you see three men run up the front steps. At the station you hold the torch while she helps you trace the seam in the lid.",{"Research":1,"Mercy":1},{"Mercy":2})),
      square:scene("An old acquaintance","Berlin · Museum forecourt",{width:928, height:501, alt:"The lamps outside the museum"},
        "Two men in good suits have you covered. A third has a very large gun and the poor judgement to call you an old man.|“On the ground.”|You oblige. By the time the bullet gets there you’re behind him. You catch a familiar scent on his collar. Clove tobacco, and underneath it the sour smell of a cellar.|Someone has gone to a great deal of trouble to bring you back to Berlin.",
        pick("Disarm them. Leave a message for their mistress.","train","“Tell her I still prefer to arrange my own transport.” You take the last taxi on the rank.",{Mercy:1}),
        pick("Take the gunman’s orders out of his pocket.","train","A photograph of you. A platform number. Somebody has helpfully underlined your departure time.",{Research:1}),
        pick("Let one lead you to the woman giving orders.","witness","The youngest man bolts for the station. You follow along the rooftops.",{},{Mercy:4})),
      witness:scene("The woman in plum","Berlin · Station approach",{width:211, height:425, alt:"A woman watching from behind a steel support"},
        "Behind a girder, the woman in the plum coat waits for the men to report. When the youngest tries to explain, she goes for his throat. You catch her arm.|“He let me walk away,” the boy says. “You could do the same.”|She lets him go. At her feet a little green bottle rolls in a circle. “Sascha sent two of us after you. Do you remember a hunter called Marie?”",
        pick("“Who went back for her after the explosion?”","train","“I did. She was dying. I gave her what was in the bottle.” She slips away into the crowd.",{Mercy:1}),
        pick("Ask how she knew to wait here.","train","She holds a tracing of the box against a map of Berlin. The woman’s sleeve ends at the station. “Your train’s due.”",{Research:1})),
      train:scene("The westbound platform","Berlin · The railway station",{width:843, height:399, alt:"Passengers inside the station hall"},
        "The station clock advances a minute with a loud mechanical clunk. You turn the coin. The woman on the lid slides aside. A slip of paper flutters out.|Go west, it says. Find the place where gods play among mortals and the coin will yield its secret.|Below that, in tiny letters, is a manufacturer’s mark from Taiwan. The woman on the lid has a very old face for something made so recently. A shadow stretches across your open case. You hear a familiar laugh. The hunter from the bakery.",
        pick("Step aside and see who dives for the box.","pursuit","The hand misses the box and drives straight through the bench. There’s a knife in the other hand."),
        pick("Test the coin against the original catch, under the false bottom.","hinge","There are two clicks. The second is too faint for a human ear. You carry the box to the left luggage counter. The hunter follows.",{},{Research:5}),
        pick("Offer the hunter a seat and half the evidence.","accord","You push the box along the bench. A woman sits down with a knife across her knees.",{},{Mercy:5,Research:3}),
        favour("Ring the attendant. Have her talk you through the workshop drawing.","hinge","“That line across the base is a hinge,” she says. “Can you get a fingernail under it?” You can. The hunter leans in to listen. When you hang up, she follows you to the left luggage counter.",{},{"Research":3,"Mercy":2})),
      hinge:scene("A printer’s trick","Berlin · Left luggage",{width:241, height:298, alt:"Beckett examining the coin"},
        "There’s a strip of copper under the false lining. Minuscule letters, all backwards. A printing plate. You press it into the soft wax of a luggage seal.|At the bottom of the impression is Alexander’s mark. In the middle is an address. The hand reaching past you has begun to tremble.",
        pick("Give Marie the decoy. Take the impression west.","proof","She snatches the box out of your hand and runs. You still have the coin and a very small piece of Berlin."),
        pick("Offer to read Alexander’s message together.","accord","She turns the seal towards the light. “He wrote that for me too.”",{},{Mercy:3})),
      pursuit:scene("Something in the blood","Berlin · Platform edge",{width:401, height:307, alt:"Marie amongst the wreckage in Beckett’s memory"},
        "Marie’s eyes. Even the little scar under the left one hasn’t changed in sixty years. In her hand is a photograph of the bloody marks she woke up with after the explosion. She thinks you put them there.|“Did you think I’d let you go twice?”|You catch her wrist. Under the skin something shifts against your thumb. For one dreadful moment it feels like handwriting.",
        pick("Break free and board the train.","unfinished","She catches your sleeve as the whistle blows. The seam goes before the cloth does."),
        pick("Risk missing the train. Ask who found her in the wreckage.","accord","“Someone with a bottle. He knew your friend’s name.” She takes a long look at your face and lowers the knife.",{},{Mercy:4})),
      unfinished:scene("Nights remembered","Berlin · Leaving the station",{width:253, height:259, alt:"Beckett in dark glasses"},
        "The train gathers speed. Through the rain on the window you can still see the woman on the platform. She touches two fingers to her throat and points them at you.|You turn the coin over on your knee. West, then.|When the conductor asks if you’re travelling alone, you have to think about it."),
      proof:scene("A good impression","Berlin · The night train",{width:329, height:363, alt:"Travellers at the station"},
        "In the washroom you hold the wax up to the mirror. You know the address. It’s a bookseller’s just off the Seine where you and Alexander used to argue about translations.|Underneath, in shorthand, he’s added a correction to your last letter.|You wrap the seal in your handkerchief. Tomorrow night, in Paris, you’ll put your reply in the margin of his favourite book."),
      accord:scene("Two tickets","Berlin · The booking hall",{width:691, height:351, alt:"A queue of passengers on the platform"},
        "Marie says she’ll take the window. She wants to see the sun rise. You tell her that can be arranged, provided she leaves you in the luggage compartment.|“And who keeps the coin?”|You put it on the counter between you. She calls heads before you can explain that both sides bear the same face.|For the first time since Berlin fell on top of her, you hear her laugh.")
    }
  };


  const books = [beckett, giovanni, isabel, lucita];
  const key = book => "midnight-ledger-chronicle-v1-" + book.id;
  const allowed = (state, choice) => (!choice.favour || !state.spentAt) && Object.entries(choice.need).every(([k,n])=>state.scores[k]>=n);
  function replay(book, moves) {
    const scores = Object.fromEntries(book.tracks.map(k=>[k,0]));
    // Resolve each scene with the choices already made when it was entered.
    // The journal keeps that reading even after the player makes later decisions.
    const past = {};
    function reading(id) {
      const scene = book.scenes[id];
      return typeof scene.text === "function" ? {...scene,text:scene.text(past)} : scene;
    }
    const state = {node:"start", scene:reading("start"), scores, history:[], spentAt:null};
    if (!Array.isArray(moves)) return state;
    for (const index of moves) {
      if (!Number.isInteger(index)) break;
      const from = state.scene;
      const choice = from.choices[index];
      if (!choice || !allowed(state,choice)) break;
      const changes = {};
      for (const [k,n] of Object.entries(choice.change)) {
        const before = scores[k];
        scores[k] = Math.max(0,before+n);
        changes[k] = scores[k]-before;
      }
      state.history.push({from,choice,index,changes});
      if (choice.favour) state.spentAt = state.node;
      past[state.node] = index;
      state.node = choice.to;
      state.scene = reading(state.node);
    }
    return state;
  }
  return {books, key, allowed, replay};
})();
if (typeof module !== "undefined") module.exports = Chronicles;
