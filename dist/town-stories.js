"use strict";
const TC=(label,e={})=>({label,e});
const TS=(place,title,body,choices)=>({place,title,body,choices});
const ARCS={
  bread:{title:"What We Owe the Living",day:1,chapter:1,desc:"Colm wants to know why the same three bags stay at the back of the church.",steps:[
    TS("church","A bag without a name",`Colm shows you the unclaimed bread by turning the bags around. On the back of each label there is a second label, with an old delivery address. One says number eleven, like any reasonable house on any reasonable street. There has never been a number eleven on the street the bag names.

He says that Ada used to leave a candle burning while she made the deliveries. You point out that she would have known the daylight wouldn't go out just because she walked to the far end of Bellwick. Colm lets this pass. What worries him is that a young woman came to look at the labels yesterday and left when he asked if he could help. He thinks perhaps he has been waiting for people who have been waiting just as long to be invited.`,[
    TC("Give Colm two candles to keep the church open late",{stock:["candles",2],favor:"colm",mark:"breadLight"}),TC("Offer to trace the addresses yourself",{favor:"lewis"})]),
    TS("bridge","Number eleven",`Lewis sets his boot against a brick half buried in the verge. When he lifts it up, there is a number on the reverse. Eleven. He explains that the council built a new road over the last yards of the old one. A house can be gone without being far away. Then he tells you that the woman at the church was Beth Cale, whose mother once lived here and still brings her address to appointments at the surgery, copied onto a slip of card.

There is an obvious way to help: find Beth and give her the right address in your best voice. But you look at the brick again and ask Lewis how Beth would know it was the right one. He sets it back so that the number faces the road. It is the first time in decades that the place has had a house number you can see standing up.`,[
    TC("Take a rubbing of the number for Beth",{gear:"survey",favor:"lewis"}),TC("Ask Lewis to come and tell Beth himself",{favor:"lewis",mark:"breadWitness"})]),
    TS("inn","Beth at the back table",`You arrive in the interval between Nell’s lunch crowd and the men who come in early enough to claim not to be drinking. Beth has a dozen envelopes on the table and a black line on one thumbnail where a bit of newsprint rubbed off. The envelopes contain letters her mother wrote to the right people and the wrong departments. The last is addressed to herself. Inside is a recipe for a cake that requires three eggs, which they could not have afforded where she was living at the time.

Beth looks at the old number and doesn't say anything for a while. Then she asks if you can stop giving the bread to a list. Her mother would have wanted it taken somewhere it could be eaten. It sounds as simple as putting bread in a different room. You have heard a good many things in Bellwick that sound simple right until the people involved start agreeing.`,[
    TC("Put £8 toward a shelf anyone can use",{pay:8,mark:"breadFund",favor:"nell"}),TC("Set a notice at the shop and ask for volunteers",{favor:"nell",reputation:1})]),
    TS("shop","A shelf at ordinary height",`Beth brings a box of signs on a Wednesday. One says Free and one says Help yourself. She chooses the second. “The first makes people look for a price,” she says. You fix the shelf at the height of the counter so that someone in the shop can reach it without first asking whether they are allowed to reach it.

Late in the day, a child works a loaf out of the bottom of a bag and puts it back before taking a smaller one. You draw a line through one of the figures in Ada’s old cashbook. It is the line for stock somebody has a reason to take away. Leaving it blank turns out to be different from hiding it.`,[
    TC("Keep a regular community shelf beside the till",{gear:"roster",reputation:2,mark:"communityShelf"}),TC("Keep the ledger of volunteers at St. Orison’s",{gear:"roster",favor:"colm",reputation:1})])
  ]},
  radio:{title:"The Last Broadcast",day:2,chapter:6,desc:"A new voice turns up on a set tuned to a dead station.",steps:[
    TS("repair","A station that closed years ago",`Mara makes you wait for the click, not the voice. The click is the transmitter opening on the other end. The voice that follows is distant, but somebody is saying the date in the same measured voice a person might use to call a number at a deli counter. You can make out a village upriver. The time they give is six minutes from now.

Mara has found the same broadcast on three mornings. More unsettlingly, there are two numbers at the end of each reading, and both are addresses. She wants to know whether the signal is a person asking for help, or someone using the old network because the people who could answer it have gone away. She hands you Ada's red radio and asks you to leave it exactly where it is for a second, until she can bear to hear it move.`,[
    TC("Take Ada’s red radio and listen from the bridge",{gear:"radio",favor:"mara"}),TC("Ask Mara to write down the broadcasts before you go",{gear:"radio",mark:"signals"})]),
    TS("bridge","The sixth minute",`At the bridge, the speaker is clear enough to carry the sound of somebody putting down a cup. Lewis recognizes the far bank address. It is the keeper's hut. The keeper died five years ago, but he used to read the water level into a radio every morning, and when they stopped paying him he kept doing it because the upstream villages didn't know their repeaters were offline.

You wait out the sixth minute. The next broadcast comes from a schoolteacher who gives a name, an address, and a request that whoever is on the other side not call her employer. She is helping a person get out on an unregistered ferry. You understand how it would have been possible, twenty-seven years ago, to live a whole life on the other side of a radio that most people had put back in its box.`,[
    TC("Answer with the weather and ask what supplies are needed",{favor:"lewis",mark:"answered"}),TC("Keep the address private and take the message to Lenore",{favor:"lenore"})]),
    TS("mill","A message that can travel",`Lenore runs her thumb along the hanger where the keeper's coat used to be. She knows the schoolteacher. It turns out there are villages that have used the old transmitters for letters of introduction, birth announcements, and warnings for a long time. Not every warning is for the same kind of person. It helps if they are written in language a stranger can understand.

She gives you two envelopes. One contains the route through the reed beds. The second contains nothing. In the case of an interception, she says, there should be something worth losing that doesn't name the people they are looking for. If you have stock to spare, the other village has asked for light. You think about what it would mean to be known, outside Bellwick, as the person who gives that light without asking what those people plan to see by it.`,[
    TC("Send three candles with the coded weather report",{stock:["candles",3],favor:"lenore",mark:"signalGift"}),TC("Send only the safe route and keep names off the air",{reputation:1,mark:"signalPrivate"})]),
    TS("repair","A line kept open",`The station comes back early today. This time, the person on the other end says only “received,” but they say it in the way somebody says a name for the first time. Mara writes it on the back of the shop's inventory sheet. She offers to keep enough spare parts in reserve to stop the other radio going quiet again.

There's a dial on the underside of Ada's set that her thumb wore smooth. You wonder how many places would have sounded close if you had thought to ask her what it did. Mara sets a second chair by her bench. You sit there until the station signs off on purpose, a new thing for a sound you used to think would end only by running out of tape.`,[
    TC("Open a small repair exchange for the neighboring villages",{favor:"mara",reputation:2,mark:"signalNetwork"}),TC("Keep the channel as a quiet means of escape",{favor:"lenore",reputation:1,mark:"signalRefuge"})])
  ]},
  archive:{title:"The Names on the Grant",day:2,chapter:6,desc:"The records contain a second agreement no one remembers signing.",steps:[
    TS("archive","A carbon copy in the wrong drawer",`Owen finds the second document because a cabinet tilts. It comes down behind a drawer, almost weightless, along with a dead spider and a list of cakes to order for a reception. The paper is a carbon of an agreement to keep common rights of passage across the land that is now the lower ward. One of the signatures belongs to someone you know never learned to write.

He brings out two identical chairs before he gives you the paper. You sit facing the same patch of wall. He's afraid that people will demand the names of everyone who took money for their own silence. You tell him first you would like to know when the people the agreement concerns got to hear about it. At that he moves in his chair, not very far, so his knees point toward you.`,[
    TC("Keep the original safe and trace the property boundaries",{gear:"survey",favor:"owen"}),TC("Make an unmarked copy before talking to the signatures’ families",{mark:"carbonCopy",favor:"owen"})]),
    TS("market","A shop that was not a shop",`Elsie keeps a black-and-white photograph inside the lid of her crate. The stall in the middle is her mother’s. In the back, outside Ada’s shop, there is no counter and no glass facing the street. There are people passing and changing direction, sitting on the front step, and bringing in things from the garden without tags attached.

The agreement was meant to let people cross someone's land without asking every time, Elsie says. They were about to lose not just houses but the habit of reaching one another. The county was happy to talk about roads and not about where people could walk. “When I started putting prices on everything,” she says, “Ada asked me what I would put on a chair.”

There is an agreement here worth recovering even if you don't use it as leverage. Elsie asks whether anyone would come to a meeting that wasn't being called by the people who had asked them to leave the last one.`,[
    TC("Promise a public table at the shop after trading",{favor:"elsie",mark:"publicTable"}),TC("Give Elsie a copy for the stallholders first",{favor:"elsie",reputation:1})]),
    TS("inn","What may be read aloud",`Nell says the upstairs room is free if you can persuade the radiator not to knock. Six people arrive. The seventh sits on the stair until someone notices she has brought her own tea. You talk for a long time about whether a piece of paper can restore a path that has been under water since the year they opened the road. The argument changes when you begin to talk about living people getting behind the same closed gate.

Eventually Owen reads the old names aloud. The people with family among them have been asked first. What is left is sufficiently strange on its own: a promise large enough to have changed the shape of the town, and no trustworthy route for a person to hold the council to it. June, who has had more than enough of signatures, asks what promises these people are prepared to make in the room where they sit.`,[
    TC("Print a shared transcript for the meeting",{pay:7,gear:"transcript",reputation:2}),TC("Ask the attendees to sign one copy together",{gear:"transcript",favor:"owen"})]),
    TS("shop","The map becomes usable",`People arrive at the shop with small additions to the map. One is a bench, one a ramp, one a man who knows how to open the east gate without having to reach it from the dark side. There is a place on the map where you have to stop and knock instead of walking through. You don't color it the same as the closed passages. It's a different kind of place, available on another person's terms.

You find a box for the transcript. It doesn't need to be one nobody can open. It needs to be one the people who made it know how to find. Elsie has contributed a sign, made from a lid off her crate. Use the door, it says. The paint is still wet.`,[
    TC("Pin the safe routes in the window",{reputation:2,mark:"publicRoutes"}),TC("Leave the routes in the keeping of the people who live there",{favor:"owen",reputation:1,mark:"privateRoutes"})])
  ]},
  winter:{title:"A Place to Keep the Light",day:5,chapter:6,needs:2,desc:"Another hard rain approaches. Bellwick needs to decide what the shop is for.",steps:[
    TS("bridge","The level rises",`Lewis carries a ruler attached to a long piece of scrap timber. He uses it as though he could make careful measurement be enough. He isn't asking you to agree the forecast is bad. He is asking whether he should knock on the doors before or after dusk.

On the back of a receipt from Ada’s shop, you draw the low side of the valley far larger than it is on any council plan. For the length of one errand it doesn't matter whether people meet here out of kindness or because you do reasonably good trade in the afternoon. What matters is that there is a place they already know how to reach. You and Lewis start by making a list of those who will need more than a knock.`,[
    TC("Put three candles aside for the low houses",{stock:["candles",3],reputation:1,mark:"winterStock"}),TC("Ask the road crew to mark and light the turnoffs",{favor:"lewis",mark:"winterRoute"})]),
    TS("market","Goods meant for a different day",`The van can't cross with a full load, so Elsie has brought the supply crates up one at a time in a wheelbarrow. On the third journey you take over. When you get back, she has carried her next load in her apron. It is the kind of efficiency that never appears on one of the forms you have found in Bellwick.

She gives you three possible plans. Make people pay the ordinary price so there will be money to open tomorrow. Give away essentials, but put down which suppliers expect to be paid later. Or find enough food and dry blankets today not to need an argument about pricing until the river goes down. A town is permitted to have all three sorts of shop, she says. The trouble is needing all of them at the same hour.`,[
    TC("Pay £15 for emergency stock now",{pay:15,add:["tea",5],reputation:2}),TC("Arrange a pool of donated essentials with Elsie",{favor:"elsie",add:["candles",3]})]),
    TS("mill","Two sides of the same ledger",`Lenore doesn't know if she can commit the people at the mill to anything that has to happen in daylight. She can commit herself to putting down her name. She says it more than once, which initially makes it sound rehearsed. Then she asks if you can show her how the shop keeps a record without keeping a debt against every person who has come inside it.

You use both sides of a page. On one are the actual costs. On the other are the contributions people agreed they wanted to be noted for. The lists don't balance in pounds. There is a way in which they balance, and a way in which trying to make them balance would turn them into the old ledger again. Lenore crosses out the word owed when she sees the difference.`,[
    TC("Ask Lenore to register the shop as a public shelter",{favor:"lenore",mark:"winterShelter"}),TC("Set up a separate reserve so the shop can stay independent",{reputation:1,mark:"winterReserve"})]),
    TS("shop","The keys during rain",`Rain starts on the shop windows, late enough that the light has already changed. Ada finds the damage in the wall where she used to put the temperature chart. She says she'd like to have the till further back and the front window made so that someone passing after dark can tell if there's a person inside.

A dozen people have made promises about the shop. This doesn't mean you'll be able to leave them all at the counter, or that the work is finished. It means that one evening, when the numbers don't add up, you may ask somebody how far you got before you ran out. You decide what you want the new agreement to be able to do. Nobody has signed the last page yet.`,[
    TC("Become a community shop: lower overhead and stronger local ties",{gear:"deed",policy:"cooperative",reputation:2}),TC("Keep an independent shop: trade with more visitors and suppliers",{gear:"deed",policy:"independent",reputation:2}),TC("Keep a refuge: earn goodwill when you give stock away",{gear:"deed",policy:"refuge",reputation:2})])
  ]}
};

// A late Bellwick lead. The story stays in the player's town save.
ARCS.deposit={
  "title": "The Last Deposit",
  "afterHours": true,
  "day": 1,
  "chapter": 4,
  "desc": "Bellwick Mutual has a receipt in Ada’s name for a deposit nobody is supposed to open.",
  "steps": [
    {
      "place": "shop",
      "title": "Account pending",
      "body": "A receipt has come through the shop door without an envelope. You take it off the mat and the wet old carpet lets go of it reluctantly. Bellwick Mutual acknowledges receipt of a single deposit, to be transferred before dawn. The list of authorized witnesses has one line. Ada Bell signed it twenty-seven years ago.\n\nThe date printed across her signature is tomorrow's. On the reverse, in pencil, is a promise: nobody else from this town. You have seen Ada make a promise in pencil before. It means she expects the paper to outlast whoever wrote it.\n\nThere is an address at the bottom, though it is easier to remember the bank by the clock that has been stuck at seven minutes to six since you were young. At the window across the street Nell is taking down the chairs. She looks at the slip in your hand, not your face, as she pulls the blind.",
      "choices": [
        {
          "label": "Keep the original receipt",
          "e": {
            "gear": "bankReceipt",
            "mark": "depositOriginal"
          }
        },
        {
          "label": "Trace Ada’s handwriting into your notebook",
          "e": {
            "gear": "bankReceipt"
          }
        },
        {
          "label": "Show Nell the promise before you leave",
          "e": {
            "gear": "bankReceipt",
            "favor": "nell",
            "mark": "depositShared"
          }
        }
      ]
    },
    {
      "place": "bank",
      "title": "The widow’s receipt",
      "body": "The public counter is closed. A woman in a shirt with its collar repaired from the inside is making a second cup of coffee that neither of you is likely to drink. Vittoria Giovanni puts a cup on the edge of a blank ledger page. It leaves no ring.\n\n“You’re thinking of the family,” she says when you give her your name. “Giovanni is the family. Tonight I answer to the Hecata.” The smallest safe in the room contains a row of calling cards, each one belonging to somebody who was dead before you left Bellwick. She says the family was paid to put names back on the papers of people who didn't get graves. It was good work until they discovered that the people paying them had kept the originals.\n\nVittoria turns a receipt toward you. There is a thumbprint in the box marked PERSON RECEIVED. The ink is wet. She asks whether Ada ever told you who can withdraw a debt once the person who owes it is dead.",
      "choices": [
        {
          "label": "Ask Vittoria to witness the transfer, not just file it",
          "e": {
            "favor": "vittoria",
            "mark": "depositWitness"
          }
        },
        {
          "label": "Ask what the dead remember that the bank doesn’t",
          "e": {
            "favor": "vittoria",
            "gear": "burialCounterfoil"
          }
        },
        {
          "label": "Keep the receipt in sight and ask who paid the fee",
          "e": {
            "gear": "burialCounterfoil"
          }
        }
      ],
      "meet": [
        "vittoria"
      ]
    },
    {
      "place": "archive",
      "title": "The fifth chime",
      "body": "The clock in the archive is being wound by someone who does it six turns left-handed and one turn right. Wen Sallow announces in a dry voice that they are Malkavian, not on the council, and not the reason the clock is wrong. They have been sorting the dispatch times because for thirty years the bank has published the time of every important closing as six o'clock. The entries are always out by seven minutes.\n\nThey hand you a photograph of the bank when it opened. The clock is already stopped. At the edge of the picture a child is holding the hand of a person you can't see. Wen thinks it is more useful to know what a photograph deliberately left out than to know who took it.\n\nThere are three slips to choose from. On two of them the time is written carefully. The third is a receipt for a harp that no one in Bellwick has ever owned. It is the only one with a witness.",
      "choices": [
        {
          "label": "Ask Wen to come with you as a witness",
          "e": {
            "favor": "wen",
            "mark": "wenWitness"
          }
        },
        {
          "label": "Keep the odd receipt and follow the harp clue",
          "e": {
            "gear": "harpSlip",
            "favor": "wen"
          }
        },
        {
          "label": "Look for the time corrected in someone else’s hand",
          "e": {
            "gear": "harpSlip",
            "mark": "depositExact"
          }
        }
      ],
      "meet": [
        "wen"
      ]
    },
    {
      "place": "inn",
      "title": "A rehearsal for no audience",
      "body": "Iona Vale is sitting at the inn piano with the cover down. She does not need it open to tell how far the workmen have moved it since her last visit. She puts one hand on the varnish and says the room sounds older. Later, when you ask whether she is Toreador, she asks how you could tell. You say, truthfully, that Wen told you.\n\nThe harp was an exhibition piece from a museum the Prince once owned. There is a little brass foot on its case with a mark made by a porter who couldn't write his name. Iona recognized that mark when the same porter turned up last week on a delivery docket for a black coffin. Somebody wanted it to look like a returned work of art.\n\n“Artists know when someone is using the frame to say the picture isn't there,” she says. She could put you on the guest list for the Prince’s gathering. The invitation isn't free. She wants to be there when the porter gets his own name back.",
      "choices": [
        {
          "label": "Promise Iona the porter gets a name in the record",
          "e": {
            "favor": "iona",
            "mark": "depositPorter"
          }
        },
        {
          "label": "Ask to come under your own name, without her invitation",
          "e": {
            "favor": "iona",
            "mark": "depositOwnName"
          }
        },
        {
          "label": "Tell Iona who took payment for the original receipt",
          "e": {
            "favor": "iona",
            "mark": "depositIonaTrust"
          }
        }
      ],
      "meet": [
        "iona"
      ],
      "variants": [
        [
          "depositExact",
          "You show Iona the corrected time. She recognizes the pencilled seven; the porter measured the time by the clock he was paid to wind."
        ]
      ]
    },
    {
      "place": "bank",
      "title": "A Prince without a crown",
      "body": "Prince Beatrice Hales is a Ventrue who has learned to make the bank’s smallest interview room seem sufficient. The coat stand has no coat on it. If you had come here for a mortgage, you would have been offered a seat before she asked your business.\n\nInstead she asks what you think the Camarilla is for. You look at the frosted glass that separates her from the dark banking hall. “Among other things,” she says, before you answer, “it keeps the people on that side of a pane alive long enough to think it is only a pane.” On the desk is a letter ordering the Sheriff to deliver one elder, Isidore Fenn, from the river to the old vault, enclosed in his coffin.\n\nHales says Isidore is in torpor and won't wake on his own tonight. His old estate still owns the debt on two dozen homes. She wants both the elder and the books locked away; the court can settle the question later. There is no date on this later.",
      "choices": [
        {
          "label": "Agree to bring the coffin in, but demand a public hearing inside the court",
          "e": {
            "favor": "hales",
            "mark": "depositHearing",
            "gear": "transferWrit"
          }
        },
        {
          "label": "Accept passage and make no promise about the destination",
          "e": {
            "gear": "transferWrit"
          }
        },
        {
          "label": "Ask the Prince to put the debt terms in writing",
          "e": {
            "favor": "hales",
            "mark": "depositWritten",
            "gear": "transferWrit"
          }
        }
      ],
      "meet": [
        "hales"
      ]
    },
    {
      "place": "bridge",
      "title": "Two ways across",
      "body": "Sheriff Safiya Dar stands on the near parapet studying the river as if it were a witness who had already contradicted herself once. She is Banu Haqim; the authority to carry out the Prince’s sentence is hers, but she won't agree that the Prince can make something true by ordering her to write it down.\n\nAs she speaks, a woman who has been standing on the other side of the road steps into the small circle of light. Rook Fen is Gangrel. She knows which part of the valley the old roads still belong to, and says two men have been asking at farms for a coffin that was never buried. She heard the same question from a Sabbat pack up north. She does not have another name for them, only a description of the silence they left behind.\n\nSafiya offers you one of two introductions before the ferry comes. Rook can show you the return road; Hester Quinn, the Brujah organizing the church watch, can tell you who has agreed to stay awake. Neither changes where the ferry will arrive. Both might change who is waiting.",
      "choices": [
        {
          "label": "Follow Rook to the mill and hear what the river people know",
          "e": {
            "favor": "rook",
            "jump": 6
          }
        },
        {
          "label": "Find the Brujah volunteers keeping watch at St. Orison’s",
          "e": {
            "favor": "safiya",
            "jump": 7
          }
        }
      ],
      "meet": [
        "safiya",
        "rook"
      ]
    },
    {
      "place": "mill",
      "title": "What the river kept",
      "body": "Rook shows you the dog bowls first. They have been filled and moved higher up the steps each night the water rose. Down at the mark made by the last flood, somebody has attached an iron tag to the mill wall. The tag is the same shape as the one drawn on Ada's receipt, but it turns out there were always two. One went with the coffin. The other stayed with the people who could say it had passed.\n\nYou ask what the Camarilla says about this arrangement. Rook answers by showing you the holes in her sleeve where she used to wear the Prince's pin. The holes are neater than the rest of the cloth.\n\nShe'll put people beside the crossing to get the ferry hands home. But she wants you to promise that the route she shows you will not wind up on a court map where the next Prince could find it.",
      "choices": [
        {
          "label": "Promise to leave the river route out of the court record",
          "e": {
            "favor": "rook",
            "mark": "depositRiver",
            "jump": 8
          }
        },
        {
          "label": "Ask her only to look after the ferry hands",
          "e": {
            "favor": "rook",
            "mark": "depositLiving",
            "jump": 8
          }
        },
        {
          "label": "Write down that someone will answer for the crossing",
          "e": {
            "gear": "riverTag",
            "mark": "depositRiverWitness",
            "jump": 8
          }
        }
      ]
    },
    {
      "place": "church",
      "title": "The company of two lights",
      "body": "Hester Quinn has arranged the candles in pairs on the inside sill. The bright one is to make the room look occupied; the low one is to keep the person on watch from mistaking their own reflection for a face at the door. She is Brujah, like a number of people the Prince stopped inviting once they started asking who had paid for the new vault.\n\nHalf the church volunteers believe the thing on the ferry is a painting. Hester has not corrected them. They agreed to leave the crossing clear without having to sort the world into people who deserved to get home and people who did not. She has been trying to find a way to ask the same favor of the court for ten years.\n\nPinned beneath the candle tray is a list of the addresses that went into Isidore’s accounts. They are the destinations of tonight's volunteer deliveries.",
      "choices": [
        {
          "label": "Promise to keep the addresses out of the evidence you show the court",
          "e": {
            "favor": "hester",
            "mark": "depositProtected",
            "jump": 8
          }
        },
        {
          "label": "Ask Hester to take the list in herself if there’s a hearing",
          "e": {
            "favor": "hester",
            "mark": "depositLiving",
            "jump": 8
          }
        },
        {
          "label": "Copy the names of the willing witnesses, not the addresses",
          "e": {
            "gear": "witnessRoster",
            "mark": "depositRiverWitness",
            "jump": 8
          }
        }
      ],
      "meet": [
        "hester"
      ]
    },
    {
      "place": "repair",
      "title": "A signature that walked away",
      "body": "Safiya brings a white envelope to Mara’s empty workbench. She waits until you have both heard the shop clock stop before she takes out the paper. It was signed twice. One signature was made by the porter Iona knew. Under it a second name is written in exactly the same hand, including the break in the letter where a damaged finger leaves a gap.\n\n“Not a forgery,” Safiya says. “Fleshcraft.” She knows a Tzimisce called Anca Voss who once worked for the people moving the coffin and has since been trying to get her name off their papers. If Anca can say who ordered a second body made to carry the porter’s name, Safiya can refuse the Prince's instruction to deliver cargo without asking what was done to get it there.\n\nFor the first time, Safiya sounds like a person thinking about how much it will cost to do her job correctly.",
      "choices": [
        {
          "label": "Ask Safiya to keep the two signatures separate as evidence",
          "e": {
            "favor": "safiya",
            "mark": "depositEvidence"
          }
        },
        {
          "label": "Tell her you won’t bring Anca in as a prisoner",
          "e": {
            "favor": "safiya",
            "mark": "depositAsylum"
          }
        },
        {
          "label": "Take a copy so the originals can’t be the only proof",
          "e": {
            "gear": "twoSignatures"
          }
        }
      ],
      "variants": [
        [
          "depositPorter",
          "You ask Safiya not to read ‘the porter’ into the record. She takes a pencil and writes a little space where a name can go."
        ],
        [
          "depositAsylum",
          "Safiya keeps the line for a prisoner’s signature covered as you leave."
        ]
      ]
    },
    {
      "place": "mill",
      "title": "What a body remembers",
      "body": "Anca Voss is at a worktable holding a glove half turned inside out. There is no knife on the table. She is showing you how even an ordinary glove remembers a hand after the hand is gone. Then she opens her own hand. For a moment the knuckles settle into the wrong places; slowly, like a figure seen in water, they find their way back.\n\n“That is Vicissitude,” she says. “Fleshcrafting. When the Sabbat wanted a porter who could sign for the coffin, they wanted the trick, not the person who'd have to live with having used it.” Anca left before the job was done. The porter who survived is hiding with a cousin. The other carried the receipt without knowing what his borrowed name bought.\n\nShe asks who will hear her if she tells the story. She has heard too many people call a trial a room where everybody gets a voice.",
      "choices": [
        {
          "label": "Offer Anca a place to speak without naming the porter’s cousin",
          "e": {
            "favor": "anca",
            "mark": "depositAnca"
          }
        },
        {
          "label": "Ask for a signed statement instead of putting her in the room",
          "e": {
            "gear": "ancaStatement",
            "mark": "depositEvidence"
          }
        },
        {
          "label": "Let Anca keep her name off the papers and take her warning to Safiya",
          "e": {
            "favor": "anca",
            "mark": "depositProtected"
          }
        }
      ],
      "meet": [
        "anca"
      ]
    },
    {
      "place": "bridge",
      "title": "The passage of a single guest",
      "body": "The ferry emerges so quietly that the first movement you see is the reflection of its light breaking against the bank. Four people carry the coffin ashore. Only one of them knows the name of the elder inside. The others have been told to treat the weight as if it mattered more than the reason for taking it.\n\nAcross the water a bell sounds once. Rook turns her head. She heard that same bell up north, in the hour before the Sabbat came asking for the thing no one had properly buried. Anca says she recognizes it too. A figure by the landing says, “The Sword of Caine would like its property back.” Anca says that the Sabbat can stop calling people property, and the figure walks into the rain without answering. Then the lid shifts a fraction of an inch. The hands on the coffin tighten together. No one lets go. Nobody comes out.\n\nYou can see the lights of the bank, pale and square at the end of the road. They are the only lights in Bellwick level with the water. As the coffin passes you, someone inside says Ada’s name.",
      "choices": [
        {
          "label": "Stay with the ferry hands until they reach the bank door",
          "e": {
            "mark": "depositLiving",
            "favor": "rook"
          }
        },
        {
          "label": "Walk beside the coffin and tell Isidore who is waiting",
          "e": {
            "mark": "depositElder"
          }
        },
        {
          "label": "Take the witnesses through the main door together",
          "e": {
            "mark": "depositWitness",
            "favor": "safiya"
          }
        }
      ],
      "variants": [
        [
          "depositRiver",
          "Rook’s people are there on the far bank. They don't wave; they stand where the ferry hands can see them."
        ],
        [
          "depositProtected",
          "Hester has moved the list away from the lamps. There are people on the bridge, but no addresses to read by their light."
        ]
      ]
    },
    {
      "place": "bank",
      "title": "An account with the dead",
      "body": "The coffin rests downstairs beneath a light meant to let a cashier count coins. Isidore Fenn is the only elder they transported, and old enough that his first loan was written before the bank had windows. He lies motionless while Vittoria draws her finger across the old ledger. For sale, a door. For arrears, a family name. For silence, a house. These were never the terms on the papers a family signed in the room above.\n\nIona reads the porter’s name first. The Prince lets her finish. Safiya has people waiting out of sight of the windows, not because there is an honest way to make this a secret again, but because it might yet become the difference between a night the living survive and a night they do not.\n\nFor the length of one breath the coffin gives the bank back its proper proportions: a basement beneath a place where people came with the money they had. You do not have to decide whether Isidore deserves a grave. You have to decide what everyone else is allowed to keep.",
      "choices": [
        {
          "label": "Give Vittoria the first word on who can testify",
          "e": {
            "favor": "vittoria",
            "mark": "depositDeadHeard"
          }
        },
        {
          "label": "Ask the Sheriff to read the charges before the Prince can call for a vote",
          "e": {
            "favor": "safiya",
            "mark": "depositCharges"
          }
        },
        {
          "label": "Give Anca time to decide if she wants the floor",
          "e": {
            "favor": "anca",
            "mark": "depositConsent"
          }
        }
      ],
      "variants": [
        [
          "depositElder",
          "You repeat what you told the coffin on the bank road. Isidore doesn’t answer again, but the effort of listening changes the air around the witnesses."
        ],
        [
          "depositLiving",
          "The ferry hands knock once at the outer door to say they're all accounted for."
        ],
        [
          "wenWitness",
          "Wen states what the clock read and what actually happened. This time the two statements go in different columns."
        ]
      ]
    },
    {
      "place": "bank",
      "title": "Where the debt goes",
      "body": "The Prince lays out the names of three people who could be made to take responsibility. For the first time tonight, none of them is you. She says the vault was built to keep two kinds of trouble apart: trouble that could still cost money, and trouble that had already cost too much. It sounds as if she is quoting the bank’s founders. She is probably quoting herself.\n\nOutside, the bell over Ada’s shop rings in a gust of wind. In daylight nobody will wonder why it rang. In the years to come, whether these houses are still here may come down to the plain terms somebody remembers agreeing to in this room.\n\nVittoria closes the ledger on her finger. There isn't a fourth destination for Isidore. But if you have brought enough people or evidence, there may be a fourth way to keep the debt from going with him.",
      "choices": [
        {
          "label": "Give the elder to the Prince, on record and with witnesses",
          "e": {
            "outcome": "crown",
            "favor": "hales",
            "reputation": 1,
            "gear": "debtRelease"
          }
        },
        {
          "label": "Place the coffin with the Hecata and put repayment outside the Prince’s court",
          "e": {
            "outcome": "hecata",
            "favor": "vittoria",
            "reputation": 1,
            "gear": "debtRelease"
          }
        },
        {
          "label": "Ask Safiya to hold the elder separately and freeze the accounts",
          "e": {
            "outcome": "law",
            "favor": "safiya",
            "gear": "debtRelease"
          }
        },
        {
          "label": "Separate the coffin from the claims and put the debt terms in the witnesses’ hands",
          "e": {
            "outcome": "treaty",
            "requiresAny": [
              "depositEvidence",
              "depositRiverWitness",
              "depositWritten",
              "depositWitness",
              "depositAnca"
            ],
            "reputation": 3,
            "gear": "debtRelease"
          }
        }
      ],
      "variants": [
        [
          "depositConsent",
          "Anca leaves her signed consent on the table and keeps her seat. She answers only the questions she agreed to answer."
        ],
        [
          "depositCharges",
          "Safiya’s charges remain on the table when the Prince starts to speak."
        ],
        [
          "depositDeadHeard",
          "Vittoria’s account is read without a single interruption. The Prince has to wait until the names are finished."
        ]
      ]
    },
    {
      "place": "shop",
      "title": "The receipt you keep",
      "body": "By morning the new receipt has stopped curling. You put it inside the cover of Ada’s cashbook. Nobody comes to check whether the shop opens at the usual hour. For the first time in several days that feels more like freedom than neglect.\n\nA customer counts coins into your hand. She is buying tea. She does not say that the house she came from was in the ledger, and you don't tell her you know. There should be at least one place in Bellwick where she can buy something without giving a second account of who she is.\n\nThe chime over the door sounds on the way out. By the time the next person comes in, you have moved the cashbook further back from the counter.",
      "choices": [
        {
          "label": "File the receipt with the records of people who can still answer for it",
          "e": {
            "reputation": 1
          }
        },
        {
          "label": "Keep the receipt safe and open the shop as usual",
          "e": {}
        }
      ]
    }
  ],
  "endings": {
    "crown": [
      "The Prince’s custody",
      "The Camarilla keeps the coffin. Before witnesses, the Prince strikes the household debts out of her claim. She keeps an elder and loses the right to collect in his name."
    ],
    "hecata": [
      "The mortuary agreement",
      "Vittoria and the Hecata take custody. The Prince loses her claim to the elder, and the mortuary must answer for the terms it signed. The houses are no longer collateral."
    ],
    "law": [
      "The Sheriff’s hold",
      "Safiya takes independent custody and freezes the accounts. Nobody gets to collect tonight. The debt isn't gone; for the first time somebody can contest it without first asking the Prince’s permission."
    ],
    "treaty": [
      "The witnesses’ accord",
      "The coffin goes into the vault under joint custody. The households get a witnessed release before the door closes. All the parties still have reasons to distrust one another, which is why the release has more than one signature."
    ]
  }
};
