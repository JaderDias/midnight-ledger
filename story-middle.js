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
