"use strict";
const KEY="midnight-ledger-fenmere-v2";
const NAMES={notice:"Observation",ties:"Rapport",resolve:"Resolve"};
const CLUES={chalk:"Chalk marks at the bridge",photo:"The inn photograph",recording:"Ada’s cassette recording",parcel:"The two land grants",register:"St. Orison’s register",watermap:"The ferry tender’s drawing",tom:"Tom Rell’s name",copied:"Copied ledger entries",redacted:"Addresses shielded",copies:"Distributed copies",exit:"A second route out",warned:"Households warned"};
const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
const MEMORIES=[{"id":"past","node":"letter","ch":0,"title":"What did you do after you left Bellwick?","lead":"The paper smells faintly of the drawer Ada kept the good pens in. She has twenty-seven years to catch up on. If she came through the kitchen door right now, where would you start?","options":[["medic","I worked nights on an ambulance.","Paramedic",["Composure","Wits","Stamina","Resolve","Dexterity","Insight"],["Medicine","Awareness","Athletics"],"notice","You learned to notice the small thing everyone else had stopped looking at."],["organizer","I organized tenants when the rents went up.","Tenant organizer",["Charisma","Resolve","Manipulation","Composure","Wits","Dexterity"],["Persuasion","Politics","Insight"],"ties","You learned that the first person to open a door is rarely the bravest, just the least alone."],["repairer","I made a living fixing things people couldn’t replace.","Repair technician",["Dexterity","Intelligence","Wits","Stamina","Composure","Resolve"],["Craft","Technology","Investigation"],"notice","A device tells you where it broke if you can stop trying to make it work for a minute."],["driver","I drove freight. I knew the roads better than the towns.","Freight driver",["Resolve","Stamina","Wits","Dexterity","Composure","Strength"],["Drive","Survival","Awareness"],"resolve","You learned to finish a difficult journey without pretending the road was safe."]]},{"id":"anchor","node":"cafe","ch":1,"title":"Whose call would you still answer at three in the morning?","lead":"The waitress sets the phone back in its cradle. You catch yourself looking at the coiled cord. There is one person you would put the whole afternoon down for.","options":[["ruth","Ruth, the neighbor who kept a light on for me.","Ruth · a neighbor who made room for you"],["ellie","Ellie, the friend who helped me start over.","Ellie · a friend from the years away"],["sam","Sam, the sibling I still owe a long conversation.","Sam · a sibling you never quite lost"],["noor","Noor, my old coworker who always told me the truth.","Noor · a former coworker who knows you well"]]},{"id":"instinct","node":"supper","ch":2,"title":"What has experience taught you to do when a room goes quiet?","lead":"The serving spoon strikes the dish and then everyone can hear the clock. You have been in rooms like this before. What did you learn to do in the silence?","options":[["listen","Listen for what nobody has said yet.","Insight","ties"],["look","Look for the detail that doesn’t fit.","Investigation","notice"],["steady","Stay put when everyone else wants to move.","Awareness","resolve"],["way","Work out another way out without making a show of it.","Survival","resolve"]]},{"id":"line","node":"ada","ch":3,"title":"What line won’t you cross, even now?","lead":"Ada is waiting for you to finish thinking. There is a question you cannot answer by finding more evidence. What would you refuse to do even if it made the rest of the night easier?","options":[["abandon","I don’t leave people behind.","Never leave someone to face danger alone."],["trade","I won’t trade someone else’s safety for mine.","Never buy safety with someone else’s life."],["record","I won’t erase someone’s story to make mine easier.","Never erase a person to protect a tidy story."],["choice","I don’t get to decide what someone else can live with.","Never take away someone’s right to choose."]]},{"id":"need","node":"gatehouse","ch":3,"title":"What do you need before this night is over?","lead":"At the gate you stop thinking in weeks or years. You think about what you need to be able to say to yourself when it’s light again.","options":[["ada","Know that Ada is safe.","Get Ada to safety."],["names","Get the missing people’s names into the open.","Make sure the missing are named."],["way","Keep a way out open for whoever comes next.","Keep a way out open."]]},{"id":"future","node":"plan","ch":4,"title":"If you get another year, what will you do with it?","lead":"There is room on the back of the paper for a year you might not get. You can picture one thing worth doing with it.","options":[["root","Make Bellwick somewhere people can afford to stay.","Put down roots and make the town livable."],["truth","Find out who else was written out of the record.","Recover the stories the town lost."],["home","Make a home I don’t have to earn by being useful.","Build a home on your own terms."]]}];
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
const STORY_INTRODUCTIONS={
  road:["lewis"],street:["mara"],inn:["nell"],repair:["mara"],morning:["mara"],
  church:["colm"],cafe:[],shopday:["beth"],valevisit:["vale"],refuge:["miriam"],supper:["nell","lewis","mara"],knock:["lenore"],
  witness:["vale","june"],mill:["miriam"],underwell:["ruth"],underterms:["ruth"],trapwake:["silas","ruth"],firstDusk:["ruth"]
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
function init(){return {profile:cleanProfile(),background:{},childhoodCrush:"",backgroundLocked:false,knownPeople:["ada"],node:"start",notice:2,ties:2,resolve:2,proof:0,pressure:0,turned:false,clan:null,hunger:0,humanity:5,visits:[],flags:{},logs:[],roll:null,turns:0,ending:null};}
function restartStory(s){return {...init(),profile:cleanProfile(s.profile)};}
function options(s){return SCENES[s.node]?.options.filter(({changes:c})=>(!c.unvisited||!s.visits.includes(c.visit))&&(!c.minVisits||s.visits.length>=c.minVisits)&&(!c.warAsset||!warAssets(s).includes(c.warAsset)))||[];}
function progenyConsequence(s){
  const clan=clanOf(s);
  if(!clan||s.flags.nightsDone)return "";
  if(s.node==="court")return "The officer asks who sired you. "+(clan==="Brujah"?"Miriam gives her own name. The officer asks for the Prince’s leave in writing, and Miriam says there wasn’t any.":clan==="Nosferatu"?"You name Ruth. There is no permission on file. The officer asks how long Ruth has been working under the mill. You don’t answer.":"You tell her Silas Venn turned you against your will. The officer marks his name, then yours. The Prince’s law doesn’t distinguish your consent from his permission.")+" A second clerk opens a fresh sheet. Vale’s hearing will go ahead, but it won’t clear the charge against you.";
  if((s.node==="end"||s.node==="firstDusk")&&s.ending==="truce")return "The officer writes a short reprieve covering the mill while the next hearing is arranged. It comes on a different sheet from Vale’s suspension. Neither word of it recognizes you as one of the Prince’s Kindred.";
  if(s.node==="end"||s.node==="firstDusk")return "Ada asks where she can leave a note without leading somebody to your door. The Sheriff’s office hasn’t cleared the Embrace. You agree to wait for the word from the mill before you bet a daylight address on their silence.";
  return "";
}
function canBeginNights(s){return s.node==="end"&&s.turned&&!s.flags.nightsDone;}
function beginNights(s){return canBeginNights(s)?{...s,node:"firstDusk",roll:null,beat:null}:s;}
function canBeginHunters(s){return s.node==="end"&&s.turned&&!!s.flags.nightsDone&&!s.flags.hunterDone;}
function beginHunters(s){return canBeginHunters(s)?{...s,node:"hunterLetter",roll:null,beat:null}:s;}
const WAR_ASSETS={
  security:["Private security",["road"],"The firm keeps the evacuation open without ever seeing the Kindred sleepers. Its contract expires at dawn."],
  ghouls:["Ghoul company",["road","mill"],"The ghoul company kept working after the other Kindred withdrew. In the shop doorway one of them asks if you’ll still give him vitae now that you don’t need him."],
  szlachta:["Anca’s szlachta",["mill"],"Anca kept her szlachta inside the mill, out of sight of mortal witnesses. He wants a name on a room of his own, not a place on the next muster."],
  allies:["Valley allies",["mill","court"],"Your allies send back the signed pact. They’ve left your name on it so there’ll be no question who to ask for when their own homes need help."]
};
function warAssets(s){return Array.isArray(s.flags.warAssets)?[...new Set(s.flags.warAssets.filter(x=>Object.hasOwn(WAR_ASSETS,x)))]:[];}
function canBeginWar(s){return s.node==="end"&&s.turned&&!!s.flags.hunterDone&&!s.flags.warDone;}
function beginWar(s){return canBeginWar(s)?{...s,node:"warCouncil",roll:null,beat:null}:s;}
function warBlocked(s,o){return Number.isFinite(s.townSupport?.cash)&&!!o.changes.warCost&&s.townSupport.cash<o.changes.warCost;}
function warFiction(s){
  if(s.node==="warPrep"&&warAssets(s).length)return "One night has gone. Ada puts the first agreement in an envelope. You can make one more commitment.";
  if(s.node==="warDeployment")return "You look at the agreements laid out in front of you: "+warAssets(s).map(x=>WAR_ASSETS[x][0]).join(" and ")+". Others have made their own arrangements. These are the people you can ask for help.";
  if(s.node==="warAfter"){
    const aim=s.flags.warAim, held=s.flags.warHeld;
    const outcome=({
      road:[ "The last group crosses the bridge before anyone can make its passage conditional. The mill has to be cleared, but the rival never gets the people she asked for.", "The crossing stays open long enough for the families, not for their belongings. The rival claims the empty mill for the night. June writes the names of people who still need somewhere to go."],
      mill:[ "You keep the mill and the people inside it. The rival leaves without the prisoners she asked for. She doesn’t sign anything that says she’ll stay away.", "The people who can walk carry the others into the dry shed. You lose the mill, but not the sleepers. The rival finds their empty rooms and no agreement."],
      court:[ "Witnesses from three parts of the valley sign a temporary compact. The rival leaves without the mill. Neither side gets a permanent claim to the refugees.", "The rival walks out of the hearing before she can be made to agree. Your witnesses arrange safe passage anyway. Hales says the court will have to try again."]
    })[aim];
    const matched=warAssets(s).filter(id=>WAR_ASSETS[id][1].includes(aim));
    const other=warAssets(s).filter(id=>!matched.includes(id));
    const unused={security:"The firm spent its contract keeping the depot open, even though you weren’t at the bridge.",ghouls:"The ghouls looked after the displaced at the inn. They still need you to answer for the promise you made.",szlachta:"Anca kept her ward and the sleepers out of sight at the mill. He asks for a room where he can put his own name on the door.",allies:"The valley pact gave the displaced somewhere to go after tonight. Your name is still on the copy your allies take home."};
    return [outcome?.[held?0:1],...matched.map(id=>WAR_ASSETS[id][2]),...other.map(id=>unused[id])].filter(Boolean).join(" ");
  }
  if(s.node==="end"&&s.flags.warDone)return s.flags.warDone==="rebuild"?"You come back to the shop the next night with an ordinary screwdriver. Ada asks if you’re going to start with the lock or the hinge. You ask her to show you what sticks.":"Your key stays with Ada. The addresses you take with you are the ones people said you could keep. You owe more than a goodbye now, and you know whom to ring first.";
  return "";
}
function hunterFiction(s){
  if(s.node==="hunterLetter"){
    const home=s.flags.nightsDone==="leave"?"You came back to the shop for the promised call. Ada says she hasn't written down where you moved.":"You were meant to be at the shop until closing. Ada leaves the spare key beside the till.";
    const source=s.ending==="daylight"?"The case you helped open gave the reviewer a place to start.":s.flags.bindingTerms?"The names in the court’s agreement never left the hearing. The reviewer started with public registration papers for Vale’s trust.":"The reviewer started with public registration papers for Vale’s trust. He never needed to see the ledger.";
    return home+" "+source;
  }
  if(s.node==="hunterDawn"){
    if(s.flags.reviewContained)return "The investigator confirms that the local file is still open, but the reviewer can no longer draw copies from it. June keeps her appointment next week.";
    if(s.flags.reviewAppealed)return "The investigator kept the case, but the reviewer got a list of properties before she could stop the transfer. She'll tell each household herself. June asks you not to use the old refuge until she calls again.";
    if(s.flags.testimonyTransferred)return "The receiving office has signed for the sealed testimony. The local interviews are on hold, but nobody has to give their account a second time.";
    if(s.flags.transferDelayed)return "The far office refused custody without a supervisor’s signature. The testimony is still sealed, but June has lost her hearing date. She asks you to ring in a week, so she won’t have to be the one who remembers.";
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
  if(s.node==="darkNetwork"&&c==="Brujah")return "You can feel what Miriam meant about mistaking certainty for strength. Used carefully, that force might get the room to listen before the loudest man decides who can speak.";
  if(s.node==="nightFinish"){
    if(s.flags.bindingTerms)return "June sets her copy of the protective terms on Ada’s counter. Your own reprieve is temporary, but the Sheriff’s office has to record a breach of those terms.";
    if(s.flags.limitedTerms)return "June kept her statement. The officer would only promise one night’s passage, so Ruth has found a covered room up the river until the court answers again.";
    if(s.flags.networkSafe)return "The last witness has gone home by the back stair. Three households have asked June to keep the line open. Nobody signed the court’s blank sheet.";
    if(s.flags.networkTracked)return "The watcher saw which door the witnesses used. June has moved the meeting across the river and will call each person herself.";
  }
  if(s.node==="end"&&s.flags.nightsDone)return s.flags.nightsDone==="stay"?"You take the night shift. At midnight the phone rings once, then twice. The caller asks if this is still the shop. You look at Ada’s coat on its own hook and say that it is.":"Ada keeps a key. At the new refuge you dial her number before you unpack. No one can order you to make that call, and no one says you have to stop making it.";
  return "";
}
function settings(s,o){
  const final=!!o.changes.ending;
  const evidence=final&&(s.proof>=3||s.townSupport?.proof||s.flags.investigatorReady&&s.node==="public")?1:0;
  const route=final&&s.node==="escape"&&(s.flags.exit||s.flags.rope||s.flags.maintenancePath||s.flags.nightNetwork||s.townSupport?.road)?1:0;
  const warning=s.node==="landing"&&o.test==="notice"&&s.flags.driverTiming?1:0;
  const community=final&&(s.flags.warned||s.flags.june||s.flags.shopNetwork||s.flags.dayContact||s.townSupport?.community)&&o.test==="ties"?1:0;
  const discipline=final&&clanOf(s)==="Brujah"&&o.test==="resolve"?1:0;
  const locked=backgroundLocked(s), sheet=locked?sheetCheck(s,o.test):null;
  const pursued=(s.node==="cross"||final)&&s.flags.valeTrail&&!s.flags.valeCountered;
  const advantage=s.node==="gatehouse"&&((o.test==="ties"&&s.flags.porterHelps)||(o.test==="notice"&&s.flags.valeDistracted))?1:0;
  const progeny=final&&s.node==="court"&&s.turned;
  const clan=clanOf(s);
  const night=SCENES[s.node]?.ch>=9;
  const gift=s.node==="darkNetwork"&&((clan==="Nosferatu"&&o.test==="notice")||(clan==="Brujah"&&o.test==="resolve"));
  const bane=night&&((clan==="Tzimisce"&&s.flags.hiddenHaven)||(clan==="Nosferatu"&&s.node==="darkCourt"&&o.test==="ties")||(clan==="Brujah"&&s.hunger>=4&&s.node==="darkCourt"));
  const prepared=o.changes.warAim?warAssets(s).filter(id=>WAR_ASSETS[id][1].includes(o.changes.warAim)).length:0;
  const mandate=o.changes.warAim==="court"&&s.flags.warCharter||o.changes.warAim==="road"&&s.flags.warCompact?1:0;
  const dc=((final||s.node==="darkCourt"||s.node==="darkNetwork"||s.node==="warDeployment")?3:2)+(pursued?1:0)+(progeny?1:0)+(bane?1:0);
  return {dice:clamp(s[o.test]+(sheet?.bonus??backgroundBonus(s,o.test))+evidence+route+community+discipline+warning+advantage+prepared+mandate+(gift?1:0),s.node==="cross"?dc:2,locked?11:8),dc,sheet,warning,advantage,pursued,progeny,gift,bane,prepared,mandate};
}
function advance(s,index,rng=Math.random){
  const o=options(s)[index];if(!o||warBlocked(s,o))return s;
  const n=JSON.parse(JSON.stringify(s)), c=o.changes;
  n.turns++;n.roll=null;
  if(o.test){
    const {dice,dc}=settings(s,o), faces=[];
    for(let i=0;i<dice;i++){const face=Math.floor(rng()*10)+1;faces.push({face,blood:s.turned&&i<s.hunger});}
    const successes=faces.filter(x=>x.face>=6).length, ok=successes>=dc;
    const beast=s.turned&&!ok&&faces.some(x=>x.blood&&x.face===1);
    n.roll={name:NAMES[o.test],faces,successes,dc,ok,beast};
    if(!ok)n.pressure++;
    if(beast)n.humanity=clamp(n.humanity-1,0,6);
    if(s.turned)n.hunger=clamp(n.hunger+1,1,5);
  }
  for(const k of ["notice","ties","resolve","proof","humanity"])if(c[k])n[k]=clamp(n[k]+c[k],0,k==="proof"?9:6);
  if(c.visit&&!n.visits.includes(c.visit))n.visits.push(c.visit);
  if(c.flag)n.flags[c.flag]=true;
  const outcomeFlag=n.roll?(n.roll.ok?c.onPass:c.onFail):null;
  if(outcomeFlag)n.flags[outcomeFlag]=true;
  const turn=c.turn||(n.roll?.ok===false?c.failTurn:null);
  if(turn){n.turned=true;n.clan=turn===true?"Brujah":turn;n.hunger=2;}
  if(n.turned&&(c.hunger||n.roll?.ok&&c.passHunger))n.hunger=clamp(n.hunger+(c.hunger||0)+(n.roll?.ok?c.passHunger||0:0),1,5);
  if(c.nightsDone)n.flags.nightsDone=c.nightsDone;
  if(c.hunterDone)n.flags.hunterDone=c.hunterDone;
  if(c.warAsset)n.flags.warAssets=[...warAssets(s),c.warAsset];
  if(c.warAim)n.flags.warAim=c.warAim;
  if(c.warDone)n.flags.warDone=c.warDone;
  if(s.node==="trap"&&n.turned&&!s.turned)n.knownPeople=[...storyNames(s),"silas","ruth"];
  if(c.ending){
    n.ending=n.roll&&!n.roll.ok?c.failEnding:c.ending;
  }
  n.knownPeople=[...new Set([...storyNames(n),...(STORY_INTRODUCTIONS[s.node]||[])])];
  n.beat={from:s.node,index:SCENES[s.node].options.indexOf(o),ok:n.roll?.ok??null};
  n.node=s.turned&&c.warAsset&&warAssets(n).length<2?"warPrep":c.ending&&n.turned?"firstDusk":n.roll?.ok===false&&c.failTo?c.failTo:o.to;
  n.backgroundLocked=backgroundLocked(s)||s.node===LOCK_SCENE;
  n.logs.unshift(o.label+(n.roll?(n.roll.ok?" · Passed check":n.roll.beast?" · Bestial failure":" · Complication"):""));
  return n;
}
function restore(){try{const x=JSON.parse(localStorage.getItem(KEY));if(!x||!Array.isArray(x.visits)||!Array.isArray(x.logs)||!x.flags||!Number.isInteger(x.turns))return null;if(!Object.hasOwn(SCENES,x.node)&&(x.node!=="end"||!Object.hasOwn(ENDINGS,x.ending)))return null;x.clan=clanOf(x);x.profile=cleanProfile(x.profile);x.background=cleanBackground(x.background);x.childhoodCrush=cleanCrush(x.childhoodCrush);x.backgroundLocked=backgroundLocked(x);x.knownPeople=storyNames(x);return x;}catch{return null;}}
function boot(){
  const story=document.querySelector("#story"), sheet=document.querySelector("#sheet"), restart=document.querySelector("#restart"), help=document.querySelector("#help");
  const restored=restore(), character=document.querySelector("#character-dialog"), profileForm=document.querySelector("#character-form"), edit=document.querySelector("#edit-character"), skip=document.querySelector("#skip-character");
  let s=restored||init(),local=true,pendingChoice=null;
  const lockDialog=document.querySelector("#lock-dialog");
  const sceneArt=document.querySelector("#scene-art"), storyLayout=document.querySelector("#story-layout"), town=createTownUI({getStory:()=>s,sceneArt,onStory:(hide)=>{storyLayout.hidden=!!hide;if(!hide)render();},shell:document.querySelector("#town-shell"),nav:document.querySelector("#view-nav")});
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
  function storyIdentity(){
    if(s.node==="house"&&!s.profile.name){
      return '<form class="story-identity" data-profile-field="name"><label for="story-name">What name did Ada write on the envelope?</label><div class="row"><input id="story-name" name="name" maxlength="60" autocomplete="off" placeholder="Your character’s name"><button class="smallbtn" type="submit">Keep this name</button></div><p class="hint">You can leave it unnamed and keep reading.</p></form>';
    }
    if(s.node==="square"){
      return '<fieldset class="memory-card"><legend>Who did you have a crush on back then?</legend><div class="memory-options">'+Object.entries(CHILDHOOD_CRUSHES).map(([id,[label]])=>'<button type="button" class="smallbtn" data-crush="'+id+'" aria-pressed="'+(s.childhoodCrush===id)+'">'+label+'</button>').join("")+'</div></fieldset>';
    }
    if(s.node==="return1"&&!s.profile.orientation){
      const options=profileForm.elements.namedItem("orientation").innerHTML;
      return '<details class="story-identity"><summary>Put that part of yourself into words, if you want</summary><form data-profile-field="orientation"><label for="story-orientation">How do you describe your orientation now?</label><select id="story-orientation" name="orientation">'+options+'</select><div class="custom-identity" hidden><label for="story-orientation-custom">In your own words</label><input id="story-orientation-custom" name="orientation-custom" maxlength="48" disabled></div><button class="smallbtn" type="submit">Keep this description</button></form></details>';
    }
    return "";
  }
  function memoryCard(m,inline){
    const picked=memoryChoice(s,m.id);
    if(backgroundLocked(s))return '<div class="memory-card"><p class="eyebrow">'+escape(m.title)+'</p><p>'+escape(picked?.[1]||"Left unanswered")+'</p></div>';
    if(inline&&picked)return '<section class="memory-card" tabindex="-1"><p class="eyebrow">BACKSTORY</p><p><strong>'+escape(picked[1])+'</strong>'+(m.id==="past"?' '+escape(picked[6]):'')+'</p><p class="hint">Recorded on your character sheet. You can rehearse a different answer under Character.</p></section>';
    return '<fieldset class="memory-card"><legend>'+escape(m.title)+'</legend>'+(inline?'<p>'+escape(m.lead)+'</p><p class="hint">Optional. Answer now, or keep going.</p>':'')+'<div class="memory-options">'+m.options.map(o=>'<button type="button" class="smallbtn" data-memory="'+m.id+'" data-answer="'+o[0]+'" aria-pressed="'+(o[0]===picked?.[0])+'">'+escape(o[1])+'</button>').join("")+'</div></fieldset>';
  }
  function renderTabletop(){
    const {origin,attributes,skills,health,willpower}=sheetValues(s);
    const latePools=Object.keys(SHEET_CHECKS).map(key=>{const check=sheetCheck(s,key);return NAMES[key]+": "+(check.bonus?"+"+check.bonus+" ("+check.parts.join(" + ")+")":"no bonus");}).join(" · ");
    const dots=(label,value,total=5)=>'<div class="sheet-dots"><dt>'+escape(label)+'</dt><dd aria-label="'+value+' out of '+total+'"><span aria-hidden="true">'+'●'.repeat(value)+'○'.repeat(total-value)+'</span><span class="dot-number">'+value+'</span></dd></div>';
    const info=[["Background",origin?.[2]],["Touchstone",memoryChoice(s,"anchor")?.[2]],["Conviction",memoryChoice(s,"line")?.[2]],["Desire",memoryChoice(s,"need")?.[2]],["Ambition",memoryChoice(s,"future")?.[2]]];
    const crush=CHILDHOOD_CRUSHES[cleanCrush(s.childhoodCrush)];
    if(crush&&s.childhoodCrush!=="private")info.push(["Childhood crush",crush[0]]);
    if(s.turned)info.unshift(["Clan",clanOf(s)],["Sire",SIRE[clanOf(s)][0]],["Clan bane",SIRE[clanOf(s)][1]],["Hunger",s.hunger+"/5"],["Humanity",s.humanity+"/6 (Bellwick scale)"]);else info.unshift(["State","Human"]);
    return '<hr class="rule"><h3>Character sheet</h3><p class="hint">Inspired by Vampire: The Masquerade V5.</p><p class="hint">'+(backgroundLocked(s)?'Backstory locked for this playthrough. Late checks add one die for a relevant attribute rated 3+ and one for a relevant skill rated 2+.':'Backstory editable until you leave the planning scene in Chapter 8. Early checks can gain one die from a relevant background or instinct.')+'</p><p class="hint"><strong>Late-game dice:</strong> '+escape(latePools)+'</p><dl class="profile-summary">'+info.map(([k,v])=>'<div><dt>'+escape(k)+'</dt><dd>'+escape(v||"Not yet defined")+'</dd></div>').join("")+'</dl><div class="attributes">'+ATTR_GROUPS.map(([group,...keys])=>'<section><h4>'+group+'</h4><dl>'+keys.map(k=>dots(k,attributes[k])).join("")+'</dl></section>').join("")+'</div><p class="hint">Health capacity '+health+' · Willpower capacity '+willpower+' · reference values, not separate combat tracks.</p><h4>Skills</h4>'+(Object.keys(skills).length?'<dl>'+Object.entries(skills).map(([k,v])=>dots(k,v)).join("")+'</dl>':'<p class="hint">Your skills take shape as you answer questions in the story.</p>')+
    (MEMORIES.some(m=>unlockedMemory(s,m))?'<details><summary>Review your backstory</summary><div class="sheet-memories">'+MEMORIES.filter(m=>unlockedMemory(s,m)).map(m=>memoryCard(m,false)).join("")+'</div></details>':'');
  }
  function setMemory(b){
    const m=MEMORIES.find(m=>m.id===b.dataset.memory);if(!m||!unlockedMemory(s,m)||!answerMemory(s,m.id,b.dataset.answer))return;
    save();render();
    if(character.open){const box=character.querySelector("#tabletop-sheet");box.innerHTML=renderTabletop();box.querySelector("details").open=true;box.querySelector('button[data-memory="'+m.id+'"][aria-pressed="true"]')?.focus();}
    else story.querySelector(".memory-card")?.focus({preventScroll:true});
  }
  character.addEventListener("click",ev=>{const b=ev.target.closest("button[data-memory]");if(b)setMemory(b);});
  const prose=b=>b.trim().split(/\n\s*\n/).map(x=>'<p>'+escape(x.replace(/\s*\n\s*/g," "))+'</p>').join("");
  const numbers=(label,value,total,css)=>'<div class="stat"><dt>'+label+'<span>'+value+' / '+total+'</span></dt><dd class="pips" aria-hidden="true">'+Array.from({length:total},(_,i)=>'<span class="'+(i<value?'filled '+css:'')+'"></span>').join("")+'</dd></div>';
  function render(move=false){
    town.sync(s);s.townSupport=town.support();
    BellwickArt.story(sceneArt,s.node,s.ending,s.beat,town.knownCast(),s.flags.warDone?"war":s.flags.hunterDone?"hunter":s.flags.nightsDone?"nights":null);
    const end=s.node==="end", sc=end?null:SCENES[s.node], title=end?(s.flags.warDone?"The book of things lent":s.flags.hunterDone?"A place after dark":s.flags.nightsDone?"A key of your own":ENDINGS[s.ending][0]):sc.title, ch=end?(s.flags.warDone?13:s.flags.hunterDone?12:s.flags.nightsDone?11:8):sc.ch;
    let body=end?(s.flags.warDone?"At dawn not everyone is home, but you know who has been asked and who is still owed a room. Ada sets the new notebook beside the till.":s.flags.hunterDone?"June keeps the witness statements. The investigator keeps the case. None of the papers tells the reviewer where you will be tomorrow.":s.flags.nightsDone?"You sign your own name in the ledger. Not as a household representative, or a claim on anybody else. Just so the person who comes in tomorrow knows who closed.":ENDINGS[s.ending][1]):sc.body;
    if(s.node==="firstDusk"&&ENDINGS[s.ending])body=ENDINGS[s.ending][1]+"\n\n"+body;
    if(s.node==="return1"&&s.visits.length>1)body="You have two accounts now, and the places where they disagree are as useful as the places where they line up. Mara gathers the papers before the waitress has to ask. “Let’s put these where we can look at them together,” she says. You let yourself finish the coffee before you go.\n\n"+body.replace(/The sound of the noon bell[\s\S]*$/,"At the café window, the waitress has put a small stone on the missing man’s newspaper to keep it from blowing away. The stone is wet underneath. You tell Mara what you meant to ask at the first stop but didn’t yet know how to put into words. She says she has a question like that too. She will tell you inside.");
    if(s.node==="morning")body=body.replace("If you have not met her properly yet, she introduces herself and gives you the roll with more butter.",s.flags.mara||s.flags.recording?"She gives you the roll with more butter and asks if you slept.":"She introduces herself properly and gives you the roll with more butter.");
    if(end&&!s.flags.nightsDone)body+="\n\n"+(s.turned?"You wait for the next dusk behind the pantry door. Ada leaves a chair on the other side. You hear it scrape when she sits down. For a while neither of you tries to make an ordinary conversation out of what has happened.":"When you finally stand in the sun, you feel your pulse in the place where your thumb presses the suitcase handle. Twenty-seven years ago you left without choosing to. This time you can decide when you go, and whether you come back.");
    if(s.node==="landing"&&s.flags.driverTiming)body=body.replace("The gate opens.","The gate opens. You remember what the driver said: watch the gate, not the road.");
    if(s.node==="bridge"&&s.flags.maintenancePath)body+="\n\nFrom the bridge you can see where the old footpath joins the maintenance lane. That is one way back that doesn’t depend on the barrier being open.";
    if(s.node==="public"&&s.flags.archivist)body+="\n\nThe archive volunteer is already inside. This time he puts his name on the cabinet reference and tells the investigator which copy he filed first.";
    if(s.node==="knock"&&!s.logs.some(l=>l.startsWith("Thank Nell without asking")||l.startsWith("Remember the date on the photograph")))body=body.replace("She mentions the old photograph on the inn wall before you ask. “I was there. I'll explain when we have time.”","You recognize her from the square. She notices you looking at her. “I'll explain when we have time.”");
    if(s.node==="witness"&&!s.flags.valeRefused&&!s.flags.valeOffer)body=body.replace("It is Elias Vale, the man who stood at Ada’s counter on Sunday. He dabs his mouth with a napkin. “I take it you’ve reconsidered my offer.”","He dabs his mouth with a napkin. “Elias Vale,” he says.");
    if(s.node==="mill"&&!s.flags.dayContact&&!s.flags.nightNetwork)body=body.replace("Back at the mill on Thursday evening, you find Miriam mending a tear in the window screen.","At the mill, a woman introduces herself as Miriam.").replace("She has picked Ada up from the village and June from the farm for an agreed meeting at the mill.","Ada and June are waiting beside it.");
    if(s.node==="vigil"&&!s.flags.dayContact&&!s.flags.nightNetwork)body=body.replace("She remembers the woman you met by the inn, and how you waited while she made up her mind.","She asks how you managed to get June out of the reservoir.");
    if(s.node==="counterplan"&&s.turned)body+="\n\nAda hands you the spare key to the shuttered storeroom. She and Mara agree to handle the daylight hours while you work after sunset. You will need to decide how to run the shop together.";
    if(s.node==="counterplan"&&s.flags.appointment)body+="\n\nYou take Beth’s copy from the folder. The office reference matches the one on Ada’s notice. June asks you to leave Beth’s address out of the evidence packet.";
    if(s.node==="counterplan"&&s.flags.bethTrust)body+="\n\nYou leave Beth a message at the number she gave you. She calls back to ask whether her neighbors can meet June without going through the council.";
    if(s.node==="public"&&s.flags.investigatorReady)body+="\n\nThe investigator has already prepared a blank case file from Mara’s call. She asks you to confirm the dates and which witnesses want to be contacted.";
    if(s.node==="cross"&&s.flags.shopNetwork)body+="\n\nNell arrives with two people who phoned the shop. She introduces them to June and goes back for another passenger.";
    if(s.node==="knock"&&s.flags.photo)body=body.replace("before you ask.", "before you ask. The ring on the hand holding her hat has the same dark stone.");
    if(s.node==="cross"&&s.flags.valeTrail)body=body.replace("Then June says,", "The man holding the order tells Mara where he saw her leave the mill. Neither of you needs him to explain how he knew to look.\n\nThen June says,");
    if(s.node==="cross"&&s.flags.serviceClear&&!s.flags.valeTrail)body=body.replace("Then June says,", "The men at the gate keep asking which way you came. The worker who opened the service gate didn’t make the report Vale was counting on.\n\nThen June says,");
    if(s.node==="cross"&&s.flags.recording)body+="\n\nMara pats her coat. She made sure one copy of Ada’s voice stayed behind in town. Whatever goes missing from here, it won’t be the only copy.";
    if(s.node==="house"&&s.profile.name)body=body.replace("an envelope with your name and a date",()=>`an envelope with ${s.profile.name} written on it and a date`);
    if(s.node==="square")body+="\n\nThe plinth by the pump is still chipped where the three of you used to sit after school. Elin always brought something to share and pretended she’d bought too much. Jamie could make you laugh in the middle of a row and knew exactly when he shouldn’t try. You’d spent so much time with the two of them that summer that Ada had started setting out three glasses without asking.";
    const consequence=warFiction(s)||hunterFiction(s)||progenyConsequence(s)||nightFiction(s);
    if(consequence)body=s.node==="warAfter"?consequence+"\n\n"+body:body+"\n\n"+consequence;
    if(s.node==="firstDusk")body+="\n\n"+nightFiction(s);
    const crush=s.beat?.from==="square"?CHILDHOOD_CRUSHES[cleanCrush(s.childhoodCrush)]:null;
    const payoff=typeof storyPayoff==="function"?storyPayoff(s):"";
    const roll=s.roll?'<div class="notice" role="status"><strong>'+(s.roll.beast?'Bestial failure':s.roll.ok?'Check passed':'Complication')+'</strong> · '+escape(s.roll.name)+' · '+s.roll.successes+' / '+s.roll.dc+' successes<div class="dice" aria-label="Dice results">'+s.roll.faces.map(d=>'<span class="die '+(d.blood?'blood ':'')+(d.face>=6?'win':'')+'" title="'+(d.blood?'Hunger die':'Regular die')+'">'+d.face+'</span>').join("")+'</div></div>':'';
    const prep=s.node==="warPrep"?'<p class="notice"><strong>Preparations '+warAssets(s).length+' / 2</strong> · Shop cash £'+escape(s.townSupport.cash)+' · '+escape(warAssets(s).map(id=>WAR_ASSETS[id][0]).join(", ")||"None committed")+'</p><p class="hint">Earn more cash in the Shop or at the Market before committing. Ghouls cost +2 Hunger (up to 5) and 1 Humanity; Anca’s undertaking costs 1 Humanity. Allies expect a favor in return.</p><p class="hint">Bridge: security or ghouls. Mill: ghouls, szlachta, or allies. Courthouse: allies.</p>':'';
    const question=end?null:MEMORIES.find(m=>m.node===s.node);
    restart.hidden=!s.turns&&Object.keys(s.background).length===0;
    story.innerHTML='<div class="scene-label">'+(end?'AFTERMATH':escape(sc.when))+'</div><p class="eyebrow">CHAPTER '+(ch+1)+' / '+escape(CHAPTERS[ch])+'</p><h1 id="scene-title" tabindex="-1">'+escape(title)+'</h1>'+roll+'<div class="prose">'+prose([crush?.[1],payoff,body].filter(Boolean).join("\n\n"))+'</div>'+storyIdentity()+prep+(question?memoryCard(question,true):'')+
    (s.node===LOCK_SCENE&&!backgroundLocked(s)?'<div class="notice"><strong>Last chance to revise your backstory</strong><p>Leaving this scene locks your answers. Unanswered questions stay blank, and your attributes and skills start counting toward late-game rolls.</p><button class="smallbtn" type="button" data-review-background>Review your backstory</button></div>':backgroundLocked(s)&&!end?'<p class="hint">Backstory locked · Character sheet bonuses active</p>':'')+
    (end?'<p class="notice">Main story resolved · '+s.turns+' decisions · '+(s.turned?escape(clanOf(s)):'Remained human')+'</p><div class="row">'+(canBeginNights(s)?'<button class="filledbtn" data-afterdark>Continue into the vampire chapters</button>':canBeginHunters(s)?'<button class="filledbtn" data-hunters>Continue into the Second Inquisition chapter</button>':canBeginWar(s)?'<button class="filledbtn" data-war>Continue into The War for Bellwick</button>':'')+'<button class="filledbtn" data-town="leads">Continue in Bellwick</button><button class="smallbtn" data-town="shop">Run your shop</button></div><footer>Unofficial Vampire: The Masquerade fan chronicle · Original story and rules</footer>':'<div class="prompt">What do you do?</div><div class="choices">'+options(s).map((o,i)=>{const d=o.test?settings(s,o):null, blocked=warBlocked(s,o);return '<button class="choice" data-choice="'+i+'"'+(blocked?' disabled':'')+'><span class="key" aria-hidden="true">'+(i+1)+'</span><span><b>'+escape(o.label)+'</b>'+(blocked?'<small>Not enough shop cash</small>':'')+(d?'<small>'+NAMES[o.test]+' check · '+d.dice+' dice · Difficulty '+d.dc+(d.prepared?' · Preparations +'+d.prepared+' dice':'')+(d.mandate?' · Earlier pledge +1 die':'')+(d.warning?' · Driver’s warning +1 die':'')+(d.advantage?' · Earlier choice +1 die':'')+(d.pursued?' · Vale’s men are on your trail':'')+(d.progeny?' · Unauthorized Embrace raises difficulty':'')+(d.gift?' · Clan gift +1 die':'')+(d.bane?' · Clan bane raises difficulty':'')+(d.sheet?.bonus?' · +'+d.sheet.bonus+' from sheet ('+escape(d.sheet.parts.join(' + '))+')':'')+'</small>':'')+'</span></button>';}).join("")+'</div>');
    if(s.beat?.from==="shopfront")story.insertAdjacentHTML("beforeend",'<div class="story-open-town"><p>The shop is yours to run. Count the shelves or open the ledger when you’re ready.</p><div class="row"><button class="smallbtn" data-town="inventory">Count the shelves</button><button class="smallbtn" data-town="shop">Open Ada’s ledger</button></div></div>');
    else if(!end&&canTown(s))story.insertAdjacentHTML('beforeend','<div class="story-open-town"><p>Want to take a different route? You can leave this scene and pick up here later.</p><div class="row"><button class="smallbtn" data-town="town">Explore Bellwick</button><button class="smallbtn" data-town="shop">Run Ada’s shop</button><button class="smallbtn" data-town="leads">Check your leads</button></div></div>');
    const clues=Object.keys(CLUES).filter(k=>s.flags[k]).map(k=>'<li>'+CLUES[k]+'</li>').join("");
    const identity=[["Gender",s.profile.gender],["Orientation",s.profile.orientation]].filter(([,v])=>v).map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+escape(v)+'</dd></div>').join("");
    sheet.innerHTML='<p class="eyebrow">FIELD NOTES</p><h2 class="profile-name">'+escape(s.profile.name||"Bellwick")+'</h2>'+(identity?'<dl class="profile-summary">'+identity+'</dl>':'')+'<ol class="progress" aria-label="Chapter '+(ch+1)+' of '+CHAPTERS.length+'">'+CHAPTERS.map((_,i)=>'<li class="'+(i===ch?'current':i<ch?'done':'')+'"></li>').join("")+'</ol><div class="scene-label">'+(s.turned?escape(clanOf(s).toUpperCase())+' · FLEDGLING':'HUMAN')+'</div><dl>'+numbers("Observation",s.notice,6,"human")+numbers("Rapport",s.ties,6,"human")+numbers("Resolve",s.resolve,6,"expose")+(s.turned?numbers("Hunger",s.hunger,5,"")+numbers("Humanity",s.humanity,6,"human"):"")+'</dl>'+
    (clues?'<hr class="rule"><h3>Collected clues</h3><ul class="clues">'+clues+'</ul>':'')+(s.logs.length?'<hr class="rule"><details><summary>Journal · '+s.turns+'</summary><ol class="journal">'+s.logs.map(x=>'<li>'+escape(x)+'</li>').join("")+'</ol></details>':'<p class="intro">You haven’t been back in twenty-seven years.</p>')+
    '<p class="save">'+(local?'Saves in this browser':'Browser storage unavailable')+'</p>';
    if(move){document.querySelector("#scene-title").focus({preventScroll:true});sceneArt.scrollIntoView({block:"start"});}
  }
  function select(i,confirmed=false){
    const o=options(s)[i];if(!o||warBlocked(s,o))return;
    if(s.node===LOCK_SCENE&&!backgroundLocked(s)&&!confirmed){
      pendingChoice=i;lockDialog.showModal();return;
    }
    const n=advance(s,i);if(n===s||o.changes.warCost&&!town.fundWar(o.changes.warCost))return;s=n;save();render(true);
  }
  lockDialog.addEventListener("close",()=>{
    const choice=pendingChoice;pendingChoice=null;
    if(lockDialog.returnValue==="lock"&&choice!==null)select(choice,true);
    lockDialog.returnValue="";
  });
  story.addEventListener("click",ev=>{const b=ev.target.closest("button");if(!b)return;if(b.hasAttribute("data-war")){s=beginWar(s);save();render(true);return;}if(b.hasAttribute("data-hunters")){s=beginHunters(s);save();render(true);return;}if(b.hasAttribute("data-afterdark")){s=beginNights(s);save();render(true);return;}if(b.hasAttribute("data-review-background")){openCharacter(true);return;}if(b.dataset.memory){setMemory(b);return;}if(b.dataset.crush){if(answerCrush(s,b.dataset.crush)){save();render();story.querySelector('[data-crush][aria-pressed="true"]')?.focus({preventScroll:true});}return;}if(b.hasAttribute("data-new")){s=restartStory(s);save();render(true);}else if(b.hasAttribute("data-town")){town.show(b.dataset.town);}else if(b.hasAttribute("data-choice")){select(Number(b.dataset.choice));}});
  story.addEventListener("change",ev=>{
    if(ev.target.id!=="story-orientation")return;
    const input=ev.target.form.elements.namedItem("orientation-custom");
    input.disabled=ev.target.value!==CUSTOM_IDENTITY;input.parentElement.hidden=input.disabled;
  });
  story.addEventListener("submit",ev=>{
    const form=ev.target,field=form.dataset.profileField;
    if(!field)return;
    ev.preventDefault();
    if((field==="name"&&s.node!=="house")||(field==="orientation"&&s.node!=="return1"))return;
    const data=new FormData(form);
    const value=field==="orientation"&&data.get(field)===CUSTOM_IDENTITY?data.get(field+"-custom"):data.get(field);
    const next=cleanProfile({...s.profile,[field]:value});
    if(!next[field])return;
    s.profile=next;save();render();
    document.querySelector("#scene-title").focus({preventScroll:true});
  });
  restart.addEventListener("click",()=>{if(confirm("Restart the main story? Your story progress and backstory answers will be cleared, including your childhood crush. Your name, gender, orientation, and town progress will be kept.")){s=restartStory(s);save();render(true);}});
  document.querySelector("#rules").addEventListener("click",()=>help.showModal());
  document.addEventListener("keydown",ev=>{if(storyLayout.hidden||help.open||character.open||lockDialog.open||ev.target?.closest?.("input,select,textarea,[contenteditable]")||ev.repeat||ev.altKey||ev.ctrlKey||ev.metaKey||!["1","2","3","4"].includes(ev.key))return;select(Number(ev.key)-1);});
  render();
}
if(typeof document!=="undefined")boot();
