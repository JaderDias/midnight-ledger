"use strict";
Object.assign(SCENES,{
supper:S(3,"MONDAY · ADA’S KITCHEN","People who bring food",`
Nell brings a covered dish. Lewis arrives with a bag of apples. Mara sets the cassette recorder on the kitchen counter, then helps you make room at the table.

You put the old bus ticket in front of Lewis. “Why did Ada send me away?”

He recognizes the date. For a while he concentrates on cutting an apple into quarters.

“Tom Rell,” he says at last. “His family lived down by the old lane.”

Lewis tells you a chalk mark appeared on the Rells' step one afternoon. The next day he was told Tom had been sent away. Ada put you on a bus before anybody could explain what had happened.

Nell saw lights at the Rells' house that night. Lewis saw a car on the lower road. Mara finds the family in a directory printed after that date, at an address that was later submerged. None of them knows where Tom was taken.

“Did Ada know?” you ask.

“She knew enough to get you out,” says Lewis. “I should have told you sooner.”

Nobody reaches for the last apple. You look at the tape recorder and ask Mara when she can play the rest of the recording. She needs a day to repair the damaged splice. You agree to meet here again tomorrow night.
`,[O("Ask Lewis what he promised Ada after you left","tape",{ties:1,flag:"lewis"}),O("Compare tonight’s account with your childhood memory","tape",{notice:1,flag:"tom"})]),
tape:S(3,"TUESDAY · 10:34 P.M.","The other side of the tape",`
Mara rigs the recorder on the dry end of the drainboard and winds the tape by hand until the splice passes the head. Whatever else the machine contains, it also contains ten seconds of Ada singing a song you thought you had invented. You wait through the verse before you ask Mara to turn it up.

Ada is explaining what goes in the record. Names. Addresses. Dates on which a decision was made, and who was allowed to make it. “If his people tell you there was no other choice,” she says, “find the people who weren't permitted to have one.” Then there is a stretch of breathing, too long and close to be the wind. “Not the barrier where they stop the buses,” Ada says. A fingernail scrapes the microphone. “Look below the road. The lower gate is the one the reservoir crew uses to get onto the inspection walk. At eleven-ten they open it for the relief shift. The bell tells the crew somebody is moving the gate. If it rings twice before you’ve found a dry step, turn back.” Mara rewinds that part and puts a pencil mark at the time.

At the end, Ada doesn't say goodbye. She says, “You were never the price, even if I took too long to tell you.” The tape runs out through a series of bumps that sound like tins being put away. Mara reaches to stop it. She leaves it running one turn longer than she needs to.

Footsteps stop on the back step, just as they did on Friday. This time someone knocks.
`,[O("Have Mara keep a copy before opening the door","knock",{proof:1,flag:"recording"}),O("Tell Mara why Ada’s last words matter to you","knock",{ties:1,flag:"promise"})]),
knock:S(3,"TUESDAY · THE BACK STEP","A woman named Lenore",`
The woman with the umbrella takes off her hat. “My name is Lenore,” she says. “I've been helping Ada.”

She mentions the old photograph on the inn wall before you ask. “I was there. I'll explain when we have time.”

You ask why she waited until tonight to come here.

“Because Ada is alive, and the man holding her has given me until tomorrow to get her signature. He wants her to agree that she came willingly.”

She puts a photograph on the step. Ada is sitting at a table with a plate of sliced pear. Her left hand rests on the table; in the other she holds a paper sign. You can read one word: WITNESS.

“Where is she?”

“Under the causeway. There's a dry maintenance gallery in the reservoir wall. The relief shift opens the lower gate at eleven-ten. We have less than half an hour before it closes again.”

You recognize the time from the letter and the recording. For the first time, all three clues point to the same place.

Lenore tells you the man holding Ada wants her papers as well as her signature. If you go in, he may use you to persuade her.

“Why should I trust you?”

“You shouldn't have to. Take someone you do trust. But decide quickly.”

Mara has already fetched her coat.
`,[O("Ask Lenore to take the lead at the crossing","landing",{flag:"lenore",ties:1}),O("Take Mara and follow Ada’s instructions rather than Lenore’s","landing",{flag:"mara",resolve:1})]),
landing:S(3,"TUESDAY · 11:04 P.M.","Where the lane disappears",`
Beyond the ferry landing the old lane runs straight into the reservoir. White lines show beneath the water for six feet and then stop. Here there is no bridge to cross. The stone causeway is above you, and a flight of narrow maintenance steps takes you to the face of the retaining wall beneath it. Each step has a yellow number on the riser. The bottom two are wet.

At the foot of the steps is the lower gate: an iron grille rising vertically in guides on either side of a brick arch. Behind it runs a dry gallery into the pump rooms. You can see the floor by the light of a lamp on the other side. The grille keeps people out; the steel valves that hold the water back are somewhere deeper in the works. There is a place for a key on the jamb, above a plate that says RELEASE FROM INSIDE ONLY. Ada's key will open the rooms beyond; it won't move this thing.

A small bell hangs from the roof of the arch, with a wire running up to the winch. At the first ring a man on the other side moves to the wall to clear the path. Another man touches his shoulder and speaks. The first man greets him twice in exactly the same voice, pauses, and goes back the way he came. You want to ask the person beside you whether they saw it too. You decide you can ask once you're out of their hearing.

The gate opens. At the second ring it will close.
`,[O("Watch one more circuit before crossing","culvert",{notice:1},"notice"),O("Use the opening while you have it","culvert",{resolve:1},"resolve")]),
culvert:S(3,"TUESDAY · UNDER THE CAUSEWAY","The narrow passage",`
Inside the gate there is a place to hang a coat. The hooks are numbered all the way to sixteen. Some are empty; some hold stained overalls; one holds a school blazer with a yellow ribbon tied around its sleeve. You count the hooks twice because you are afraid of what you would have to count if the clothes weren't here.

You go under a beam low enough to put a hand on your head as you pass. On the other side, the tiles are dry. Somebody has set jars of preserves upside down on newspaper to cool, against a wall of stone whose far side is an immense mass of moving water. The stillness is not peace. It is what happens when nobody is permitted to move except in their assigned room.

At a fork, you have time to open a service door for anyone who may need it or go straight to the sound of crockery. Whoever arranged the passage expects visitors to be escorted in and escorted out. Ada, who used to make you untie the spare boat before stepping into the first one, would have an opinion about that.

You can smell strong coffee ahead, and underneath it a sweet iron odor you have smelled once before, when a bicycle accident took the skin off your knee.
`,[O("Unbolt a way out before going farther","witness",{flag:"exit",ties:1}),O("Follow the sound of crockery toward Ada’s room","witness",{resolve:1})]),
witness:S(4,"WEDNESDAY · JUST AFTER MIDNIGHT","An unsuitable witness",`
It isn't a coffin you find. It is a man in a grey coat eating nothing from a dinner plate. Opposite him sits a woman with a clean white dressing over her wrist. He speaks to her with the patience of a physician. When she turns her arm away, he moves faster than a body is made to move. She looks at the ceiling while he drinks.

You look for a transfusion tube, a needle, a trick of the light. The woman sees you in the doorway and tells you to go. The man lifts his head. It is Elias Vale, the man who stood at Ada’s counter on Sunday. He dabs his mouth with a napkin. “I take it you’ve reconsidered my offer.” The voice is the same one you heard from the gallery. You ask the woman her name instead. “June,” she says. Only then do you let yourself think the plain word: vampire. It sounds childish in your head. The blood on his cuff does not.

Vale lifts the receiver of the wall phone. The inner doors click shut, one after another. He tells the guard you are a visitor to one room only, and asks whether you want to see your aunt alive. He doesn't raise his voice. The offer is designed to make it sound as if you asked him to lock everything else.

“When I took charge,” he says, “people were feeding in cars outside the dance hall. Now the city gets a clean inspection report and I know who comes down my stairs.” He puts his hand over the dressing June had been reaching for. “Neither of us can afford another witness.”

He will let you speak to Ada because he wants you to persuade her to sign. A man at the end of the hall turns a key and waits for you to come to him. You still have a few seconds with June.
`,[O("Stay beside June until the bleeding stops","ada",{humanity:1,flag:"june",ties:1}),O("Ask Vale why June could not refuse","ada",{resolve:1,flag:"challenged"})]),
ada:S(4,"WEDNESDAY · THE ROOM WITH THE WINDOW","Your aunt’s terms",`
Ada is sitting on a small bed beside a fake window, a light behind translucent glass. When she sees you, her first expression is annoyance.

“All that traveling,” she says, and draws you down by the seam of your coat.

You tell her what you saw in the next room. She nods. “I should have told you years ago,” she says.

During the flood, Vale’s trust paid to house families the water had driven out. Council clerks still issue appointment notices under the relief scheme. Most think they’re arranging welfare checks. A handful of Vale’s people turn those appointments into a feeding rota. To the workers outside, the chalk means a follow-up visit. Nobody asks them to draw blood or tells them what happens below the reservoir.

“Some people never come home,” Ada says. “That’s why even he can’t let the town see both sets of records.”

“Tom was on it,” Ada says. “So were you. I got you on that bus before they came.”

Ada takes a scrap of paper from under her pillow. It lists page numbers and dates. “Vale keeps the original ledger in the pump office. Lenore showed it to me last winter. I was making my own index of the people who never consented when he caught me helping June. He took my notes. His book is still there.”

“I came here to get somebody out. Now look at me.”

Her feet are bare. You give her your socks. Lenore has arranged a distraction: three rings on the guard's telephone. Ada points out a laundry hatch that leads to the office. She will need the stairs, but you can reach the ledger first. You tell her what you intend to do.
`,[O("Promise to get Ada and the others out together","lenore",{ties:1,flag:"all"}),O("Promise to put the record beyond Vale’s reach","lenore",{proof:1,flag:"record"})]),
lenore:S(5,"WEDNESDAY · PUMP OFFICE","What Lenore owes",`
Lenore is already at the pump office, pretending to reconcile a drawer of keys. Through the wall you hear the guard call in the room numbers in order. He won't reach this one for another minute. Lenore taps a page where she has entered the wrong number twice on purpose. It isn't the first time she's used a clerical mistake to buy somebody a little time.

“The Camarilla is the sect that runs the court in the city,” Lenore says. “Its Prince, Beatrice Hales, let Vale oversee hunting here because he promised to keep it out of sight. She didn’t give him leave to run this.” Lenore slides out the report she sends to the court. You look for June’s name and find a tick beside the words no exposure.

“First Tradition. The Masquerade. Keep mortals from finding out we exist.” She’s used the word we, even though you saw her at the window in daylight. “He’ll say the rota kept feeding off the street. That report says nobody saw him. You did. So did June. He’s been sending clean reports because he knows what the Sheriff would do with the real ones.”

“And the people at the mill?” You show her the split-pearl mark Ada left beside the number. “The Anarchs. Vampires too. They keep themselves hidden, but they don’t accept that a Prince gets to settle everybody’s affairs. A group of them keeps the mill; a woman there called Miriam has kept a way out open before. That doesn’t make her harmless. Ask what she wants before you ask what she’ll do for you.”

Lenore says she can walk in daylight. Vale’s blood slowed her aging, and for a long time she considered that a fair price for keeping his books. When June was put on the list a second time, Lenore was the person who copied the entry. She isn't asking you to say that helping now makes it even.

A red tab marks the current night. One of the names belongs to June, one to Ada. The third is yours, carried forward from a line marked declined by guardian. Lenore puts down two keys. One opens the record cabinet and one leads to the service corridor. Out in the hall the guard has arrived at the next door.
`,[O("Make a copy of the entries before moving the book","ledger",{proof:1,flag:"copied"},"notice"),O("Let Lenore guide you to the people still on the list","ledger",{ties:1,flag:"lenore"},"ties")]),
});
Object.assign(SCENES,{
underwell:S(6,"THURSDAY · THE CELLAR UNDER THE MILL","What the drains carry",`
The tapping Miriam told you about comes from below the floor, three clear notes. You find the ladder behind the bins. At the bottom a woman in an old water-board coat has set a dead telephone beside a working one. The cord from the dead set runs into the ceiling and ends in a loose knot.

“People feel better when they see two lines,” she says. “I’m Ruth Nairn. Tell me which one you think they cut first.”

The shape of her face is wrong for the shadow it throws. She sees you look and sets the lamp down instead of turning it away. “Nosferatu,” she says. “The word means my blood, not where I stand with the Prince. Vale paid me to tell him when somebody talked. Then he started asking me to tell him from which house. I stopped taking his money.”

She opens a tin of keys. Each is tagged with a place, not a person. NELL’S BACK STEP. OLD FUSE ROOM. MILL, DRY. The radio upstairs had sounded like the work of one woman. Down here you see all the people Miriam was listening for.

Ruth wants a second keeper for the line. She asks you to leave one key in the tin: the person who comes after you ought to have a way in, too.
`,[O("Take Ruth’s spare key and keep the daytime line open","human",{ties:1,flag:"drainKey"}),O("Ask what keeping the line with her after dark would mean","underterms")]),
underterms:S(6,"THURSDAY · THE CELLAR UNDER THE MILL","The key and the bargain",`
“I meant the telephone,” says Ruth. She puts one hand over the keys as if to stop them answering for her.

You could still go upstairs. You decide to ask the other question plainly. Ruth listens without trying to guess which answer you came for. “I can turn you. If I do, your face won’t let you keep being the person the woman at the post office thinks she knows.” She draws a coin out of her sleeve and lays it on the table. “I learned to get a stranger to look at this instead of at me. It takes practice. It doesn’t stop a camera from being a camera.”

She tells you what daylight would do, and how quietly a person can die while trying not to hurt somebody. The Prince has given her no right to sire. If the Sheriff comes, Ruth will name herself and stand with you; she cannot promise they’ll accept only one of you at the hearing.

She plugs the working telephone into the wall. It rings on the first try. “Human or otherwise, you can have that key. Don’t confuse a job with a debt.”
`,[O("Keep the key, refuse the Embrace and go back upstairs","human",{ties:1,flag:"drainKey"}),O("Ask Ruth to sire you, knowing the cost and the risk","underwake",{turn:"Nosferatu",flag:"drainKey"})]),
underwake:S(6,"FRIDAY · THE CELLAR UNDER THE MILL","The face in the kettle",`
There was a point at which Ruth asked you to speak, and you could not form the sound. That is the last thing you remember before the kettle begins to ring. It isn't boiling. Rain is dripping through the boards onto its lid, and you can hear the water making the whole length of the trip.

Ruth pushes a wrapped pouch across the table and waits while you drink. She keeps her sleeve over her wrist, away from you. “Good,” she says. “You stopped when you meant to stop.”

You pick up the kettle because you used to tip it to see if it was full. In the bent metal is a face that seems to be looking past you. When you put it down, you make a deliberate effort not to put it down too hard. Ruth does not tell you it doesn’t matter.

Upstairs, Mara knocks twice. She has been keeping Ada company, and there is a clean coat folded over her arm. Ruth tells you the cellar has a second staircase. You don’t have to use it. You do have to decide who gets to see you before you’ve decided how you feel about being seen.
`,[O("Ask Mara to come down alone and tell her what you chose","counterplan",{ties:1,flag:"truth"}),O("Leave by Ruth’s covered stair and meet the others after dusk","counterplan",{notice:1,flag:"discipline"})]),
trap:S(6,"THURSDAY · THE LOWER LANDING","A voice on a borrowed line",`
The message said Beth’s brother would be waiting by the old landing. From the path you can see a light against the boards, exactly where you’d set one for a person coming by water. There is a second light inside the boat shed. It goes out when you stop walking.

The radio says your name. Not the way Mara says it. Somebody is reading it from the appointment sheet, carefully, as if they have never spoken to you. You ask for Beth’s brother and hear the answering voice come from the shed, not the radio.

Miriam’s contact warned her about the man who took the lower landing. He was seen carrying the key to a room that had belonged to his family before the reservoir. He has been buying names off Vale’s men since Vale started losing hold of them. With a name, he knows which missing person will get you to walk the last twenty yards.

The way back to the mill is still open. If someone really is inside, going for help will cost time. But you can see enough of the shed now to know the message didn’t come from a friend.
`,[O("Back away and raise the alarm from the mill","human",{ties:1,flag:"trapEscaped"}),O("Go as far as the window to look for a prisoner","human",{onPass:"trapEscaped",onFail:"sireTrap",failTo:"trapwake",failTurn:"Tzimisce"},"notice")]),
trapwake:S(6,"FRIDAY · THE LOWER LANDING","Something you did not agree to",`
You come back to yourself under the slant of the boat ramp. There is a pressed leaf stuck to the inside of your sleeve. Dawn has not broken, though you could swear it has been hours. The last thing you remember saying is no.

“Silas Venn,” the man in the shed had said, before telling you what he would do. He called himself Tzimisce. You remember his claim more clearly than his face: a childe of his blood could carry a claim to the riverside properties when he could not cross the Prince’s boundary himself. He had called that an inheritance. You remember telling him you didn't want it.

There is no prisoner waiting in the shed. There is only a bundle of coats where the light went out. You make it as far as the door with two hands and a shoulder, and that is where the person coming down the embankment finds you.

Mara says your name once. She doesn't touch you until you take her hand. The other woman introduces herself as Ruth, the drain keeper who heard the false dispatch. She shows you the shadow beneath the ramp and says you can wait there until you're ready for the van. Nobody asks you to call what happened a choice.
`,[O("Tell Mara what Silas did and ask her to stay","counterplan",{ties:1,flag:"truth"}),O("Ask Ruth to help you keep his claim out of the shop","counterplan",{resolve:1,flag:"discipline"})]),
firstDusk:S(9,"SUNDAY · AFTER DARK · ADA’S SHOP","The first hour is yours",`
The shop bell sounds different when you can hear the spring move before it rings. Ada lets the door close against a mat. She has put a chair on the far side of the counter for herself. You know why she's done it when she takes a splinter out of one finger and you forget what she was saying.

There are two bags on the counter. In one is the little bit of what Ada and Mara managed to bring out from the reservoir. In the other are sandwiches, because Ada packed them by habit and won't pretend she didn't. Beyond the glass a bus rocks on its springs. The passengers still have the ordinary Friday problem of not being home yet. For a moment you envy that more than you envy being alive.

Mara left a note about the rooms above the repair shop. Under it is a message signed Ruth Nairn, the drain keeper. Ruth asks you to ring if you need a second ration. Someone has been looking at the windows before first light. You don't know if it was the Sheriff’s people, Vale’s, or the landlord, but you will need to spend the day somewhere you can defend with a closed door rather than an argument.

Ada asks whether you want her to go. The answer is easier to give if you decide first what you mean to do about the hunger.
`,[O("Drink the blood Ruth put aside and keep Ada company","hungerAid",{hunger:-2,flag:"ration"}),O("Save the ration and get the shop clear before you feed","nightHunt",{resolve:1})]),
hungerAid:S(9,"SUNDAY · THE BREAM INN","A kindness you can repay",`
The ration is enough to get you through the door without counting heartbeats. It isn't enough to make you forget whose name was on the carton Ruth took it out of. She said the next consignment might not come through. The people who sent the first one have their own mouths to feed.

Nell has put the inn ledger away. She doesn't ask where you got the envelope, only whether you mean to return the favor to the mill. You find an old coal token in her saucer. She uses it to mark the back stair as safe. It disappears when the room above is occupied. No money changes hands while the token is out.

A young man has been sleeping behind the boiler and asked whether he could earn money by giving blood. Nell tells you his name only after he says you can know it. He is old enough to make up his own mind, she says. She is also going to tell him there’s a bed whether he agrees or not.

You can help Nell replace the ration without asking him for anything. Or you can see if he still wants to give after you’ve made sure he has another way to get what he needs.
`,[O("Put the bed in his name and arrange a supply without him","haven",{humanity:1,flag:"gaveBed"}),O("Give him the key first, then let him offer on his terms","haven",{hunger:-1,ties:1,flag:"trustedDonor"})]),
nightHunt:S(9,"SUNDAY · THE LOWER WARD","An empty seat at closing",`
At the closed shelter, the two benches closest to the window are still warm from the people who waited there. On the dark side of the glass, a woman calls around to find a cab for her brother. He has fallen asleep in his coat. They don't know you’re standing there. The gap between knowing that and finding it useful turns out to be smaller than you had hoped.

June comes from the yard with a ring of keys. She doesn't ask you what you were thinking. A volunteer at the inn offered to meet someone with a controlled appetite, and June can vouch for a room where either of you can leave. It is nearly a mile away. Walking there means passing all the houses you know, one at a time.

The repair-shop light blinks twice. Mara has found a sheltered way around the houses and left a small supply behind, not enough to bring you all the way back but enough to make another walk possible. It will cost the group something on the next night. You could take it anyway. There is no prize for not asking for help.
`,[O("Walk to June’s meeting and let the volunteer set the limit","haven",{onPass:"trustedDonor",onFail:"walkedAway",passHunger:-2},"resolve"),O("Take Mara’s emergency ration instead of hunting tonight","haven",{hunger:-1,flag:"oweMara"})]),
haven:S(10,"MONDAY · BEFORE DAWN · THE OLD MILL","Where to put the day",`
Rain collects in the wheel pit. Someone has tucked an old postcard into the cover of the mill book: the wheel turning in full sun and children leaning over a fence that isn't there anymore. You can't remember the tune you used to sing about the wheel. You remember the feeling of turning your face up to see the sky through the spray.

Ruth takes you through the north room. There is brick where the window was, and a bolt on the inside. In the floor under the cot is a long tray you can lift without a tool. Across the stream, farther from the road, the wheel house has a crawlspace. One of the ground-floor doors sticks where the river rose last winter. If you stay there, nobody has to know which room you picked. You also won't hear the bell in time to help if someone comes to the mill.

Ruth says she can tell the network where you settle. She doesn't mean tell everybody. She means one person at a time, beginning with someone you name yourself. You look at the two keys on her palm and think about how often Bellwick’s trouble began with somebody choosing who was allowed to know where a person slept.
`,[O("Keep the north room and give Ada the emergency key","caller",{ties:1,flag:"sharedHaven"}),O("Keep your refuge private in the wheel house","caller",{notice:1,flag:"hiddenHaven"})]),
caller:S(10,"MONDAY · AFTER DARK · THE OLD MILL","A visitor on the other side",`
At dusk the front bell rings. The cord isn't attached. You go to the stairs and find a court messenger has tapped the bell from the underside with a pen.

She has a sealed statement for you and an unsealed statement about you. The Prince hasn't withdrawn the charge of unauthorized siring. You check the name on the summons, in case you’re being called as a witness rather than as the evidence. The written offer is narrower than pardon: testify about Vale’s records under the protection of one night’s safe conduct. The unsealed statement is for the mill if it refuses to give you up. It says the court makes no promise not to enter.

There is a second visitor by the yard wall. June saw the messenger take the turn at the bridge and followed. She says a driver from Vale’s trust has been buying back appointment notices from the families. He is not threatening them. He doesn't need to. Some of them can buy next week's groceries with the money.

The messenger will wait long enough for an answer. She looks at June and asks whether she is part of the arrangement. You tell her June makes her own arrangements. June doesn't thank you for answering a question she was perfectly capable of answering herself.
`,[O("Reply with a demand for a witnessed hearing, not a private bargain","darkCourt",{flag:"soughtHearing",ties:1}),O("Turn down the summons and help June keep the witness network open","darkNetwork",{flag:"keptNetwork",notice:1})]),
darkCourt:S(11,"TUESDAY · THE OLD COURTHOUSE","A name in a separate file",`
The court has turned off the outside light and left the lamps behind the blinds burning. You can see the outline of June’s head where she is sitting beside the door. She brought her own papers. The officer asks to see them only after June holds them up herself.

The hearing about Vale is meant to end before yours begins. It doesn't. His advocate reads the line on the notice that allowed a household representative to give consent. When June asks for the original signature, he changes the subject to the unlawful presence of a fledgling in the room. You can hear one of the people on the far bench stop breathing when he says fledgling, and another start, deliberately, when she notices she has stopped.

Nobody has asked you to forgive Vale. They are asking whether a deal on paper can protect the people who testified, and whether you will accept the court’s right to make it. You can press for a copy that goes home with June. Or you can keep the secret parts of the ledger out of this court entirely, even if keeping them means leaving before your own case is heard.

The officer puts the two files side by side. June puts her hand on only one.
`,[O("Win written protection for June without bargaining away her statement","nightFinish",{onPass:"bindingTerms",onFail:"limitedTerms"},"ties"),O("Name the records they can verify without taking your only copy","nightFinish",{onPass:"bindingTerms",onFail:"limitedTerms"},"notice")]),
darkNetwork:S(11,"TUESDAY · THE LOWER WARD","A line that doesn’t go through him",`
The receiver rings in the repaired shop twice before it rings in the room below the mill. Ruth has put a blank card above the instrument for the night’s first caller. June says the driver bought eleven appointment notices, but three households would rather bring the money back than lose the only piece of paper with a date on it.

You wait beside the back entrance while they come in one at a time. Some recognize the shop but don't recognize you. In that respect you have something in common with the room. It used to be a place to buy things nobody would remember buying. Now people are going to remember precisely how long you made them stand outside.

A car idles beyond the corner. Through the wall you hear Mara ask the first witness which name it is safe to use. You can try to make the driver follow you and leave the meeting alone. Or you can stay inside and make sure the right people hear what is being said before someone decides there was never a meeting.

June has set out four empty chairs. None of them was there for appearances.
`,[O("Keep the watcher occupied until the witnesses leave","nightFinish",{onPass:"networkSafe",onFail:"networkTracked"},"notice"),O("Stay and keep the voices from being crowded out","nightFinish",{onPass:"networkSafe",onFail:"networkTracked"},"resolve")]),
nightFinish:S(11,"WEDNESDAY · ADA’S SHOP","Who gets the spare key",`
Ada is counting the register because it is a task one person can finish in an evening. She pushes the tray back until it clicks home. Next to it is the spare key. You used to suppose a person who gave you a key didn't want to get up when you came to the door. Now you think about how often leaving someone a key has been the only way they could stop themselves deciding whether that person should be allowed in.

There are people to call back and people who don't want to be called yet. June made you write down which was which. It is hard to keep to the difference after midnight. You want the silence at one end of the line to mean you chose right, and at the other end to mean somebody needs you. It almost never means either.

Mara says she can take the mornings if that is what you want. Ruth can put you in touch with somebody who will keep watch where you sleep. There's also a bus that leaves the county long before dark and returns after the lights go on. It used to be an easy thing to get on.

Ada picks up the key once, then puts it back. She isn't waiting to hear to whom you belong.
`,[O("Stay and keep the night line open from Bellwick","hunterLetter",{nightsDone:"stay"}),O("Move your refuge out of town but keep your promise to call","hunterLetter",{nightsDone:"leave"})])
});
Object.assign(SCENES,{
hunterLetter:S(12,"THURSDAY · AFTER DARK · ADA’S SHOP","A request for the originals",`
The county investigator arrives with her thermos and an envelope tucked in the strap of her bag. Ada turns the sign to CLOSED without taking her eyes off the street. You remember all the times you saw a shop close early without thinking anybody inside had a reason.

The investigator shows you a request that came through the county office. A man calling himself a regional reviewer has been asking why the same relief-trust car appears in missing-person cases in three different districts. There is nothing strange about the question. What she can't explain is why he also wants the names of people who never appeared in a witness statement. One is a woman the trust listed as a driver in 1978. On the shop wall behind the investigator, the woman is standing next to Ada in a photograph taken last Christmas.

“He wants the originals tomorrow,” she says. “I didn’t give him any names. I need to know whether I should be warning people about him.”

Ada slides a chair out with her foot. She will stay to answer the shop phone. The investigator offers to show you the request register at the depot; June is at the inn with the people whose statements might be pulled into the review. You can’t be there for both conversations.
`,[O("Go to the depot and find out who can read the county file","hunterDepot"),O("Go to the inn and let June warn the witnesses first","hunterInn")]),
hunterDepot:S(12,"THURSDAY · COUNTY BUS DEPOT","Another office on the form",`
At the depot the investigator turns her desk lamp toward the register so you can read it from the other side. The title on the request is one she checked herself. It belonged to a real office until that office was closed six years ago. A clerk made the first transfer anyway. The investigator tells you this without telling you the clerk’s name.

Nobody ever told her what Vale was. The paperwork shows that his trust confined people. It doesn’t say why. It will tell him which properties the trust used and which families filed complaints. That seems to be enough for him to start knocking on doors.

At the far end of the depot a man in a raincoat asks the night clerk for a telephone that isn’t on the public desk. The clerk looks over. The investigator does not turn around. She puts one hand on the register and asks whether you want the case kept open under her name, with the witnesses contacted only through her, or would rather help her move the testimony to a different office before there is time for another request. Keeping it here lets her answer for it. Moving it means telling June to wait again.
`,[O("Back the investigator’s decision to keep the case and restrict access","hunterDawn",{onPass:"reviewContained",onFail:"reviewAppealed"},"ties"),O("Help transfer the testimony before the reviewer can claim it","hunterDawn",{onPass:"testimonyTransferred",onFail:"transferDelayed"},"notice")]),
hunterInn:S(12,"THURSDAY · THE BREAM INN","Who gets to decide what’s safe",`
At the inn, June has a cup in front of her that she keeps turning by the handle. Two women have already been visited by the reviewer. He asked one whether the people at the relief trust ever asked her to turn off the lights. He asked the other whether she knew anybody who slept through the day. Neither question belonged on the county form.

Ruth comes out from under the stairs only after June shuts the door. She listened to the man on the pavement, she says. He took a call from someone he addressed as Father and gave him the year of the photograph. She has seen hunters pass a name from a government desk to a church before. “Second Inquisition is what we call it,” she says. “It doesn’t mean they all answer to the same person. It means somebody will answer when he calls.”

June asks why the first thing anyone wants, when they come to help her, is the right to decide where she sleeps. Ruth says nobody has to leave. Then she tells her exactly which room she can offer and where the key is. June leaves her cup where it is. She wants help making the calls, not somebody to do the talking for her.
`,[O("Help June keep the local witness line open on her terms","hunterDawn",{onPass:"lineProtected",onFail:"lineSuspended"},"ties"),O("Give up your own refuge so the witnesses can keep theirs","hunterDawn",{flag:"hunterRelocated"})]),
hunterDawn:S(12,"FRIDAY · BEFORE DAWN · ADA’S SHOP","When the milk comes",`
Ada is wrapping the unsold bread. The first bundle is for a woman who collects it before work and never has time to talk. The second is for Nell. Ada asks where the third ought to go. You can’t tell whether it is an invitation to stay or just a question she hasn’t asked anybody else.

June rings once to say she’s indoors. She doesn’t say where. The investigator’s number is still on the back of a receipt under the till. The inquiry into Vale is hers to pursue; it was never meant to be a map of people who couldn’t safely come forward. Whatever you did tonight, the distinction now has people on both sides of it willing to argue.

Then comes a clink in the street. Ada sees you turn and points to the bottles by the door. It’s only the milk, left before any of the upstairs lights are on. Somebody will bring it in without knowing what the rest of the night asked of you. There’s comfort in that, though not the kind that lets you stop listening.

She folds the paper twice over the third loaf. “I don’t need to know where you sleep,” she says. “I’d just like to know when to set another place.”
`,[O("Ask Ada to keep a place for you after dark","end",{hunterDone:"return"}),O("Promise to call before you come back to Bellwick","end",{hunterDone:"call"})])
});
Object.assign(SCENES,{
warCouncil:S(13,"SIX WEEKS LATER · THE OLD COURTHOUSE","A town is not a border",`
The first refugees come from Harrowby. One of them wears a hospital dressing gown under his good coat. He tells June he had time to find the coat, but he didn't have time to put on his shoes. The second night, the mill runs out of blankets. On the third, Prince Hales opens the courthouse on a night ordinarily reserved for filing things no one will be allowed to read.

The hunter who came to Bellwick brought back enough names to trigger inquiries all along the valley. The Second Inquisition has made Harrowby too dangerous for its Kindred. Some fled here. Others followed a rival who has decided Bellwick owes her a home, her own feeding territory, and the people who keep the mill running. She has sent the court an expiry date for its authority. Ada says she sounds like somebody who has never had to leave a key with a neighbor.

Hales offers her seal, not a spare army. June offers to bring the households together, not to speak for them. The Prince and June both want the doors open when the refugees arrive. They disagree about who ought to be holding the keys.
`,[O("Take a limited mandate from Hales, with June as witness","warPrep",{flag:"warCharter"}),O("Form a local compact that answers to the households","warPrep",{flag:"warCompact"})]),
warPrep:S(13,"TWO NIGHTS TO PREPARE · ADA’S SHOP","What it will cost to hold",`
Ada clears half the counter. On one side is the ledger for the shop; on the other is paper you bought for this meeting, because there was no clean page anywhere else. Mara says the town has time for two commitments before the rival faction arrives. You won't be able to pay everyone who makes an offer, and not everyone is asking for money.

A private security firm will take a short contract to protect the people leaving town. They will be told about the evacuation, not the Kindred. Miriam knows a group of ghouls whose patron fled Harrowby. They can still walk in daylight, but they will need vampire blood, and once you start giving it they may come to depend on you for more than strength. The valley’s independent Kindred will help if you agree to carry your part of the burden when this is over.

Anca Voss comes last. One of her ghouls, already remade, asks if she will finish the work so he can stand beside her at the mill. “A szlachta,” she says, using a word she dislikes. “If you ask me to do this, you answer for him afterward as well.” She waits for you to look at him before you answer her.
`,[O("Pay £32 from shop cash for private security","warDeployment",{warAsset:"security",warCost:32}),O("Give vitae to the ghouls and bring their company under your protection","warDeployment",{warAsset:"ghouls",hunger:2,humanity:-1}),O("Back Anca’s fleshcrafted szlachta at the mill","warDeployment",{warAsset:"szlachta",humanity:-1}),O("Make a reciprocal pact with the valley’s independent Kindred","warDeployment",{warAsset:"allies"})]),
warDeployment:S(13,"SATURDAY · THE OLD MILL","Where you will stand",`
The bell sounds once. June is carrying a stack of blankets and has to put them down before she can answer it. A messenger brings the rival’s last offer: turn over the mill and its sleepers, and everybody else can cross the bridge. Before anyone asks who counts as everybody else, the messenger asks if there is anywhere his mother could sit. The answer comes from June, who has put the blankets down on a bench just high enough to be a chair.

You can't protect every door yourself. People are waiting at the depot for somebody to say they can leave. At the mill an old man has slept through two attempts to wake him. At the courthouse a French window that used to open onto the garden has been painted shut. Ada puts the papers on a chair instead of on the table. “That's where they'll look first,” she says, and it's the papers she means.

Mara says one of the first Harrowby families is already at the bridge. The daughter has her father’s coat and he has her suitcase. They've left everything else at the mill. You'll need to tell June where you are going, and who you intend to bring with you.
`,[O("Take responsibility for getting the evacuees across the bridge","warAfter",{warAim:"road",onPass:"warHeld",onFail:"warCostly"},"notice"),O("Stand with the people sheltering at the mill","warAfter",{warAim:"mill",onPass:"warHeld",onFail:"warCostly"},"resolve"),O("Bring the valley’s witnesses together and force terms at the courthouse","warAfter",{warAim:"court",onPass:"warHeld",onFail:"warCostly"},"ties")]),
warAfter:S(13,"SUNDAY · BEFORE DAWN · ADA’S SHOP","What we owe the morning",`
The shop door sticks where someone used a borrowed key and left a little brass in the lock. You and Ada agree not to pull it free until morning. She can still get out through the back; she shows you twice, because the first time you are looking at the floor.

The rival has not withdrawn her claim to Harrowby, and the people asking the daytime questions haven’t forgotten Bellwick. But the offer that arrived with a deadline has expired without making every decision it meant to make. Ada opens the ledger to a clean page. She writes the names of the people who have asked to be contacted. A few have asked to be left alone until they call. She doesn't write those down.

“The old shop used to keep a book for things lent out,” Ada says. “Not things owed. Things you'd like to see again.” She looks for it in the bottom drawer and finds a receipt from the summer you left, and the spare bulb from a torch nobody has owned for years. In the end she gets a new notebook. She leaves it open between you.
`,[O("Accept a place in Bellwick’s recovery","end",{warDone:"rebuild"}),O("Leave a promise to honor what you owe, even away from town","end",{warDone:"depart"})])
});
