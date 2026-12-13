"use strict";
function createTownUI({getStory,onStory,shell,nav,sceneArt,announce}){
 let t=readTown(), mode="story", flash="", leadReply=null, storage=true;
 const word=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 function save(){try{localStorage.setItem(TOWNKEY,JSON.stringify(t));}catch{storage=false;}}
 const views={story:"Story",town:"Town",shop:"Shop",businesses:"Businesses",inventory:"Inventory",contacts:"Contacts",leads:"Leads"};
 const btn=(label,type,arg="",n="",disabled=false,extra="")=>'<button class="town-btn '+extra+'" '+(["acquire","shift","branchStock","branchPrice"].includes(type)?'aria-label="'+word(FIRMS[arg].name+" · "+label)+'" ':"")+'data-action="'+type+'" data-arg="'+word(arg)+'" data-n="'+word(n)+'"'+(disabled?' disabled':'')+'>'+word(label)+'</button>';
 const go=(label,id)=>btn(label,"travel",id);
 const tab=(label,view,extra="")=>btn(label,"view",view,"",false,extra);
 const head=(cap,title,copy)=>'<p class="eyebrow">'+cap+'</p><h1 id="town-title" tabindex="-1">'+title+'</h1>'+(copy?'<p class="intro">'+copy+'</p>':'');
 const para=body=>'<div class="prose">'+body.trim().split(/\n\s*\n/).map(x=>'<p>'+word(x)+'</p>').join("")+'</div>';
 function unlock(s){
   const old=JSON.stringify(t),beat=townBeat(s);
   townSyncStory(t,s);
   if(beat>t.maxChapter)t.maxChapter=beat;
   if(canTown(s)){
     if(s.flags?.lewis&&!t.contacts.lewis)t.contacts.lewis=1;
     if((s.flags?.mara||beat>=1)&&!t.contacts.mara)t.contacts.mara=1;
     if(s.flags?.nell&&!t.contacts.nell)t.contacts.nell=1;
     if(beat>=4&&!t.contacts.lenore)t.contacts.lenore=1;
   }
   if(old!==JSON.stringify(t))save();
   return canTown(s);
 }
 function navState(){
   nav.hidden=!canTown(getStory());
   if(nav.hidden){
     nav.innerHTML="";
     if(mode!=="story"){
       mode="story";flash="";leadReply=null;
       shell.hidden=true;shell.innerHTML="";
     }
     return;
   }
   nav.innerHTML=Object.entries(views).map(([k,v])=>'<button type="button" class="view-tab" data-view="'+k+'" '+(mode===k?'aria-current="page"':'')+'>'+v+'</button>').join("");
 }
 const footer=()=>'<p class="town-foot">'+(storage?'Progress saves on this device.':'Browser storage not available.')+' Story scenes stay where you left them.</p>';
 function dayControls(){
   const round=deliveryRound(t);
   if(round){
     const drivers=round.drivers+" "+(round.drivers===1?"driver":"drivers");
     const covered=t.deliveryDay===t.day?'Trade is suspended today for deliveries. ':'';
     if(round.remaining>0)return '<div class="forecast"><span><strong>Delivery rota</strong> · '+covered+'Next round in '+(round.remaining+1)+' days · Budget '+fmt(round.price)+' or close for a day.</span>'+btn("Start next day","day","","",false,"accent")+'</div>';
     return '<section class="town-message delivery"><strong>Delivery rota · Due tomorrow</strong><p>'+round.request+' Each shop covers one route. Hire '+drivers+' for '+round.hours+' hours at '+fmt(STAFF_RATE)+'/h plus £40 fuel each, or close all tills for a day. Organising the rounds yourself takes three of tomorrow’s actions.</p><div class="row">'+
       btn("Hire "+drivers+" · "+fmt(round.price)+" and advance","day","cover","",t.cash<round.price,"accent")+
       btn("Close tomorrow and cover the routes · 3 actions","day","deliver")+'</div></section>';
   }
   const label=pressureLabel(t),risk=timeRisk(t);
   const locked=lastShopDay(t),clock=t.deadline;
   const title=[label,clock?.title!==TIME_PRESSURE[t.phase]?.title&&clock?.title].filter(Boolean).join(" · ");
   const reason=t.advanced?"You’ve used the next shop day. Continue the story before trading ahead again.":"No time for another shop day. You can still use today’s actions.";
   const detail=locked?reason:risk?"If you trade ahead, you lose preparation time. "+risk[0]+" +1 difficulty.":"";
   return '<div class="forecast"><span><strong>'+word(title)+'</strong><br>'+word(detail)+'</span><div class="row">'+
     tab("Return to story","story",locked?"accent":"")+
     (locked?"":btn(risk?"Trade ahead · +1 difficulty":"Start next day","day","","",false,"accent"))+'</div></div>';
 }
 function status(time){
   const f=townForecast(t);
   const closed=t.reviewHold===t.day?'<p class="town-message">Inspection today. The shop cannot trade until tomorrow. Deliveries and market work are still possible.</p>':'';
   return '<div class="town-strip"><div><small>SHOP DAY</small><strong>'+t.day+'</strong></div><div><small>ACTIONS</small><strong>'+t.ap+' / '+TOWNLIMIT+'</strong></div><div><small>CASH</small><strong>'+fmt(t.cash)+'</strong></div><div><small>REPUTATION</small><strong>'+t.rep+' / 20</strong></div></div>'+
     '<div class="forecast"><span><strong>Trading forecast · '+f.name+'</strong> · '+f.desc+'</span>'+BellwickSun.badge(time)+'</div>'+dayControls()+closed+
     (t.buffer?'<p class="town-message">Overhead due '+fmt(t.buffer)+'. Market shifts can help cover it.</p>':'');
 }
 // Returning to an unfinished scene should put the decision first. Save what
 // was presented separately from completed beats used by the character art.
 function firstRead(key,copy,label,illustration=""){
   const text=illustration+para(copy);
   if(t.visits[key])return '<details class="spaced"><summary>'+word(label)+'</summary>'+text+'</details>';
   t.visits[key]=true;
   save();
   return text;
 }
 const anonymousPlace={
  market:"The stallholder sets out jars in order of hue, not price. It makes the lighter ones look like morning. At the cheese stall a loose stone rocks under a board.",
  inn:"The innkeeper leaves the top latch open while there is stew on the stove. A stack of unpaid tabs sits beneath the serving hatch.",
  bridge:"The road keeper knows which cracks are new and which only look new when it rains. The oldest stones are still warm on the inland face.",
  repair:"There are three radios on the repairer’s bench and a small label printer that only works after it has heard a raised voice.",
  church:"The outer steps have been replaced with three different kinds of stone. Inside, the caretaker has left a box of blank labels beside the bread.",
  archive:"The volunteer has moved the fragile records to the top shelf, though the shelves no longer fit the room.",
  mill:"The wheel isn’t connected to anything that has been used in years. The keeper oils it anyway."
 };
 function knownCast(){
   return new Set([...storyNames(getStory()),...Object.keys(PEOPLE).filter(id=>townTrust(t,id)>0),...BellwickArt.namesFromLeads(t.seenLeadScenes)]);
 }
 function townView(){
   const p=PLACES[t.place], c=p.contact&&PEOPLE[p.contact], id=p.contact;
   const pending=Object.entries(ARCS).filter(([id,a])=>["ready","active"].includes(arcStatus(t,id))&&a.steps[t.stages[id]||0].place===t.place);
   let out=head("FREE ROAM",p.name,p.when);
   const names=knownCast();
   if(leadReply)out+='<div class="town-narration" tabindex="-1">'+BellwickSun.badge(leadReply.time)+para(leadReply.narration)+'<p class="hint">'+word(leadReply.progress)+'</p></div>';
   out+=firstRead("place-"+t.place,c&&!names.has(id)?(anonymousPlace[t.place]||p.copy):p.copy,"Look around again");
   if(c){const known=names.has(id), trust=townTrust(t,id), contract=CONTRACTS[id], accepted=t.accepted[id];
     out+='<div class="town-card contact-spot"><div><h2>'+(known?c.name:c.role)+'</h2><p>'+(known?c.role+' · Rapport '+trust+'/6':'Not yet introduced')+'</p></div><div class="row">'+btn(known?"Talk to "+c.name.split(" ")[0]:"Introduce yourself","talk",id,"",!t.ap||!!t.used[id])+btn("Bring "+STOCK[c.gift].name.toLowerCase(),"gift",id,"",!t.ap||!!t.used[id]||!t.items[c.gift])+'</div>'+
     (accepted?'<p><strong>'+contract.title+'</strong> · '+contract.qty+' × '+STOCK[contract.item].name+' · '+fmt(contract.reward)+'</p>'+btn("Deliver order","fulfill",id,"",!t.ap||t.items[contract.item]<contract.qty,"accent"):contractAvailable(t,id)?'<p><strong>'+contract.title+'</strong> · '+contract.qty+' × '+STOCK[contract.item].name+' · '+fmt(contract.reward)+'</p>'+btn("Accept order","accept",id):"")+'</div>';
   }
   if(t.place==="shop")out+='<div class="row">'+tab("Open the shop ledger","shop","accent")+tab("Check stock and supplies","inventory")+'</div>';
   if(t.place==="market")out+='<div class="row">'+btn(t.used.shift?"Today’s delivery unloaded":"Unload a delivery · "+MARKET_HOURS+"h × "+fmt(STAFF_RATE)+"/h = "+fmt(MARKET_HOURS*STAFF_RATE)+" once a day","work","","",!t.ap||t.used.shift,"accent")+tab("Check supplier prices","shop")+'</div>';
   out+=pending.map(([id,a])=>{
     const index=t.stages[id]||0,step=a.steps[index];
     const time=BellwickSun.lead(id,index,t.turned);
     const scene=firstRead("lead-"+id+"-"+index,arcText(t,id,step),"Reread this scene",BellwickArt.lead(id,index,step.place,names,time));
     const hint=id==="deposit"&&index<12?'<p class="hint">'+(depositNeeds(t)?'Joint custody still needs '+depositNeeds(t)+'.':'You have both the witness and the documents for joint custody.')+'</p>':'';
     const choices=step.choices.map((o,i)=>{
       const e=o.e, why=!arcChoiceAllowed(t,e)?"Needs "+depositNeeds(t):!a.afterHours&&!t.ap?"Needs 1 action":e.pay&&t.cash<e.pay?"Needs "+fmt(e.pay):e.stock&&t.items[e.stock[0]]<e.stock[1]?"Needs "+e.stock[1]+" × "+STOCK[e.stock[0]].name:"";
       return btn(o.label+(why?" · "+why:""),"arc",id,i,!!why);
     });
     return '<section class="lead-scene"><div class="scene-meta"><p class="eyebrow">LEAD · '+a.title+(a.afterHours?' · AFTER HOURS':'')+'</p>'+BellwickSun.badge(time)+'</div><h2>'+step.title+'</h2>'+scene+hint+'<div class="row">'+choices.join("")+'</div></section>';
   }).join("");
   out+='<h2 class="town-h2">Where next?</h2><p class="town-foot">Travel is free. Trade, conversations and ordinary leads use actions. After-hours leads are free.</p><div class="town-grid">'+townPlaces(t).map(k=>'<div class="town-card map-card '+(k===t.place?"selected":"")+'"><p class="eyebrow">'+PLACES[k].when+'</p><h3>'+PLACES[k].name+'</h3>'+(k!==t.place?go("Visit "+PLACES[k].name,k):'<p class="here">You are here</p>')+'</div>').join("")+'</div>';
   return out;
 }
 function availability(id,n,rush){
   return allowedStock(t,id)&&!shortage(t,id)&&t.ap>0&&t.cash>=(unitCost(t,id)+(rush?1:0))*n&&n>0&&t.items[id]+reserve(t,id)+n<=maxStock(t,id);
 }
 function upstairs(){
   if(!t.turned)return "";
   if(t.room)return '<p class="town-message"><strong>'+NIGHT_ROOMS[t.room][0]+'</strong> · '+NIGHT_ROOMS[t.room][1]+'</p>';
   if(t.aftermath)return "";
   return '<h2 class="town-h2" id="upstairs">Above the shop</h2><p>Use one action and £120 to fit out the spare room. Choose once for this story.</p><div class="town-grid">'+
    Object.entries(NIGHT_ROOMS).map(([key,[name,desc]])=>'<section class="town-card"><h3>'+name+'</h3><p>'+desc+'</p>'+btn("Fit out "+name.toLowerCase(),"room",key,"",!t.ap||t.cash<120)+'</section>').join("")+'</div>';
 }
 function emergencyBeds(){
   if(!t.preparing)return "";
   if(t.relief)return '<p class="town-message">The attic at the inn is ready for evacuees. Nell has the key.</p>';
   return '<section class="town-card spaced"><h2>Beds for Harrowby</h2><p>Nell can open the attic at the inn. Cover her costs or send supplies. Spend one action for an extra ally, +2 reputation and room for a family if the mill falls.</p><div class="row">'+
    btn("Pay £90 for beds","relief","beds","",!t.ap||t.cash<90)+btn("Send 15 candles and 10 jars","relief","stock","",!t.ap||t.items.candles<15||t.items.preserves<10)+'</div></section>';
 }
 function shelf(id,k){
   const stock=unitCost(t,id),delay=shortage(t,id);
   const room=maxStock(t,id)-t.items[id]-reserve(t,id);
   const rush=Math.min(room,k.rush),batch=Math.min(room,k.order);
   return '<section class="town-card"><p class="eyebrow">SHELF STOCK · '+t.items[id]+' / '+maxStock(t,id)+'</p><h3>'+k.name+'</h3><p>'+k.note+'</p>'+
   '<div class="price-row"><span><small>SELLING PRICE</small><strong>'+fmt(t.prices[id])+'</strong></span><div class="row">'+btn("Lower "+k.name.toLowerCase()+" by £1","price",id,-1,t.prices[id]<=k.min)+btn("Raise "+k.name.toLowerCase()+" by £1","price",id,1,t.prices[id]>=k.max)+'</div></div>'+
   '<p class="town-foot">Demand '+demand(t,id)+' · Supplier '+fmt(stock)+'/unit</p>'+
   (delay?'<p class="hint">'+delay+'. Existing orders stand.</p>':room<=0?'<p class="hint">Shelf full including deliveries.</p>':'<div class="row">'+btn("Restock "+rush+" now · "+fmt((stock+1)*rush),"buy",id,rush,!availability(id,rush,true))+btn("Order "+batch+" for tomorrow · "+fmt(stock*batch),"order",id,batch,!availability(id,batch,false))+'</div>')+'</section>';
 }
 function managerButton(key){
   const h=t.holdings[key],firm=FIRMS[key],payroll=shiftPayroll(t,key,true);
   return h.managed?btn("Take back the keys from "+firm.manager,"dismiss",key):
      btn("Appoint "+payrollText(payroll),"appoint",key,"",false,"accent");
 }
 function businessCard(key){
   const f=FIRMS[key],h=t.holdings[key];
   const head='<p class="eyebrow">'+(h?h.managed?'MANAGED BY '+f.manager.toUpperCase():'IN YOUR HANDS':'FOR SALE')+'</p><h3>'+f.name+'</h3>';
   if(!h){
     const short=f.price-t.cash;
     return '<section class="town-card">'+head+'<p>'+f.description+'</p><p>Includes '+f.stock+' '+f.good+'. Standard price '+fmt(f.rate)+' each, supplies '+fmt(f.cost)+'. Rent '+fmt(f.rent)+' per shift.</p><p>'+payrollText(shiftPayroll(t,key,true))+'.</p>'+
       '<p><strong>Estimated weekly profit · '+fmt(managedWeeklyProfit(t,key))+'</strong></p>'+
       btn("Buy with manager · "+fmt(f.price)+(short>0?" · Need "+fmt(short)+" more":""),"acquire",key,"",short>0,"accent")+'</section>';
   }
   const last=t.receipts.find(r=>r.key===key&&!r.reason&&!r.legacy);
   let out=head+(last?'<p>Last trade · Day '+last.day+' · '+fmt(last.net)+' after shift costs</p>':'');
   if(key==="shop"){
     out+='<p>Provisions, supplies and customer orders. '+(h.managed?'Jo protects orders, adjusts prices and replaces sold stock. Up to '+STOCK.groceries.cap*(t.upgrades.shelves?2:1)+' grocery baskets a day.</p><p>'+payrollText(shiftPayroll(t))+'.':'Run the counter or let Jo trade at closing time.')+'</p><div class="row">'+managerButton(key)+tab("Shop ledger","shop")+'</div>';
   }else{
     const rate=branchQuote(t,key), demand=branchDemand(t,key,rate);
     const sold=h.managed?demand:Math.min(demand,h.stock);
     const payroll=shiftPayroll(t,key),costs=f.rent+payrollTotal(payroll)+(h.managed?sold*f.cost:0);
     const forecast=rate*sold-costs;
     out+='<p>'+f.description+'</p><p>'+h.stock+' '+f.good+' in stock · Demand '+demand+' · '+fmt(rate)+' per lot</p>'+
      '<p>Rent '+fmt(f.rent)+(h.managed?' · Supplies '+fmt(f.cost)+' per sale':' · Supplies paid on restock')+'</p><p>'+payrollText(payroll)+'</p>'+
      '<p><strong>'+(t.deliveryDay===t.day?'Closed for deliveries':h.opened===t.day?'Already traded today':forecast>0?'Estimated cash gain '+fmt(forecast):!demand?'No demand today':!h.stock&&!h.managed?'Restock to trade':'Sales would not cover costs')+'</strong></p>';
     if(!h.managed)out+='<div class="row">'+btn("− £1","branchPrice",key,-1,h.rate<=f.rate-1)+btn("+ £1","branchPrice",key,1,h.rate>=f.rate+2)+
       btn("Restock "+f.stock+" · "+fmt(f.stock*f.cost),"branchStock",key,"",!t.ap||t.cash<f.cost*f.stock||h.stock>3*f.stock)+
       btn("Trade · 1 action","shift",key,"",!t.ap||t.deliveryDay===t.day||h.opened===t.day||forecast<=0,"accent")+'</div>';
     out+='<div class="row spaced">'+managerButton(key)+'</div>';
   }
   return '<section class="town-card">'+out+'</section>';
 }
 function businessView(){
   const owned=Object.keys(t.holdings),sale=Object.keys(FIRMS).filter(k=>!t.holdings[k]);
   const reports=t.receipts.map(r=>'<li><strong>Day '+r.day+' · '+FIRMS[r.key].name+'</strong> · '+(r.managed?'Manager':'Owner')+(r.legacy?' · Original ledger':'')+
     (r.reason?' · '+r.reason:' · '+r.sold+' sold'+(r.price?' at '+fmt(r.price):'')+' · In '+fmt(r.revenue)+' · Stock '+fmt(r.supply)+' · Rent '+fmt(r.rent)+' · Wages '+fmt(r.pay)+(r.payroll?.length?' ('+word(payrollText(r.payroll))+')':'')+' · Cash after shift costs '+fmt(r.net))+'</li>').join("");
   return head("BUSINESSES","Your businesses",owned.length+" owned · "+managerCount(t)+" managed · One shared till")+
     '<p>Managers set prices, trade and replenish stock from the day’s sales. They work when a shop day ends or the story moves to another date. '+(t.phase==="rounds"?'Every third day you choose how to cover the delivery rota.':'Trading ahead uses the next story day’s settlement early. Following the story avoids the extra difficulty.')+'</p>'+
     '<p class="town-foot">Managers use no actions. If you direct a second shop, counter staff cover the eight-hour shift. Restocking or directing trade takes one action. Take back the keys at any time. Rent and wages apply only when a business trades. Ada’s weekly overhead is '+fmt(overhead(t))+'.</p>'+
     (t.managerReport&&!flash.includes(t.managerReport)?'<p class="town-message">'+word(t.managerReport)+'</p>':'')+
     '<div class="town-grid">'+owned.map(businessCard).join("")+'</div>'+
     (sale.length?'<h2 class="town-h2">Premises for sale</h2><p class="town-foot">Estimates use your current reputation and a normal week of managed trade, after supplies, rent and wages, before any delivery rounds.</p><div class="town-grid">'+sale.map(businessCard).join("")+'</div>':'')+
     '<h2 class="town-h2">Accounts</h2><p>Receipts '+fmt(t.totals.sales)+' · Spending including purchases and overhead '+fmt(t.totals.spent)+'</p>'+
     (reports?'<details><summary>Recent shifts</summary><p class="town-foot">Shift costs exclude separate purchases, manual restocking and weekly overhead.</p><ul class="clues">'+reports+'</ul></details>':'<p>Shift reports will appear here.</p>');
 }
 function shopView(){
   const active=getStory().turned, closed=t.reviewHold===t.day||t.deliveryDay===t.day;
   const estimate=Object.keys(STOCK).filter(k=>allowedStock(t,k)).reduce((total,k)=>total+Math.min(t.items[k],demand(t,k))*t.prices[k],0);
   let out=head("BUSINESS LEDGER","Ada’s provisions",t.aftermath?.remote?"Direct the business by letter.":active?"Trade at dusk, when the lights across the high street come on.":"Buy stock, set prices, and keep enough cash for the next order.");
   const delegated=t.holdings.shop.managed;
   out+='<section class="town-card"><h2>'+(delegated?'Jo has the keys':'Run it yourself or hire a manager')+'</h2><p>'+(delegated?'Jo trades and replenishes stock at the end of each day. You can still fill personal orders and make improvements.</p><p>'+payrollText(shiftPayroll(t))+'.':'Managers set prices, restock and trade while you follow the story. Wages come out of receipts. You can own other businesses too.')+'</p><div class="row">'+managerButton("shop")+tab("Your businesses","businesses")+'</div></section>';
   if(!delegated&&t.day===1&&!t.daysOpened)out+=firstRead("shop-intro","Ada’s pencil is still by the till. You can start with the stock already on the shelves. Check your inventory, adjust a price if you want, then open for trade. The till receipt will show what sold.","Review trading instructions")+'<div class="row">'+tab("Count what’s on the shelves","inventory")+'</div>';
   if(t.aftermath?.effects?.length)out+='<details class="spaced"><summary>Changes after the war</summary><ul class="clues">'+t.aftermath.effects.map(msg=>'<li>'+word(msg)+'</li>').join("")+'</ul></details>';
   const c=regular(t);
   if(t.turned&&!t.aftermath&&!t.room)out+='<p class="town-foot">A spare room upstairs could become a haven, phone line or meeting room. <a style="color:var(--accent)" href="#upstairs">See the options</a></p>';
   if(!delegated&&!closed&&!t.opened)out+='<p class="town-message">'+c.name+' wants '+STOCK[c.item].name.toLowerCase()+' at '+fmt(c.limit)+' or less.'+(c.history?(c.history.happy?' Word has spread. Demand +'+STOCK[c.item].step+'.':' Their last visit cost you customers. Demand −'+STOCK[c.item].step+'.'):"")+' Unmet requests cost 1 reputation.</p>';
   const requirements='Spend '+openingCost(t)+(openingCost(t)===1?' action':' actions')+(wages(t)?'. '+payrollText(shiftPayroll(t)):'')+'. Estimated sales '+fmt(estimate)+'.';
   if(!delegated)out+='<section class="town-card shop-open"><div><h2>'+ (t.opened||closed?'Till closed for today':'Open for trade')+'</h2><p>'+(t.opened||closed?'You can still deliver orders or restock.':requirements)+'</p></div>'+btn(active?"Trade after dusk":"Open for trade","open","","",closed||t.opened||t.ap<openingCost(t)||t.cash<wages(t)||!Object.keys(STOCK).some(k=>allowedStock(t,k)&&t.items[k]),"accent")+'</section>';
   out+=emergencyBeds();
   if(t.preparing){
     const support=townSupport(t);
     out+='<p class="town-foot">Allies '+support.allies+' · Reach 3 to help at the bridge. A contact at Rapport 3 counts as an ally. Reputation 8 helps at the mill. The witnesses’ accord helps at the Prince’s court.</p>';
   }
   if(!delegated)out+='<p class="town-foot">Weekly overhead '+fmt(overhead(t))+' every seven days. Restock now for an extra £1 per unit or order in advance. Higher prices reduce demand.</p>';
   if(!delegated)out+='<div class="town-grid shelves">'+Object.entries(STOCK).filter(([id])=>allowedStock(t,id)).map(([id,k])=>shelf(id,k)).join("")+'</div>';
   if(t.lastSale){const m=t.lastSale;out+='<section class="town-card spaced"><p class="eyebrow">TILL RECEIPT · DAY '+m.day+(m.legacy?' · ORIGINAL LEDGER':'')+'</p><h2>'+fmt(m.revenue)+' revenue</h2><ul class="clues">'+m.lines.map(x=>'<li>'+x.units+' × '+STOCK[x.id].name+' · '+fmt(x.rev)+'</li>').join("")+'</ul>'+(m.payroll?.length?'<p>'+word(payrollText(m.payroll))+'</p>':'')+'<p>Wages '+fmt(m.labour)+' · Restocking '+fmt(m.supply||0)+' · Cash after shift costs '+fmt(m.revenue-m.labour-(m.supply||0))+'</p><p class="town-foot">Excludes weekly overhead and stock paid for earlier.</p></section>';}
   out+=upstairs();
   out+='<h2 class="town-h2">Improvements</h2><div class="town-grid">'+Object.entries(UPGRADES).map(([id,u])=>'<section class="town-card"><h3>'+u.name+'</h3><p>'+u.desc+(id==="counter"?' Talk to Mara until Rapport 2.':id==="clerk"?' Open twice to unlock.':'')+'</p>'+btn(t.upgrades[id]?"Active":"Install · "+fmt(u.cost),"upgrade",id,"",!!t.upgrades[id]||!t.ap||t.cash<u.cost||(id==="counter"&&townTrust(t,"mara")<2)||(id==="clerk"&&t.daysOpened<2))+'</section>').join("")+'</div><div class="town-card spaced"><strong>To date</strong> · '+fmt(t.totals.sales)+' receipts · '+fmt(t.totals.spent)+' expenses across all businesses · '+t.daysOpened+' trading days '+(t.policy?'· '+({"cooperative":"Community shop",independent:"Independent shop",refuge:"Refuge"}[t.policy]):'')+'</div>';
   return out;
 }
 function inventoryView(){
   return head("OWNED & INCOMING","Inventory","Supplies for trade and favors, and the things you’ve found.")+
   (t.day===1&&!t.daysOpened?'<div class="row">'+tab("Back to Ada’s ledger","shop","accent")+'</div>':'')+
   '<h2 class="town-h2">Stockroom</h2><div class="town-grid">'+Object.entries(STOCK).filter(([id])=>allowedStock(t,id)).map(([id,k])=>'<section class="town-card"><h3>'+k.name+' <span class="quantity">× '+t.items[id]+'</span></h3><p>'+k.note+'</p>'+btn("Give one to the community shelf","donate",id,"",!t.ap||!t.items[id])+'</section>').join("")+'</div>'+
   '<h2 class="town-h2">On order</h2>'+(t.orders.length?'<ul class="clues">'+t.orders.map(x=>'<li>'+x.qty+' × '+STOCK[x.id].name+' · Day '+x.day+'</li>').join("")+'</ul>':'<p class="town-foot">No deliveries pending.</p>')+
   '<h2 class="town-h2">Personal items</h2><div class="town-grid">'+t.gear.map(id=>'<section class="town-card"><h3>'+GEAR[id][0]+'</h3><p>'+GEAR[id][1]+'</p></section>').join("")+'</div>';
 }
 function contactsView(){
   const cs=Object.keys(PEOPLE).filter(k=>townTrust(t,k)>0&&townPlaces(t).includes(PEOPLE[k].place));
   return head("PEOPLE & PROMISES","Contacts","Meet people in town to add them here. Deliveries and gifts build relationships.")+
   (cs.length?'<div class="town-grid">'+cs.map(id=>{const p=PEOPLE[id], a=CONTRACTS[id];return '<section class="town-card"><p class="eyebrow">'+p.role+' · RAPPORT '+townTrust(t,id)+'/6</p><h2>'+p.name+'</h2><p>'+PLACES[p.place].name+'</p>'+(t.accepted[id]?'<p><strong>Order accepted:</strong> '+a.qty+' × '+STOCK[a.item].name+' · '+fmt(a.reward)+'</p>':contractAvailable(t,id)?'<p><strong>Order available:</strong> '+a.title+'</p>':'<p>No current order.</p>')+go("Go to "+p.name,p.place)+'</section>';}).join("")+'</div>':'<p class="town-message">No contacts yet. Try introducing yourself to Elsie in Market Square.</p>')+'<div class="row spaced">'+tab("See the town map","town")+'</div>';
 }
 function leadsView(){
   const end=getStory().node==="end";
   return head("BELLWICK JOURNAL","Leads","Follow leads in any order. The shop and the town stay open after the main story.")+
   '<div class="town-grid"><section class="town-card"><p class="eyebrow">'+(end?"RESOLVED":"MAIN STORY")+'</p><h2>The return to Bellwick</h2><p>'+ (end?"The investigation has a conclusion. Your life in town goes on.":"Return to your current decisions whenever you’re ready.")+'</p>'+tab(end?"Reread the aftermath":"Continue the story","story","accent")+'</section>'+Object.entries(ARCS).filter(([id,a])=>a.chapter<=t.maxChapter).map(([id,a])=>{const state=arcStatus(t,id), n=t.stages[id]||0, next=a.steps[n];return '<section class="town-card"><p class="eyebrow">'+({ready:"AVAILABLE",active:"IN PROGRESS",done:"RESOLVED",locked:"NOT YET AVAILABLE"}[state])+(n?' · '+n+'/'+a.steps.length:'')+'</p><h2>'+a.title+'</h2><p>'+a.desc+'</p>'+ (state==="done"&&arcOutcome(t,id)?'<h3>'+word(arcOutcome(t,id)[0])+'</h3>'+'<details><summary>Reread the outcome</summary>'+para(arcOutcome(t,id)[1])+'</details>':"")+ (state==="ready"||state==="active"?'<p>Next: '+PLACES[next.place].name+'</p>'+go("Follow this lead",next.place):state==="locked"?'<p>Opens on shop day '+a.day+(a.needs?' once '+a.needs+' other leads are resolved.':'.')+'</p>':'')+'</section>';}).join("")+'</div>'+
    (t.log.length?'<h2 class="town-h2">Recent activity</h2><details class="town-card"><summary>Town ledger</summary><ol class="journal">'+t.log.map(x=>'<li>Day '+x.day+' · '+word(x.msg)+'</li>').join("")+'</ol></details>':'');
 }
 function render(focus=false){
   navState();
   if(mode==="story"){shell.hidden=true;onStory(false);return;}
   shell.hidden=false;onStory(true);
   const time=BellwickSun.town(getStory());
   BellwickArt.town(sceneArt,mode==="businesses"?"shop":mode,t.place,time,knownCast());
   const v={town:townView,shop:shopView,businesses:businessView,inventory:inventoryView,contacts:contactsView,leads:leadsView};
   shell.innerHTML=status(time)+'<section class="town-stage">'+(flash?'<p class="town-message" role="status" tabindex="-1">'+word(flash)+'</p>':'')+(v[mode]||v.town)()+footer()+'</section>';
   if(focus){shell.querySelector("#town-title").focus({preventScroll:true});sceneArt.scrollIntoView({block:"start"});}
 }
 function show(view,focus=true){
   const s=getStory();if(view!=="story"&&!canTown(s))return;unlock(s);
   if(!Object.hasOwn(views,view))return;mode=view;flash="";leadReply=null;render(focus);
 }
 nav.addEventListener("click",ev=>{const k=ev.target.closest("[data-view]");if(k)show(k.dataset.view);});
 shell.addEventListener("click",ev=>{
   const a=ev.target.closest("[data-action]");if(!a)return;
   if(!canTown(getStory()))return;
   const {action,arg,n}=a.dataset;
   if(action==="view"){show(arg);return;}
   const step=t.stages[arg]||0;
   const r=townPerform(t,action,arg,n===""?undefined:Number(n));
   leadReply=r.narration?{...r,time:BellwickSun.lead(arg,step,t.turned)}:null;
   flash=leadReply?"":r.msg;
   if(r.ok)save();
   if(action==="travel"&&r.ok){mode="town";render(true);}else {
     render(false);
     const same=[...shell.querySelectorAll("button[data-action]")].find(x=>x.dataset.action===action&&x.dataset.arg===arg&&x.dataset.n===n&&!x.disabled);
     (leadReply?shell.querySelector(".town-narration"):same||shell.querySelector(".town-message"))?.focus({preventScroll:true});
     if(leadReply)shell.querySelector(".town-narration")?.scrollIntoView({block:"nearest"});
     else if(action!=="price"&&action!=="day"&&action!=="buy"&&action!=="order"&&action!=="upgrade"&&action!=="open")shell.querySelector(".town-message")?.scrollIntoView({block:"nearest"});
   }
 });
 return {knownCast,sync(s){unlock(s);navState();},show,fundWar(cost){const r=townPerform(t,"fundWar",cost);if(r.ok)save();return r.ok;},support(){return townSupport(t);}};
}
