const vm=require("node:vm"),fs=require("node:fs"),assert=require("node:assert/strict");
let data={};
const localStorage={getItem:key=>data[key]||null,setItem:(key,value)=>{data[key]=value;}};
const source=require("./load.cjs")({town:true,art:true})+fs.readFileSync("dist/town-ui.js","utf8");
vm.runInNewContext(source+`
const run=(t,...args)=>{const r=townPerform(t,...args);assert(r.ok,r.msg);return r;};
const t=initialTown(),war={...init(),node:"warCouncil",turned:true,flags:{nightsDone:"stay",hunterDone:"call",shopTaken:true}};
assert(!townPerform(t,"fundWar",WAR_PRICE).ok);
townSyncStory(t,war);
assert.equal(t.deadline.last,2);
assert(!townPerform(t,"buy","candles",3).ok);
run(t,"open");assert(t.cash<WAR_PRICE);
run(t,"travel","market");run(t,"work");
assert(!townPerform(t,"work").ok);
run(t,"fundWar",WAR_PRICE);
run(t,"day");
townSyncStory(t,{...war,node:"warPrep"});
assert(lastShopDay(t));assert(!townPerform(t,"day").ok);
assert.equal(t.day,2);
townSyncStory(t,{...war,node:"warAfter"});
assert(!townPerform(t,"relief","stock").ok);
const aftermath={...war,node:"end",flags:{...war.flags,warDone:"depart",warWatch:true,ghoulTerms:"care",millLost:true,courtDebt:true}};
townSyncStory(t,aftermath);
assert.equal(overhead(t),390);
assert(!townPerform(t,"open").ok);
run(t,"day");
townSyncStory(t,aftermath);
assert.notEqual(t.reviewHold,t.day);
assert(t.aftermath.remote);
const fresh=initialTown();
townSyncStory(fresh,war);
run(fresh,"relief","stock");
assert(!townPerform(fresh,"relief","beds").ok);
assert.equal(townSupport(fresh).allies,1);
assert.equal(townSupport(fresh).shelter,true);
assert.equal(townSupport(fresh).standing,3);
run(fresh,"room","haven");
assert.equal(townSupport(fresh).role,"haven");
assert(!townPerform(fresh,"room","network").ok);
townSyncStory(fresh,{...war,runId:"new-game",node:"square",turned:false,flags:{shopTaken:true}});
assert.equal(townSupport(fresh).role,null);assert.equal(fresh.cash,80);
assert(!fresh.deadline&&!fresh.relief);
assert(!canTown({...war,flags:{shopTaken:true,lostSelf:true}}));
assert(!canTown({...war,flags:{shopTaken:true,finalDeath:true}}));

const diary=initialTown();
diary.maxChapter=4;
run(diary,"day");
assert.equal(arcStatus(diary,"archive"),"ready");
for(const i of [0,1,2]){
 const step=ARCS.archive.steps[i];
 run(diary,"travel",step.place);
 run(diary,"arc","archive",1);
}
assert(townSupport(diary).proof);
const loyal=initialTown(),lost=initialTown();
run(lost,"price","tea",1);run(lost,"open");run(lost,"price","tea",-1);
run(loyal,"open");
assert(!lost.regulars.nell.happy);assert(loyal.regulars.nell.happy);
for(let i=0;i<7;i++){run(loyal,"day");run(lost,"day");}
assert(demand(loyal,"tea")>demand(lost,"tea"));
for(const [id,p] of Object.entries(PEOPLE)){
 if(!p.hello)continue;
 const ledger=initialTown();ledger.maxChapter=6;run(ledger,"travel",p.place);
 const replies=new Set();
 for(let day=1;day<=10;day++){
   const line=run(ledger,"talk",id).msg;
   assert(!replies.has(line));replies.add(line);
   run(ledger,"day");
 }
}
const pending={...initialTown(),place:"archive",day:2,maxChapter:4,cash:91};
delete pending.visits;delete pending.regulars;delete pending.conversations;
localStorage.setItem(TOWNKEY,JSON.stringify(pending));
assert.equal(readTown().cash,91);
const stub=()=>({dataset:{},addEventListener(){},innerHTML:"",hidden:false});
const shell=stub(),nav=stub(),sceneArt=stub();
const ui=()=>createTownUI({getStory:()=>war,onStory(){},shell,nav,sceneArt});
let game=ui();game.show("town",false);
assert.match(shell.innerHTML,/Owen finds the second document/);
assert(!shell.innerHTML.includes("Reread this scene"));
game.show("leads",false);game.show("town",false);
assert.match(shell.innerHTML,/Look around again/);
assert.match(shell.innerHTML,/Reread this scene/);
const hidden=markup=>markup.replace(/<details[^>]*>[\\s\\S]*?<\\/details>/g,"");
assert(!hidden(shell.innerHTML).includes("Owen finds the second document"));
game=ui();game.show("town",false);
assert(!hidden(shell.innerHTML).includes("Owen finds the second document"));
assert(hidden(shell.innerHTML).includes("Keep the original safe"));
for(const name of ["shop","town","contacts","inventory","leads"])game.show(name,false);
`,{assert,localStorage});
console.log("Town deadlines, emergency relief, shop roles, customer memory, war costs, transcript, legacy saves and repeat visits passed.");
