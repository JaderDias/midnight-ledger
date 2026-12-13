"use strict";
const TOWNKEY="midnight-ledger-fenmere-town-v1";
const TOWNLIMIT=5;
const between=(n,a,b)=>Math.max(a,Math.min(b,n));
const initialTown=()=>({version:2,day:1,ap:TOWNLIMIT,cash:200,buffer:0,rep:1,place:"shop",items:Object.fromEntries(Object.entries(STOCK).map(([k,v])=>[k,v.initial])),prices:Object.fromEntries(Object.entries(STOCK).map(([k,v])=>[k,v.standard])),gear:["key","notebook"],contacts:{},orders:[],stages:{},marks:{},sold:{},accepted:{},used:{},opened:false,daysOpened:0,upgrades:{},policy:null,maxChapter:0,totals:{sales:0,spent:0},lastSale:null,log:[],movement:0,visits:{},conversations:{},regulars:{},room:null,relief:false,deadline:null,aftermath:null,holdings:{shop:{managed:false}},receipts:[],managerReport:"",storyDate:-1,advanced:false,phase:null,delays:{},rounds:0});
// Convert a pre-hourly-wage ledger exactly once. Retain original dated receipts.
function upgradeLedger(t){
 t.version=2;
 t.cash*=10;t.buffer*=10;t.totals.sales*=10;t.totals.spent*=10;
 if(t.aftermath){
   t.aftermath.costs*=10;
   t.aftermath.effects=t.aftermath.effects.map(msg=>msg.replace(/£(\d+)/g,(_,n)=>fmt(n*10)));
 }
 t.items.groceries=STOCK.groceries.initial;
 t.prices.groceries=STOCK.groceries.standard;
 const packs={tea:5,candles:4,preserves:4,repair:1};
 for(const [id,n] of Object.entries(packs))t.items[id]=(t.items[id]||0)*n;
 for(const order of t.orders)order.qty*=packs[order.id]||1;
 for(const [key,oldRate,oldLot] of [["bakery",4,4],["laundry",7,3],["press",10,3]]){
   const h=t.holdings[key],f=FIRMS[key];
   if(h){h.rate+=f.rate-oldRate;h.stock=Math.round(h.stock*f.stock/oldLot);}
 }
 if(t.lastSale)t.lastSale.legacy=true;
 for(const receipt of t.receipts)receipt.legacy=true;
 t.managerReport="";
 townNote(t,"The new accounts use hourly pay. Cash, totals and bills have been multiplied by ten. Stock now counts individual sales. Earlier receipts show the original amounts.");
}
function readTown(){
  try{
    const x=JSON.parse(localStorage.getItem(TOWNKEY));
    if(![1,2].includes(x?.version)||!x.items||!x.contacts||!Array.isArray(x.log))return initialTown();
    const town={...initialTown(),...x};
    // The previous save recorded dialogue in the ledger, without a visit count.
    if(!x.conversations)for(const [id,p] of Object.entries(PEOPLE)){
      if(!p.hello)continue;
      const heard=line=>x.log.some(entry=>entry.msg?.includes(line));
      if(heard(p.friendly))town.conversations[id]=3;
      else if(heard(p.hello))town.conversations[id]=1;
    }
    if(town.version===1){
      upgradeLedger(town);
      try{localStorage.setItem(TOWNKEY,JSON.stringify(town));}catch{/* Retry on the next save. */}
    }
    return town;
  }catch{return initialTown();}
}
// Town milestones retain their original meaning and saved numbers across the expanded chapters.
function townBeat(s){const ch=SCENES[s.node]?.ch??0;return s.node==="end"||ch>=9?6:([0,1,1,2,3,3,4,4,5][ch]??0);}
function canTown(s){
  if(s.flags?.finalDeath||s.flags?.lostSelf)return false;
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
function maxStock(t,id){return STOCK[id].capacity*(t.upgrades.shelves?2:1);}
function contractAvailable(t,id){const c=CONTRACTS[id];return !!c&&townTrust(t,id)>0&&allowedStock(t,c.item)&&(!t.sold[id]||t.day>=t.sold[id]+3);}
function townNote(t,msg){t.log.unshift({day:t.day,msg});t.log.length=Math.min(t.log.length,75);return msg;}
function arcCount(t){return Object.keys(ARCS).filter(id=>t.stages[id]>=ARCS[id].steps.length).length;}
function arcStatus(t,id){const a=ARCS[id];if(!a)return "locked";const n=t.stages[id]||0;if(n===a.steps.length)return "done";if(n>0)return "active";return t.maxChapter>=a.chapter&&t.day>=a.day&&arcCount(t)>=(a.needs||0)?"ready":"locked";}
const UPGRADES={
 shelves:{name:"Stockroom shelving",cost:300,desc:"Double capacity on every shelf and let Jo put out twice as much stock."},
 counter:{name:"Repair counter",cost:350,desc:"Unlocks repaired radios and Mara’s commercial order."},
 clerk:{name:"Hire a shop assistant",cost:250,desc:"An assistant covers four hours at £10 an hour. Open in one action yourself or split the shift with Jo."}
};
function depositNeeds(t){
 const m=t.marks,missing=[];
 if(!(m.wenWitness||m.depositWitness||m.depositRiverWitness||m.depositAnca))missing.push("a witness");
 if(!(m.depositEvidence||m.depositWritten||t.gear.includes("twoSignatures")))missing.push("written proof");
 return missing.join(" and ");
}
function arcChoiceAllowed(t,e){return !e.requiresAccord||!depositNeeds(t);}
function arcOutcome(t,id){return ARCS[id]?.endings?.[t.marks[id+"Outcome"]];}
function arcText(t,id,step){
 const extras=(step.variants||[]).filter(([mark])=>t.marks[mark]).map(([,copy])=>copy);
 if(step===ARCS[id].steps[ARCS[id].steps.length-1]&&arcOutcome(t,id))extras.unshift(arcOutcome(t,id)[1]);
 return [step.body,...extras].join("\n\n");
}
function openingCost(t){return t.upgrades.clerk||t.aftermath?.ward?1:2;}
function shiftPayroll(t,key="shop",managed=t.holdings[key].managed){
 const firm=FIRMS[key], clerk=key==="shop"&&t.upgrades.clerk?SHIFT_HOURS/2:0;
 const payroll=[];
 if(managed)payroll.push({role:firm.manager,hours:SHIFT_HOURS-clerk,rate:firm.hourly});
 if(clerk)payroll.push({role:"Assistant",hours:clerk,rate:STAFF_RATE});
 if(!managed&&key!=="shop")payroll.push({role:"Counter staff",hours:SHIFT_HOURS,rate:STAFF_RATE});
 return payroll;
}
function payrollTotal(rows){return rows.reduce((n,row)=>n+row.hours*row.rate,0);}
function payrollText(rows){return rows.map(row=>row.role+" · "+row.hours+"h × "+fmt(row.rate)+"/h = "+fmt(row.rate*row.hours)).join(" · ");}
function wages(t){return payrollTotal(shiftPayroll(t));}
function reserve(t,id){return t.orders.filter(x=>x.id===id).reduce((a,b)=>a+b.qty,0);}
// Each shift taken ahead of the story displaces a specific preparation.
// The cost survives a new chapter, even if the affected roll is still to come.
const TIME_PRESSURE={
 search:{title:"Ada is missing",risks:[
   ["The reservoir rises before you can scout the landing. Crossing the lower gate gets harder.",["landing"]],
   ["The night porter gets a head start. Stopping the lockdown gets harder.",["lockdown"]],
   ["A second watch arrives. Getting people through the service gate gets harder.",["gatehouse"]]
 ]},
 inspection:{title:"Inspection approaching",risks:[
   ["The depot loses a driver. Getting through the roadblock gets harder.",["cross"]],
   ["The last courier leaves without your evidence. The final check gets harder.",["public","court","escape"]]
 ]},
 night:{title:"Witnesses under watch",risks:[
   ["A witness is followed home. Protecting the others gets harder.",["darkCourt","darkNetwork"]],
   ["The county gets a copy of the register. Keeping the witnesses safe during the review gets harder.",["hunterDepot","hunterInn"]]
 ]},
 war:{title:"Refugees arriving",risks:[
   ["The first convoy leaves without you. Holding the town gets harder.",["warDeployment"]]
 ]}
};
function pressurePhase(s,chapter){
 if(!canTown(s))return null;
 if(s.node==="end")return !s.turned||s.flags.warDone?"rounds":s.flags.hunterDone?"war":"night";
 if(chapter>=13)return "war";
 if(chapter>=9)return "night";
 if(chapter>=5||s.node==="ada")return "inspection";
 return "search";
}
function timeRisk(t){return TIME_PRESSURE[t.phase]?.risks[t.delays[t.phase]||0];}
function pressureLabel(t){
 const phase=TIME_PRESSURE[t.phase];
 if(!phase)return "";
 const used=t.delays[t.phase]||0;
 const search=t.phase==="search"?" · Search day "+(1+Math.max(0,Math.min(3,t.storyDate+Number(t.advanced))))+" of 4":"";
 return phase.title+search+" · "+used+" "+(used===1?"delay":"delays");
}
function lostChecks(t){
 const checks=[];
 for(const [id,phase] of Object.entries(TIME_PRESSURE)){
   for(const [,nodes] of phase.risks.slice(0,t.delays[id]||0))checks.push(...nodes);
 }
 return checks;
}
// Once the main threats are resolved, each business takes a turn on the
// delivery rota. There is always a way through with an empty till and no AP.
function deliveryRound(t){
 if(t.phase!=="rounds")return null;
 const requests=[
   ["The inn needs hot suppers taken up to the farms.",8],
   ["The clinic has clean linen waiting for the valley households.",6],
   ["The market has a full load of groceries for the lower ward.",7]
 ];
 const [request,hours]=requests[Math.floor(t.rounds/3)%requests.length];
 const drivers=Object.keys(t.holdings).length;
 return {request,hours,drivers,price:drivers*(hours*STAFF_RATE+40),remaining:2-t.rounds%3};
}
function advanceTown(t,choice){
 if(lastShopDay(t))return {ok:false,msg:"No time for another shop day. Return to the story."};
 const round=deliveryRound(t),risk=timeRisk(t);
 let note="";
 if(round?.remaining===0){
   if(choice==="cover"){
     if(t.cash<round.price)return {ok:false,msg:"Not enough cash for the drivers."};
     t.cash-=round.price;t.totals.spent+=round.price;
     note="Paid "+fmt(round.price)+" for drivers and fuel. The shops can trade today.";
   }else if(choice==="deliver"){
     t.deliveryDay=t.day+1;
     note="The shops are closed for deliveries today. You have two other actions.";
   }else return {ok:false,msg:"Choose who will cover the delivery round."};
 }else if(risk){
   t.delays[t.phase]=(t.delays[t.phase]||0)+1;
   note=risk[0]+" +1 difficulty.";
 }
 if(round)t.rounds++;
 t.advanced=!!risk;
 if(note)townNote(t,note);
 const report=nextBusinessDay(t);
 return {ok:true,msg:note?note+" "+report:report};
}
function townSyncStory(t,s){
 const f=s.flags||{},chapter=SCENES[s.node]?.ch??-1;
 const run=s.runId||"legacy";
 if(t.storyRun!==run){
   // Only a confirmed restart starts a clean ledger. A save from before
   // run IDs existed can still attach its town without losing progress.
   if(s.restarted){
     for(const key of Object.keys(t))delete t[key];
     Object.assign(t,initialTown());
   }
   t.storyRun=run;t.room=null;t.relief=false;t.deadline=null;t.aftermath=null;
   t.reviewHold=null;t.reviewed=false;
   t.storyDate=-1;t.advanced=false;t.managerReport="";t.delays={};t.rounds=0;t.deliveryDay=null;
 }
 t.phase=pressurePhase(s,chapter);
 // Manual shifts and orders need a fresh day too. Leave an untouched
 // shop dormant. Never settle twice if the player already traded ahead.
 const index=BUSINESS_DATES.findIndex(group=>group.includes(s.node));
 const date=s.node==="warPrep"&&f.warAssets?.length?index+1:index;
 if(canTown(s)&&date>t.storyDate){
   const trading=managerCount(t)>0||t.ap<TOWNLIMIT||t.daysOpened||t.orders.length||t.reviewHold===t.day;
   if(t.storyDate>=0&&!t.advanced&&trading)nextBusinessDay(t);
   t.storyDate=date;t.advanced=false;
 }
 const preparing=!!s.turned&&!!f.hunterDone&&!f.warDone&&!f.lostSelf&&!f.finalDeath;
 let window=null;
 if(preparing&&s.node==="end")window=["review","The county review",0];
 else if(preparing)window=["war","Refugees arriving",1];
 else if(["tape","knock","landing","culvert","witness","ada","lenore","ledger","lockdown","gatehouse"].includes(s.node))window=["rescue","Reservoir watch",0];
 else if(["plan","porches","press","bridge","cross","public","court","escape"].includes(s.node))window=["inspection","Inspection at dawn",0];
 else if(chapter===12||s.node==="nightFinish"||s.node==="end"&&s.turned&&f.nightsDone&&!f.warDone)window=["review","The county review",0];
 if(!window)t.deadline=null;
 else if(window[0]!==t.deadline?.id)t.deadline={id:window[0],title:window[1],last:t.day+window[2]};
 t.turned=!!s.turned;
 t.preparing=preparing&&["warCouncil","warPrep"].includes(s.node);
 if(preparing&&!t.preparing)t.deadline.last=t.day;
 t.supplyIssue=preparing?"candles":chapter===12?"tea":t.deadline?.id==="inspection"?"preserves":null;
 if(!t.reviewed&&(f.reviewAppealed||f.lineSuspended||f.transferDelayed||s.exposure>=3)){
   t.reviewed=true;t.reviewHold=t.day;
   townNote(t,"Inspectors have sealed the till for today. Market work and personal orders are still available.");
 }
 if(f.warDone&&!f.lostSelf&&!f.finalDeath&&!t.aftermath){
   const effects=[];
   if(f.millLost&&!t.relief&&!f.valleyBeds)effects.push("Overflow beds at the inn cost £80 a week.");
   if(f.ghoulTerms==="care")effects.push("The company has a standing supper order for £40 a week.");
   if(f.ghoulTerms==="bind")effects.push("The company works under compulsion. Your reputation falls by two.");
   if(f.ghoulTerms==="release")effects.push("The company pools its supplies with the shop. People come in to say thanks.");
   if(f.wardRoom)effects.push("Anca’s ward has a key of his own. He opens the back room for deliveries.");
   if(f.courtDebt)effects.push("The Camarilla collects £60 each week on your debt.");
   if(f.warWatch)effects.push("The county seals the till until the next shop day.");
   if(f.warExile||f.warDone==="depart")effects.push("Ada runs the counter. You direct the business by letter.");
   t.aftermath={effects,remote:!!f.warExile||f.warDone==="depart",ward:!!f.wardRoom,
    costs:(f.millLost&&!t.relief&&!f.valleyBeds?80:0)+(f.ghoulTerms==="care"?40:0)+(f.courtDebt?60:0)};
   if(f.warWatch)t.reviewHold=t.day;
   townReputation(t,(f.warHeld?1:0)+(f.ghoulTerms==="release"?2:f.ghoulTerms==="bind"?-2:0)+(f.recovered?1:0));
   townNote(t,"The first delivery after the siege came with a change of accounts. "+effects.join(" "));
 }
}
function townSupport(t){
 return {cash:t.cash,hasTownProgress:t.maxChapter>0||t.day>1||t.log.length>0||Object.keys(t.holdings).length>1,
   timePressure:pressureLabel(t),delayedChecks:lostChecks(t),proof:t.gear.includes("transcript"),community:!!t.marks.communityShelf||t.rep>=7,
   road:t.gear.includes("torch")||!!t.marks.publicRoutes,standing:t.rep,role:t.turned?t.room:null,
   allies:Object.values(t.contacts).filter(x=>x>=3).length+Number(t.relief),shelter:t.relief,
   treaty:t.marks.depositOutcome==="treaty",
   managedCount:managerCount(t),businessCount:Object.keys(t.holdings).length,managerReport:t.managerReport};
}
function overhead(t){return (t.policy==="cooperative"?140:210)+(t.aftermath?.costs||0);}
function lastShopDay(t){
 if(t.deadline&&t.day>=t.deadline.last)return true;
 return !!TIME_PRESSURE[t.phase]&&(t.advanced||!timeRisk(t));
}
function shortage(t,id){
 if(t.supplyIssue===id)return "Reserved for the emergency";
 if(townForecast(t).short===id)return "Unavailable today";
 return "";
}
function regular(t){
 const id=["nell","colm","elsie","owen","lewis",t.maxChapter>=4?"lenore":"elsie","mara"][(t.day-1)%7];
 const p=PEOPLE[id], item=id==="lenore"||id==="elsie"?"preserves":p.gift;
 const name=townTrust(t,id)?p.name.split(" ")[0]:"The "+p.role.toLowerCase();
 return {id,item,name,limit:STOCK[item].standard+(townTrust(t,id)>=3?1:0),history:t.regulars[id]};
}
function demand(t,id,price=t.prices[id]){
 const st=STOCK[id], delta=price-st.standard;
 const customer=regular(t),memory=customer.item===id&&customer.history?(customer.history.happy?1:-1):0;
 const base=Array.isArray(st.daily)?st.daily[(t.day-1)%7]:st.daily;
 const boost=(townForecast(t).boost[id]||0)+Math.floor(t.rep/7)+(t.policy==="independent"?1:0)+memory;
 return Math.max(0,base+(boost-delta)*st.step);
}
function townPerform(t,type,a,b){
 const needs=amount=>t.ap>=amount;
 const deny=msg=>({ok:false,msg});
 const done=msg=>({ok:true,msg:townNote(t,msg)});
 const pass=msg=>({ok:true,msg});
 const spend=amount=>{t.cash-=amount;t.totals.spent+=amount;};
 const earn=amount=>{t.cash+=amount;t.totals.sales+=amount;};
 if(type==="acquire"){
   const firm=FIRMS[a];
   if(!Object.hasOwn(FIRMS,a)||t.holdings[a])return deny("Choose a business for sale.");
   if(t.cash<firm.price)return deny("The till cannot cover that purchase.");
   spend(firm.price);
   t.holdings[a]={stock:firm.stock,rate:firm.rate,managed:true};
   return done("You bought "+firm.name+" for "+fmt(firm.price)+". "+firm.manager+" has the keys. You can take over at any time.");
 }
 if(type==="appoint"||type==="dismiss"){
   if(!Object.hasOwn(t.holdings,a)||!Object.hasOwn(FIRMS,a))return deny("You do not own this business.");
   const managed=type==="appoint";
   if(t.holdings[a].managed===managed)return deny("That arrangement is already in effect.");
   t.holdings[a].managed=managed;
   return done(FIRMS[a].manager+(managed?" will close the till each day at ":" handed back the keys to ")+FIRMS[a].name+".");
 }
 if(["shift","branchStock","branchPrice"].includes(type)){
   if(a==="shop"||!Object.hasOwn(t.holdings,a)||!Object.hasOwn(FIRMS,a))return deny("Choose one of your other shops.");
   const h=t.holdings[a],firm=FIRMS[a];
   if(h.managed)return deny("Take back the keys before changing this shop.");
   if(type==="branchPrice"){
     if(![1,-1].includes(b))return deny("Choose a price adjustment.");
     h.rate=between(h.rate+b,firm.rate-1,firm.rate+2);return pass(firm.name+" · "+fmt(h.rate)+" per lot.");
   }
   if(!needs(1))return deny("You need one action.");
   if(type==="branchStock"){
     if(t.cash<firm.cost*firm.stock||h.stock>3*firm.stock)return deny("Check the stockroom and available cash.");
     spend(firm.cost*firm.stock);t.ap--;h.stock+=firm.stock;return done(firm.name+" · Restocked "+firm.stock+" "+firm.good+" for "+fmt(firm.cost*firm.stock)+".");
   }
   if(t.deliveryDay===t.day)return deny("Closed for the delivery round.");
   const receipt=tradeBranch(t,a);
   if(!receipt)return deny("Check demand, stock and whether you have already traded.");
   t.ap--;return done(receiptText(receipt));
 }
 if(type==="fundWar"){
   if(a!==WAR_PRICE||t.cash<a)return deny("Not enough shop cash for the security contract.");
   spend(a);return done("Paid "+fmt(a)+" for the Bellwick evacuation security contract.");
 }
 if(type==="room"){
   if(!t.turned||t.room||t.aftermath||!Object.hasOwn(NIGHT_ROOMS,a)||t.cash<120||!needs(1))return deny("The upstairs room needs £120 and an action.");
   t.room=a;t.ap--;spend(120);return done("You fit out the room upstairs. "+NIGHT_ROOMS[a][1]);
 }
 if(type==="relief"){
   if(!t.preparing||t.relief||!needs(1))return deny("No further shelter booking is possible.");
   if(a==="beds"&&t.cash>=90)spend(90);
   else if(a==="stock"&&t.items.candles>=15&&t.items.preserves>=10){t.items.candles-=15;t.items.preserves-=10;}
   else return deny("Insufficient stock or cash for the shelter.");
   t.ap--;t.relief=true;townReputation(t,2);
   return done("Nell puts fresh sheets on the beds under the eaves. One more household can stay in Bellwick.");
 }
 if(type==="travel"){
   if(!townPlaces(t).includes(a))return deny("That part of town isn’t open yet.");
   t.place=a;t.movement++;return pass("You’re at "+PLACES[a].name+".");
 }
 if(t.holdings.shop.managed&&["price","buy","order","open"].includes(type))return deny("Take back the keys to resume trading by hand.");
 if(type==="price"){
   if(!allowedStock(t,a)||![1,-1].includes(b))return deny("That shelf isn’t available.");
   t.prices[a]=between(t.prices[a]+b,STOCK[a].min,STOCK[a].max);return pass(STOCK[a].name+" now cost "+fmt(t.prices[a])+" each.");
 }
 if(type==="talk"||type==="gift"){
   const p=PEOPLE[a];if(!p||t.place!==p.place)return deny("Go to their location to meet them.");
   if(!needs(1))return deny(lastShopDay(t)?"No time left. Return to the story.":"No time left. Start the next day.");
   if(t.used[a])return deny("You’ve already spent time with "+p.name+" today.");
   if(type==="gift"&&!t.items[p.gift])return deny("You don’t have that item.");
   if(type==="gift"){t.items[p.gift]--; townFavor(t,a); if(t.policy==="refuge")townReputation(t,1);}
   townFavor(t,a);t.used[a]=true;t.ap--;
   if(a==="lewis"&&townTrust(t,a)>=3)addGear(t,"torch");
   const n=t.conversations[a]||0, name=p.name.split(" ")[0];
   const response=[p.hello,RETURN_CALLS[a]?.[0],p.friendly,RETURN_CALLS[a]?.[1]];
   t.conversations[a]=n+1;
   const reply=response[n]||[name+" · Day "+t.day,
     type==="gift"?"Received "+STOCK[p.gift].name.toLowerCase():t.accepted[a]?"Checked the outstanding delivery":t.sold[a]?"Last delivery signed for on day "+t.sold[a]:"Caught up on local news",
     "Rapport "+townTrust(t,a)+"/6"].join(" · ");
   return done(reply);
 }
 if(type==="buy"||type==="order"){
   if(!allowedStock(t,a)||!Number.isInteger(b)||b<1||b>maxStock(t,a))return deny("That product isn’t available.");
   if(!needs(1))return deny("Stocking takes one action.");
   if(shortage(t,a))return deny(shortage(t,a)+". Existing orders will arrive as promised.");
   const total=(unitCost(t,a)+(type==="buy"?1:0))*b;
   if(t.cash<total)return deny("Not enough cash for that stock.");
   if(t.items[a]+reserve(t,a)+b>maxStock(t,a))return deny("There isn’t room for that order.");
   spend(total);t.ap--;
   if(type==="buy"){t.items[a]+=b;return done("Restocked "+b+" × "+STOCK[a].name+" for "+fmt(total)+".");}
   t.orders.push({id:a,qty:b,day:t.day+1});return done("Ordered "+b+" × "+STOCK[a].name+" for "+fmt(total)+". It arrives tomorrow.");
 }
 if(type==="open"){
   const cost=openingCost(t);
   if(t.deliveryDay===t.day)return deny("Closed for the delivery round.");
   if(t.reviewHold===t.day)return deny("Inspectors closed the till for today.");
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
   const c=regular(t);
   const happy=t.prices[c.item]<=c.limit&&lines.some(line=>line.id===c.item);
   t.regulars[c.id]={happy,day:t.day};
   const comment=c.name+(happy?" got the "+STOCK[c.item].name.toLowerCase()+" and will bring a neighbor next time.":t.prices[c.item]>c.limit?" went elsewhere after checking the price.":" went away empty-handed.");
   if(!happy)townReputation(t,-1);
   const payroll=shiftPayroll(t),labour=payrollTotal(payroll);
   recordTrade(t,"shop",revenue,0,0,payroll,{sold});
   if(fair>=35&&happy)townReputation(t,1);
   if(happy&&sold>0&&fair===0)townReputation(t,-1);
   t.lastSale={day:t.day,revenue,labour,payroll,lines,sold,comment};
   return done("Closed the till: "+sold+" sold, "+fmt(revenue)+" revenue"+(labour?" and "+fmt(labour)+" wages.":".")+" "+comment);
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
   if(t.place!=="market"||t.used.shift)return deny("There is one delivery shift a day at the market.");
   t.used.shift=true;t.ap--;t.cash+=MARKET_HOURS*STAFF_RATE;return done("Unloaded a delivery. "+payrollText([{role:"Market work",hours:MARKET_HOURS,rate:STAFF_RATE}])+".");
 }
 if(type==="day")return advanceTown(t,a);
 if(type==="arc"){
   const arc=ARCS[a];const state=arcStatus(t,a); const n=t.stages[a]||0;
   const step=arc?.steps[n], choice=step?.choices[b], e=choice?.e;
   if((state!=="ready"&&state!=="active")||!step||step.place!==t.place||!e)return deny("This lead isn’t available here.");
   if(!arcChoiceAllowed(t,e))return deny("Joint custody needs "+depositNeeds(t)+".");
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
   if(e.add)t.items[e.add[0]]=Math.min(maxStock(t,e.add[0])-reserve(t,e.add[0]),t.items[e.add[0]]+e.add[1]);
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


// An explicit day and a story date use exactly the same settlement routine.
// Managers use suppliers' sale-or-return stock and pay from receipts. They
// never spend protected cash or use player actions to keep trading.
function managerCount(t){return Object.values(t.holdings).filter(h=>h.managed).length;}
function branchDemand(t,key,rate=t.holdings[key].rate){
 const firm=FIRMS[key];
 const base=firm.demand[(t.day-1)%7];
 if(!base)return 0;
 const extra=key==="laundry"&&t.preparing?4:key==="press"&&t.deadline?.id==="inspection"?3:0;
 return Math.max(0,base+extra+Math.floor(t.rep/10)*firm.boost-(rate-firm.rate)*firm.sensitivity);
}
function branchQuote(t,key){
 const h=t.holdings[key],f=FIRMS[key];
 if(!h.managed)return h.rate;
 const margin=p=>(p-f.cost)*branchDemand(t,key,p);
 return [f.rate-1,f.rate+1,f.rate+2].reduce((best,p)=>margin(p)>margin(best)?p:best,f.rate);
}
function receiptText(r){
 if(r.reason)return FIRMS[r.key].name+" · "+r.reason;
 return FIRMS[r.key].name+" · "+fmt(r.revenue)+" receipts, "+fmt(r.expenses)+" out, "+fmt(r.net)+" to the till.";
}
function recordTrade(t,key,revenue,supply,rent,payroll,info={}){
 const pay=payrollTotal(payroll),expenses=supply+rent+pay, net=revenue-expenses;
 t.cash+=net;t.totals.sales+=revenue;t.totals.spent+=expenses;
 const r={key,day:t.day,revenue,supply,rent,pay,payroll,expenses,net,managed:t.holdings[key].managed,...info};
 t.receipts.unshift(r);t.receipts.length=Math.min(40,t.receipts.length);
 return r;
}
function tradeBranch(t,key){
 const h=t.holdings[key],firm=FIRMS[key];
 if(h.opened===t.day)return null;
 const price=branchQuote(t,key);
 const buyers=branchDemand(t,key,price);
 const sold=h.managed?buyers:Math.min(buyers,h.stock);
 const supply=h.managed?sold*firm.cost:0,payroll=shiftPayroll(t,key);
 if(!sold||sold*price<=supply+payrollTotal(payroll)+firm.rent)return null;
 if(!h.managed)h.stock-=sold;
 h.opened=t.day;
 return recordTrade(t,key,sold*price,supply,firm.rent,payroll,{sold,price});
}
// Run the same shift calculations as an owner, isolated from the player's till,
// receipts and temporary story events. The weekly overhead belongs to Ada's.
function managedWeeklyProfit(t,key){
 const week=initialTown();
 week.rep=t.rep;
 week.holdings[key]={managed:true,stock:FIRMS[key].stock,rate:FIRMS[key].rate};
 for(;week.day<=DAYS.length;week.day++)tradeBranch(week,key);
 return week.totals.sales-week.totals.spent;
}
function managedShop(t){
 const lines=[],customer=regular(t),payroll=shiftPayroll(t),labour=payrollTotal(payroll);
 let revenue=0,supply=0,sold=0;
 for(const [id,item] of Object.entries(STOCK)){
   if(!allowedStock(t,id))continue;
   // Only discount when the extra sales would pay for the price cut.
   const volume=p=>Math.min(item.cap*(t.upgrades.shelves?2:1),demand(t,id,p));
   const margin=p=>volume(p)*(p-unitCost(t,id));
   const price=item.standard-Number(margin(item.standard-1)>margin(item.standard));
   const want=volume(price);
   const promised=Object.keys(t.accepted).reduce((n,k)=>n+(CONTRACTS[k]?.item===id?CONTRACTS[k].qty:0),0);
   const available=Math.max(0,t.items[id]-promised);
   const units=shortage(t,id)?Math.min(want,available):want;
   if(!units)continue;
   // Consigned units replace the day's sales even with an empty till.
   const restock=shortage(t,id)?0:units;
   lines.push({id,units,price,restock,rev:price*units});
   supply+=unitCost(t,id)*restock;revenue+=units*price;sold+=units;
 }
 if(revenue<=supply+labour)return null;
 // If a shelf was empty before the shift, leave working stock for the owner.
 // Cover these purchases out of this shift's margin and respect pending orders.
 for(const line of lines){
   const id=line.id, cost=unitCost(t,id);
   const room=Math.min(STOCK[id].rush,maxStock(t,id)-reserve(t,id))-t.items[id];
   if(!shortage(t,id)&&room>0){
     const extra=Math.min(room,Math.floor((revenue-labour-supply-1)/cost));
     line.restock+=extra;supply+=cost*extra;
   }
   t.items[id]+=line.restock-line.units;
 }
 const happy=lines.some(line=>line.id===customer.item);
 t.regulars[customer.id]={happy,day:t.day};
 if(!happy)townReputation(t,-1);
 else if(sold>=35&&t.rep<5)townReputation(t,1);
 t.opened=true;t.daysOpened++;
 t.lastSale={day:t.day,revenue,labour,payroll,supply,lines,sold,managed:true};
 return recordTrade(t,"shop",revenue,supply,0,payroll,{sold});
}
function closeManaged(t){
 const reports=[];
 for(const [key,h] of Object.entries(t.holdings)){
   if(!h.managed)continue;
   const closed=key==="shop"?t.opened:h.opened===t.day;
   const held=key==="shop"&&t.reviewHold===t.day;
   const deliveries=t.deliveryDay===t.day;
   const trade=closed||held||deliveries?null:key==="shop"?managedShop(t):tradeBranch(t,key);
   const reason=deliveries?"Closed for the delivery round":closed?"Already traded":held?"Closed for inspection":"Too little demand to cover costs";
   reports.push(trade||recordTrade(t,key,0,0,0,[],{reason}));
 }
 return reports;
}
function nextBusinessDay(t){
 const reports=closeManaged(t);
 const spend=amount=>{t.cash-=amount;t.totals.spent+=amount;};
 const expenses=t.totals.spent;
   t.day++;t.opened=false;t.used={};t.ap=t.deliveryDay===t.day?2:TOWNLIMIT;
   const arrivals=t.orders.filter(x=>x.day<=t.day); t.orders=t.orders.filter(x=>x.day>t.day);
   for(const x of arrivals)t.items[x.id]+=x.qty;
   if((t.day-1)%7===0){
     const due=t.buffer+overhead(t), paid=Math.min(t.cash,due);
     spend(paid);t.buffer=due-paid;
     townNote(t,"Weekly overhead: "+fmt(paid)+" paid"+(t.buffer?", "+fmt(t.buffer)+" carried to next week.":"."));
   }else if(t.buffer&&t.cash){const paid=Math.min(t.buffer,t.cash);spend(paid);t.buffer-=paid;townNote(t,"Paid "+fmt(paid)+" toward outstanding overhead.");} 

 const title="Day "+t.day+" · "+townForecast(t).name+(arrivals.length?" · Supplier delivery received.":"");
 t.managerReport="";
 if(reports.length){
   const net=reports.reduce((sum,r)=>sum+r.net,0);
   const overheadPaid=t.totals.spent-expenses;
   t.managerReport="Day "+(t.day-1)+" · Managers +"+fmt(net)+(overheadPaid?" · Overhead −"+fmt(overheadPaid):"")+" · Closing cash "+fmt(t.cash);
   townNote(t,t.managerReport);
 }
 townNote(t,title);
 return title+(t.managerReport?" · "+t.managerReport:"");
}
