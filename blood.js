"use strict";
// A compact V5 adaptation. Checks, the one reroll and resolution are separate
// so reloading a difficult roll can never sample a new set of dice.
const CLAN_STUDIES={
  Brujah:["Potence","Celerity","Presence"],
  Nosferatu:["Obfuscate","Animalism","Potence"],
  Tzimisce:["Protean","Dominate","Animalism"]
};
const BLOOD_ARTS={
  Potence:["resolve",2,"Move what would take three people. A public display risks exposure."],
  Celerity:["notice",2,"Read a moving scene in the space of a heartbeat."],
  Presence:["ties",2,"Hold a room. Gain favor with the Camarilla on a win."],
  Animalism:["notice",2,"Borrow the eyes of the animals along the water."],
  Obfuscate:["resolve",2,"Slip past a watcher. Success removes one exposure."],
  Protean:["resolve",2,"Change your shape to fit the task. A public display risks exposure."],
  Dominate:["ties",2,"Impose a command. Using it leaves a Stain."],
  "Blood Surge":["any",1,"Draw on the Blood for one extra die."]
};
function freshRules(){
  return {rules:3,runId:Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,8),
    practice:{notice:0,ties:0,resolve:0},xp:0,spentWill:0,stains:0,exposure:0,sireTrust:0,courtFavor:0,freeFavor:0,
    powers:[],fed:[],sources:[],events:[],pending:null,interlude:null,echo:"",veteran:false};
}
const RENT_FEED={
  label:"Take rent in blood from Mr Pye, one of Silas’s tenants · −2 Hunger, 1 Stain",
  reply:"Mr Pye opens his rent book. “Silas said you could sign for him.” You write PAID beside next month’s rent. He checks the date twice before he rolls up his sleeve."
};
function migrateRules(x){
  const old=x.rules!==3;
  const s={...freshRules(),...x};
  if(old){
    s.rules=3;s.runId="legacy";s.humanity=clamp(Math.round((x.humanity??5)*1.4),1,10);
    if(s.turned){s.powers=[CLAN_STUDIES[clanOf(s)][0]];s.xp=3;s.sireTrust=clanOf(s)==="Tzimisce"?0:1;}
  }
  // The old feeding text and journal label were saved verbatim.
  if(s.sources.includes("guest")){
    if(s.meal==="Your tenant wants a receipt against next month’s rent. The paper sticks to your fingers.")s.meal=RENT_FEED.reply;
    const oldFeed="Feeding · Accept a tenant’s offer · −2 Hunger, 1 Stain for the debt · ";
    s.logs=s.logs.map(line=>typeof line==="string"&&line.startsWith(oldFeed)?"Feeding · "+RENT_FEED.label+" · "+line.slice(oldFeed.length):line);
  }
  if(s.flags.hunterRelocated||s.flags.nightsDone==="leave")delete s.flags.hiddenHaven;
  return s;
}
const terminal=s=>!!(s.flags.lostSelf||s.flags.finalDeath);
const willLeft=s=>Math.max(0,sheetValues(s).willpower-s.spentWill);
const d10=rng=>Math.floor(rng()*10)+1;
function interpretRoll(roll){
  const tens=roll.faces.filter(x=>x.face===10);
  roll.pairs=Math.floor(tens.length/2);
  roll.successes=roll.faces.filter(x=>x.face>=6).length+2*roll.pairs;
  roll.ok=roll.successes>=roll.dc;
  roll.messy=!!(roll.ok&&roll.pairs&&tens.some(x=>x.blood));
  roll.beast=!roll.ok&&roll.faces.some(x=>x.blood&&x.face===1);
  return roll;
}
function powerFits(s,art,o){
  if(!art||!s.turned||!o.test||s.hunger>=5||(!s.powers.includes(art)&&art!=="Blood Surge"))return false;
  return BLOOD_ARTS[art]?.[0]==="any"||BLOOD_ARTS[art]?.[0]===o.test;
}
function rollChoice(s,o,rng=Math.random,art=null){
  if(!powerFits(s,art,o))art=null;
  const {dice,dc}=settings(s,o,art);
  const faces=Array.from({length:dice},(_,i)=>({face:d10(rng),blood:s.turned&&i<s.hunger}));
  return interpretRoll({faces,dc,name:NAMES[o.test],art});
}
function canReroll(s,r){
  return !r.rerolled&&willLeft(s)>0&&(!r.ok||r.messy)&&r.faces.some(f=>!f.blood);
}
function reroll(s,r,indices,rng=Math.random){
  if(!canReroll(s,r)||!indices.length||indices.length>3||new Set(indices).size!==indices.length||
     !indices.every(i=>Number.isInteger(i)&&r.faces[i]&&!r.faces[i].blood))return r;
  const faces=r.faces.map((f,i)=>indices.includes(i)?{face:d10(rng),blood:false,changed:true}:f);
  return interpretRoll({...r,faces,rerolled:true});
}
function rollName(r){return r.beast?"Bestial failure":r.messy?"Messy critical":r.ok&&r.pairs?"Critical win":r.ok?"Check passed":"Complication";}
// Exact probability with paired tens. Red dice change complications, not success odds.
const chances=new Map();
function likelihood(n,dc,odd=false){
  if(dc<=0)return 1;if(!n)return 0;
  const k=[n,dc,odd].join();
  if(!chances.has(k))chances.set(k,.5*likelihood(n-1,dc,odd)+.4*likelihood(n-1,dc-1,odd)+.1*likelihood(n-1,dc-(odd?3:1),!odd));
  return chances.get(k);
}
function changeTrack(s,key,delta){
  const ceiling={exposure:5,sireTrust:3,courtFavor:5,freeFavor:5,humanity:10,proof:9,hunger:5,stains:10}[key]??6;
  s[key]=clamp((s[key]||0)+delta,key==="hunger"?1:0,ceiling);
}
function gainXP(s,amount){s.xp+=amount;s.events.push("Experience +"+amount);}
function training(s,name){
  if(s.pending||s.node==="end")return false;
  if(Object.hasOwn(NAMES,name)&&s[name]<6&&s.xp>=4){
    s[name]++;s.xp-=4;s.logs.unshift("Practice · "+NAMES[name]+" "+s[name]);return true;
  }
  if(s.xp>=3&&CLAN_STUDIES[clanOf(s)]?.includes(name)&&!s.powers.includes(name)){
    s.powers.push(name);s.xp-=3;s.logs.unshift("Learned "+name);return true;
  }
  return false;
}
function rouse(s,rng,reason){
  const face=d10(rng);
  if(face<6)changeTrack(s,"hunger",1);
  s.events.push(reason+" · Rouse "+face+(face<6?" · Hunger "+s.hunger:" · Hunger steady"));
}
function remorse(s,rng){
  if(!s.stains)return;
  const count=Math.max(1,10-s.humanity-s.stains);
  const dice=Array.from({length:count},()=>d10(rng));
  const held=dice.some(f=>f>=6);
  if(!held)changeTrack(s,"humanity",-1);
  s.events.push("Remorse · "+dice.join(" / ")+(held?" · Humanity held":" · Humanity −1"));
  s.stains=0;
}
function loseSelf(s){
  if(!s.turned||s.humanity>0||s.flags.finalDeath)return;
  s.flags.lostSelf=true;s.node="end";s.ending=s.ending||"scar";s.interlude=null;s.echo="";
}
function testFrenzy(s,rng,reason){
  if(s.hunger<4||s.flags.finalDeath)return;
  const anger=clanOf(s)==="Brujah";
  const dice=Math.min(6,Math.max(2,willLeft(s))+Math.floor(s.humanity/3));
  const dc=2+(anger?1:0);
  const wins=Array.from({length:dice},()=>d10(rng)).filter(d=>d>=6).length;
  const failed=wins<dc;
  s.events.push(reason+" · Frenzy "+wins+" / "+dc+(failed?" · lost control":" · resisted"));
  if(failed){
    s.flags.frenzy=(s.flags.frenzy||0)+1;changeTrack(s,"exposure",1);changeTrack(s,"stains",1);
    changeTrack(s,"freeFavor",-1);
    if(s.flags.frenzy<=2)s.echo=joinStory(s.echo,s.flags.frenzy===1?
      "You come to with both hands clamped over your mouth. June has put herself between you and a man you don’t recognize. He has already seen your teeth.":
      "You lose a few seconds. Someone is describing your face down a telephone. The receiver goes quiet when you turn.");
    s.events.push("Exposure +1 · Stain +1");
  }
}
function joinStory(...pieces){return pieces.filter(Boolean).join("\n\n");}
function beastFallout(s,n,rng){
  const r=n.roll;
  if(!r||!s.turned||n.flags.finalDeath)return;
  if(r.art){
    rouse(n,rng,r.art);
    if(r.art==="Dominate"){changeTrack(n,"stains",1);n.events.push("Coercion · Stain +1");}
    if(["Protean","Potence"].includes(r.art)&&!["escape","darkNetwork","nightHunt"].includes(s.node)){
      changeTrack(n,"exposure",1);n.events.push("A witness saw the change · Exposure +1");
    }
    if(r.ok&&r.art==="Obfuscate")changeTrack(n,"exposure",-1);
    if(r.ok&&r.art==="Presence")changeTrack(n,"courtFavor",1);
  }
  if(r.messy){
    const stains={
      public:"The investigator draws the curtain. It takes a moment to realize she’s hiding her wrist from you. She circles your name on her own copy.",
      court:"The clerk slides a blotter across the grooves your fingers have left in the desk. The officer asks him to keep it as an exhibit.",
      escape:"A passenger has seen you move. At the first stop she gets out and walks, still carrying her shoes.",
      cross:"A man in the queue lowers his camera. Your teeth are still out when he takes the second photograph.",
      darkCourt:"The Sheriff’s clerk stops writing. You have just called June your property. Three people heard it.",
      darkNetwork:"You lose the watcher. At the next door someone calls out a warning about a second predator, wearing your coat.",
      hunterDepot:"The registrar shuts his office window. In the pane you see why. Your mouth is still open, two points of white against your lip.",
      hunterInn:"Someone at the bar takes a picture of your hand crumpling the brass footrail. The flash washes the whole room white.",
      nightHunt:"On the way out you catch the volunteer’s sleeve between your teeth. He has to ask twice before you let go.",
      warDeployment:"Someone among the Harrowby families has caught the whole thing on a telephone. When they play it back, six heads turn your way."
    };
    n.echo=joinStory(n.echo,stains[s.node]||"You catch the scent of blood and bare your teeth. Someone who saw it runs for the door.");
    changeTrack(n,"exposure",1);n.events.push("The Beast was seen · Exposure +1");
    if(s.node==="darkCourt"||s.node==="nightHunt"){changeTrack(n,"stains",1);n.events.push("Stain +1");}
  }
  if(r.beast){
    const c=clanOf(s);
    const consequence={
      Brujah:"Nobody will come within reach. There’s a sickle of blood in your palm where you closed it on your keys.",
      Nosferatu:"You can hear a second conversation through the wall. By the time you drag yourself away, the person beside you has gone.",
      Tzimisce:"You pocket the nearest set of keys. When the owner asks for them back you have to uncurl your fingers one at a time."
    };
    if(!n.flags.firstCompulsion){n.echo=joinStory(n.echo,consequence[c]);n.flags.firstCompulsion=true;}
    n.compulsion={Brujah:"ties",Nosferatu:"resolve",Tzimisce:"notice"}[c];
    n.events.push("Compulsion · −1 die on your next "+NAMES[n.compulsion]+" check");
    testFrenzy(n,rng,"The Beast");
  }
}
function afterBlood(s,n,o,rng){
  const f=n.flags;
  if(f.finalDeath)return;
  if(s.node==="cross")changeTrack(n,["freeFavor","courtFavor","freeFavor"][n.beat.index]||"freeFavor",1);
  if(n.node==="nightHunt")f.savedRation=true;
  if(s.node==="caller")changeTrack(n,n.node==="darkCourt"?"courtFavor":"freeFavor",1);
  if(s.node==="darkCourt"||s.node==="darkNetwork"){
    changeTrack(n,s.node==="darkCourt"?"courtFavor":"freeFavor",n.roll.ok?1:-1);
    if(f.networkTracked)changeTrack(n,"exposure",1);
  }
  if((s.node==="hunterDepot"||s.node==="hunterInn")&&n.roll)changeTrack(n,"exposure",n.roll.ok?-1:1);
  if(f.hunterRelocated||f.nightsDone==="leave")delete f.hiddenHaven;
  beastFallout(s,n,rng);
  if(n.node==="end"||["firstDusk","caller","darkCourt","darkNetwork","nightFinish","hunterLetter","warDeployment"].includes(n.node)||
     s.node==="warPrep"&&n.node==="warPrep"){
    remorse(n,rng);
    if(n.node!=="end"){
      const starved=n.hunger===5;
      rouse(n,rng,"Waking");
      if(n.townSupport?.role==="haven"&&n.spentWill>0){n.spentWill--;n.events.push("Haven · Willpower +1");}
      if(starved&&!n.roll?.beast)testFrenzy(n,rng,"Starvation");
    }
  }
  if(n.node==="caller"){
    n.interlude="sire";
    if(clanOf(n)==="Tzimisce"&&f.hiddenHaven&&willLeft(n)){
      n.spentWill++;n.events.push("Separated from your charge · Willpower −1");
    }
  }
  if(n.node==="haven"&&n.flags.oweMara)n.interlude="ration";
  if(n.node==="hunterDawn")n.interlude="phone";
  if(n.node==="hunterLetter"&&n.exposure>=3)n.interlude="trace";
  loseSelf(n);
}
function anchorName(s){
  return {ruth:"Ruth, your old neighbor",sam:"Sam",ellie:"Ellie",noor:"Noor"}[s.background.anchor]||"Mara";
}
const SIRE_SCENES={
  Brujah:["The chair by the stairs","Miriam catches the chair by one leg before it hits the wall. The boy who threw it backs into the stairwell. He wants the key to the room where his sister slept. Someone has let the room again.\n\n“Do you want me to take him outside?” Miriam asks. The chair creaks in her hand.",
    ["Sit on the stairs with him and find his sister · Spend 1 Willpower","Miriam slides down the wall to sit beside you. By the third call he has his sister on the line. Miriam hands you a number for the next time you need a room."],
    ["Let the anger show and make the keeper open up · Exposure +1","The keeper gives you every key on the ring. In the morning there will be a photograph of the print your hand left in the wood."]],
  Nosferatu:["A family likeness","Ruth Nairn has turned the corridor mirror to the wall. A boy has drawn a face on the back in blue chalk. In the left cheek he’s put a patch of scales.\n\n“He saw me bringing his mother in,” Ruth says. “He wants a picture to send her. She asked who helped.”",
    ["Make the drawing together and trust him · Exposure +1","You take the chalk. He corrects the chin. Ruth writes her real name in the margin, then shows you where she keeps the letters that come back."],
    ["Ask Ruth to carry the message without a face · Lose a contact","You fold a letter into his hand. When he asks who to draw, you tell him to draw the building. The next time you pass the mirror it faces the wall again."]],
  Tzimisce:["A thing returned","A parcel waits on the step. It contains the missing oak handle of Ada’s counter drawer and a return envelope addressed to Silas. The paper inside smells of river mud. Silas offers you the deed to the wheel house. He wants the name of whoever takes the empty room at the boatyard in return.\n\nA woman waits in the yard with a suitcase. She used to rent that room from Silas. When you show her the brass key he left round your neck, she points to a spot of green paint beside the hole. “That’s mine. Can I have it back without him knowing I’m here?”",
    ["Send Silas a false name and take the deed · 1 Stain","You give her the brass key. Silas sends back the deed and a slip matching the name you invented to her room number. You move the crates to the room you actually use."],
    ["Give her the key and leave the form blank · Defy Silas","You lay your fist on the table. This time, one finger at a time, you get it open. She takes the brass key. Before she leaves she fixes the handle with two odd screws. Down by the water a messenger waits for an envelope that never comes."]]
};
const PROMISES={
  abandon:["A woman who gave evidence is waiting on the depot steps. The last bus has gone. She says she can wait alone. A car turns into the road for the third time.",
    "Go back and sit beside her until the driver comes","Leave her on the steps and keep the refuge hidden",
    "When the driver finally pulls up she’s halfway through teaching you a card trick. She puts the pack in your pocket.","There’s a scrape of a chair on the line. Then the sound of the car door."],
  trade:["The reviewer has offered to put down the wrong address for you. In exchange he wants to know which house took the family from the mill.",
    "Give him your own address and warn the family","Trade the family’s address for a night of safety",
    "By the time he reaches your door the family has moved. Your bed is in the back of Mara’s van.","He writes slowly. You have time to take it back, right up to the last number."],
  record:["A woman wants her name restored to the copy in the county file. Beside it is the time she saw you leave the mill. The clerk is waiting.",
    "Leave her statement intact, including your name","Have the page pulled before the office opens",
    "The clerk reads her words back to her. She corrects a date and initials it.","A sheet goes through the shredder. The woman keeps the ticket with her number on it."],
  choice:["A witness asks to stay in her own house. The driver at the door has instructions to bring her to the mill. She will go if you tell her it’s an order.",
    "Let her decide and stand watch outside","Order her into hiding so nobody can trace you",
    "She turns off the porch light and passes you a cushion through the letter box.","She takes her coat. She leaves the key in the lock on the inside."]
};
function sireEcho(s){
  const f=s.flags;
  switch(clanOf(s)){
    case "Brujah":
      if(f.stayCounter)return "She catches you looking at her hands. She sets the chair down and spreads her fingers on the seat.";
      if(f.shutDoor)return "She steps clear of the doorway and lets the boy see that he can shut it on her if he wants.";
      break;
    case "Nosferatu":
      if(f.signedTin)return "Ruth lays a blank envelope beside the mirror. “Can we put the shop down for replies? Like you did for June?” She leaves you the pencil.";
      if(f.lostTin)return "“Your fellow from the gate came by,” Ruth adds. “They never docked him for the tin.” Ruth hands you your IOU, folded into a little boat.";
      break;
    case "Tzimisce":
      if(f.candleReceipt)return "Inside the return envelope is the tally you signed for Mr Pye. A strip of paper covers everything except your signature.";
      if(f.rentMeeting)return "Venn has pencilled a date on the envelope for the next tenants’ meeting. He’s put it down for Ada’s shop.";
      break;
  }
  return "";
}
function bloodScene(s){
  const make=(title,when,body,list)=>({title,when,body,options:list.map(([label,key])=>O(label,s.node,{bloodKey:key}))});
  if(s.interlude==="sire"){
    const [title,body,a,b]=SIRE_SCENES[clanOf(s)];
    return make(title,"MONDAY · AT DUSK",joinStory(nightFiction(s),body,sireEcho(s)),[[clanOf(s)==="Brujah"&&!willLeft(s)?"Call on the network and give up a quiet address · Exposure +1":a[0],"accept"],[b[0],"decline"]]);
  }
  if(s.interlude==="ration")return make("The empty pocket","SUNDAY · MARA’S WORKBENCH",
    "Mara turns the bag inside out. “The next one was for the mill. They’ll be here in twenty minutes.” A woman in an oilskin is already waiting under the awning.",
    [["Give up your reserve to replace it · Hunger +1","replace"],["Put tomorrow’s collection in your own name · Exposure +1","sign"]]);
  if(s.interlude==="trace")return make("A second set of prints","THURSDAY · HIGH STREET · THE PHOTOGRAPHER’S WINDOW",
    "There are two pictures of the same street. In the first your mouth is closed. The second has been enlarged and pinned inside a folder with the crest of the county office. The photographer asks whether the Prince’s Sheriff will pay as well as the man who ordered it.",
    [["Give the Sheriff the prints · Owe the Camarilla a favor · Exposure −2","sheriff"],["Warn the households and let the photographs go · Risk the inquiry","warn"]]);
  const p=PROMISES[s.background.line]||PROMISES.abandon;
  return make("The call you said you’d take","FRIDAY · THE LAST DARK HOUR",
    "The shop telephone rings at three. It’s "+anchorName(s)+". You’ve been turning away calls all week. You take this one.\n\n"+p[0]+"\n\nThere’s a strip of pale sky above the roofs. The nearest cellar is two streets away.",
    [[p[1]+" · Exposure +1, keep their trust","keep"],[p[2]+" · 2 Stains, Exposure −1","break"]]);
}
function resolveInterlude(s,i,rng){
  const o=bloodScene(s).options[i];if(!o)return s;
  const n=JSON.parse(JSON.stringify(s)),key=o.changes.bloodKey;
  n.interlude=null;n.roll=null;n.events=[];n.beat=null;n.turns++;n.echo="";n.pending=null;
  if(s.interlude==="sire"){
    const c=clanOf(s),accept=key==="accept";
    n.echo=SIRE_SCENES[c][accept?2:3][1];
    n.flags.sireHelp=accept;n.flags.sireDefied=!accept;
    changeTrack(n,"sireTrust",accept?1:-1);
    if(c==="Tzimisce"){
      if(accept)changeTrack(n,"stains",1);else changeTrack(n,"freeFavor",1);
      n.flags.chargeMoved=true;delete n.flags.hiddenHaven;
    }else if(c==="Brujah"&&accept&&willLeft(s))n.spentWill++;
    else if(c==="Nosferatu"&&!accept)changeTrack(n,"freeFavor",-1);
    else changeTrack(n,"exposure",1);
    if(accept)n.events.push("Sire’s aid · +1 die at the Prince’s hearing or on the night line");
  }else if(s.interlude==="phone"){
    const keep=key==="keep";
    const p=PROMISES[n.background.line]||PROMISES.abandon;
    n.echo=p[keep?3:4]+" "+anchorName(n)+(keep?" keeps the line open until you’re under cover.":" hangs up before you finish.");
    n.flags.anchorSafe=keep;n.flags.brokenWord=!keep;
    changeTrack(n,"exposure",keep?1:-1);
    if(keep){n.spentWill=Math.max(0,n.spentWill-1);changeTrack(n,"freeFavor",1);gainXP(n,1);}
    else{changeTrack(n,"stains",2);changeTrack(n,"freeFavor",-1);}
  }else if(s.interlude==="trace"){
    if(key==="sheriff"){changeTrack(n,"exposure",-2);n.flags.sheriffDebt=true;n.echo="The Sheriff collects both prints. Her clerk asks what evenings you can spare.";}
    if(key==="warn"){changeTrack(n,"freeFavor",1);n.echo="Every house on High Street draws its curtains before the next flash.";}
  }else{
    delete n.flags.oweMara;
    if(key==="replace"){delete n.flags.savedRation;changeTrack(n,"hunger",1);changeTrack(n,"freeFavor",1);n.echo="Mara slips the packet into the woman’s shopping bag. It fits between the bread and a bunch of leeks.";}
    else{changeTrack(n,"exposure",1);n.echo="The driver underlines your name. She tears off the yellow copy for the office.";}
  }
  n.logs.unshift(o.label);return n;
}
// Each donor or cache can be used once. The shop's network renews between chapters.
function mealMenu(s){
  const ch=SCENES[s.node]?.ch;
  if(!s.turned||s.interlude||s.pending||s.node==="end"||ch<7||ch===9||s.hunger<=1||
     s.fed.includes(ch)||s.node==="warAfter")return [];
  const options=[];
  const add=(id,label,amount,reply,cost={})=>{
    if(!s.sources.includes(id))options.push({id,label,amount,reply,cost});
  };
  if(s.townSupport?.role==="network")add("network"+ch,"Call the shop’s donor network · −1 Hunger",1,
    ({7:"Mara closes the shop early. A volunteer stays until the last bus leaves.",8:"The night driver knows the number. A second driver takes her shift.",10:"A familiar face waits at the door with a book to read afterwards.",11:"The usher finds you an empty office and stands guard outside.",12:"The rota travels by word of mouth. The reviewer gets a blank sheet.",13:"They make a space for you at the end of the queue."})[ch]||"The night shift makes time for you.");
  if(s.flags.trustedDonor)add("friend","Meet June’s volunteer on their terms · −1 Hunger",1,"The volunteer sets the kitchen timer. You stop before it rings.");
  if(s.flags.savedRation)add("stored","Open the ration you saved · −2 Hunger",2,"The seal comes off in one long piece. You leave the rinsed container in Mara’s tray.");
  if(s.freeFavor>0)add("mill","Call in a favor at the mill · −2 Hunger, −1 Anarch favor",2,"Miriam gives up her place in the queue. You cross your name off the mill’s list.",{freeFavor:-1});
  const clan=clanOf(s);
  if(clan==="Brujah")add("crew","Ask the night crew for a donor · −2 Hunger, +1 exposure",2,"A volunteer from the shift shuts the office door. Someone on the stairs stops to listen.",{exposure:1});
  if(clan==="Nosferatu")add("rats","Hunt beneath the Orchard Lane bakery · −1 Hunger",1,"Ruth showed you where the flour sacks split. By morning the rats will have moved to the next cellar.");
  if(clan==="Tzimisce")add("guest",RENT_FEED.label,2,RENT_FEED.reply,{stains:1});
  add("passer"+ch,"Hunt without permission · −2 Hunger, +1 exposure, 1 Stain",2,
    ({7:"A shopper comes back for a scarf and finds the side door locked. You can still taste peppermint.",8:"A driver wakes on the bus bench with no memory of sitting down.",10:"One of the visitors to the mill asks Ruth for a chair and a glass of water.",11:"Someone has seen you leaving the passage. Your description reaches the inn before you do.",12:"A witness goes to the clinic at 4 Church Lane. The reviewer asks for the time of admission.",13:"One of the new arrivals has lost an hour. June takes down their account in a fresh book."})[ch],{exposure:1,stains:1});
  return options;
}
function feed(s,id){
  const m=mealMenu(s).find(x=>x.id===id);
  if(!m)return false;
  const old=s.hunger;
  changeTrack(s,"hunger",-m.amount);
  for(const [k,v] of Object.entries(m.cost))changeTrack(s,k,v);
  s.fed.push(SCENES[s.node].ch);s.sources.push(id);
  s.meal=m.reply;s.logs.unshift("Feeding · "+m.label+" · Hunger "+old+" → "+s.hunger);
  return true;
}
function bloodEnding(s){
  if(s.flags.lostSelf)return ["The last entry","Ada keeps the receiver to her ear. At the other end, something is breathing because it remembers that people breathe when they speak.\n\nShe puts down the telephone. The customers are still outside, so she draws the bolt and turns the sign to CLOSED.\n\nHumanity has fallen to zero. The Beast keeps what remains."];
  if(s.flags.warDone)return warEnding(s);
  if(s.flags.hunterDone)return ["A place after dark","June keeps the witness statements. The investigator keeps the case. "+(s.flags.reviewAppealed?"The reviewer has an address list. There’s no going back to the old refuge.":s.flags.lineSuspended?"An empty hook on the switchboard marks the line June had to close.":"None of the papers tells the reviewer where you will be tomorrow.")];
  if(s.flags.nightsDone)return ["A key of your own","You sign your own name in the ledger so the person who comes in tomorrow knows who closed."];
  return [lostVan(s)?"The missing van":ENDINGS[s.ending][0],humanTransition(s)];
}
function legacyOfChoices(s){
  if(terminal(s))return "";
  const ambition={
    root:s.flags.millLost?"June’s housing list has outgrown the first page. You buy a second ledger.":"One household has already crossed its name off the waiting list. They have a key.",
    truth:"On the back of the grant is a forwarding address in Leeds. You start a letter to Tom. This time you put a return address on it.",
    home:"You keep one key off the public ring. There’s a door somewhere that only opens for you."
  }[s.background.future];
  const anchor=anchorName(s);
  const word=s.flags.anchorSafe?anchor+" calls at three again. This time it’s only to ask how you are.":s.flags.brokenWord?"When you try to call, "+anchor+" lets the telephone ring out.":"";
  const scar=s.turned&&s.humanity<=4?"You have to watch the person beside you to remember when to blink.":"";
  return joinStory(ambition,word,scar);
}
