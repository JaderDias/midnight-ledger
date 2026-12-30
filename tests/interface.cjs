"use strict";
const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");

// Execute the actual page scripts as separate classic scripts in document order.
const index=fs.readFileSync("dist/index.html","utf8");
const scripts=Array.from(index.matchAll(/<script\b[^>]*\bsrc="([^"?#]+)/g),([,file])=>
  new vm.Script(fs.readFileSync("dist/"+file,"utf8"),{filename:file}));
const saves=new Map();
function page(){
  let agree=false,prompt="";
  const controls=new Map();
  function get(key){
    if(!controls.has(key))controls.set(key,{
      dataset:{},options:[{value:""}],value:"",events:{},parentElement:{},innerHTML:"",open:false,
      elements:{namedItem:name=>get("field:"+name)},querySelector:get,getElementById:id=>get("#"+id),
      addEventListener(k,fn){this.events[k]=fn;},showModal(){this.open=true;},
      close(){this.open=false;this.events.close?.();},focus(){},scrollIntoView(){},setAttribute(){},
      insertAdjacentHTML(_,text){this.innerHTML+=text;},
      querySelectorAll(selector){
        // Submit the boxes the game itself checked, not a synthetic roll.
        if(selector==="input[data-die]:checked")
          return Array.from(this.innerHTML.matchAll(/data-die="(\d+)" checked/g),([,die])=>({dataset:{die}}));
        return [];
      }
    });
    return controls.get(key);
  }
  for(const [tag,id] of index.matchAll(/<[^>]*\bid="([^"]+)"[^>]*>/g))get("#"+id).hidden=/\bhidden\b/.test(tag);
  const document=get("document");
  document.documentElement=get("html");
  const ctx=vm.createContext({document,location:{hash:"#bellwick"},window:{addEventListener(){}},confirm:message=>{prompt=message;return agree;},localStorage:{getItem:k=>saves.get(k)??null,setItem:(k,v)=>saves.set(k,v)}});
  const random=value=>vm.runInContext("Math.random=()=>"+value,ctx);
  random(0.75); // Successful dice without a pair of tens.
  for(const script of scripts)script.runInContext(ctx);
  document.events.DOMContentLoaded();
  const key=vm.runInContext("KEY",ctx),townKey=vm.runInContext("TOWNKEY",ctx);
  const read=()=>JSON.parse(saves.get(key)||'{"node":"start"}');
  const html=id=>get("#"+id).innerHTML;
  // Delegate clicks only for buttons actually offered and enabled by the renderer.
  function click(id,attr="",dataset={}){
    const control=get("#"+id);
    assert.equal(control.hidden,false,id+" is hidden");
    if(attr){
      const tag=Array.from(control.innerHTML.matchAll(/<button\b[^>]*>/g),m=>m[0]).find(b=>
        b.includes("data-"+attr)&&Object.entries(dataset).every(([k,v])=>b.includes('data-'+k+'="'+v+'"')));
      assert(tag&&!tag.includes(" disabled"),"Unavailable "+attr+" at "+read().node+" "+JSON.stringify(dataset));
    }
    control.events.click({target:{dataset,closest(){return this;},hasAttribute:a=>a==="data-"+attr}});
  }
  return {get,html,read,click,random,key,townKey,ledger:()=>JSON.parse(saves.get(townKey)),
    restart(accept,fromEnding=false){
      agree=accept;prompt="";
      if(fromEnding)click("story","restart");else click("restart");
      return prompt;
    },
    story:(attr,data)=>click("story",attr,data),
    choose:i=>click("story","choice",{choice:String(i)}),
    press:key=>document.events.keydown({key:String(key),target:document}),
    view:view=>click("view-nav","view",{view}),
    town:(action,arg,n="")=>click("town-shell","action",{action,arg,n:String(n)})};
}

let p=page();
assert.match(p.html("story"),/The road into Bellwick/);
assert.match(p.html("story"),/Sun up.*Sunset near/);
assert.match(p.html("story"),/aria-describedby="scene-time"/);
assert.match(p.html("scene-art"),/data-place="road"[\s\S]+class="scene-portrait" data-person="Bus driver"><svg/);
assert.equal(p.get("#view-nav").hidden,true);
assert.equal(p.get("#town-shell").hidden,true);
assert.equal(p.get("#character-dialog").open,false);
assert.doesNotMatch(p.html("sheet"),/Businesses|Hunger|FLEDGLING|Camarilla|vampire court|Remember your Embrace/);
p.click("theme-toggle");
assert.equal(p.get("html").dataset.theme,"light");
assert.match(p.html("story"),/Sun up.*Sunset near/);

function visitBusinesses(){
  const scene=p.html("story"),before=p.read();
  assert.match(p.html("view-nav"),/data-view="businesses"/);
  p.story("town",{town:"businesses"});
  assert.equal(p.get("#story-layout").hidden,true);
  assert.match(p.html("town-shell"),/Premises for sale/);
  assert.match(p.html("town-shell"),/class="sun-state" data-sun="up"/);
  for(const [price,profit] of [[1950,389],[3350,669],[4750,948]]){
    assert(p.html("town-shell").includes("Estimated weekly profit · £"+profit));
    assert(p.html("town-shell").includes("Buy with manager · £"+price.toLocaleString("en-GB")+" · Need £"+(price-200).toLocaleString("en-GB")+" more"));
  }
  assert.match(p.html("town-shell"),/Jo Marchant · 8h × £12\/h = £96/);
  assert.match(p.html("town-shell"),/Kitty Short · 8h × £14\/h = £112/);
  assert.match(p.html("town-shell"),/Ada is missing · Search day 1 of 4/);
  assert.match(p.html("town-shell"),/Trade ahead · \+1 difficulty/);
  p.town("appoint","shop");
  assert.match(p.html("town-shell"),/MANAGED BY JO/);
  p.town("day","");
  assert.doesNotMatch(p.html("town-shell"),/data-action="day"/);
  assert.match(p.html("town-shell"),/Search day 2 of 4 · 1 delay/);
  p.view("shop");
  assert.match(p.html("town-shell"),/£510 revenue/);
  assert.match(p.html("town-shell"),/Restocking £278 · Cash after shift costs £136/);
  p.view("town");
  p.view("story");
  assert.equal(p.get("#story-layout").hidden,false);
  assert.equal(p.get("#town-shell").hidden,true);
  assert.deepEqual(p.read(),before);
  assert.match(p.html("sheet"),/Businesses · 1 owned[\s\S]*1 managed/);
  const prose=scene.match(/<div class="prose">.*?<\/div>/)[0];
  const folded='<details class="recap"><summary>Reread this scene</summary>'+prose+'</details>';
  assert(p.html("story").includes(folded));
  const visible=p.html("story").replace(folded,"");
  assert(!visible.includes(prose));
  assert.match(visible,/data-choice="0"/);
}

function retry(){
  p.random(0.01);
  p.choose(0);
  const pending=p.read(),display=p.html("story");
  assert(pending.pending&&!pending.pending.roll.ok);
  assert.match(display,/One more chance/);
  assert.match(display,/class="sun-state" data-sun="up"/);
  assert.equal(p.get("#view-nav").hidden,true);
  p=page();
  assert.equal(p.get("html").dataset.theme,"light");
  assert.equal(p.html("story"),display);
  assert.equal(p.get("#view-nav").hidden,true);
  p.story("reroll");
  const result=p.read();
  assert.equal(result.pending,null);
  assert.equal(result.turns,pending.turns+1);
  assert.equal(result.spentWill,pending.spentWill+1);
  assert(result.roll.rerolled&&result.roll.ok);
  assert.equal(result.roll.faces.filter(f=>f.changed).length,3);
  assert.match(p.html("story"),/Willpower spent/);
  assert.equal(p.get("#view-nav").hidden,false);
}

function hearing(){
  p.view("town");
  // Take the mill route, return to the bank with Wen and the signatures.
  const places=["shop","bank","archive","inn","bank","bridge","mill","repair","mill","bridge","bank","bank","shop"];
  const choices=[0,1,0,0,0,0,0,2,2,0,0,3,0];
  for(const [i,place] of places.entries()){
    if(p.html("town-shell").includes('data-action="travel" data-arg="'+place+'"'))p.town("travel",place);
    assert.match(p.html("town-shell"),/class="scene-art scene-art-inline"/);
    assert.match(p.html("town-shell"),/AFTER HOURS[\s\S]*?class="sun-state" data-sun="down"/);
    if(i===10){
      assert.match(p.html("town-shell"),/Wen states what/);
      p.view("leads");
      p.view("town");
      const html=p.html("town-shell");
      assert.match(html,/<summary>Reread this scene<\/summary>[\s\S]+Wen states what/);
      assert(!html.replace(/<details[^>]*>[\s\S]*?<\/details>/g,"").includes("Wen states what"));
    }
    p.town("arc","deposit",choices[i]);
  }
  assert.doesNotMatch(p.html("town-shell"),/data-arg="deposit"/);
  p.view("story");
  assert.equal(p.read().node,"mill");
  assert.match(p.html("story"),/<summary>Reread this scene<\/summary>/);
}

// Answering an in-scene question is not a story decision, roll or shop day.
const memories={
  letter:["past","medic"],cafe:["anchor","sam"],supper:["instinct","listen"],
  ada:["line","abandon"],gatehouse:["need","ada"],plan:["future","root"]
};
function answerQuestion(){
  const before=p.read(),id=before.node,ledger=p.ledger(),prompt=p.html("story");
  assert.doesNotMatch(prompt,/data-(?:choice|study|feed|town|review-background)\b|Optional\. Answer now, or keep going/);
  assert.equal(p.get("#view-nav").hidden,true,id);
  p=page();
  assert.equal(p.html("story"),prompt,id+" question survives reload");
  assert.equal(p.get("#view-nav").hidden,true,id);
  for(let i=1;i<=9;i++)p.press(i);
  assert.deepEqual(p.read(),before,id+" keyboard shortcut bypassed question");
  assert.equal(p.get("#lock-dialog").open,false);
  if(id==="house"){
    assert.match(prompt,/data-name="Robin".*data-name="Alex".*data-profile-field="name"/);
    p.story("skip-name");
    assert.equal(p.read().profile.name,"");
  }else if(id==="square"){
    p.story("crush",{crush:"private"});
    assert.equal(p.read().childhoodCrush,"private");
  }else{
    const [memory,answer]=memories[id];
    p.story("memory",{memory,answer});
    assert.deepEqual(p.read().background,{...before.background,[memory]:answer});
  }
  const ready=p.html("story"),after=p.read();
  assert.doesNotMatch(ready,/data-(?:memory|crush|skip-name)\b/);
  assert.match(ready,/data-choice="0"/,id);
  assert.match(ready,/data-study=/,id);
  assert.equal(p.get("#view-nav").hidden,id==="house"||id==="letter",id);
  for(const field of ["node","turns","logs","roll","pending","xp","spentWill","hunger","backgroundLocked"])
    assert.deepEqual(after[field],before[field],id+" changed "+field);
  p=page();
  assert.equal(p.html("story"),ready,id+" answer survives reload");
  assert.deepEqual(p.ledger(),ledger,id+" changed town progress");
}

// Revisit a decision hub twice, then follow Miriam into the vampire chapters.
let millSave;
const route={mill:1,vigil:1,offer:1,consent:1,cross:1};
const returns=[],interludes=[],preparations=[];
let officeSave;
for(let step=0;step<80;step++){
  const s=p.read(),id=s.node,story=p.html("story"),art=p.html("scene-art");
  assert.match(art,/^<figure class="scene-art"/);
  assert.doesNotMatch(story,/undefined|NaN/);
  const sun=story.match(/class="sun-state" data-sun="(up|down)"/);
  assert(sun,id+" must show the light outside");
  assert(art.includes('data-sun="'+sun[1]+'"'),id+" art and label disagree");
  if(id==="letter"||id==="valevisit"||id==="warPrep")assert.equal(sun[1],"down");
  if(id==="morning")assert.match(story,/Sun up.*Just risen/);
  if(["haven","hunterDawn","public","court","escape"].includes(id)&&!s.interlude)
    assert.match(story,/Sun down.*Sunrise near/);
  if(id==="end"){
    if(!s.flags.warDone){p.story("war");continue;}
    assert.equal(s.clan,"Brujah");
    assert(s.flags.warHeld&&s.flags.hunterDone&&s.flags.nightsDone);
    assert.match(story,/CHAPTER 14/);
    assert.doesNotMatch(story,/data-war/);
    break;
  }
  if(id==="lenore")officeSave=new Map(saves);
  if(id==="house"||id==="square"||memories[id])answerQuestion();
  if(id==="letter"){
    p.click("edit-character");
    assert(p.get("#character-dialog").open);
    assert.equal(p.get("#tabletop-sheet").hidden,false);
    assert.match(p.html("tabletop-sheet"),/Paramedic/);
    p.click("skip-character");
  }
  if(id==="shopfront"){
    const note=story.match(/<blockquote class="till-note"[^>]*>(.*?)<\/blockquote>/);
    assert(note);
    assert.match(note[1],/mind the shop until I can turn the sign myself/);
    assert.match(note[1],/The change tin is for stock/);
    assert(story.indexOf("the word “until”")>note.index+note[0].length);
  }
  if(id==="square")visitBusinesses();
  if(id==="landing"){
    assert.match(story,/Shop delay \+1 difficulty/);
    assert.match(story,/The water has covered another step/);
  }
  if(id==="lightBill")assert.match(story,/Venn.*Mr Pye.*tenants/);
  if(id==="nightwork")assert.match(story,/bandaged thumb.*told me about your thumb/);
  if(id==="vigil")assert.match(story,/exactly where to put my hands.*take the calls/);
  if(id==="mill"){
    assert.match(story,/silver thimble/);
    millSave=new Map(saves);
    hearing();
  }
  if(id==="lenore")assert.match(p.html("sheet"),/Who hears the evidence.*County investigator.*Camarilla.*vampire court/);
  if(id==="cross")assert.match(story,/county investigator at the depot.*charge against Vale to the vampire court/);
  if(id==="court"){
    assert.match(story,/THE VAMPIRE COURT/);
    assert.match(art,/Prince’s officer/);
  }
  if(id==="embrace"){
    assert.match(story,/the banister.*Brujah/);
    assert.doesNotMatch(p.html("sheet"),/Remember your Embrace/);
  }
  if(id==="counterplan"){
    assert.match(story,/finish the question after sunset.*Nell has brought soup/);
    assert.match(p.html("sheet"),/Why Miriam chose you.*hands on the glass.*Edie/);
    assert.match(p.html("sheet"),/Camarilla.*<details><summary>Remember your Embrace<\/summary>.*the banister.*finish the question after sunset/);
  }
  if(id==="archive"){
    assert.doesNotMatch(story,/class="recap"/);
    retry();
    continue;
  }
  if(id==="return1"){
    if(!returns.length)assert.match(story,/data-profile-field="orientation"/);
    assert.equal(s.profile.orientation,"");
    returns.push(story.match(/<div class="prose">.*?<\/div>/)[0]);
    if(returns.length===2)assert.match(art,/data-person="Council clerk"/);
  }
  if(id==="firstDusk")assert.match(p.html("sheet"),/BRUJAH · FLEDGLING[\s\S]+Hunger/);
  if(s.interlude){
    interludes.push(s.interlude);
    if(s.interlude==="sire")assert.match(art,/data-place="mill" data-light="dusk"[\s\S]+data-person="Miriam"/);
    if(s.interlude==="phone"){
      assert.match(art,/data-place="shop" data-light="dawn"/);
      assert.doesNotMatch(art,/data-person=/);
    }
  }
  if(id==="warPrep"){
    assert(story.includes("Agreements "+preparations.length+" / 2"));
    preparations.push(story.match(/<div class="prose">.*?<\/div>/)[0]);
  }
  const available=[...p.html("story").matchAll(/data-choice="(\d+)">/g)];
  assert(available.length,"No enabled choices at "+id);
  if(id==="letter")p.press(1);
  else p.choose(route[id]??available[0][1]);
  if(id==="plan"){
    const dialog=p.get("#lock-dialog");
    assert(dialog.open);
    assert.deepEqual(p.read().background,Object.fromEntries(Object.values(memories)));
    dialog.returnValue="cancel";
    dialog.close();
    assert.equal(p.read().node,"plan");
    assert.equal(p.read().backgroundLocked,false);
    p.press(1);
    assert(dialog.open);
    dialog.returnValue="lock";
    dialog.close();
    assert(p.read().backgroundLocked);
    assert.equal(p.read().turns,s.turns+1);
    p.click("edit-character");
    assert.match(p.html("tabletop-sheet"),/Backstory locked/);
    assert.doesNotMatch(p.html("tabletop-sheet"),/data-memory=/);
    p.click("skip-character");
  }
  if(s.interlude)assert.notEqual(p.html("scene-art"),art);
  assert(!p.read().pending);
}
assert(p.read().flags.warDone);
assert.equal(new Set(returns).size,2);
assert.equal(new Set(preparations).size,2);
assert.deepEqual(interludes,["sire","phone"]);
assert.equal(page().html("story"),p.html("story"));
p.view("businesses");
assert.match(p.html("town-shell"),/Next round in 3 days/);
assert.match(p.html("town-shell"),/class="sun-state" data-sun="down"/);
assert.match(p.html("scene-art"),/data-light="night"/);
p.town("day","");p.town("day","");
assert.match(p.html("town-shell"),/Delivery rota · Due tomorrow/);
assert.match(p.html("town-shell"),/Hire 1 driver · £120 and advance/);
assert.doesNotMatch(p.html("town-shell"),/Start next day/);
p.town("day","deliver");
assert.match(p.html("town-shell"),/Trade is suspended today/);
assert.match(p.html("town-shell"),/2 \/ 5/);

// Exercise a real purchase and restart while the Businesses view is active.
for(let i=0;i<80&&p.ledger().cash<1950;i++){
  p.town("day",p.html("town-shell").includes('data-arg="deliver"')?"deliver":"");
}
p.town("acquire","bakery");
const past=p.ledger(),ending=p.read(),pastView=p.html("town-shell");
assert(past.holdings.bakery.managed&&past.day>1);
assert.match(p.restart(false),/all town progress, including purchased businesses/);
assert.deepEqual(p.ledger(),past);
assert.deepEqual(p.read(),ending);
assert.equal(p.html("town-shell"),pastView);
assert.deepEqual(page().ledger(),past);
p.restart(true);
assert.equal(p.get("#story-layout").hidden,false);
assert.equal(p.get("#town-shell").hidden,true);
assert.equal(p.get("#view-nav").hidden,true);
assert.equal(p.html("town-shell"),"");
assert.match(p.html("story"),/The road into Bellwick/);
assert.doesNotMatch(p.html("story"),/Reread this scene/);
const started=p.read(),ledger=p.ledger();
assert.notEqual(started.runId,ending.runId);
assert.equal(started.node,"start");
assert.equal(started.turns,0);
assert.equal(ledger.storyRun,started.runId);
assert.equal(ledger.day,1);
assert.equal(ledger.ap,5);
assert.equal(ledger.cash,200);
assert.deepEqual(ledger.holdings,{shop:{managed:false}});
assert.equal(ledger.maxChapter,0);
assert.deepEqual(ledger.receipts,[]);
p=page();
assert.deepEqual(p.ledger(),ledger);
assert.equal(p.get("#restart").hidden,true);
assert.equal(p.get("html").dataset.theme,"light");
for(let i=0;i<10&&p.read().node!=="square";i++){
  if(p.read().node==="house")p.story("name",{name:"Robin"});
  if(p.read().node==="letter"){
    assert.match(p.html("story"),/My dear Robin/);
    p.story("memory",{memory:"past",answer:"driver"});
  }
  p.choose(0);
}
assert.equal(p.read().node,"square");
p.story("crush",{crush:"elin"});
assert.equal(p.read().childhoodCrush,"elin");
p.view("businesses");
assert.match(p.html("town-shell"),/1 owned · 0 managed/);
assert.match(p.html("town-shell"),/Search day 1 of 4 · 0 delays/);
assert.match(p.html("town-shell"),/Need £1,750 more/);

// An opening scene saved by the old version can still have an empire.
// Reopening keeps it intact and makes Restart available immediately.
const oldStart={...started};
delete oldStart.restarted;
saves.set(p.key,JSON.stringify(oldStart));
saves.set(p.townKey,JSON.stringify({...past,storyRun:started.runId}));
p=page();
assert(p.ledger().holdings.bakery.managed);
assert.equal(p.ledger().day,past.day);
assert.equal(p.get("#restart").hidden,false);
p.restart(true);
assert.equal(p.ledger().day,1);
assert.equal(p.ledger().cash,200);
assert.deepEqual(p.ledger().holdings,{shop:{managed:false}});
// The end-of-story action shares the same confirmation and reset.
saves.set(p.key,JSON.stringify({...ending,flags:{...ending.flags,lostSelf:true}}));
saves.set(p.townKey,JSON.stringify(past));
p=page();
assert.match(p.html("story"),/Start another story/);
assert.match(p.restart(false,true),/purchased businesses/);
assert(p.ledger().holdings.bakery.managed);
p.restart(true,true);
assert.equal(p.read().node,"start");
assert.deepEqual(page().ledger().holdings,{shop:{managed:false}});
// Reuse the mill save to follow the other sires through their first sunrise.
for(const [path,scene,wake,dawn] of [
  [[2,1,1],"underwake",/Ruth takes her wrist.*stranger in the polished metal/,/whole day’s messages/],
  [[3,2],"trapwake",/“Robin\?” It’s Mara.*Silas lets the rooms/,/fist around the little key/]
]){
  saves.clear();
  for(const [key,value] of millSave)saves.set(key,value);
  const mill=JSON.parse(saves.get(p.key));
  mill.veteran=true;
  mill.profile.name="Robin";
  saves.set(p.key,JSON.stringify(mill));
  p=page();
  for(const i of path)p.choose(i);
  assert.equal(p.read().node,scene);
  assert.match(p.html("story"),wake);
  assert.match(p.html("story"),/Sun down.*Sunrise near/);
  p.choose(1);
  assert.equal(p.read().node,"counterplan");
  const shop=p.html("story");
  assert.match(shop,dawn);
  const memory=page().html("sheet");
  assert.match(memory,/<details><summary>Remember your Embrace<\/summary>/);
  if(scene==="underwake")assert.match(memory,/Why Ruth chose you.*shop’s address/);
  else assert.match(memory,/Why Silas chose you.*original tally/);
  assert.match(memory,wake);
  assert.match(memory,dawn);
  assert.doesNotMatch(memory,/the banister/);
  assert(shop.search(dawn)<shop.indexOf("Nell has brought soup"));
  if(scene==="trapwake"){
    assert.match(shop,/data-feed="guest".*Mr Pye, one of Silas’s tenants/);
    p.story("feed",{feed:"guest"});
    const resumed=page();
    assert.match(resumed.html("story"),/Mr Pye opens his rent book/);
    assert.doesNotMatch(resumed.html("story"),/Your tenant|data-feed="guest"/);
    assert.deepEqual(resumed.ledger().holdings,JSON.parse(millSave.get(p.townKey)).holdings);
  }else assert.doesNotMatch(shop,/Mr Pye|data-feed="guest"/);
}
console.log("Page scripts, backstory questions, businesses, story, saved rolls, ending and fresh restart passed.");

// Both ways to use the switchboard survive a reload and the gatehouse
// question still gates the next action after the shortcut.
for(const early of [true,false]){
  saves.clear();
  for(const [k,v] of officeSave)saves.set(k,v);
  p=page();
  assert.match(p.html("story"),/Spend favour · No roll/);
  p.choose(early?2:0);
  p=page();
  assert.equal(p.read().node,"ledger");
  if(early){
    assert.match(p.html("story"),/Favour used to copy/);
    assert.doesNotMatch(p.html("story"),/data-choice="2"/);
    p.press(3);
    assert.equal(p.read().node,"ledger");
  }else{
    assert.match(p.html("story"),/Spend favour even on failure/);
    p.random(0.01);
    p.choose(2);
    assert(p.read().pending);
    assert.match(p.html("story"),/successes · [0-9]+ short/);
    p=page();
    p.story("reroll");
    assert.equal(p.read().node,"gatehouse");
    assert(p.read().flags.switchboardUsed);
    assert.match(p.html("story"),/data-memory="need"/);
    assert.doesNotMatch(p.html("story"),/data-choice=/);
  }
}
