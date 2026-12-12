"use strict";
const assert=require("node:assert/strict"),vm=require("node:vm");
vm.runInNewContext(require("./load.cjs")()+`
  const vampire=(overrides={})=>({...init(),turned:true,clan:"Brujah",node:"darkCourt",hunger:2,ending:"daylight",...overrides});
  const high=()=>.75,low=()=>0;
  const reload=s=>{localStorage.getItem=()=>JSON.stringify(s);return restore();};
  const check=(values,red,dc)=>interpretRoll({faces:values.map((face,i)=>({face,blood:i<red})),dc});

  // A pair counts as four, even when a Hunger die contributes. A lone ten is one.
  assert.equal(check([10,5,6],0,2).successes,2);
  assert.equal(check([10,10,10],0,5).successes,5);
  assert.equal(check([10,10,10,10],0,8).successes,8);
  assert.equal(rollName(check([1,10,10],1,4)),"Critical win");
  assert.equal(rollName(check([10,10],1,4)),"Messy critical");
  assert.equal(rollName(check([10,10],1,5)),"Complication");
  assert.equal(rollName(check([1,6],1,2)),"Bestial failure");
  assert.equal(rollName(check([1,6],1,1)),"Check passed");
  // Compare displayed odds to exhaustive independent counts for small pools.
  for(let n=1;n<=4;n++){
    const counts=Array(2*n+1).fill(0);
    for(let trial=0;trial<10**n;trial++){
      let hits=0,tens=0;
      for(let k=0;k<n;k++){
        const face=Math.floor(trial/10**k)%10+1;
        if(face>=6)hits++;
        if(face===10)tens++;
      }
      counts[hits+tens-(tens%2)]++;
    }
    for(let dc=1;dc<=2*n;dc++)assert(Math.abs(likelihood(n,dc)-counts.slice(dc).reduce((a,b)=>a+b,0)/10**n)<1e-10);
  }

  const player=vampire({ties:6,xp:7}),appeal=options(player)[0],failed=rollChoice(player,appeal,low);
  assert.equal(failed.faces.filter(d=>d.blood).length,2);
  assert(failed.beast&&canReroll(player,failed));
  assert(!canReroll({...player,spentWill:sheetValues(player).willpower},failed));
  assert(!canReroll(player,check([1,2],2,2)));
  assert(!canReroll(player,check([6,6,6],1,2)));
  const messy=check([10,10,7],1,2);
  assert(canReroll(player,messy));
  assert(!reroll(player,messy,[1],high).messy);
  for(const illegal of [[],[0],[1,2],[2,2],[2.5],[-1],[6],[2,3,4,5]]){
    assert.equal(reroll(player,failed,illegal,()=>assert.fail("Invalid reroll consumed a die")),failed);
  }
  const resumed=reload({...player,pending:{index:0,roll:failed}});
  assert.deepEqual(resumed.pending.roll,failed);
  assert(!training(resumed,"Presence"));
  assert(!feed(resumed,"crew"));
  const again=reroll(resumed,resumed.pending.roll,[2,3,5],high);
  assert(again.ok&&!again.beast&&again.rerolled);
  assert.deepEqual(again.faces.map(d=>d.face),[1,1,8,8,1,8]);
  assert.equal(reroll(resumed,again,[4],low),again);
  const kept=advance(resumed,0,high,failed),won=advance(resumed,0,high,again);
  assert.equal(kept.spentWill,0);
  assert.equal(kept.compulsion,"ties");
  assert.equal(kept.flags.limitedTerms,true);
  assert.equal(won.pending,null);
  assert.equal(won.spentWill,1);
  assert.equal(won.flags.bindingTerms,true);
  assert.equal(willLeft(won),willLeft(player)-1);
  assert.equal(advance({...resumed,townSupport:{role:"haven"}},0,high,again).spentWill,0);

  const student=vampire({xp:10});
  assert(!training(student,"Dominate"));
  assert(training(student,"Presence"));
  assert(!training(student,"Presence"));
  assert(training(student,"notice"));
  assert.equal(student.notice,4);
  assert.equal(student.xp,3);
  assert(!training(student,"ties"));
  assert.equal(settings(student,appeal,"Presence").power,2);
  assert.equal(settings(student,appeal,"Blood Surge").power,1);
  assert.equal(settings(student,options(student)[1],"Presence").power,0);
  assert(!powerFits({...student,hunger:5},"Blood Surge",appeal));
  assert(!powerFits(init(),"Blood Surge",appeal));
  const charisma=rollChoice(student,appeal,high,"Presence");
  assert.equal(charisma.faces.length,settings(student,appeal).dice+2);
  const effective=advance(student,0,high,charisma);
  assert.equal(effective.courtFavor,2);
  assert.equal(effective.hunger,student.hunger);
  const exhausted=advance(student,0,low,charisma);
  assert.equal(exhausted.hunger,4); // Rouse once for Presence, once on waking.
  assert.equal(exhausted.events.filter(e=>e.includes("Rouse")).length,2);
  const angry=vampire({hunger:5,freeFavor:1});
  testFrenzy(angry,low,"Starvation");
  assert.deepEqual([angry.flags.frenzy,angry.exposure,angry.stains,angry.freeFavor],[1,1,1,0]);
  rouse(angry,low,"Waking");
  assert.equal(angry.hunger,5);
  remorse(angry,high);
  assert.deepEqual([angry.stains,angry.humanity],[0,7]);

  const diner=vampire({hunger:4,townSupport:{role:"network"}});
  assert(feed(diner,"network11"));
  assert.equal(diner.hunger,3);
  assert(!feed(reload(diner),"crew"));
  diner.node="hunterLetter";
  assert(feed(diner,"crew"));
  assert.deepEqual([diner.hunger,diner.exposure],[1,1]);
  diner.node="warDeployment";diner.hunger=3;
  assert(!feed(diner,"crew"));
  assert(feed(diner,"network13"));
  const stolen=vampire({node:"nightHunt",flags:{savedRation:true}});
  const debt=advance(stolen,1,high);
  assert.equal(debt.interlude,"ration");
  const paid=advance(reload(debt),0,high),signed=advance(debt,1,high);
  assert(!paid.flags.savedRation&&!paid.flags.oweMara);
  assert.equal(paid.hunger,debt.hunger+1);
  assert.equal(signed.exposure,1);
  const trace=advance(vampire({node:"nightFinish",exposure:4}),0,high);
  assert.equal(trace.interlude,"trace");
  assert.equal(advance(trace,0,high).exposure,2);
  assert.equal(advance(trace,1,high).freeFavor,1);
  for(const line of Object.keys(PROMISES)){
    const contact=vampire({node:"hunterDepot",spentWill:1,background:{anchor:"sam",line}});
    const call=advance(contact,0,high);
    assert.equal(call.interlude,"phone");
    assert(bloodScene(call).body.includes(PROMISES[line][0]));
    const yes=advance(call,0,high),no=advance(call,1,high);
    assert(yes.flags.anchorSafe&&no.flags.brokenWord);
    assert.equal(yes.spentWill,0);
    assert.equal(yes.xp,call.xp+1);
    assert.equal(no.stains,2);
    const lost=advance({...no,humanity:1},0,low);
    assert(terminal(lost)&&lost.flags.lostSelf);
    assert.equal(lost.node,"end");
    assert.equal(lost.humanity,0);
    assert.equal(advance(lost,0,high),lost);
    assert(!canBeginWar(lost));
    assert(terminal(reload(lost)));
  }
  const dead=vampire({node:"end",humanity:0,flags:{finalDeath:true}});
  loseSelf(dead);
  assert(terminal(dead)&&!dead.flags.lostSelf);

  const legacy=vampire({rules:2,humanity:5,clan:"Nosferatu",flags:{hiddenHaven:true,nightsDone:"leave"}});
  delete legacy.powers;delete legacy.sources;delete legacy.runId;
  const upgraded=reload(legacy);
  assert.equal(upgraded.runId,"legacy");
  assert.equal(upgraded.humanity,7);
  assert.equal(upgraded.xp,3);
  assert(!upgraded.flags.hiddenHaven);
  assert.deepEqual(upgraded.powers,["Obfuscate"]);
  assert(training(upgraded,"Animalism"));
  const saved=reload(upgraded);
  assert.equal(saved.xp,0);
  assert.equal(saved.humanity,7);
  assert.deepEqual(saved.powers,["Obfuscate","Animalism"]);
`,{assert,localStorage:{}});
console.log("V5 dice, odds, rerolls, Willpower, powers, Hunger, feeding, interludes, loss and save migration passed.");
