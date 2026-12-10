"use strict";
const CHAPTERS=["The Road Back","People Who Remember","The Second Bell","Below the Waterline","The Price of Morning","What Remains"];
const S=(ch,when,title,body,options)=>({ch,when,title,body:body.trim(),options});
const O=(label,to,changes={},test=null)=>({label,to,changes,test});
const SCENES={
start:S(0,"FRIDAY · COUNTY ROAD 6","The road into Bellwick",`
The bus stops a mile short of town. The driver tells you this is as far as he goes on Fridays, though the timetable taped behind his head says otherwise. He reaches across the aisle to lift your suitcase down. The kindness makes it harder to ask what, exactly, happens on Fridays.

Bellwick lies at the bottom of a long fold in the land. Beyond the roofs, the reservoir looks like a piece of dull tin. You remember an orchard there. There was a boy who could climb higher than you and a pear tree with a bent branch that took your weight. The water came after you left. Twenty-seven years is enough for a valley to acquire a different shape and for a child to acquire an entirely different face. You are counting on the second part.

In your coat is a letter from a solicitor. Your aunt Ada is missing, her taxes are paid, and you are the only relative they could find. The envelope also contains something the solicitor did not mention: a strip from a yellow measuring tape, cut at the height you reached on Ada’s kitchen wall the last summer you were here.

The driver leaves the doors open. Through the gap between the hills you can see the stone arches of the causeway below and the roofs on the far bank. An old footpath cuts away from the paved road beside the bus stop. You have time to ask him one more thing before he turns the bus around.
`,[O("Ask the driver why he won’t cross the bridge","road",{notice:1,flag:"driverTiming"}),O("Take the old footpath and see what survived","road",{resolve:1,flag:"maintenancePath"})]),
road:S(0,"FRIDAY · THE CAUSEWAY","A place on the map",`
On the near bank, the pavement leading to the bridge narrows around a pear tree. Its roots are in the verge, but the trunk leans into the approach railing, the iron buried in the bark. The council could have cut it down. Instead someone poured new concrete in a careful circle around its roots. You put your hand on the bark. The tree is warm from the last of the afternoon, as if something inside it is still keeping summer hours.

Across the water a man in a council jacket picks litter from the verge. He stops and watches you walk. When you get closer you recognize the particular turn of his mouth before you recognize anything else. Lewis Bell used to hide his spelling tests under the bridge so his father wouldn't see them. He is broader now, with one stiff knee and reading glasses hanging from a string.

“Didn’t think you’d come back,” he says. It would be kinder if he said you looked well. He takes your suitcase and puts it down on the dry side of the barrier. A chalk mark on the stone beside his boot has been refreshed so recently that the dust comes off on his cuff. It is not a warning sign you recognize. It is a row of four strokes, like days crossed off a calendar, with your aunt’s house number beside them.

You can see two ways through from here. The striped arm across the road stops vehicles, not pedestrians. Beyond it is a brick hut in which someone has left a cardigan over a chair. Below the parapet, steps lead down to a separate barred door set high in the reservoir wall. A sign, half lost in the ivy, reads INSPECTION WALKWAY. You ask what the door is for. Lewis looks at the steps before he says he never called it a gate.

He rubs the chalk out with his sleeve. Only then does he ask where you're staying.
`,[O("Ask Lewis what Ada was like these last few years","street",{ties:1,flag:"lewis"}),O("Ask about the chalk instead","street",{notice:1,flag:"chalk"})]),
street:S(0,"FRIDAY · HIGH STREET","The things still open",`
The high street smells of wet wool and bread cooling behind glass. There is a charity shop where the butcher stood, and the butcher’s old white tiles are still visible between the racks. In a window painted with the words A. BELL, RADIO & REPAIR, Lewis’s daughter Mara is winding copper around a spool. She holds it up to the light and judges it with the patience of someone who has owned a great many badly made things.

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
house:S(0,"FRIDAY · ADA’S HOUSE","The kitchen wall",`
The lock needs lifting before it turns. You remember this in your wrist, not in words. Beside the door Ada has left her gardening shoes facing outward, ready for feet. On the hall table sits a bowl of loose buttons, foreign coins, and keys too small to have belonged to any of her doors.

She moved the kitchen table to make room for a second chair. Beneath the measuring marks on the frame, you find a tall line with no name. It is penciled on masking tape, and the tape is newer than the paint. Ada always washed her pans while they were still warm. One is clean on the rack. There is an unopened carton of milk in the refrigerator, two weeks past its date.

You make yourself tea and carry it from room to room, learning the distance your own footsteps travel. In the front bedroom the bed is stripped. The blankets are folded instead in the pantry, on a camp cot wedged between the sacks of flour. A string has been tied from its metal frame to the handle of the back door. It might tell somebody when the door opens. It might be there to keep someone from opening it quietly.

Behind the kitchen clock you find an envelope with your name and a date from three days after Ada was reported missing. The gum on the flap has been dampened but never pressed closed. You can read it now, or wait until you can recognize which of your hands is shaking.
`,[O("Open Ada’s envelope at the kitchen table","letter",{resolve:1}),O("Check the house and then read it by the stove","letter",{notice:1})]),
letter:S(0,"FRIDAY · AFTER DARK","Instructions for breakfast",`
The letter begins with instructions for a leaky tap and ends, at least at first glance, with the old recipe for oat bread. Between them there are five lines that are not quite sentences: Nell has the outside key. Keep the chain on. Don't let them make it sound like I volunteered. There is a name you will recognize. You are allowed to ask what for.

An unmarked sheet has been folded inside the recipe. It is the name of the lower road, which now runs underwater, and a time: 11:10. Ada has drawn a tiny teacup beside it. She used to mark a place like that if she expected to wait and wanted you to bring something hot. The domesticity of the drawing is more convincing than any signature.

At eleven, footsteps stop outside. There is no knock. Something soft is placed against the door. You stand at the hall window without moving the curtain and let your eyes get used to the dark. From where you are, you can see a pair of shining shoes, a wet hem, and the silhouette of a person leaning down to see if the light beneath the door will go out.

By the time you are ready to say hello, the step is empty. A clean tea towel has been left folded on the mat. At its center is a warm brass key.
`,[O("Keep the key and leave the chain on","morning",{flag:"key",resolve:1}),O("Write down the time and what you saw","morning",{flag:"key",notice:1})]),
morning:S(1,"SATURDAY · FIRST LIGHT","What daylight allows",`
You sleep for perhaps two hours, in your clothes, and wake to a sheepdog announcing the bakery van. Outside, Ada’s chrysanthemums have caught rain in their centers. For a little while the house feels only untended. You change your shirt and open the curtains in all the rooms, including the front bedroom, to make up for having been afraid of it.

Mara arrives with two rolls and a printout of Ada’s last repair ticket. If you have not met her properly yet, she introduces herself and gives you the roll with more butter. On the ticket Ada wrote a second contact number. It belongs to the old council exchange, which was disconnected before Mara was born. The ticket also has the name Mr. Vale in the billing box. Nobody here calls a customer mister unless the man gives them a reason.

“Did you get a brass key?” Mara asks. Ada had her cut two just like it for the old council locks. She sets hers beside the one from your doorstep. They match down to a chipped tooth. “The archive has a side door. The room below the reservoir probably does too. After the flood the council was supposed to change the locks. People send a surprising number of invoices for things they haven’t done.”

The dog has moved on to the postwoman. Across the lane a child in a yellow raincoat stamps water out of a loose paving stone. You are relieved to find that it makes exactly the sound you expect. Mara offers to show you around. She knows which people will talk as long as you aren’t seen listening. First, though, she has something for you at the provisions shop.
`,[O("Let Mara in on Ada’s letter","shopfront",{ties:1,flag:"mara"}),O("Show her the key but keep the letter private","shopfront",{resolve:1})]),
shopfront:S(1,"SATURDAY · ADA’S PROVISIONS","The first tally",`
The gilt lettering has lost the bottom of its P. Behind the glass, three jars of preserves stand in the kind of perfect line that makes you think someone was called away in the middle of setting out the rest. Mara takes a little steel key from the lining of her coat. This one, she says, is for the shop, not the council buildings.

She lifts a loose corner of the till mat. Under it is a note Ada dated the week she disappeared. If she was gone by Saturday, she wanted you to take over until she could turn the sign herself. Below that, in slightly smaller handwriting: The change tin is for stock. Don’t spend it twice. You take a moment to get past the word “until.”

The ledger is open at the first page of the week. Ada ruled a column for what was on the shelf, one for what she paid, and one for the price on the tag. A local restock can go straight on the shelf; a larger supplier order arrives the next shop day. “And the tags are yours to change,” Mara says. “Just remember people can walk past a price as easily as they can walk past a closed door.”

You can take over without opening this minute. People are already setting up across the square, and Ada’s missing-person notice is still pinned crookedly on the post outside. You put a pencil beside the till. There will be time to decide what to put in the window.
`,[O("Take the shop key and keep Ada’s ledger","square",{flag:"shopTaken"})]),
square:S(1,"SATURDAY · MARKET SQUARE","The Saturday market",`
Under the striped awning, a man cuts a wheel of cheese with a wire. The wire makes a sound like a plucked string. Beyond him, a girl counts change into a man's open hands while he reads the prices back to her slowly for practice. Every small place says it is dying. The market goes on furnishing evidence to the contrary.

Mara pinches the bridge of her nose while she thinks. Ada was asking about the old reservoir maps and the roster at St. Orison’s church. She was also the last person known to have spoken to the ferry tender, a man who sold a perfectly good business in the middle of the summer and left his lunch in the boat. Mara unfolds three street plans over an empty crate. The lower lane used to run straight through the orchard; when they flooded it, they built the causeway for traffic and kept the old pump gallery for maintenance. On one plan a rectangle marked LOWER ACCESS sits beneath the bridge. On the newest plan the rectangle has vanished, though yesterday you saw a barred door in exactly that spot.

Across the square stands a woman with a straight back and the stillness of somebody waiting for an appointment. At this distance her dress looks black, but where the light gets through the awning you can see it is the color of dried cherries. She carries a closed umbrella in one hand. There is a crowd between you, and it takes remarkably little time for the crowd to forget where she is.

You decide to follow Ada's work rather than the woman. All three places will be open before the midday bell. The interrupted habits of ordinary people are easier to read when you can still see where they were meant to go.
`,[O("Start at the public archive","archive",{visit:"archive"}),O("Start with the names at St. Orison’s","church",{visit:"church"}),O("Start with the abandoned ferry","ferry",{visit:"ferry"})]),
archive:S(1,"SATURDAY · PUBLIC ARCHIVE","The books that don't match",`
The brass key opens the archive side door. Inside, a volunteer is eating rye crackers over a wastebasket. He puts the lid on his tin and asks a question Ada taught you to answer in childhood: who had the last slice? “Whoever cut the loaf,” you say. You have no idea why that was the right answer, but he gives you a pair of cotton gloves and shows you the right cabinet.

Bellwick has two official copies of the grant that made the reservoir possible. On the public copy, compulsory purchase applied down to the old pear orchard. On the working copy, there is a ninth parcel, a square the size of a kitchen garden, marked as never to pass from the hand of L. Vale. The signatures are twenty-six years apart. The one in the working copy presses so hard at the final turn that the ink has bitten through the paper.

The volunteer has penciled “same hand” on a slip he uses as a bookmark. When he sees you notice it, he turns his own hand over as though he might find an explanation there. He says Ada asked him to compare the two and then took the key to the overflow building.

You turn the parcel number over in your head before giving him back his gloves. He puts the crackers away with such deliberation that you nearly miss him telling you to look beneath the crosswalk when the water goes down.
`,[O("Take a close copy of the exception and the signature","return1",{proof:1,flag:"parcel"}),O("Ask the volunteer to testify if you find Ada","return1",{ties:1,flag:"archivist"})]),
church:S(1,"SATURDAY · ST. ORISON’S","Bread for the absent",`
The church smells of damp candles and the orange peel somebody tucked under a radiator to sweeten the air. Fourteen paper grocery bags stand behind the last pew. Each has a name, a preferred kind of bread, and a small drawing so a volunteer who can’t read can still get it right. Ada’s bag has a teacup. It hasn’t been collected.

Father Colm is not a priest anymore, he tells you, only the person who knows where to shut off the water. He takes you down through a room of stacked chairs to a shelf of narrow registers. He cannot explain why the same names turn up at such regular intervals. He can show you the changes he made, when his handwriting was newer, at other people’s request. There are whole families who appear in the book first as living and afterward as absent, never dead. Their bags can be made up, but nobody is permitted to move their names to the other list.

Colm has a method for getting through this conversation. He lays his palms flat, leaves them there, and counts a few seconds silently before he speaks again. “She thought the empty line would protect you,” he says. He shows it to you. You have known the exact length of Ada’s handwriting since you could spell. There is just enough room.

On the way out, you notice he has put your aunt’s bread into your hands.
`,[O("Ask Colm who told him not to write your name","return1",{proof:1,flag:"register"}),O("Ask him to keep the bags ready for anyone who returns","return1",{ties:1,flag:"colm"})]),
ferry:S(1,"SATURDAY · LOWER LANDING","What the boat kept",`
The ferry has been run up on sleepers. It lists slightly to port so rain drains out of a hole made for the purpose. Someone has removed the good cushions, but a float with a split seam still waits under one seat. The tender’s lunch has made a small, almost scientific rectangle of mold on the ticket booth’s countertop. Nothing here looks like a man making arrangements to leave town.

Under the tide chart, Mara finds a board salvaged from an old sign. On its underside the tender drew the lights he could see from the water at night: houses, pump buildings, the small high window in the chapel. You recognize the arrangement from the hill, except for one light he drew beneath water level. He tried the idea twice, erasing the first drawing with the side of his thumb. In the second one he included a room number.

Lewis has left a maintenance plank across the ditch. It takes you into the reed beds behind the landing. The water is still, but three strips of white cloth on the far railway bridge stream outward as though there is a hard wind. Mara counts them as if there should be four. When you ask what they are, she says, “I grew up with those.” As an answer it explains a great many things and tells you almost nothing.

You memorize the landmarks that would let you find the landing in the dark, when the inhabited part of town would be impossible to see from here.
`,[O("Mark the light and room number on your map","return1",{proof:1,flag:"watermap"}),O("Practice the crossing with Mara before you leave","return1",{ties:1,flag:"rope"})]),
return1:S(1,"SATURDAY · BEFORE NOON","Two things make a pattern",`
A café has set its tables in intervals so small that it is possible to reach for the wrong cup. You and Mara sit where you can see both sides of the square. Whatever you learned could, by itself, be paperwork or grief. You have had enough time away from Bellwick to discover how often family secrets are only the names people give to money.

Mara turns a sugar packet until its seam is parallel to the edge of the table. The other accounts matter, she says, because Ada refused to let any one person tell the whole story. She paid for ferry crossings she didn't take and volunteered for laundry at the church so she could listen to people whose own names didn't appear on stationery.

On another table somebody leaves a folded newspaper open to a report of a missing man. A waitress dries the newspaper as carefully as if the photograph is a person. Across the top of the printed date someone has written “Not again.” You watch the waitress decide not to throw it away.

The sound of the noon bell has begun to lift over the roofs. There is time for one more stop. You agree to make it an ordinary human errand as far as anyone watching is concerned, and bring something back that won't change merely because another person tells you it did.
`,[O("Compare the records at the archive","archive",{visit:"archive",unvisited:true}),O("Read the names at St. Orison’s","church",{visit:"church",unvisited:true}),O("Look for physical evidence at the ferry","ferry",{visit:"ferry",unvisited:true}),O("Meet Mara at the café with what you found","cafe",{minVisits:2})]),
cafe:S(1,"SATURDAY · THE SQUARE AFTER NOON","A table by the window",`
Mara spreads your findings out beside the cutlery. They look smaller in daylight than they did where you found them. That is disappointing, then reassuring. If you can live with the facts being ordinary for a while longer, they might be allowed to add up to something true.

She knows the surname Vale. There is a charitable trust with that name on the newer extension of the school and on the diesel generator behind the surgery. Last winter, when the boiler failed, Vale paid for a new one overnight. Two weeks later he sent the surgery a list of people the nurse was to move to the end of the queue. Mara knows because she was fixing the boiler timer when the nurse opened it. The nurse kept the list. She also kept the boiler. “If I tell you which part she could afford to turn down,” Mara says, “I’d have to make it up.”

The woman with the closed umbrella opens the café door. At noon she seemed to avoid sunlight; here she steps through a band of it like anyone else. For that you find yourself absurdly grateful. She pays Nell for a delivery to Ada’s house and gives Mara an envelope with no address. All she says to you is, “Your aunt measured that wall every year. She liked having some proof time went forward.”

The envelope contains a return bus ticket you could use tomorrow and an old crew pass for the ferry. Somebody has drawn a line through the boat and sketched stairs under the bridge next to 11:10. The pass is clipped to a ticket stub from the summer you were sent away. You set the current ticket face down. It feels important, for now, to be the one who turns it back over.
`,[O("Ask Mara to meet you after supper","supper",{ties:1}),O("Give Mara the vouchers and tell her where you’ll be","supper",{resolve:1,flag:"vouchers"})]),
};

