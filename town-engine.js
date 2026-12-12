"use strict";
const TOWNKEY="midnight-ledger-fenmere-town-v1";
const TOWNLIMIT=5;
const between=(n,a,b)=>Math.max(a,Math.min(b,n));
const initialTown=()=>({version:1,day:1,ap:TOWNLIMIT,cash:38,buffer:0,rep:1,place:"shop",items:{tea:5,candles:4,preserves:4,repair:0},prices:Object.fromEntries(Object.entries(STOCK).map(([k,v])=>[k,v.standard])),gear:["key","notebook"],contacts:{},orders:[],stages:{},marks:{},sold:{},accepted:{},used:{},opened:false,daysOpened:0,upgrades:{},policy:null,maxChapter:0,totals:{sales:0,spent:0},lastSale:null,log:[],movement:0});
function readTown(){
  try{const x=JSON.parse(localStorage.getItem(TOWNKEY));return x?.version===1&&x.items&&x.contacts&&Array.isArray(x.log)?x:initialTown();}catch{return initialTown();}
}
// Town milestones retain their original meaning and saved numbers across the expanded chapters.
function townBeat(s){const ch=SCENES[s.node]?.ch??0;return s.node==="end"||ch>=9?6:([0,1,1,2,3,3,4,4,5][ch]??0);}
function canTown(s){
  // Existing saves already beyond the handover keep their town access.
  return s.flags?.shopTaken===true||s.node==="end"||(townBeat(s)>=1&&s.node!=="morning"&&s.node!=="shopfront");
}
function townPlaces(t){return ["shop","market","inn","bridge","repair",...(t.maxChapter>=1?["church","archive"]:[]),...(t.maxChapter>=4?["mill","bank"]:[])];}
function townForecast(t){return DAYS[(t.day-1)%DAYS.length];}
function fmt(v){return "£"+v.toLocaleString("en-GB");}
function townTrust(t,id){return t.contacts[id]||0;}
function townReputation(t,amt){t.rep=between(t.rep+amt,0,20);}
function townFavor(t,id){if(PEOPLE[id])t.contacts[id]=between(townTrust(t,id)+1,1,6);}
function addGear(t,id){if(GEAR[id]&&!t.gear.includes(id))t.gear.push(id);}
function allowedStock(t,id){return !!STOCK[id]&&(id!=="repair"||!!t.upgrades.counter);}
function unitCost(t,id){let p=STOCK[id].cost;return Math.max(1,p-(townTrust(t,id==="repair"?"mara":"elsie")>=4?1:0)-(t.policy==="independent"?1:0));}
function maxStock(t){return t.upgrades.shelves?42:25;}
function contractAvailable(t,id){const c=CONTRACTS[id];return !!c&&townTrust(t,id)>0&&allowedStock(t,c.item)&&(!t.sold[id]||t.day>=t.sold[id]+3);}
function townNote(t,msg){t.log.unshift({day:t.day,msg});t.log.length=Math.min(t.log.length,75);return msg;}
function arcCount(t){return Object.keys(ARCS).filter(id=>t.stages[id]>=ARCS[id].steps.length).length;}
function arcStatus(t,id){const a=ARCS[id];if(!a)return "locked";const n=t.stages[id]||0;if(n===a.steps.length)return "done";if(n>0)return "active";return t.maxChapter>=a.chapter&&t.day>=a.day&&arcCount(t)>=(a.needs||0)?"ready":"locked";}
const UPGRADES={
 shelves:{name:"Stockroom shelving",cost:30,desc:"Holds up to 42 units of each product instead of 25; adds a little display space."},
 counter:{name:"Repair counter",cost:35,desc:"Unlocks repaired radios and Mara’s commercial order."},
 clerk:{name:"Hire a shop assistant",cost:25,desc:"Open in one action instead of two. Pay £4 in wages each time you open."}
};
function arcChoiceAllowed(t,e){return !e.requiresAny||e.requiresAny.some(mark=>t.marks[mark]);}
function arcOutcome(t,id){return ARCS[id]?.endings?.[t.marks[id+"Outcome"]];}
function arcText(t,id,step){
 const extras=(step.variants||[]).filter(([mark])=>t.marks[mark]).map(([,copy])=>copy);
 if(step===ARCS[id].steps[ARCS[id].steps.length-1]&&arcOutcome(t,id))extras.unshift(arcOutcome(t,id)[1]);
 return [step.body,...extras].join("\n\n");
}
function openingCost(t){return t.upgrades.clerk?1:2;}
function wages(t){return t.upgrades.clerk?4:0;}
function reserve(t,id){return t.orders.filter(x=>x.id===id).reduce((a,b)=>a+b.qty,0);}
function demand(t,id){
 const st=STOCK[id], delta=t.prices[id]-st.standard;
 return between((id==="repair"?1:2)+(townForecast(t).boost[id]||0)+Math.floor(t.rep/5)+(t.policy==="independent"?1:0)+(t.upgrades.shelves?1:0)+(delta<0?1:0)-Math.ceil(Math.max(delta,0)/2),0,11);
}
function townPerform(t,type,a,b){
 const needs=amount=>t.ap>=amount;
 const deny=msg=>({ok:false,msg});
 const done=msg=>({ok:true,msg:townNote(t,msg)});
 const pass=msg=>({ok:true,msg});
 const spend=amount=>{t.cash-=amount;t.totals.spent+=amount;};
 const earn=amount=>{t.cash+=amount;t.totals.sales+=amount;};
 if(type==="fundWar"){
   if(a!==32||t.cash<a)return deny("Not enough shop cash for the security contract.");
   spend(a);return done("Paid "+fmt(a)+" for the Bellwick evacuation security contract.");
 }
 if(type==="travel"){
   if(!townPlaces(t).includes(a))return deny("That part of town isn’t open yet.");
   t.place=a;t.movement++;return pass("You’re at "+PLACES[a].name+".");
 }
 if(type==="price"){
   if(!allowedStock(t,a)||![1,-1].includes(b))return deny("That shelf isn’t available.");
   t.prices[a]=between(t.prices[a]+b,STOCK[a].min,STOCK[a].max);return pass(STOCK[a].name+" now cost "+fmt(t.prices[a])+" each.");
 }
 if(type==="talk"||type==="gift"){
   const p=PEOPLE[a];if(!p||t.place!==p.place)return deny("Go to their location to meet them.");
   if(!needs(1))return deny("No time left. Start the next day.");
   if(t.used[a])return deny("You’ve already spent time with "+p.name+" today.");
   if(type==="gift"&&!t.items[p.gift])return deny("You don’t have that item.");
   const wasKnown=townTrust(t,a)>0;
   if(type==="gift"){t.items[p.gift]--; townFavor(t,a); if(t.policy==="refuge")townReputation(t,1);}
   townFavor(t,a);t.used[a]=true;t.ap--;
   if(a==="lewis"&&townTrust(t,a)>=3)addGear(t,"torch");
   const reply=townTrust(t,a)>=3?p.friendly:p.hello;
   return done((wasKnown?"":"“"+p.name+".” "+p.name.split(" ")[0]+" gives you their name before going back to work. ")+reply);
 }
 if(type==="buy"||type==="order"){
   if(!allowedStock(t,a)||!Number.isInteger(b)||b<1||b>12)return deny("That product isn’t available.");
   if(!needs(1))return deny("Stocking takes one action.");
   const total=unitCost(t,a)*b;
   if(t.cash<total)return deny("Not enough cash for that stock.");
   if(t.items[a]+reserve(t,a)+b>maxStock(t))return deny("There isn’t room for that order.");
   spend(total);t.ap--;
   if(type==="buy"){t.items[a]+=b;return done("Restocked "+b+" × "+STOCK[a].name+" for "+fmt(total)+".");}
   t.orders.push({id:a,qty:b,day:t.day+1});return done("Ordered "+b+" × "+STOCK[a].name+" for "+fmt(total)+". It arrives tomorrow.");
 }
 if(type==="open"){
   const cost=openingCost(t);
   if(t.opened)return deny("You’ve already traded today.");
   if(!needs(cost))return deny("You need "+cost+" actions to open.");
   if(t.cash<wages(t))return deny("You need "+fmt(wages(t))+" for your assistant’s shift.");
   if(!Object.keys(STOCK).some(k=>allowedStock(t,k)&&t.items[k]>0))return deny("Stock at least one shelf before opening.");
   t.ap-=cost;t.opened=true;t.daysOpened++;
   let revenue=0, sold=0, lines=[], fair=0;
   for(const id of Object.keys(STOCK)){
     if(!allowedStock(t,id))continue;
     const units=Math.min(t.items[id],demand(t,id));t.items[id]-=units;
     if(units){const rev=units*t.prices[id];revenue+=rev;sold+=units;fair+=t.prices[id]<=STOCK[id].standard?units:0;lines.push({id,units,rev});}
   }
   const labour=wages(t);spend(labour);earn(revenue);
   if(fair>=5)townReputation(t,1);
   if(sold>0&&fair===0)townReputation(t,-1);
   t.lastSale={day:t.day,revenue,labour,lines,sold};
   return done("Closed the till: "+sold+" sold, "+fmt(revenue)+" revenue"+(labour?" and "+fmt(labour)+" wages.":"."));
 }
 if(type==="upgrade"){
   const u=UPGRADES[a];if(!u||t.upgrades[a])return deny("This upgrade is already installed or unavailable.");
   if(!needs(1)||t.cash<u.cost)return deny("You need one action and "+fmt(u.cost)+".");
   if(a==="counter"&&townTrust(t,"mara")<2)return deny("You need Rapport 2 with Mara.");
   if(a==="clerk"&&t.daysOpened<2)return deny("Open the shop twice before hiring.");
   spend(u.cost);t.ap--;t.upgrades[a]=true;return done(u.name+" is now active.");
 }
 if(type==="accept"){
   if(!contractAvailable(t,a)||t.accepted[a])return deny("There is no new order from that person right now.");
   t.accepted[a]=true;return done("Accepted order: "+CONTRACTS[a].title+".");
 }
 if(type==="fulfill"){
   const c=CONTRACTS[a];if(!c||!t.accepted[a]||t.place!==PEOPLE[a].place)return deny("Accept the order and go to the recipient first.");
   if(!needs(1)||t.items[c.item]<c.qty)return deny("You need one action and the items they ordered.");
   t.ap--;t.items[c.item]-=c.qty;earn(c.reward);townFavor(t,a);townReputation(t,1);
   delete t.accepted[a];t.sold[a]=t.day;return done("Delivered "+c.title.toLowerCase()+" for "+fmt(c.reward)+".");
 }
 if(type==="donate"){
   if(!allowedStock(t,a)||t.items[a]<1||!needs(1))return deny("You need one item and one action.");
   t.ap--;t.items[a]--;townReputation(t,t.policy==="refuge"?2:1);
   return done("You left "+STOCK[a].name.toLowerCase()+" on the community shelf.");
 }
 if(type==="work"){
   if(!needs(1))return deny("No time left today.");
   t.ap--;t.cash+=8;return done("Helped unload a delivery. Earned £8 outside the shop.");
 }
 if(type==="day"){
   t.day++;t.opened=false;t.used={};t.ap=TOWNLIMIT;
   const arrivals=t.orders.filter(x=>x.day<=t.day); t.orders=t.orders.filter(x=>x.day>t.day);
   for(const x of arrivals)t.items[x.id]+=x.qty;
   if((t.day-1)%7===0){
     const due=t.buffer+(t.policy==="cooperative"?12:18), paid=Math.min(t.cash,due);
     spend(paid);t.buffer=due-paid;
     townNote(t,"Weekly overhead: "+fmt(paid)+" paid"+(t.buffer?", "+fmt(t.buffer)+" carried to next week.":"."));
   }else if(t.buffer&&t.cash){const paid=Math.min(t.buffer,t.cash);spend(paid);t.buffer-=paid;townNote(t,"Paid "+fmt(paid)+" toward outstanding overhead.");} 
   return done("Day "+t.day+" · "+townForecast(t).name+(arrivals.length?" · Supplier delivery received.":"."));
 }
 if(type==="arc"){
   const arc=ARCS[a];const state=arcStatus(t,a); const n=t.stages[a]||0;
   const step=arc?.steps[n], choice=step?.choices[b], e=choice?.e;
   if((state!=="ready"&&state!=="active")||!step||step.place!==t.place||!e)return deny("This lead isn’t available here.");
   if(!arcChoiceAllowed(t,e))return deny("This option needs more evidence or a witness.");
   if(!arc.afterHours&&!needs(1))return deny("Following a lead takes one action.");
   if(e.pay&&t.cash<e.pay)return deny("Not enough cash for this choice.");
   if(e.stock&&t.items[e.stock[0]]<e.stock[1])return deny("You’re short on the needed stock.");
   const next=e.jump??(n+1);
   if(!arc.afterHours)t.ap--;
   t.stages[a]=next;
   t.seenLeadScenes??={};
   (t.seenLeadScenes[a]??={})[n]=true;
   for(const id of step.meet||[])if(!townTrust(t,id))townFavor(t,id);
   if(e.outcome&&arc.endings?.[e.outcome])t.marks[a+"Outcome"]=e.outcome;
   if(e.pay)spend(e.pay);
   if(e.stock)t.items[e.stock[0]]-=e.stock[1];
   if(e.add)t.items[e.add[0]]=Math.min(maxStock(t)-reserve(t,e.add[0]),t.items[e.add[0]]+e.add[1]);
   if(e.favor)townFavor(t,e.favor);
   if(e.gear)addGear(t,e.gear);
   if(e.reputation)townReputation(t,e.reputation);
   if(e.mark)t.marks[e.mark]=true;
   if(e.policy)t.policy=e.policy;
   const progress=next===arc.steps.length?"Resolved: "+arc.title+".":"Next: "+PLACES[arc.steps[next].place].name+".";
   return {...done(choice.after+" "+progress),narration:choice.after,progress};
 }
 return deny("That action isn’t available.");
}
