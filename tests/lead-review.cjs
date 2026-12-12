const vm=require("node:vm"),fs=require("node:fs"),assert=require("node:assert/strict");
const context=vm.createContext({assert,console});
vm.runInContext(["town-data.js","town-stories.js","town-engine.js"].map(x=>fs.readFileSync("dist/"+x,"utf8")).join("\n")+`
 const all=new Set();
 let total=0;
 for(const [id,arc] of Object.entries(ARCS)){
   for(const [stage,step] of arc.steps.entries()){
     for(const [index,choice] of step.choices.entries()){
       assert(choice.after?.length>55,step.title+": "+choice.label);
       assert(!all.has(choice.after),choice.after);
       all.add(choice.after);
       const t=initialTown();
       t.day=10;
       t.maxChapter=6;
       t.cash=1000;
       t.place=step.place;
       t.stages[id]=stage;
       for(const needed of Object.keys(ARCS).filter(x=>x!==id).slice(0,arc.needs||0)) t.stages[needed]=ARCS[needed].steps.length;
       if(choice.e.stock) t.items[choice.e.stock[0]]=choice.e.stock[1];
       if(choice.e.requiresAccord){
         const blocked=townPerform(t,"arc",id,index);
         assert(!blocked.ok);
         assert.equal(t.stages[id],stage);
         assert.equal(t.log.length,0);
         t.marks.wenWitness=true;
         assert(!townPerform(t,"arc",id,index).ok);
         t.gear.push("twoSignatures");
       }
       const res=townPerform(t,"arc",id,index), next=choice.e.jump??stage+1;
       assert(res.ok,JSON.stringify([id,stage,index,res]));
       assert.equal(res.msg,choice.after+" "+(next===arc.steps.length?"Resolved: "+arc.title+".":"Next: "+PLACES[arc.steps[next].place].name+"."));
       assert.equal(t.ap,arc.afterHours?5:4);
       assert.equal(t.cash,1000-(choice.e.pay||0));
       assert.equal(t.log[0].msg,res.msg);
       assert.equal(t.stages[id],next);
       if(choice.e.stock) assert.equal(t.items[choice.e.stock[0]],0);
       if(choice.e.mark) assert(t.marks[choice.e.mark]);
       if(choice.e.outcome) assert.equal(t.marks[id+"Outcome"],choice.e.outcome);
       total++;
     }
   }
 }
 assert.equal(total,74);
 console.log(total+" distinct lead outcomes, including jumps, gated choices, and final choices.");
`,context);
