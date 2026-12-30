const assert=require("node:assert/strict"), vm=require("node:vm");
vm.runInNewContext(require("./load.cjs")()+`
const at=(node,flags={})=>({...init(),node,flags});
const go=(s,i,pass=true)=>advance(s,i,()=>pass?.98:0);
const to=(s,id)=>go(s,options(s).findIndex(o=>o.to===id));
const page=s=>investigationScene(s)||SCENES[s.node];
const leads=["archive","church","ferry"];
const correct={archive:1,church:2,ferry:0};
const leadFlags={archive:"parcel",church:"register",ferry:"watermap"};
for(const first of leads)for(const second of leads.filter(k=>k!==first)){
  const a=to(at("square"),first);
  const lost=go(a,0,false), one=go(a,0);
  assert(lost.roll&&!lost.roll.ok);
  assert(!lost.flags[leadFlags[first]]);
  assert(one.flags[leadFlags[first]]);
  assert.equal(lost.proof,0);
  assert.equal(one.proof,1);
  assert.equal(one.node,"return1");
  assert(!options(one).some(o=>o.to==="cafe"||o.to===first));
  const two=go(to(one,second),1);
  const noon=to(two,"cafe");
  assert(noon.flags.clerkStamp);
  assert.equal(noon.proof,two.proof+2);
  assert.equal(options(two).length,2);
  const third=leads.find(k=>k!==first&&k!==second);
  const afternoon=go(to(two,third),1);
  assert.equal(afternoon.node,"cafe");
  assert.equal(options(afternoon).length,2);
  assert(page(afternoon).body.includes("second way out"));
  assert(!go(at("landing",afternoon.flags),0,false).flags.valeTrail);
  const three={...afternoon,node:"return1"};
  assert.equal(options(three).length,1);
  assert(!page(go(three,0)).body.includes("second way out"));
  assert(afternoon.flags.missedStamp&&afternoon.flags.exit);
  assert(!afternoon.flags.clerkStamp);
  assert.equal(afternoon.proof,two.proof);
  const returns=[one,two,afternoon].map(page);
  for(const key of ["body","title","when"])assert.equal(new Set(returns.map(x=>x[key])).size,3);
  const paragraphs=returns.flatMap(x=>x.body.split("\\n\\n"));
  assert.equal(new Set(paragraphs).size,paragraphs.length);
  for(const start of [noon,afternoon]){
    const vale=go(go(start,0),0);
    assert.equal(vale.node,"valevisit");
    const question=go(vale,1);
    assert.equal(question.flags.questionVale,first);
    assert.notEqual(page(question).body,page(vale).body);
    assert.equal(options(question).length,4);
    localStorage.getItem=()=>JSON.stringify(question);
    assert.deepEqual(page(restore()),page(question));
    assert.deepEqual(options(restore()),options(question));
    const replies=new Set();
    for(let i=0;i<4;i++){
      const reply=go(question,i);
      assert.equal(reply.node,"tomsearch");
      assert(!reply.flags.questionVale);
      replies.add(investigationPayoff(reply));
      if(i===correct[first]){
        assert(reply.flags.exposedClaim);
        assert.equal(reply.proof,Math.min(9,question.proof+2));
        assert(!reply.flags.valeTrail);
      }else if(i===3){
        assert(reply.flags.keptCounsel&&!reply.flags.valeTrail);
      }else{
        assert(reply.flags.failedChallenge&&reply.flags.valeTrail);
      }
    }
    assert.equal(replies.size,3);
  }
}
for(const i of [0,1]){
  assert(go(at("house"),i,false).flags.valeTrail);
  assert(!go(at("house"),i).flags.valeTrail);
}
assert(go(at("landing"),0,false).flags.valeTrail);
assert(!go(at("landing",{watermap:true}),0,false).flags.valeTrail);
assert(!go(at("lenore",{archivist:true}),0,false).flags.valeTrail);
assert(!go(at("lenore"),0,false).flags.copied);
assert.equal(go(at("lenore"),0,false).proof,0);
assert.equal(go(at("lenore"),0).proof,1);
assert(go(at("lenore"),1,false).flags.valeTrail);
const trap=at("trap");
assert.equal(options(trap).length,2);
assert.match(options(trap)[1].label,/Failure forces/);
const veteran={...trap,veteran:true};
assert.equal(options(veteran).length,3);
const forced=go(veteran,2);
assert.equal(forced.clan,"Tzimisce");
assert.equal(forced.node,"trapwake");
assert(forced.flags.replayTrap&&!forced.roll);
assert(investigationPayoff(forced).length>60);
const office=at("lenore");
const copy=go(office,2);
assert.equal(copy.roll,null);
assert(copy.flags.copied&&copy.flags.switchboardUsed);
assert.equal(copy.proof,1);
const savedCopy=JSON.parse(JSON.stringify(copy));
assert.equal(options(savedCopy).length,2);
assert.equal(go(savedCopy,2),savedCopy);
assert.equal(restartStory(copy).flags.switchboardUsed,undefined);
const ledger=go(office,0);
const dash=options(ledger)[2];
assert(dash.changes.switchboard);
const chance=settings(ledger,dash);
const prepared={...ledger,flags:{...ledger.flags,exit:true},townSupport:{delayedChecks:["lockdown"]}};
assert.equal(settings(prepared,dash).dice,chance.dice+2);
assert.equal(settings(prepared,dash).dc,chance.dc+1);
const out=go(prepared,2);
assert.equal(out.node,"gatehouse");
assert.equal(out.proof,ledger.proof+2);
assert(out.flags.switchboardUsed);
const miss=go(ledger,2,false);
assert.equal(miss.node,"lockdown");
assert(miss.flags.switchboardUsed&&miss.flags.valeTrail);
assert.equal(miss.proof,ledger.proof);
const van=go(at("escape"),0,false);
assert.equal(van.ending,"keep");
assert(!humanTransition(van).includes("hearing"));
assert(!vampireTransition(van).includes("hearing"));
for(const ending of Object.keys(ENDINGS)){
  const n={...at("firstDusk"),ending};
  assert(vampireTransition(n).length>80);
  assert(!/two days later|three nights in a row|Friday problem/.test(vampireTransition(n)+SCENES.firstDusk.body));
  assert.equal(humanTransition(n),ENDINGS[ending][1]);
}
`,{assert,localStorage:{getItem:()=>null}});
console.log("Six investigation orders, fresh return scenes, missed bus, clue deductions, witnessed mistakes, replay trap and transitions passed.");
