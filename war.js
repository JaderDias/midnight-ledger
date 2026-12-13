"use strict";
// Two evenings, a single commitment each night. The shop is a separate save.
// Only the UI settles the real invoice. Simulation of a choice never spends cash.
const WAR_PRICE = 720;
const WAR_ASSETS = {
  security:["Private security",["road"]],
  ghouls:["Ghoul company",["road","mill"]],
  szlachta:["Anca’s szlachta",["mill"]],
  allies:["Valley allies",["mill","court"]],
  volunteers:["Night volunteers",[]]
};

Object.assign(SCENES,{
  warCouncil:S(13,"SIX WEEKS LATER · THE VAMPIRE COURT","A town is not a border",`
The first refugees come from Harrowby. One wears a hospital gown under his good coat. He had time to find the coat, he tells June, but he didn’t have time to put on his shoes. The second night the mill runs out of blankets. On the third, Prince Hales calls the Camarilla to the old courthouse on Market Square.

The Second Inquisition has been through Harrowby. At the county depot a man you’ve seen before is collecting forwarding addresses. Among the Kindred displaced by the searches is Edith Crowe, who used to control half the valley. She has sent Hales a demand for the mill, the right to feed in the lower ward and the names of everyone the mill has hidden. Her seal is a child’s thumbprint in red wax.

Hales slides her own seal across the table. She’ll recognize a claim made in her name. In return, she wants a voice in who stays at the mill.

June slips a bus timetable underneath it. Eleven households have offered to take people in. She can put a driver at the bridge, if the households get to choose their guests.
`,[
    O("Take Hales’s seal · Owe the Camarilla £60 a week · Courthouse +1 die","warPrep",{flag:"warCharter",courtFavor:1}),
    O("Sign June’s compact and answer to the households · Bridge +1 die","warPrep",{flag:"warCompact",freeFavor:1})
  ]),
  warPrep:S(13,"FIRST NIGHT · ADA’S SHOP","What it will cost to hold",`
Ada clears half the counter. You have two nights before Crowe arrives. With half the telephone lines out, Mara can put one agreement in place each night. She has already taken the shop’s phone number off the public board.

The coach company has a firm it trusts to keep the bridge open. Payment is due on signing. Miriam brings a second offer from a company of ghouls whose patron fled Harrowby. Their foreman, Kit, turns out his pockets to show you the empty vials. He needs to know who’ll supply the next month’s blood.

Anca Voss brings Emil, a ghoul already reshaped by her hand. He wants her to finish the work so he can stand beside her at the mill. “A szlachta,” she says. Emil puts down a photograph of a room with a skylight. That’s what he’d like afterwards.

The valley Kindred offer a pact. On the back are the names of two people who’ll need a bed here when winter comes.
`,[
    O("Pay £"+WAR_PRICE+" from the shop for private security · Bridge","warDeployment",{warAsset:"security",warCost:WAR_PRICE}),
    O("Give Kit’s company vitae · Bridge and mill · +2 Hunger, 1 Stain","warDeployment",{warAsset:"ghouls",hunger:2,stains:1}),
    O("Sponsor Emil as Anca’s szlachta · Mill · 1 Stain and a room to find","warDeployment",{warAsset:"szlachta",stains:1}),
    O("Make a reciprocal pact · Mill and courthouse · Promise two beds","warDeployment",{warAsset:"allies",freeFavor:1}),
    O("Put volunteers on the night line · Reduce exposure by 1, no extra dice","warDeployment",{warAsset:"volunteers",exposure:-1})
  ]),
  warDeployment:S(13,"SATURDAY · THE OLD MILL","Where you will stand",`
The bell sounds once. June is carrying a stack of blankets and has to put them down before she can answer it. Crowe’s messenger brings a last offer. Turn over the mill and its sleepers and everybody else can cross the bridge. Before anyone asks who counts as everybody else, the messenger asks if there is anywhere his mother could sit. June makes a seat from the folded blankets.

At the depot people are waiting for a driver. At the mill an old man has slept through two attempts to wake him. At the courthouse a French window that used to open onto the garden has been painted shut. Ada puts the papers on a chair instead of on the table. “That’s where they’ll look first,” she says.

One of the first Harrowby families is already at the bridge on Reservoir Road. The daughter has her father’s coat and he has her suitcase. Everything else they own is at the mill.
`,[
    O("Get the families across the bridge · Clear the mill to save the people","warAfter",{warAim:"road",onPass:"warHeld",onFail:"warCostly",difficulty:4},"notice"),
    O("Stand with the sleepers · Risk losing the mill","warAfter",{warAim:"mill",onPass:"warHeld",onFail:"warCostly",difficulty:4},"resolve"),
    O("Force a compact before the Prince’s court · Risk a public breach","warAfter",{warAim:"court",onPass:"warHeld",onFail:"warCostly",difficulty:4},"ties")
  ]),
  warAfter:S(13,"SUNDAY · BEFORE DAWN · ADA’S SHOP","The book of things lent",`
The shop door sticks where someone used a borrowed key and left a little brass in the lock. You and Ada agree to leave it alone until the locksmith opens. She can still get out through the back. She shows you twice, because the first time you are looking at the floor.

There’s paper all over the counter. Ada puts the receipts in one pile and the names of people who want a call in another. A few have asked to be left alone until they get in touch. She leaves the backs of their slips blank and feeds them to the stove.

“The old shop used to keep a book for things lent out,” Ada says. “Things you’d like to see again.”

She looks for it in the bottom drawer and finds a receipt from the summer you left, and a spare bulb for a torch nobody has owned for years. In the end she gets a new notebook. She leaves it open between you.
`,[
    O("Stay and start the repairs · Keep your obligations here","end",{warDone:"rebuild"}),
    O("Give Ada the key and leave Bellwick · Keep your promises from the road","end",{warDone:"depart"})
  ])
});
if(typeof STORY_PAYOFFS!=="undefined")Object.assign(STORY_PAYOFFS,{
  warCouncil:[
    "June watches the Prince put an expiry on the mandate. Below it, in much smaller writing, you find the date of your first appearance as a debtor.",
    "June leaves room for people who aren’t at the meeting. Hales keeps her seal. Two members of her court stay to hear the terms anyway."
  ],
  warPrep:[
    "Ada counts out the fee. The firm signs for the evacuation only. Lewis writes its telephone number inside his bus driver’s cap.",
    "Kit asks to hear the terms again before he drinks. He takes the last vial himself, then runs a thumb around the inside of the glass.",
    "Anca asks you to leave the room while she works. When Emil joins you later, he has brought his old coat. Both sleeves have been let out.",
    "Three independent Kindred sign, each on a separate line. The one farthest upriver gives you the dimensions of a borrowed mattress.",
    "Nell rounds up six people who know their callers by voice. The wastebasket fills with little curls of paper torn off the edges of the address book."
  ],
  warDeployment:[
    {ok:"June calls out that the last passengers are through. Only then does Lewis turn the sign around to let the people waiting behind know there is nobody else to bring.",
     fail:"The second bus leaves its luggage behind. Lewis takes two more passengers. The last two families are still on the wrong side when the barriers come down."},
    {ok:"Someone lifts the latch from inside the mill. A woman who has been hiding below the stairs asks where to put the kettle. Nobody tells her it has to wait.",
     fail:"Mara comes out of the mill last, with the old man’s blanket over one arm. Before she reaches Mill Lane, Crowe’s clerk has put a price on each room."},
    {ok:"June reads the conditions one at a time. Crowe looks round at the people who have come to hear her answer. In the end she asks for a pen.",
     fail:"Crowe leaves her copy unsigned. A county photographer on the steps gets a clear view of the witnesses. Someone has already given him a list of names."}
  ],
  warAfter:[
    "Ada slides the notebook your way. You leave your name under an empty line, in case the next person wants to write theirs without asking.",
    "The notebook stays in the shop. Ada gives you a different scrap of paper, big enough for a telephone number and nothing else."
  ]
});

function warAssets(s){
  return Array.isArray(s.flags.warAssets)?[...new Set(s.flags.warAssets.filter(x=>Object.hasOwn(WAR_ASSETS,x)))]:[];
}
function canBeginWar(s){
  return s.node==="end"&&s.turned&&!!s.flags.hunterDone&&!s.flags.warDone&&!s.flags.finalDeath&&!s.flags.lostSelf;
}
function beginWar(s){
  return canBeginWar(s)?{...s,node:"warCouncil",roll:null,beat:null,events:["Experience +1"],echo:"",xp:(s.xp||0)+1}:s;
}
function warBlockReason(s,o){
  if(o.changes.warCost&&Number.isFinite(s.townSupport?.cash)&&s.townSupport.cash<o.changes.warCost)return "Short by £"+(o.changes.warCost-s.townSupport.cash);
  if((o.changes.warAsset==="ghouls"||o.changes.ghoulTerms==="care")&&s.hunger>=5)return "No vitae to spare · Hunger 5";
  return "";
}
function warBlocked(s,o){return !!warBlockReason(s,o);}
function warPrepHint(s){
  const reserve=s.townSupport?.shelter?"The spare shelter is stocked.":"Reserve shelter in the Shop for £90 or 15 candles and 10 jars of preserves. It gives the displaced a second address.";
  return reserve+" Shop time is limited. Only agreements that cover your destination add dice. Hunger stops at 5.";
}

// Earlier protection is useful at a specific destination. Cap the net swing at one
// die so the two agreements still account for most of the difference.
function warBonus(s,o){
  const aim=o.changes.warAim;
  if(!aim)return 0;
  const f=s.flags,t=s.townSupport||{};
  const helpful={
    road:f.anchorSafe||f.lineProtected||f.networkSafe||t.road||t.role==="network"||t.allies>=3||s.freeFavor>=3,
    mill:f.reviewContained||t.shelter||t.standing>=8||t.role==="haven"||s.sireTrust>=3,
    court:f.testimonyTransferred||f.bindingTerms||t.treaty||t.role==="influence"||s.courtFavor>=3
  }[aim];
  const exposed={
    road:f.lineSuspended||f.networkTracked,
    mill:f.reviewAppealed||f.hunterRelocated,
    court:f.transferDelayed||s.exposure>=3
  }[aim];
  return Number(!!helpful)-Number(!!exposed);
}

// Sustained commitments have their own decisions. Revisit a location, never a
// conversation. Flags also let an old save at the counter enter the right page.
function warPhase(s){
  if(s.node!=="warAfter")return null;
  const f=s.flags,a=warAssets(s);
  if(a.includes("ghouls")&&!f.ghoulTerms)return "kit";
  if((a.includes("szlachta")||a.includes("allies"))&&!f.rooms)return "rooms";
  if(f.warCostly&&!f.relief)return f.dawnRisk?"confirm":"rescue";
  return "close";
}
const WAR_CLAN_JOBS={
  Brujah:["Put Miriam’s night workers in charge of the hall","The late shift","Miriam comes up the hall steps with a chair under each arm. You take one. The first motion the night workers pass is a limit on how long either of you can speak."],
  Nosferatu:["Join Ruth and move the phone exchange underground","A second dial tone","Ruth brings the switchboard down in pieces. A child gets through on the first night, asking for her mother. You hear her mother answer before you’ve put down the jack."],
  Tzimisce:["Turn the storeroom into a house of your own, with tenants’ keys","A house with many keys","Silas’s envelope arrives with a new deed. You return it unopened. On the lintel of the storeroom each tenant has carved the shape of a key. You own the room. They own the locks."]
};
function owesHales(s){
  const f=s.flags;
  return !!(f.warCharter||f.rooms==="court"||f.relief==="debt"||f.sheriffDebt||s.ending==="debt");
}
function warOptions(s){
  if(s.node==="warPrep")return SCENES.warPrep.options.filter(o=>!warAssets(s).includes(o.changes.warAsset));
  if(s.node==="warCouncil"||s.node==="warDeployment")return SCENES[s.node].options;
  if(s.node!=="warAfter")return null;
  const a=warAssets(s),clan=clanOf(s);
  switch(warPhase(s)){
    case "kit":return [
      O("Arrange independent support with Miriam · Give up a favor","warAfter",{ghoulTerms:"release",freeFavor:-1}),
      O("Promise monthly vitae without demanding service · +1 Hunger now, £40 weekly","warAfter",{ghoulTerms:"care",hunger:1}),
      O("Make future blood conditional on working for you · 2 Stains, lose customers","warAfter",{ghoulTerms:"bind",stains:2,freeFavor:-2})
    ];
    case "rooms":{
      const both=a.includes("allies")&&a.includes("szlachta");
      const choices=[
        O(both?"Give Emil the room · Break the valley pact":"Make space in the stockroom above the shop","warAfter",{rooms:"home",freeFavor:both?-1:1}),
        O(both?"Honor the pact · Leave Emil in Anca’s household":"Ask Hales to house them · Owe the Camarilla £60 a week","warAfter",{rooms:both?"pact":"court",courtFavor:both?0:1})
      ];
      if(s.townSupport?.shelter)choices.push(O("Use the supplies you put aside · Spare the stockroom","warAfter",{rooms:"shelter",freeFavor:1}));
      return choices;
    }
    case "rescue":return [
      O("Get under cover and leave the rescue to June · Safe for you","warAfter",{relief:"wait"}),
      O("Send the Sheriff’s day staff · Owe Hales £60 a week","warAfter",{relief:"debt",courtFavor:1}),
      O("Look at the route yourself · Consider risking Final Death","warAfter",{flag:"dawnRisk"})
    ];
    case "confirm":return [
      O("Stay in the cellar · No risk to you","warAfter",{relief:"wait"}),
      O("Run for the far shutter · Failure means permanent Final Death","warAfter",{relief:"run",difficulty:4},"resolve")
    ];
    default:{
      const choices=[...SCENES.warAfter.options];
      if(clan&&s.flags.warHeld&&s.humanity>=4&&!owesHales(s)){
        choices.push(O(WAR_CLAN_JOBS[clan][0],"end",{warDone:"clan",warClan:clan}));
      }
      return choices;
    }
  }
}
function warApply(s,n,o){
  const f=n.flags,c=o.changes;
  if(c.warAim){
    f.courtDebt=owesHales(n);
    f.millLost=c.warAim==="road"||!n.roll.ok;
    if(!n.roll.ok&&c.warAim==="court"){
      n.exposure=Math.min(5,(n.exposure||0)+1);
      n.events?.push("Courthouse photograph · Exposure +1");
    }
    f.aidStored=!!s.townSupport?.shelter;
  }
  if(s.node!=="warAfter")return;
  if(c.ghoulTerms)f.ghoulTerms=c.ghoulTerms;
  if(c.rooms){
    f.rooms=c.rooms;
    const a=warAssets(s);
    f.wardRoom=a.includes("szlachta")&&c.rooms!=="pact";
    f.valleyBeds=a.includes("allies")&&(!a.includes("szlachta")||c.rooms!=="home");
  }
  if(c.relief){
    f.relief=c.relief;
    f.recovered=c.relief==="debt"||c.relief==="run"&&n.roll.ok;
    if(c.relief==="run"&&!n.roll.ok){
      f.finalDeath=true;f.warDone="ashes";n.node="end";
    }
  }
  if(c.warClan)f.warClan=c.warClan;
  f.courtDebt=owesHales(n);
  if(f.warDone){
    f.warWatch=n.exposure>=3||!!(f.reviewAppealed&&!f.recovered)||f.relief==="wait";
    f.warExile=!f.finalDeath&&f.warDone==="depart"&&!!(f.warWatch||f.warCostly&&!f.recovered);
  }
  if(n.beat)n.beat.warStep=c.ghoulTerms||c.rooms||c.relief||c.warClan||c.flag||null;
}
// The rescue starts as direct light reaches the yard. Subsequent choices
// at the counter stay on the daylight side of the same sunrise.
function warSunrise(s){
  const phase=warPhase(s);
  return phase==="rescue"||phase==="confirm"||phase==="close"&&!!s.flags.relief;
}
function warScene(s){
  if(s.node==="warPrep"&&warAssets(s).length){
    const report={
      security:"The dispatcher wants to know how many passengers can climb three steps. Six can’t. Lewis takes the low bus off its regular run.",
      ghouls:"Kit has hung his coat on the hook beside Ada’s. When she comes in, she puts a third cup on the tray.",
      szlachta:"Emil tests the pantry floor with one foot before he steps in. He’s been leaving his shopping list at the door for nine years.",
      allies:"A lorry arrives from upriver. There are old bedsteads in the back, each one tied down with a different colour of washing line.",
      volunteers:"The chalkboard above the till is filling with departure times. Nell has crossed out the times as soon as the drivers ring in."
    }[warAssets(s)[0]];
    return {title:"One call left",when:"SECOND NIGHT · THE BACK COUNTER",body:report+"\n\nMara holds out the receiver. The county exchange is due to switch over in three minutes. There’s time for one more agreement."};
  }
  const phase=warPhase(s);
  if(!phase)return null;
  const when=warSunrise(s)?"SUNDAY · SUNRISE · ADA’S SHOP":SCENES.warAfter.when;
  if(phase==="close")return s.flags.relief?{...SCENES.warAfter,when}:null;
  const scene=(title,body)=>({when,title,body});
  if(phase==="kit")return scene("Next month’s blood",`Kit takes an empty vial out of his pocket. A twist of paper round its neck carries the date of the next dose.

“Will you still give us blood when you don’t need us?”

He has been a ghoul for fifty years. Once, a patron kept him at the door for a fortnight to see how quickly he would age. Miriam can arrange introductions to more than one willing donor. It will cost her a place she’d saved for someone else.`);
  if(phase==="rooms"){
    const a=warAssets(s);
    const claim=a.includes("allies")&&a.includes("szlachta")?
      "Emil arrives just as the two people from upriver come to collect their key. He can shut the door and sleep here alone. Or Nell can get two narrow beds in if she takes the wardrobe out. A stocked shelter would give you both rooms.":
      a.includes("szlachta")?"Emil wants somewhere he can close the door from the inside. He has spent nine years sleeping in the room Anca uses as a workshop.":"The two people in the pact are sisters. One of them is carrying a single shoe. The other is wearing its mate.";
    return scene("A room beneath the skylight",claim+"\n\nAda pulls the dust sheet off the boxes in the stockroom. If you move them into the shop you’ll have to put the biscuit tins under the till."+(s.townSupport?.shelter?" Nell rings. The shelter you provisioned is ready.":" The spare shelter is still empty."));
  }
  if(phase==="rescue"){
    const who={road:"The two families from the bridge",mill:"The people Crowe turned out of the mill",court:"The witnesses from the courthouse"}[s.flags.warAim]||"The last passengers";
    return scene("The light on the tiles",who+" are waiting outside the locked parish hall on Church Lane. June has a key to the yard, but the door they need opens from inside. You used to get in through the passage under the shop.\n\nA blade of light is moving down the kitchen tiles. There might be just enough shade left to get from the cellar to the shutter opposite. June can try to find the caretaker instead. She has no idea how long it’ll take.");
  }
  return scene("The far shutter","One strip of shadow crosses the yard. Above it a sash window reflects the sky. You hear the first of the birds on the gutter.\n\nYou can still wait in the cellar. If you cross and fail the Resolve check, the sunlight will kill you permanently. This ends your story and closes free roam for this character.");
}
function warPayoff(s){
  const step=s.beat?.warStep;
  if(!step)return "";
  if(step==="run")return s.flags.finalDeath?"":"The cord comes away in your hand. The shutter falls into its slot. On the other side of the door somebody has started counting people in.";
  return ({
    care:"Kit brings you a calendar. He marks the first date, then asks what he should do if you miss it. Together you put Miriam’s number in the square beside it.",
    release:"Kit calls the first donor himself. Miriam takes the list of names away when he tells her he can remember the rest.",
    bind:"Kit copies out the shifts. At the foot of the page, where the rate of pay should go, he draws a little glass bottle.",
    home:"Ada hands you the spare key. You spend ten minutes taking old price labels off the inside of the skylight.",
    pact:"The sisters set their shoes side by side to dry. Emil folds up his photograph and walks back down the lane to Anca’s.",
    court:"Hales’s driver comes for the bags. The receipt has a date on it. On that night you’ll have to appear at the courthouse.",
    shelter:"Nell opens the shelter. The last tin of preserves has a customer’s name on the bottom, in Ada’s handwriting.",
    dawnRisk:"You slide back the bolt at the foot of the stairs. The brass has warmed up since you came down.",
    wait:"June rings at first light. The caretaker came, but a county clerk was there before him. He took three addresses.",
    debt:"A man with the Sheriff’s badge opens the parish hall. A second man waits at the shop until you sign for the favour."
  })[step]||"";
}

function warFiction(s){
  const f=s.flags;
  if(s.node==="warCouncil"){
    const prior=f.reviewContained?"The investigator kept the local file out of the reviewer’s hands. The mill is still missing from his map.":
      f.reviewAppealed?"A copy of the property list has turned up in Harrowby. Someone has drawn a circle around the mill.":
      f.testimonyTransferred?"The distant office releases three sealed statements. Hales can hear them in chambers.":
      f.transferDelayed?"June’s county hearing is still overdue. Two of the valley’s witnesses have given up waiting.":
      f.lineProtected?"The witness line is still open. June has a driver on the telephone before the courthouse clock strikes.":
      f.lineSuspended?"June’s line is still silent. Drivers have to come in person to collect an address.":
      f.hunterRelocated?"In the six weeks you’ve been away, Crowe’s people have rented the lane beside your old refuge.":"";
    return [f.hunterDone==="call"?"You kept your promise and rang Ada before you came back. She said to come straight to the courthouse.":"",prior,
      f.sheriffDebt||s.ending==="debt"?"The Sheriff has called in your old debt. Whichever agreement you sign, the Camarilla will collect sixty pounds a week.":"",
      s.townSupport?.treaty?"Wen brings the witnesses’ accord from Bellwick Mutual. Hales puts it on the table next to her seal.":""].filter(Boolean).join("\n\n");
  }
  if(s.node==="warDeployment"){
    const destinations=["Bridge","Mill","Courthouse"];
    const shifts=SCENES.warDeployment.options.map((o,i)=>{
      const d=warBonus(s,o);return d?destinations[i]+(d>0?" +1 die":" −1 die"):"";
    }).filter(Boolean);
    return "Ada lays out your agreements. "+warAssets(s).map(k=>WAR_ASSETS[k][0]).join(" and ")+"."
      +(shifts.length?"\n\nEarlier work in Bellwick · "+shifts.join(" · "):"");
  }
  if(s.node!=="warAfter"||s.beat?.from==="warAfter")return "";
  const outcome={
    road:["The families have their keys. The building the keys fit now belongs to Crowe.","Crowe has the mill. The families left by the bridge can see the light go out in their old room."],
    mill:["The mill is yours until the Prince’s next hearing. There are footprints in the flour from one end to the other.","The last of the sleepers are coming round in a shed. Rain is finding its way in through the strips of felt."],
    court:["Crowe gives back the keys to the mill. June keeps the copy with the thumbprint in red wax.","Crowe has the right to collect rents at the mill until the appeal. The witnesses need another place to sleep."]
  }[f.warAim];
  const reports={
    security:"The coach firm sends back a ring of unclaimed keys.",
    ghouls:"Kit’s company stays on to carry the old people upstairs.",
    szlachta:"Emil brings in two beds, one on either shoulder.",
    allies:"The valley drivers have worn the enamel off Nell’s front step.",
    volunteers:"Six volunteers leave the switchboard by the back door at four."
  };
  return [outcome?.[f.warHeld?0:1],...warAssets(s).map(k=>reports[k]),
    f.millLost&&!f.aidStored&&!warAssets(s).includes("allies")?"Nell has room at the inn. The shop will have to find £80 a week.":""].filter(Boolean).join(" ");
}
function warEnding(s){
  const f=s.flags;
  if(!f.warDone)return null;
  if(f.finalDeath)return ["Final Death · The strip of shade",
    "The light gets to the far wall a moment before you do.\n\nJune finds the door open. The people who were waiting outside come in from the cold. She picks up the shop key by the threshold and takes it back to Ada in a folded handkerchief.\n\nThe following Friday the bus comes all the way into town. Ada goes out to meet it."];
  const job=Object.hasOwn(WAR_CLAN_JOBS,f.warClan)?WAR_CLAN_JOBS[f.warClan]:null;
  const leaving=f.warDone==="depart";
  const title=job?.[1]||(f.warExile?"Exile · Beyond the valley":f.warWatch?"The county comes calling":
    f.courtDebt?"Under the Prince’s seal":f.warCostly&&!f.recovered?"The price of a room":
    leaving?"A key left behind":f.millLost?"A hall of their own":"A free house");
  const politics=f.courtDebt?
    "Hales sends the first invoice for sixty pounds, payable weekly. Below it is a request for a seat at the next meeting. The chair is already there.":
    f.warCompact?"The households elect a keeper for a month at a time. In the space for the Prince’s countersignature, June has written the date of the next election.":"";
  const ground={
    road:f.warHeld?"Lewis keeps the bridge open. Across the water Crowe repaints the mill doors in her own colours.":"The barriers are still down. On the road above the water, families carry blankets to the hall.",
    mill:f.warHeld?"The mill opens on Monday. Somebody has added a second column to the book for people who want a room but haven’t any money.":"Crowe lets the mill by the week. Ada pins a plan of the old wheel house to the counter and invites estimates for the roof.",
    court:f.warHeld?"The compact is read aloud at each change of keeper. Crowe has to ask permission the first time she visits.":"The courthouse lamps stay dark. Crowe has taken her first month’s rent in advance."
  }[f.warAim];
  const aftermath=f.recovered?"Everyone at the hall slept indoors that morning. The caretaker is still trying to get a precise count of the teacups.":f.relief==="wait"?"One of the three families whose addresses were taken has already moved on. The other two wait for news.":"";
  const terms={
    care:"The first month Kit brings two calendars. He’s marked his dose on one and your visit on the other.",
    release:"Kit comes round with fresh supplies and a bill made out to the company in his own name.",
    bind:"Kit waits for your permission before he sits. June turns over the new duty list. On the back is one of Vale’s old forms."
  }[f.ghoulTerms];
  const rooms=[f.wardRoom?"Emil has had a key cut. The first thing he does with it is to turn it twice and sleep.":"",
    f.valleyBeds?"The sisters from upriver send a pair of shoes in payment for their first winter.":"",
    f.rooms==="pact"?"Anca takes Emil home. The photograph of the skylight stays folded in his pocket.":"",
    f.rooms==="home"&&warAssets(s).includes("allies")&&warAssets(s).includes("szlachta")?"The valley pact comes back with both signatures struck through.":""].filter(Boolean).join(" ");
  const watch=f.warWatch?"A county car stops outside the shop before opening time. The investigator has brought a second man with her. He knows which drawer holds the bills.":"";
  const anchor={ruth:"your old neighbour Ruth",ellie:"Ellie",sam:"Sam",noor:"Noor"}[s.background?.anchor];
  const practical=[
    warAssets(s).includes("security")?"Lewis finds the last unclaimed suitcase in the coach depot. Its owner comes in carrying a new one.":"",
    warAssets(s).includes("volunteers")?"At each change of shift the new operator rings every house in turn. Sometimes the answer is a single tap.":"",
    f.aidStored&&!f.rooms?"The shelter lights stay on through the morning. Someone has saved a cot beside the stove for the man in the hospital gown.":""
  ].filter(Boolean).join(" ");
  const person=anchor&&!f.brokenWord&&!f.anchorSafe?"You ring "+anchor+". When the line goes quiet you turn the receiver toward the little bell above Ada’s door.":"";
  const parting=f.warExile?"The Sheriff gives you until dusk to cross the county line. Ada forwards the shop accounts in the same envelope every week. You recognize the soft corners by touch.":
    leaving?"The first letter from Ada contains a till roll and an estimate for a hinge. You put the estimate in the return envelope with a cheque.":
    job?.[2]||"You come back to the shop the next night with an ordinary screwdriver. Ada asks whether you’ll start with the lock or the hinge. You ask her to show you what sticks.";
  return [title,[ground,aftermath,politics,terms,rooms,practical,watch,person,parting].filter(Boolean).join("\n\n")];
}
