"use strict";
// Run from the repo root: node tests/route-economy.cjs [--json]
// Characterization of 49a8033d5c9269118c1b91be396bb6de7b50bde3. No packages needed.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const load = require("node:path").resolve("tests/load.cjs");
const source = require(load)({town:true}) + fs.readFileSync("dist/town-ui.js","utf8");
const saves = new Map();
const context = vm.createContext({
  assert, localStorage:{getItem:k=>saves.get(k), setItem:(k,v)=>saves.set(k,v)}
});
vm.runInContext(source,context,{filename:"game-bundle.js"});
const results = vm.runInContext("("+suite.toString()+")()",context,{filename:__filename,lineOffset:24});
if (process.argv.includes("--json")) console.log(JSON.stringify(results,null,2));
else {
  for (const r of results.filter(x=>x.policy==="Jo")) {
    const dates = r.deliver.map(x=>x.day).join("/");
    console.log(r.route, r.timing, "delays", r.early.length, "end", r.finish,
                "self-delivery purchases", dates);
  }
  console.log(results.length+" story runs passed. Use --json for scenes, rolls and purchases.");
}

function suite() {
  const firms = ["bakery","laundry","press"];
  const routes = ["Human","Brujah","Nosferatu","Tzimisce"];
  const clone = x=>JSON.parse(JSON.stringify(x));
  const snapshot = t=>[t.day,t.cash];
  const results = [];
  assert.deepEqual(firms.map(k=>FIRMS[k].price),[1950,3350,4750]);
  assert.deepEqual(firms.map(k=>managedWeeklyProfit(initialTown(),k)),[389,669,948]);

  function act(t,...args) {
    const r=townPerform(t,...args);
    assert(r.ok,"day "+t.day+" "+args.join(" ")+": "+r.msg);
  }
  function denied(t,...args) {
    const before=JSON.stringify(t);
    assert(!townPerform(t,...args).ok,"unexpectedly allowed "+args.join(" "));
    assert.equal(JSON.stringify(t),before,"refused action changed town state");
  }
  function buy(t,key,node) {
    const before=t.cash;
    act(t,"acquire",key);
    assert.equal(t.cash,before-FIRMS[key].price);
    assert(t.holdings[key].managed);
    return {key,node,day:t.day,before,after:t.cash};
  }

  // Use the real UI sync (townSyncStory, milestones and contacts). Reopen the
  // in-memory save on every scene, including interludes and the second warPrep.
  function sync(t,s) {
    localStorage.setItem(TOWNKEY,JSON.stringify(t));
    const stub={addEventListener(){}};
    const ui=createTownUI({getStory:()=>s,shell:stub,nav:stub});
    ui.sync(s);
    const next=readTown();
    assert.deepEqual(townSupport(next),ui.support());
    return next;
  }

  // From the actual final ledger, buy at the first opportunity in the given
  // order. The driver policy falls back to closing when the till is short.
  function afterGame(end,hire) {
    const t=clone(end), purchases=[];
    assert.equal(t.phase,"rounds");
    assert.equal(t.rounds,0);
    for (const key of firms) {
      while (t.cash<FIRMS[key].price) {
        assert(t.day<200,"purchase timeout: "+key);
        const r=deliveryRound(t), due=r.remaining===0;
        assert.equal(due,t.rounds%3===2);
        if (due) denied(t,"day");
        const choice=due?(hire && t.cash>=r.price?"cover":"deliver"):undefined;
        const old=t.day;
        act(t,"day",choice);
        assert.equal(t.day,old+1);
        assert.equal(t.cash,200+t.totals.sales-t.totals.spent);
        if (choice==="deliver") assert.equal(t.deliveryDay,t.day);
      }
      purchases.push(buy(t,key,"rounds"));
    }
    assert.equal(townSupport(t).managedCount,4);
    return purchases;
  }

  function choice(s,route,policy) {
    if (s.interlude) return 0;
    // Archive, church, then cafe. Answer the archive question correctly.
    if (s.node==="return1" && s.visits.length===2)
      return options(s).findIndex(o=>o.to==="cafe");
    if (s.node==="valevisit" && s.flags.questionVale) return 1;
    if (s.node==="cross" && policy==="Court") return 1;
    if (policy==="Escape") {
      if (s.node==="cross") return 2;
      if (s.node==="caller" || s.node==="hunterLetter") return 1;
    }
    if (s.node==="warPrep") {
      const asset=warAssets(s).length?"volunteers":policy==="Security"?"security":"allies";
      return options(s).findIndex(o=>o.changes.warAsset===asset);
    }
    // June's compact, bridge, rooms at home and rebuild. No court debt.
    return ({mill:routes.indexOf(route),vigil:1,offer:1,consent:1,underwell:1,
             underterms:1,trap:1,warCouncil:1})[s.node] ?? 0;
  }

  function play(route,max,policy="Jo") {
    let s=init(), t=initialTown(), acted=0;
    const manual=policy==="Owner" || policy==="Save for press";
    const targets=policy==="Save for press"?["press"]:firms;
    const result={route,timing:max?"max":"none",policy,scenes:[],early:[],checks:[],purchases:[]};
    results.push(result);

    function onShopDay() {
      if (acted===t.day) return;
      acted++;
      assert.equal(t.day,acted);
      if (t.day===1) {
        assert.equal(s.node,"square");
        assert(s.flags.shopTaken);
        if (!manual) act(t,"appoint","shop");
      }
      if ((manual || policy==="Gifts") && t.day<=2) {
        if (t.day===1) act(t,"travel","market");
        act(t,"gift","elsie");
        assert.equal(townTrust(t,"elsie"),2*t.day);
      }
      if (manual) {
        act(t,"open");
        const low={groceries:37,tea:14,preserves:10,candles:8};
        for (const [id,min] of Object.entries(low))
          if (t.ap && t.items[id]<min && !shortage(t,id))
            act(t,"order",id,STOCK[id].order);
        while (t.ap && t.rep<14 && t.items.tea) act(t,"donate","tea");
        if (t.ap) act(t,"work");
      }
      const key=targets.find(k=>!t.holdings[k]);
      if (key && t.cash>=FIRMS[key].price) result.purchases.push(buy(t,key,s.node));
      else if (key) denied(t,"acquire",key);
    }

    for (let step=0;step<90;step++) {
      const old=t;
      t=sync(t,s);
      const {node}=s;
      const chapter=node==="end"?(s.flags.warDone?14:s.flags.hunterDone?13:9):SCENES[node].ch+1;
      const row={chapter,node,interlude:s.interlude||undefined,phase:t.phase,date:t.storyDate,entry:snapshot(t)};
      if (t.buffer) row.unpaidAtEntry=t.buffer;
      result.scenes.push(row);
      if (old.advanced && t.storyDate>old.storyDate) {
        assert.deepEqual(snapshot(t),snapshot(old),"double settlement at "+node);
        assert(!t.advanced);
      }
      if (canTown(s)) {
        assert(t.phase,"unrestricted trading at "+node);
        onShopDay();
        if (max && t.phase!=="rounds") {
          if (!lastShopDay(t)) {
            assert(timeRisk(t));
            act(t,"day");
            assert(t.advanced);
            result.early.push({node,phase:t.phase,settled:snapshot(t)});
            onShopDay();
          }
          denied(t,"day"); // already advanced, capped or deadline
        }
        assert.equal(t.day,t.storyDate+1+Number(t.advanced),node);
        if (!manual) assert.equal(t.cash,200+t.totals.sales-t.totals.spent);
      }
      s.townSupport=townSupport(t); // refresh after town actions, before the roll
      row.ready=snapshot(t);
      row.delays=Object.values(t.delays).reduce((n,v)=>n+v,0);
      if (node==="end") {
        if (canBeginWar(s)) { s=beginWar(s); continue; }
        assert.equal(s.clan,route==="Human"?null:route);
        assert.equal(s.ending,({Court:"truce",Escape:"shelter"})[policy] || "daylight");
        if (s.turned) assert.equal(s.flags.warDone,"rebuild");
        assert.equal(t.phase,"rounds");
        result.finish=snapshot(t);
        if (!manual) result.shifts=t.receipts.map(({day,net,revenue,supply,pay,reason,key})=>
          ({day,key,net,revenue,supply,pay,reason})).reverse();
        result.delays=t.delays;
        result.closures=t.receipts.filter(r=>r.reason==="Closed for inspection").map(r=>r.day);
        if (policy==="Jo") {
          assert.equal(overhead(t),210);
          assert.deepEqual(result.shifts.map(x=>x.day),Array.from({length:t.day-1},(_,i)=>i+1));
          assert(result.shifts.every(x=>x.pay===96 && x.net===x.revenue-x.supply-x.pay));
          result.deliver=afterGame(t,false);
          result.hire=afterGame(t,true);
        }
        return result;
      }
      const index=choice(s,route,policy), o=options(s)[index];
      assert(o && !warBlocked(s,o),node);
      row.choice=index;
      const spec=o.test?settings(s,o):null;
      // Roll eights, except the failed trap needed for Tzimisce. In the
      // review sensitivity run, both schedules get exactly three successes.
      let count=0;
      const rng=()=>node==="trap"?0.25:
        policy==="Borderline review" && node==="hunterDepot" && count++>=3?0.35:0.75;
      const n=advance(s,index,rng);
      assert.notEqual(n,s,node);
      if (o.changes.warCost) act(t,"fundWar",o.changes.warCost); // game.js commitChoice
      if (spec) {
        const {dice,dc,delayed}=spec;
        assert.equal(n.roll.dc,dc);
        assert.equal(n.roll.faces.length,dice);
        result.checks.push({node,dice,dc,delayed,odds:likelihood(dice,dc),
                            successes:n.roll.successes,passed:n.roll.ok});
      }
      s=n;
    }
    assert.fail("route did not finish: "+s.node);
  }

  const early=["square","shopday","tomsearch","refuge","nightwork","firstDusk","haven","warCouncil"];
  const checks=["landing","lockdown","gatehouse","cross","public","darkCourt","hunterDepot","warDeployment"];
  const cash=[200,336,453,557,684,784,920,767,931,1008,1103,1230,1330,1488,1361,1515,1621];
  const purchases=xs=>xs.map(p=>[p.day,p.before,p.after]);
  for (const route of routes) {
    const human=route==="Human", n=human?5:8;
    const normal=play(route,false), fast=play(route,true);
    for (const r of [normal,fast]) {
      const max=r===fast;
      assert.deepEqual(r.early.map(x=>x.node),max?early.slice(0,n):[]);
      assert.deepEqual(r.delays,!max?{}:human?{search:3,inspection:2}:
                       {search:3,inspection:2,night:2,war:1});
      assert.deepEqual(r.checks.filter(x=>x.delayed).map(x=>x.node),max?checks.slice(0,n):[]);
      const entries=r.scenes.filter((x,i,a)=>!i || x.chapter!==a[i-1].chapter);
      const days=[1,1,max?2:1,3,5,5,5,7,8,9,10,11,13,15].slice(0,human?9:14);
      assert.deepEqual(entries.map(x=>x.chapter),days.map((_,i)=>i+1));
      assert.deepEqual(entries.map(x=>x.entry),days.map(day=>[day,cash[day-1]]));
      for (const {node,entry,ready} of r.scenes) {
        for (const [day,balance] of [entry,ready]) assert.equal(balance,cash[day-1],node);
      }
      assert.deepEqual(r.purchases,[]);
      assert.deepEqual(r.finish,human?[8,767]:[17,1621]);
      assert.deepEqual(purchases(r.deliver),human?
        [[28,1970,20],[70,3388,38],[104,4955,205]]:
        [[25,2033,83],[67,3451,101],[98,4812,62]]);
      assert.deepEqual(purchases(r.hire),human?
        [[33,2044,94],[87,3372,22],[124,4801,51]]:
        [[25,2042,92],[76,3364,14],[115,4857,107]]);
    }
    assert.deepEqual(fast.scenes.map(x=>x.node),normal.scenes.map(x=>x.node));
    assert.deepEqual(fast.shifts,normal.shifts);
    assert.deepEqual(fast.checks.map(x=>[x.node,x.dc]),
                     normal.checks.map(x=>[x.node,x.dc+Number(checks.includes(x.node))]));
    const cleanDC=[2,2,2,2,3,route==="Nosferatu"?4:3,3,4];
    for (const [i,node] of checks.slice(0,n).entries()) {
      const [a,b]=[normal,fast].map(r=>r.checks.find(x=>x.node===node));
      assert.equal(a.dc,cleanDC[i],node);
      assert.equal(b.dc,a.dc+1,node);
      assert(b.odds<a.odds,node);
    }
  }
  for (const max of [false,true]) {
    // Mutually exclusive targets consume one delay per group.
    for (const [name,targets,base] of [
      ["Court", ["court","darkCourt","hunterDepot"], [4,3,3]],
      ["Escape",["escape","darkNetwork","hunterInn"],[3,3,3]]
    ]) {
      const alt=play("Brujah",max,name);
      assert.deepEqual(alt.finish,[17,1621]);
      assert.deepEqual(alt.checks.filter(x=>x.delayed).map(x=>x.node),
                       max?[...checks.slice(0,4),...targets,"warDeployment"]:[]);
      assert.deepEqual(targets.map(id=>alt.checks.find(x=>x.node===id).dc),
                       base.map(dc=>dc+Number(max)));
    }
    const review=play("Brujah",max,"Borderline review");
    const check=review.checks.find(x=>x.node==="hunterDepot");
    assert.equal(check.successes,3);
    assert.equal(check.passed,!max);
    assert.deepEqual(review.closures,max?[14]:[]);
    assert.deepEqual(review.scenes.find(x=>x.node==="warCouncil").entry,[15,max?1278:1361]);
    assert.deepEqual(review.shifts.slice(-3).map(x=>x.net),max?[0,154,127]:[83,154,106]);
    assert.deepEqual(review.finish,[17,max?1559:1621]);
    const paid=play("Brujah",max,"Security");
    assert.equal(WAR_PRICE,720);
    assert.deepEqual(paid.finish,[17,901]);
    const gifts=play("Brujah",max,"Gifts");
    assert.deepEqual(purchases(gifts.purchases),[[14,2117,167]]);
    assert.equal(gifts.purchases[0].node,"hunterDawn");
    assert.deepEqual(gifts.scenes.find(x=>x.node==="warCouncil").entry,[15,125]);
    assert.deepEqual(gifts.finish,[17,566]);
    for (const route of ["Human","Brujah"]) {
      const owner=play(route,max,"Owner");
      assert.deepEqual(purchases(owner.purchases),route==="Human"?
        [[6,2027,77]]:[[6,2027,77],[14,3469,119]]);
      assert.equal(owner.purchases[0].node,max?"refuge":"nightwork");
      if (route==="Brujah") assert.equal(owner.purchases[1].node,"hunterDawn");
      assert.deepEqual(owner.finish,route==="Human"?[8,433]:[17,1757]);
    }
    const press=play("Brujah",max,"Save for press");
    assert.deepEqual(purchases(press.purchases),[[14,4773,23]]);
    assert.equal(press.purchases[0].key,"press");
    assert.equal(press.purchases[0].node,"hunterDawn");
    assert.deepEqual(press.scenes.find(x=>x.node==="warCouncil").entry,[15,0]);
  }
  return results;
}
