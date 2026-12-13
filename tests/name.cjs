"use strict";
const assert=require("node:assert/strict"),vm=require("node:vm");
const scripts=new vm.Script(require("./load.cjs")({town:true}));

// Exercise the story and character controls with the saved game that a reload would see.
function page(saved){
  const elements=new Map();
  function get(id){
    if(!elements.has(id))elements.set(id,{
      options:[{value:""},{value:"Nonbinary"},{value:"Bisexual"}],parentElement:{},
      querySelector:get,elements:{namedItem:get},events:{},
      addEventListener(type,handler){this.events[type]=handler;},
      insertAdjacentHTML(_,html){this.innerHTML+=html;},focus(){},showModal(){},scrollIntoView(){}
    });
    return elements.get(id);
  }
  const context=vm.createContext({
    BellwickArt:{story(){}},createTownUI:()=>({sync(){},support:()=>({cash:200,businessCount:1,managedCount:0}),knownCast:()=>[]}),
    localStorage:{getItem:()=>JSON.stringify(saved),setItem:(_,raw)=>{saved=JSON.parse(raw);}},
    FormData:class extends Map{constructor(form){super(Object.entries(form.fields));}}
  });
  scripts.runInContext(context);
  context.document=get("document");
  vm.runInContext("Math.random=()=>.75;boot()",context);
  const story=get("#story");
  return {
    get,story:()=>story.innerHTML,sheet:()=>get("#sheet").innerHTML,read:()=>saved,
    click(key,value){story.events.click({target:{dataset:{[key]:value},closest(){return this;},hasAttribute:k=>k==="data-"+key}});},
    submit(name){story.events.submit({preventDefault(){},target:{dataset:{profileField:"name"},fields:{name}}});}
  };
}

const legacy={node:"house",visits:[],logs:[],flags:{},turns:4,notice:3,resolve:3,ties:3};
const identity={gender:"Nonbinary",orientation:"Bisexual"};
const start={...legacy,profile:identity};
for(const name of ["Robin","Alex"]){
  const p=page(start);
  assert(p.story().includes('data-name="'+name+'"'));
  assert.match(p.story(),/id="story-name"/);
  p.click("name",name);
  assert.equal(p.read().turns,start.turns);
  assert.deepEqual(p.read().profile,{...identity,name});
  assert(p.story().includes("Ada has written “"+name+"”"));
  assert.doesNotMatch(p.sheet(),/Gender|Orientation|Nonbinary|Bisexual/);
  p.get("#edit-character").events.click();
  assert.equal(p.get("gender").value,identity.gender);
  assert.equal(p.get("orientation").value,identity.orientation);
  const restored=page(p.read());
  assert.doesNotMatch(restored.story(),/data-profile-field="name"/);
  restored.click("choice","0");
  assert(restored.story().includes("My dear "+name+","));
  assert(page({...p.read(),node:"ada"}).story().includes("I should have told you years ago, "+name+","));
}
const custom=page(start);
custom.submit("   ");
assert.match(custom.story(),/id="story-name"/);
custom.submit("  Éva $& <img>  ");
assert.equal(custom.read().profile.name,"Éva $& <img>");
for(const text of [custom.story(),custom.sheet()]){
  assert(text.includes("Éva $&amp; &lt;img&gt;"));
  assert.doesNotMatch(text,/<img>/);
}
const skipped=page(legacy);
assert.doesNotMatch(skipped.story(),/data-choice=/);
skipped.click("choice","1");
assert.equal(skipped.read().node,"house");
skipped.click("skip-name","");
assert.equal(skipped.read().turns,legacy.turns);
assert.match(page(skipped.read()).story(),/data-choice="1"/);
skipped.click("choice","1");
assert.match(skipped.story(),/My dear,/);
assert.equal(skipped.read().profile.name,"");
console.log("Name suggestions, custom names, private character details, reload and unnamed legacy play passed.");
