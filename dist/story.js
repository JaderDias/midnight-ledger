"use strict";
const CHAPTERS=["The Road Back","A Shop to Keep","The Missing","The Second Bell","Below the Waterline","The Midnight Ledger","The Price of Power","The Last Night","What Remains","The First Thirst","A Place Before Dawn","Names After Midnight","The Second Inquisition","The War for Bellwick"];
const S=(ch,when,title,body,options)=>{
  // The default reading also serves saves from before these decisions existed.
  if(typeof body==="function")return {ch,when,title,body:body({}).trim(),bodyFor:body,options};
  return {ch,when,title,body:body.trim(),options};
};
const O=(label,to,changes={},test=null)=>({label,to,changes,test});
const ADA_NOTE="If I’m still away on Saturday, mind the shop until I can turn the sign myself.\nThe change tin is for stock. Don’t spend it twice.";
const SCENES={
start:S(0,"FRIDAY · COUNTY ROAD 6","The road into Bellwick",`
“End of the line.”

You look up from the solicitor’s letter. A narrow road runs down to a reservoir, with the roofs of Bellwick visible on the far bank.

“I thought the bus went into town.”

“Normally it does.” The driver opens the luggage compartment. “Not on Fridays.”

It has been twenty-seven years since you were here. The reservoir occupies what used to be an orchard. You remember stealing pears with a boy whose family lived near the river, and Ada making you bring back the ones you hadn't eaten.

The driver sets your suitcase beside the road. “Someone expecting you?”

“My aunt. Ada. Her solicitor wrote to me. She's gone missing.”

He recognizes the name. “Ada from the provisions shop?”

You nod. The letter says her bills are paid, but nobody has seen her in weeks. The solicitor has asked you to look after her affairs until the police have something more definite to tell you. He enclosed a strip from an old yellow measuring tape, which Ada had left with her papers. It makes you think of the kitchen doorway, where she recorded your height every summer.

The driver glances down at the causeway. “You'd better get there before dark.” He hasn't closed the doors yet. An old footpath beside the bus stop offers another way down.
`,[O("Ask the driver why he won’t cross the bridge","road",{notice:1,flag:"driverTiming"}),O("Take the old footpath and see what survived","road",{resolve:1,flag:"maintenancePath"})]),
road:S(0,"FRIDAY · THE CAUSEWAY","A place on the map",`
A pear tree leans into the railing at the approach to the bridge. You recognize its crooked trunk. The reservoir took most of the orchard, but somebody saved this tree when they laid the new pavement.

“Didn't expect to see you again.”

A man in a council jacket stands beside the striped barrier. It takes a moment before you recognize Lewis Bell. He was already working for the council during your last summer here; sometimes he let you and the other children shelter in the hut when it rained. Now he has reading glasses on a string and a bad knee.

He asks about your journey and offers to take your suitcase. You ask about Ada.

“She hasn't opened the shop in three weeks,” he says. “I went round when she missed her usual walk. Nobody answered.”

“Did you tell the police?”

“Course I did. They told me to wait.”

Beside his boot someone has chalked four strokes on the stone. Underneath, in smaller letters, is Ada’s address, 14 Old School Road. Lewis notices you looking at it.

The arm across the road stops vehicles, not pedestrians. Beyond it is a brick hut with a council jacket hanging over a chair. Below the parapet, steps lead to a separate barred door marked INSPECTION WALKWAY.

“What’s that for?”

“Reservoir maintenance.” He looks at the hut, then rubs the chalk away. “Go and get settled. We can talk properly tomorrow.”

You have time for one more question before he returns to work.
`,[O("Ask Lewis what Ada was like these last few years","street",{ties:1,flag:"lewis"}),O("Ask about the chalk instead","street",{notice:1,flag:"chalk"})]),
street:S(0,"FRIDAY · HIGH STREET","The things still open",`
High Street smells of wet wool and bread cooling behind glass. There is a charity shop where the butcher stood, and the butcher’s old white tiles are still visible between the racks. In a window painted with the words A. BELL, RADIO & REPAIR, Lewis’s daughter Mara is winding copper around a spool. She holds it up to the light and judges it with the patience of someone who has owned a great many badly made things.

On the opposite side of the street, the Bream Inn has kept the same door handle. Its brass fish fits into the palm of your hand. You had to reach up to touch it once. There is a grocery delivery half inside the doorway and a blackboard that reads Rooms, hot meals, no questions after ten. The last part is written in a different hand.

The solicitor has left you Ada’s key, but sunset is close and you have not eaten since the station. Somewhere behind the houses a hammer strikes three times, pauses, and strikes again. A woman putting away a café table stops at the third strike. She waits for the fourth and then goes on wiping the tabletop.

You could go to the house hungry and get it over with. There is also something to be said for finding out what people say when you are still a guest, not Ada’s unfinished business.
`,[O("Go to the inn and ask for a meal","inn"),O("Introduce yourself at the repair shop","repair",{ties:1})]),
inn:S(0,"FRIDAY · THE BREAM INN","A place laid for you",`
The woman behind the counter introduces herself as Nell Pike. She puts a bowl of leek soup in front of you before you order, explaining she makes too much on Fridays. You wait until she has turned away before trying it. It tastes like the kind Ada made when money was short, with the green parts put through a sieve so nobody could complain.

A set of framed photographs hangs above the radiator. There are weddings, swim meets, a flood rescue conducted in a little aluminum boat. In a picture marked WINTER 1999, somebody has made room at the end of the table for Ada. The person in her chair isn't Ada. It is the tall, straight-backed woman presently sitting in the snug, warming an untouched glass between her hands. Twenty-seven years makes a difference to almost everyone in the photograph. It seems to have made none to her.

Nell catches you looking and turns the picture a fraction toward the wall. “Her mother,” she says. You nod because not nodding would require a story of your own.

As you put on your coat, the woman in the snug calls you by the nickname Ada used when you were too small to be embarrassed by it. She apologizes before you can answer. “You look like somebody I knew.”
`,[O("Thank Nell without asking her to explain","house",{ties:1,flag:"nell"}),O("Remember the date on the photograph","house",{proof:1,flag:"photo"})]),
repair:S(0,"FRIDAY · BELL’S REPAIR","The sound of a voice",`
Mara sets her spool down and shakes your hand as if you might have come to buy a toaster. She is in her early thirties and has Lewis’s knack of looking one inch to your left while she thinks. There are kettles labeled with the names of people who still need them, even though half the labels are old enough to have gone yellow.

Ada brought in a cassette recorder the week she disappeared. Mara replaced a belt and ran it for a minute to see whether it would take up tape. She plays you that minute. A woman's voice reads out figures. Rain ticks against a window. A second voice says, “Would you mind not using the past tense when I’m sitting right here?”

Mara presses stop. She could have told you it was nothing, but she puts the machine where you can reach it. Whoever recorded it has written DO NOT REWIND on the cassette with a pen used until it ran dry. Mara doesn't want a customer’s recording to become something everyone in town can ask her about. What she wants is an answer to a narrower question: Did Ada know what she was walking into?

You can’t tell her. But it is the first question anyone here has asked you that doesn't have an answer already loaded into it.
`,[O("Promise you’ll tell her what you find","house",{ties:1,flag:"mara"}),O("Ask her to label and keep the tape safe","house",{proof:1,flag:"recording"})]),
house:S(0,"FRIDAY · ADA’S HOUSE · OLD SCHOOL ROAD","The kitchen wall",`
The key sticks in the lock. You lift the handle a little and try again. The door opens.

“Ada?”

You know better than to expect an answer. Her gardening shoes are by the door, and the kitchen smells faintly of tea and furniture polish. The pencil marks on the kitchen doorframe are still there. You put a finger on the last one. Ada used to complain that you grew fastest between visits.

The kitchen table has been moved to make room for a second chair. Beside your old marks is a taller line on a strip of masking tape, with no name next to it.

Upstairs, her bed is stripped. Her suitcase is still in the wardrobe. A carton of milk in the refrigerator expired two weeks ago. Whatever happened, it doesn't look like somebody preparing for a long trip.

In the pantry you discover a camp cot and a string running from its frame to the handle of the back door. When you pull the handle, the string scrapes against the metal frame. You take a moment to check the window latches.

Behind the kitchen clock you find an envelope. Ada has written your name on the front. The date underneath is three days after she was reported missing. Someone has folded the flap down without sealing it.

There’s a face at the kitchen window. A man in a council cap, on his toes to see over the sill. You can sit under the lamp and make a show of opening an ordinary household bill, or find a blind spot in the kitchen before you unfold the paper. If he sees Ada’s handwriting, he’ll have something to report.
`,[O("Pass the envelope off as a bill under the kitchen lamp","letter",{resolve:1,onPass:"hidLetter",onFail:"letterSeen"},"resolve"),O("Find a place to read it out of sight by the stove","letter",{notice:1,onPass:"hidLetter",onFail:"letterSeen"},"notice")]),
letter:S(0,"FRIDAY · AFTER DARK","Instructions for breakfast",`
My dear,

If you're reading this, the solicitor has finally managed to find you. I'm sorry to bring you back to Bellwick like this.

Speak to Mara Bell at the repair shop. She has something of mine. Nell has the outside key, so don't be frightened if she comes round with food. Keep the chain on for anyone else.

Don't sign anything the council gives you, even if they make it sound perfectly reasonable. Above all, don't believe anyone who tells you I left willingly.

I had hoped you would never need to know why I sent you away.

Love, Ada

Folded inside the letter is her recipe for oat bread and a scrap of paper marked ORCHARD LANE. The lower end of that road is under the reservoir now. Beside it she has written 11:10 and drawn a little teacup. She used to draw one when she wanted you to bring her something hot while she worked.

You check the clock. At eleven, footsteps stop outside. Nobody knocks. From the hall window you can see polished shoes and the wet hem of a coat.

By the time you reach the front door, the visitor has gone. A folded tea towel lies on the step. In it is a warm brass key.

You bring it inside and leave the porch light on.
`,[O("Keep the key and leave the chain on","morning",{flag:"key",resolve:1}),O("Write down the time and what you saw","morning",{flag:"key",notice:1})]),
morning:S(1,"SATURDAY · FIRST LIGHT","What daylight allows",`
You sleep for perhaps two hours, in your clothes, and wake to a sheepdog announcing the bakery van. Outside, Ada’s chrysanthemums have caught rain in their centers. For a little while the house feels only untended. You change your shirt and open the curtains in all the rooms, including the front bedroom, to make up for having been afraid of it.

Mara arrives with two rolls and a printout of Ada’s last repair ticket. If you have not met her properly yet, she introduces herself and gives you the roll with more butter. On the ticket Ada wrote a second contact number. It belongs to the old council exchange, which was disconnected before Mara was born. The ticket also has the name Mr. Vale in the billing box. Nobody here calls a customer mister unless the man gives them a reason.

“Did you get a brass key?” Mara asks. Ada had her cut two just like it for the old council locks. She sets hers beside the one from your doorstep. They match down to a chipped tooth. “The archive has a side door. The room below the reservoir probably does too. After the flood the council was supposed to change the locks. People send a surprising number of invoices for things they haven’t done.”

The dog has moved on to the postwoman. Across Old School Road a child in a yellow raincoat stamps water out of a loose paving stone. You are relieved to find that it makes exactly the sound you expect. Mara offers to show you around. She knows which people will talk as long as you aren’t seen listening. First, though, she has something for you at the provisions shop.
`,[O("Let Mara in on Ada’s letter","shopfront",{ties:1,flag:"mara"}),O("Show her the key but keep the letter private","shopfront",{resolve:1})]),
shopfront:S(1,"SATURDAY · ADA’S PROVISIONS · 18 HIGH STREET","The first tally",`
The gilt lettering has lost the bottom of its P. Behind the glass, three jars of preserves stand in the kind of perfect line that makes you think someone was called away in the middle of setting out the rest. Mara takes a little steel key from the lining of her coat. This one, she says, is for the shop, not the council buildings.

Mara lifts a loose corner of the till mat. Underneath is a note in Ada’s hand, dated the week she disappeared. The last two sentences are squeezed in along the bottom.

${ADA_NOTE}

You go back to the word “until” and trace the groove her pen left in the paper.

The ledger is open at the first page of the week. Ada ruled a column for what was on the shelf, one for what she paid, and one for the price on the tag. A local restock can go straight on the shelf; a larger supplier order arrives the next shop day. “And the tags are yours to change,” Mara says. “Just remember people can walk past a price as easily as they can walk past a closed door.”

You can take over without opening this minute. People are already setting up across the square, and Ada’s missing-person notice is still pinned crookedly on the post outside. You put a pencil beside the till. There will be time to decide what to put in the window.
`,[O("Take the shop key and keep Ada’s ledger","square",{flag:"shopTaken"})]),
square:S(1,"SATURDAY · MARKET SQUARE","The Saturday market",`
The Saturday market is in full swing. Ada's missing-person notice hangs on the post beside the cheese stall. Someone has put fresh tape over one corner.

Mara brings three old street plans and spreads them over an empty crate. “Before Ada went missing, she asked me to repair a tape recorder and help her find three things. The archive has the reservoir purchase records. Colm at the church keeps the old household registers. And the ferry tender saw something from the water.”

“What happened to him?”

“He stopped turning up for work. The council says he sold his boat and left.”

You compare the plans. On the oldest plan, Orchard Lane runs all the way down to the river. The causeway was built after the flood, with a maintenance gallery underneath. One plan shows an entrance marked LOWER ACCESS. The newer plan leaves it out, although you saw a barred door in exactly that spot.

Across the square a tall woman with a closed umbrella watches the stalls. When she sees Mara look up, she walks away.

Mara folds the plans. “Let's not chase her. We know where Ada was looking. If we find out why, we might be able to work out where she went.”

The clerk at the café has promised to put the council’s date stamp on whatever you bring back by noon. You have time for two stops. A third will cost you the stamp.
`,[O("Start at the public archive","archive",{visit:"archive"}),O("Start with the names at St. Orison’s","church",{visit:"church"}),O("Start with the abandoned ferry","ferry",{visit:"ferry"})]),
archive:S(2,"SATURDAY · PUBLIC ARCHIVE","The books that don't match",`
The brass key opens the archive side door. Inside, a volunteer is eating rye crackers over a wastebasket. He puts the lid on his tin and asks a question Ada taught you to answer in childhood: who had the last slice? “Whoever cut the loaf,” you say. You have no idea why that was the right answer, but he gives you a pair of cotton gloves and shows you the right cabinet.

Bellwick has two official copies of the grant that made the reservoir possible. On the public copy, compulsory purchase applied down to the old pear orchard. On the working copy, there is a ninth parcel, a square the size of a kitchen garden, marked as never to pass from the hand of L. Vale. The signatures are twenty-six years apart. The one in the working copy presses so hard at the final turn that the ink has bitten through the paper.

The volunteer has penciled “same hand” on a slip he uses as a bookmark. When he sees you notice it, he turns his own hand over as though he might find an explanation there. He says Ada asked him to compare the two and then took the key to the overflow building.

You turn the parcel number over in your head before giving him back his gloves. He puts the crackers away with such deliberation that you nearly miss him telling you to look beneath the crosswalk when the water goes down.
`,[O("Copy the exception and signature before the ink smears","return1",{onPass:"parcel",onFail:"spoiledCopy"},"notice"),O("Ask the volunteer to testify if you find Ada","return1",{ties:1,flag:"archivist"})]),
church:S(2,"SATURDAY · ST. ORISON’S · CHURCH LANE","Bread for the absent",`
The church smells of damp candles and the orange peel somebody tucked under a radiator to sweeten the air. Fourteen paper grocery bags stand behind the last pew. Each has a name, a preferred kind of bread, and a small drawing so a volunteer who can’t read can still get it right. Ada’s bag has a teacup. It hasn’t been collected.

Father Colm is not a priest anymore, he tells you, only the person who knows where to shut off the water. He takes you down through a room of stacked chairs to a shelf of narrow registers. He cannot explain why the same names turn up at such regular intervals. He can show you the changes he made, when his handwriting was newer, at other people’s request. There are whole families who appear in the book first as living and afterward as absent, never dead. Their bags can be made up, but nobody is permitted to move their names to the other list.

Colm has a method for getting through this conversation. He lays his palms flat, leaves them there, and counts a few seconds silently before he speaks again. “She thought the empty line would protect you,” he says. He shows it to you. You have known the exact length of Ada’s handwriting since you could spell. There is just enough room.

On the way out, you notice he has put your aunt’s bread into your hands.
`,[O("Ask Colm who gave the order and get the date in writing","return1",{onPass:"register",onFail:"closedBook"},"ties"),O("Ask him to keep the bags ready for anyone who returns","return1",{ties:1,flag:"colm"})]),
ferry:S(2,"SATURDAY · LOWER LANDING · ORCHARD LANE","What the boat kept",`
The ferry has been run up on sleepers. It lists slightly to port so rain drains out of a hole made for the purpose. Someone has removed the good cushions, but a float with a split seam still waits under one seat. The tender’s lunch has made a small, almost scientific rectangle of mold on the ticket booth’s countertop. Nothing here looks like a man making arrangements to leave town.

Under the tide chart, Mara finds a board salvaged from an old sign. On its underside the tender drew the lights he could see from the water at night: houses, pump buildings, the small high window in the chapel. You recognize the arrangement from the hill, except for one light he drew beneath water level. He tried the idea twice, erasing the first drawing with the side of his thumb. In the second one he included a room number.

Lewis has left a maintenance plank across the ditch. It takes you into the reed beds behind the landing. The water is still, but three strips of white cloth on the far railway bridge stream outward as though there is a hard wind. Mara counts them as if there should be four. When you ask what they are, she says, “I grew up with those.” As an answer it explains a great many things and tells you almost nothing.

You memorize the landmarks that would let you find the landing in the dark, when the inhabited part of town would be impossible to see from here.
`,[O("Brace the splintered board and trace the light and room number","return1",{onPass:"watermap",onFail:"tornMap"},"resolve"),O("Practice the crossing with Mara before you leave","return1",{ties:1,flag:"rope"})]),
return1:S(2,"SATURDAY · MIDMORNING","A seat by the window",`
A café has set its tables in intervals so small that it is possible to reach for the wrong cup. You and Mara sit where you can see both sides of the square. Whatever you learned could, by itself, be paperwork or grief. You have had enough time away from Bellwick to discover how often family secrets are only the names people give to money.

Mara turns a sugar packet until its seam is parallel to the edge of the table. The other accounts matter, she says, because Ada refused to let any one person tell the whole story. She paid for ferry crossings she didn't take and volunteered for laundry at the church so she could listen to people whose own names didn't appear on stationery.

On another table somebody leaves a folded newspaper open to a report of a missing man. A waitress dries the newspaper as carefully as if the photograph is a person. Across the top of the printed date someone has written “Not again.” You watch the waitress decide not to throw it away.

The council clerk sits near the door with her stamp in a little velvet pouch. The ink pad is still wrapped in yesterday’s newspaper. She holds up one finger as you pass. One more stop before she has to catch her bus.
`,[O("Compare the records at the archive","archive",{visit:"archive",unvisited:true}),O("Read the names at St. Orison’s","church",{visit:"church",unvisited:true}),O("Look for physical evidence at the ferry","ferry",{visit:"ferry",unvisited:true}),O("Finish the search and compare notes at the café","cafe",{minVisits:2})]),
cafe:S(2,"SATURDAY · THE SQUARE AFTER NOON","A table by the window",`
The waitress brings over a sugar bowl. On the back is a blue imprint of the school crest. When you tip it for a better look, the spoon drops onto the table.

“Vale,” Mara says. “You've probably seen his name on the school extension.”

She tells you the Vale trust paid for a new boiler at the surgery last winter. A fortnight later a letter arrived asking the nurse to move several patients to the end of the queue. Mara was repairing the boiler timer when the nurse opened it.

“What did the nurse do?”

“Kept the letter. Kept the boiler, too. There aren't many people in Bellwick who can afford to say no to that kind of money.”

The tall woman with the umbrella enters the café. She steps through the sunlight, asks the waitress for a glass of water and leaves an envelope beside Mara’s cup. “For Ada’s visitor,” she says. Then she goes out.

Inside are a return bus ticket and an old crew pass for the ferry. Somebody has drawn stairs beneath the bridge and written 11:10 beside them. The pass is clipped to a ticket stub from the summer you were sent away.

Mara looks from the stub to you. “We should ask Lewis about this. But first let's get the shop open tomorrow. Ada knew everybody who came through that door. Somebody there might remember something that isn't in a file.”
`,[O("Ask Mara to help open the shop tomorrow","shopday",{ties:1}),O("Give Mara the vouchers for safekeeping","shopday",{resolve:1,flag:"vouchers"})]),
};

