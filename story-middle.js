"use strict";
Object.assign(SCENES,{
supper:S(2,"SATURDAY · ADA’S KITCHEN","People who bring food",`
Nell brings a covered dish and refuses to call it an apology. Lewis brings a bag of apples he didn't buy at the market. Mara has a pocket full of screws because, she says, she has been carrying a screw from the cassette recorder around all day without knowing it. You put all three at your aunt’s table. The room has never felt so full of what one person could be doing somewhere else.

Lewis gives you a different account of the last summer. The boy you remember from the pear tree was not him. His name was Tom Rell, and his family lived near the drowned lane. One afternoon there was a chalk mark on their step. The next day Lewis was told that Tom had been sent away. Ada put you on a bus before she had time to explain why it mattered what you remembered.

Nobody at the table has a whole story. Nell saw the Rells’ lights that night. Lewis saw a car on the lower road. Mara finds the family after that date in a directory of businesses, with an address no one can live at now. Taken separately, each of those things is an invitation to mind your business. Laid out amid the plates, they begin to look like some of the business is yours.

When Nell gets up to scrape the plates, you see that there is still a fourth apple in Lewis’s bag. He hasn't offered it to anybody.
`,[O("Ask Lewis what he promised Ada after you left","tape",{ties:1,flag:"lewis"}),O("Compare tonight’s account with your childhood memory","tape",{notice:1,flag:"tom"})]),
tape:S(2,"SATURDAY · 10:34 P.M.","The other side of the tape",`
Mara rigs the recorder on the dry end of the drainboard and winds the tape by hand until the splice passes the head. Whatever else the machine contains, it also contains ten seconds of Ada singing a song you thought you had invented. You wait through the verse before you ask Mara to turn it up.

Ada is explaining what goes in the record. Names. Addresses. Dates on which a decision was made, and who was allowed to make it. “If his people tell you there was no other choice,” she says, “find the people who weren't permitted to have one.” Then there is a stretch of breathing, too long and close to be the wind. “Not the barrier where they stop the buses,” Ada says. A fingernail scrapes the microphone. “Look below the road. The lower gate is the one the reservoir crew uses to get onto the inspection walk. At eleven-ten they open it for the relief shift. The bell tells the crew somebody is moving the gate. If it rings twice before you’ve found a dry step, turn back.” Mara rewinds that part and puts a pencil mark at the time.

At the end, Ada doesn't say goodbye. She says, “You were never the price, even if I took too long to tell you.” The tape runs out through a series of bumps that sound like tins being put away. Mara reaches to stop it. She leaves it running one turn longer than she needs to.

Outside, there are footsteps much like the pair you heard last night. This time a person knocks.
`,[O("Have Mara keep a copy before opening the door","knock",{proof:1,flag:"recording"}),O("Tell Mara why Ada’s last words matter to you","knock",{ties:1,flag:"promise"})]),
knock:S(2,"SATURDAY · THE BACK STEP","A woman named Lenore",`
The woman with the umbrella takes off her hat. You are relieved that it has left a line in her hair. She calls herself Lenore, not Mrs. Vale. She brings up the old photograph on the inn wall before you ask. “I was there,” she says. “The rest I had better tell you when it can do you some good.”

She says Ada is alive as of this evening. She will not say Ada is well, or that Ada will want to see her. The lower gate opens at 11:10 and will be shut again long before half past. The man who is holding Ada would rather she agree to stay. That preference has kept her alive, and it will eventually stop being enough.

She puts a photograph on the stone step. It is not old. Ada is sitting in a room with a plate of sliced pear. Her left hand rests on the table. Her right holds up a little paper sign, out of focus, with one large word that you can read: WITNESS. The word is underlined with a ruler.

You ask what the man wants. Lenore puts her hat back on before she answers. “To keep calling it protection. When names started going missing, Ada asked for the papers that put them there. He can’t let her walk into daylight carrying those papers. He wants her signature much more than he wants her dead.” You tell her that you aren’t going anywhere alone. She says she was hoping you’d come to that conclusion before she knocked.
`,[O("Ask Lenore to take the lead at the crossing","landing",{flag:"lenore",ties:1}),O("Take Mara and follow Ada’s instructions rather than Lenore’s","landing",{flag:"mara",resolve:1})]),
landing:S(2,"SATURDAY · 11:04 P.M.","Where the lane disappears",`
Beyond the ferry landing the old lane runs straight into the reservoir. White lines show beneath the water for six feet and then stop. Here there is no bridge to cross. The stone causeway is above you, and a flight of narrow maintenance steps takes you to the face of the retaining wall beneath it. Each step has a yellow number on the riser. The bottom two are wet.

At the foot of the steps is the lower gate: an iron grille rising vertically in guides on either side of a brick arch. Behind it runs a dry gallery into the pump rooms. You can see the floor by the light of a lamp on the other side. The grille keeps people out; the steel valves that hold the water back are somewhere deeper in the works. There is a place for a key on the jamb, above a plate that says RELEASE FROM INSIDE ONLY. Ada's key will open the rooms beyond; it won't move this thing.

A small bell hangs from the roof of the arch, with a wire running up to the winch. At the first ring a man on the other side moves to the wall to clear the path. Another man touches his shoulder and speaks. The first man greets him twice in exactly the same voice, pauses, and goes back the way he came. You want to ask the person beside you whether they saw it too. You decide you can ask once you're out of their hearing.

The gate opens. At the second ring it will close.
`,[O("Watch one more circuit before crossing","culvert",{notice:1},"notice"),O("Use the opening while you have it","culvert",{resolve:1},"resolve")]),
culvert:S(2,"SATURDAY · UNDER THE CAUSEWAY","The narrow passage",`
Inside the gate there is a place to hang a coat. The hooks are numbered all the way to sixteen. Some are empty; some hold stained overalls; one holds a school blazer with a yellow ribbon tied around its sleeve. You count the hooks twice because you are afraid of what you would have to count if the clothes weren't here.

You go under a beam low enough to put a hand on your head as you pass. On the other side, the tiles are dry. Somebody has set jars of preserves upside down on newspaper to cool, against a wall of stone whose far side is an immense mass of moving water. The stillness is not peace. It is what happens when nobody is permitted to move except in their assigned room.

At a fork, you have time to open a service door for anyone who may need it or go straight to the sound of crockery. Whoever arranged the passage expects visitors to be escorted in and escorted out. Ada, who used to make you untie the spare boat before stepping into the first one, would have an opinion about that.

You can smell strong coffee ahead, and underneath it a sweet iron odor you have smelled once before, when a bicycle accident took the skin off your knee.
`,[O("Unbolt a way out before going farther","witness",{flag:"exit",ties:1}),O("Follow the sound of crockery toward Ada’s room","witness",{resolve:1})]),
witness:S(3,"SUNDAY · JUST AFTER MIDNIGHT","An unsuitable witness",`
It isn't a coffin you find. It is a man in a grey coat eating nothing from a dinner plate. Opposite him sits a woman with a clean white dressing over her wrist. He speaks to her with the patience of a physician. When she turns her arm away, he moves faster than a body is made to move. She looks at the ceiling while he drinks.

You look for a transfusion tube, a needle, a trick of the light. The woman sees you in the doorway and tells you to go. The man lifts his head. “Elias Vale,” he says. It is the same voice that made the guard repeat himself. You ask the woman her name instead. “June,” she says. Only then do you let yourself think the plain word: vampire. It sounds childish in your head. The blood on his cuff does not.

Vale lifts the receiver of the wall phone. The inner doors click shut, one after another. He tells the guard you are a visitor to one room only, and asks whether you want to see your aunt alive. He doesn't raise his voice. The offer is designed to make it sound as if you asked him to lock everything else.

“The town has a bargain,” he says. “When I took charge, there were people feeding in cars outside the dance hall. Now I can account for every person who comes down these stairs.” He believes that is the part of his answer you should find reassuring. June presses her wrist against the table.

He will let you speak to Ada because he wants you to persuade her to sign. A man at the end of the hall turns a key and waits for you to come to him. You still have a few seconds with June.
`,[O("Stay beside June until the bleeding stops","ada",{humanity:1,flag:"june",ties:1}),O("Ask Vale why June could not refuse","ada",{resolve:1,flag:"challenged"})]),
ada:S(3,"SUNDAY · THE ROOM WITH THE WINDOW","Your aunt’s terms",`
Ada is sitting upright in a small bed beside the room’s fake window. It is a box of translucent glass with a lamp behind it, designed to make it possible to wake up at what feels like morning. When she sees you, her first expression is annoyance, which is how you know it is really her. “All that traveling,” she says, and draws you down by the seam of your coat.

You tell her about the chalk. She closes her eyes. The mark means a household has been assigned its turn under an agreement made by the council, Vale, and the handful of mortals they trusted with it. Once, during the flood, names were nominated for protection. Over time, the list became a way to ration silence and blood. Families could volunteer on behalf of people who didn't know their names had been put forward. Ada found out about Tom while it was already happening.

She gives you two halves of a notebook cover. The book itself is locked in the pump office, and Lenore has its key. Ada wrote the last clean copy to prove whose permission was never asked. “I came here to get a person out,” she tells you. “You can imagine my feelings about becoming one more person who has to be retrieved.”

Her feet are bare. You give her your socks, and while she pulls them on she tells you to listen. The guard stops to answer the phone every time it rings three times. Lenore has already called it twice, testing to see whether he still will. Ada points out the laundry hatch at the back of the room: somebody made it wide enough for a hamper, and the shelves on the other side lead to the pump office. “You can get up there,” she says. “I need the stairs, and I can use a good minute’s head start.” You tell her what you actually mean to do with the time she and Lenore are buying.
`,[O("Promise to get Ada and the others out together","lenore",{ties:1,flag:"all"}),O("Promise to put the record beyond Vale’s reach","lenore",{proof:1,flag:"record"})]),
lenore:S(3,"SUNDAY · PUMP OFFICE","What Lenore owes",`
Lenore is already at the pump office, pretending to reconcile a drawer of keys. Through the wall you hear the guard call in the room numbers in order. He won't reach this one for another minute. Lenore taps a page where she has entered the wrong number twice on purpose. It isn't the first time she's used a clerical mistake to buy somebody a little time.

You ask her how a man like Vale gets to give orders. “There’s a court in the city. Vampires run it, though they prefer Kindred when they’re being polite. It calls itself the Camarilla. It lets its Princes set the rules in their territories, so long as they keep mortals from discovering what they are.” She taps the page, next to the invented room number. “That rule is called the Masquerade. A reporter seeing him drink would break it. A mortal vanishing from a register isn’t their concern unless somebody can make the vanishing dangerous to them.”

“And the people at the mill?” You show her the split-pearl mark Ada left beside the number. “The Anarchs. Vampires too. They don't accept that a Prince gets to settle everybody’s affairs. A group of them keeps the mill; a woman there called Miriam has kept a way out open before. That doesn’t make her harmless. Ask what she wants before you ask what she’ll do for you.”

Lenore says she can walk in daylight. Vale’s blood slowed her aging, and for a long time she considered that a fair price for keeping his books. When June was put on the list a second time, Lenore was the person who copied the entry. She isn't asking you to say that helping now makes it even.

A red tab marks the current night. One of the names belongs to June, one to Ada. The third is yours, carried forward from a line marked declined by guardian. Lenore puts down two keys. One opens the record cabinet and one leads to the service corridor. Out in the hall the guard has arrived at the next door.
`,[O("Make a copy of the entries before moving the book","ledger",{proof:1,flag:"copied"},"notice"),O("Let Lenore guide you to the people still on the list","ledger",{ties:1,flag:"lenore"},"ties")]),
});
