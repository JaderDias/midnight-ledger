"use strict";
function createTownUI({getStory,onStory,shell,nav,sceneArt,announce}){
 let t=readTown(), mode="story", flash="", leadReply=null, storage=true;
 const word=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 function save(){try{localStorage.setItem(TOWNKEY,JSON.stringify(t));}catch{storage=false;}}
 const views={story:"Story",town:"Town",shop:"Shop",inventory:"Inventory",contacts:"Contacts",leads:"Leads"};
 const btn=(label,type,arg="",n="",disabled=false,extra="")=>'<button class="town-btn '+extra+'" data-action="'+type+'" data-arg="'+word(arg)+'" data-n="'+word(n)+'"'+(disabled?' disabled':'')+'>'+word(label)+'</button>';
 const go=(label,id)=>btn(label,"travel",id);
 const tab=(label,view,extra="")=>btn(label,"view",view,"",false,extra);
 const head=(cap,title,copy)=>'<p class="eyebrow">'+cap+'</p><h1 id="town-title" tabindex="-1">'+title+'</h1>'+(copy?'<p class="intro">'+copy+'</p>':'');
 const para=body=>'<div class="prose">'+body.trim().split(/\n\s*\n/).map(x=>'<p>'+word(x)+'</p>').join("")+'</div>';
 function unlock(s){
   const old=t.maxChapter, beat=townBeat(s);
   if(beat>t.maxChapter)t.maxChapter=beat;
   if(canTown(s)){
     if(s.flags?.lewis&&!t.contacts.lewis)t.contacts.lewis=1;
     if((s.flags?.mara||beat>=1)&&!t.contacts.mara)t.contacts.mara=1;
     if(s.flags?.nell&&!t.contacts.nell)t.contacts.nell=1;
     if(beat>=4&&!t.contacts.lenore)t.contacts.lenore=1;
   }
   if(old!==t.maxChapter)save();
   return canTown(s);
 }
 function navState(){
   nav.hidden=!canTown(getStory());
   if(nav.hidden){nav.innerHTML="";return;}
   nav.innerHTML=Object.entries(views).map(([k,v])=>'<button type="button" class="view-tab" data-view="'+k+'" '+(mode===k?'aria-current="page"':'')+'>'+v+'</button>').join("");
 }
 const footer=()=>'<p class="town-foot">'+(storage?'Progress saves on this device.':'Browser storage not available.')+' Story scenes stay where you left them.</p>';
 function status(){
   const f=townForecast(t);
   return '<div class="town-strip"><div><small>SHOP DAY</small><strong>'+t.day+'</strong></div><div><small>ACTIONS</small><strong>'+t.ap+' / '+TOWNLIMIT+'</strong></div><div><small>CASH</small><strong>'+fmt(t.cash)+'</strong></div><div><small>REPUTATION</small><strong>'+t.rep+' / 20</strong></div></div><div class="forecast"><span><strong>'+f.name+'</strong> · '+f.desc+'</span>'+btn("Start next day","day","","",false,"accent")+'</div>'+(t.buffer?'<p class="town-message">Overhead due: '+fmt(t.buffer)+'; putting in a market shift can help cover it.</p>':'');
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
   if(leadReply)out+='<div class="town-narration" tabindex="-1">'+para(leadReply.narration)+'<p class="hint">'+word(leadReply.progress)+'</p></div>';
   out+=para(c&&!names.has(id)?(anonymousPlace[t.place]||p.copy):p.copy);
   if(c){const known=names.has(id), trust=townTrust(t,id), contract=CONTRACTS[id], accepted=t.accepted[id];
     out+='<div class="town-card contact-spot"><div><h2>'+(known?c.name:c.role)+'</h2><p>'+(known?c.role+' · Rapport '+trust+'/6':'Not yet introduced')+'</p></div><div class="row">'+btn(known?"Talk to "+c.name.split(" ")[0]:"Introduce yourself","talk",id,"",!t.ap||!!t.used[id])+btn("Bring "+STOCK[c.gift].name.toLowerCase(),"gift",id,"",!t.ap||!!t.used[id]||!t.items[c.gift])+'</div>'+
     (accepted?'<p><strong>'+contract.title+'</strong> · '+contract.qty+' × '+STOCK[contract.item].name+' · '+fmt(contract.reward)+'</p>'+btn("Deliver order","fulfill",id,"",!t.ap||t.items[contract.item]<contract.qty,"accent"):contractAvailable(t,id)?'<p><strong>'+contract.title+'</strong> · '+contract.qty+' × '+STOCK[contract.item].name+' · '+fmt(contract.reward)+'</p>'+btn("Accept order","accept",id):"")+'</div>';
   }
   if(t.place==="shop")out+='<div class="row">'+tab("Open the shop ledger","shop","accent")+tab("Check stock and supplies","inventory")+'</div>';
   if(t.place==="market")out+='<div class="row">'+btn("Unload a delivery · Earn £8","work","","",!t.ap,"accent")+tab("Check supplier prices","shop")+'</div>';
   out+=pending.map(([id,a])=>{const index=t.stages[id]||0,step=a.steps[index];return '<section class="lead-scene"><p class="eyebrow">LEAD · '+a.title+(a.afterHours?' · AFTER HOURS':'')+'</p><h2>'+step.title+'</h2>'+BellwickArt.lead(id,index,step.place,names)+para(arcText(t,id,step))+'<div class="row">'+step.choices.map((o,i)=>{const e=o.e;const available=arcChoiceAllowed(t,e);return btn(o.label+(!available?" · Needs a witness or evidence":""),"arc",id,i,!available||(!a.afterHours&&!t.ap)||(e.pay&&t.cash<e.pay)||(e.stock&&t.items[e.stock[0]]<e.stock[1]));}).join("")+'</div></section>'}).join("");
   out+='<h2 class="town-h2">Where next?</h2><p class="town-foot">Travel is free. Trading, conversations and following leads use actions.</p><div class="town-grid">'+townPlaces(t).map(k=>'<div class="town-card map-card '+(k===t.place?"selected":"")+'"><p class="eyebrow">'+PLACES[k].when+'</p><h3>'+PLACES[k].name+'</h3>'+(k!==t.place?go("Visit "+PLACES[k].name,k):'<p class="here">You are here</p>')+'</div>').join("")+'</div>';
   return out;
 }
 function availability(id,n){return allowedStock(t,id)&&t.ap>0&&t.cash>=unitCost(t,id)*n&&t.items[id]+reserve(t,id)+n<=maxStock(t);}
 function shopView(){
   const active=getStory().turned, estimate=Object.keys(STOCK).filter(k=>allowedStock(t,k)).reduce((total,k)=>total+Math.min(t.items[k],demand(t,k))*t.prices[k],0);
   let out=head("BUSINESS LEDGER","Ada’s provisions",active?"Trade at dusk, when the lights across the high street come on.":"Buy stock, set prices, and keep enough cash for the next order.");
   if(t.day===1&&!t.daysOpened)out+=para("Ada’s pencil is still by the till. You can start with the stock already on the shelves. Check your inventory, adjust a price if you want, then open for trade. The till receipt will show what sold.")+'<div class="row">'+tab("Count what’s on the shelves","inventory")+'</div>';
   out+='<section class="town-card shop-open"><div><h2>'+ (t.opened?'Till closed for today':'Open for trade')+'</h2><p>'+(t.opened?'Trade again tomorrow. You can still deliver orders or restock.':'Spend '+openingCost(t)+(openingCost(t)===1?' action':' actions')+(wages(t)?' and '+fmt(wages(t))+' on wages':'')+'. At current prices and stock, estimated sales: '+fmt(estimate)+'.')+'</p></div>'+btn(active?"Trade after dusk":"Open for trade","open","","",t.opened||t.ap<openingCost(t)||t.cash<wages(t)||!Object.keys(STOCK).some(k=>allowedStock(t,k)&&t.items[k]),"accent")+'</section>';
   out+='<p class="town-foot">Weekly overhead: '+fmt(t.policy==="cooperative"?12:18)+' every seven days. Supplier orders arrive next day; quick restocks are available immediately. Higher prices usually sell fewer units.</p>';
   out+='<div class="town-grid shelves">'+Object.entries(STOCK).filter(([id])=>allowedStock(t,id)).map(([id,k])=>'<section class="town-card"><p class="eyebrow">SHELF STOCK · '+t.items[id]+' / '+maxStock(t)+'</p><h3>'+k.name+'</h3><p>'+k.note+'</p><div class="price-row"><span><small>SELLING PRICE</small><strong>'+fmt(t.prices[id])+'</strong></span><div class="row">'+btn("Lower "+k.name.toLowerCase()+" by £1","price",id,-1,t.prices[id]<=k.min)+btn("Raise "+k.name.toLowerCase()+" by £1","price",id,1,t.prices[id]>=k.max)+'</div></div><p class="town-foot">Estimated demand: '+demand(t,id)+' · Supplier: '+fmt(unitCost(t,id))+'/unit</p><div class="row">'+btn("Restock 3 · "+fmt(unitCost(t,id)*3),"buy",id,3,!availability(id,3))+btn("Order 8 · "+fmt(unitCost(t,id)*8),"order",id,8,!availability(id,8))+'</div></section>').join("")+'</div>';
   if(t.lastSale){const m=t.lastSale;out+='<section class="town-card spaced"><p class="eyebrow">TILL RECEIPT · DAY '+m.day+'</p><h2>'+fmt(m.revenue)+' revenue</h2><ul class="clues">'+m.lines.map(x=>'<li>'+x.units+' × '+STOCK[x.id].name+' · '+fmt(x.rev)+'</li>').join("")+'</ul><p>Wages: '+fmt(m.labour)+' · Sales after wages: '+fmt(m.revenue-m.labour)+'</p></section>';}
   out+='<h2 class="town-h2">Improvements</h2><div class="town-grid">'+Object.entries(UPGRADES).map(([id,u])=>'<section class="town-card"><h3>'+u.name+'</h3><p>'+u.desc+(id==="counter"?' Talk to Mara until Rapport 2.':id==="clerk"?' Open twice to unlock.':'')+'</p>'+btn(t.upgrades[id]?"Active":"Install · "+fmt(u.cost),"upgrade",id,"",!!t.upgrades[id]||!t.ap||t.cash<u.cost||(id==="counter"&&townTrust(t,"mara")<2)||(id==="clerk"&&t.daysOpened<2))+'</section>').join("")+'</div><div class="town-card spaced"><strong>To date</strong> · '+fmt(t.totals.sales)+' receipts · '+fmt(t.totals.spent)+' business expenses · '+t.daysOpened+' trading days '+(t.policy?'· '+({"cooperative":"Community shop",independent:"Independent shop",refuge:"Refuge"}[t.policy]):'')+'</div>';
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
   '<div class="town-grid"><section class="town-card"><p class="eyebrow">'+(end?"RESOLVED":"MAIN STORY")+'</p><h2>The return to Bellwick</h2><p>'+ (end?"The original investigation has a conclusion. Your life in town goes on.":"Find out what happened to Ada. Return to this story whenever you’re ready.")+'</p>'+tab(end?"Reread the aftermath":"Continue the story","story","accent")+'</section>'+Object.entries(ARCS).filter(([id,a])=>a.chapter<=t.maxChapter).map(([id,a])=>{const state=arcStatus(t,id), n=t.stages[id]||0, next=a.steps[n];return '<section class="town-card"><p class="eyebrow">'+({ready:"AVAILABLE",active:"IN PROGRESS",done:"RESOLVED",locked:"NOT YET AVAILABLE"}[state])+(n?' · '+n+'/'+a.steps.length:'')+'</p><h2>'+a.title+'</h2><p>'+a.desc+'</p>'+ (state==="done"&&arcOutcome(t,id)?'<h3>'+word(arcOutcome(t,id)[0])+'</h3>'+para(arcOutcome(t,id)[1]):"")+ (state==="ready"||state==="active"?'<p>Next: '+PLACES[next.place].name+'</p>'+go("Follow this lead",next.place):state==="locked"?'<p>Opens on shop day '+a.day+(a.needs?' once '+a.needs+' other leads are resolved.':'.')+'</p>':'')+'</section>';}).join("")+'</div>'+
    (t.log.length?'<h2 class="town-h2">Recent activity</h2><details open class="town-card"><summary>Town ledger</summary><ol class="journal">'+t.log.map(x=>'<li>Day '+x.day+' · '+word(x.msg)+'</li>').join("")+'</ol></details>':'');
 }
 function render(focus=false){
   navState();
   if(mode==="story"){shell.hidden=true;onStory();return;}
   shell.hidden=false;onStory(true);
   BellwickArt.town(sceneArt,mode,t.place,Object.entries(ARCS).some(([id,a])=>mode==="town"&&a.afterHours&&["ready","active"].includes(arcStatus(t,id))&&a.steps[t.stages[id]||0]?.place===t.place),knownCast());
   const v={town:townView,shop:shopView,inventory:inventoryView,contacts:contactsView,leads:leadsView};
   shell.innerHTML=status()+'<section class="town-stage">'+(flash?'<p class="town-message" role="status" tabindex="-1">'+word(flash)+'</p>':'')+(v[mode]||v.town)()+footer()+'</section>';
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
   const r=townPerform(t,action,arg,n===""?undefined:Number(n));leadReply=r.narration?r:null;flash=leadReply?"":r.msg;
   if(r.ok)save();
   if(action==="travel"&&r.ok){mode="town";render(true);}else {
     render(false);
     const same=[...shell.querySelectorAll("button[data-action]")].find(x=>x.dataset.action===action&&x.dataset.arg===arg&&x.dataset.n===n&&!x.disabled);
     (leadReply?shell.querySelector(".town-narration"):same||shell.querySelector(".town-message"))?.focus({preventScroll:true});
     if(leadReply)shell.querySelector(".town-narration")?.scrollIntoView({block:"nearest"});
     else if(action!=="price"&&action!=="day"&&action!=="buy"&&action!=="order"&&action!=="upgrade"&&action!=="open")shell.querySelector(".town-message")?.scrollIntoView({block:"nearest"});
   }
 });
 return {knownCast,sync(s){unlock(s);navState();},show,fundWar(cost){const r=townPerform(t,"fundWar",cost);if(r.ok)save();return r.ok;},support(){return {cash:t.cash,proof:t.gear.includes("transcript"),community:t.marks.communityShelf||t.rep>=7,road:t.gear.includes("torch")||t.marks.publicRoutes};}};
}
