const assert=require("node:assert/strict"),vm=require("node:vm");
vm.runInNewContext(require("./load.cjs")({town:true})+`
 const go=(s,i,pass=true)=>advance(s,i,()=>pass?.79:0);
 const text=s=>(investigationScene(s)||SCENES[s.node]).body;
 function reload(s){
   localStorage.getItem=()=>JSON.stringify(s);
   const r=restore();
   assert.deepEqual(r.flags,s.flags);
   assert.equal(text(r),text(s));
   return r;
 }
 function either(body,index,a,b){
   assert.match(body,index?b:a);
   assert.doesNotMatch(body,index?a:b);
 }
 // Cross both decisions at the shop with the landlord and night shift choices.
 for(const call of [0,1])for(const tin of [0,1])for(const pin of [0,1])for(const shift of [0,1]){
   let s={...init(),node:"supper",flags:{shopTaken:true}};
   const decisions={lightBill:call,workTin:tin,pinprick:pin,nightwork:shift};
   const town=initialTown();
   townSyncStory(town,s);
   assert(townPerform(town,"appoint","shop").ok);
   let lastDay=town.day;
   const seen=[];
   while(s.node!=="mill"){
     assert(s.turns<25);
     if(Object.hasOwn(decisions,s.node)){
       seen.push(s.node);
       s=reload(s);
     }
     if(s.node==="lightBill"){
       assert.doesNotMatch(text(s),/Tzimisce|vampire|Embrace|blood/i);
       assert(!storyNames(s).includes("silas"));
     }
     if(s.node==="nightwork")either(text(s),pin,/bandaged thumb/,/nearest the door/);
     const before=s;
     s=go(s,decisions[s.node]??0);
     townSyncStory(town,s);
     if(["lightBill","workTin","pinprick"].includes(s.node)){
       assert.equal(town.day,lastDay);
       assert.equal(town.storyDate,BUSINESS_DATES.findIndex(row=>row.includes(before.node)));
       assert(BUSINESS_DATES[town.storyDate].includes(s.node));
     }
     lastDay=town.day;
   }
   assert.deepEqual(seen,Object.keys(decisions));
   assert.match(text(s),/silver thimble/);
   assert(!s.turned);
   assert.equal(go(s,0).node,"human");
   assert.equal(sireMotive(s),"");

   const vigil=reload(go(s,1)), offer=go(vigil,1);
   either(text(vigil),pin,/exactly where to put my hands/,/bolted that door/);
   either(text(vigil),shift,/take the calls/,/spare driver/);
   assert.match(text(offer),/Edie Brook.*forty years.*buried her/s);
   assert.equal(go(offer,0).node,"human");
   const brujah=go(go(offer,1),1);
   either(sireMotive(brujah),pin,/hands on the glass/,/bolt between us/);

   const keeper=reload(go(s,2)),terms=go(keeper,1);
   either(text(keeper),tin,/shop’s address/,/wouldn’t lose his pay/);
   assert.match(text(terms),/my blood.*going alone.*keeper/s);
   assert.equal(go(terms,0).node,"human");
   const nos=go(terms,1);
   either(sireMotive(nos),tin,/shop’s address/,/cover the gate worker’s lost pay/);

   const shed=reload(go(s,3));
   either(text(shed),call,/sign for one more thing/,/tenants in a room/);
   assert.equal(go(shed,0).node,"human");
   assert.equal(go(shed,1).node,"human");
   const forced=go(shed,1,false);
   assert.match(text(forced),/aunt’s counter.*Wait till you’re hungry/s);
   either(sireMotive(forced),call,/original tally/,/every household/);
   assert.equal(sireMotive(go({...shed,veteran:true},2)),sireMotive(forced));
   either(sireEcho(brujah),pin,/fingers on the seat/,/clear of the doorway/);
   either(sireEcho(nos),tin,/shop down for replies/,/folded into a little boat/);
   either(sireEcho(forced),call,/your signature/,/tenants’ meeting/);
   for(const wake of [brujah,nos,forced]){
     const resumed=reload(go(wake,0));
     assert.equal(sireMotive(resumed),sireMotive(wake));
     assert(bloodScene({...resumed,node:"caller",interlude:"sire"}).body.endsWith(sireEcho(wake)));
     assert.equal(sireMotive(restartStory(resumed)),"");
   }
 }
 // A run saved on Thursday under the old release skipped all three new scenes.
 const old={...init(),node:"mill",flags:{dayContact:true}};
 for(const state of [old,go(old,1),go(old,2),go(old,3)]){
   assert.doesNotMatch(text(reload(state)),/thimble|last night|Monday’s telephone|tally|extension|IOU|shop’s address/);
 }
 for(const clan of ["Brujah","Nosferatu","Tzimisce"]){
   const motivation=sireMotive({...old,turned:true,clan});
   assert(motivation.length>70);
   assert.equal(sireEcho({...old,turned:true,clan}),"");
   assert.doesNotMatch(motivation,/bandaged|bolt between|lost pay|tally|rent slip|shop’s address/);
 }
`,{assert,localStorage:{}});
console.log("Sire encounters, all 16 decision combinations, business dates, human exits, recall and old saves passed.");
