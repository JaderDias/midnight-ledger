const vm=require("node:vm"),fs=require("node:fs"),assert=require("node:assert/strict");
vm.runInNewContext(["story.js","town-data.js","town-stories.js","town-engine.js"].map(x=>fs.readFileSync("dist/"+x,"utf8")).join("\n")+`
 const arc=ARCS.deposit;
 assert.equal(arc.steps.length,14);
 assert(Object.values(arc.endings).every(([name,text])=>name&&text));
 for(const item of arc.steps){
   assert(PLACES[item.place]);
   for(const id of item.meet||[])assert(PEOPLE[id]);
   for(const {e} of item.choices){if(e.gear)assert(GEAR[e.gear]);if(e.favor)assert(PEOPLE[e.favor]);}
 }
 const heard=initialTown();heard.maxChapter=4;
 for(const choice of [0,1,0,0,0,0,0,2,2,0,0]){
   const step=arc.steps[heard.stages.deposit||0];
   assert(townPerform(heard,"travel",step.place).ok);
   assert(townPerform(heard,"arc","deposit",choice).ok);
 }
 assert(heard.marks.wenWitness&&heard.gear.includes("twoSignatures"));
 assert(!heard.marks.depositWitness&&!heard.marks.depositEvidence&&!heard.marks.depositAnca&&!heard.marks.depositRiverWitness&&!heard.marks.depositWritten);
 assert.equal(heard.stages.deposit,12);
 assert.equal(depositNeeds(heard),"");
 assert(townPerform(heard,"arc","deposit",3).ok);
 assert(townSupport(heard).treaty);
 const locked=initialTown(); locked.maxChapter=3;
 assert.equal(arcStatus(locked,"deposit"),"locked");
 assert(!townPlaces(locked).includes("bank"));
 assert(!townPerform(locked,"travel","bank").ok);
 assert(!townPerform(locked,"arc","deposit",0).ok);
 for(let ending=0;ending<4;ending++){
   const t=initialTown();t.maxChapter=4;t.ap=0;
   assert(townPlaces(t).includes("bank"));
   const path=[];
   const go=(...args)=>{const r=townPerform(t,...args);assert(r.ok,r.msg);};
   while(arcStatus(t,"deposit")!=="done"){
     const i=t.stages.deposit||0;
     assert(!path.includes(i));path.push(i);
     const step=arc.steps[i];go("travel",step.place);
     let selected=0;
     if(i===5)selected=ending%2;
     if(i===12){
       selected=ending;
       const marks={...t.marks}; t.marks={};
       assert(!arcChoiceAllowed(t,step.choices[3].e));
       assert(!townPerform(t,"arc","deposit",3).ok);
       t.marks=marks;
     }
     if(i===13)assert(arcText(t,"deposit",step).includes(arcOutcome(t,"deposit")[1]));
     go("arc","deposit",selected);
   }
   assert.equal(path.length,13);
   assert(path.includes(ending%2?7:6));
   assert(!path.includes(ending%2?6:7));
   assert.equal(t.ap,0);
   assert(t.gear.includes("bankReceipt")&&t.gear.includes("debtRelease"));
   assert(t.contacts.vittoria&&t.contacts.safiya&&t.contacts.anca);
   assert.deepEqual(arcOutcome(t,"deposit"),Object.values(arc.endings)[ending]);
 }
`,{assert});
console.log("Late reveal gate, parallel routes, four endings, contact and item persistence state, and free after-hours play passed.");
