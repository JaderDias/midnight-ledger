const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const context=vm.createContext({assert});
vm.runInContext(require("./load.cjs")()+`
const visited=new Set(),ends=new Set(),checkRuns=[];
assert.equal(CHAPTERS.length,14);
assert.equal(Object.keys(SCENES).length,70);
for(const [id,scene] of Object.entries(SCENES)){
  assert(scene.body.split(/\\s+/).length>=146,id+' too short');
  assert(scene.options.every(o=>o.to==='end'||Object.hasOwn(SCENES,o.to)));
  if(scene.ch<4)assert(!/\\bvampires?\\b|\\bclan\\b|\\bBrujah\\b/i.test([scene.title,scene.body,...scene.options.map(o=>o.label)].join(' ')),id+' spoils the reveal');
}
function sample(seed,face,how){
  let s=init(), firstReveal=0,words=0, n=seed+1;
  while(s.turns<80){
    if(s.node==='end'){if(!canBeginWar(s))break;s=beginWar(s);}
    visited.add(s.node); words+=(s.interlude?bloodScene(s):warScene(s)||investigationScene(s)||SCENES[s.node]).body.split(/\\s+/).length;
    if(s.node==='witness')firstReveal=s.turns;
    if(!firstReveal)assert(!s.turned);
    if(s.node==='cafe')assert(s.visits.length>=2);
    const os=options(s);assert(os.length>0);
    n=(Math.imul(n,1664525)+1013904223)|0;
    let i=(n>>>16)%os.length;
    if(how==='human'&&s.node==='mill')i=0;
    if(how==='turned'&&s.node==='mill')i=1;
    if(how==='turned'&&['vigil','offer','consent'].includes(s.node))i=1;
    if(warBlocked(s,os[i]))i=os.findIndex(o=>!warBlocked(s,o)); const next=advance(s,i,()=>face);assert.notEqual(s,next,s.node);s=next;
  }
  assert(s.node==='end'); assert(firstReveal>=17); assert(s.turns>=29);
  assert(ENDINGS[s.ending]); assert(s.visits.length>=2);
  assert.equal(s.logs.length,s.turns);
  if(how)assert.equal(s.turned,how==='turned');
  ends.add(s.ending);
  checkRuns.push({firstReveal,words,pages:s.turns+1});
}
for(let i=0;i<2400;i++)sample(i,i%3===0?.95:i%3===1?.2:0,i%5===0?'human':i%7===0?'turned':null);
assert.equal(visited.size,Object.keys(SCENES).length);
assert.equal(ends.size,Object.keys(ENDINGS).length);
const range=k=>[Math.min(...checkRuns.map(r=>r[k])),Math.max(...checkRuns.map(r=>r[k]))];
this.report={scenes:visited.size,endingCount:ends.size,pages:range('pages'),wordsExcludingEnding:range('words'),choicesBeforeReveal:range('firstReveal')};
`,context);
console.log(context.report);
