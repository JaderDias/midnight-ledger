const assert=require("node:assert/strict"), fs=require("node:fs"), vm=require("node:vm");
const files=["story.js","story-middle.js","story-end.js","town-data.js","town-stories.js","scene-art.js"];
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
   assert(el.innerHTML.includes('data-place="'+entry[0]+'"'));
   assert(!el.innerHTML.includes("undefined"));
 }
 for(const [id,entry] of Object.entries(BellwickArt.endings)){
   validate(entry);
   BellwickArt.story(el,"end",id);
   assert(el.innerHTML.includes('data-place="'+entry[0]+'"'));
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
     assert(!markup.includes("undefined"));
   }
 }
 for(const id of Object.keys(PLACES)){
   BellwickArt.town(el,"town",id,false);
   assert(el.innerHTML.includes('data-place="'+id+'"'));
 }
 BellwickArt.story(el,"start");assert(el.innerHTML.includes("stone bridge over the reservoir"));
 BellwickArt.story(el,"landing",null,{from:"knock",index:0},new Set(["lenore","mara"]));assert(el.innerHTML.includes('data-person="Lenore"'));
 BellwickArt.story(el,"landing",null,{from:"knock",index:1},new Set(["lenore","mara"]));assert(el.innerHTML.includes('data-person="Mara"'));assert(!el.innerHTML.includes('data-person="Lenore"'));
 BellwickArt.story(el,"road");const day=el.innerHTML;
 BellwickArt.story(el,"bridge");assert(el.innerHTML.includes('data-place="bridge"'));assert.notEqual(el.innerHTML,day);
`,context);
console.log("Scene, ending, town, and every side-quest illustration are mapped.");
