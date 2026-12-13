const assert=require("node:assert/strict"), fs=require("node:fs"), vm=require("node:vm");
const files=["story.js","story-middle.js","story-end.js","war.js","town-data.js","town-stories.js","portraits.js","sunlight.js","scene-art.js"];
const context=vm.createContext({assert});
vm.runInContext(files.map(f=>fs.readFileSync("dist/"+f,"utf8")).join("\n")+`
 const el={dataset:{},innerHTML:""};
 assert.deepEqual(Object.keys(BellwickArt.scenes).sort(),Object.keys(SCENES).sort());
 assert.deepEqual(Object.keys(BellwickArt.endings).sort(),Object.keys(ENDINGS).sort());
 const validate=([place,light,...people])=>{
   assert(Object.hasOwn(BellwickArt.placeNames,place),place);
   for(const name of people)assert(name==="stranger"||Object.hasOwn(BellwickArt.cast,name),name);
 };
 for(const [id,entry] of Object.entries(BellwickArt.scenes)){
   validate(entry);
   BellwickArt.story(el,id,null);
   const sun=BellwickSun.story({node:id});
   assert(el.innerHTML.includes('data-sun="'+(sun.up?"up":"down")+'"'),id);
   assert(!el.innerHTML.includes(sun.up?'data-sky="moon"':'data-sky="sun"'),id);
   assert(el.innerHTML.includes('data-place="'+entry[0]+'"'));
   if(id!=="start")assert(el.innerHTML.includes('data-detail="'+id+'"'),"Missing prop in "+id);
   assert(!el.innerHTML.includes("undefined"));
 }
 for(const [id,entry] of Object.entries(BellwickArt.endings)){
   validate(entry);
   BellwickArt.story(el,"end",id);
   assert(el.innerHTML.includes('data-place="'+entry[0]+'"'));
   assert(el.innerHTML.includes('data-detail="'+id+'"'),"Ending prop "+id);
 }
 BellwickArt.story(el,"inn");assert(el.innerHTML.includes("Woman in the snug"));assert(!el.innerHTML.includes("Lenore"));

 BellwickArt.story(el,"knock");assert(el.innerHTML.includes("Woman with umbrella"));assert(!el.innerHTML.includes("Lenore"));
 BellwickArt.story(el,"knock",null,null,new Set(["lenore"]));assert(el.innerHTML.includes('data-person="Lenore"'));
 BellwickArt.story(el,"road");assert(el.innerHTML.includes('data-person="Council worker"'));assert(!el.innerHTML.includes("Lewis"));
 BellwickArt.story(el,"road",null,null,new Set(["lewis"]));assert(el.innerHTML.includes('data-person="Lewis"'));
 assert(el.innerHTML.includes('data-feature="pear-tree-on-bank"'));assert(el.innerHTML.includes('data-feature="cottages-on-dry-bank"'));
 assert(BellwickArt.lead("deposit",1,"bank").includes('data-person="Woman behind the counter"'));
 assert(!BellwickArt.lead("deposit",1,"bank").includes("Vittoria"));
 assert(BellwickArt.lead("deposit",1,"bank",new Set(["vittoria"])).includes('data-person="Vittoria"'));
 assert.deepEqual(BellwickArt.namesFromLeads({deposit:{1:true,5:true}}),["vittoria","safiya","rook"]);
 assert(BellwickArt.portraitLabel("driver","start",new Set())==="Bus driver");

 BellwickArt.story(el,"house");assert(!el.innerHTML.includes("data-person"));
 for(const [id,arc] of Object.entries(ARCS)){
   assert.equal(BellwickArt.leads[id].length,arc.steps.length,id);
   for(const [i,step] of arc.steps.entries()){
     validate([step.place,"day",...BellwickArt.leads[id][i]]);
     const markup=BellwickArt.lead(id,i,step.place);
     assert(markup.includes('data-place="'+step.place+'"'),step.title);
     assert(markup.includes('data-detail="'+id+':'+i+'"'),step.title);
     assert(!markup.includes("undefined"));
     const late=BellwickArt.lead(id,i,step.place,new Set(),BellwickSun.lead(id,i,true));
     assert(late.includes('data-sun="down"'));
     assert(!late.includes('data-sky="sun"'));
   }
 }
 for(const id of Object.keys(PLACES)){
   BellwickArt.town(el,"town",id,BellwickSun.story({node:"square"}));
   assert(el.innerHTML.includes('data-place="'+id+'"'));
 }
 // The same place at the two sides of dawn must repaint, even if
 // both illustrations have the warm dawn palette.
 BellwickArt.town(el,"town","bridge",BellwickSun.story({node:"haven"}));
 assert(!el.innerHTML.includes('data-sky="sun"'));
 BellwickArt.town(el,"town","bridge",BellwickSun.story({node:"morning"}));
 assert(el.innerHTML.includes('data-sky="sun"'));
 BellwickArt.story(el,"start");assert(el.innerHTML.includes("stone bridge over the reservoir"));
 BellwickArt.story(el,"landing",null,{from:"knock",index:0},new Set(["lenore","mara"]));assert(el.innerHTML.includes('data-person="Lenore"'));
 BellwickArt.story(el,"landing",null,{from:"knock",index:1},new Set(["lenore","mara"]));assert(el.innerHTML.includes('data-person="Mara"'));assert(!el.innerHTML.includes('data-person="Lenore"'));
 BellwickArt.story(el,"road");const day=el.innerHTML;
 BellwickArt.story(el,"bridge");assert(el.innerHTML.includes('data-place="bridge"'));assert.notEqual(el.innerHTML,day);
 // Exercise the same cache key across visits, overlays and resolutions.
 const frame=(node,detail,extra={},phase=null)=>{
   const s={node,flags:{},...extra};
   BellwickArt.story(el,node,s.ending,s.beat,new Set(Object.keys(BellwickArt.cast)),phase,s);
   assert(el.innerHTML.includes('data-detail="'+detail+'"'),detail+" · "+el.dataset.artKey);
   assert(!/NaN|undefined/.test(el.innerHTML),detail);
   return el.innerHTML;
 };
 const people=(markup,...names)=>assert.deepEqual([...markup.matchAll(/data-person="([^"]+)"/g)].map(m=>m[1]),names);
 const has=(markup,feature)=>markup.includes('data-feature="'+feature+'"');
 const anchor=(markup,feature)=>{
   const mark='data-feature="'+feature+'"><g transform="translate(';
   assert(markup.includes(mark),feature);
   return markup.split(mark)[1].split(")")[0].split(" ").map(Number);
 };
 // The pulley and the boot belong to separate workers. Inspect their
 // positions in the landscape, including the centre crop on a phone.
 const gate=frame("gatehouse","gatehouse");
 people(gate,"June","Ada");
 for(const f of ["equipment-gate","wicket-ajar","worker-at-chain","worker-at-door"])assert(has(gate,f),f);
 const [bx,by]=anchor(gate,"bracing-boot"),[px,py]=anchor(gate,"pulley-chain");
 assert(bx>200&&px<1000&&px-bx>100,"Keep the chain clear of the boot");
 assert(by>=200&&by<230&&py<60,"Boot on the threshold, pulley on the track");
 const inspection=frame("end","truce",{ending:"truce"});
 assert(has(inspection,"equipment-gate")&&has(inspection,"wicket-closed")&&has(inspection,"pulley-chain"));
 for(const f of ["bracing-boot","worker-at-chain","worker-at-door"])assert(!has(inspection,f),f);
 // The same bend of the reservoir has three different sight lines.
 // Check both the subjects of each illustration and their paint order.
 const layers=(view,...features)=>{
   let prev=-1;
   for(const name of features){
     const pos=view.indexOf('data-feature="'+name+'"');
     assert(pos>prev,"Missing or misplaced layer "+name);
     prev=pos;
   }
 };
 // Check both camera distances. The road runs from bank to bank, with
 // each of the four arches starting at its near edge, below traffic.
 BellwickArt.story(el,"start");
 const arrival=el.innerHTML;
 const featureBody=(view,name)=>view.split('data-feature="'+name+'">')[1];
 for(const [view,left,right,lip] of [[arrival,514,822,166],[day,332,804,177]]){
   layers(view,"west-bank","east-bank","continuous-road","stone-causeway","pear-tree-on-bank","east-verge-tree");
   const surface=featureBody(view,"continuous-road").split('d="')[1].split('"')[0];
   assert(surface.startsWith("M0 ")&&surface.includes("H"+right+"C")&&surface.includes("1200 99V129"));
   assert(surface.includes(right+" "+lip+"H"+left+"Q"),"Road must span the full deck");
   const stone=featureBody(view,"stone-causeway").split('data-feature=')[0];
   for(let i=0;i<4;i++){
     const x=left+i*(right-left)/4;
     assert(stone.includes("translate("+x+" "+lip+")"),"Arch "+i+" must meet the paved edge");
   }
   const [west,wy]=anchor(view,"pear-tree-on-bank"),[east,ey]=anchor(view,"east-verge-tree");
   assert(west+60<left&&east-60>right&&wy>200&&ey>190,"Both trees need soil clear of the road");
 }
 layers(arrival,"bus-stop-verge","stopped-bus","route-six-post","roadside-suitcase");
 const [postX,postY]=anchor(arrival,"route-six-post"),[caseX,caseY]=anchor(arrival,"roadside-suitcase");
 assert(caseX>=270&&caseX+25<postX-18&&caseY>=191&&caseY<=214,"Case must stand on the verge");
 assert(postX>=440&&postX<=480&&postY>=188&&postY<=207,"Sign footing must sit inside the kerb");
 const bus=featureBody(arrival,"stopped-bus").split('data-feature=')[0];
 const [busX,busY]=anchor(arrival,"stopped-bus"),scale=Number(bus.split("scale(")[1].split(")")[0]);
 const wheels=[...bus.matchAll(/<ellipse cx="([0-9]+)" cy="([0-9]+)" rx="16" ry="16"/g)];
 assert.equal(wheels.length,2);
 for(const [,cx,cy] of wheels){
   const ground=busY+(Number(cy)+16)*scale;
   assert(busX+cx*scale<postX&&ground>=151&&ground<=181,"Bus tyres on asphalt");
 }
 layers(BellwickArt.lead("radio",1,"bridge"),"stone-causeway","near-parapet","radio-set");
 const landing=BellwickArt.lead("deposit",10,"bridge");
 layers(landing,"moored-ferry","quay","coffin-bearers");
 assert(!has(landing,"ferry-on-sleepers")&&!has(landing,"continuous-road"));
 layers(frame("mill","mill"),"tree-bed","millrace");
 layers(frame("square","square"),"tree-bed","market-bunting");
 assert(has(frame("nightHunt","nightHunt"),"shelter-benches"));
 for(const id of ["consent","embrace","underwell","underterms","underwake"]){
   const view=frame(id,id),stairs=id==="consent"||id==="embrace";
   layers(view,"cellar-floor",stairs?"cellar-stairs":"cellar-ladder");
   assert(!has(view,stairs?"cellar-ladder":"cellar-stairs"));
 }
 assert(has(frame("letter","letter"),"paper-on-counter"));
 assert(has(frame("counterplan","counterplan"),"notice-on-window"));
 const slip=frame("ferry","ferry"),arch=frame("landing","landing");
 const shed=frame("trap","trap"),wake=frame("trapwake","trapwake");
 layers(slip,"cottages-on-dry-bank","dry-slip","ferry-on-sleepers","tender-board");
 layers(arch,"cottages-on-dry-bank","retaining-wall","gallery-light","lifting-grille","gate-bell","numbered-steps");
 assert(has(arch,"submerged-lane")&&!has(arch,"equipment-gate"));
 for(const view of [shed,wake]){
   layers(view,"cottages-on-dry-bank","gravel-bank","ramp-piles","boat-ramp","boat-shed");
   assert(!has(view,"retaining-wall"));
 }
 for(const view of [arch,shed,wake])assert(!has(view,"ferry-on-sleepers")&&!has(view,"dry-slip"));
 for(const view of [arch,slip])assert(!has(view,"boat-shed"));
 layers(shed,"boat-ramp","light-in-shed","light-on-ramp");
 const [lx,ly]=anchor(shed,"light-on-ramp");
 assert(lx>510&&lx<710&&ly>=195&&ly<=209,"Lantern rests on boards beyond the shed");
 assert(has(wake,"coats-on-chair")&&!has(shed,"coats-on-chair"));
 assert(!has(wake,"light-in-shed")&&!has(wake,"light-on-ramp"));
 const kitchen=frame("house","house");
 layers(kitchen,"street-through-glass","council-cap","behind-clock");
 assert(!has(frame("letter","letter"),"behind-clock"));
 assert(has(frame("witness","witness"),"wall-phone"));
 assert(has(frame("ada","ada"),"index-slip"));
 for(const i of [0,3]){
   const bench=BellwickArt.lead("radio",i,"repair");
   layers(bench,"bench-radios","lit-dial");
   const sets=bench.split('data-feature="radio-set"');
   assert.equal(sets.length-1,3,"No extra radio on the bench");
   const dial=anchor(bench,"lit-dial");
   assert(sets[2].startsWith('><g transform="translate('+dial.join(" ")+') '),"Dial on the middle set");
 }
 const hooks=frame("culvert","culvert");
 assert(has(hooks,"coat-rack")&&has(hooks,"school-blazer"));
 assert.equal(hooks.split('data-feature="coat-hook"').length-1,16);
 assert.equal(frame("supper","supper").split('data-feature="apple"').length-1,4);
 const bill=frame("lightBill","lightBill"),tin=frame("workTin","workTin"),pin=frame("pinprick","pinprick");
 people(bill);people(tin);people(pin,"Miriam");
 assert(bill.includes('data-place="house"')&&has(bill,"kitchen-phone")&&has(bill,"candle-account"));
 for(const view of [tin,pin]){
   assert(view.includes('data-place="shop"')&&view.includes('data-sun="down"'));
   assert(has(view,"extension-phone")&&has(view,"sewing-tin")&&has(view,"brass-lid"));
   const [x,y]=anchor(view,"sewing-tin");
   assert(x>395&&x<712&&y>=157&&y<172,"Tin on shop counter, within mobile crop");
 }
 assert.deepEqual(anchor(pin,"sewing-tin"),anchor(tin,"sewing-tin"));
 assert(tin.includes('data-state="closed"')&&has(tin,"receipt"));
 assert(pin.includes('data-state="ajar"')&&!has(pin,"receipt"));
 for(const detail of ["pins","protruding-pin","red-thread","sewing-cloth"])
   assert(has(pin,detail)&&!has(tin,detail),detail);
 const road=frame("escape","escape"),shore=frame("end","scar",{ending:"scar"});
 assert(has(road,"cattle-gate")&&!has(shore,"cattle-gate"));
 for(const view of [road,shore])assert(has(view,"dry-service-road")&&has(view,"lantern-on-bank"));
 assert(has(frame("hunterDepot","hunterDepot"),"desk-lamp"));
 people(frame("shopday","shopday"),"Beth");
 people(frame("return1","return1",{visits:["archive"]}),"Mara");
 people(frame("return1","lastBus",{visits:["archive","church"]}),"Mara","Council clerk");
 assert(has(el.innerHTML,"street-through-glass"));
 assert(!has(frame("return1","missedBus",{visits:["archive","church","ferry"]}),"street-through-glass"));
 frame("cafe","mapExit",{flags:{mappedExit:true}});
 people(frame("valevisit","challenge",{flags:{questionVale:"church"}}),"Elias Vale");
 people(frame("haven","ration",{interlude:"ration"}),"Mara");
 people(frame("caller","chair",{interlude:"sire",clan:"Brujah"}),"Miriam");
 people(frame("caller","mirror",{interlude:"sire",clan:"Nosferatu"}),"Ruth");
 people(frame("caller","parcel",{interlude:"sire",clan:"Tzimisce"}));
 people(frame("caller","caller"),"June");
 people(frame("hunterLetter","trace",{interlude:"trace"}));
 people(frame("hunterDawn","phone",{interlude:"phone"}));
 people(frame("hunterDawn","hunterDawn"),"Ada");
 for(const asset of Object.keys(WAR_ASSETS)){
   const prep=frame("warPrep","prep:"+asset,{flags:{warAssets:[asset]}});
   assert.equal(has(prep,"street-through-glass"),["security","allies"].includes(asset));
 }
 const flags={warAssets:["ghouls","szlachta"],warCostly:true};
 people(frame("warAfter","dose",{flags}),"Kit","Miriam");
 flags.ghoulTerms="care";
 people(frame("warAfter","skylight",{flags}),"Emil","Ada");
 flags.rooms="home";
 people(frame("warAfter","rescue",{flags}),"June");
 assert(has(el.innerHTML,"tiled-passage"));
 flags.dawnRisk=true;
 people(frame("warAfter","shutter",{flags}));
 assert(has(el.innerHTML,"tiled-passage"));
 flags.relief="wait";
 people(frame("warAfter","warAfter",{flags}),"Ada");
 frame("warAfter","sisters",{flags:{warAssets:["allies"]}});
 frame("end","lostVan",{ending:"keep",flags:{lostVan:true}});
 frame("end","lostSelf",{flags:{lostSelf:true}});
 frame("end","closing",{},"nights");
 frame("end","homecoming",{flags:{hunterDone:"return"}},"hunter");
 frame("end","lastCall",{flags:{hunterDone:"call"}},"hunter");
 for(const [detail,flags] of Object.entries({
   finalDeath:{finalDeath:true},depart:{warDone:"depart"},rebuild:{warDone:"rebuild"},
   warWatch:{warWatch:true},nightShift:{warClan:"Brujah"},tenants:{warClan:"Tzimisce"},exchange:{warClan:"Nosferatu"}
 }))frame("end",detail,{flags},"war");
`,context);
console.log("Scene, ending, town, and every side-quest illustration are mapped.");
