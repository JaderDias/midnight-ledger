const vm=require("node:vm"),fs=require("node:fs"),assert=require("node:assert/strict");
const context=vm.createContext({assert});
vm.runInContext(require("./load.cjs")({town:true})+`
const t=initialTown();
function go(type,a,b){const r=townPerform(t,type,a,b);assert(r.ok,r.msg);return r;}
assert.equal(t.cash,200);assert.equal(canTown(init()),false);
for(const id of ["house","letter","morning","shopfront"])assert.equal(canTown({...init(),node:id,turns:9}),false);
for(let i=0;i<SCENES.morning.options.length;i++){
  const arrival=advance({...init(),node:"morning"},i);
  assert.equal(arrival.node,"shopfront");
  assert.equal(canTown(arrival),false);
  const takeover=advance(arrival,0);
  assert.equal(takeover.node,"square");
  assert.equal(takeover.flags.shopTaken,true);
  assert.equal(canTown(takeover),true);
  assert.equal(canTown(restartStory(takeover)),false);
}
assert.equal(canTown({...init(),node:"square",turns:8}),true);
assert.equal(canTown({...init(),node:"end",turns:32}),true);
assert(!townPlaces(t).includes("mill"));assert(!townPlaces(t).includes("archive"));
assert.equal(arcStatus(t,"radio"),"locked");
assert(!townPerform(t,"buy","repair",3).ok);
const previous=demand(t,"tea");
go("price","tea",1);assert(demand(t,"tea")<previous);go("price","tea",-1);
go("order","tea",8);assert.equal(t.items.tea,20);assert.equal(t.orders.length,1);assert.equal(t.cash,184);
go("open");assert.equal(t.lastSale.revenue,510);assert.equal(t.items.tea,9);assert(!townPerform(t,"open").ok);
const stored=t.items.tea;go("day");assert.equal(t.items.tea,stored+8);assert.equal(t.ap,5);assert.equal(t.orders.length,0);
go("travel","inn");go("talk","nell");assert.equal(townTrust(t,"nell"),1);
assert(!townPerform(t,"gift","nell").ok);
go("accept","nell");const units=t.items.tea, money=t.cash;go("fulfill","nell");assert.equal(t.cash,money+26);assert.equal(t.items.tea,units-4);
assert(!contractAvailable(t,"nell"));
go("travel","repair");go("gift","mara");assert.equal(townTrust(t,"mara"),2);
go("travel","market"); go("work"); go("day"); go("upgrade","counter");assert(allowedStock(t,"repair"));
go("buy","repair",3);assert.equal(t.items.repair,3);
assert.equal(t.ap,3);go("day");go("open");assert.equal(t.daysOpened,2);go("upgrade","clerk");assert.equal(openingCost(t),1);
t.maxChapter=6;
assert(townPlaces(t).includes("mill"));
for(const id of ["bread","radio","archive","winter"]){
  const arc=ARCS[id];
  while(t.day<arc.day)go("day");
  assert.equal(arcStatus(t,id),"ready");
  for(const [i,step] of arc.steps.entries()){
    if(!t.ap)go("day");
    go("travel",step.place);
    const j=step.choices.findIndex(x=>!x.e.pay&&!x.e.stock);
    assert(j>=0);
    go("arc",id,j);
    assert.equal(t.stages[id],i+1);
  }
  assert.equal(arcStatus(t,id),"done");
}
assert.equal(arcCount(t),4);assert(t.gear.includes("deed"));assert(t.policy);
const day=t.day;
for(let i=0;i<30;i++){
  go("day");
  if(t.items.tea>0&&t.cash>=wages(t))go("open");else if(t.cash>=(unitCost(t,"tea")+1)*3+wages(t))go("buy","tea",3);else {go("travel","market");go("work");}
}
assert.equal(t.day,day+30);assert(t.cash>=0);assert(t.ap>=0);assert(!townPerform(t,"arc","winter",0).ok);
this.report={arcs:arcCount(t),day:t.day,gear:t.gear.length,weeklyAccounting:t.log.some(l=>l.msg.startsWith("Weekly overhead")),tradingDays:t.daysOpened};
`,context);
console.log(context.report);
