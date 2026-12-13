"use strict";
const STAFF_RATE=10, SHIFT_HOURS=8, MARKET_HOURS=2;
const STOCK={
  groceries:{name:"Grocery baskets",cost:6,standard:10,min:7,max:14,initial:72,capacity:120,order:64,rush:12,
    daily:[35,29,31,37,30,41,23],step:8,cap:35,note:"Bread, milk, eggs and the other staples people pick up on their way home."},
  tea:{name:"Loose tea",cost:2,standard:5,min:3,max:9,initial:20,capacity:125,order:20,rush:5,
    daily:8,step:3,cap:11,note:"A dry black blend from Elsie’s market stall."},
  candles:{name:"Beeswax candles",cost:3,standard:7,min:4,max:11,initial:15,capacity:100,order:14,rush:4,
    daily:6,step:2,cap:6,note:"The kind Ada always kept by the back door."},
  preserves:{name:"Pear preserves",cost:4,standard:9,min:5,max:13,initial:12,capacity:100,order:14,rush:4,
    daily:5,step:2,cap:7,note:"From fruit grown on the higher side of the reservoir."},
  repair:{name:"Repaired radios",cost:7,standard:16,min:9,max:23,initial:0,capacity:25,order:5,rush:2,
    daily:1,step:1,cap:2,note:"Second-hand sets from Mara’s bench. Needs the repair counter."}
};
const PLACES={
  shop:{name:"Ada’s shop",when:"18 HIGH STREET · MARKET SQUARE",contact:null,copy:"The sign says PROVISIONS, in flaking gilt. Inside, the shelves are shallow enough that you cannot hide an empty row by moving boxes to the front. Under the till is a tin marked CHANGE, and under that, a note in Ada’s hand: Good stock is what they're still glad they bought tomorrow."},
  market:{name:"Market Square",when:"HIGH STREET · CAFÉ AND COURTHOUSE",contact:"elsie",copy:"Elsie Hart sets out her jars in order of hue, not price. It makes the lighter ones look like morning. The other stallholders have put down a board over the place where last winter’s frost pushed up the stones; if you step on the end closest to the cheese stall, it rocks like a seesaw."},
  inn:{name:"The Bream Inn",when:"21 HIGH STREET · EAST END",contact:"nell",copy:"Nell leaves the top latch open while there is still stew on the stove. A stack of unpaid tabs sits beneath the serving hatch, held together by an elastic band she's been threatening to replace for years. If you ask who owes what, she tells you who needs carrying home."},
  bridge:{name:"Causeway and bridge",when:"RESERVOIR ROAD · ABOVE THE FERRY LANDING",contact:"lewis",copy:"The oldest stones on the bridge are still warm on the inland face. Lewis knows which cracks are new and which ones only look new when it rains. He has marked places where somebody should stand if there is another flood, and never mentioned it to the council."},
  repair:{name:"Bell’s Repair",when:"22 HIGH STREET · OPPOSITE THE INN",contact:"mara",copy:"There are three radios on Mara’s bench and a small label printer that only works after it has heard a raised voice. She keeps the good screws in the saucer from a set that belonged to her grandmother. Nothing is thrown away before she has held it up to the light."},
  church:{name:"St. Orison’s",when:"CHURCH LANE · BY THE CLINIC",contact:"colm",copy:"The outer steps have been replaced with three different kinds of stone. Inside, Colm has left a box of blank labels beside the bread, in case somebody new comes in who doesn't want to say their name out loud."},
  archive:{name:"Public archive",when:"OLD SCHOOL ROAD · FORMER COUNCIL BUILDING",contact:"owen",copy:"Owen has moved the fragile records to the top shelf, though the shelves no longer fit the room. When somebody asks whether a particular box has been lost, he offers to let them hold it before answering. Most people change the question once it is in their hands."},
  mill:{name:"The old mill",when:"MILL LANE · BELOW THE RESERVOIR",contact:"lenore",copy:"The wheel isn't connected to anything that has been used in years. Lenore oils it anyway. The gaps between the boards let in enough light to read by, or to choose the places in the room where you won't be seen from outside."}
};
const PEOPLE={
  elsie:{name:"Elsie Hart",role:"Market supplier",place:"market",hello:"Elsie lays aside a chipped saucer for you. “Ada used to show up just before I packed the stall. If you know what you need, tell me before I start counting it.”",friendly:"Elsie slides the supplier’s price list across the counter instead of the one with neat handwriting. She treats this as a less intimate gesture than looking you in the eye.",gift:"tea"},
  nell:{name:"Nell Pike",role:"Innkeeper",place:"inn",hello:"“There’s a difference between making a place for someone and making them explain why they need one,” Nell says. She sets down a cup without asking which you came for.",friendly:"Nell tips tomorrow’s bookings toward you. “The Ferry Society is in. They’ll need more tea than they say, and fewer things to talk about.”",gift:"tea"},
  lewis:{name:"Lewis Bell",role:"Road keeper",place:"bridge",hello:"Lewis asks how old he looked when you first recognized him. He claims you took too long to answer. Only then does he ask what the road is like from the other direction.",friendly:"Lewis draws the lower turnoff in your notebook. “I've had thirty years to be wrong about it,” he says. “Come with me once before you send somebody else.”",gift:"candles"},
  mara:{name:"Mara Bell",role:"Repairer",place:"repair",hello:"Mara asks whether the shop could take repaired sets on commission. Under the dotted line she's drawn, you can still read the note she started to write about Ada.",friendly:"Mara says you don't have to be interested in a set to listen to it while she tunes it. Then she tunes it to the frequency you noticed yesterday.",gift:"tea"},
  colm:{name:"Colm Fraser",role:"Church caretaker",place:"church",hello:"Colm shows you the back stairs first. The wood is worn in the middle, but the third step is worn only on the edge. He tells you whose shoulders made it necessary to carry the bread sideways.",friendly:"Colm shakes the end of the wick into a butter dish and asks whether you will put a note on the counter. He has been taking the same three bags twice a week for fifteen years.",gift:"candles"},
  owen:{name:"Owen Price",role:"Archive volunteer",place:"archive",hello:"Owen says he is taking his lunch break and then spends it finding a book for you. The bookmark in it is a deposit slip with somebody's lunch order written on the back.",friendly:"“People think I keep secrets because I have the keys,” Owen says. “Really I keep them because they haven't come back to tell me what I may do with them.”",gift:"preserves"},
  lenore:{name:"Lenore Ash",role:"Keeper of the mill",place:"mill",hello:"Lenore has changed the lock and left the door open. She says nobody ought to have to decipher which of those two signals she means.",friendly:"She pulls over a second chair without moving the papers off the table. “You can read the parts that are about you,” she says. “The other parts belong to different people.”",gift:"tea"}
};
const CONTRACTS={
  elsie:{item:"preserves",qty:3,reward:33,title:"Three jars for the county stall"},
  nell:{item:"tea",qty:4,reward:26,title:"Tea for the Ferry Society"},
  lewis:{item:"candles",qty:3,reward:27,title:"Emergency candles for the road crew"},
  mara:{item:"repair",qty:2,reward:39,title:"Two working radios for the ferry shelter"},
  colm:{item:"candles",qty:3,reward:27,title:"Candles for the west aisle"},
  owen:{item:"tea",qty:3,reward:20,title:"Tea for the volunteers"},
  lenore:{item:"preserves",qty:3,reward:34,title:"A pantry order for the mill"}
};
const DAYS=[
  {name:"Market morning",desc:"Good footfall. Locals notice fair prices.",boost:{tea:1,preserves:1}},
  {name:"Rain all afternoon",desc:"Tea and candles sell. The jam van is stuck up the valley.",boost:{tea:2,candles:1,preserves:-1},short:"preserves"},
  {name:"Clear and cold",desc:"Quieter on the street. Candle sales pick up after dark.",boost:{candles:2}},
  {name:"Coach in from the county",desc:"Visitors buy gifts and stop to browse.",boost:{preserves:2,repair:1}},
  {name:"Power cuts on High Street",desc:"Candles and radios are in demand. The workshop has no power to repair more sets.",boost:{candles:2,repair:2},short:"repair"},
  {name:"Saturday trade",desc:"A busy day for every shelf.",boost:{tea:1,candles:1,preserves:1,repair:1}},
  {name:"A quiet Sunday",desc:"Fewer passers-by; regulars still come in.",boost:{tea:-1,preserves:-1}}
];
const NIGHT_ROOMS={
 haven:["A shuttered haven","Rest here to regain 1 Willpower on waking."],
 network:["A private phone line","Arrange one discreet feeding per chapter."],
 influence:["A room for Camarilla business","Gain one die at Camarilla hearings."]
};
// Once-only beats between a first visit and an established friendship.
const RETURN_CALLS={
 elsie:["Elsie puts the scale weights away and lends you her stool. A boy buys a single egg and carries it home in his hat.","A corner of your old order sticks out of her account book. She has marked the crates you sent back in good condition."],
 nell:["Nell has a needle in her mouth. You hold the hem of a curtain steady while she finishes the last inch.","From the landing she sends you back to fetch the guests’ shoes. By the time you get upstairs there’s a clean towel over each pair."],
 lewis:["A child in a wool hat waits for Lewis to wave before she runs the whole length of the bridge. He keeps a tally of her times on his sleeve.","Lewis lets you hold the end of the measuring tape. The mark you made on the post has gone under the water."],
 mara:["Mara fits a dial to an old set. When the music starts you catch her looking for someone in the empty doorway.","A package from the next valley has come for you both. You spend the last of the evening sorting its tiny brass screws by length."],
 colm:["Colm has been asked to ring the bell for a wedding in a town he has never seen. He checks the time against your watch.","You find Colm in the vestry taking up the hem of a choir robe. On the little stool beside him is a saucer full of pins."],
 owen:["Owen hands you a jar of paste. Between you, the torn corner of the oldest parish map goes back where it belongs.","Owen takes a print out to the steps in a brown envelope. You wait with him until its owner waves from the bus."],
 lenore:["Lenore holds the outer door while you take in the dry laundry. Each pillowcase carries a different embroidered flower.","A new hinge lies beside the wheel. Lenore wants you here to listen while she tries the door from the other side."],
 vittoria:["Vittoria lets you try the scales used to weigh the old coins. A button on her sleeve weighs as much as a sixpence.","She has taken a black ribbon off an old account. You watch her smooth it flat before she folds it into her purse."]
};
const GEAR={
 key:["Shop key","Ada’s note is tied around its neck. It cannot be sold."],
 notebook:["Field notebook","Your notes from the first weekend and the stories people tell afterward."],
 torch:["Winding torch","Lewis’s gift. Its light reaches the lower culvert."],
 radio:["Ada’s red radio","Mara repaired it without replacing the paper label under the dial."],
 roster:["St. Orison’s roster","Signed by the volunteers, with permission from those named."],
 survey:["Surveyor’s copy","The old rights of way, in ink rather than from memory."],
 transcript:["Bellwick testimony","An account the witnesses agreed could leave the town."],
 deed:["Community provision agreement","Bellwick’s new plan for the shop, signed in several different inks."]
};
Object.assign(PLACES, {bank:{name:"Bellwick Mutual Bank",when:"20 HIGH STREET · CLOCK CORNER",contact:"vittoria",copy:"The brass over the doors was polished in a small square where workmen meant to keep going. Inside, a marble counter divides the banking hall cleanly in two. The thin line in the floor below it is where borrowers shuffled their feet for almost a hundred years."}});
Object.assign(PEOPLE,{"vittoria":{"name":"Vittoria Giovanni","role":"Hecata · Mortuary and bank liaison","place":"bank","hello":"Vittoria sets out a second receipt. She doesn't assume you came to sign it.","friendly":"“You have a witness now,” Vittoria says. “Decide what you want the witness to remember.”","gift":"tea"},"wen":{"name":"Wen Sallow","role":"Malkavian · Archive researcher","place":"archive","hello":null,"friendly":null,"gift":"tea"},"iona":{"name":"Iona Vale","role":"Toreador · Pianist and curator","place":"inn","hello":null,"friendly":null,"gift":"tea"},"hales":{"name":"Beatrice Hales","role":"Ventrue · Camarilla Prince of Bellwick","place":"bank","hello":null,"friendly":null,"gift":"tea"},"safiya":{"name":"Safiya Dar","role":"Banu Haqim · The Prince’s Sheriff","place":"repair","hello":null,"friendly":null,"gift":"tea"},"rook":{"name":"Rook Fen","role":"Gangrel · River guide","place":"bridge","hello":null,"friendly":null,"gift":"tea"},"hester":{"name":"Hester Quinn","role":"Brujah · Church watch organizer","place":"church","hello":null,"friendly":null,"gift":"tea"},"anca":{"name":"Anca Voss","role":"Tzimisce · Fleshcrafter","place":"mill","hello":null,"friendly":null,"gift":"tea"}});
Object.assign(GEAR,{"bankReceipt":["Bellwick Mutual receipt","Ada’s signature and an entry for a deposit nobody is supposed to open."],"burialCounterfoil":["Mortuary counterfoil","Vittoria’s copy bears a thumbprint in the box marked PERSON RECEIVED."],"harpSlip":["Receipt for the museum harp","The only slip Wen found with a witness and a time worth remembering."],"transferWrit":["The Prince’s transfer writ","An order to receive Isidore Fenn and his coffin at Bellwick Mutual."],"riverTag":["Rook’s iron tag","The crossing’s matching witness tag, kept beside the river."],"witnessRoster":["Ferry witnesses","Names volunteered for the Prince’s court, without private household addresses."],"twoSignatures":["Two signatures, one hand","Safiya’s two documents in a single copy. One name was borrowed."],"ancaStatement":["Anca’s signed account","Her account of why the Sabbat wanted a second porter with the first porter’s hand."],"debtRelease":["Bellwick Mutual disposition","The written ruling on the coffin and the household accounts."]});

// Inventory at the other premises is separate from Ada's shelves. Each lot
// represents one sale and includes its materials. Fees apply on trading days.
// Asking prices are about five weeks of managed profit at starting reputation.
const FIRMS={
  shop:{name:"Ada’s Provisions",manager:"Jo Marchant",hourly:12},
  bakery:{name:"Orchard Lane Bakery",manager:"Peg Fenwick",price:1950,stock:100,
    good:"loaves",cost:2,rate:4,rent:40,hourly:12,sensitivity:38,boost:8,demand:[94,86,98,96,84,121,88],
    description:"At the top of Orchard Lane. The Saturday queue reaches the pear tree."},
  laundry:{name:"Bridge Street Laundry",manager:"David Ashe",price:3350,stock:45,
    good:"bundles",cost:4,rate:10,rent:45,hourly:12,sensitivity:6,boost:3,demand:[39,48,38,42,36,41,31],
    description:"In the lower ward. Wet weather fills the drying racks. Refugees bring extra work during the evacuation."},
  press:{name:"The County Print Shop",manager:"Kitty Short",price:4750,stock:30,
    good:"print runs",cost:6,rate:18,rent:56,hourly:14,sensitivity:2,boost:2,demand:[26,31,24,30,0,28,23],
    description:"Programmes and county circulars on Old School Road. Extra work at the inspection, no printing during a power cut."}
};
// One settlement per new story date. A jump of several weeks closes one
// trading day. Explicit shop days count as having covered that transition.
const BUSINESS_DATES=[
 "square archive church ferry return1 cafe",
 "shopday valevisit",
 "tomsearch supper lightBill",
 "tape knock landing culvert",
 "witness ada lenore ledger lockdown gatehouse refuge workTin pinprick",
 "nightwork mill vigil underwell underterms trap offer consent",
 "underwake trapwake human embrace counterplan",
 "plan porches press bridge cross public court escape",
 "firstDusk hungerAid nightHunt",
 "haven caller",
 "darkCourt darkNetwork",
 "nightFinish",
 "hunterLetter hunterDepot hunterInn",
 "hunterDawn",
 "warCouncil warPrep",
 "warDeployment",
 "warAfter"
].map(group=>group.split(" "));
