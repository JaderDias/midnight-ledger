"use strict";
Object.assign(SCENES,{
ledger:S(5,"WEDNESDAY · THE RED-TABBED PAGE","Each line a person",`
The page is not written in a secret language. Sometimes that seems like the worst of it. One box is labeled Height; another, Next of kin. There is a place for a signature, and underneath the place for a signature there is a second place for the name of the person who gave permission. Half of those names are never the same.

You find Tom. He left the place below the reservoir with a nurse and took the northbound train. Years later he wrote to Ada from Leeds. He said that he had been trying to find a way to ask why she had not come for him sooner. The letter had been opened and put in the ledger, where Ada didn't see it until last winter. At the bottom of the file is a note, penned in the same dark hand as the land grant, instructing him to be left alone if he never comes back.

In the next room somebody opens and closes a drawer. You take a painful breath and let it go very slowly. Tom is not here for you to rescue. He survived being taken, and he had to survive being ignored when he asked why. You can avoid making another story about him in which the living person disappears behind the evidence.

You lift the tape with the initials on it and leave his address where it was.
`,[O("Take the ledger and shield the addresses","lockdown",{proof:1,flag:"redacted"}),O("Memorize the list and prioritize getting people clear","lockdown",{ties:1,flag:"all"})]),
lockdown:S(5,"WEDNESDAY · THE PUMP OFFICE","The first locked door",`
The latch drops as you reach the passage. Through the wired glass Vale holds up the keys without jingling them. Upstairs, the phone beside the coat hooks starts to ring. He tells you someone is checking the people in the lower ward against the book. If the names and the papers leave this room together, he says, the city will send somebody who won't trouble to learn the difference between a witness and a leak.

He unlocks Ada’s door. She takes precisely one step before he puts a hand on the frame. Everybody can see how much effort he is not making. He tells her to go home, if she will leave the ledger. She asks whether June can come too. He answers by putting the keys back in his pocket.

You could go after the book later, in the ordinary daylight when men like him are asleep. Vale knows that, and knows you know. There is a fire grate in his office. The paper inside it is still white around the edges.

The service corridor runs behind the office wall. You can try to make Vale hesitate by proving how much has been read, or go after the night porter before he chains the last way out. Neither will make him change his mind about what the town belongs to. You need him to look somewhere else for half a minute.
`,[O("Show Vale which ledger entry could bring the court down on him","gatehouse",{onPass:"valeDistracted",onFail:"valeTrail"},"resolve"),O("Get the porter to move June before Vale issues a new order","gatehouse",{onPass:"porterHelps",onFail:"valeTrail"},"ties")]),
gatehouse:S(5,"WEDNESDAY · THE SERVICE GATE","A way out for more than one",`
At the end of the dry gallery there is a separate exit for equipment: a wire-mesh gate on a chain track, looking onto the mill tailrace. It is not the reservoir entrance you came in by. Through the mesh you can see the track that goes round the mill yard. The small personnel door in the gate is open a foot. One worker has his boot in the gap; the other is trying to straighten a twisted pulley chain.

June knows the worker with his boot in the door. She once repaired the pockets on his coat. For a moment he looks as if he might say her name. Then the wall telephone rings. Vale tells him to let Ada out, nobody else, and to write down the name of anyone who argues. You hear both sides because the worker has been instructed to repeat orders aloud.

Ada doesn't take the pass. She waits by the frame, holding a blanket around the handle so it won't ring if it moves. The other people stand behind her in stocking feet. Some of them have been told this is a drill. June walks the length of the line and tells them what she’s doing, so nobody has to follow without knowing where.

The breaker is near enough to reach. So is the worker with the boot in the door. If he sees your reasons, he can open the wide gate. If he refuses, you still have June and the small opening. But someone getting a clear look at you here gives Vale a way to find the people you take out.
`,[O("Ask the worker to disobey Vale and open the wide gate","refuge",{ties:1,onPass:"serviceClear",onFail:"valeTrail"},"ties"),O("Black out the corridor and take the smaller door","refuge",{onPass:"exit",onFail:"valeTrail"},"notice")]),
mill:S(6,"THURSDAY · THE OLD MILL","Where the river runs free",`
On Thursday evening you return to the mill. Miriam is mending a tear in the window screen. She hands you a cup of tea, then checks the radio for news of the people you helped yesterday.

You ask what brought her to Bellwick.

“The court sent me to find a runaway,” she says. “I found him. I handed him over. When I went back, they said he'd never arrived.”

She has been helping people leave Vale's territory ever since. Not all of the Anarchs agree with her reasons. Some want to take over the mill and replace Vale with somebody of their own choosing.

“I don't want another boss,” she says. “I want a road people can actually use.”

June is in the yard helping Mara load blankets. Ada has insisted on a proper meal before anyone starts making plans again. You can leave with them now, without asking anything more of Miriam.

Before you go, she asks how you intend to use the evidence. You tell her that the addresses are not yours to trade. She smiles for the first time since you met her.

“Good. I could use somebody who understands that.”

You remember watching her at work on the night route. There is a great deal you could do together while remaining exactly as you are. There is also something you want to ask her about the life she leads. You can decide whether to stay a little longer.
`,[O("Help Mara get everyone into the van","human",{resolve:1}),O("Stay long enough to ask what Miriam wants from a partner","vigil")]),
human:S(6,"FRIDAY · THE DRY SHED","What your heart already knows",`
You change into the new boots and sit still until your pulse slows. The heartbeat is not evidence that you are brave. It's something you have simply not lost. You think of the man at the table, who can buy an extraordinary number of years and has chosen to spend them maintaining a system in which a woman has to hold her arm still.

Mara says that there's no honor in breaking into the next building if nobody will know what to do with the papers afterward. She has a friend in county records willing to meet her at the bus depot. June says she wants a copy with her name on it in her own keeping, not another helpful person deciding what she is now allowed to tell.

You spread the copies out in the van. Nobody can make the record safe by making it smaller than it is. But you can make sure not everyone entrusted with it needs to be in the same room. Ada insists on carrying one sealed envelope in a bread bag. When you offer something sturdier she says, “People put bread down carefully.”

By the time you close the cargo door, the group no longer looks like a collection of people you got out of a difficult place. It looks like people deciding where to go next.
`,[O("Let June decide which evidence travels with her","counterplan",{ties:1,flag:"june"}),O("Make separate copies for each destination","counterplan",{proof:1,flag:"copies"})]),
vigil:S(6,"THURSDAY · THE MILL YARD","Someone has to go back",`
Miriam brings an old radio out to the yard and sets it on the wall between you. She checks on two people you haven’t met. One is stuck on a late shift. The other wants to know whether the county bus depot has toilets that stay open after midnight. Miriam has the answer to the second question. For the first person she tells Mara which road to try, and has her repeat it. None of this looks like the way Vale runs his rooms.

“Every season I get someone as far as the road and have nobody left to go back with,” she says. “I could do with a partner who knows where their home is. I don't need one who agrees with me when they're hungry.” She saw you leave people a choice about their names when people with a great deal more experience don't. But she would ask you to work with her whether or not you ever wanted her blood.

The radio crackles again. She writes the time beside a name and draws a box around it. You think about how many days you could spend doing this while still able to catch the morning bus. It occurs to you that she'd have to make the opposite calculation, every day, for as long as she kept doing it.

You can help from the daylight side. You can also ask what would happen if you chose to live by her hours. She keeps checking the radio while you decide what question you actually mean.
`,[O("Keep my life in daylight and help from there","human",{ties:1}),O("Ask whether she would turn you, and what it would cost","offer")]),
offer:S(6,"THURSDAY · BY THE MILL WHEEL","The terms of Miriam’s offer",`
“I would consider it,” Miriam says. “That’s different from saying you ought to let me.” She lays a piece of white cloth on the mill wall and puts a key on top. The key opens a room where the shutters have been bricked up. She has slept in worse places. If you say yes, she would start by teaching you how to tell which rooms you can safely enter before the sun comes up.

She calls the act the Embrace. First you die. You wake needing human blood, and need it on days when the thought of taking it revolts you as much as it does now. Sunlight can destroy you. She would be your sire, responsible for you to other vampires whether or not you let her set rules for you. Vale could use the court to punish an unauthorized Embrace. She’s willing to answer for it because she wants a partner, not because she thinks her appetite would make you a better person.

You ask what would happen if you said yes for the sake of getting Ada out. “I’d tell you to look outside.” Ada is in the van, wrapped in a blanket and disagreeing with June about whether to open the window. Mara is in the driver’s seat. A cup of tea is cooling on the step for you. The work goes ahead either way.

Miriam takes the key off the cloth. “If you want to go, go. If you want to think, I’ll wait. You don't owe me your answer standing in my doorway.”
`,[O("Refuse and join the others in the van","human",{resolve:1}),O("Ask her to wait while you think it through","consent")]),
consent:S(6,"THURSDAY · THE MILL CELLAR","What you want to keep",`
You sit on the bottom stair. Miriam stays on the far side of the room, where you could walk up the steps without brushing against her. There is a clock on a crate that runs slow. You watch it long enough to see the minute hand move twice. Nobody calls down to tell you what time it is.

Through the boards you hear Mara close one van door and someone else open another. It is still possible to be one of the people in the van. There will be another morning in which you can carry groceries into Ada’s shop, squint at a price on a piece of paper and be irritated by the sun. You hadn't thought of those things as possessions until you had a real way to give them away.

You ask Miriam what happens if you stop trusting her. “Then I teach you how to get through the first night without me standing over you,” she says. “That way you have somewhere to put that feeling when it comes.” She says she'll hear the word no from here. If you want the Embrace, you'll have to tell her that, too, without making it a promise about what you’ll become afterward.

The smallest sound in the cellar is your own heart. You can go upstairs and keep it. You can choose not to.
`,[O("Walk back upstairs and remain human","human",{resolve:1}),O("Tell Miriam you freely choose the Embrace","embrace",{turn:true})]),
embrace:S(6,"FRIDAY · THE MILL CELLAR","The missing beat",`
The room doesn't go dark in the order you expected. It becomes a list of things you can no longer reach. The smell of sawdust. The sound of Ada trying to open a jar when you were eight. The ache in the toes of the new boots. Then Miriam’s hand pulls you back into a world that sounds as though all its doors have opened at the same time.

Mara is on the other side of a wall. You recognize her footsteps. You recognize something else about her, too, something so intimate that you would not know how to apologize for knowing it. Miriam waits until you can look up. There is a sealed medical pouch between her feet. It tastes nothing like a sacrament. It tastes like eating quickly in an empty house.

“It's a Brujah bloodline,” she tells you when you can hear words again. “People like us mistake certainty for strength.” Her hand leaves your elbow. You can place both feet flat on the floor without it, but you have to think about placing each one.

Upstairs, Ada is asking where you are. Nobody answers at first. You learn that the lack of air in your lungs can no longer explain why it is difficult to speak. When you call to her, your voice is still yours. You listen to it for any difference and hear only how afraid you are that there will be one.
`,[O("Tell Ada the truth before she has to ask","counterplan",{ties:1,flag:"truth"}),O("Ask Miriam to help you stay focused on the people","counterplan",{flag:"discipline",resolve:1})]),
plan:S(7,"SATURDAY · 03:16 A.M.","A plan that belongs to the living",`
You park on a road where an apple warehouse has left its lights on for a truck that isn't coming. Over the next hill stretches Bellwick, a strip of lamplight held between dark fields. If someone dropped a stone in the reservoir from here, you would not hear it. This close to town that feels more suspicious than it should.

The council has scheduled an inspection of the lower ward before dawn. A copy of the notice has been posted on the board outside the dentist. Lewis can put off the inspection crew for a while using the same authority that lets him move debris off the road. He cannot stop them indefinitely, and he refuses to be coaxed into pretending that he can.

Mara counts the exits by standing different objects on Ada’s map. The salt is the mill. A button is the bridge. You find the paper bus ticket and put it where the investigator will wait. The idea is to move people first, and evidence in more than one direction. Everybody says the plan back in their own words, and only then do you find out how many different plans you had thought you agreed on.

There is time to make one last stop before you move. Your decision is not whose courage to trust, but whose work to make possible.
`,[O("Speak with the households on the list","porches",{ties:1}),O("Get the copies ready to travel","press",{proof:1}),O("Make sure the old bridge route is still open","bridge",{notice:1})]),
porches:S(7,"SATURDAY · THE LOWER WARD","Leave the porch light on",`
At the first house the woman opening the door already has all her children in coats. She wants to know if she should turn the heat off. You tell her to leave it on, because those words seem more useful than telling her everything will be all right. You tell her where the van waits and who is driving it.

At the next house an old man has started bringing in his plants. He has one arm and a sycamore growing in a tin, and he is trying to get both through the door at the same time. You make two journeys with him. The little tree feels too light to have mattered all these years, which is the reason you carry it carefully.

There are houses where nobody comes to the door. Sometimes you hear the television. Sometimes you see the curtains separate one finger’s width and close again. You learn to make a brief account of danger that a stranger can choose to believe, and to leave a way of reaching you if they don't.

June says something to the last woman, so quietly you cannot hear it. She leaves with them. A porch light remains on over an empty doorstep. It is the only one in the street.
`,[O("Go with June to the meeting point","cross",{flag:"warned",ties:1}),O("Leave a route note for those who want to follow later","cross",{flag:"warned",resolve:1})]),
press:S(7,"SATURDAY · THE BREAM INN","A witness, not a spectacle",`
Nell's printer leaves a clean white strip across every page. You solve this by printing the pages twice at different scales. In the copies you intend to give to the investigator, Mara keeps the entries that show how a county project became a private bargain. What the town does with it will turn on whether these are records of acts, not a monster story someone can print on the front page and then stop thinking about.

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

The depot will need a witness who won't be put off by an official sheet. The old courthouse will need someone to make Vale's own people hear a charge they can't ignore. Or you can put the papers aside and get these people onto the service road, before someone closes the last gate too. Vale signals to the driver, who turns the engine off. He knows which of the three he would choose for you.
`,[O("Get a witness past the depot closure","public",{onPass:"valeCountered",onFail:"valeTrail"},"ties"),O("Serve the charge where Vale’s own court can hear it","court",{onPass:"valeCountered",onFail:"valeTrail"},"resolve"),O("Find the way around Vale’s roadblock before the van moves","escape",{onPass:"valeCountered",onFail:"valeTrail"},"notice")]),
public:S(8,"SATURDAY · COUNTY BUS DEPOT","What a record is for",`
The bus depot has been repainted in a color that can only have been chosen by committee. A small woman with a thermos waits behind the glass. She tells you she needs a beginning, something that will give her jurisdiction to ask for the next document. You understand, unexpectedly, that the thing you can give her is not your belief in what happened. It is a date, an address, and evidence that several different people were there.

Behind you the sky is beginning to thin. Mara has made a list of who can be reached through whom, without leaving all the numbers in one document. Whoever stays behind must trust the person crossing the parking lot with the first folder. Nobody says completely what that trust costs.

You could ask for a sealed meeting and keep the details in the hands of people who can protect the witnesses. You could get the date and the records onto the public record quickly, making it more difficult for the investigation to die in a drawer. The difference is not courage. It is which doors you give other people the right to close.

June taps the folder in your hand. She says, “I'm not in there by accident this time.”
`,[O("Put the documents on record with witness consent","end",{ending:"daylight",failEnding:"keep"},"notice"),O("Keep names sealed and secure independent testimony first","end",{ending:"daylight",failEnding:"keep"},"ties")]),
court:S(8,"SATURDAY · THE OLD COURTHOUSE","A promise in the right room",`
The court arrives in a hired car with a crack across the windscreen. The woman who gets out doesn't give you a title. She steps aside to let a mortal cleaner finish locking the courtyard doors. Only afterward does she ask who is going to stop her taking the book, and where that person would prefer to be buried.

Lenore reads the first entry aloud. When she says the second name, you see the newcomer recognize it. Not out of sympathy: it is the name of someone whose absence the court used as the basis for a different arrangement. For the first time tonight the people bargaining over Bellwick are forced to use the same record as the people being bargained over.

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
shopday:S(2,"SUNDAY · ADA’S PROVISIONS","The first customers","You unlock the shop early. A woman asks whether Ada still sells the loose tea she likes; a man wants a packet of candles on credit. You find the tea in the second drawer and the man's name in the ledger. Ada appears to have known precisely who could pay next week.\n\nA customer named Beth waits until the others have gone. She tells you that the council has been delivering letters to certain houses on the lower ward. Her brother received one before he disappeared. Ada asked Beth to keep the envelope, so she has brought it to you.\n\nIt looks like an ordinary appointment notice. At the bottom, a line authorizes a household representative to confirm attendance on behalf of the recipient. There is no explanation of what the appointment is for.\n\n“Does everybody get these?” you ask.\n\n“No. That's what frightened Ada.”\n\nBeth is afraid that speaking to the police will mean the council learns who brought you the letter. You promise not to pass on her brother's address without asking. A few minutes later she buys her tea and leaves by the front door.\n\nMara arrives with a toolbox and notices the letter. You spend the afternoon sorting the stock and deciding what to order. By closing time the sun has set. A well-dressed man stops outside the window, checks the shop sign and comes in.",[O("Ask Beth for permission to retain a copy","valevisit",{"proof":1,"flag":"appointment"}),O("Offer Beth a private way to contact you again","valevisit",{"ties":1,"flag":"bethTrust"})]),
valevisit:S(2,"SUNDAY · AFTER SUNSET","A generous man","The visitor introduces himself as Elias Vale. He apologizes for calling without an appointment and buys a jar of Ada's preserves. He remembers the price from when she last served him.\n\n“I hear you're looking after the place,” he says. “Your aunt was a remarkable woman.”\n\nYou ask whether he has seen her recently. He tells you that she had been worried about several families in town. He says she was under a great deal of pressure and may have gone somewhere to rest.\n\n“Without her suitcase?”\n\nHe sets the jar down. “People sometimes leave in a hurry.”\n\nHe offers to pay the shop's outstanding supplier accounts and gives you a card for his office. All you need do is sign a short document appointing the trust as temporary custodian of the premises.\n\nYou remember Ada's letter. You read the document instead. The last paragraph authorizes the custodian to inspect all records kept on the property.\n\nMara puts a newly repaired radio on the counter, rather harder than necessary. Vale smiles at her and asks how her father is doing.\n\nAfter a moment, he says he will leave the offer open. “We look after our own in Bellwick.”\n\nYou have the uneasy feeling he means something more than helping with the bills.",[O("Refuse the agreement and ask about his appointments","tomsearch",{"resolve":1,"flag":"valeRefused"}),O("Keep a copy of the proposed agreement without signing","tomsearch",{"proof":1,"flag":"valeOffer"})]),
tomsearch:S(3,"MONDAY · THE OLD SCHOOL ROAD","The summer you left","Mara meets you outside the old school. The building is closed, but Nell has borrowed a box of photographs from a retired teacher who used to keep the attendance registers.\n\nInside the box is a class photograph from your last summer in Bellwick. You recognize Lewis, Elin and Jamie. A boy at the edge is holding a pear he evidently picked before the photograph was taken. On the back someone has written Tom Rell.\n\nYou remember his family. You remember his mother calling him home for supper. Most of all you remember Ada arriving at the orchard and telling you that the holiday was over.\n\nMara finds a list of pupils transferred during that term. Your name has a destination. Tom's has no destination, only a note: guardian notified.\n\nNell arrives carrying a bag of rolls. When you show her the list, she sits beside you.\n\n“I remember his mother coming into the inn,” she says. “She kept asking whether anybody had seen her son. Then one day she stopped asking.”\n\nYou ask her whether she knows why. She shakes her head, but says Lewis was working on the lower road that summer. He may remember the night Tom disappeared. You ask her to bring him to Ada's kitchen tonight.",[O("Copy the transfer record and date","supper",{"proof":1,"flag":"schoolRecord"}),O("Ask Nell to tell Lewis you want the truth, not blame","supper",{"ties":1,"flag":"nell"})]),
refuge:S(6,"WEDNESDAY · BEFORE DAWN","A room with a lock","You reach the mill yard with Ada and June. Lenore shows the split-pearl cloth to a woman who is waiting beside the door. She checks the stitches on the reverse, then lets the group inside.\n\n“I'm Miriam,” she says. “There are blankets in the dry shed. Nobody has to give me their name to use one.”\n\nMara helps Ada sit down. June asks for clean water and a dressing. You find both in a cupboard and leave them within reach.\n\nFor a while nobody talks about the ledger, the council or what comes next. You are tired enough to mistake the sound of the mill wheel for the telephone in the pump office. Ada tells you to eat something. When you try to ask another question, she points at the bread.\n\nMiriam says you have until dawn to decide where the people will sleep. She has a covered route to a spare room in the village and another to a farm outside Bellwick. Both will be available without any agreement with her faction.\n\nJune chooses the farm for herself. Ada wants to be close enough to return to the shop. You realize that the rescue is not finished simply because everybody has reached the door. They need a safe place to rest, and they need to decide what happens next.",[O("Ask June what she needs before making any more plans","nightwork",{"ties":1,"flag":"juneRest"}),O("Arrange two separate places for people and evidence","nightwork",{"proof":1,"flag":"separateShelter"})]),
nightwork:S(6,"THURSDAY · AFTER SUNSET","The night route","You spend Wednesday getting some sleep and checking on Ada. She is exhausted, but the first thing she asks about when she wakes is whether someone has turned the shop's sign over. You tell her the shop will be there when she is ready.\n\nOn Thursday, Miriam asks you to accompany her on a routine trip. There is no raid, no ceremony and no demand for allegiance. A frightened woman has called the mill because someone in the lower ward has received another appointment notice.\n\nYou meet the woman near the inn. Miriam offers her two safe places to spend the night. When she refuses the first, Miriam asks what would make the second easier instead of arguing.\n\nOn the return journey you ask how often this happens.\n\n“More often than I can manage on my own,” she says. “But I don't need people making promises they can't keep.”\n\nYou spend the rest of the evening taking calls, comparing dates and delivering food. Miriam tells you how to recognize the court's messengers and why she keeps several escape routes open. She admits that she has made mistakes.\n\nBy the time the radio goes quiet, you have seen enough of her work to understand why somebody might choose to help her. You also understand that helping does not require becoming like her.",[O("Offer to keep a daytime contact point at the shop","mill",{"ties":1,"flag":"dayContact"}),O("Help Miriam organize the night route’s reports","mill",{"notice":1,"flag":"nightNetwork"})]),
counterplan:S(7,"FRIDAY · AFTER SUNSET","The notice in the window","You meet the others at the shop after sunset. Nell has brought soup. Ada is sitting behind the till, sorting receipts into little piles with the air of someone determined to be useful on her own terms.\n\nMara has news. Vale's people have persuaded the council to schedule a special inspection of the lower ward for Saturday morning. A copy of the notice arrived at the shop, addressed to Ada as a household representative.\n\nJune reads the reference number aloud. It is the same office that issued the appointment notices. “They'll use it to collect everybody who got away,” she says.\n\nLenore believes Vale also intends to recover the records before the city learns what happened. He has enough influence to delay the police. He does not control every clerk, every road or every person who has made a copy of a document.\n\nAda takes the telephone off its hook, then puts it back. “Right. We need to know who's coming, who needs a lift, and where we can get help.”\n\nYou discuss the options. A county investigator may be able to open a case. The vampire court could be forced to hear a complaint. Some families simply want to leave.\n\nNobody suggests that all of them must choose the same solution. You have a few hours to arrange the best chance for them.",[O("Ask the county investigator to be ready before dawn","plan",{"proof":1,"flag":"investigatorReady"}),O("Organize the shop as a private contact point","plan",{"ties":1,"flag":"shopNetwork"})])
});
const ENDINGS={
daylight:["A record in daylight",`By afternoon, the regional paper reports a county inquiry into missing-person records and the purchase of land. It does not report anything about a man who feeds in borrowed rooms. You had thought this omission would feel like a surrender. Instead you see June’s coat hanging in a municipal waiting room and think about how much of the truth it was possible to bring past a door without giving that door everything.

Ada opens her house two days later. The kitchen window refuses to stay up. She has you wedge it with a folded copy of the newspaper. This isn't reverence and it isn't dismissal. She looks at the small rectangle of light on the floor and says to leave it like that for now.

There will be nights when the phone rings. You have done something that can't be undone just by taking a phone off the hook.`],
truce:["Terms at the water's edge",`For three nights in a row the road is open at 11:10 and nobody has been asked to use it. A court officer besides Vale comes to inspect the gate. June is present. The officer finds this inconvenient enough that June agrees to come again.

Lenore puts a clock in the window of the inn. It isn't an old clock rescued from someone’s house. It came in a box with a receipt and a battery taped to it. She sets it to the correct time and asks Nell to leave it there. It is not a monument to victory. It is evidence that a room can be inhabited without first being made to look as if nobody lives in it.

The court calls the agreement temporary. Ada says that it had better be, since everyone who signed it can still think of something they should have asked for.`],
shelter:["The road stays open",`You count the people in the van twice. Different people count different things. June counts initials, Mara counts heads, and Ada counts by touching one person’s hand and asking them what they need. The numbers agree. It is the first time all night that the way something was counted has not worked against the people doing the counting.

The ledger hasn't traveled as far as the witnesses. There are still rooms full of paperwork in Bellwick where decisions can be hidden from the people they concern. You will have to decide how to go back for the rest. Nobody at the table you borrow for breakfast calls getting out a failure.

A woman gives you a pear from her purse. Your first thought is that you've never had one so cold. Your second is that one day you will be able to eat a pear without thinking about the water.`],
keep:["A copy survives",`You do not get the hearing you were trying to get. Someone changes a time on a board; someone goes home; a promise from a person in a position to keep it is converted into a number to ring next week. It would be satisfying to be able to name which of these things was done deliberately.

You keep the copy anyway. June refuses to call it only a copy. Mara makes a second; Ada puts a third in a tea tin. A man who said this morning that he had nothing to tell you comes back after supper to ask if the room has a lock. You say yes and show him that the key is on the inside.

You don't know if Bellwick will ever have the public reckoning you imagined. You have made sure that if it does, the people who were told to stay absent can be asked how they want to be present.`],
debt:["A favor owed",`The officer takes the ledger in exchange for written safe passage. You get as far as the end of the lane before you understand which parts of the bargain have been allowed to sound like freedom. Three people are safer. The machinery that put them there is almost entirely intact.

Lenore shows you the copy she kept, but she won't let you see where it goes when you hand it back. “You had your turn with a secret,” she tells you. It is harder to trust her on these terms than it was to accept her help in the dark.

Ada insists that you stay for tea before deciding what you think of yourself. Her kettle has begun to stick. You can stay long enough to show her how to lift the switch, which is not the same as staying long enough to get used to a debt.`],
scar:["A place on the other shore",`You reach the other shore after the van and before the lantern burns out. June gets her hand under your shoulder. You cannot tell whether you have made things worse by staying or better by being there at the right moment. In the distance the mill wheel completes half a turn. In the closer distance somebody says your name until you answer.

Later a person will tell you that they saw the van get across and decided to open their front door. You won't quite remember which corner of the road they were standing on. You will remember that the person who helped you did not ask for a reason before they stopped.

There is still a road out of Bellwick that Vale cannot close by himself. Tomorrow, somebody who knows it will be doing something other than closing a gate.`]
};
