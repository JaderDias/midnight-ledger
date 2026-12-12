const vm=require("node:vm"),fs=require("node:fs"),assert=require("node:assert/strict");
const data={};
const localStorage={getItem:key=>data[key]||null,setItem:(key,value)=>{data[key]=value;}};
const source=require("./load.cjs")({town:true,art:true})+fs.readFileSync("dist/town-ui.js","utf8");
vm.runInNewContext(source+`
const run=(t,...args)=>{const r=townPerform(t,...args);assert(r.ok,r.msg);return r;};
const scene=(node,flags={})=>({runId:"business",node,turned:false,flags:{shopTaken:true,...flags}});
const restoreTown=t=>{localStorage.setItem(TOWNKEY,JSON.stringify(t));return readTown();};
const checkPay=(receipt,shifts)=>{
 assert(receipt.revenue>=100,"Active shops should take hundreds of pounds");
 const actual=receipt.payroll.map(({role,hours,rate})=>{
   assert(role&&rate>=10,"Every worker should have a role and earn at least £10 per hour");
   return [hours,rate];
 });
 assert.deepEqual(actual.sort(),shifts.slice().sort());
 assert.equal(receipt.pay,shifts.reduce((sum,[hours,rate])=>sum+hours*rate,0));
 assert.equal(receipt.net,receipt.revenue-receipt.supply-receipt.rent-receipt.pay);
};
assert.equal(initialTown().cash,200);
assert.equal(initialTown().version,2);
// Both generations of version 1 saves must convert money exactly once.
const old={...initialTown(),version:1,cash:94,items:{tea:4,candles:3,preserves:3,repair:0},
 prices:{tea:5,candles:7,preserves:9,repair:16}};
for(const prop of ["holdings","receipts","managerReport","storyDate","advanced"])delete old[prop];
const migrated=restoreTown(old);
assert.equal(migrated.version,2);
assert.equal(migrated.cash,940);
assert.equal(townSupport(migrated).businessCount,1);
assert.equal(townSupport(migrated).managedCount,0);
townSyncStory(migrated,scene("square"));townSyncStory(migrated,scene("shopday"));
assert.equal(migrated.day,1);
assert.equal(migrated.cash,940);
const portfolio=restoreTown({...old,buffer:17,totals:{sales:360,spent:286},
 orders:[{id:"candles",qty:8,day:2}],
 receipts:[{day:1,key:"bakery",managed:true,revenue:20,supply:10,rent:2,pay:3,expenses:15,net:5,sold:5,price:4}],
 holdings:{shop:{managed:true},bakery:{managed:false,rate:4,stock:3,opened:1}}});
assert.equal(portfolio.cash,940);
assert.equal(portfolio.buffer,170);
assert.deepEqual(portfolio.totals,{sales:3600,spent:2860});
assert.equal(portfolio.holdings.bakery.stock,75,"Three of four old lots should become 75 of 100 loaves");
assert.equal(portfolio.holdings.bakery.opened,1);
assert.equal(portfolio.holdings.bakery.rate,FIRMS.bakery.rate);
assert.equal(portfolio.items.groceries,STOCK.groceries.initial);
assert.equal(portfolio.items.tea,20);
assert.equal(portfolio.orders[0].qty,32);
assert.equal(portfolio.receipts[0].legacy,true);
assert.equal(portfolio.receipts[0].net,5,"Preserve historical receipts at face value");
assert.equal(townSupport(portfolio).managedCount,1);
const again=restoreTown(portfolio);
assert.equal(again.cash,940);
assert.equal(again.buffer,170);
assert.deepEqual(again.holdings,portfolio.holdings);
assert.deepEqual(again.totals,portfolio.totals);
assert.deepEqual(again.items,portfolio.items);
assert.deepEqual(again.orders,portfolio.orders);

const market=initialTown();
run(market,"travel","market");run(market,"work");
assert.equal(market.cash,220,"Two hours of delivery work pay £20");
assert(!townPerform(market,"work").ok);
assert.equal(market.cash,220);

const staffed=initialTown();
run(staffed,"appoint","shop");run(staffed,"day");run(staffed,"day");
run(staffed,"upgrade","clerk");
const opening=restoreTown(staffed);
run(opening,"dismiss","shop");run(opening,"open");
checkPay(opening.receipts[0],[[4,10]]);
run(staffed,"day");
checkPay(staffed.receipts[0],[[4,12],[4,10]]);
assert.equal(staffed.lastSale.labour,88);

const firstWeek=initialTown();
run(firstWeek,"appoint","shop");
for(let i=0;i<7;i++)run(firstWeek,"day");
for(const shift of firstWeek.receipts)checkPay(shift,[[8,12]]);
const average=firstWeek.receipts.reduce((sum,r)=>sum+r.net,0)/7;
assert(average>=80&&average<=140,"Jo should retain about £100 a day after shift costs");

const premises=["bakery","laundry","press"];
const hourly={shop:12,bakery:12,laundry:12,press:14};
for(const key of premises){
 const firm=FIRMS[key], buyer=initialTown();
 assert.equal(firm.hourly,hourly[key]);
 buyer.cash=firm.price-1;
 const before=JSON.stringify(buyer);
 const net=managedWeeklyProfit(buyer,key);
 assert(firm.price>=5*net&&firm.price<=6*net,key+" asking price relative to managed profit");
 assert(!townPerform(buyer,"acquire",key).ok);
 assert.equal(JSON.stringify(buyer),before,"Preview and declined purchase must leave the till and holdings alone");
 buyer.cash++;
 run(buyer,"acquire",key);
 assert.equal(buyer.cash,0);
 assert.equal(buyer.totals.spent,firm.price);
 assert(buyer.holdings[key].managed);
 assert(!townPerform(buyer,"acquire",key).ok);
 for(const rep of [1,10,20]){
   buyer.rep=rep;
   const forecast=managedWeeklyProfit(buyer,key), cash=buyer.cash;
   for(let i=0;i<7;i++)run(buyer,"day");
   assert.equal(buyer.cash-cash+overhead(buyer),forecast,key+" net forecast at reputation "+rep);
   for(const receipt of buyer.receipts.slice(0,7)){
     if(receipt.reason)assert.equal(receipt.pay,0);
     else checkPay(receipt,[[8,hourly[key]]]);
   }
 }
}

let t=initialTown();
townSyncStory(t,scene("square"));
assert(!townPerform(t,"acquire","bakery").ok);
run(t,"appoint","shop");
assert(!townPerform(t,"open").ok&&!townPerform(t,"price","tea",-1).ok);
assert.equal(t.ap,5);
const qty=t.items.tea;
townSyncStory(t,scene("return1"));assert.equal(t.day,1);
townSyncStory(t,scene("shopday"));assert.equal(t.day,2);
assert(t.cash>200&&t.daysOpened===1);
assert.equal(t.items.tea,qty);
assert(t.receipts[0].supply>0);
checkPay(t.receipts[0],[[8,12]]);
assert.equal(t.cash,200+t.receipts[0].net);
const first=t.cash;
t=restoreTown(t);townSyncStory(t,scene("shopday"));townSyncStory(t,scene("valevisit"));
assert.equal(t.cash,first);
assert.equal(t.receipts.length,1);
run(t,"day");
const second=t.cash;assert(second>first);
townSyncStory(t,scene("tomsearch"));assert.equal(t.cash,second);assert.equal(t.day,3);
assert(townSupport(t).managerReport.includes("Managers"));
// Isolate trading from the search deadline for the long-run balance check.
t.phase=null;
// Buying in order with Jo alone should take weeks, without requiring manual work.
assert(!townPerform(t,"acquire","bakery").ok);
for(const key of premises){
 const start=t.day;
 while(t.cash<FIRMS[key].price&&t.day-start<42)run(t,"day");
 assert(t.day-start>=14,key+" is affordable too quickly");
 run(t,"acquire",key);
 assert.equal(townSupport(t).managedCount,premises.indexOf(key)+2);
}
assert.equal(townSupport(t).managedCount,4);
assert.equal(townSupport(t).businessCount,4);
for(let i=0;i<8;i++){
 const oldCash=t.cash,sales=t.totals.sales,spent=t.totals.spent;
 run(t,"day");
 const row=t.receipts.filter(r=>r.day===t.day-1);
 assert.equal(new Set(row.map(r=>r.key)).size,4);
 assert(row.every(r=>r.net===r.revenue-r.supply-r.pay-r.rent));
 assert.equal(t.cash-oldCash,t.totals.sales-sales-(t.totals.spent-spent));
 assert(t.cash>=0&&t.ap===5);
}
assert(t.receipts.some(r=>r.key==="press"&&r.reason));
assert(t.receipts.some(r=>r.key==="bakery"&&r.price!==FIRMS.bakery.rate));
assert(t.receipts.some(r=>r.key==="laundry"&&r.supply>0&&r.net>0));
const reloaded=restoreTown(t);assert.deepEqual(reloaded.holdings,t.holdings);
run(t,"dismiss","bakery");
run(t,"branchPrice","bakery",-1);run(t,"branchStock","bakery");
run(t,"shift","bakery");assert.equal(t.ap,3);
checkPay(t.receipts[0],[[8,10]]);
assert(!townPerform(t,"shift","bakery").ok);
run(t,"appoint","bakery");run(t,"day");
assert.equal(t.receipts.filter(r=>r.key==="bakery"&&r.day===t.day-1&&r.revenue).length,1);
run(t,"dismiss","shop");run(t,"open");run(t,"appoint","shop");run(t,"day");
assert.equal(t.receipts.filter(r=>r.key==="shop"&&r.day===t.day-1&&r.revenue).length,1);
const empty=initialTown();empty.cash=0;
for(const key of Object.keys(empty.items))empty.items[key]=0;
run(empty,"appoint","shop");run(empty,"day");assert(empty.cash>0);assert(empty.items.tea>0);
const short=initialTown();short.items.candles=3;short.supplyIssue="candles";short.accepted.lewis=true;
run(short,"appoint","shop");run(short,"day");
assert.equal(short.items.candles,3);
short.reviewHold=short.day;const before=short.cash;run(short,"day");
assert.equal(before,short.cash);assert.equal(short.receipts[0].reason,"Closed for inspection");
assert.equal(short.receipts[0].pay,0);
const war=initialTown();
run(war,"appoint","shop");
const advanceWar=(node,flags={})=>townSyncStory(war,{...scene(node,{hunterDone:"return",...flags}),turned:true});
advanceWar("end");advanceWar("warCouncil");const start=war.day;
advanceWar("warPrep");assert.equal(war.day,start);
advanceWar("warPrep",{warAssets:["allies"]});assert.equal(war.day,start+1);
assert(!townPerform(war,"day").ok);
advanceWar("warDeployment",{warAssets:["allies","ghouls"]});
assert.equal(war.day,start+1);
restoreTown(t);
const stub=()=>({dataset:{},addEventListener(){},innerHTML:"",hidden:false});
const shell=stub(),nav=stub(),sceneArt=stub();
const game=createTownUI({getStory:()=>scene("tomsearch"),onStory(){},shell,nav,sceneArt});
game.show("businesses",false);
assert(nav.innerHTML.includes('data-view="businesses"'));
assert(shell.innerHTML.includes("4 owned · 4 managed"));
assert(shell.innerHTML.includes("Recent shifts"));
game.show("shop",false);
assert(shell.innerHTML.includes("Jo has the keys"));
assert(!shell.innerHTML.includes('data-action="open"'));
`,{assert,localStorage});
console.log("Business acquisition costs, hourly payroll, settlements, deadlines, takeovers and save migration passed.");
