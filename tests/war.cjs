const assert=require("node:assert/strict"),vm=require("node:vm"),load=require("./load.cjs");
vm.runInNewContext(load({town:true})+`
 const old={...init(),node:"end",turned:true,clan:"Brujah",ending:"truce",flags:{nightsDone:"stay",hunterDone:"return"},notice:4,ties:4,resolve:4,hunger:2};
 const step=(s,i,ok=true)=>advance(s,i,()=>ok?.75:.15);
 const choice=(s,key,value,ok=true)=>{
   const i=options(s).findIndex(o=>o.changes[key]===value);
   assert(i>=0,key+"="+value+" at "+s.node);return step(s,i,ok);
 };
 const reload=x=>{localStorage.getItem=()=>JSON.stringify(x);return restore()};
 const council=beginWar(reload({...old,events:["old"],echo:"old"}));
 assert.equal(council.node,"warCouncil");
 assert.equal(council.echo,"");assert.equal(council.xp,old.xp+1);
 assert(!canBeginWar({...old,turned:false}));
 assert(!canBeginWar({...old,flags:{nightsDone:"stay"}}));
 assert(!canBeginWar({...old,flags:{...old.flags,lostSelf:true}}));
 const prep=step({...council,townSupport:{cash:WAR_PRICE}},0);
 assert.equal(warAssets(prep).length,0);
 const broke={...prep,townSupport:{cash:WAR_PRICE-1}};
 assert.equal(warBlockReason(broke,options(broke)[0]),"Short by £1");
 assert.equal(step(broke,0),broke);
 assert(options(prep)[0].label.includes("£"+WAR_PRICE));
 assert.match(warPrepHint(prep),/£90 or 15 candles and 10 jars/);
 const security=step(prep,0);
 assert.equal(security.node,"warPrep");
 assert.notEqual(warScene(security).body,SCENES.warPrep.body);
 assert(!warScene(security).body.includes("Kit, turns out"));
 assert.deepEqual(warAssets(security),["security"]);
 assert(!options(security).some(o=>o.changes.warAsset==="security"));
 const ghouls=step(reload(security),0);
 assert.equal(ghouls.node,"warDeployment");
 assert.deepEqual(warAssets(ghouls),["security","ghouls"]);
 assert.equal(ghouls.hunger,4);
 assert(ghouls.events.some(e=>e.includes("Remorse")));
 assert.equal(settings(ghouls,options(ghouls)[0]).prepared,2);
 assert.equal(settings(ghouls,options(ghouls)[1]).prepared,1);
 assert.equal(settings(ghouls,options(ghouls)[2]).prepared,0);
 assert.equal(settings(ghouls,options(ghouls)[2]).mandate,1);
 assert.equal(settings(ghouls,options(ghouls)[0]).dc,4);
 const starving={...broke,hunger:5};
 assert.equal(step(starving,1),starving);
 assert.equal(choice(choice(starving,"warAsset","volunteers"),"warAsset","allies").node,"warDeployment");
 const poor=step(step(broke,2),2);
 assert.deepEqual(warAssets(poor),["szlachta","allies"]);
 assert.equal(settings(poor,options(poor)[1]).prepared,2);
 const ask=step(ghouls,0);
 assert.equal(warPhase(ask),"kit");
 assert.match(warScene(ask).body,/still give us blood/);
 const care=choice(reload(ask),"ghoulTerms","care");
 assert.equal(care.hunger,5);
 assert.equal(warPhase(care),"close");
 assert.equal(warFiction(care),"");
 assert.match(warPayoff(care),/calendar/);
 assert.equal(choice(ask,"ghoulTerms","bind").stains,2);
 assert.match(warEnding(step(care,0))[1],/two calendars/);
 const rooms=step(poor,1);
 assert.equal(warPhase(rooms),"rooms");
 assert(!options(rooms).some(o=>o.changes.rooms==="shelter"));
 const provisioned=choice({...rooms,townSupport:{shelter:true}},"rooms","shelter");
 assert(provisioned.flags.wardRoom&&provisioned.flags.valleyBeds);
 const loss=choice(step(ghouls,0,false),"ghoulTerms","release");
 assert.equal(warPhase(loss),"rescue");
 const willing=step(loss,2);
 assert.equal(warPhase(willing),"confirm");
 assert.match(options(willing)[1].label,/permanent Final Death/);
 assert.equal(warPhase(step(willing,0)),"close");
 const ashes=step(reload(willing),1,false);
 assert.equal(ashes.node,"end");
 assert(ashes.flags.finalDeath&&terminal(ashes));
 assert(!canBeginWar(ashes));
 assert.equal(step(ashes,0),ashes);
 assert.match(warEnding(ashes)[0],/Final Death/);
 assert(step(willing,1).flags.recovered);
 assert(step(loss,1).flags.courtDebt);
 assert.equal(warBonus({...ghouls,flags:{reviewAppealed:true}},options(ghouls)[1]),-1);
 assert.equal(warBonus({...ghouls,flags:{reviewContained:true}},options(ghouls)[1]),1);
 const branches=new Set(), endings=new Set(),jobs=new Set();
 for(const clan of ["Brujah","Nosferatu","Tzimisce"]){
   const compact=step({...council,clan},1);
   const job=choice(step(choice(choice(compact,"warAsset","security"),"warAsset","volunteers"),1),"warDone","clan");
   assert.equal(job.flags.warClan,clan);jobs.add(warEnding(job)[0]);
 }
 assert.equal(jobs.size,3);
 for(const initial of [ghouls,poor])for(let i=0;i<3;i++)for(const ok of [true,false]){
   let after=step(initial,i,ok);
   assert.equal(after.node,"warAfter");assert.equal(after.roll.ok,ok);
   branches.add(warFiction(after));
   while(warPhase(after)!=="close")after=step(reload(after),0);
   for(let j=0;j<2;j++){
     const end=step(after,j);
     assert.equal(end.node,"end");assert.equal(end.ending,"truce");
     assert.equal(end.flags.hunterDone,"return");
     assert(!canBeginWar(end));
     assert.equal(reload(end).flags.warDone,j?"depart":"rebuild");
     endings.add(warEnding(end)[1]);
   }
 }
 assert.equal(branches.size,12);
 assert.equal(endings.size,24);
 // Compare all two-agreement sets on the same character. Keep obligation
 // responses constant to isolate the consequences of earlier decisions.
 const texts=new Set(),assets=Object.keys(WAR_ASSETS);
 for(let pledge=0;pledge<2;pledge++)for(let i=0;i<assets.length;i++)for(let j=i+1;j<assets.length;j++)
 for(const aim of ["court","road","mill"])for(const ok of [true,false])for(const exit of ["rebuild","depart"]){
   let current=step({...council,hunger:1,townSupport:{cash:WAR_PRICE+4}},pledge);
   for(const k of [i,j])current=choice(current,"warAsset",assets[k]);
   current=choice(current,"warAim",aim,ok);
   const pages=new Set();
   while(warPhase(current)!=="close"){
     const scene=warScene(current);
     assert(scene&&!pages.has(scene.body),"Repeated aftermath");
     pages.add(scene.body);current=step(current,0);
   }
   const result=choice(current,"warDone",exit);
   texts.add(warEnding(result)[1]);
 }
 assert.equal(texts.size,240);
 const t=initialTown();
 assert(t.cash<WAR_PRICE);
 assert(!townPerform(t,"fundWar",WAR_PRICE).ok);
 t.cash=WAR_PRICE+4;assert(townPerform(t,"fundWar",WAR_PRICE).ok);
 assert.equal(t.cash,4);assert.equal(t.totals.spent,WAR_PRICE);
 const exact=initialTown();
 exact.cash=WAR_PRICE-1;
 assert(!townPerform(exact,"fundWar",WAR_PRICE).ok);
 assert.equal(exact.cash,WAR_PRICE-1);
 exact.cash++;
 assert(townPerform(exact,"fundWar",WAR_PRICE).ok);
 assert.equal(exact.cash,0);
 assert(!townPerform(t,"fundWar",WAR_PRICE).ok);assert.equal(t.cash,4);
`,{assert,localStorage:{getItem(){return null;}}});
console.log("War timing, hunter consequences, danger opt-in, obligations, recovery, clan endings and saved contracts passed.");
