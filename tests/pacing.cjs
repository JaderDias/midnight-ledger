const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");
vm.runInContext(["story.js","story-middle.js","story-end.js","story-payoffs.js","game.js"].map(f=>fs.readFileSync("dist/"+f,"utf8")).join("\n")+`
 const at=(node,flags={})=>({...init(),node,flags});
 const choose=(s,i,passes=true)=>advance(s,i,()=>passes?.99:0);
 assert.match(SCENES.road.body,/arm across the road stops vehicles/);
 assert.match(SCENES.landing.body,/iron grille.*dry gallery/s);
 assert.match(SCENES.gatehouse.body,/separate exit for equipment/);
 assert.match(SCENES.lenore.body,/Camarilla.*Masquerade.*Anarchs/s);
 const mill=at("mill");
 const vigil=choose(mill,1), offer=choose(vigil,1), consent=choose(offer,1);
 assert.equal(vigil.node,"vigil");
 assert.equal(offer.node,"offer");
 assert.equal(consent.node,"consent");
 for (const stage of [mill,vigil,offer,consent]){
   assert.equal(stage.turned,false);
   const human=choose(stage,0);
   assert.equal(human.node,"human");
   assert.equal(human.turned,false);
 }
 assert.equal(choose(consent,1).node,"embrace");
 assert.equal(choose(consent,1).turned,true);
 assert.deepEqual(Object.entries(SCENES).filter(([,scene])=>scene.options.some(o=>o.changes.turn)).map(([k])=>k),["consent"]);
 const exposed=choose(at("lockdown"),0,false);
 const hidden=choose(at("lockdown"),0);
 assert.equal(exposed.flags.valeTrail,true);
 assert.match(storyPayoff(exposed),/sends a man to wait at the road/);
 assert.equal(hidden.flags.valeTrail,undefined);
 assert.equal(settings(hidden,options(hidden)[1]).advantage,1);
 const porter=choose(at("lockdown"),1);
 assert.equal(settings(porter,options(porter)[0]).advantage,1);
 const escapeFailed=choose(at("gatehouse"),1,false);
 assert.equal(escapeFailed.flags.exit,undefined);
 assert.equal(escapeFailed.flags.valeTrail,true);
 for(const i of [0,1,2]){
   const pursuers=at("cross",{valeTrail:true});
   const result=choose(pursuers,i), fail=choose(pursuers,i,false);
   assert.equal(settings(pursuers,options(pursuers)[i]).dc,3);
   assert.equal(result.flags.valeCountered,true);
   assert.equal(fail.flags.valeCountered,undefined);
   assert.equal(settings(result,options(result)[0]).dc,3);
   assert.equal(settings(fail,options(fail)[0]).dc,4);
 }
 const legacy={...at("embrace"),turned:true,beat:{from:"offer",index:1,ok:null}};
 assert.match(storyPayoff(legacy),/still your answer/);
 assert(storyNames({...at("human"),knownPeople:undefined,logs:["Ask Miriam what joining her would cost"]}).includes("miriam"));
`,vm.createContext({assert}));
console.log("Gate geography, faction reveal, human choice, informed consent, pursuit outcomes, and legacy scene saves passed.");
