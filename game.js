"use strict";
const KEY="midnight-ledger-fenmere-v2";
const NAMES={notice:"Observation",ties:"Rapport",resolve:"Resolve"};
const CLUES={chalk:"Chalk at the bridge · 14 Old School Road",photo:"The inn photograph",recording:"Ada’s cassette recording",parcel:"The two land grants · parcel nine",register:"St. Orison’s register",watermap:"The ferry tender’s drawing · lower landing, Orchard Lane",tom:"Tom Rell’s name",copied:"Copied ledger entries",redacted:"Addresses shielded",copies:"Distributed copies",exit:"A second route out",warned:"Households warned"};
const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
const MEMORIES=[{"id":"past","node":"letter","ch":0,"title":"What did you do after you left Bellwick?","lead":"The paper smells faintly of the drawer Ada kept the good pens in. She has twenty-seven years to catch up on. If she came through the kitchen door right now, where would you start?","options":[["medic","I worked nights on an ambulance.","Paramedic",["Composure","Wits","Stamina","Resolve","Dexterity","Intelligence"],["Medicine","Awareness","Athletics"],"notice","You learned to notice the small thing everyone else had stopped looking at."],["organizer","I organized tenants when the rents went up.","Tenant organizer",["Charisma","Resolve","Manipulation","Composure","Wits","Dexterity"],["Persuasion","Politics","Insight"],"ties","You learned that the first person to open a door is rarely the bravest, just the least alone."],["repairer","I made a living fixing things people couldn’t replace.","Repair technician",["Dexterity","Intelligence","Wits","Stamina","Composure","Resolve"],["Craft","Technology","Investigation"],"notice","A device tells you where it broke if you can stop trying to make it work for a minute."],["driver","I drove freight. I knew the roads better than the towns.","Freight driver",["Resolve","Stamina","Wits","Dexterity","Composure","Strength"],["Drive","Survival","Awareness"],"resolve","You learned to finish a difficult journey without pretending the road was safe."]]},{"id":"anchor","node":"cafe","ch":1,"title":"Whose call would you still answer at three in the morning?","lead":"There’s a telephone behind the counter. If you picked it up now, there’s one number you could still dial from memory.","options":[["ruth","Ruth, the neighbor who kept a light on for me.","Ruth · a neighbor who made room for you"],["ellie","Ellie, the friend who helped me start over.","Ellie · a friend from the years away"],["sam","Sam, the sibling I still owe a long conversation.","Sam · a sibling you never quite lost"],["noor","Noor, my old coworker who always told me the truth.","Noor · a former coworker who knows you well"]]},{"id":"instinct","node":"supper","ch":2,"title":"What has experience taught you to do when a room goes quiet?","lead":"The serving spoon strikes the dish and then everyone can hear the clock. You have been in rooms like this before. What did you learn to do in the silence?","options":[["listen","Listen for what nobody has said yet.","Insight","ties"],["look","Look for the detail that doesn’t fit.","Investigation","notice"],["steady","Stay put when everyone else wants to move.","Awareness","resolve"],["way","Work out another way out without making a show of it.","Survival","resolve"]]},{"id":"line","node":"ada","ch":3,"title":"What line won’t you cross, even now?","lead":"Ada is waiting for you to finish thinking. There is a question you cannot answer by finding more evidence. What would you refuse to do even if it made the rest of the night easier?","options":[["abandon","I don’t leave people behind.","Never leave someone to face danger alone."],["trade","I won’t trade someone else’s safety for mine.","Never buy safety with someone else’s life."],["record","I won’t erase someone’s story to make mine easier.","Never erase a person to protect a tidy story."],["choice","I don’t get to decide what someone else can live with.","Never take away someone’s right to choose."]]},{"id":"need","node":"gatehouse","ch":3,"title":"What do you need before this night is over?","lead":"At the gate you stop thinking in weeks or years. You think about what you need to be able to say to yourself when it’s light again.","options":[["ada","Know that Ada is safe.","Get Ada to safety."],["names","Get the missing people’s names into the open.","Make sure the missing are named."],["way","Keep a way out open for whoever comes next.","Keep a way out open."]]},{"id":"future","node":"plan","ch":4,"title":"If you get another year, what will you do with it?","lead":"There is room on the back of the paper for a year you might not get. You can picture one thing worth doing with it.","options":[["root","Make Bellwick somewhere people can afford to stay.","Put down roots and make the town livable."],["truth","Find out who else was written out of the record.","Recover the stories the town lost."],["home","Make a home I don’t have to earn by being useful.","Build a home on your own terms."]]}];
const ATTR_GROUPS=[["Physical","Strength","Dexterity","Stamina"],["Social","Charisma","Manipulation","Composure"],["Mental","Intelligence","Wits","Resolve"]];
function cleanBackground(value){return Object.fromEntries(MEMORIES.flatMap(m=>m.options.some(o=>o[0]===value?.[m.id])?[[m.id,value[m.id]]]:[]));}
function memoryChoice(s,id){const m=MEMORIES.find(x=>x.id===id);return m?.options.find(o=>o[0]===s.background?.[id]);}
const LOCK_SCENE="plan";
const LEGACY_LOCKED_NODES=new Set(["porches","press","bridge","cross","public","court","escape","end"]);
function backgroundLocked(s){return s.backgroundLocked===true||LEGACY_LOCKED_NODES.has(s.node);}
function answerMemory(s,id,answer){if(backgroundLocked(s))return false;const m=MEMORIES.find(x=>x.id===id);if(!m?.options.some(o=>o[0]===answer))return false;s.background=cleanBackground({...s.background,[id]:answer});return true;}
function unlockedMemory(s,m){return !!memoryChoice(s,m.id)||s.node==="end"||s.node===m.node||(SCENES[s.node]?.ch??0)>(SCENES[m.node]?.ch??m.ch);}
function backgroundBonus(s,check){return check&&[memoryChoice(s,"past")?.[5],memoryChoice(s,"instinct")?.[3]].includes(check)?1:0;}
const SHEET_CHECKS={
  notice:["Wits",["Awareness","Investigation","Insight","Craft"]],
  ties:["Charisma",["Persuasion","Politics","Insight"]],
  resolve:["Resolve",["Athletics","Survival","Drive","Medicine","Technology"]]
};
function sheetCheck(s,check){
  const mapping=SHEET_CHECKS[check];
  if(!mapping)return {bonus:0,parts:[]};
  const [attribute,relevant]=mapping,{attributes,skills}=sheetValues(s);
  const parts=[];
  if(attributes[attribute]>=3)parts.push(attribute);
  const skill=relevant.find(k=>skills[k]>=2);
  if(skill)parts.push(skill);
  return {bonus:parts.length,parts};
}
function sheetValues(s){
  const origin=memoryChoice(s,"past"),instinct=memoryChoice(s,"instinct"), attributes=Object.fromEntries(ATTR_GROUPS.flatMap(g=>g.slice(1).map(k=>[k,2])));
  if(origin){const order=[...origin[3],...Object.keys(attributes).filter(a=>!origin[3].includes(a))];order.forEach((key,i)=>{attributes[key]=[4,3,3,3,2,2,2,2,1][i];});}
  const skills={};origin?.[4].forEach((k,i)=>skills[k]=[3,2,1][i]);
  if(instinct)skills[instinct[2]]=Math.min(4,(skills[instinct[2]]||0)+1);
  return {origin,attributes,skills,health:attributes.Stamina+3,willpower:attributes.Composure+attributes.Resolve};
}
const PROFILE_LIMITS={name:60,gender:48,orientation:48};
function cleanProfile(value){
  return Object.fromEntries(Object.entries(PROFILE_LIMITS).map(([field,limit])=>[
    field,typeof value?.[field]==="string"?value[field].trim().slice(0,limit):""
  ]));
}
// The people you remember and the words you use for yourself are separate.
const CHILDHOOD_CRUSHES={
  elin:["Elin","Elin used to fold the shop receipts into boats. You remember being annoyed at yourself for watching her hands instead of learning the folds."],
  jamie:["Jamie","Jamie always whistled when you turned the corner, then insisted it was a tune he’d had stuck in his head all day. You never did find out if he knew."],
  both:["Both of them","You remember walking home between them, all three of you trying to keep your shoes out of the puddles, and wishing the road were longer."],
  neither:["Neither of them","It was their company you missed. The three of you could spend an afternoon doing absolutely nothing and still complain there wasn’t enough time."],
  private:["Keep that memory to yourself","You leave that part of the old story where it is. The sound of the rain in the market gutters comes back into focus."]
};
function cleanCrush(value){return typeof value==="string"&&Object.hasOwn(CHILDHOOD_CRUSHES,value)?value:"";}
function answerCrush(s,value){
  if(s.node!=="square"||backgroundLocked(s)||!cleanCrush(value))return false;
  s.childhoodCrush=value;return true;
}
const IDENTITY_FIELDS=["gender","orientation"];
const CUSTOM_IDENTITY="__custom";
function identitySelection(control,value){
  return Array.from(control.options).some(option=>option.value===value&&option.value!==CUSTOM_IDENTITY)?value:CUSTOM_IDENTITY;
}
function profileFromForm(data){
  return cleanProfile({
    name:data.get("name"),
    ...Object.fromEntries(IDENTITY_FIELDS.map(field=>[field,data.get(field)===CUSTOM_IDENTITY?data.get(field+"-custom"):data.get(field)]))
  });
}
const SIRE={
  Brujah:["Miriam","Dangerous temper"],
  Nosferatu:["Ruth Nairn","Recognizably inhuman appearance"],
  Tzimisce:["Silas Venn","Daysleep needs a chosen charge"]
};
const clanOf=s=>s.turned?(Object.hasOwn(SIRE,s.clan)?s.clan:"Brujah"):null;
const AWAKENING={Brujah:"embrace",Nosferatu:"underwake",Tzimisce:"trapwake"};
function awakeningText(node,name){
  const body=SCENES[node].body;
  if(!name)return body;
  if(node==="embrace")return body.replace("Ada calls your name.",()=>`“${name}?” Ada calls from the landing.`);
  if(node==="underwake")return body.replace("“It’s me,” Mara calls.",()=>`“${name}? It’s me,” Mara calls.`);
  return body.replace("Mara calls your name.",()=>`“${name}?” It’s Mara.`);
}
// Reading a memory never retriggers a choice or its effects. Only recall
// encounters recorded on this run, including when loading a pre-encounter save.
function sireMotive(s){
  const f=s.flags;
  switch(clanOf(s)){
    case "Brujah":
      return joinStory(f.stayCounter?"I made her keep her hands on the glass until I’d bandaged my thumb. She wanted someone who could tell her to stop.":f.shutDoor?"I put a bolt between us when she frightened me. What mattered to her was that I came back the next night.":"",
        "Miriam’s last partner, Edie, drove for her for forty years. Miriam had buried her in March. She wanted a partner she wouldn’t have to bury.");
    case "Nosferatu":
      return joinStory(f.signedTin?"Ruth heard me give the shop’s address to keep June’s off Vale’s form.":f.lostTin?"Ruth heard me promise to cover the gate worker’s lost pay. She said she’d have let him take the loss.":"",
        "Ruth wanted someone who could slip past the watchers with her and who’d question what she did with the calls. She knew how little Vale had needed to get her to betray a caller.");
    case "Tzimisce":
      return joinStory(f.candleReceipt?"Venn kept the original tally I signed for his tenants. By the time I got to the landing he’d already put my name on a rent slip.":f.rentMeeting?"I got every household on the landing to the shop in one evening. Venn wanted that kind of trust for himself.":"",
        "The Prince had barred Silas from the riverbank. He wanted a collector people would let in. He thought Hunger would make me do it. I told him no.");
    default:return "";
  }
}
function embraceMemory(s){
  const node=AWAKENING[clanOf(s)];
  if(!node)return "";
  // Older saves may have no record of the player's first decision.
  const answer=s.flags.truth?0:s.flags.discipline?1:null;
  return joinStory(awakeningText(node,s.profile.name),STORY_PAYOFFS[node][answer],FIRST_DAWN[node]);
}
const STORY_INTRODUCTIONS={
  road:["lewis"],street:["mara"],inn:["nell"],repair:["mara"],morning:["mara"],
  church:["colm"],cafe:[],shopday:["beth"],valevisit:["vale"],refuge:["miriam"],supper:["nell","lewis","mara"],knock:["lenore"],
  witness:["vale","june"],mill:["miriam"],underwell:["ruth"],underterms:["ruth"],trapwake:["silas","ruth"],firstDusk:["ruth"],warCouncil:["beatrice"],warPrep:["kit","emil","anca"]
};
function storyNames(s){
  if(Array.isArray(s.knownPeople))return [...new Set(["ada",...s.knownPeople.filter(x=>typeof x==="string")])];
  // Recover names already revealed in an older save, without guessing from its chapter.
  const seen=new Set((s.logs||[]).filter(x=>typeof x==="string").map(x=>x.split(" · ")[0]));
  const known=["ada"];
  for(const [id,names] of Object.entries(STORY_INTRODUCTIONS)){
    if(SCENES[id].options.some(o=>seen.has(o.label)))known.push(...names);
  }
  if(seen.has("Get everyone into the van and stay human")||seen.has("Ask Miriam what joining her would cost"))known.push("miriam");
  return [...new Set(known)];
}
function init(){return {...freshRules(),profile:cleanProfile(),background:{},childhoodCrush:"",backgroundLocked:false,knownPeople:["ada"],node:"start",notice:3,ties:3,resolve:3,proof:0,pressure:0,turned:false,clan:null,hunger:0,humanity:7,visits:[],flags:{},logs:[],roll:null,turns:0,ending:null};}
function restartStory(s){return {...init(),restarted:true,profile:cleanProfile(s.profile),veteran:!!(s.veteran||s.node==="end"||s.ending)};}
function options(s){
  if(s.interlude)return bloodScene(s).options;
  return warOptions(s)||investigationOptions(s)||SCENES[s.node]?.options.filter(({changes:c})=>(!c.unvisited||!s.visits.includes(c.visit))&&(!c.minVisits||s.visits.length>=c.minVisits)&&(!c.warAsset||!warAssets(s).includes(c.warAsset)))||[];}
function progenyConsequence(s){
  const clan=clanOf(s);
  if(!clan||s.flags.nightsDone)return "";
  if(s.node==="court")return "The officer asks who sired you. "+(clan==="Brujah"?"Miriam gives her own name. The officer asks for the Prince’s leave in writing, and Miriam says there wasn’t any.":clan==="Nosferatu"?"You name Ruth. There is no permission on file. The officer asks how long Ruth has been working under the mill. You don’t answer.":"You tell her Silas Venn turned you against your will. The officer marks his name, then yours. The Prince’s law doesn’t distinguish your consent from his permission.")+" A second clerk opens a fresh sheet. Vale’s hearing will go ahead, but it won’t clear the charge against you.";
  if((s.node==="end"||s.node==="firstDusk")&&s.ending==="truce")return "The officer writes a short reprieve covering the mill while the next hearing is arranged. It comes on a different sheet from Vale’s suspension. Neither word of it recognizes you as one of the Prince’s Kindred.";
  if(s.node==="end"||s.node==="firstDusk")return "Ada asks where she can leave a note without leading somebody to your door. The Sheriff’s office hasn’t cleared the Embrace. You agree to wait for the word from the mill before you bet a daylight address on their silence.";
  return "";
}
function canBeginNights(s){return !terminal(s)&&s.node==="end"&&s.turned&&!s.flags.nightsDone;}
function beginNights(s){return canBeginNights(s)?{...s,node:"firstDusk",roll:null,beat:null}:s;}
function canBeginHunters(s){return !terminal(s)&&s.node==="end"&&s.turned&&!!s.flags.nightsDone&&!s.flags.hunterDone;}
function beginHunters(s){return canBeginHunters(s)?{...s,node:"hunterLetter",roll:null,beat:null}:s;}
function hunterFiction(s){
  if(s.node==="hunterLetter"){
    const home=s.flags.nightsDone==="leave"?"You came back to the shop for the promised call. Ada says she hasn't written down where you moved.":"You were meant to be at the shop until closing. Ada leaves the spare key beside the till.";
    const source=s.ending==="daylight"?"The case you helped open gave the reviewer a place to start.":s.flags.bindingTerms?"The names in the Camarilla’s agreement never left the hearing. The reviewer started with public registration papers for Vale’s trust.":"The reviewer started with public registration papers for Vale’s trust. He never needed to see the ledger.";
    return home+" "+source;
  }
  if(s.node==="hunterDawn"){
    if(s.flags.reviewContained)return "The investigator confirms that the local file is still open, but the reviewer can no longer draw copies from it. June keeps her appointment next week.";
    if(s.flags.reviewAppealed)return "The investigator kept the case, but the reviewer got a list of properties before she could stop the transfer. She'll tell each household herself. June asks you not to use the old refuge until she calls again.";
    if(s.flags.testimonyTransferred)return "The receiving office has signed for the sealed testimony. The local interviews are on hold, but nobody has to give their account a second time.";
    if(s.flags.transferDelayed)return "The far office refused custody without a supervisor’s signature. The testimony is still sealed, but June has lost her county hearing date. She asks you to ring in a week, so she won’t have to be the one who remembers.";
    if(s.flags.lineProtected)return "June confirms that every willing witness got a call from somebody they knew. The night line stays open. The investigator can still hear their accounts one at a time.";
    if(s.flags.lineSuspended)return "One of the people you reached had already arranged to meet the reviewer. June went along at their request and brought them home. Until she knows who else was approached, the shared number will stay silent.";
    if(s.flags.hunterRelocated)return "Ruth will take you to somewhere you can sleep before dawn. The witnesses can choose to stay where they are. You've given up a refuge, not the right to decide who gets to call you.";
  }
  if(s.node==="end"&&s.flags.hunterDone)return s.flags.hunterDone==="return"?"The next time you come in from the dark, Ada has put a second spoon out. She keeps it in the drawer with the till key, not on the table for anyone to count.":"You call from a room Ada has never seen. She doesn’t ask what town it’s in. She tells you the milk has been coming early and waits for you to ask something in return.";
  return "";
}
function nightFiction(s){
  const c=clanOf(s);
  if(!c)return "";
  if(s.node==="firstDusk")return ({
    Brujah:"Miriam comes by with a sheet of bent tin. One corner is folded between her fingers. ‘I did that when I meant to knock,’ she says. She puts it by the door, where you will see it before the next person rings.",
    Nosferatu:"Ruth left a coat with a high collar and an old radio. The radio is for work. The coat is for the walk from the window to the door, until you decide whose face you want these people to remember.",
    Tzimisce:"Silas’s messenger left a folded deed with your name pencilled in. You ask Ada to put it in the stove. If the blood is going to teach you to call anything yours, you’d rather choose what it is."
  })[c];
  if(s.node==="haven"&&c==="Tzimisce")return "Ada lets you take the stockroom things she saved from the flood: a counter drawer, six wooden crates, and the long board on which she used to tally orders. You choose the collection as your charge and put it around the cot in the north room. You can still sleep in the wheel house, but you will wake shaken if you spend the day away from the things in your care.";
  if(s.node==="caller"&&c==="Tzimisce"&&s.flags.hiddenHaven)return "You wake in the wheel house with the feeling that somebody has unfastened a part of you. The collection is still in the north room. It takes two tries to say your name when Ruth calls from below.";
  if(s.node==="darkNetwork"&&c==="Nosferatu")return "Ruth taught you to let a watcher lose the thread of where you are. There’s a blind corner beyond the car. Go that way and you can make his attention slip without walking past the inn’s camera.";
  if(s.node==="darkNetwork"&&c==="Brujah")return "The anger comes as quickly as it did on the cellar stairs. You feel your fingers curl and open them again. This time you can put that force into your voice.";
  if(s.node==="nightFinish"){
    if(s.flags.bindingTerms)return "June sets her copy of the protective terms on Ada’s counter. Your own reprieve is temporary, but the Sheriff’s office has to record a breach of those terms.";
    if(s.flags.limitedTerms)return "June kept her statement. The officer would only promise one night’s passage, so Ruth has found a covered room up the river until the Prince’s court answers again.";
    if(s.flags.networkSafe)return "The last witness has gone home by the back stair. Three households have asked June to keep the line open. Nobody signed the Camarilla’s blank sheet.";
    if(s.flags.networkTracked)return "The watcher saw which door the witnesses used. June has moved the meeting across the river and will call each person herself.";
  }
  if(s.node==="end"&&s.flags.nightsDone)return s.flags.nightsDone==="stay"?"You take the night shift. At midnight the phone rings once, then twice. The caller asks if this is still the shop. You look at Ada’s coat on its own hook and say that it is.":"Ada keeps a key. At the new refuge you dial her number before you unpack. No one can order you to make that call, and no one says you have to stop making it.";
  return "";
}
function settings(s,o,art=null){
  const final=!!o.changes.ending;
  const evidence=final&&(s.proof>=6||s.townSupport?.proof||s.flags.investigatorReady&&s.node==="public")?1:0;
  const route=final&&s.node==="escape"&&(s.flags.exit||s.flags.rope||s.flags.maintenancePath||s.flags.nightNetwork||s.townSupport?.road)?1:0;
  const warning=s.node==="landing"&&o.test==="notice"&&s.flags.driverTiming?1:0;
  const community=final&&(s.flags.warned||s.flags.june||s.flags.shopNetwork||s.flags.dayContact||s.townSupport?.community)&&o.test==="ties"?1:0;
  const locked=backgroundLocked(s),sheet=locked?sheetCheck(s,o.test):null;
  const pursued=!!((s.node==="cross"||final)&&s.flags.valeTrail&&!s.flags.valeCountered);
  const advantage=s.node==="gatehouse"&&((o.test==="ties"&&s.flags.porterHelps)||(o.test==="notice"&&s.flags.valeDistracted))?1:0;
  const progeny=final&&s.node==="court"&&s.turned;
  const clan=clanOf(s),night=SCENES[s.node]?.ch>=9;
  const gift=s.node==="darkNetwork"&&((clan==="Nosferatu"&&o.test==="notice")||(clan==="Brujah"&&o.test==="resolve"));
  const bane=!!(night&&((clan==="Tzimisce"&&s.flags.hiddenHaven&&!s.flags.hunterRelocated&&s.flags.nightsDone!=="leave")||
    (clan==="Nosferatu"&&s.node==="darkCourt"&&o.test==="ties")||(clan==="Brujah"&&s.hunger>=4&&s.node==="darkCourt")));
  const prepared=o.changes.warAim?warAssets(s).filter(id=>WAR_ASSETS[id][1].includes(o.changes.warAim)).length:0;
  const coordinated=Number(prepared===2);
  const mandate=o.changes.warAim==="court"&&s.flags.warCharter||o.changes.warAim==="road"&&s.flags.warCompact?1:0;
  const support=warBonus(s,o),power=powerFits(s,art,o)?BLOOD_ARTS[art][1]:0;
  const influence=["court","darkCourt"].includes(s.node)&&(s.townSupport?.role==="influence"||s.courtFavor>=2)?1:0;
  const hunted=["hunterDepot","hunterInn"].includes(s.node);
  const contacts=hunted&&(s.flags.networkSafe||s.flags.bindingTerms||s.townSupport?.proof)?1:0;
  const traces=hunted&&s.exposure>=3?1:0;
  const drive=s.flags.sireHelp&&["darkNetwork","darkCourt"].includes(s.node)?1:0;
  const compulsion=s.compulsion===o.test?1:0;
  const base=o.changes.difficulty??(s.node==="house"||s.node==="cross"||s.node==="nightHunt"?2:final||night?3:2);
  // Racing Vale to the latch faces the same trading delay as the lockdown.
  const diversion=s.node==="ledger"&&o.changes.switchboard;
  const delayed=s.townSupport?.delayedChecks?.includes(diversion?"lockdown":s.node)===true;
  const dc=base+Number(pursued)+Number(progeny)+Number(bane)+traces+Number(delayed);
  const practice=sheet?.bonus??backgroundBonus(s,o.test);
  const passage=diversion&&s.flags.exit?2:0;
  const raw=s[o.test]+passage+practice+evidence+route+community+warning+advantage+prepared+coordinated+mandate+Number(gift)+support+influence+contacts+drive+(o.changes.bonus||0)-compulsion;
  // Desperate actions always have a route to success. Critical pairs still count.
  const dice=clamp(raw+power,Math.max(3,dc),9);
  return {dice,dc,passage,delayed,sheet,warning,advantage,pursued,progeny,gift,bane,prepared,coordinated,mandate,support,power,compulsion,
    evidence,route,community,influence,contacts,traces,drive,practice,raw};
}
function advance(s,index,rng=Math.random,rolled=null){
  if(terminal(s))return s;
  if(s.interlude)return resolveInterlude(s,index,rng);
  const o=options(s)[index];if(!o||warBlocked(s,o))return s;
  const n=JSON.parse(JSON.stringify(s)),c=o.changes;
  n.meal="";n.turns++;n.roll=null;n.pending=null;n.echo="";n.events=[];
  if(o.test){
    n.roll=rolled||rollChoice(s,o,rng);
    if(n.roll.rerolled)n.spentWill++;
    if(!n.roll.ok)n.pressure++;
    if(s.compulsion===o.test)n.compulsion=null;
  }
  for(const k of ["notice","ties","resolve"]){
    if(!c[k])continue;
    if(c[k]<0){n[k]=Math.max(1,n[k]+c[k]);continue;}
    // Two early improvements from practice. Further specialization costs XP.
    n.practice[k]+=c[k];
    if([4,9].includes(n.practice[k])&&n[k]<6){n[k]++;n.events.push(NAMES[k]+" +1");}
  }
  for(const k of ["proof","humanity","stains","exposure","courtFavor","freeFavor","sireTrust"])if(c[k])changeTrack(n,k,c[k]);
  if(c.visit&&!n.visits.includes(c.visit))n.visits.push(c.visit);
  if(c.flag)n.flags[c.flag]=true;
  if(c.flag==="discipline"&&s.turned&&s.clan!=="Tzimisce")changeTrack(n,"sireTrust",1);
  const outcomeFlag=n.roll?(n.roll.ok?c.onPass:c.onFail):null;
  if(outcomeFlag)n.flags[outcomeFlag]=true;
  const turn=c.turn||(n.roll?.ok===false?c.failTurn:null);
  if(turn){
    n.turned=true;n.clan=turn===true?"Brujah":turn;n.hunger=2;
    n.sireTrust=n.clan==="Tzimisce"?0:1;n.powers=[CLAN_STUDIES[n.clan][0]];
    n.events.push("Awakened · "+n.powers[0]);
  }
  if(n.turned&&(c.hunger||n.roll?.ok&&c.passHunger))changeTrack(n,"hunger",(c.hunger||0)+(n.roll?.ok?c.passHunger||0:0));
  if(c.nightsDone)n.flags.nightsDone=c.nightsDone;
  if(c.hunterDone)n.flags.hunterDone=c.hunterDone;
  if(c.warAsset)n.flags.warAssets=[...warAssets(s),c.warAsset];
  if(c.warAim)n.flags.warAim=c.warAim;
  if(c.warDone)n.flags.warDone=c.warDone;
  if(s.node==="trap"&&n.turned&&!s.turned)n.knownPeople=[...storyNames(s),"silas","ruth"];
  if(c.ending)n.ending=n.roll&&!n.roll.ok?c.failEnding:c.ending;
  n.knownPeople=[...new Set([...storyNames(n),...(STORY_INTRODUCTIONS[s.node]||[])])];
  n.beat={from:s.node,index:SCENES[s.node].options.indexOf(o),ok:n.roll?.ok??null};
  n.node=s.turned&&c.warAsset&&warAssets(n).length<2?"warPrep":c.ending&&n.turned?"firstDusk":n.roll?.ok===false&&c.failTo?c.failTo:o.to;
  n.backgroundLocked=backgroundLocked(s)||s.node===LOCK_SCENE;
  investigationApply(s,n,o);
  warApply(s,n,o);
  const next=SCENES[n.node]?.ch;
  if(next>SCENES[s.node].ch)gainXP(n,1);
  if(n.node==="refuge"&&((n.background.need==="ada")||(n.background.need==="names"&&n.flags.copied)||(n.background.need==="way"&&n.flags.exit))){
    gainXP(n,1);n.events.push("Desire fulfilled");n.flags.desireMet=true;
  }
  if(n.turned)afterBlood(s,n,o,rng);
  n.logs.unshift(o.label+(n.roll?" · "+rollName(n.roll):"")+(n.events.length?" · "+n.events.join(" · "):""));
  return n;
}
function restore(){try{const x=JSON.parse(localStorage.getItem(KEY));if(!x||!Array.isArray(x.visits)||!Array.isArray(x.logs)||!x.flags||!Number.isInteger(x.turns))return null;if(!Object.hasOwn(SCENES,x.node)&&(x.node!=="end"||!Object.hasOwn(ENDINGS,x.ending)))return null;x.clan=clanOf(x);x.profile=cleanProfile(x.profile);x.background=cleanBackground(x.background);x.childhoodCrush=cleanCrush(x.childhoodCrush);x.backgroundLocked=backgroundLocked(x);x.knownPeople=storyNames(x);return migrateRules(x);}catch{return null;}}
function boot(){
  const story=document.querySelector("#story"), sheet=document.querySelector("#sheet"), restart=document.querySelector("#restart"), help=document.querySelector("#help");
  const restored=restore(), character=document.querySelector("#character-dialog"), profileForm=document.querySelector("#character-form"), edit=document.querySelector("#edit-character"), skip=document.querySelector("#skip-character");
  let s=restored||init(),local=true,pendingChoice=null;
  const lockDialog=document.querySelector("#lock-dialog");
  const sceneArt=document.querySelector("#scene-art"), storyLayout=document.querySelector("#story-layout"), town=createTownUI({getStory:()=>s,sceneArt,onStory:(hide)=>{storyLayout.hidden=!!hide;if(!hide){returning=true;render();}},shell:document.querySelector("#town-shell"),nav:document.querySelector("#view-nav")});
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(s));}catch{local=false;}};
  const escape=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function syncIdentityField(field){
    const select=profileForm.elements.namedItem(field);
    const input=profileForm.elements.namedItem(field+"-custom");
    const show=select.value===CUSTOM_IDENTITY;
    input.parentElement.hidden=!show;
    input.disabled=!show;
  }
  for(const field of IDENTITY_FIELDS){
    profileForm.elements.namedItem(field).addEventListener("change",()=>syncIdentityField(field));
  }
  function openCharacter(review=false){
    profileForm.elements.namedItem("name").value=s.profile.name;
    for(const field of IDENTITY_FIELDS){
      const select=profileForm.elements.namedItem(field);
      const value=s.profile[field];
      select.value=identitySelection(select,value);
      profileForm.elements.namedItem(field+"-custom").value=select.value===CUSTOM_IDENTITY?value:"";
      syncIdentityField(field);
    }
    const sheetBox=character.querySelector("#tabletop-sheet");
    sheetBox.hidden=false;
    sheetBox.innerHTML=renderTabletop();
    character.showModal();
    if(review){const details=sheetBox.querySelector("details");if(details){details.open=true;details.querySelector("summary").focus();}}
  }
  function finishCharacter(keep){
    if(keep){s.profile=profileFromForm(new FormData(profileForm));save();render();}
    character.close();
  }
  edit.addEventListener("click",()=>openCharacter());
  skip.addEventListener("click",()=>finishCharacter(false));
  character.addEventListener("cancel",ev=>{ev.preventDefault();finishCharacter(false);});
  profileForm.addEventListener("submit",ev=>{ev.preventDefault();finishCharacter(true);});
  // Keep the question and the action on the same scene. A saved roll has
  // already committed to an action, even in a save from before this change.
  function unansweredPrompt(){
    if(s.pending||s.interlude||backgroundLocked(s))return null;
    if(s.node==="house"&&!s.profile.name&&!s.flags.unnamed)return "name";
    if(s.node==="square"&&!s.childhoodCrush)return "crush";
    return MEMORIES.find(m=>m.node===s.node&&!memoryChoice(s,m.id))?.id||null;
  }
  function storyIdentity(prompt){
    if(prompt==="name"){
      return '<fieldset class="memory-card story-identity"><legend>What name did Ada write on the envelope?</legend><p>Choose your character’s name.</p>'+
        '<div class="row">'+["Robin","Alex"].map(name=>'<button class="smallbtn" type="button" data-name="'+name+'">'+name+'</button>').join("")+'</div>'+
        '<form data-profile-field="name"><label for="story-name">Or write your own</label><div class="row"><input id="story-name" name="name" maxlength="'+PROFILE_LIMITS.name+'" autocomplete="off" required pattern=".*\\S.*" placeholder="Your character’s name"><button class="smallbtn" type="submit">Keep this name</button></div></form>'+
        '<button type="button" class="smallbtn" data-skip-name>Continue without a name</button><p class="hint">You can change your name under Character.</p></fieldset>';
    }
    if(prompt==="crush"){
      return '<fieldset class="memory-card"><legend>Who did you have a crush on back then?</legend><div class="memory-options">'+Object.entries(CHILDHOOD_CRUSHES).map(([id,[label]])=>'<button type="button" class="smallbtn" data-crush="'+id+'" aria-pressed="'+(s.childhoodCrush===id)+'">'+label+'</button>').join("")+'</div></fieldset>';
    }
    if(s.node==="return1"&&s.visits.length===1&&!s.profile.orientation){
      const options=profileForm.elements.namedItem("orientation").innerHTML;
      return '<details class="story-identity"><summary>Put that part of yourself into words, if you want</summary><form data-profile-field="orientation"><label for="story-orientation">How do you describe your orientation now?</label><select id="story-orientation" name="orientation">'+options+'</select><div class="custom-identity" hidden><label for="story-orientation-custom">In your own words</label><input id="story-orientation-custom" name="orientation-custom" maxlength="48" disabled></div><button class="smallbtn" type="submit">Keep this description</button></form></details>';
    }
    return "";
  }
  function memoryCard(m,inline){
    const picked=memoryChoice(s,m.id);
    if(backgroundLocked(s))return '<div class="memory-card"><p class="eyebrow">'+escape(m.title)+'</p><p>'+escape(picked?.[1]||"Left unanswered")+'</p></div>';
    if(inline&&picked)return '<section class="memory-card" tabindex="-1"><p class="eyebrow">BACKSTORY</p><p><strong>'+escape(picked[1])+'</strong>'+(m.id==="past"?' '+escape(picked[6]):'')+'</p><p class="hint">You can change this answer under Character.</p></section>';
    return '<fieldset class="memory-card"><legend>'+escape(m.title)+'</legend>'+(inline?'<p>'+escape(m.lead)+'</p><p class="hint">Choose an answer to see what you can do next.</p>':'')+'<div class="memory-options">'+m.options.map(o=>'<button type="button" class="smallbtn" data-memory="'+m.id+'" data-answer="'+o[0]+'" aria-pressed="'+(o[0]===picked?.[0])+'">'+escape(o[1])+'</button>').join("")+'</div></fieldset>';
  }
  function renderTabletop(){
    const {origin,attributes,skills,health,willpower}=sheetValues(s);
    const latePools=Object.keys(SHEET_CHECKS).map(key=>{const check=sheetCheck(s,key);return NAMES[key]+": "+(check.bonus?"+"+check.bonus+" ("+check.parts.join(" + ")+")":"no bonus");}).join(" · ");
    const dots=(label,value,total=5)=>'<div class="sheet-dots"><dt>'+escape(label)+'</dt><dd aria-label="'+value+' out of '+total+'"><span aria-hidden="true">'+'●'.repeat(value)+'○'.repeat(total-value)+'</span><span class="dot-number">'+value+'</span></dd></div>';
    const info=[["Background",origin?.[2]],["Touchstone",memoryChoice(s,"anchor")?.[2]],["Conviction",memoryChoice(s,"line")?.[2]],["Desire",memoryChoice(s,"need")?.[2]],["Ambition",memoryChoice(s,"future")?.[2]]];
    const crush=CHILDHOOD_CRUSHES[cleanCrush(s.childhoodCrush)];
    if(crush&&s.childhoodCrush!=="private")info.push(["Childhood crush",crush[0]]);
    if(s.turned)info.unshift(["Clan",clanOf(s)],["Sire",SIRE[clanOf(s)][0]],["Clan bane",SIRE[clanOf(s)][1]],["Hunger",s.hunger+"/5"],["Humanity",s.humanity+"/10"]);else info.unshift(["State","Human"]);
    return '<hr class="rule"><h3>Character sheet</h3><p class="hint">Inspired by Vampire: The Masquerade V5.</p><p class="hint">'+(backgroundLocked(s)?'Backstory locked for this playthrough. Late checks add one die for a relevant attribute rated 3+ and one for a relevant skill rated 2+.':'Backstory editable until you leave the planning scene in Chapter 8. Early checks can gain one die from a relevant background or instinct.')+'</p><p class="hint"><strong>Late-game dice:</strong> '+escape(latePools)+'</p><dl class="profile-summary">'+info.map(([k,v])=>'<div><dt>'+escape(k)+'</dt><dd>'+escape(v||"Not yet defined")+'</dd></div>').join("")+'</dl><div class="attributes">'+ATTR_GROUPS.map(([group,...keys])=>'<section><h4>'+group+'</h4><dl>'+keys.map(k=>dots(k,attributes[k])).join("")+'</dl></section>').join("")+'</div><p class="hint">Willpower '+willLeft(s)+' / '+willpower+' · Experience '+s.xp+' XP · Health capacity '+health+' (reference).</p><h4>Skills</h4>'+(Object.keys(skills).length?'<dl>'+Object.entries(skills).map(([k,v])=>dots(k,v)).join("")+'</dl>':'<p class="hint">Your skills take shape as you answer questions in the story.</p>')+
    (MEMORIES.some(m=>unlockedMemory(s,m))?'<details><summary>Review your backstory</summary><div class="sheet-memories">'+MEMORIES.filter(m=>unlockedMemory(s,m)).map(m=>memoryCard(m,false)).join("")+'</div></details>':'');
  }
  function showDecisions(){
    save();render();
    if(character.open)return;
    const next=story.querySelector("#decision");
    next?.focus({preventScroll:true});
    next?.scrollIntoView({block:"nearest"});
  }
  function setMemory(b){
    const m=MEMORIES.find(m=>m.id===b.dataset.memory);if(s.pending||!m||!unlockedMemory(s,m)||!answerMemory(s,m.id,b.dataset.answer))return;
    showDecisions();
    if(character.open){const box=character.querySelector("#tabletop-sheet");box.innerHTML=renderTabletop();box.querySelector("details").open=true;box.querySelector('button[data-memory="'+m.id+'"][aria-pressed="true"]')?.focus();}
  }
  character.addEventListener("click",ev=>{const b=ev.target.closest("button[data-memory]");if(b)setMemory(b);});
  const prose=b=>b.trim().split(/\n\s*\n/).map(x=>{
    if(x===ADA_NOTE){
      const [request,postscript]=x.split("\n");
      return '<blockquote class="till-note" aria-label="Ada’s handwritten note"><p>'+escape(request)+'</p><p>'+escape(postscript)+'</p></blockquote>';
    }
    return '<p>'+escape(x.replace(/\s*\n\s*/g," "))+'</p>';
  }).join("");
  const numbers=(label,value,total,css)=>'<div class="stat"><dt>'+label+'<span>'+value+' / '+total+'</span></dt><dd class="pips" aria-hidden="true">'+Array.from({length:total},(_,i)=>'<span class="'+(i<value?'filled '+css:'')+'"></span>').join("")+'</dd></div>';
  let returning=false,art=null;
  const chip=(name,v)=>'<span>'+escape(name)+' <strong>'+escape(v)+'</strong></span>';
  function renderRoll(r,selectable=false){
    if(!r)return "";
    return '<div class="notice" role="status"><strong>'+rollName(r)+'</strong> · '+escape(r.name)+' · '+r.successes+' / '+r.dc+' successes'+
      (r.successes<r.dc?' · '+(r.dc-r.successes)+' short':'')+
      (r.art?' · '+escape(r.art):'')+(r.pairs?' · +'+r.pairs*2+' for paired tens':'')+(r.rerolled?' · Willpower spent':'')+
      '<div class="dice" aria-label="Dice results">'+r.faces.map((f,i)=>{
        const kind=f.blood?'Hunger die':'Regular die',die='<span class="die '+(f.blood?'blood ':'')+(f.face>=6?'win ':'')+(f.changed?'changed':'')+'" title="'+kind+'" aria-label="'+kind+' '+f.face+'">'+f.face+'</span>';
        return selectable&&!f.blood?'<label class="die-pick"><input type="checkbox" data-die="'+i+'" '+(!r.ok&&f.face<6&&r.faces.slice(0,i).filter(x=>!x.blood&&x.face<6).length<3?'checked':'')+'>'+die+'</label>':die;
      }).join("")+'</div></div>';
  }
  function pendingHTML(){
    const {roll,index}=s.pending;
    return '<div class="prose"><p>'+escape(options(s)[index].label)+'</p></div>'+renderRoll(roll,true)+
      '<p class="hint">Select up to three ordinary dice to roll again. Red Hunger dice stay. You must keep the next result.</p>'+
      (roll.messy?'<p>You succeeded, but the Beast will give you away. Rerolling an ordinary ten can cost you the win.</p>':'')+
      '<div class="row"><button class="filledbtn" data-accept>Keep this result</button><button class="smallbtn" data-reroll>Reroll once · Spend 1 of '+willLeft(s)+' Willpower</button></div><p role="status" id="roll-error"></p>';
  }
  function choicesHTML(){
    const os=options(s);
    const arts=[...s.powers,"Blood Surge"].filter(a=>os.some(o=>powerFits(s,a,o)));
    let tools="";
    if(s.turned&&!s.interlude){
      const meals=mealMenu(s);
      tools='<div class="night-tools"><div class="ribbon">'+chip("Hunger",s.hunger+"/5")+chip("Humanity",s.humanity+"/10")+chip("Stains",s.stains)+chip("Exposure",s.exposure+"/5")+'</div>';
      if(s.meal)tools+='<p class="hint" role="status">'+escape(s.meal)+'</p>';
      if(meals.length)tools+='<details class="meals"><summary>Find blood · Once this chapter</summary><p class="hint">Every source has limits. Nonlethal feeding can take Hunger down to 1.</p><div class="row">'+meals.map(m=>'<button class="smallbtn" data-feed="'+m.id+'">'+escape(m.label)+'</button>').join("")+'</div></details>';
      if(s.hunger>=4)tools+='<p class="risk">Frenzy risk on a bestial failure.'+(s.hunger===5?' No voluntary Rouse checks. Waking hungry can trigger frenzy.':'')+'</p>';
      if(s.humanity<=3)tools+='<p class="risk">Humanity at risk. At zero, the Beast takes over and this story ends.</p>';
      if(arts.length)tools+='<div class="invocation"><label for="power">Use the Blood on this roll</label><select id="power"><option value="">No power</option>'+arts.map(a=>'<option '+(art===a?'selected':'')+' value="'+a+'">'+a+' · +'+BLOOD_ARTS[a][1]+' '+(NAMES[BLOOD_ARTS[a][0]]||"any")+'</option>').join("")+'</select><p class="hint">'+(art?escape(BLOOD_ARTS[art][2])+' Rouse after use. Only marked choices spend it.':'A power risks +1 Hunger. Preview its effect before choosing.')+'</p></div>';
      tools+='</div>';
    }
    if(os.some(o=>o.changes.switchboard)){
      const message=s.node==="lenore" ? "Copy the entries without a roll, or save the diversion to try to beat the lockdown. An exit you’ve mapped or unbolted adds two dice." :
        "Last chance. Beat the lockdown and secure the signed records. On a miss, Vale picks up your trail and locks the passage.";
      tools+='<div class="favour-note"><strong>Switchboard</strong> '+message+'</div>';
    }else if(s.node==="ledger"&&s.flags.switchboardUsed){
      tools+='<div class="favour-note"><strong>Switchboard</strong> Favour used to copy the entries.</div>';
    }
    return tools+'<div class="prompt">What do you do?</div><div class="choices">'+os.map((o,i)=>{
      const d=o.test?settings(s,o,art):null,reason=warBlockReason(s,o);
      const parts=d?[NAMES[o.test]+' · '+d.dice+' dice vs '+d.dc+' · '+Math.round(likelihood(d.dice,d.dc)*100)+'% before reroll',
        d.passage&&'Prepared exit +2',d.power&&art+' +'+d.power,d.prepared&&'Preparations +'+d.prepared,d.coordinated&&'Both teams ready +1',d.mandate&&'Pledge +1',d.warning&&'Driver +1',d.advantage&&'Inside help +1',
        d.evidence&&'Evidence +1',d.route&&'Route +1',d.community&&'Witnesses +1',d.gift&&'Clan +1',d.contacts&&'Contacts +1',d.influence&&'Influence +1',
        d.drive&&'Sire +1',d.support&&'Earlier work '+(d.support>0?'+1':'−1'),d.compulsion&&'Compulsion −1',
        d.practice&&(d.sheet?'Sheet +'+d.practice+' ('+d.sheet.parts.join(" + ")+')':'Backstory +1'),d.pursued&&'Pursuit +1 difficulty',d.delayed&&'Shop delay +1 difficulty',
        d.progeny&&'Unauthorized Embrace +1 difficulty',d.bane&&'Clan bane +1 difficulty',d.traces&&'Exposure +1 difficulty',d.raw+d.power>9&&'9 dice maximum']: [];
      if(o.changes.switchboard){
        const gain=Math.min(9-s.proof,o.test?2:1);
        parts.unshift(o.test?"Spend favour even on failure":"Spend favour · No roll",
          gain>0&&("+"+gain+" Proof"+(o.test?" on success":"")));
      }
      return '<button class="choice" data-choice="'+i+'"'+(reason?' disabled':'')+'><span class="key" aria-hidden="true">'+(i+1)+'</span><span><b>'+escape(o.label)+'</b>'+
        (reason?'<small>'+escape(reason)+'</small>':'')+(parts.length?'<small>'+escape(parts.filter(Boolean).join(' · '))+'</small>':'')+'</span></button>';
    }).join("")+'</div>';
  }
  function growth(){
    if(s.node==="end"||s.pending)return "";
    const study=(key,text,cost)=>'<button class="smallbtn" data-study="'+key+'"'+(s.xp<cost?' disabled':'')+'>'+escape(text)+' · '+cost+' XP</button>';
    const improve=Object.keys(NAMES).filter(k=>s[k]<6).map(k=>study(k,NAMES[k]+' +1',4));
    const powers=(CLAN_STUDIES[clanOf(s)]||[]).map(k=>'<li>'+(s.powers.includes(k)?'<strong>'+k+'</strong>':study(k,"Learn "+k,3))+'<br>'+BLOOD_ARTS[k][2]+'</li>').join("");
    return '<details class="study"><summary>Develop your character · '+s.xp+' XP</summary><p class="hint">Earn experience at chapter changes. Practice also improves a skill after 4 and 9 uses. Training spends XP immediately.</p><div class="row">'+improve.join("")+'</div>'+(powers?'<ul class="clues">'+powers+'</ul>':'')+'</details>';
  }
  function endingHTML(){
    return '<p class="notice">'+(terminal(s)?'Story ended':'Main story resolved')+' · '+s.turns+' decisions · '+(s.turned?escape(clanOf(s)):'Remained human')+'</p><div class="row">'+
    (canBeginNights(s)?'<button class="filledbtn" data-afterdark>Continue into the vampire chapters</button>':canBeginHunters(s)?'<button class="filledbtn" data-hunters>Continue into the Second Inquisition chapter</button>':canBeginWar(s)?'<button class="filledbtn" data-war>Continue into The War for Bellwick</button>':'')+
    (terminal(s)?'<button class="filledbtn" data-restart>Start another story</button>':'<button class="filledbtn" data-town="leads">Continue in Bellwick</button><button class="smallbtn" data-town="businesses">Your businesses</button>')+
    '</div><footer>Unofficial Vampire: The Masquerade fan chronicle · Original story and adapted rules</footer>';
  }
  function render(move=false){
    town.sync(s);s.townSupport=town.support();
    BellwickArt.story(sceneArt,s.node,s.ending,s.beat,town.knownCast(),s.flags.warDone?"war":s.flags.hunterDone?"hunter":s.flags.nightsDone?"nights":null,s);
    const end=s.node==="end",ending=end?bloodEnding(s):null;
    const sc=end?null:{...SCENES[s.node],...(s.interlude?bloodScene(s):warScene(s)||investigationScene(s))};
    const title=s.pending?"One more chance":end?ending[0]:sc.title;
    const ch=end?(s.flags.warDone?13:s.flags.hunterDone?12:s.flags.nightsDone?11:8):sc.ch;
    let body=end?ending[1]:sc.body;
    if(s.node==="firstDusk"&&ENDINGS[s.ending])body=joinStory(vampireTransition(s),body);
    if(s.node==="morning")body=body.replace("If you have not met her properly yet, she introduces herself and gives you the roll with more butter.",s.flags.mara||s.flags.recording?"She gives you the roll with more butter and asks if you slept.":"She introduces herself properly and gives you the roll with more butter.");
    if(end&&!terminal(s)&&!s.flags.nightsDone)body+="\n\n"+(s.turned?"You wait for the next dusk behind the pantry door. Ada leaves a chair on the other side. You hear it scrape when she sits down. For a while neither of you tries to make an ordinary conversation out of what has happened.":"When you finally stand in the sun, you feel your pulse in the place where your thumb presses the suitcase handle. Twenty-seven years ago you left without choosing to. This time you can decide when you go, and whether you come back.");
    if(s.node==="landing"&&s.flags.driverTiming)body=body.replace("The gate opens.","The gate opens. You remember what the driver said: watch the gate, not the road.");
    if(s.node==="bridge"&&s.flags.maintenancePath)body+="\n\nFrom the bridge you can see where the old footpath joins the maintenance lane. That is one way back that doesn’t depend on the barrier being open.";
    if(s.node==="public"&&s.flags.archivist)body+="\n\nThe archive volunteer is already inside. This time he puts his name on the cabinet reference and tells the investigator which copy he filed first.";
    if(s.node==="knock"&&!s.logs.some(l=>l.startsWith("Thank Nell without asking")||l.startsWith("Remember the date on the photograph")))body=body.replace("She mentions the old photograph on the inn wall before you ask. “I was there. I'll explain when we have time.”","You recognize her from the square. She notices you looking at her. “I'll explain when we have time.”");
    if(s.node==="witness"&&!s.flags.valeRefused&&!s.flags.valeOffer)body=body.replace("It is Elias Vale, the man who stood at Ada’s counter on Sunday. He dabs his mouth with a napkin. “I take it you’ve reconsidered my offer.”","He dabs his mouth with a napkin. “Elias Vale,” he says.");
    if(s.node==="mill"&&!s.flags.dayContact&&!s.flags.nightNetwork)body=body.replace("Back at the mill on Thursday evening, you find Miriam mending a tear in the window screen.","At the mill, a woman introduces herself as Miriam.").replace("She has picked Ada up from the village and June from the farm for an agreed meeting at the mill.","Ada and June are waiting beside it.");
    if(s.node==="counterplan"&&s.turned)body+="\n\nAda hands you the spare key to the shuttered storeroom. She and Mara agree to handle the daylight hours while you work after sunset. You will need to decide how to run the shop together.";
    if(s.node==="counterplan"&&s.flags.appointment)body+="\n\nYou take Beth’s copy from the folder. The office reference matches the one on Ada’s notice. June asks you to leave Beth’s address out of the evidence packet.";
    if(s.node==="counterplan"&&s.flags.bethTrust)body+="\n\nYou leave Beth a message at the number she gave you. She calls back to ask whether her neighbors can meet June without going through the council.";
    if(s.node==="public"&&s.flags.investigatorReady)body+="\n\nThe investigator has already prepared a blank case file from Mara’s call. She asks you to confirm the dates and which witnesses want to be contacted.";
    if(s.node==="cross"&&s.flags.shopNetwork)body+="\n\nNell arrives with two people who phoned the shop. She introduces them to June and goes back for another passenger.";
    if(s.node==="knock"&&s.flags.photo)body=body.replace("before you ask.", "before you ask. The ring on the hand holding her hat has the same dark stone.");
    if(s.node==="cross"&&s.flags.valeTrail)body=body.replace("Then June says,", "The man holding the order tells Mara where he saw her leave the mill. Neither of you needs him to explain how he knew to look.\n\nThen June says,");
    if(s.node==="cross"&&s.flags.serviceClear&&!s.flags.valeTrail)body=body.replace("Then June says,", "The men at the gate keep asking which way you came. The worker who opened the service gate didn’t make the report Vale was counting on.\n\nThen June says,");
    if(s.node==="cross"&&s.flags.recording)body+="\n\nMara pats her coat. She made sure one copy of Ada’s voice stayed behind in town. Whatever goes missing from here, it won’t be the only copy.";
    if(!s.interlude&&s.townSupport.delayedChecks?.includes(s.node)){
      const detail={
        landing:"The water has covered another step. The yellow paint shows through, but you can’t see where the stone ends.",
        lockdown:"From the far end of the corridor comes the rattle of a chain being pulled through a handle.",
        gatehouse:"A watchman steps out of the hut. He has his pencil ready against the page.",
        cross:"Lewis covers the mouthpiece. “One driver short. His wife came for him an hour ago.”",
        public:"The courier’s tray is empty. Your copy will have to go through the front desk.",
        court:"The clerk holds out a hand for the copy the courier was due to bring.",
        escape:"The courier’s bicycle has gone from the rail. The envelope is still in your coat.",
        darkNetwork:"A woman recognizes a coat on the opposite pavement. The man in it walked behind her all the way home.",
        darkCourt:"June points to a signature in the visitors’ book. The same man followed one of the witnesses home.",
        hunterDepot:"Across the top margin of the register someone has pencilled the date the county took its copy.",
        hunterInn:"The man outside turns a page. June recognizes the ruled columns of the register.",
        warDeployment:"Two pale tracks run through the mud where the first convoy stood."
      }[s.node];
      if(detail)body=joinStory(body,detail);
    }
    const name=s.profile.name;
    if(s.node===AWAKENING[clanOf(s)])body=awakeningText(s.node,name);
    if(name&&s.node==="house")body=body.replace("your name on the front",()=>`“${name}” on the front`);
    if(name&&s.node==="letter")body=body.replace(/^My dear,/,()=>`My dear ${name},`);
    if(name&&s.node==="ada")body=body.replace("I should have told you years ago,",()=>`I should have told you years ago, ${name},`);
    if(s.node==="square")body+="\n\nThe plinth by the pump is still chipped where the three of you used to sit after school. Elin always brought something to share and pretended she’d bought too much. Jamie could make you laugh in the middle of a row and knew exactly when he shouldn’t try. You’d spent so much time with the two of them that summer that Ada had started setting out three glasses without asking.";
    const consequence=s.interlude||s.flags.warDone||s.flags.lostSelf?"":warFiction(s)||hunterFiction(s)||progenyConsequence(s)||nightFiction(s);
    if(consequence)body=s.node==="warAfter"?joinStory(consequence,body):joinStory(body,consequence);
    if(s.node==="firstDusk")body=joinStory(body,nightFiction(s));
    if(end&&(!s.turned||s.flags.warDone))body=joinStory(body,legacyOfChoices(s));
    const crush=s.beat?.from==="square"?CHILDHOOD_CRUSHES[cleanCrush(s.childhoodCrush)]:null;
    const payoff=s.flags.lostSelf?"":warPayoff(s)||joinStory(storyPayoff(s),investigationPayoff(s));
    const roll=renderRoll(s.roll);
    const prep=s.node==="warPrep"?'<div class="notice"><strong>Agreements '+warAssets(s).length+' / 2 · '+fmt(s.townSupport.cash)+' available</strong><p>'+escape(warPrepHint(s))+'</p></div>':'';
    const prompt=unansweredPrompt();
    const question=end||s.interlude?null:MEMORIES.find(m=>m.node===s.node);
    // A pre-update restart can leave a town ledger even at the opening scene.
    restart.hidden=!s.turns&&!s.pending&&!s.townSupport.hasTownProgress&&Object.keys(s.background).length===0;
    const storyText='<div class="prose">'+prose(joinStory(crush?.[1],payoff,s.echo,body))+'</div>';
    const recap=returning&&!end?'<details class="recap"><summary>Reread this scene</summary>'+roll+storyText+'</details>':roll+storyText;
    const events=s.events?.length?'<p class="effects">'+escape(s.events.join(" · "))+'</p>':"";
    const lock=s.node===LOCK_SCENE&&!backgroundLocked(s)?'<div class="notice"><strong>Last chance to revise your backstory</strong><p>Leaving this scene locks your answers. Your sheet will count toward late checks.</p><button class="smallbtn" type="button" data-review-background>Review your backstory</button></div>':"";
    const time=BellwickSun.story(s);
    const head='<div class="scene-meta" id="scene-time"><span class="scene-label">'+(end?'AFTERMATH':escape(sc.when))+'</span>'+BellwickSun.badge(time)+'</div>'+
      '<p class="eyebrow">CHAPTER '+(ch+1)+' / '+escape(CHAPTERS[ch])+'</p><h1 id="scene-title" tabindex="-1" aria-describedby="scene-time">'+escape(title)+'</h1>';
    const decisions=prompt||s.pending?"":end?endingHTML():lock+
      '<div id="decision" role="group" aria-label="Story choices" tabindex="-1">'+choicesHTML()+'</div>'+growth();
    story.innerHTML=head+(s.pending?pendingHTML():recap+events+storyIdentity(prompt)+prep+(question?memoryCard(question,true):"")+decisions);
    if(s.pending||prompt)document.querySelector("#view-nav").hidden=true;
    else if(!end&&s.beat?.from==="shopfront")story.insertAdjacentHTML("beforeend",'<div class="story-open-town"><p>Jo can run the shop while you follow Ada’s trail. You can also buy other businesses in town.</p><div class="row"><button class="filledbtn" data-town="businesses">Appoint a manager or buy premises</button><button class="smallbtn" data-town="inventory">Count the shelves</button><button class="smallbtn" data-town="shop">Open Ada’s ledger</button></div></div>');
    else if(!end&&canTown(s))story.insertAdjacentHTML('beforeend','<div class="story-open-town"><div class="row"><button class="smallbtn" data-town="town">Explore Bellwick</button><button class="smallbtn" data-town="businesses">Your businesses</button><button class="smallbtn" data-town="leads">Check your leads</button></div></div>');
    const clues=Object.keys(CLUES).filter(k=>s.flags[k]).map(k=>'<li>'+CLUES[k]+'</li>').join("");
    sheet.innerHTML='<p class="eyebrow">FIELD NOTES</p><h2 class="profile-name">'+escape(s.profile.name||"Bellwick")+'</h2><ol class="progress" aria-label="Chapter '+(ch+1)+' of '+CHAPTERS.length+'">'+CHAPTERS.map((_,i)=>'<li class="'+(i===ch?'current':i<ch?'done':'')+'"></li>').join("")+'</ol><div class="scene-label">'+(s.turned?escape(clanOf(s).toUpperCase())+' · FLEDGLING':'HUMAN')+'</div><dl>'+numbers("Observation",s.notice,6,"human")+numbers("Rapport",s.ties,6,"human")+numbers("Resolve",s.resolve,6,"expose")+(s.turned?numbers("Hunger",s.hunger,5,"")+numbers("Humanity",s.humanity,10,"human"):"")+'</dl>'+
    '<div class="ribbon">'+chip("Willpower",willLeft(s)+"/"+sheetValues(s).willpower)+chip("XP",s.xp)+(ch<9?chip("Proof",s.proof+"/9"):"")+'</div>'+
    (s.turned?'<div class="ribbon">'+chip("Camarilla",s.courtFavor)+chip("Anarchs",s.freeFavor)+chip("Sire",s.sireTrust+"/3")+chip("Exposure",s.exposure+"/5")+chip("Stains",s.stains)+'</div><p class="hint">'+escape(s.powers.join(" · "))+'</p>':'')+
    (s.townSupport.timePressure&&!terminal(s)?'<p class="hint">'+escape(s.townSupport.timePressure)+'</p>':'')+
    (s.flags.valeTrail&&!s.flags.valeCountered&&ch<=8?'<p class="risk">Vale has someone following you.</p>':'')+
    (ch<9&&s.proof?'<p class="hint">'+(s.proof>=6?'Evidence secured · +1 die at the verdict':'Collect 6 proof for an extra die at the verdict.')+'</p>':'')+
    (canTown(s)&&!terminal(s)?'<hr class="rule"><details><summary>Businesses · '+s.townSupport.businessCount+' owned</summary><p class="hint">'+s.townSupport.managedCount+' managed · '+fmt(s.townSupport.cash)+' available</p>'+(s.townSupport.managerReport?'<p class="hint">'+escape(s.townSupport.managerReport)+'</p>':'')+'</details>':'')+
    (s.turned&&ch>=7?'<details><summary>Remember your Embrace</summary><details><summary>Why '+SIRE[clanOf(s)][0].split(" ")[0]+' chose you</summary>'+prose(sireMotive(s))+'</details><div class="prose">'+prose(embraceMemory(s))+'</div></details>':'')+
    (ch>=5?'<details><summary>Who hears the evidence?</summary><p class="hint"><strong>County investigator</strong> · The human official who can investigate the disappearances and confinement.</p><p class="hint"><strong>Camarilla</strong> · Prince Beatrice Hales presides over the vampire court. She grants hunting rights. Her Sheriff enforces her laws.</p></details>':'')+
    (clues?'<hr class="rule"><h3>Collected clues</h3><ul class="clues">'+clues+'</ul>':'')+(s.logs.length?'<hr class="rule"><details><summary>Journal · '+s.turns+'</summary><ol class="journal">'+s.logs.map(x=>'<li>'+escape(x)+'</li>').join("")+'</ol></details>':'<p class="intro">You haven’t been back in twenty-seven years.</p>')+
    '<p class="save">'+(local?'Saves in this browser':'Browser storage unavailable')+'</p>';
    if(move){document.querySelector("#scene-title").focus({preventScroll:true});sceneArt.scrollIntoView({block:"start"});}
  }
  function commitChoice(i,roll=null){
    const o=options(s)[i];
    if(!o)return;
    const n=advance(s,i,Math.random,roll);
    if(n===s||o.changes.warCost&&!town.fundWar(o.changes.warCost))return;
    s=n;art=null;returning=false;save();render(true);
  }
  function select(i,confirmed=false){
    if(s.pending||unansweredPrompt())return;
    const o=options(s)[i];if(!o||warBlocked(s,o))return;
    if(s.node===LOCK_SCENE&&!backgroundLocked(s)&&!confirmed){
      pendingChoice=i;lockDialog.showModal();return;
    }
    const roll=o.test?rollChoice(s,o,Math.random,art):null;
    if(roll&&canReroll(s,roll)){
      s.pending={index:i,roll};save();render(true);return;
    }
    commitChoice(i,roll);
  }
  lockDialog.addEventListener("close",()=>{
    const choice=pendingChoice;pendingChoice=null;
    if(lockDialog.returnValue==="lock"&&choice!==null)select(choice,true);
    lockDialog.returnValue="";
  });
  story.addEventListener("click",ev=>{const b=ev.target.closest("button");if(!b)return;if(b.hasAttribute("data-restart")||b.hasAttribute("data-new")){restartGame();return;}
    if(s.pending){
      const {index,roll}=s.pending;
      if(b.hasAttribute("data-accept"))commitChoice(index,roll);
      if(b.hasAttribute("data-reroll")){
        const selected=[...story.querySelectorAll("input[data-die]:checked")].map(e=>Number(e.dataset.die));
        const r=reroll(s,roll,selected);
        if(r===roll){story.querySelector("#roll-error").textContent="Select one to three ordinary dice.";return;}
        commitChoice(index,r);
      }
      return;
    }
    if(b.dataset.name){keepStoryIdentity("name",b.dataset.name);return;}
    if(b.hasAttribute("data-skip-name")&&unansweredPrompt()==="name"){s.flags.unnamed=true;showDecisions();return;}
    if(b.dataset.memory){setMemory(b);return;}
    if(b.dataset.crush&&unansweredPrompt()==="crush"&&answerCrush(s,b.dataset.crush)){showDecisions();return;}
    if(unansweredPrompt())return;
    if(b.dataset.study){
      if(training(s,b.dataset.study)){
        save();render();const detail=story.querySelector(".study");detail.open=true;detail.querySelector("summary").focus({preventScroll:true});
      }
      return;
    }
    if(b.dataset.feed){
      if(feed(s,b.dataset.feed)){save();render();story.querySelector(".night-tools").scrollIntoView({block:"center"});}
      return;
    }
    if(b.hasAttribute("data-war")||b.hasAttribute("data-hunters")||b.hasAttribute("data-afterdark")){returning=false;art=null;}
    if(b.hasAttribute("data-war")){s=beginWar(s);save();render(true);return;}if(b.hasAttribute("data-hunters")){s=beginHunters(s);save();render(true);return;}if(b.hasAttribute("data-afterdark")){s=beginNights(s);save();render(true);return;}if(b.hasAttribute("data-review-background")){openCharacter(true);return;}if(b.hasAttribute("data-town")){town.show(b.dataset.town);}else if(b.hasAttribute("data-choice")){select(Number(b.dataset.choice));}});
  story.addEventListener("change",ev=>{
    if(ev.target.id==="power"){
      art=ev.target.value||null;
      story.querySelector("#decision").innerHTML=choicesHTML();
      story.querySelector("#power")?.focus({preventScroll:true});return;
    }
    if(ev.target.id!=="story-orientation")return;
    const input=ev.target.form.elements.namedItem("orientation-custom");
    input.disabled=ev.target.value!==CUSTOM_IDENTITY;input.parentElement.hidden=input.disabled;
  });
  function keepStoryIdentity(field,value){
    const allowed=field==="name"&&s.node==="house"||field==="orientation"&&s.node==="return1";
    if(!allowed||s.profile[field])return;
    const next=cleanProfile({...s.profile,[field]:value});
    if(!next[field])return;
    s.profile=next;showDecisions();
  }
  story.addEventListener("submit",ev=>{
    const form=ev.target,field=form.dataset.profileField;
    if(!field)return;
    ev.preventDefault();
    const data=new FormData(form);
    keepStoryIdentity(field,field==="orientation"&&data.get(field)===CUSTOM_IDENTITY?data.get(field+"-custom"):data.get(field));
  });
  function restartGame(){
    const start=initialTown();
    if(!confirm("Restart the game? This clears your story, backstory answers and all town progress, including purchased businesses. You’ll start on day 1 with "+fmt(start.cash)+" and only Ada’s shop. Your character’s name, gender and orientation will stay."))return;
    s=restartStory(s);
    pendingChoice=null;art=null;returning=false;
    storyLayout.hidden=false;
    save();render(true);
  }
  restart.addEventListener("click",restartGame);
  document.querySelector("#rules").addEventListener("click",()=>help.showModal());
  document.addEventListener("keydown",ev=>{if(document.querySelector("#bellwick").hidden||storyLayout.hidden||help.open||character.open||lockDialog.open||ev.target?.closest?.("input,select,textarea,[contenteditable]")||ev.repeat||ev.altKey||ev.ctrlKey||ev.metaKey||!/^[1-9]$/.test(ev.key))return;select(Number(ev.key)-1);});
  render();
}
