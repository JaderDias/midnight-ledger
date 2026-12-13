const vm=require("node:vm"),assert=require("node:assert/strict");
const data=new Map();
const localStorage={getItem:key=>data.get(key),setItem:(key,value)=>data.set(key,value)};
vm.runInNewContext(require("./load.cjs")({town:true})+`
const scene=(node,flags={},turned=SCENES[node]?.ch>=9)=>({
  ...init(),node,runId:"clock",flags:{shopTaken:true,...flags},turned,
  clan:turned?"Brujah":null,hunger:turned?1:0
});
const sync=(t,...args)=>townSyncStory(t,scene(...args));
function reload(t,...args){
  localStorage.setItem(TOWNKEY,JSON.stringify(t));
  const copy=readTown();
  sync(copy,...args);
  assert.deepEqual(copy,t,"Reloading the same scene must preserve the clock and till");
  return copy;
}
function run(t,...args){
  const r=townPerform(t,...args);
  assert(r.ok,r.msg);
  return r;
}
function blocked(t,...args){
  const before=JSON.stringify(t);
  assert(!townPerform(t,...args).ok,"Expected a refusal for "+args.join(" "));
  assert.equal(JSON.stringify(t),before,"A refused action must have no side effects");
}
function checkOdds(t,...nodes){
  const support=townSupport(t);
  for(const node of nodes){
    const s={...scene(node),townSupport:support};
    const clean={...s,townSupport:{...support,delayedChecks:[]}};
    const checks=options(s).filter(o=>o.test);
    assert(checks.length,node);
    for(const o of checks){
      const before=settings(clean,o),after=settings(s,o);
      assert.equal(after.dc,before.dc+1,node);
      assert(likelihood(after.dice,after.dc)<likelihood(before.dice,before.dc),node);
      assert.equal(rollChoice(s,o,()=>0.6).dc,after.dc,node);
    }
  }
}

// Following the investigation refreshes active businesses without taking a delay.
for(const managed of [false,true]){
  const t=initialTown();
  sync(t,"square");
  run(t,"order","tea",8);
  if(managed)run(t,"appoint","shop");else run(t,"open");
  const stock=t.items.tea;
  const ap=t.ap;
  sync(t,"return1");
  assert.equal(t.ap,ap);
  sync(t,"shopday");
  assert.equal(t.day,2);
  assert.equal(t.items.tea,stock+8);
  assert.equal(t.ap,TOWNLIMIT);
  assert.equal(t.receipts.length,1);
  assert.deepEqual(townSupport(t).delayedChecks,[]);
  reload(t,"valevisit");
}

// Taking tomorrow early consumes one opportunity even after leaving the hub.
let t=initialTown();
sync(t,"square");
run(t,"appoint","shop");
for(const [date,node,target] of [[1,"square","landing"],[2,"shopday","lockdown"],[3,"tomsearch","gatehouse"]]){
  sync(t,node);
  assert.equal(t.day,date);
  assert.equal(t.receipts.length,date-1);
  assert.match(townSupport(t).timePressure,new RegExp("Search day "+date+" of 4"));
  const cash=t.cash;
  assert.match(run(t,"day").msg,/difficulty/);
  assert.equal(t.cash,cash+t.receipts[0].net);
  assert.equal(t.receipts.length,date);
  assert.equal(t.delays.search,date);
  checkOdds(t,target);
  t=reload(t,node);
  blocked(t,"day");
}
for(const node of ["tape","landing","witness","ada","gatehouse"]){
  sync(t,node);
  blocked(t,"day");
  assert.equal(t.phase,["ada","gatehouse"].includes(node)?"inspection":"search");
}
checkOdds(t,"landing","lockdown","gatehouse");
sync(t,"refuge");
run(t,"day");
checkOdds(t,"cross");
assert(!lostChecks(t).includes("public"));
sync(t,"mill");
run(t,"day");
sync(t,"counterplan");
blocked(t,"day");
checkOdds(t,"public","court","escape");
sync(t,"plan");
blocked(t,"day");

sync(t,"firstDusk");
run(t,"day");
checkOdds(t,"darkCourt","darkNetwork");
sync(t,"haven");
run(t,"day");
checkOdds(t,"hunterDepot","hunterInn");
for(const node of ["darkCourt","nightFinish","hunterLetter","hunterDawn"]){
  sync(t,node);
  blocked(t,"day");
}
const war={hunterDone:"return",nightsDone:"stay"};
sync(t,"end",war,true);
blocked(t,"day");
sync(t,"warCouncil",war);
run(t,"day");
const day=t.day;
t=reload(t,"warCouncil",war);
sync(t,"warPrep",{...war,warAssets:["allies"]});
blocked(t,"day");
sync(t,"warDeployment",{...war,warAssets:["allies","ghouls"]});
assert.equal(t.day,day);
checkOdds(t,"warDeployment");
sync(t,"end",{...war,warDone:"rebuild"},true);
assert.equal(deliveryRound(t).remaining,2);

// Both final endings have a repeating choice. No AP or cash is required to deliver.
let town=initialTown();
sync(town,"end");
town.cash+=FIRMS.bakery.price;
run(town,"acquire","bakery");
run(town,"appoint","shop");
run(town,"day");
run(town,"day");
town=reload(town,"end");
const first=deliveryRound(town);
assert.equal(first.remaining,0);
assert.equal(first.price,2*(8*10+40));
blocked(town,"day");
const hired=reload(town,"end");
const before=hired.cash,spent=hired.totals.spent;
run(hired,"day","cover");
const shifts=hired.receipts.slice(0,2);
assert.equal(hired.cash,before+shifts.reduce((s,r)=>s+r.net,0)-first.price);
assert.equal(hired.totals.spent,spent+shifts.reduce((s,r)=>s+r.expenses,0)+first.price);
assert.equal(hired.ap,TOWNLIMIT);
reload(hired,"end");
run(hired,"day");
assert(hired.receipts.slice(0,2).every(r=>r.revenue>0));
run(hired,"day");
blocked(hired,"day");
assert.notEqual(deliveryRound(hired).request,first.request);

town.cash=0;town.ap=0;
blocked(town,"day","cover");
run(town,"day","deliver");
town=reload(town,"end");
assert.equal(town.ap,2);
assert.equal(town.day,town.deliveryDay);
run(town,"dismiss","shop");
run(town,"dismiss","bakery");
blocked(town,"open");
blocked(town,"shift","bakery");
run(town,"appoint","shop");
run(town,"appoint","bakery");
const till=town.cash;
run(town,"day");
assert.equal(town.cash,till);
assert(town.receipts.slice(0,2).every(r=>r.reason&&r.net===0&&r.pay===0));
assert.equal(town.ap,TOWNLIMIT);

run(t,"day");run(t,"day");run(t,"day","deliver");
// The old implementation kept property and time after a restart. Compare
// against a first visit, including fields added by story and side quests.
t.cash+=FIRMS.laundry.price;
run(t,"acquire","laundry");
t.upgrades.clerk=true;t.gear.push("transcript");t.contacts.nell=4;
t.stages.archive=2;t.marks.communityShelf=true;t.visits.shop=true;t.maxChapter=6;
t.orders.push({day:t.day+1,id:"tea",qty:8});
const fresh=restartStory(scene("end")),clean=initialTown();
townSyncStory(t,fresh);
townSyncStory(clean,{...init(),runId:fresh.runId});
assert.deepEqual(t,clean);
assert.equal(t.day,1);
assert.equal(t.cash,200);
assert.deepEqual(t.holdings,{shop:{managed:false}});
assert(!townSupport(t).hasTownProgress);
assert(!townSupport(t).proof);
assert(!lastShopDay(t));
const market={...fresh,node:"square",flags:{shopTaken:true}};
townSyncStory(t,market);
run(t,"appoint","shop");run(t,"day");
const earned=t.cash;
localStorage.setItem(TOWNKEY,JSON.stringify(t));
t=readTown();townSyncStory(t,market);
assert.equal(t.day,2);
assert.equal(t.cash,earned);
assert(t.holdings.shop.managed);
`,{assert,localStorage});
console.log("Story deadlines, delayed rolls, time advances, deliveries and restart passed.");
