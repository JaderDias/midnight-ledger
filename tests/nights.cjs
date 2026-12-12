const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");
const scripts=["story.js","story-middle.js","story-end.js","story-payoffs.js","game.js"];
vm.runInContext(scripts.map(f=>fs.readFileSync("dist/"+f,"utf8")).join("\n")+`
 const entry={...init(),node:"mill",notice:5,ties:5,resolve:5};
 const move=(s,i,pass=true)=>advance(s,i,()=>pass?.99:0);
 const chain=(s,route)=>route.reduce((state,i)=>move(state,i),s);
 const brujah=chain(entry,[1,1,1,1]);
 const nos=chain(entry,[2,1,1]);
 const trap=move(entry,3);
 assert.equal(clanOf(move(trap,0,false)),null);
 assert.equal(clanOf(move(trap,1,true)),null);
 assert.equal(move(trap,1,true).flags.trapEscaped,true);
 assert.match(storyPayoff(move(trap,1,true)),/nobody to rescue/);
 const tzimisce=move(trap,1,false);
 assert.equal(tzimisce.node,"trapwake");
 assert(tzimisce.flags.sireTrap);
 assert.match(SCENES.trapwake.body,/last thing you remember saying is no/);
 assert.equal(clanOf(brujah),"Brujah");
 assert.equal(clanOf(nos),"Nosferatu");
 assert.equal(clanOf(tzimisce),"Tzimisce");
 assert.equal(clanOf(chain(entry,[2,1,0])),null);
 assert(storyNames(nos).includes("ruth"));
 assert(storyNames(tzimisce).includes("silas"));
 for(const start of [brujah,nos,tzimisce]){
   const main=chain(start,[0,0,0,0,0,0]); // wake, shop, plan, bridge/porches, cross, verdict
   assert.equal(main.node,"firstDusk");
   assert.equal(main.ending,"daylight");
   const aid=move(main,0);
   assert(aid.hunger<main.hunger);
   assert.equal(move(aid,0).flags.gaveBed,true);
   const hunger=move(main,1);
   assert.equal(move(hunger,0,false).flags.walkedAway,true);
   assert(move(hunger,0).hunger<move(hunger,0,false).hunger);
   const have=move(aid,0), shared=move(have,0), privateRoom=move(have,1);
   const court=move(shared,0), network=move(privateRoom,1);
   const c=clanOf(start);
   assert.equal(settings(court,options(court)[0]).bane,c==="Nosferatu"||c==="Brujah"&&court.hunger>=4);
   assert.equal(settings(network,options(network)[0]).gift,c==="Nosferatu");
   assert.equal(settings(network,options(network)[1]).gift,c==="Brujah");
   assert.equal(settings(network,options(network)[0]).bane,c==="Tzimisce");
   for(const room of [court,network])for(const pass of [true,false]){
     const final=move(room,0,pass);
     assert.equal(final.node,"nightFinish");
     assert(nightFiction(final));
     for(const i of [0,1]){
       const end=move(final,i);
       assert.equal(end.node,"end");
       assert.equal(end.ending,"daylight");
       assert.equal(end.flags.nightsDone,i?"leave":"stay");
       assert(!canBeginNights(end));
       localStorage.getItem=()=>JSON.stringify(end);
       assert.equal(clanOf(restore()),c);
     }
   }
 }
 const h=chain(entry,[0,0,0,0,0,0,0]);
 assert.equal(h.node,"end");
 assert.equal(h.turned,false);
 assert(!canBeginNights(h));
 localStorage.getItem=()=>JSON.stringify({...h,turned:true,clan:undefined});
 const old=restore();
 assert.equal(clanOf(old),"Brujah");
 assert(canBeginNights(old));
 assert.equal(beginNights(old).node,"firstDusk");
 assert.equal(beginNights(old).ending,old.ending);
 assert.equal(clanOf(restartStory(old)),null);
`,vm.createContext({assert,localStorage:{getItem(){return null;}}}));
console.log("All three sires, trap warning and exits, Hunger, banes, all new nights, human conclusion, and old saves passed.");
