"use strict";
Object.assign(SCENES,{
ledger:S(5,"WEDNESDAY · THE RED-TABBED PAGE","Each line a person",`
The columns are headed Height, Next of kin, Room. On its own it could be the register of any clinic. But the carbon packet underneath contains the notes Vale’s attendants weren’t allowed to send upstairs. June’s room number appears next to a tally of feedings. On the facing page, somebody has written that she saw his face. There are signatures for permission. None of them is hers.

You find Tom in Vale’s original ledger, at one of the page numbers Ada marked. He left the place below the reservoir with a nurse and took the northbound train. Years later he wrote to Ada from Leeds. He said that he had been trying to find a way to ask why she had not come for him sooner. Someone intercepted the letter and filed it with his entry. Ada didn't see it until last winter, when Lenore let her examine the book. At the bottom of the file is a note, penned in the same dark hand as the land grant, instructing him to be left alone if he never comes back.

In the next room somebody opens and closes a drawer. You take a painful breath and let it go very slowly. Tom is not here for you to rescue. He survived being taken, and he had to survive being ignored when he asked why. You can avoid making another story about him in which the living person disappears behind the evidence.

You close the folded letter over his address. A carbon-copy packet lies beside the book, and Lenore has left her satchel within reach.
`,[O("Take the ledger and shield the addresses","lockdown",{proof:1,flag:"redacted"}),O("Memorize the list and prioritize getting people clear","lockdown",{ties:1,flag:"all"}),O("Call in the fault. Get everyone and the signed records past Vale before he locks up","gatehouse",{switchboard:true,failTo:"lockdown",onFail:"valeTrail",difficulty:3},"notice")]),
lockdown:S(5,"WEDNESDAY · THE PUMP OFFICE","The first locked door",`
The latch drops as you reach the passage. Through the wired glass Vale holds up the keys without jingling them. Upstairs, the phone beside the coat hooks starts to ring. He tells you someone is checking the people in the lower ward against the book. If the names and the papers leave this room together, he says, the city will send somebody who won't trouble to learn the difference between a witness and a leak.

He unlocks Ada’s door. She takes precisely one step before he puts a hand on the frame. Everybody can see how much effort he is not making. He tells her to go home, if she will leave the ledger. She asks whether June can come too. He answers by putting the keys back in his pocket.

You could go after the book later, in the ordinary daylight when men like him are asleep. Vale knows that, and knows you know. There is a fire grate in his office. The paper inside it is still white around the edges.

The service corridor runs behind the office wall. You can try to make Vale hesitate by proving how much has been read, or go after the night porter before he chains the last way out. Neither will make him change his mind about what the town belongs to. You need him to look somewhere else for half a minute.
`,[O("Show Vale which ledger entry could bring the Prince’s Sheriff down on him","gatehouse",{onPass:"valeDistracted",onFail:"valeTrail"},"resolve"),O("Get the porter to move June before Vale issues a new order","gatehouse",{onPass:"porterHelps",onFail:"valeTrail"},"ties")]),
gatehouse:S(5,"WEDNESDAY · THE SERVICE GATE","A way out for more than one",`
At the end of the dry gallery there is a separate exit for equipment: a wire-mesh gate on a chain track, looking onto the mill tailrace. It is not the reservoir entrance you came in by. Through the mesh you can see the track that goes round the mill yard. The small personnel door in the gate is open a foot. One worker has his boot in the gap; the other is trying to straighten a twisted pulley chain.

June knows the worker with his boot in the door. She once repaired the pockets on his coat. For a moment he looks as if he might say her name. Then the wall telephone rings. Vale tells him to let Ada out, nobody else, and to write down the name of anyone who argues. You hear both sides because the worker has been instructed to repeat orders aloud.

Ada doesn't take the pass. She waits by the frame, holding a blanket around the handle so it won't ring if it moves. The other people stand behind her in stocking feet. Some of them have been told this is a drill. June walks the length of the line and tells them what she’s doing, so nobody has to follow without knowing where.

The breaker is near enough to reach. So is the worker with the boot in the door. If he sees your reasons, he can open the wide gate. If he refuses, you still have June and the small opening. But someone getting a clear look at you here gives Vale a way to find the people you take out.
`,[O("Ask the worker to disobey Vale and open the wide gate","refuge",{ties:1,onPass:"serviceClear",onFail:"valeTrail"},"ties"),O("Black out the corridor and take the smaller door","refuge",{onPass:"exit",onFail:"valeTrail"},"notice")]),
workTin:S(6,"WEDNESDAY · AFTER SUNSET · ADA’S SHOP","The green tin",`
You sleep through most of Wednesday. Just after sunset June rings from the farm. She left her sewing tin under the bed at the reservoir. Her mother’s thimble is in it.

“I asked a fellow there to bring it to the shop. Would you mind staying a bit?”

The last light has gone from the shop windows by the time the man comes. It’s the man who had his boot in the gate. You recognize the pocket June mended. He puts a green tin on the counter and a delivery form on top.

“He wants her forwarding address,” he says.

“Vale?”

The man nods. “I said I’d have to ask at the shop. He said that would do nicely.”

You ring the number for the mill. Three taps sound in the receiver.

“Drain line. Tell me what you need.”

You explain. The woman asks you to let him pick up the extension by the till so the three of you can talk.

“I could say it went missing between the ward and the gate,” the man says. “Comes out of my pay if he makes a fuss.”

“Or you sign for it at the shop,” says the woman. “Then Vale knows where June sends her friends.”

The man has brought his own pen. He takes the cap off and puts it carefully in his good pocket.
`,[O("Sign for the tin at 18 High Street and take the risk yourself","pinprick",{flag:"signedTin"}),O("Ask the worker if he’ll risk reporting the tin lost","pinprick",{flag:"lostTin"})]),
pinprick:S(6,"WEDNESDAY · LATE · ADA’S SHOP","The other side of the counter",`
Miriam comes to the back door with a loaf under her arm. You’ve been trying to get the tin into a paper bag without tearing it.

“June says wrap it in a tea towel,” she says. “Mara will take it up in the morning.”

“Does everybody at the mill listen in?”

“Only the ones who spend all day asleep and wake up dying for a bit of gossip.”

You laugh. As you pull the bag free, a dressmaker’s pin caught under the lid pricks your thumb.

The loaf hits the floor.

Miriam has both hands flat on the counter. Her fingertips are white against the glass.

“Get that under the tap,” she says.

You run cold water over your thumb. When you turn round she’s right behind you. You never heard her move.

“Miriam.”

She gets back behind the counter. Her lip has caught on a tooth. It takes her two tries to free it.

“I fed before I came out,” she says. “I thought I’d be all right.”

You wrap a clean cloth round your thumb. There’s a bolt on the inside of the stockroom door. The telephone is out here with her.

“Tell me what you want me to do,” she says.
`,[O("Have Miriam keep her hands on the counter while you dress the cut","nightwork",{flag:"stayCounter"}),O("Bolt the stockroom door and ask Miriam to call Mara","nightwork",{flag:"shutDoor"})]),
mill:S(6,"THURSDAY · THE OLD MILL","Where the river runs free",f=>`
Back at the mill on Thursday evening, you find Miriam mending a tear in the window screen. She hands you a cup of tea.

You ask what brought her to Bellwick.

“The Prince’s court sent me to find a runaway,” she says. “I found him. I handed him over. When I went back, they said he'd never arrived.”

She has been helping people leave Vale's territory ever since. Not all of the Anarchs agree with her reasons. Some want to take over the mill and replace Vale with somebody of their own choosing.

“I don't want another boss,” she says. “I want a road people can actually use.”

Mara’s van pulls into the yard. She has picked Ada up from the village and June from the farm for an agreed meeting at the mill. June brings a written statement and asks for a copy of the ledger page with her name. Ada has packed sandwiches. Mara will drive them back after they have finished going through the papers. You can go with them.

${f.signedTin||f.lostTin?"June slips a silver thimble on her finger and taps it on the table to get your attention. “Mara brought it up this morning. I’ve taken that pin out, by the way.”\n\n":""}Miriam asks what you’d give Vale in exchange for safe passage. “He can have my address,” you tell her. “He’ll have to ask the others for theirs.” She sets down her sewing.

“I could have done with you the night I handed that boy over. I’ve been looking for a partner on the night run.”

Mara calls from the yard to ask whether you need a lift. Miriam puts the needle through her sleeve for safekeeping. “I’ll be here tomorrow night as well, if you want to help with the calls.”

Three taps come from under the floor. “That’s my friend keeping the drain line,” Miriam says. “She heard about a man buying appointment names down by the landing.” The radio cuts in with a message about a late pickup for Beth’s brother. Miriam reaches for it too late to ask who sent the message.
`,[O("Help Mara get everyone into the van","human",{resolve:1}),O("Stay long enough to ask what Miriam wants from a partner","vigil"),O("Follow Miriam’s three taps to the drain keeper","underwell"),O("Check the pickup message at the Orchard Lane landing","trap")]),
human:S(6,"FRIDAY · THE DRY SHED","What your heart already knows",`
Mara has parked beside the shed. You pull on the spare socks from the bench and put your own shoes back on. Outside, June is asking where the driver will drop her off. You open the van door to join her.

Mara says that there's no honor in breaking into the next building if nobody will know what to do with the papers afterward. She has a friend in county records willing to meet her at the bus depot. June says she wants a copy with her name on it in her own keeping, not another helpful person deciding what she is now allowed to tell.

You spread the records out in the van and start separating the copies from the original. Nobody can make the record safe by making it smaller than it is. But you can make sure not everyone entrusted with it needs to be in the same room. Ada insists on carrying one sealed envelope in a bread bag. When you offer something sturdier she says, “People put bread down carefully.”

By the time you close the cargo door, the group no longer looks like a collection of people you got out of a difficult place. It looks like people deciding where to go next.
`,[O("Let June decide which evidence travels with her","counterplan",{ties:1,flag:"june"}),O("Make separate copies for each destination","counterplan",{proof:1,flag:"copies"})]),
vigil:S(6,"THURSDAY · THE MILL YARD","Someone has to go back",f=>`
Miriam sets the radio on the yard wall. A driver wants to know if the county bus depot has toilets that stay open after midnight. She tells him which door to use.

“Would I be driving?”

“Some nights. Other nights you’d be sitting on a doorstep with a person who can’t bear to leave, listening to me on here telling you it’s time to go.” She gives the radio a little shake.

“Hard to find people for that?”

“I’ve had offers. There’s a fellow up the valley who’d love that van. He’s got a list of people he’d like to put in it.”

“Why me?”

${f.stayCounter?"“Last night you were bleeding and I was close enough to have you. You told me exactly where to put my hands.” She lays them flat on the wall, a little way apart. “My friends usually tell me afterwards that I scared them.”":f.shutDoor?"“You bolted that door on me last night. I sat on the step thinking, well, that’s the last I’ll see of you.” She looks across at the light in the kitchen. “And there you were tonight, taking the chair by the door.”":"“You brought June out of there. You wouldn’t give up so much as an address to buy her a way out. I wish I’d had your sense at the start.”"}

${f.dayContact?"“And you’ve just offered to take the calls while I’m dead to the world. I’d gladly take you up on that.”":f.nightNetwork?"“Tonight you found us a spare driver just by sitting down with the book. I’ve been sending two cars up the same street for a fortnight.”":"“I could use somebody I trust on the other end of this radio.”"}

The driver comes back on. He’s found the door. He wants her to know they’ve put a ramp in.

“When there’s somebody on that doorstep and I’m shouting at you to hurry,” Miriam says, turning the volume down, “I reckon you’d make me wait.”
`,[O("Keep my life in daylight and help from there","human",{ties:1}),O("Ask whether she would turn you, and what it would cost","offer")]),
offer:S(6,"THURSDAY · BY THE MILL WHEEL","The terms of Miriam’s offer",`
“Yes,” Miriam says. “I’d turn you.”

She unfolds a piece of white cloth on the mill wall. Inside is a key to a room with bricked-up shutters. There are two initials scratched into the brass.

“Who was E. B.?”

“Edie Brook. Drove for me for forty years. When her hands got bad I used to do up the buttons on her coat. She’d make me turn round while she did the last one.”

She rubs the key between her palms, then lays it back on the cloth. “I buried her in March. I want somebody who’ll still be here in forty years. There. That’s the bit I’m ashamed of.”

She calls the act the Embrace. First you die. You wake needing human blood, and need it on days when the thought of taking it revolts you as much as it does now. Sunlight can destroy you.

“And what does the Prince say?”

“I haven’t asked her. She hasn’t given permission.” Miriam lets you sit with that. “The Camarilla calls it the Third Tradition, Progeny. Make a vampire without the Prince’s leave in her domain and the Sheriff can come for both of you. Not just the sire.”

“Does being an Anarch get you out of it?”

“It means I don’t recognize her right to decide. It doesn’t mean she can’t send someone here.” Miriam points upriver, where an old house stands dark. There’s a room there the mill keeps in reserve. She’d get you across the boundary if the Prince sent for you. She can promise you the room and her company. She can’t promise Hales will stop looking.

“What if I leave you in a year?”

“You might.” She works a loose thread free of the cloth. “Edie could have left any night she pleased. That was half the pleasure of seeing her headlights come round the bend.”

Miriam takes the key off the cloth. “If you want to go, go. If you want to think, I’ll wait. It’s cold out here. We can sit inside.”
`,[O("Refuse and join the others in the van","human",{resolve:1}),O("Ask her to wait while you think it through","consent")]),
consent:S(6,"THURSDAY · THE MILL CELLAR","What you want to keep",`
You sit on the bottom stair. Miriam stays on the far side of the room, where you could walk up the steps without brushing against her. There is a clock on a crate that runs slow. You watch it long enough to see the minute hand move twice. Nobody calls down to tell you what time it is.

Through the boards you hear Mara close one van door and someone else open another. It is still possible to be one of the people in the van. There will be another morning in which you can carry groceries into Ada’s shop, squint at a price on a piece of paper and be irritated by the sun. You hadn't thought of those things as possessions until you had a real way to give them away.

You ask Miriam what happens if you stop trusting her. “Then I teach you how to get through the first night without me standing over you,” she says. “That way you have somewhere to put that feeling when it comes.” She says she'll hear the word no from here. If you want the Embrace, you'll have to tell her that, too, without making it a promise about what you’ll become afterward.

The smallest sound in the cellar is your own heart. You can go upstairs and keep it. You can choose not to.
`,[O("Walk back upstairs and remain human","human",{resolve:1}),O("Choose the Embrace without the Prince’s permission","embrace",{turn:"Brujah"})]),
embrace:S(6,"FRIDAY · THE MILL CELLAR","The missing beat",`
You keep two fingers on your wrist while Miriam drinks. For a while you can feel each pull of her mouth there. The beats come further apart. In the gap between two of them you hear the little clock on the crate tick nine times.

You lose count.

There’s blood on your tongue. Miriam’s wrist is against your mouth and you’re holding on to her with both hands. She has to prise your fingers loose one at a time.

You find the spot on your wrist again. You try the other one. The clock goes on ticking.

Somebody’s running across the boards overhead. You can hear a heart hammering hard enough to hurt and for one lovely second you think it’s yours.

Mara stops at the head of the cellar stairs.

You know exactly where she’d be warmest. You can feel the soft hollow under her jaw against your tongue from six steps away. Your teeth catch on the inside of your lip.

Miriam puts an arm across the stairs.

How dare she.

You’ve got hold of the banister. You’re going to tear it out of the wall and hit her with it. A shower of plaster falls over your hand and down your cuff.

“Look at me,” she says.

You do. You like this woman. You’re still furious with her.

“Does that happen to you?”

“Yesterday I lost a whole door.” She waits for you to let go. “Welcome to the Brujah.”

She opens a pouch of blood for you. The first mouthful goes through you like the heat off Ada’s oven on a winter morning. You squeeze the pouch flat, then run a thumb along the seam to get the last of it. Upstairs, Mara’s heart slows. You can hear the clock again.

Ada calls your name.

Your mouth moves. Nothing comes out. Miriam touches her ribs and you remember to draw breath.

“Down here.”

It sounds so much like you that Ada starts down at once. Miriam picks up the key to the room with the bricked-up shutters. Her eyes are on your hand, back on the rail.
`,[O("Ask Ada to stop on the stairs and tell her what you chose","counterplan",{ties:1,flag:"truth"}),O("Ask Miriam to keep the stairs clear and help you through the Hunger","counterplan",{flag:"discipline",resolve:1})]),
plan:S(7,"SATURDAY · 03:16 A.M.","A plan that belongs to the living",`
You park on a road where an apple warehouse has left its lights on for a truck that isn't coming. Over the next hill stretches Bellwick, a strip of lamplight held between dark fields. If someone dropped a stone in the reservoir from here, you would not hear it. This close to town that feels more suspicious than it should.

Lewis has brought a copy of the inspection notice. This one has the crew’s start time written in the margin. “Five o’clock. I can hold them up at the bridge for a little while, but not all morning.” He puts his council keys beside the map.

Mara counts the exits by standing different objects on Ada’s map. The salt is the mill. A button is the bridge. You find the paper bus ticket and put it where the county investigator will wait. The idea is to move people first, and evidence in more than one direction. Everybody says the plan back in their own words, and only then do you find out how many different plans you had thought you agreed on.

There is time to make one last stop before you move. Your decision is not whose courage to trust, but whose work to make possible.
`,[O("Check on the households on Bridge Street","porches",{ties:1}),O("Get the copies ready to travel","press",{proof:1}),O("Make sure the old bridge route is still open","bridge",{notice:1})]),
porches:S(7,"SATURDAY · BRIDGE STREET · LOWER WARD","Leave the porch light on",`
At 12 Bridge Street the woman who opens the door already has all her children in coats. She wants to know if she should turn the heat off. You tell her to leave it on, because those words seem more useful than telling her everything will be all right. You tell her where the van waits and who is driving it.

Next door, an old man has started bringing in his plants. He has one arm and a sycamore growing in a tin, and he is trying to get both through the door at the same time. You make two journeys with him. The little tree feels too light to have mattered all these years, which is the reason you carry it carefully.

There are houses where nobody comes to the door. Sometimes you hear the television. Sometimes you see the curtains separate one finger’s width and close again. You learn to make a brief account of danger that a stranger can choose to believe, and to leave a way of reaching you if they don't.

June says something to the last woman, so quietly you cannot hear it. She leaves with them. A porch light remains on over an empty doorstep. It is the only one in the street.
`,[O("Go with June to the meeting point","cross",{flag:"warned",ties:1}),O("Leave a route note for those who want to follow later","cross",{flag:"warned",resolve:1})]),
press:S(7,"SATURDAY · THE BREAM INN","A witness, not a spectacle",`
Nell's printer leaves a clean white strip across every page. You solve this by printing the pages twice at different scales. Mara sorts the copies for the county investigator into three piles. Appointment notices, records of confinement, payments from Vale’s trust. June slips the feeding notes into a separate envelope for the vampire court.

June sits at the bar and writes down what happened to her in sentences so short that you can see where she took a breath. She leaves a line open for the names of people who assisted. “You can put it in your copy if you like,” she says, and folds the page so the blank line is hidden. You realize that you have been treating anonymity as something you can give someone, when it might be something they must be able to take back.

Nell sets three identical paper bags on the counter. Only one contains food. She says that if you can't tell which it is, the person who stops you on the bridge probably can't either. Then she makes you take the food, because she has known you since you were somebody else's responsibility and doesn't intend to stop now.
`,[O("Take the witness statements as well as the ledger copies","cross",{flag:"copies",proof:1}),O("Give June final say over which names leave town","cross",{flag:"copies",ties:1})]),
bridge:S(7,"SATURDAY · THE OLD BRIDGE","Something that can bear weight",`
The chalk at the bridge has been wiped away except for the line at the bottom, where the stone is rough. Lewis puts a hand into the same pocket three times before he remembers he no longer keeps cigarettes there. He tells you that the lower roadway will take a light van as long as it goes alone. Any lights on top of the hill would make it visible from the way you came.

You take a walk down the maintenance plank and hear water slap the underside. In the middle there is a board that isn't fastened. You set a knee on the dry railing, pull the board out and lay it crosswise to mark the gap. Lewis watches, shaking his head. “Last time you went that far out you were wearing a school jumper,” he says. It isn't a reproach. He doesn't tell you what happened the last time you were frightened.

When you have found the route you make him go back once without you. In the faint white of his shirt you see the difference between telling him the way is safe and letting him find out which parts to trust.

At the crest of the hill a headlight blinks off. Lewis says they usually leave the lights on when they want people to see them arrive.
`,[O("Set markers the van can follow without headlights","cross",{flag:"exit",notice:1}),O("Ask Lewis to ferry the people while you take the records","cross",{flag:"exit",ties:1})]),
cross:S(7,"SATURDAY · 04:32 A.M.","When the phones start ringing",`
The line at the warehouse gate was meant to be three people long. It is nearer to nine now. Somebody has heard about June. Somebody else has come because Nell pointed at a chair without asking whose side they were on. Lewis sticks his head out of the loading office, the blue telephone’s cord stretched taut: the company has taken the depot off the route for the rest of the night. Someone will have to persuade the depot to open from the inside.

Vale has changed his coat. He stands by an idling council car with a new emergency order in a plastic sleeve. Two men are trying to persuade Mara to hand over the van keys on the strength of the signature at the bottom. Vale tells you privately that he'll withdraw the order for the ledger. He can still make the lower ward safe, he says. It is the same offer he made below the reservoir, with the people you managed to reach now standing close enough to hear the price.

Then June says, “He means the addresses as well.” Vale corrects her too quickly: only the names they need to confirm who was present. A few people near the gate hear exactly what they were supposed to be protected from. Lewis hangs the handset back on its hook so it won't keep knocking against the wall.

June takes you by the elbow. “Where do I go to give my statement?”

At the bus depot, the county investigator can open a case against Vale’s trust for locking people up. At the old courthouse on Market Square, the Camarilla will hear evidence about the feeding. Only the Prince’s court can strip Vale of his right to hunt.

Behind June, a child is trying to haul a suitcase up the step into the van. There’s still time to get everyone out by the service road if you leave now.
`,[O("Get a witness through to the county investigator at the depot","public",{onPass:"valeCountered",onFail:"valeTrail"},"ties"),O("Bring the charge against Vale to the vampire court","court",{onPass:"valeCountered",onFail:"valeTrail"},"resolve"),O("Find the way around Vale’s roadblock before the van moves","escape",{onPass:"valeCountered",onFail:"valeTrail"},"notice")]),
public:S(8,"SATURDAY · COUNTY INVESTIGATOR","What a record is for",`
At the bus depot the county investigator sets down her thermos and opens a notebook. “Give me one address,” she says. “Somewhere I can ask for the duty roster.”

June shows her the address on the appointment notice. The investigator writes it down and asks who else was there that night.

Behind you the sky is beginning to thin. Mara has made a list of who can be reached through whom, without leaving all the numbers in one document. Whoever stays behind must trust the person crossing the parking lot with the first folder. Nobody says completely what that trust costs.

You could ask for a sealed meeting and keep the details in the hands of people who can protect the witnesses. You could get the date and the records onto the public record quickly, making it more difficult for the investigation to die in a drawer. The difference is not courage. It is which doors you give other people the right to close.

June taps the folder in your hand. She says, “I'm not in there by accident this time.” The notes about feeding aren’t in the packet, whichever way you file it. June has kept them apart from the testimony she agreed to put in the county’s hands.
`,[O("Put the documents on record with witness consent","end",{ending:"daylight",failEnding:"keep"},"notice"),O("Keep names sealed and secure independent testimony first","end",{ending:"daylight",failEnding:"keep"},"ties")]),
court:S(8,"SATURDAY · THE VAMPIRE COURT","A promise in the right room",`
Once the cleaner’s footsteps die away on the steps of the old courthouse, the officer leads you into the hearing room. She lays Prince Hales’s seal on the table. The Sheriff’s office sent her to take custody of any records that could expose the Kindred, and she asks who else has seen them before she even looks at the book.

Lenore sets Vale’s signed exposure report beside the entry for June. The officer asks whether he reported the people he held after they saw him feed. Vale says he held them so they wouldn’t talk. The officer crosses out no exposure and tells his driver not to give him back the keys. June asks her to read what she’s just crossed out. She waits until the woman does.

Vale has come to the other side of the table. You offer him no chance to speak for his victims and every chance to arrange his own retirement. He opens his mouth, remembers what June said, and waits. Much of the authority in the room consists of people waiting for an answer in the order somebody else put them in.

You can ask for terms backed by a second audience, or negotiate safe passage and hold onto enough of the book to make the agreement worth keeping. Outside, a light goes out in an upper window where somebody has been getting ready for work.
`,[O("Demand a witnessed agreement and outside oversight","end",{ending:"truce",failEnding:"debt"},"ties"),O("Make clear which copies are already out of Vale’s reach","end",{ending:"truce",failEnding:"debt"},"notice")]),
escape:S(8,"SATURDAY · THE SERVICE ROAD","The weight of a passenger",`
The van crawls down the grade without headlights. In back, a child counts things that are still in the world. Fence. Grass. Sheep. Her mother repeats each word to make a conversation of it. There are people outside who would have you believe you are carrying contraband. All you feel in the suspension is the weight of the people in the van making it across a bad road.

At the last bend Lewis stops. Where the private service track meets the county road, a cattle gate swings on two iron hinges. The post has tilted into the mud. The gate will swing back across the road unless someone gets out and holds it. On the other side of the rise, you hear a car slow and start again. You can use the time to get the whole group through, or send them ahead while you find a way to split the pursuit. If you have become what Miriam is, the rising daylight has begun to make the second idea more costly than it sounds.

Ada unclips her seat belt to look out. “I can go with the others,” she says, meaning you needn't choose her at the cost of everybody else. If there is a reliable way to send the proof after you leave, it isn't obvious from here. There is, however, a reliable way to help the person beside you get over a concrete lip without falling.

On the far side of the water someone has put a lantern down at ground level. You can see with your own eyes that it is real.
`,[O("Guide the van past the sagging gate","end",{ending:"shelter",failEnding:"keep"},"notice"),O("Stay at the gate until the last person is through","end",{ending:"shelter",failEnding:"scar"},"resolve")])
});
Object.assign(SCENES,{
shopday:S(2,"SUNDAY · ADA’S PROVISIONS","The first customers","On Sunday you are behind Ada’s counter when Beth comes in for tea.\n\n“Have you got the loose stuff? She used to keep it in the drawer.”\n\nYou find it, weigh it out and reach for a paper bag. Mr Pye, from the rooms above the boatyard, asks if he can pay for his candles next week. Ada’s ledger already has a page for him. You enter the price and tear off the blue copy for him to keep.\n\nBeth waits until he has gone. Then she takes an envelope out of her handbag.\n\n“My brother got this before he disappeared. Ada told me to hang on to it.”\n\nThe letter is headed NOTICE OF APPOINTMENT. Near the bottom is a line allowing a household representative to confirm attendance on someone else’s behalf.\n\n“Did your brother agree to go?”\n\n“He never saw the letter. I found it after he’d gone.”\n\nYou ask if she has been to the police.\n\n“They sent me to the council. I got the same woman who signed this.” Beth taps the name with a fingernail. “If they find out I’ve brought it here, will you tell them where I live?”\n\n“No.”\n\nShe looks at you for a moment, then slides the letter across the counter. The scales are still set to the weight of her tea. You move the bag aside to make room.",[O("Ask Beth for permission to retain a copy","valevisit",{"proof":1,"flag":"appointment"}),O("Offer Beth a private way to contact you again","valevisit",{"ties":1,"flag":"bethTrust"})]),
valevisit:S(2,"SUNDAY · AFTER SUNSET","A generous man","By closing time the sun has set. Mara has come over with a repaired radio and is testing the dial when a well-dressed man knocks on the shop window.\n\n“Elias Vale,” he says when you let him in. He takes a jar of Ada’s preserves from the shelf. “Are you still using her recipe?”\n\nYou tell him you haven’t changed the stock and ask when he last saw her.\n\n“Not long before she went away. She was worried about some of the families in the lower ward. I wouldn’t be surprised if she’d needed a rest.”\n\n“Without her suitcase?”\n\nHe sets the jar down. “People sometimes leave in a hurry.”\n\nHe takes a document from his briefcase. His trust will cover the shop’s outstanding accounts if you appoint it as temporary custodian. Near the bottom is a clause granting it access to all records kept on the premises.\n\nMara turns the radio off.\n\n“Does that include the till receipts?” you ask.\n\n“Anything relevant to Ada’s affairs.”\n\n“Her private papers?”\n\nVale reaches for his pen and lays it on the signature line. “We look after our own in Bellwick.”",[O("Refuse the agreement and ask about his appointments","tomsearch",{"resolve":1,"flag":"valeRefused"}),O("Keep a copy of the proposed agreement without signing","tomsearch",{"proof":1,"flag":"valeOffer"})]),
tomsearch:S(3,"MONDAY · OLD SCHOOL ROAD","The summer you left","Mara meets you outside the old school. The building is closed, but Nell has borrowed a box of photographs from a retired teacher who kept the attendance registers.\n\nInside is a class photograph from your last summer in Bellwick. You recognize Elin and Jamie. A boy at the edge holds a pear with a bite taken out of it. On the back someone has written Tom Rell.\n\nYou remember his mother calling him home for supper. You remember Ada coming to the orchard and telling you that the holiday was over.\n\nMara finds a list of pupils transferred during that term. Your name has a destination. Tom’s has none, only a note: guardian notified.\n\nNell arrives carrying a bag of rolls. When you show her the list, she sits beside you.\n\n“I remember his mother coming into the inn. She kept asking whether anybody had seen her son.”\n\n“What did she do after that?”\n\n“Stopped coming in.”\n\nNell turns the photograph over. “Lewis was on the council road crew that summer. He used to bring me the gatehouse’s tea order. Ask him about the night the Rells’ lights went out.”\n\nYou look up Old School Road toward Ada’s house.",[O("Copy the transfer record and date","supper",{"proof":1,"flag":"schoolRecord"}),O("Ask Nell to tell Lewis you want the truth, not blame","supper",{"ties":1,"flag":"nell"})]),
refuge:S(6,"WEDNESDAY · BEFORE DAWN","A room with a lock","You reach the mill yard with Ada and June. Lenore shows the split-pearl cloth to a woman at the door. She checks the stitches on the reverse and lets you in.\n\n“I’m Miriam. There’s a kettle in the shed, and blankets under the bench.”\n\nJune asks for clean water and a dressing. You find both in a cupboard and leave them beside her. Ada sits down and pulls at the wet socks you gave her below the reservoir.\n\nMiriam points to a pair of dry socks and tells you to help yourself.\n\n“Where are we meant to go?” June asks.\n\nMiriam unfolds a road map. Holly Farm, out on County Road 6, has two spare rooms. In the village, a woman Miriam trusts rents out the top floor of 6 Church Lane.\n\n“Can the farm door lock from inside?”\n\n“Yes. I’ll give you the owner’s number. You can speak to her before you go.”\n\n“I’ll take that one.”\n\nAda asks how far it is from Church Lane to the shop. Mara says it’s a five-minute walk and offers to drive them both.\n\n“Tomorrow evening,” Ada says, “let’s come back here and sort the papers out.”\n\nJune looks at the map again. “Can I ring you when I’ve decided whether I want to come?”\n\nMara tears a corner off a receipt and writes her number down. Miriam gives you the number for the mill and asks whether you can spare an evening on the phones.",[O("Ask June what she needs before making any more plans","workTin",{"ties":1,"flag":"juneRest"}),O("Arrange two separate places for people and evidence","workTin",{"proof":1,"flag":"separateShelter"})]),
nightwork:S(6,"THURSDAY · AFTER SUNSET","The night route",f=>`
On Thursday evening you find Miriam at the mill, with a radio on the table and a telephone beside it.

${f.stayCounter?"She holds up both hands. You show her your bandaged thumb. She pulls out a chair for you on the other side of the table.":f.shutDoor?"“I wasn’t sure you’d come,” she says. She leaves the chair nearest the door for you.":"She slides a chair toward you."}

The phone rings.

“Mill,” she says.

A woman speaks so quietly that Miriam has to ask her to repeat herself. Her sister has received an appointment notice. A car came round earlier, and the driver said someone would be back for her at ten.

“Where are you now?” Miriam asks.

“Behind the Bream Inn on High Street. I’ve got my daughter with me.”

Miriam asks if she’d like some company. When the woman says yes, you ask the drain keeper to take the next call.

${f.signedTin||f.lostTin?"Three taps. “I know that voice. Miriam told me about your thumb. Still got it?”\n\n“Still attached. Can you keep the line free for her sister?”\n\n“I can do that.”\n\n":""}You and Miriam walk down to the inn. The woman is waiting beside the bins, holding a shopping bag. Her daughter is wearing slippers.

“There’s a room at the farm,” Miriam says.

“I can’t go that far. My sister’s still here.”

“All right. Nell has a room upstairs. You can use her phone.”

The woman asks whether she will have to tell Nell why she is there. Miriam shakes her head and asks you to knock on the kitchen door.

Nell comes out in an apron. She looks at the child’s feet. “Come on, love. I’ve got some dry shoes upstairs.”

When they have gone inside, Miriam takes out her notebook. Beside the woman’s name she writes SAFE FOR TONIGHT. The line for her sister is still blank.

“Could I take some of those calls?” you ask.

Miriam turns the notebook around. “Which hours can you manage?”
`,[O("Offer to keep a daytime contact point at the shop","mill",{"ties":1,"flag":"dayContact"}),O("Help Miriam organize the night route’s reports","mill",{"notice":1,"flag":"nightNetwork"})]),
counterplan:S(7,"FRIDAY · AFTER SUNSET","The notice in the window","You meet the others at the shop on Friday after sunset. Nell has brought soup. Ada is sitting behind the till.\n\nMara unfolds a letter delivered that afternoon. It announces a special inspection of the lower ward before dawn on Saturday and names Ada as a household representative.\n\nJune reads the reference number. “That’s the office that sent the appointments.”\n\n“Who’s inspecting?” you ask.\n\n“Vale’s people,” Lenore says. “They want the witnesses and the book before the Prince hears about either.”\n\nAda picks up the telephone. “First thing, then. Who needs a lift?”\n\nJune starts a list of people who have asked to leave. “The county investigator will meet us at the bus depot,” Mara says. “She wants to know who locked you in.”\n\n“And who drank my blood?”\n\nLenore takes a chair beside June. “That part goes to the Prince’s court. I can bring a charge against Vale if you’ll stand up with me.”\n\nNell takes the soup off the counter to make room for a map.\n\n“Some of them won’t want to leave town,” June says.\n\n“Then we ask them,” Ada replies.\n\nThe telephone rings. Ada answers it and puts a finger to her lips. Mara pushes the map toward you and points to the depot and the road out of Bellwick.",[O("Ask the county investigator to be ready before dawn","plan",{"proof":1,"flag":"investigatorReady"}),O("Organize the shop as a private contact point","plan",{"ties":1,"flag":"shopNetwork"})])
});
const ENDINGS={
daylight:["A record in daylight",`By afternoon, the regional paper reports a county inquiry into missing-person records and the purchase of land. It does not report anything about a man who feeds in borrowed rooms. You had thought this omission would feel like a surrender. Instead you see June’s coat hanging in a municipal waiting room and think about how much of the truth it was possible to bring past a door without giving that door everything.

Ada opens her house two days later. The kitchen window refuses to stay up. She has you wedge it with a folded copy of the newspaper. This isn't reverence and it isn't dismissal. She looks at the small rectangle of light on the floor and says to leave it like that for now.

There will be nights when the phone rings. You have done something that can't be undone just by taking a phone off the hook.`],
truce:["Terms at the water's edge",`For three nights in a row the road is open at 11:10 and nobody has been asked to use it. The Prince suspends Vale’s hunting authority and sends an officer to the gate. The notices from the relief trust stop coming. June brings her own copy to the inspection, and the officer has to ask her what it says instead of asking Vale.

Lenore puts a clock in the window of the inn. It isn't an old clock rescued from someone’s house. It came in a box with a receipt and a battery taped to it. She sets it to the correct time and asks Nell to leave it there. It is not a monument to victory. It is evidence that a room can be inhabited without first being made to look as if nobody lives in it.

The Prince’s court calls the agreement temporary. Ada says that it had better be, since everyone who signed it can still think of something they should have asked for.`],
shelter:["The road stays open",`You count the people in the van twice. Different people count different things. June counts initials, Mara counts heads, and Ada counts by touching one person’s hand and asking them what they need. The numbers agree. It is the first time all night that the way something was counted has not worked against the people doing the counting.

The ledger hasn't traveled as far as the witnesses. There are still rooms full of paperwork in Bellwick where decisions can be hidden from the people they concern. You will have to decide how to go back for the rest. Nobody at the table you borrow for breakfast calls getting out a failure.

A woman gives you a pear from her purse. Your first thought is that you've never had one so cold. Your second is that one day you will be able to eat a pear without thinking about the water.`],
keep:["A copy survives",`The county won’t open a case. Someone changes a time on the board at the depot and the investigator goes home. In your hand is a number to ring next week. It would be satisfying to be able to name which of these things was done deliberately.

You keep the copy anyway. June refuses to call it only a copy. Mara makes a second; Ada puts a third in a tea tin. A man who said this morning that he had nothing to tell you comes back after supper to ask if the room has a lock. You say yes and show him that the key is on the inside.

You don't know if Bellwick will ever have the public reckoning you imagined. You have made sure that if it does, the people who were told to stay absent can be asked how they want to be present.`],
debt:["A favor owed",`The Prince’s officer takes the ledger in exchange for written safe passage. You get as far as the end of the lane before you understand which parts of the bargain have been allowed to sound like freedom. Three people are safer. The machinery that put them there is almost entirely intact.

Lenore shows you the copy she kept, but she won't let you see where it goes when you hand it back. “You had your turn with a secret,” she tells you. It is harder to trust her on these terms than it was to accept her help in the dark.

Ada insists that you stay for tea before deciding what you think of yourself. Her kettle has begun to stick. You can stay long enough to show her how to lift the switch, which is not the same as staying long enough to get used to a debt.`],
scar:["A place on the other shore",`You reach the other shore after the van and before the lantern burns out. June gets her hand under your shoulder. You cannot tell whether you have made things worse by staying or better by being there at the right moment. In the distance the mill wheel completes half a turn. In the closer distance somebody says your name until you answer.

Later a person will tell you that they saw the van get across and decided to open their front door. You won't quite remember which corner of the road they were standing on. You will remember that the person who helped you did not ask for a reason before they stopped.

There is still a road out of Bellwick that Vale cannot close by himself. Tomorrow, somebody who knows it will be doing something other than closing a gate.`]
};
