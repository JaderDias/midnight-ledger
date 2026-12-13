const vm=require("node:vm"),assert=require("node:assert/strict");
vm.runInNewContext(require("./load.cjs")({town:true,art:true})+`
const sun=BellwickSun;
const phases={
  day:[true,"day"],night:[false,"night"],
  setting:[true,"dusk","Sunset near"],dusk:[false,"dusk","Just set"],
  predawn:[false,"dawn","Sunrise near"],sunrise:[true,"dawn","Just risen"]
};
function check(time,phase,where){
  const [up,light,note]=phases[phase];
  assert(time,where);
  assert.equal(time.up,up,where);
  assert.equal(time.light,light,where);
  assert.equal(time.note,note,where);
  const tag=sun.badge(time),state=up?"up":"down";
  assert(tag.includes('data-sun="'+state+'"'),where);
  assert(tag.includes("</svg>Sun "+state),where);
  assert.match(tag,/<svg [^>]*aria-hidden="true"[^>]*>/);
  if(up)assert.match(tag,/<circle /);
  else {assert.doesNotMatch(tag,/<circle /);assert.match(tag,/<path [^>]*[Aa][0-9]/);}
  if(note)assert(tag.includes(note),where);
}

// Include every base scene. Lamps, underground locations and dawn colours
// alone do not determine whether the sun has crossed the horizon.
const byPhase={
  day:"shopfront square archive church ferry return1 cafe shopday tomsearch",
  setting:"start road street inn repair",
  dusk:"house valevisit workTin nightwork counterplan",
  sunrise:"morning",
  predawn:"refuge embrace underwake trapwake cross public court escape haven hunterDawn warAfter",
  night:"letter supper lightBill tape knock landing culvert witness ada lenore ledger lockdown gatehouse pinprick mill vigil offer consent underwell underterms trap human plan porches press bridge firstDusk hungerAid nightHunt caller darkCourt darkNetwork nightFinish hunterLetter hunterDepot hunterInn warCouncil warPrep warDeployment"
};
const nodes=Object.values(byPhase).flatMap(keys=>keys.split(" ")).sort();
assert.deepEqual(nodes,Object.keys(SCENES).sort());
assert.deepEqual(nodes,Object.keys(sun.scenes).sort());
for(const [phase,keys] of Object.entries(byPhase))for(const node of keys.split(" ")){
  const s={node,flags:{}};
  check(sun.story(s),phase,node);
  check(sun.story({...s,pending:{index:0}}),phase,node+" pending");
  check(sun.town(s),phase,node+" town");
}
for(const [node,interlude,phase] of [
  ["caller","sire","dusk"],["haven","ration","night"],
  ["hunterLetter","trace","night"],["hunterDawn","phone","predawn"]
])check(sun.story({node,interlude}),phase,interlude);
check(sun.story({node:"return1",visits:["archive","church"]}),"day","last bus");
check(sun.story({node:"cafe",flags:{mappedExit:true}}),"day","missed bus");
check(sun.story({node:"valevisit",flags:{questionVale:"archive"}}),"dusk","Vale at the door");

const leads={
  bread:["day","day","day","dusk"],radio:["day","day","night","predawn"],
  archive:["day","day","night","day"],winter:["day","setting","night","dusk"],
  deposit:[...Array(13).fill("night"),"predawn"]
};
assert.deepEqual(Object.keys(leads).sort(),Object.keys(ARCS).sort());
for(const [id,arc] of Object.entries(ARCS)){
  assert.equal(leads[id].length,arc.steps.length,id);
  for(const [i,phase] of leads[id].entries()){
    check(sun.lead(id,i),phase,id+" "+i);
    check(sun.lead(id,i,true),phases[phase][0]?"night":phase,id+" "+i+" after turning");
  }
}

for(const ending of Object.keys(ENDINGS)){
  const s={node:"end",ending,flags:{}};
  check(sun.story(s),"day",ending);
  check(sun.town(s),"day",ending);
  // Older vampire saves await the following dusk indoors.
  check(sun.story({...s,turned:true}),"day",ending+" waiting");
  check(sun.town({...s,turned:true}),"night",ending+" trading");
  check(sun.story({...s,turned:true,node:"firstDusk"}),"night",ending+" waking");
}
for(const [flags,phase] of [
  [{lostSelf:true},"night"],[{nightsDone:"stay"},"night"],[{hunterDone:"call"},"night"],
  [{warDone:"rebuild"},"night"],[{warDone:"depart"},"dusk"],[{warDone:"clan",warClan:"Nosferatu"},"night"]
])check(sun.story({node:"end",turned:true,flags}),phase,JSON.stringify(flags));

// The counter remains in daylight after every way of resolving the rescue.
function aftermath(s,stage,up){
  assert.equal(warPhase(s),stage);
  assert.equal(warSunrise(s),up);
  const sc={...SCENES[s.node],...warScene(s)};
  assert.match(sc.when,up?/SUNRISE/:/BEFORE DAWN/);
  assert(sc.title&&sc.body);
  check(sun.story(s),up?"sunrise":"predawn",stage);
  check(sun.town(s),up?"sunrise":"predawn",stage+" town");
}
const step=(s,i,success=true)=>advance(s,i,()=>success?.75:.15);
const war={...init(),node:"warPrep",ending:"truce",turned:true,clan:"Brujah",hunger:1,
  flags:{hunterDone:"return",warAssets:["ghouls"]}};
assert.match(warScene(war).when,/SECOND NIGHT/);
check(sun.story(war),"night","second agreement");
const clean={...war,node:"warAfter",flags:{...war.flags,warAssets:[]}};
assert.equal(warScene(clean),null);
aftermath(clean,"close",false);
const kit={...clean,flags:{...war.flags,warAssets:["ghouls","allies"],warCostly:true}};
aftermath(kit,"kit",false);
const rooms=step(kit,0);
aftermath(rooms,"rooms",false);
const rescue=step(rooms,0);
aftermath(rescue,"rescue",true);
const confirm=step(rescue,2);
aftermath(confirm,"confirm",true);
for(const close of [step(rescue,0),step(rescue,1),step(confirm,0),step(confirm,1)]){
  aftermath(close,"close",true);
  assert.equal(warScene(close).title,SCENES.warAfter.title);
}
const death=step(confirm,1,false);
assert(death.flags.finalDeath);
check(sun.story(death),"sunrise","Final Death");
`,{assert});
console.log("Sunlight across all scenes, leads, interludes, endings and rescue outcomes passed.");
