"use strict";
const KEY="midnight-ledger-fenmere-v2";
const NAMES={notice:"Observation",ties:"Rapport",resolve:"Resolve"};
const CLUES={chalk:"Chalk marks at the bridge",photo:"The inn photograph",recording:"Ada’s cassette recording",parcel:"The two land grants",register:"St. Orison’s register",watermap:"The ferry tender’s drawing",tom:"Tom Rell’s name",copied:"Copied ledger entries",redacted:"Addresses shielded",copies:"Distributed copies",exit:"A second route out",warned:"Households warned"};
const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
function init(){return {node:"start",notice:2,ties:2,resolve:2,proof:0,pressure:0,turned:false,hunger:0,humanity:5,visits:[],flags:{},logs:[],roll:null,turns:0,ending:null};}
function options(s){return SCENES[s.node]?.options.filter(({changes:c})=>(!c.unvisited||!s.visits.includes(c.visit))&&(!c.minVisits||s.visits.length>=c.minVisits))||[];}
function settings(s,o){
  const final=o.to==="end";
  const evidence=final&&(s.proof>=3||s.townSupport?.proof)?1:0;
  const route=final&&s.node==="escape"&&(s.flags.exit||s.flags.rope||s.townSupport?.road)?1:0;
  const community=final&&(s.flags.warned||s.flags.june||s.townSupport?.community)&&o.test==="ties"?1:0;
  const discipline=final&&s.turned&&o.test==="resolve"?1:0;
  return {dice:clamp(s[o.test]+evidence+route+community+discipline,2,8),dc:final?3:2};
}
function advance(s,index,rng=Math.random){
  const o=options(s)[index];if(!o)return s;
  const n=JSON.parse(JSON.stringify(s)), c=o.changes;
  n.turns++;n.roll=null;
  if(o.test){
    const {dice,dc}=settings(s,o), faces=[];
    for(let i=0;i<dice;i++){const face=Math.floor(rng()*10)+1;faces.push({face,blood:s.turned&&i<s.hunger});}
    const successes=faces.filter(x=>x.face>=6).length, ok=successes>=dc;
    const beast=s.turned&&!ok&&faces.some(x=>x.blood&&x.face===1);
    n.roll={name:NAMES[o.test],faces,successes,dc,ok,beast};
    if(!ok)n.pressure++;
    if(beast)n.humanity=clamp(n.humanity-1,0,6);
    if(s.turned)n.hunger=clamp(n.hunger+1,1,5);
  }
  for(const k of ["notice","ties","resolve","proof","humanity"])if(c[k])n[k]=clamp(n[k]+c[k],0,k==="proof"?9:6);
  if(c.visit&&!n.visits.includes(c.visit))n.visits.push(c.visit);
  if(c.flag)n.flags[c.flag]=true;
  if(c.turn){n.turned=true;n.hunger=2;}
  if(c.ending){
    n.ending=n.roll&&!n.roll.ok?c.failEnding:c.ending;
  }
  n.node=o.to;
  n.logs.unshift(o.label+(n.roll?(n.roll.ok?" · Passed check":n.roll.beast?" · Bestial failure":" · Complication"):""));
  return n;
}
function restore(){try{const x=JSON.parse(localStorage.getItem(KEY));if(!x||!Array.isArray(x.visits)||!Array.isArray(x.logs)||!x.flags||!Number.isInteger(x.turns))return null;if(!Object.hasOwn(SCENES,x.node)&&(x.node!=="end"||!Object.hasOwn(ENDINGS,x.ending)))return null;return x;}catch{return null;}}
function boot(){
  const story=document.querySelector("#story"), sheet=document.querySelector("#sheet"), restart=document.querySelector("#restart"), help=document.querySelector("#help");
  let s=restore()||init(),local=true;
  const storyLayout=document.querySelector("#story-layout"), town=createTownUI({getStory:()=>s,onStory:(hide)=>{storyLayout.hidden=!!hide;if(!hide)render();},shell:document.querySelector("#town-shell"),nav:document.querySelector("#view-nav")});
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(s));}catch{local=false;}};
  const escape=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const prose=b=>b.trim().split(/\n\s*\n/).map(x=>'<p>'+escape(x.replace(/\s*\n\s*/g," "))+'</p>').join("");
  const numbers=(label,value,total,css)=>'<div class="stat"><dt>'+label+'<span>'+value+' / '+total+'</span></dt><dd class="pips" aria-hidden="true">'+Array.from({length:total},(_,i)=>'<span class="'+(i<value?'filled '+css:'')+'"></span>').join("")+'</dd></div>';
  function render(move=false){
    town.sync(s);s.townSupport=town.support();
    const end=s.node==="end", sc=end?null:SCENES[s.node], title=end?ENDINGS[s.ending][0]:sc.title, ch=end?5:sc.ch;
    let body=end?ENDINGS[s.ending][1]:sc.body;
    if(s.node==="return1"&&s.visits.length>1)body="You have two accounts now, and the places where they disagree are as useful as the places where they line up. Mara gathers the papers before the waitress has to ask. “Let’s put these where we can look at them together,” she says. You let yourself finish the coffee before you go.\n\n"+body.replace(/The sound of the noon bell[\s\S]*$/,"At the café window, the waitress has put a small stone on the missing man’s newspaper to keep it from blowing away. The stone is wet underneath. You tell Mara what you meant to ask at the first stop but didn’t yet know how to put into words. She says she has a question like that too. She will tell you inside.");
    if(s.node==="morning")body=body.replace("If you have not met her properly yet, she introduces herself and gives you the roll with more butter.",s.flags.mara||s.flags.recording?"She gives you the roll with more butter and asks if you slept.":"She introduces herself properly and gives you the roll with more butter.");
    if(end)body+="\n\n"+(s.turned?"You wait for the next dusk behind the pantry door. Ada leaves a chair on the other side. You hear it scrape when she sits down. For a while neither of you tries to make an ordinary conversation out of what has happened.":"When you finally stand in the sun, you feel your pulse in the place where your thumb presses the suitcase handle. Twenty-seven years ago you left without choosing to. This time you can decide when you go, and whether you come back.");
    const roll=s.roll?'<div class="notice" role="status"><strong>'+(s.roll.beast?'Bestial failure':s.roll.ok?'Check passed':'Complication')+'</strong> · '+escape(s.roll.name)+' · '+s.roll.successes+' / '+s.roll.dc+' successes<div class="dice" aria-label="Dice results">'+s.roll.faces.map(d=>'<span class="die '+(d.blood?'blood ':'')+(d.face>=6?'win':'')+'" title="'+(d.blood?'Hunger die':'Regular die')+'">'+d.face+'</span>').join("")+'</div></div>':'';
    restart.hidden=!s.turns;
    story.innerHTML='<div class="scene-label">'+(end?'AFTERMATH':escape(sc.when))+'</div><p class="eyebrow">CHAPTER '+(ch+1)+' / '+escape(CHAPTERS[ch])+'</p><h1 id="scene-title" tabindex="-1">'+escape(title)+'</h1>'+roll+'<div class="prose">'+prose(body)+'</div>'+
    (end?'<p class="notice">First weekend resolved · '+s.turns+' decisions · '+(s.turned?'Embraced':'Remained human')+'</p><div class="row"><button class="filledbtn" data-town="leads">Continue in Fenmere</button><button class="smallbtn" data-town="shop">Run your shop</button></div><footer>Unofficial Vampire: The Masquerade fan chronicle · Original story and rules</footer>':'<div class="prompt">What do you do?</div><div class="choices">'+options(s).map((o,i)=>{const d=o.test?settings(s,o):null;return '<button class="choice" data-choice="'+i+'"><span class="key" aria-hidden="true">'+(i+1)+'</span><span><b>'+escape(o.label)+'</b>'+(d?'<small>'+NAMES[o.test]+' check · '+d.dice+' dice · Difficulty '+d.dc+'</small>':'')+'</span></button>';}).join("")+'</div>');
    if(!end&&canTown(s))story.insertAdjacentHTML('beforeend','<div class="story-open-town"><p>Want to take a different route? You can leave this scene and pick up here later.</p><div class="row"><button class="smallbtn" data-town="town">Explore Fenmere</button><button class="smallbtn" data-town="shop">Run Ada’s shop</button><button class="smallbtn" data-town="leads">Check your leads</button></div></div>');
    const clues=Object.keys(CLUES).filter(k=>s.flags[k]).map(k=>'<li>'+CLUES[k]+'</li>').join("");
    sheet.innerHTML='<p class="eyebrow">FIELD NOTES</p><h2>Fenmere</h2><ol class="progress" aria-label="Chapter '+(ch+1)+' of six">'+CHAPTERS.map((_,i)=>'<li class="'+(i===ch?'current':i<ch?'done':'')+'"></li>').join("")+'</ol><div class="scene-label">'+(s.turned?'BRUJAH · FLEDGLING':'HUMAN')+'</div><dl>'+numbers("Observation",s.notice,6,"human")+numbers("Rapport",s.ties,6,"human")+numbers("Resolve",s.resolve,6,"expose")+(s.turned?numbers("Hunger",s.hunger,5,"")+numbers("Humanity",s.humanity,6,"human"):"")+'</dl>'+
    (clues?'<hr class="rule"><h3>Collected clues</h3><ul class="clues">'+clues+'</ul>':'')+(s.logs.length?'<hr class="rule"><details><summary>Journal · '+s.turns+'</summary><ol class="journal">'+s.logs.map(x=>'<li>'+escape(x)+'</li>').join("")+'</ol></details>':'<p class="intro">You haven’t been back in twenty-seven years.</p>')+
    '<p class="save">'+(local?'Saves in this browser':'Browser storage unavailable')+'</p>';
    if(move){document.querySelector("#scene-title").focus({preventScroll:true});story.scrollIntoView({block:"start"});}
  }
  function select(i){const n=advance(s,i);if(n===s)return;s=n;save();render(true);}
  story.addEventListener("click",ev=>{const b=ev.target.closest("button");if(!b)return;if(b.hasAttribute("data-new")){s=init();save();render(true);}else if(b.hasAttribute("data-town")){town.show(b.dataset.town);}else if(b.hasAttribute("data-choice")){select(Number(b.dataset.choice));}});
  restart.addEventListener("click",()=>{if(confirm("Restart the first weekend? Shop stock, contacts, and town leads will be kept.")){s=init();save();render(true);}});
  document.querySelector("#rules").addEventListener("click",()=>help.showModal());
  document.addEventListener("keydown",ev=>{if(storyLayout.hidden||help.open||ev.repeat||ev.altKey||ev.ctrlKey||ev.metaKey||!["1","2","3","4"].includes(ev.key))return;select(Number(ev.key)-1);});
  render();
}
if(typeof document!=="undefined")boot();
