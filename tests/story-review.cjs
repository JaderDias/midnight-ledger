const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");
const context=vm.createContext({assert,localStorage:{getItem(){return null;}}});
const scripts=["story.js","story-middle.js","story-end.js","story-payoffs.js","game.js"];
vm.runInContext(scripts.map(f=>fs.readFileSync("dist/"+f,"utf8")).join("\n")+`
 const initial=init();
 assert.deepEqual(Object.keys(STORY_PAYOFFS).sort(),Object.keys(SCENES).sort());
 assert.equal(storyPayoff(initial),"");
 let routes=0;
 const seen=new Set();
 for(const [id,scene] of Object.entries(SCENES)){
   assert.equal(STORY_PAYOFFS[id].length,scene.options.length,id);
   for(const [i,o] of scene.options.entries()){
     const s={...initial,notice:4,ties:4,resolve:4,node:id,visits:o.changes.minVisits?["archive","church"]:[]};
     const menuIndex=options(s).indexOf(o);assert(menuIndex>=0);const n=advance(s,menuIndex,()=>.99);
     assert.equal(n.node,o.to);
     const payoff=storyPayoff(n);
     assert(payoff.length>65,id+":"+i);
     assert(!seen.has(payoff),id+":"+i);
     seen.add(payoff); routes++;
     assert.equal(n.beat.index,i);
     if(o.test){
       const fail=advance(s,menuIndex,()=>0);
       assert.equal(fail.roll.ok,false);
       assert.notEqual(storyPayoff(fail),payoff,id+":"+i);
     }
   }
 }
 const ask=advance(initial,0),walk=advance(initial,1);
 assert.match(storyPayoff(ask),/list of everyone on my bus/);
 assert.equal(ask.flags.driverTiming,true);
 assert(!storyNames(ask).includes("lewis"));
 const metLewis=advance(ask,0);
 assert(storyNames(metLewis).includes("lewis"));
 assert(storyNames({...metLewis,knownPeople:undefined}).includes("lewis"));
 assert(!storyNames({...ask,knownPeople:undefined}).includes("lewis"));
 assert.match(storyPayoff(walk),/maintenance path/);
 assert.equal(walk.flags.maintenancePath,true);
 assert.equal(settings({...ask,node:"landing"},SCENES.landing.options[0]).warning,1);
 assert.equal(settings({...walk,node:"landing"},SCENES.landing.options[0]).warning,0);
 const filtered={...initial,node:"return1",visits:["archive","church"]};
 assert.equal(advance(filtered,0).beat.index,2);
 assert.equal(advance(filtered,1).beat.index,3);
 localStorage.getItem=()=>JSON.stringify(ask);
 assert.equal(storyPayoff(restore()),storyPayoff(ask));
 localStorage.getItem=()=>JSON.stringify({...ask,beat:undefined});
 assert.equal(storyPayoff(restore()),"");
 assert.equal(routes,Object.values(SCENES).reduce((sum,scene)=>sum+scene.options.length,0));
`,context);
console.log("Every main-story choice has unique prose; checks have distinct success and complication, and old saves load.");
