"use strict";
const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
const index=fs.readFileSync("dist/index.html","utf8");
const scripts=Array.from(index.matchAll(/<script\b[^>]*\bsrc="([^"?#]+)/g),([,file])=>
  new vm.Script(fs.readFileSync("dist/"+file,"utf8"),{filename:file}));
const saves=new Map();
function page(hash="") {
  const elements=new Map();
  function get(id) {
    if (!elements.has(id)) elements.set(id,{
      hidden:false,dataset:{},options:[{value:""}],innerHTML:"",value:"",parentElement:{},
      elements:{namedItem:get},querySelector:get,querySelectorAll:()=>[],getElementById:get,
      showModal(){this.open=true;},close(){this.open=false;},focus(){},scrollTo(){},scrollIntoView(){},setAttribute(){},insertAdjacentHTML(){},
      addEventListener(name,fn){this[name]=fn;}
    });
    return elements.get(id);
  }
  for(const [tag,id] of index.matchAll(/<[^>]*\bid="([^"]+)"[^>]*>/g))get("#"+id).hidden=/\bhidden\b/.test(tag);
  const document=get("document"),window=get("window"),location={hash};
  document.documentElement=get("html");
  let approve=false;
  const ctx=vm.createContext({document,window,location,confirm:()=>approve,
    localStorage:{getItem:k=>saves.get(k)??null,setItem:(k,v)=>saves.set(k,v)}});
  for (const script of scripts) script.runInContext(ctx);
  document.DOMContentLoaded();
  return {
    route(to){location.hash="#"+to;window.hashchange();},
    press(key){const e={key};document.keydown?.(e);window.keydown(e);},
    restart(ok){approve=ok;get("#restart-book").click();},
    html:()=>get("#collection").innerHTML,
    get,ctx
  };
}
let p=page();
const menu=p.html();
assert.match(menu,/Choose a story/);
let last=-1;
for(const date of ["World War II & 2002","Spring 2003","Summer 2003","Autumn 2003","2026"]){
  const pos=menu.indexOf(date);
  assert(pos>last);
  last=pos;
}
assert.equal(saves.size,0);
p.route("bellwick");
p.press("1");
const original=new Map(saves);
assert(original.has(vm.runInContext("KEY",p.ctx)));
p.route("beckett");
assert.match(p.html(),/A man in the rain/);
p.get("#collection").click({target:{closest:s=>s==="[data-panel]"}});
assert(p.get("#panel-dialog").open);
assert.match(p.get("#panel-detail").innerHTML,/beckett\/start.webp/);
p.press("2");
assert.match(p.html(),/A man in the rain/);
p.get("#panel-dialog").close();
p.press("2");
p.press("1");
assert.match(p.html(),/Beckett · World War II/);
p=page("#beckett");
assert.match(p.html(),/The rendezvous/);
p.restart(true);
p.route("bellwick");
p.route("giovanni");
assert.match(p.html(),/Two beds/);
p.press("1");
assert.match(p.html(),/An address in pencil/);
p.route("isabel");
p.press("2");
p.route("lucita");
// A tap completes one decision. Its result has to be read before the new artwork.
p.get("#collection").click({target:{closest:s=>s==="[data-pick]" ? {dataset:{pick:"0"}} : null}});
function checkTransition() {
  const html=p.html();
  const label=html.indexOf("Follow Daniel’s car");
  const consequence=html.indexOf("You follow his tail lights");
  const picture=html.indexOf("panels/lucita/clinic.webp");
  assert(label>=0 && label<consequence && consequence<picture && picture<html.indexOf("Visiting hours"));
  assert.match(html,/Decisions · 1</);
}
checkTransition();
p=page("#lucita");
checkTransition();
p=page("#giovanni");
assert.match(p.html(),/An address in pencil/);
p.restart(false);
assert.match(p.html(),/An address in pencil/);
p.restart(true);
assert.match(p.html(),/Two beds/);
p.route("isabel");
assert.match(p.html(),/Three emperors/);
p.route("lucita");
assert.match(p.html(),/Visiting hours/);
checkTransition();
p.route("stories");
assert.equal(p.html().match(/Resume · 1 decision →</g).length,3);
for(const [k,v] of original) assert.equal(saves.get(k),v);
for(const id of ["beckett","giovanni","isabel","lucita"]){
  p.route(id);
  for(let n=0;n<16 && !p.html().includes("data-replay");n++) p.press("1");
  assert.match(p.html(),/data-replay/);
  p=page("#"+id);
  assert.match(p.html(),/data-replay/);
  p.route("stories");
}
assert.equal(p.html().match(/View ending/g).length,4);
for(const [k,v] of original) assert.equal(saves.get(k),v);
console.log("Calendar, campaign isolation, keyboard, switching, resume, restart and ending saves passed.");

// Use actual keyboard controls, reload between offers and try the hidden number.
for(const [id,before,after] of [
  ["beckett","111111111",""],
  ["giovanni","111111111",""],
  ["isabel","111111","1"],
  ["lucita","11111","21"]
]){
  p=page("#"+id);
  p.restart(true);
  for(const key of before)p.press(key);
  assert.match(p.html(),/The later option needs/);
  const spend=p.html().match(/data-pick="(\d+)" [^>]*><span class="key">\d+<\/span>\s*<span><b>[^<]+<\/b><small class="tag">Spend favour/);
  assert(spend,id);
  p.press(String(Number(spend[1])+1));
  assert.match(p.html(),/Favour used/);
  for(const key of after)p.press(key);
  p=page("#"+id);
  assert.match(p.html(),/Favour used at/);
  assert.doesNotMatch(p.html(),/Spend favour/);
  const html=p.html();
  p.press(String((html.match(/data-pick=/g)||[]).length+1));
  assert.equal(p.html(),html);
  p.restart(true);
  for(const key of before)p.press(key);
  assert.match(p.html(),/Spend favour/);
}
p=page("#lucita");
p.restart(true);
for(const key of "1112")p.press(key);
assert.match(p.html(),/1 more Candour needed \(0\/1\)/);
assert.match(p.html(),/data-pick="2" disabled/);
