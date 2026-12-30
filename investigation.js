"use strict";

// The docket and the question put to Vale are derived from the route. A reload
// never rotates the answers or erases a decision the player has already made.
const LEAD_QUESTIONS={
  archive:{
    claim:"“The council bought every patch of ground down to the old orchard. My family kept nothing in the purchase area.”",
    question:"The orchard was on the public grant. You saw a second version in the cabinet. Which detail rules out a complete sale?",
    answers:[
      "The two signatures were made twenty-six years apart.",
      "The working copy reserves the ninth parcel to L. Vale.",
      "The volunteer identified the same hand on both grants."
    ],
    correct:1,
    gained:"“Parcel nine was only a garden,” he says. You wait. “The well in it was ours. The council had no use for the steps.” Mara takes the lid off a pen. You haven’t mentioned any steps.",
    correction:"“There was a second signing when they finished the work. Why shouldn’t the same man sign twice?” He slips a coin into the telephone outside. Mara circles the exception beside parcel nine. The garden stayed in the family."
  },
  church:{
    claim:"“The moment a household goes on the absent list, all provision for it stops. There hasn’t been a single allowance for a missing family.”",
    question:"You remember Colm counting to himself in the vestry. Which part of Saturday morning could you use to test that claim?",
    answers:[
      "The blank line where your name would have been.",
      "The dates on which people were marked absent.",
      "The fresh, named bags set aside for the absent households."
    ],
    correct:2,
    gained:"“I pay for that bread myself,” Vale says. He starts to tell you what fourteen bags cost and then shuts his mouth. You write the number down. Colm never told him you were coming.",
    correction:"“Look at all the dates you like. Where do you see a payment?” He makes a call from the box outside. You think of the teacup drawn on a bag of fresh bread, made up week after week."
  },
  ferry:{
    claim:"“The ferryman drew no room below the waterline. The only window with a light in it belonged to the chapel.”",
    question:"The tender used an old board for his drawing. Which detail would make Vale withdraw the first sentence?",
    answers:[
      "The number beside the light he drew below the surface.",
      "The first outline he rubbed out on the board.",
      "The row of lights along the pump buildings."
    ],
    correct:0,
    gained:"“Room six was empty by the time he put the boat away.” Vale looks at Mara. She has written the number on the paper bag for his jar. You keep the bag and hand him a fresh one.",
    correction:"“Show me a room number.” He shuts the door behind him before you can answer. On his way out he stops at the telephone box. Mara draws the waterline on a paper bag. Below it she adds the numbered square you saw on the board."
  }
};
const LEAD_BITS={
  archive:"A private plot inside the council purchase.",
  church:"Fresh bread held for people officially absent.",
  ferry:"A room light where the plans show only water."
};

const THIRD_STOP=`A strip of yesterday’s newspaper flutters on the empty bench at the bus stop. In the café the waitress lifts a saucer to show you a note in blue ink. The clerk has left a forwarding address. The date stamp has gone with her.

Mara spreads the plans across the table. The garden wall on one runs into the church path on the next. From the landing you could see the path come out by a narrow gate in the side of the overflow building. Mara draws in a second way out.`;

function investigationScene(s){
  const scene=SCENES[s.node];
  if(scene?.bodyFor)return {...scene,body:scene.bodyFor(s.flags).trim()};
  if(s.node==="return1"&&s.visits.length===2){
    const next=Object.keys(LEAD_BITS).find(id=>!s.visits.includes(id));
    const place={archive:"the archive",church:"St. Orison’s",ferry:"the ferry landing"}[next];
    return {
      when:"SATURDAY · FIVE TO NOON",title:"The last bus before lunch",
      body:`The clerk is on the café step with her coat over her arm. A bus is waiting while the driver helps a passenger with a pram.

Mara has covered two lines of the shopping list in Ada’s book. ${s.visits.map(k=>LEAD_BITS[k]).join(" ")} There’s room for a third line.

“I can date what you know now,” the clerk says. “If anyone suggests you wrote it after they changed the files, there’ll be a copy with me.”

The road to ${place} is clear. Go there and the clerk will be gone when you get back, but with three landmarks Mara can work out where the overflow building lets out. You could use that route to shake a guard on the way in.

Finish now for a date stamp (+2 proof), or make the last visit to map the escape route.`
    };
  }
  // An old save can still be at the hub after all three locations. New runs
  // go straight to the meeting as soon as there is no decision left to make.
  if(s.node==="return1"&&s.visits.length>=3){
    return {when:"SATURDAY · TWENTY PAST NOON",title:"A slip beneath the saucer",body:THIRD_STOP};
  }
  if(s.node==="cafe"&&s.flags.mappedExit&&s.beat?.from!=="return1"){
    const cafe=SCENES.cafe;
    return {when:"SATURDAY · TWENTY PAST NOON",title:"A slip beneath the saucer",body:THIRD_STOP+"\n\n"+cafe.body};
  }
  if(s.node==="valevisit"&&s.flags.questionVale){
    const q=LEAD_QUESTIONS[s.flags.questionVale];
    if(q)return {
      when:"SUNDAY · AT THE SHOP DOOR",title:"One sentence too many",
      body:`Vale gets as far as the door. With his hand on the latch he says something you can check.

${q.claim}

${q.question}

A precise challenge could get him to put something on record. If he can dismiss it, he’ll know to have you followed. You can also let him leave.`
    };
  }
  return null;
}

function investigationOptions(s){
  if(s.flags.switchboardUsed && (s.node==="lenore"||s.node==="ledger")){
    return SCENES[s.node].options.filter(o=>!o.changes.switchboard);
  }
  if(s.node==="valevisit"&&s.flags.questionVale){
    const q=LEAD_QUESTIONS[s.flags.questionVale];
    if(q)return [...q.answers.map((label,i)=>O(label,"tomsearch",{answerVale:i})),O("Keep the lead to yourself and let him go","tomsearch",{answerVale:-1})];
  }
  if(s.node==="trap"&&s.veteran){
    return [...SCENES.trap.options,O("Replay · Enter the shed to find Beth’s brother. Silas forces the Tzimisce Embrace without a roll.","trapwake",{turn:"Tzimisce",flag:"sireTrap",replayTrap:true})];
  }
  return null;
}

function investigationApply(s,n,o){
  const c=o.changes, f=n.flags;
  const addProof=amount=>changeTrack(n,"proof",amount);
  if(c.switchboard){
    f.switchboardUsed=true;
    if(s.node==="ledger"&&n.roll?.ok){
      addProof(2);
      n.events.push("Signed records secured");
    }
    n.events.push("Switchboard favour used");
  }
  if(s.node==="house"&&f.letterSeen)f.valeTrail=true;
  if(Object.hasOwn(LEAD_BITS,s.node)){
    if(n.roll?.ok)addProof(1);
    if(s.visits.length===3){
      f.exit=f.mappedExit=true;
      n.node="cafe";
    }
  }
  if(s.node==="return1"&&s.visits.length===2){
    if(c.visit)f.missedStamp=true;
    if(o.to==="cafe"){
      f.clerkStamp=true;
      addProof(2);
    }
  }
  if(s.node==="valevisit"){
    if(Number.isInteger(c.answerVale)){
      const id=s.flags.questionVale;
      f.challengedAtShop=id;
      delete f.questionVale;
      if(c.answerVale===-1)f.keptCounsel=true;
      else if(c.answerVale===LEAD_QUESTIONS[id].correct){
        f.exposedClaim=true;
        addProof(2);
        if(f.letterSeen)delete f.valeTrail;
      }else{
        f.valeTrail=true;
        f.failedChallenge=true;
      }
    }else if(s.visits.length>=2&&Object.hasOwn(LEAD_QUESTIONS,s.visits[0])){
      f.questionVale=s.visits[0];
      n.node="valevisit";
    }
  }
  if(s.node==="landing"&&n.roll&&!n.roll.ok&&!s.flags.watermap&&!s.flags.mappedExit)f.valeTrail=true;
  if(s.node==="lenore"&&n.roll&&!n.roll.ok){
    if(c.flag==="copied"){
      delete f.copied;
      n.proof=s.proof;
    }
    if(!s.flags.archivist&&!s.flags.colm)f.valeTrail=true;
  }
  if(c.replayTrap)f.replayTrap=true;
  if(s.node==="escape"&&n.ending==="keep")f.lostVan=true;
}

function investigationPayoff(s){
  const f=s.flags, from=s.beat?.from;
  if(s.node==="letter"&&f.letterSeen)return "The call goes straight through. You hear him give a description of your coat. Someone will be looking for you on the road.";
  if(s.node==="cafe"){
    if(f.clerkStamp)return "The stamp goes down twice, once on each copy. The clerk blows on hers all the way to the bus. You put the dated statement in the inside pocket of your coat.";
  }
  if(s.node==="tomsearch"&&f.challengedAtShop){
    const q=LEAD_QUESTIONS[f.challengedAtShop];
    if(f.keptCounsel)return "You wish him good night. He leaves the pen on the counter. Mara picks it up by the cap and drops it into the jar of lost things beside the till.";
    if(f.exposedClaim)return q.gained+(f.letterSeen?" At the telephone box, the man in the council cap is called over to carry Vale’s parcels. For the first time since Friday, you can go home alone.":"")+" Mara dates the notes and signs below your name.";
    return q.correction+" By the time you lock up there’s a man waiting to see which way you go.";
  }
  if(s.node==="culvert"&&s.roll&&!s.roll.ok)return f.mappedExit?"You duck into the passage that leads to the little gate on Mara’s plan. The guard goes past without looking in.":f.watermap?"You take the turn marked on the tender’s drawing. The beam of the lamp passes over the wrong doorway.":"Behind you, the guard lifts the receiver and asks for the man on the road.";
  if(s.node==="ledger"&&s.roll&&!s.roll.ok)return f.archivist?"The clerk turns to the paperwork beside the telephone. You recognize the archive volunteer’s handwriting on a request for the cabinet number. He’s marked it urgent.":f.colm?"Colm’s bread delivery arrives. The clerk goes out to count the bags.":"A chair scrapes. The clerk in the next room picks up the telephone. Somebody will be watching the road.";
  if(from==="trap"&&f.replayTrap)return "The cough comes again. You open the door and call for Beth’s brother. The man behind you slides the bolt home.";
  return "";
}

function lostVan(s){
  return s.ending==="keep"&&(s.flags.lostVan||s.beat?.from==="escape"||s.logs?.some(l=>l.startsWith("Guide the van past")));
}

function humanTransition(s){
  if(!lostVan(s))return ENDINGS[s.ending][1];
  return `By the time Lewis gets back to the gate with a mechanic the van is gone. The mechanic finds a child’s mitten on the post. Lewis puts it in his coat.

You walk the last mile carrying a corner of a blanket with June. Between you an old woman gives directions from under her hat. At the first bend she asks if you’re taking her past her daughter’s house.

The only dry copy of the ledger is inside your shirt. At the kitchen table you hang the pages over a line meant for tea towels. June calls the depot to ask for a lift for the people still coming up the bank.`;
}

function vampireTransition(s){
  if(lostVan(s))return "At the bank, June slips the surviving copy into her coat. Lewis gets you into the dark of a coal cellar before the sky clears. By Sunday night he still hasn’t found the van.";
  return ({
    daylight:"The investigator gives June the reference number. The county has opened a case. When you wake on Sunday evening, Ada has put the cutting from Saturday’s paper under your door.",
    truce:"The Prince suspends Vale’s hunting rights. A clerk goes to open the road and Lenore walks you back to the mill before sunrise. On Sunday evening the barrier is still up.",
    shelter:"June counts the passengers in the van a final time before dawn. On Sunday she leaves a message with Ada. The road is open, but the ledger is still in Bellwick.",
    keep:"The county won’t open a case. June wraps the surviving copy in a tea towel and tucks it into a biscuit tin. That tin is the first thing you see when you get back to the shop on Sunday evening.",
    debt:"Vale keeps his office. The Camarilla keeps the original ledger. Your pass gets the last three people through before dawn. On Sunday evening a clerk calls the shop to ask when you can repay the favor.",
    scar:"June gets you up the bank with a hand under your shoulder. The van has made it through. By Sunday night you’ve had two calls asking how much longer that way out will hold."
  })[s.ending]||"";
}
