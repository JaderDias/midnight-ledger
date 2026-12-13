const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");
vm.runInContext(require("./load.cjs")()+`
 const entry={...init(),node:"mill",notice:5,ties:5,resolve:5};
 const move=(s,i,pass=true)=>advance(s,i,()=>pass?.79:0);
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
 assert.match(SCENES.trapwake.body,/Silas lets the rooms/);
 assert.match(SCENES.trapwake.body,/blood/i);
 assert.match(SCENES.trapwake.body,/rent/i);
 assert.equal(embraceMemory(entry),"");
 for(const start of [brujah,nos,tzimisce]){
   const responses=STORY_PAYOFFS[start.node];
   for(const choice of [0,1]){
     const shop=move(start,choice);
     const memory=embraceMemory(shop);
     assert(memory.startsWith(SCENES[start.node].body));
     assert(memory.endsWith(storyPayoff(shop)));
     assert(memory.includes(responses[choice]));
     assert(!memory.includes(responses[1-choice]));
     assert.equal(embraceMemory({...shop,beat:null,node:"end"}),memory);
   }
   const old=embraceMemory({...start,flags:{},node:"end"});
   assert(!responses.some(reply=>old.includes(reply)));
 }
 for(const start of [brujah,nos]){
   const meals=mealMenu(move(start,0));
   assert(meals.length&&!meals.some(m=>m.id==="guest"));
 }
 for(const choice of [0,1]){
   const shop=move(tzimisce,choice);
   assert.equal(shop.node,"counterplan");
   const guest=mealMenu(shop).find(m=>m.id==="guest");
   assert.match(guest.label,/Silas’s tenants/);
   assert.match(guest.label,/rent/);
   assert.equal(guest.amount,2);
   assert(feed(shop,"guest"));
   assert.equal(shop.hunger,1);
   assert.equal(shop.stains,1);
   assert.match(shop.meal,/Silas/);
   assert.match(shop.meal,/rent book/);
   assert.doesNotMatch(shop.meal,/your tenant/i);
   assert.equal(shop.logs[0],"Feeding · "+guest.label+" · Hunger 2 → 1");

   // A save made immediately after feeding stores both the reply and the journal entry.
   const legacy={...shop,meal:"Your tenant wants a receipt against next month’s rent. The paper sticks to your fingers.",
     logs:["Feeding · Accept a tenant’s offer · −2 Hunger, 1 Stain for the debt · Hunger 2 → 1",...shop.logs.slice(1)]};
   localStorage.getItem=()=>JSON.stringify(legacy);
   const resumed=restore();
   assert.equal(resumed.meal,shop.meal);
   assert.deepEqual(resumed.logs,shop.logs);
   assert.equal(resumed.hunger,shop.hunger);
   assert.equal(resumed.stains,shop.stains);
   assert.deepEqual(resumed.sources,["guest"]);
   const later=chain(resumed,[0,0,0,0]);
   later.hunger=3;
   assert(mealMenu(later).some(m=>m.id==="passer8"));
   assert(!feed(later,"guest"));
 }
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
   assert.equal(shared.interlude,"sire");
   const met=move(shared,0), alone=move(privateRoom,1);
   assert.equal(met.flags.sireHelp,true);assert.equal(alone.flags.sireDefied,true);
   const court=move(met,0), network=move(alone,1);
   const c=clanOf(start);
   assert.equal(settings(court,options(court)[0]).bane,c==="Nosferatu"||c==="Brujah"&&court.hunger>=4);
   assert.equal(settings(network,options(network)[0]).gift,c==="Nosferatu");
   assert.equal(settings(network,options(network)[1]).gift,c==="Brujah");
   assert.equal(settings(network,options(network)[0]).bane,false);
   assert.equal(settings({...network,flags:{hiddenHaven:true}},options(network)[0]).bane,c==="Tzimisce");
   for(const room of [court,network])for(const pass of [true,false]){
     const final=move(room,0,pass);
     assert.equal(final.node,"nightFinish");
     assert(nightFiction(final));
     for(const i of [0,1]){
       const chapter=move(final,i);
       assert.equal(chapter.node,"hunterLetter");
       const review=chapter.interlude?move(chapter,0):chapter;
       const call=chain(review,[0,0]);assert.equal(call.interlude,"phone");
       const end=chain(call,[0,0]);
       assert.equal(end.node,"end");
       assert.equal(end.ending,"daylight");
       assert.equal(end.flags.nightsDone,i?"leave":"stay");
       assert(!canBeginNights(end));
       localStorage.getItem=()=>JSON.stringify(end);
       assert.equal(clanOf(restore()),c);
     }
   }
 }
 const legacyVampire={...init(),node:"end",turned:true,clan:"Nosferatu",ending:"truce",flags:{nightsDone:"leave",bindingTerms:true},notice:6,ties:6};
 localStorage.getItem=()=>JSON.stringify(legacyVampire);
 const hunter=beginHunters(restore());
 assert.equal(hunter.node,"hunterLetter");
 assert.match(hunterFiction(hunter),/names in the Camarilla’s agreement never left/);
 const branches=[
   [0,0,true,"reviewContained"],[0,0,false,"reviewAppealed"],
   [0,1,true,"testimonyTransferred"],[0,1,false,"transferDelayed"],
   [1,0,true,"lineProtected"],[1,0,false,"lineSuspended"],[1,1,false,"hunterRelocated"]
 ];
 const outcomes=new Set();
 for(const [route,choice,passed,flag] of branches){
   const result=move(move(hunter,route),choice,passed);
   assert.equal(result.node,"hunterDawn");
   assert.equal(result.flags[flag],true);
   assert(hunterFiction(result).length>65);
   outcomes.add(hunterFiction(result));
   for(const i of [0,1]){
     const end=move(move(result,0),i);
     assert.equal(end.node,"end");
     assert.equal(end.ending,"truce");
     assert.equal(end.flags.hunterDone,i?"call":"return");
     assert.equal(clanOf(end),"Nosferatu");
     assert(!canBeginHunters(end));
     localStorage.getItem=()=>JSON.stringify(end);
     assert.equal(restore().flags.hunterDone,end.flags.hunterDone);
   }
 }
 assert.equal(outcomes.size,branches.length);
 const h=chain(entry,[0,0,0,0,0,0,0]);
 assert.equal(h.node,"end");
 assert.equal(h.turned,false);
 assert(!canBeginNights(h));
 assert(!canBeginHunters(h));
 localStorage.getItem=()=>JSON.stringify({...h,turned:true,clan:undefined});
 const old=restore();
 assert.equal(clanOf(old),"Brujah");
 assert(canBeginNights(old));
 assert.equal(beginNights(old).node,"firstDusk");
 assert.equal(beginNights(old).ending,old.ending);
 assert.equal(clanOf(restartStory(old)),null);
`,vm.createContext({assert,localStorage:{getItem(){return null;}}}));
console.log("All three sires, trap warning and exits, Hunger, banes, hunter outcomes, human conclusion, and old saves passed.");
