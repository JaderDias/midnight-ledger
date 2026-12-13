"use strict";

/* Each scene names its location, light, and visible cast. The painted geometry
   is keyed by location so that returning to it feels like returning somewhere. */
const BellwickArt=(()=>{
const scenes={
  start:["road","dusk","driver"],road:["bridge","dusk","lewis"],street:["street","dusk","mara"],
  inn:["inn","warm","nell","stranger"],repair:["repair","warm","mara"],house:["house","warm"],
  letter:["house","night"],morning:["house","dawn","mara"],shopfront:["shop","day","mara"],square:["market","day","mara","stranger"],
  archive:["archive","day","owen"],church:["church","day","colm"],ferry:["ferry","day","mara"],
  return1:["cafe","day","mara"],cafe:["cafe","day","mara","stranger"],
  supper:["house","warm","nell","lewis","mara"],lightBill:["house","night"],tape:["house","night","mara"],
  knock:["porch","night","lenore"],landing:["ferry","night"],culvert:["culvert","night"],
  witness:["witness","night","vale","june"],ada:["room","warm","ada"],lenore:["pump","night","lenore"],
  ledger:["pump","warm"],lockdown:["pump","night","vale","ada"],gatehouse:["gate","night","june","ada"],
  mill:["mill","night","miriam","june","mara"],human:["shed","warm","mara","june","ada"],
  vigil:["mill","night","miriam","mara"],offer:["mill","night","miriam"],consent:["cellar","night","miriam"],embrace:["cellar","night","miriam"],plan:["warehouse","night","lewis","mara"],
  porches:["ward","night","june"],press:["inn","night","mara","june","nell"],bridge:["bridge","night","lewis"],
  shopday:["shop","day","beth"],valevisit:["shop","warm","vale","mara"],tomsearch:["school","day","mara","nell"],
  refuge:["mill","dawn","ada","june","miriam"],workTin:["shop","dusk"],pinprick:["shop","night","miriam"],
  nightwork:["mill","night","miriam"],counterplan:["shop","night","ada","mara","june"],
  cross:["warehouse","night","vale","lewis","june"],public:["depot","dawn","investigator","mara","june"],
  court:["court","dawn","officer","lenore","vale"],escape:["service","dawn","lewis","ada"],
  underwell:["cellar","night","ruth"],underterms:["cellar","night","ruth"],underwake:["cellar","night","ruth"],
  trap:["ferry","night"],trapwake:["ferry","night","mara","ruth"],
  firstDusk:["shop","night","ada"],hungerAid:["inn","warm","nell"],nightHunt:["ward","night","june"],
  haven:["mill","dawn","ruth"],caller:["mill","dusk","june"],darkCourt:["court","night","officer","june"],
  darkNetwork:["ward","night","june","mara"],nightFinish:["shop","warm","ada"],
  hunterLetter:["shop","night","ada","investigator"],hunterDepot:["depot","night","investigator"],
  hunterInn:["inn","warm","june","ruth"],hunterDawn:["shop","dawn","ada"],
  warCouncil:["court","night","beatrice","june"],warPrep:["shop","warm","ada","mara","anca"],
  warDeployment:["mill","night","june","ada"],warAfter:["shop","dawn","ada"]
};
const endings={
  daylight:["house","day","ada"],truce:["gate","night","june","officer"],shelter:["bridge","dawn","june","mara","ada"],
  keep:["house","warm","june","mara","ada"],debt:["court","dawn","officer","lenore"],scar:["service","dawn","june"]
};
const leads={
 bread:[["colm"],["lewis"],["beth"],["beth"]],
 radio:[["mara"],["lewis"],["lenore"],["mara"]],
 archive:[["owen"],["elsie"],["nell","owen","june"],[]],
 winter:[["lewis"],["elsie"],["lenore"],["ada"]],
 deposit:[["nell"],["vittoria"],["wen"],["iona"],["beatrice"],["safiya","rook"],["rook"],["hester"],
   ["safiya"],["anca"],["rook","anca"],["vittoria","isidore","iona"],["beatrice","vittoria"],[]]
};
// Some decisions share a story node. Give the moment on screen its own frame,
// including who is physically present, before considering the ordinary node.
function storyFrame(node,ending,beat,phase,s){
 const f=s?.flags||{};
 if(node==="end"){
  if(f.lostSelf)return ["lostSelf","shop","night","ada"];
  if(f.finalDeath)return ["finalDeath","passage","dawn","june"];
  if(phase==="war"){
   if(f.warExile||f.warDone==="depart")return ["depart","bridge","dusk"];
   if(f.warClan==="Brujah")return ["nightShift","mill","night","miriam"];
   if(f.warClan==="Nosferatu")return ["exchange","cellar","night","ruth"];
   if(f.warClan==="Tzimisce")return ["tenants","shop","night"];
   if(f.warWatch)return ["warWatch","shop","dawn","investigator"];
   return ["rebuild","shop","night","ada"];
  }
  if(phase==="hunter")return [f.hunterDone==="call"?"lastCall":"homecoming","shop","dawn","ada"];
  if(phase==="nights")return ["closing","shop","night"];
  if(ending==="keep"&&(f.lostVan||beat?.from==="escape"))return ["lostVan","house","dawn","june"];
  if(endings[ending])return [ending,...endings[ending]];
 }
 if(s?.interlude==="ration")return ["ration","repair","night","mara"];
 if(s?.interlude==="trace")return ["trace","street","night"];
 if(s?.interlude==="phone")return ["phone","shop","dawn"];
 if(s?.interlude==="sire"){
  if(s.clan==="Nosferatu")return ["mirror","mill","dusk","ruth"];
  if(s.clan==="Tzimisce")return ["parcel","mill","dusk"];
  return ["chair","mill","dusk","miriam"];
 }
 if(node==="return1"&&s?.visits?.length===2)return ["lastBus","cafe","day","mara","clerk"];
 if(node==="return1"&&s?.visits?.length>=3)return ["missedBus","cafe","day","mara"];
 if(node==="cafe"&&f.mappedExit)return ["mapExit",...scenes.cafe];
 if(node==="valevisit"&&f.questionVale)return ["challenge","shop","night","vale"];
 if(node==="landing"&&beat?.from==="knock")return ["landing",...scenes.landing,beat.index===0?"lenore":"mara"];
 if(node==="public"&&f.archivist)return ["public","depot","dawn","investigator","june","owen"];
 if(node==="warCouncil"&&s?.townSupport?.treaty)return [node,...scenes[node],"wen"];
 if(node==="warPrep"&&s?.flags){
  const asset=warAssets(s)[0];
  const guests={security:["lewis"],ghouls:["kit","ada"],szlachta:["emil"],allies:[],volunteers:["nell"]};
  if(asset)return ["prep:"+asset,"shop","night","mara",...guests[asset]];
 }
 if(node==="warAfter"&&s?.flags){
  switch(warPhase(s)){
   case "kit":return ["dose","shop","dawn","kit","miriam"];
   case "rooms":return warAssets(s).includes("szlachta")?["skylight","shop","dawn","emil","ada"]:["sisters","shop","dawn","ada"];
   case "rescue":return ["rescue","passage","dawn","june"];
   case "confirm":return ["shutter","passage","dawn"];
  }
 }
 return [node,...(scenes[node]||scenes.start)];
}
const placeNames={
 road:"County Road 6",service:"The service road",bridge:"The causeway",street:"High Street",inn:"The Bream Inn",
 repair:"Bell’s Repair",house:"Ada’s kitchen",market:"Market Square",archive:"Public archive",
 church:"St. Orison’s",ferry:"The lower landing",cafe:"The square café",porch:"Ada’s back step",
 culvert:"Under the causeway",witness:"The room beneath the water",room:"The room with the window",
 pump:"The pump office",gate:"The service gate",mill:"The old mill",shed:"The dry shed",passage:"The parish hall passage",
 cellar:"The mill cellar",warehouse:"The apple warehouse",ward:"The lower ward",
 depot:"County bus depot",court:"The old courthouse",shop:"Ada’s shop",bank:"Bellwick Mutual",school:"The old school"
};
const palette={
 dusk:["#443653","#f48c68","#785365","#302d44","#ffc46f"],
 day:["#51748a","#c1cbc1","#688282","#32434a","#e6c887"],
 night:["#141832","#66638b","#343554","#182337","#ffd089"],
 warm:["#31212b","#985d4d","#59404a","#2c2732","#ffd094"],
 dawn:["#39364f","#df9d84","#57576a","#25333e","#f1b992"],
 predawn:["#202440","#8c7c9c","#444967","#20283c","#e0bcad"],
 twilight:["#24213f","#aa6575","#534669","#24223a","#ffbd82"]
};
const ink="#151923", pale="#ead3a1";
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
const rect=(x,y,w,h,fill,more="")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${more}/>`;
const path=(d,fill,stroke="none",width=1,more="")=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" ${more}/>`;
const ell=(x,y,rx,ry,c,more="")=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" ${more}/>`;
const text=(x,y,value,size=14)=>`<text x="${x}" y="${y}" fill="${pale}" text-anchor="middle" font-family="Georgia,serif" font-size="${size}" letter-spacing="3">${esc(value)}</text>`;
const at=(x,y,svg,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})">${svg}</g>`;
/* The landscape and room plates share one set of inks. Keep IDs local to each
   print, including a lead that's shown under the town view at the same time. */
let artId=0;
const paintRef=name=>"url(#ml-"+artId+"-"+name+")";
const level=(k,svg)=>'<g opacity="'+k+'">'+svg+'</g>';
function inks(light,t){
 const [a,b,,ground,gold]=t;
 const stops=(...values)=>values.map((v,i)=>'<stop offset="'+i/(values.length-1)+'" stop-color="'+v+'"/>').join("");
 const linear=(id,attrs,...values)=>'<linearGradient id="ml-'+artId+'-'+id+'" '+attrs+'>'+stops(...values)+'</linearGradient>';
 const vertical=(id,...h)=>linear(id,'x2="0" y2="1"',...h);
 const halo=(id,tone,strength)=>'<radialGradient id="ml-'+artId+'-'+id+'"><stop stop-color="'+tone+'" stop-opacity="'+strength+'"/><stop offset="1" stop-color="'+tone+'" stop-opacity="0"/></radialGradient>';
 const morning=light==="day"||t===palette.dawn,dark=light==="night"||t===palette.predawn;
 return '<defs>'+vertical("sky",a,b,dark?"#9c8291":"#fce3af",ground)+
  vertical("lake",dark?"#666683":morning?"#9cb6ac":"#c79785",dark?"#354662":"#596577","#1a2336")+
  vertical("wall",ink,dark?"#514454":morning?"#7a6e65":"#825151","#2c2432")+
  vertical("timber","#885747","#523643","#2b2130")+vertical("light",gold,"#e88e51","#ad5952")+
  vertical("glass",morning?"#90a7ad":dark?"#212f4b":"#625365",morning?"#f6d498":dark?"#84768a":"#dd9063")+
  vertical("beam",gold,"#e6914a","#ad684d")+
  linear("fall",'x1="0" y1="0" x2="1" y2=".35"',"#141528",ground,"#685360")+
  halo("bloom","#ffc175",.69)+halo("cold","#c2dadd",.45)+
  '<radialGradient id="ml-'+artId+'-shade" cx="49%" cy="47%" r="59%"><stop offset=".38" stop-color="#150f23" stop-opacity="0"/><stop offset="1" stop-color="#0d0d1f" stop-opacity=".78"/></radialGradient>'+
  '<pattern id="ml-'+artId+'-grain" width="61" height="37" patternUnits="userSpaceOnUse">'+
  seq(2,i=>path(seq(58,j=>"M"+(j*37+i*53)%61+" "+((j*j*7+j*7+i*6)%37)+"l"+(1+j%6*.52)+" -.42"),"none",i?"#ffe1b0":"#151025",.68,'opacity=".19"'))+'</pattern>'+
  '<pattern id="ml-'+artId+'-cuts" width="5" height="6" patternUnits="userSpaceOnUse"><path d="M0 6L5 0" fill="none" stroke="#171022" stroke-width="1" opacity=".38"/></pattern></defs>';
}
const glow=(x,y,w,h,blue=false)=>ell(x,y,w,h,paintRef(blue?"cold":"bloom"));
const stroke=(d,c=ink,w=1,op=1)=>path(d,"none",c,w,'opacity="'+op+'"');
const twinkle=(x,y)=>at(x,y,glow(0,0,43,36)+ell(0,0,3,2,"#fff1bc")+stroke("M-12 0h24M0 -6V6",pale,1,.74));
function windowPane(x,y,w=37,h=56,view=false,street=""){
 const small=w<13;
 if(small)return rect(x,y,w,h,x%2<1?"#ffcb7f":"#c87a51")+glow(x+2,y+1,9,8);
 const fit='transform="translate('+x+' '+y+') scale('+w/100+' '+h/100+')"';
 return at(x,y,rect(-5,-5,w+10,h+10,ink)+rect(-2,-2,w+4,h+4,"#987461")+
 rect(0,0,w,h,paintRef(view?"glass":"light")))+
 '<g '+fit+'>'+path("M2 4H28L0 57V32L15 4M63 0H73L20 100H10ZM93 0H100L52 100H43Z","#fff5cf","none",1,'opacity=".18"')+
 (view?path("M0 70 15 62 32 68 48 64 70 73 90 54 100 60V100H0Z","#1d2339","none",1,'opacity=".68"')+path("M7 100V77L20 65 31 75V100M76 100V84L86 77 98 83V100",ink):"")+
 '</g>'+(street?at(x,y,'<clipPath id="ml-'+artId+'-view">'+rect(0,0,w,h,"white")+'</clipPath>'+
    '<g data-feature="street-through-glass" clip-path="'+paintRef("view")+'">'+street+
    level(.12,path('M0 0h'+w*.26+'L0 '+h+'ZM'+w*.76+' 0h'+w*.11+'l-48 '+h+'h-'+w*.11+'Z',"#ffecbb"))+'</g>'):"")+
 at(x,y,stroke('M'+w/2+' 0v'+h+'M0 '+h*.43+'h'+w,ink,w>100?5:3)+
 (w>90?stroke('M'+w*.25+' 0v'+h+'m'+w*.50+' 0v-'+h+'M0 '+h*.75+'h'+w,ink,2.1):"")+
 stroke("M-8 "+(h+6)+"h"+(w+16),"#ba8d68",4)+stroke("M-10 "+(h+9)+"h"+(w+20),ink,4)+
 (view?"":level(.48,glow(w/2,h/2,w*1.6,h*1.5))));
}
const house=(x,y,w,h,wall,glow=true)=>at(x,y,rect(0,0,w,h,wall)+
 path(`M0 5H${w}V${h}H${w*.7}L0 8Z`,paintRef("cuts"))+
 path(`M-3 4 ${w*.38} ${-h*.68} ${w*.84} ${-h*.61} ${w+5} 4Z`,ink,"#ab8172",.9)+
 rect(w*.7,-h*.83,Math.max(3,w*.08),h*.5,ink)+
 (glow?windowPane(w*.13,h*.25,w*.18,h*.3)+windowPane(w*.68,h*.25,w*.16,h*.3):"")+
 rect(w*.44,h*.38,w*.17,h*.62,"#262430")+stroke(`M2 7h${w-4}M0 ${h-2}h${w}`,pale,1,.44));
function tree(x,y,k=1){
 // An old pear, trained to the wind. Dry twigs and hanging clusters use the
 // same crown at both approaches to the causeway.
 const crowns=[[-58,-119],[-26,-151],[-28,-123],[14,-128],[47,-142],[72,-115],[29,-99],[-69,-93],[-1,-107]];
 return at(x,y,path("M-25 3Q-3-8-9-35L-7-51-40-83-61-86-38-87-9-67-18-102-2-78 5-67 15-98 59-111 25-94 18-68 56-86 84-89 55-81 11-54 4-41 10-13 28 1Z",ink)+
 stroke("M-11-1Q0-11-4-39L2-60M4-33L8-11 17-2M-5-54l-24-24M6-54l47-28m-70-12 5 17","#aa7460",1.6,.8)+
 crowns.map(([a,b],i)=>stroke(`M${i%2?-4:6} -59 Q${a*.78} -89 ${a} ${b}m${a>0?-8:8} 22l${i%2?-18:17}-21`,ink,2.1)+
 at(a,b,path("M-36 7l8-2-4-8 10 1-5-11 14 1 5-9 8 3 11-8 3 9 10-2-4 7 15 4-3 6 11 9-20 4-2 7-15-3-4 5-15-8-19 6Z",["#202331","#222d39","#142231"][i%3])+
 stroke(seq(22,j=>`M${(j*13+i*3)%63-33} ${(j*7+j*j*11)%30-18}l${4+j%6} -3`),"#af8b68",1.8,.39)+
 path(seq(18,j=>`M${(j*29+i*9)%86-42} ${(j*13+i*7)%42-20}l5 -3-2 5Z`),i%2?"#30343b":"#1b2030"),.8+i%4*.09)).join(""),k);
}
const reeds=(x,y,n=14)=>at(x,y,path(seq(n,i=>`M${i*8} 8q-4 -${15+i%5*4} ${i%2?9:-10} -${23+(i*13)%35}l${i%2?-6:13} 56M${i*8} 1l${i%2?-13:12} -${17+i%8}l${i%2?10:-8} 33`),ink)+
 stroke(seq(n,i=>`M${i*8} 3l${i%2?-11:14} -${19+i%7}`),"#9e7256",1,.57));
const roadLines=()=>stroke(seq(15,i=>`M${i*108-180} 260 ${516+i*12} 152`),"#cc9982",1,.22);
const ripple=(x,y,w,h,n)=>stroke(seq(n,i=>`M${x+(i*131)%w} ${y+(i*67)%h}l${i%5+3} -1h${6+(i*13)%41}`),"#ffdfaa",1,.37);
const water=(c,y=153)=>rect(0,y,1200,260-y,paintRef("lake"))+ripple(5,y+5,1170,254-y,73);
const bus=(x,y,sign)=>at(x,y,
 ell(124,86,141,8,"#171421",'opacity=".8"')+
 path("M0 16Q0 0 20 0H222Q243 0 248 22L256 70H0Z","#a04b3f",ink,3)+
 path("M0 12H242L250 43H0ZM-2 51H249V56H-2Z","#d4a879")+
 seq(6,i=>at(9+i*31,14,rect(0,0,27,26,paintRef("glass"),'rx="3" stroke="#282331" stroke-width="2"')+
 path("M1 24h6v-8l11 4v5h8",ink)+stroke("M1 7h25M21 0l-9 18","#453444",1.4)))+
 path("M212 15h31l6 25h-37Z","#403849",ink,2)+path("M212 15h24l-18 25h-6Z","#f8d0a0","none",1,'opacity=".4"')+
 rect(194,14,16,56,"#2b2634")+rect(196,19,7,44,"#db9657")+rect(203,17,2,49,"#7e5251")+rect(211,3,26,10,ink)+text(224,11,"6",9)+
 stroke("M0 68h188m24-1h49M18 3h182M203 7h-10M2 48h181","#efbd87",1.7)+
 [45,226].map(v=>ell(v,71,16,16,ink)+ell(v,71,9,9,"#524552")+ell(v,71,5,5,"#ba8a76")+ell(v,71,3,3,ink)).join("")+
 rect(249,46,5,7,pale)+twinkle(254,49)+level(.18,path("M254 47l116 23h-43l-71-15Z","#fbd596"))+text(118,65,sign,8));
const stoneArch=(x,y,w,h)=>at(x,y,path(`M0 ${h}V${w*.5}a${w/2} ${w/2} 0 0 1 ${w} 0v${h-w*.5}Z`,"#232834","#97847e",4)+
 path(`M12 ${h}V${w*.5}a${w/2-12} ${w/2-12} 0 0 1 ${w-24} 0v${h-w*.5}`,"none","#5b5158",6)+
 seq(9,i=>{const a=Math.PI*Math.min(1,i/8),cx=w/2+Math.cos(a)*w/2,cy=w/2-Math.sin(a)*w/2;return path(`M${cx} ${cy}l${Math.cos(a)*18} ${-Math.sin(a)*18}`,"none","#a69487",2)}));
const brick=(y=0)=>seq(13,i=>path(`M0 ${y+i*19}h1200M${(i%2)*37} ${y+i*19}v19`,"none","#be9e96",1,'opacity=".16"'))+
 seq(38,i=>path(`M${(i*131)%1200} ${y+(i%13)*19}v18`,"none","#cba49b",1,'opacity=".16"'));
const lamp=(x,y,drop=y)=>at(x,y,stroke(`M0 ${-drop}V0`,ink,3)+
  level(.23,path("M-13 8L-97 128H96L13 8Z",paintRef("beam")))+
  glow(0,34,136,115)+path("M-23 13-12 4-6-6H6L11 3 23 13Z","#3e4447",ink,2)+
  ell(0,13,22,4,"#d18c54")+ell(0,15,9,5,"#fff5d3")+stroke("M-18 8l8-4 4-8M-18 12h36","#efbc74",1.8)+glow(0,20,39,39));
const counter=(x,y,w,h,c)=>at(x,y,rect(0,14,w,h,c||paintRef("timber"))+
  rect(0,15,w,h,paintRef("cuts"))+
  (h>31?seq(Math.floor(w/93),i=>{const step=w/Math.floor(w/93);return at(6+step*i,23,rect(0,0,step-12,h-14,"none",'stroke="#2b202e" stroke-width="4"')+
  stroke("M3 "+(h-17)+"V3h"+(step-18),"#bb7d59",1.4,.81)+ell(step/2-6,14,6,3,pale))}):"")+
  path(`M-5 0h${w+10}l18 15H-23Z`,"#926658",ink,1.5)+
  stroke("M-17 17h"+(w+34),ink,5)+stroke("M-20 14h"+(w+40),"#d3935b",2)+
  level(.55,glow(w*.51,5,w*.51,10)));
function shelves(x,y,w,kind){
 const jars=kind==="jars",bottle=kind==="bar";
 return at(x,y,rect(-9,-8,w+18,174,paintRef("timber"),'stroke="#1a1923" stroke-width="4"')+rect(0,0,w,153,"#241e2a")+
 seq(3,row=>seq(Math.floor(w/21),i=>{
  const yy=row*49,xx=i*21+5,hh=15+(i*9+row*7)%27,col=["#976146","#776f77","#496463","#91444b","#89725b"][(i+row*2)%5];
  if(bottle)return at(xx,yy+42,rect(0,-hh*.66,12,hh*.66,col,'rx="5"')+rect(4,-hh,5,hh*.5,col)+rect(2,-hh*.48,8,hh*.25,"#d5986a")+stroke("M4-"+hh+"h5",pale,2.5));
  if(jars)return at(xx,yy+41,rect(0,-hh*.78,16,hh*.78,col,'rx="4" stroke="#181922"')+rect(1,-hh*.78-3,14,5,"#edb77f")+
   rect(1,-hh*.6,14,hh*.34,"#d0a77f")+stroke('M4 -4v-'+hh*.5,pale,1.4,.67));
  return at(xx,yy+42,rect(0,-hh,12+i%3*3,hh,col)+stroke(`M1 -3h10M2 ${4-hh}h10`,pale,1.2)+stroke("M3 -1v-"+hh,"#211523",2,.59));
 })+rect(-5,row*49+42,w+10,7,"#714b45")+stroke("M-3 "+(row*49+42)+"h"+(w+6),pale,1.4,.58))+
 stroke("M-14 -8h"+(w+28)+"m0 172h-"+(w+28),ink,6));
}
const radio=(x,y,k=1)=>at(x,y,rect(0,0,85,54,"#654142",'rx="7" stroke="#26202c" stroke-width="3"')+
 rect(8,9,38,33,"#2d282f",'rx="3"')+seq(7,i=>path(`M12 ${13+i*4}h29`,"none","#99836a",1))+
 rect(53,12,22,10,"#bf9c73")+ell(65,35,7,7,"#201e29")+path("M13 0l-29-35","none","#a9a09a",2),k);
const papers=(x,y)=>at(x,y,path("M-64 4-13-17 73 4 22 21Z","#b29b83",ink)+path("M-55-1-8-19 58-5 25 14Z","#e2c399",ink)+
 seq(5,i=>path(`M${-32+i*9} ${-6+i*2}l36 8`,"none","#725659",1)));
const lit=(x,y)=>at(x,y,ell(0,-16,26,20,"#ffc588",'opacity=".15"')+rect(-4,0,8,27,"#d8bc8e")+path("M0 0Q-8-8 2-17 7-6 0 0Z","#ffd99a"));
const stair=()=>seq(10,i=>path(`M${265-i*18} ${157+i*11}h${566+i*36}`,"none","#b69176",3,'opacity=".42"'));
const shoreline="M0 206 Q95 170 208 173 Q335 177 437 140 Q493 121 581 119 Q677 111 810 137 Q932 148 1052 137 L1200 125";
function skyline(t,x=625,y=51){
 const [,,,,light]=t,night=t===palette.night;
 const hidden=t===palette.predawn||t===palette.twilight;
 if(t===palette.dusk||t===palette.dawn)y+=37;
 // Twilight light comes from below the horizon, without a solar disc.
 return (night?path(seq(68,i=>`M${(i*131)%1198} ${(i*i*37)%122}h1.2v1.2h-1.2z`),pale):"")+
 (hidden?glow(x,138,393,110):glow(x,y,265,142,night)+
   ell(x,y,night?26:31,night?26:31,night?"#f8e4bd":"#ffe3ad",night?'data-sky="moon"':'data-sky="sun"'))+
 (night?level(.47,ell(x-12,y-6,19,21,t[0])):"")+
 level(.42,seq(23,i=>at((43+i*149)%1400-200,(23+i*i*13)%89,path("M0 6l101-5 32 2 37-3 104 6-93-1-17 3Z",i%3===0?light:t[2]),.4+i%5*.27)))+
 stroke("M442 40q7 0 12 6 5-8 11-8m13 13q5 1 8 5 3-6 9-6m-78-20q6-1 9 5 4-5 9-6",ink,1.5,.84);
}
function ridge(x,y,w,dy,h,c){
 const line=seq(68,i=>`L${i*w/67} ${Math.sin(i*.14)*8+Math.sin(i*.62)*3+dy*i/67-(i*13)%7}`);
 return at(x,y,path("M0 0"+line+`L${w} ${h}H0Z`,c)+level(.41,path("M0 2"+line+`L${w} ${h}H0Z`,paintRef("cuts")))+
 path(seq(80,i=>`M${i*w/80} ${Math.sin(i*.12)*8+dy*i/80}l3 -${5+(i*19)%8} 4 ${9+(i*19)%8}Z`),c));
}
function reservoirValley(t){
 const [,,hill,ground,light]=t;
 let out=skyline(t,596,51)+level(.79,ridge(0,24,545,86,170,hill)+ridge(609,107,595,-96,132,hill))+
  level(.76,ridge(0,48,528,81,182,ground)+ridge(660,123,564,-70,134,ground))+
  path("M0 69L180 86 268 108 353 135 455 143 542 114 593 118 644 112 775 134 916 98 1004 79 1200 76V260H0Z",ground)+
  stroke("M96 61l152 38 84 32M1193 42l-145 34-86 15-132 31M271 70l50 15 36 12 54 9",light,1,.41)+
  level(.48,glow(584,117,433,35,true))+
  path(shoreline+"V260H0Z",paintRef("lake"),"#cba392",1)+
  level(.45,glow(594,130,98,125))+
  level(.62,path("M698 136h191l-73 26-55 3Z",hill))+
  ripple(389,144,527,113,101)+
  stroke(seq(22,i=>`M${531+(i*23)%58} ${124+i*5}h${37+(i*63)%79}`),"#f7cc91",1.8,.69);
 // Dry far bank, the village quay and church tower.
 out+='<g data-feature="cottages-on-dry-bank">'+
 path("M643 137Q689 128 739 120L818 115 925 134 1043 101 1200 81V186L1002 168Q885 142 794 148L711 146Z",ground)+
 stroke("M643 138L714 146 798 148Q891 143 1002 168","#c79878",2)+
 level(.7,ridge(683,119,242,-2,21,ground));
 const homes=[[662,116,25,17],[697,112,22,18],[727,114,23,17],[754,109,27,22],[789,113,21,17],[817,109,26,23],[851,116,22,17],[890,109,24,21],[922,102,35,27]];
 out+=homes.map(([x,y,w,h],i)=>rect(x-2,y+h,w+4,3,"#514d52")+house(x,y,w,h,i%2?"#715e62":"#ab816d")+level(.7,glow(x+w*.6,y+h*.6,13,9))).join("");
 out+=at(765,73,rect(0,0,12,34,"#867171")+path("M-4 2 1-5 6-34 11-5 16 2Z",ink)+stroke("M6-42v10m-3-7h6",ink,1)+windowPane(4,4,3,8))+
 stroke("M727 98q14-6 5-13t26-15M855 98q-11-6 4-12t-2-11","#d2b69a",3,.3)+'</g>';
 return out;
}
function causewayDeck(x,y,s){
 const stone="#82736e",edge="#b2a08c";
 const arc="M0 11H276V61H255V49a22 22 0 0 0-44 0V61h-24V49a22 22 0 0 0-44 0V61h-24V49a22 22 0 0 0-44 0V61H51V49A22 22 0 0 0 7 49V61H0Z";
 return at(x,y,path(arc,stone,ink,2)+path("M1 22h273m-273 10h12m37 0h27m41 0h28m39 0h28m39 0h22","none",edge,1)+
   path("M7 61V49a22 22 0 0 1 44 0v12m24 0V49a22 22 0 0 1 44 0v12m24 0V49a22 22 0 0 1 44 0v12m24 0V49a22 22 0 0 1 44 0v12","none",edge,2)+
   path("M-1 0h278v13H-1Z","#4d454a",ink,2)+path("M0 4h276","none",edge,2)+
   path(arc,paintRef("cuts"))+stroke("M0 -6h277",ink,1.6)+
   seq(10,i=>stroke("M"+(i*30+3)+" 0v-9",ink,2))+
   seq(4,i=>at(i*68,0,stroke("M4 59V46A25 25 0 0 1 54 46V59","#513d47",2)+stroke("M29 22v5M8 35l3 2m35-4 4-4",ink,1.4)))+
   stroke("M0 1H276","#f5cd96",2),s);
}
function countyRoad(t){
 const [,,,ground]=t;
 return reservoirValley(t)+
   path("M0 157Q106 135 317 163L410 170 427 218Q338 220 297 260H0Z",ground)+
   path("M0 218Q141 177 311 171L416 160V181L337 189Q217 202 164 260H0Z","#745662",ink,2)+
   path("M0 218Q141 177 311 171L416 160V181L337 189Q217 202 164 260H0Z",paintRef("cuts"))+
   stroke("M0 242Q135 196 416 167",pale,1.7,.41)+
   stroke("M0 221Q68 204 203 190M255 212L340 190 414 180","#e4a574",2,.65)+
   path("M657 164 730 135 880 127 1000 126 962 139 875 143 735 151 657 179Z","#695c63",ink,1.3)+
   level(.46,path("M414 225h244l-8 18-226 7Z","#29243c"))+
   causewayDeck(414,162,.89)+ripple(421,224,230,27,18)+
   tree(163,201,1.34)+
   at(204,112,bus(0,0,"BELLWICK"),.84)+
   at(434,187,stroke("M0 0V-89",ink,4)+rect(-14,-88,27,26,"#7e3541",'stroke="#efc289" stroke-width="2"')+text(1,-69,"6",17))+
   at(414,189,rect(-9,-15,22,16,"#5b3940",'rx="2" stroke="#191322" stroke-width="2"')+stroke("M-3-15v-4h9v4m-10 1v13m9-13v13","#ce965d",2))+
   path("M0 234l169-21 68 14 135 6 91 27H0ZM1200 142L893 203 717 244 680 260h520Z",ink)+
   reeds(5,239,28)+reeds(245,280,19)+reeds(765,263,48)+tree(1081,226,1.7);
}
function bridgeView(t){
 return reservoirValley(t)+
   path("M0 196Q151 164 330 170L353 192 329 227Q176 248 0 249Z","#48514b","#68736a",1.5)+
   path("M790 166Q988 174 1200 115V250Q1027 215 790 215Z","#414651")+
   path("M790 173Q1010 171 1163 129L1200 139 1200 161Q1035 201 790 198Z","#6b5b60",ink,2)+
   causewayDeck(329,171,1.67)+
   path("M0 210Q137 177 329 169L333 190Q157 206 57 248H0Z","#6b5b60",ink,2)+
   path("M127 196 252 183q19-3 32-16l44-3m-76 19v13m76-32v12","none","#a3988d",2.5)+
   '<g data-feature="pear-tree-on-bank">'+
   path("M244 218q26-21 62-18l20 7-6 15q-45 19-76-4z","#675b4e","#807264",1.5)+
   path("M252 218l25-5 18 2 15-6","none","#95806a",2)+tree(283,215,1.09)+'</g>'+
   reeds(95,264,16)+reeds(943,265,14);
}
function gaslight(x,y,k=1){
 return at(x,y,stroke("M0 0V-128M-6-109H6M-8-100H8",ink,4)+
 path("M-10-125H10L7-104H-7Z","#ffe5a7",ink,2)+path("M-15-125L0-138 15-125ZM-5 0L0-54 6 0Z",ink)+
 stroke("M0 -124v20","#8f5742",2)+twinkle(0,-115)+glow(0,-110,73,74)+level(.23,glow(0,0,69,7)),k);
}
function fringe(p,t,key){
 if(p==="road")return "";
 if(p==="bridge")return (key==="road"?at(347,174,rect(0,-39,5,39,ink)+path("M0-38H117v10H0Z","#d9c495",ink,2)+seq(8,i=>path(`M${4+i*14}-37h8l-6 8h-8Z`,"#ac4e44"))):"")+
 reeds(30,246,24)+reeds(883,255,51)+tree(1102,216,1.53);
 if(p==="ferry")return tree(145,199,1.25)+reeds(0,258,37)+reeds(883,255,40)+
  stroke("M291 174v73m32-79v71m-61-14q35 30 61-29",ink,4)+
  stroke("M293 178v57m33-62v58","#c5886d",2)+ripple(749,179,296,65,27);
 if(p==="service")return tree(982,171,1.1)+reeds(20,269,32)+reeds(843,258,46);
 if(p==="mill")return tree(200,204,1.18)+tree(1041,225,1.68)+
  path("M682 25h29v49l-29-3Z",ink)+stroke("M677 25h39M678 32h39","#846458",3)+
  stroke("M359 117h484M361 121h480M510 148h62m14-38h40M583 105v93m-67-92v49","#a87964",2,.69)+
  level(.56,path("M342 99h507v135H342Z",paintRef("cuts")))+
  stroke("M344 99l160-55 360 38M527 232l-7-86h34","#c3936c",2,.81)+
  seq(12,i=>'<path d="M717 147h28l-4 7h-22Z" fill="#674e4d" stroke="#e7aa73" transform="rotate('+i*30+' 733 200)"/>')+
  ell(733,200,42,42,"none",'stroke="#c98e66" stroke-width="3"')+reeds(819,262,29)+glow(551,167,63,65)+ripple(564,237,360,22,25);
 if(p==="porch")return tree(205,235,1.64)+stroke("M420 60h145v159H420zM439 110h45v97h-45zm54 0h45v97h-45zM439 72h99v28h-99Z","#ab7a62",3)+
   ell(536,148,5,5,"#e1b577")+reeds(10,248,41)+reeds(693,265,58);
 return "";
}
function buildings(p){
 const court=p==="court",school=p==="school",depot=p==="depot";
 const face=school?"#885849":depot?"#615868":court?"#827069":"#83534e";
 const front=rect(193,72,699,128,face)+rect(193,72,699,128,paintRef("cuts"))+
  stroke("M192 76h695m-699 8h706m-703 112h708",ink,4)+
  seq(6,i=>windowPane(218+Math.floor(i/3)*450+(i%3)*73,103,46,67,school))+
  path("M171 76l71-47h562l112 47Z",ink)+stroke("M171 76h746M217 55h644","#cb976f",2,.75);
 const institution=path("M397 77L546 12l149 65Z",face,ink,4)+
  path("M430 68l116-47 115 47Z",ink,"#d0ab89",2)+
  ell(546,50,15,15,pale,'stroke="#352432" stroke-width="4"')+
  stroke("M546 41v10l7 3",ink,2)+rect(410,76,272,122,"#332733")+
  path("M488 195v-59a58 46 0 0 1 116 0v59Z",paintRef("light"),ink,5)+
  rect(496,135,100,62,paintRef("timber"))+
  stroke("M546 100v95m-47-58h101m-82 6v40m55-40v40",ink,4)+
  seq(4,i=>at([422,458,614,650][i],89,
     rect(0,0,18,110,"#c8a383")+stroke("M3 2v101M9 3v100M14 2v102","#765052",2)+
     stroke("M-5 2H23M-5 106H23M-6 98H24",ink,5)))+
  rect(391,69,311,21,ink)+text(547,84,court?"OLD COURTHOUSE":"BELLWICK SCHOOL",13)+
  seq(6,i=>path(`M${411-i*14} ${197+i*6}h${270+i*28}l14 6h-${298+i*28}Z`,i%2?"#674e58":"#493c45",ink,1));
 const yard=rect(377,79,331,120,"#252734")+
   (depot?rect(388,86,310,51,"#906d60")+seq(8,i=>windowPane(391+i*38,88,29,44,true)):
    seq(5,i=>at(613+i%2*36,172-Math.floor(i/2)*22,rect(0,0,36,22,"#a47957",'stroke="#362632" stroke-width="3"')+stroke("M0 0l36 22m-33-4L32 0",ink,1))))+
   rect(364,51,362,27,"#312c38",'stroke="#976d53" stroke-width="4"')+
   text(544,70,depot?"COUNTY BUS DEPOT":"BELLWICK · APPLE CO-OP",15)+
   seq(3,i=>lamp(400+i*115,97,19))+
   (depot?at(317,147,bus(0,0,"COUNTY"),.98):"");
 return rect(0,195,1200,65,paintRef("fall"))+roadLines()+ripple(105,203,907,51,40)+
   front+(school||court?institution:yard)+tree(145,212,1.42)+tree(975,225,1.54)+
   (p==="court"?"":gaslight(272,240,1.2))+reeds(0,260,26)+reeds(912,259,35);
}
function streetPlate(p){
 const shops=p==="street",ward=p==="ward",market=p==="market";
 const row=(flip)=>seq(4,index=>{
   const i=3-index;
   const x=141+i*106,y=213-i*14,k=1.3-i*.24;
   const sign=flip?"THE BREAM INN":"A. BELL · RADIO & REPAIR";
   const unit=rect(0,0,136,158,["#8e5e54","#745861","#756059","#635463"][i])+
    rect(0,0,136,158,paintRef("cuts"))+path("M-7 2L46-35h74l24 37Z",ink,"#a7785f",1.3)+
    rect(109,-47,12,33,ink)+stroke("M108-40h14M-2 5h143M0 69h136","#ddaa7f",2,.65)+
    seq(3,j=>windowPane(12+j*42,16,24,36,ward))+
    rect(2,78,132,80,"#242531")+windowPane(12,94,68,43,ward)+rect(95,94,29,62,"#4e3e43")+
    rect(99,98,21,26,paintRef("glass"))+ell(99,128,2,2,pale)+
    (shops&&!i?rect(-2,64,140,20,ink)+text(68,77,sign,flip?9:8).replace('letter-spacing="3"','letter-spacing=".75"')+stroke("M1 66h134M1 82h134","#a7785f",1):"");
   return at(flip?1200-x-136*k:x,y-158*k,unit,k);
 });
 const paving=path("M0 260L522 156H678L1200 260Z",paintRef("fall"))+
    stroke("M98 260L518 163M1109 260L670 162","#c3987e",2,.84)+
    ripple(277,192,634,67,65)+level(.54,glow(590,215,226,15));
 const lane=seq(7,i=>house(220+i*96,97+(i%3)*9,94,81-i%3*9,["#705562","#614b55","#924f43"][i%3]))+
   paving;
 if(market)return lane+
  seq(3,i=>at(262+i*181,140,path("M0 24 12 0h124l17 24Z","#e9bd8b",ink,2)+
   seq(5,j=>path(`M${14+j*24} 1h12l${4+j} 23h-14Z`,"#8b414f"))+
   path("M8 25v55m131-55v55","none",ink,3)+counter(11,55,128,24)+
   seq(17,j=>ell(16+j*7,55-(j*23)%8,6,5,["#ccb679","#b95340","#dc8a41"][(i+j)%3],'stroke="#542c30"'))))+
  stroke("M183 33Q500 125 877 25",ink,2)+seq(30,i=>path(`M${184+i*23} ${34+Math.sin(i*.104)*44}l13 1-5 19Z`,i%3?"#9f414d":pale))+tree(147,221,1.34);
 return lane+row(false)+row(true)+(ward?tree(276,245,1.23)+
  path("M428 239l65-58h30l-53 63Z","#f2c17d","none",1,'opacity=".29"')+twinkle(501,150):
  gaslight(359,228,1.19)+gaslight(752,209,.93))+
 stroke("M25 0Q522 144 1140-8M132 25Q414 80 654 8",ink,1.6,.9);
}

function bevel(x,y,w,h){
 return at(x,y,rect(0,0,w,h,paintRef("timber"),'stroke="#191628" stroke-width="4"')+
  rect(9,8,w-18,h-16,"#221f2a",'stroke="#c88d63" stroke-width="1.5"'));
}
function roomLight(p,t){
 const daylight=t===palette.day||t===palette.dawn;
 const dust=level(.37,path(seq(66,i=>`M${362+i*89%407} ${27+(i*31)%125}h1.8v1.5h-1.8Z`),pale));
 let trim="";
 if(p==="archive"||p==="shop"){
  trim=bevel(391,9,367,28)+text(575,29,p==="shop"?"ADA’S  PROVISIONS":"BELLWICK  ·  RECORDS",15)+
   (p==="archive"?at(305,160,stroke("M0 50L79-149M40 50L119-149",ink,7)+seq(9,i=>stroke(`M${i*9} ${47-i*22}h37`,"#b4805c",5))):
   "")+
   lamp(408,76,39)+lamp(750,76,39);
 }
 if(p==="cafe")trim=bevel(151,35,135,149)+text(216,61,"CAFÉ",17)+
  stroke(seq(7,i=>`M178 ${80+i*12}h${31+(i*23)%32}m9 0h12`),pale,1.4,.55)+
  seq(9,i=>at(322+i*45,12,path("M0 0h45v27q-22 25-45 0Z",i%2?"#9d3b47":"#f7d09a",ink,1.6)))+
  seq(2,i=>at(237+i*557,169,stroke("M0 94V-33q38-34 66 0V94M1-16h65M0 45h65M10-12v56m13-56v56m13-56v56m13-56v56",ink,6)));
 if(p==="house"){
  trim=at(306,79,rect(-40,-47,80,114,"#4e3034",'rx="27" stroke="#1e1825" stroke-width="5"')+
   ell(0,-5,32,32,"#d6ae79",'stroke="#a07050" stroke-width="3"')+
   seq(12,i=>'<path d="M0-32v6" stroke="#201824" stroke-width="2" transform="rotate('+i*30+' 0 -5)"/>')+
   stroke("M0-29V-5l13 4M0 29v29",ink,3)+ell(0,49,10,10,"#e4ba7f"))+
   windowDrape(414,25,253,106)+stroke("M384 168V0M392 179V0","#55353d",7);
 }
 if(p==="inn"){
  trim=bevel(157,28,217,100)+
   at(260,82,path("M-46 0Q-12-30 29-10L53-21 47-3 54 17 28 7Q-14 27-46 0Z","#cca273")+
   ell(-30,-3,3,3,ink)+stroke("M-20 -11q11 13 0 22m11-25 13-10 11 12m-22 7h28M-5 1h19","#4d3436",2))+
   text(265,55,"THE BREAM INN",12)+windowDrape(436,18,247,98)+
   at(311,157,stroke("M-7 7v-33h28V8m-14-34v-19",pale,5)+rect(1,-66,12,27,"#833542",'rx="4" stroke="#201722" stroke-width="2"'));
 }
 if(p==="church"){
   trim=seq(2,i=>at(314+i*414,0,path("M0 160V32L35-6 70 32V160Z",paintRef("glass"),ink,8)+
    stroke("M4 34l63 117M4 150L68 32M34 4V162M4 93h62",ink,4)+
    ell(35,91,11,11,"#ab5562",'stroke="#371d39" stroke-width="4"')))+
    glow(555,109,224,139)+level(.22,path("M340 33L431 160 747 252H513Z M378 59L732 185H809Z","#ffe2aa"));
 }
 if(p==="pump"||p==="culvert"||p==="gate"||p==="witness"||p==="cellar"){
   trim=stroke("M12 22H236q23 0 23 20v18M939 206V66q0-33 29-33h232M1060 18H894v81",ink,15)+
   stroke("M12 18H236q23 0 23 20v18M939 206V66q0-33 29-33h232M1060 14H894v81","#ad7960",4)+
   seq(4,i=>at(952+i*56,37,rect(0,-17,9,30,"#784c4a",'stroke="#121323" stroke-width="2"')))+
   (p==="cellar"?at(326,0,stroke("M0 0v208M69 0v208",ink,11)+seq(9,i=>stroke("M0 "+(i*22+10)+"h69","#916956",6)))+
    rect(384,224,478,36,paintRef("fall")):
    p==="witness"?bevel(434,15,260,117)+ell(565,75,45,45,"none",'stroke="#9c6c53" stroke-width="2"')+lamp(558,84):
    p==="pump"?seq(3,i=>at(303+i*58,71,ell(0,0,22,22,"#d2bd91",'stroke="#302337" stroke-width="5"')+stroke(`M0 3l${10-9*i} -14`,ink,3))):
    glow(592,165,152,128,true));
 }
 if(p==="repair")trim=bevel(190,31,235,34)+text(307,54,"A. BELL",15)+
  stroke("M230 66q0 41 28 41t21-41m10 0q12 40 34 0m-82 87q-28-29 17-40t22 41","#20202d",4);
 if(p==="bank")trim=glow(581,127,132,114,true)+lamp(401,86);
 if(p==="room")trim=stroke("M345 162V86q41-27 86 0v45m-59-53v59m27-57v48",ink,6)+
  stroke("M723 0v135l-9 8",ink,3)+ell(713,145,4,7,pale);
 if(p==="shed")trim=stroke("M74 29L231 190M74 191L231 29M945 28L1123 183M945 187L1123 29",ink,13)+
  stroke("M196 27L344 192M777 201L942 12",ink,8)+twinkle(666,170);
 return trim+dust+
  level(daylight?.22:.055,path("M352 0H528L733 260H641ZM567 0H654L796 194H745Z",paintRef("beam")))+
  level(.46,glow(547,146,341,89,!daylight&&t!==palette.warm));
}
function windowDrape(x,y,w,h){
 const drape=path("M0 0h57L27 34 14 66 32 121H0Z","#622e40",ink,2)+
   stroke("M7 0v52L40 2M11 60l-5 42m8-26 9 40M0 62h16","#b16b56",2);
 return at(x-14,y-6,drape+'<g transform="translate('+(w+28)+' 0) scale(-1 1)">'+drape+'</g>');
}

// At the cattle gate the signal is across the water. On the return shot
// the lantern is at our feet and the mill is on the opposite bank.
function serviceRoad(t,key){
 const across=key==="scar";
 const road=across?"M0 246Q350 214 561 208T884 168L988 166Q906 202 781 218L462 260H0Z":
  "M0 185Q273 207 452 202T448 162L409 154Q706 165 617 208Q569 244 282 260H0Z";
 const bank=across?"M0 196L365 182Q521 158 540 200L720 186 1000 150 1200 138V260H0Z":
  "M0 155L306 152 390 144Q662 147 663 189Q646 237 517 243L450 260H0Z";
 const mill=at(298,68,rect(0,35,149,53,"#514552")+rect(0,35,149,53,paintRef("cuts"))+path("M-9 36L47 5 158 33Z",ink,"#927772",2)+
  rect(21,4,12,25,ink)+windowPane(50,45,15,21)+windowPane(84,45,15,21)+
  ell(141,69,25,25,"#263043",'stroke="#976e56" stroke-width="5"')+
  seq(10,i=>'<path d="M141 69v-24m-6 0h12" stroke="#bb8968" stroke-width="2" transform="rotate('+i*36+' 141 69)"/>')+
  ell(141,69,5,5,"#694952")+stroke("M2 84H111M0 37H142","#af8567",1.7)+rect(12,56,22,32,ink));
 return reservoirValley(t)+
  path("M0 157L253 133 470 144 515 155 487 163 221 175 0 211Z",t[3],"#8c7c78",1)+
  (across?mill+ripple(332,167,129,9,13):"")+
  path("M1200 120L833 146 723 147 681 160 719 168 863 167 1035 189 1200 178Z",t[3],"#8e7a74",1)+
  tree(178,165,1.14)+
  (!across?stroke(seq(8,i=>`M${702+(i*7)%15} ${172+i*4}h${26-i*2}`),"#ffbf6f",1.7,.77):"")+
  '<g data-feature="dry-service-road">'+path(bank,"#40434a","#9b8072",2)+path(bank,paintRef("cuts"))+
  path(road,"#766268",ink,2)+level(.55,path(road,paintRef("cuts")))+
  stroke(across?"M9 249Q286 225 605 212T952 175M612 233L830 201":"M12 194Q308 220 507 205T474 160M82 234Q448 246 584 215",
   "#e8bd91",2,.52)+
  level(.43,at(335,239,seq(41,i=>stroke(`M${(i*173)%366-210} ${(i*7+Math.floor(i/4))%11-7}l${3+i%9} -1`,i%2?ink:pale,1.4))))+
  (across?"":at(64,171,stroke("M0-30L280-4M0-17L280 9",ink,4)+
   seq(7,i=>at(i*46,i*4,rect(0,-38,7,50,ink)+stroke("M5-37v44","#a57861",1.6)))))+
  path(across?"M617 260L913 216 1200 189V260Z":"M0 223L320 260H0Z",ink)+'</g>';
}
function outside(p,t,key){
 if(p==="road")return countyRoad(t);
 if(p==="bridge")return bridgeView(t);
 if(p==="service")return serviceRoad(t,key);
 const [,,hill,ground,light]=t;
 const sky=skyline(t,686,45)+ridge(0,132,1200,-11,182,hill)+ridge(0,157,1210,7,234,ground);
 if(p==="ferry")return reservoirValley(t)+
   path("M0 177 328 171 378 260H0Z","#4f4b51")+
   path("M272 194L393 173 641 190 684 242H336Z","#69665f","#8d847c",1.5)+
   path("M313 205 651 213M330 226l330 6","none","#939087",1.4)+
   (key==="landing"?"":path("M427 225h60l-9 9h-68ZM534 225h62l-8 9h-73Z","#372c35","#a88265",2)+
   at(466,193,path("M-55 0 141 0 113 32H-41Z","#714e4a",ink,4)+path("M-50 7h183","none","#d6ae88",2)+rect(26,-29,55,30,"#5a4d50")+windowPane(36,-23,14,12)+path("M20-30h71","none",ink,4)))+
   reeds(680,263,33);
 if(p==="mill")return sky+water(ground,188)+
   path("M0 222 318 194 654 202 703 226 645 244 0 251Z","#64635d","#8c8173",2)+
   path("M319 226h359m-350 9h151m16 0h165","none","#a29883",2)+
   at(343,45,rect(0,53,507,132,"#5e4d59")+path("M-27 56 160 0 517 39 547 67Z",ink,"#756272",3)+
   windowPane(80,87,46,53)+windowPane(262,92,55,48)+rect(170,103,54,93,ink)+
   ell(390,155,60,60,"#27313a",'stroke="#a4826d" stroke-width="9"')+
   seq(12,i=>`<path d="M390 156v-61" stroke="#b48b69" stroke-width="4" transform="rotate(${i*30} 390 156)"/>`)+ell(390,155,9,9,"#b48b69"))+
   reeds(73,260,32);
 if(p==="porch")return sky+at(206,0,rect(0,0,564,230,"#695261")+path("M-17 52h610L545 7H51Z",ink)+
   rect(218,61,133,158,"#29303b")+windowPane(51,80,70,88)+lamp(194,77)+
   path("M174 216h220l60 44H126Z","#635865",ink,3)+seq(3,i=>path(`M${165-i*14} ${225+i*11}h${253+i*28}`,"none","#a88b85",2)))+tree(895,255,1.35);
 if(["warehouse","depot","court","school"].includes(p))return sky+buildings(p);
 return sky+streetPlate(p);
}
// Parked vehicles sit outside, behind the sash, reflections and sill.
function windowTraffic(key){
 const cafe=key==="lastBus",lorry=key==="prep:allies";
 if(!cafe&&!lorry&&key!=="prep:security")return "";
 const road=cafe?105:94;
 const vehicle=lorry?(
  ell(121,83,139,10,ink)+
  path("M1 53H162V10H211L242 49V72H1Z","#476662",ink,3)+
  path("M174 18H205L227 44H174Z","#c0beb2",ink,4)+
  stroke("M1 59H159M180 54h9M4 67H237","#dc9b57",4)+
  seq(2,i=>at(43+i*159,72,ell(0,0,17,17,ink)+ell(0,0,8,8,"#b89465")))+
  seq(2,i=>at(8+i*13,52,stroke("M0 0v-61q0-9 10-9h105q10 0 10 9V0M0-16h125",i?pale:"#ab8469",5)+
    seq(6,j=>stroke("M"+(13+j*20)+" -68v51",i?pale:"#ab8469",3)),i ? .87 : 1))+
  stroke("M19-19L48 62","#cc5941",6)+stroke("M124-11L99 62","#6dc7bc",6)+
  rect(233,51,9,9,pale)+twinkle(239,55)
 ):bus(0,0,"COUNTY");
 const k=cafe ? .71 : .54;
 return rect(0,road-10,370,28,"#59515c")+stroke("M0 "+(road-10)+"h370","#dfa57b",2)+
   at(cafe?21:6,road-87*k,vehicle,k);
}
function shopDoor(){
 return at(389,42,
   rect(0,0,94,150,"#352832",'stroke="#191922" stroke-width="7"')+
   rect(6,4,82,145,paintRef("timber"),'stroke="#aa7555" stroke-width="2"')+
   windowPane(16,16,62,42,true)+stroke("M14 76h66v57H14ZM48 77v56","#986954",3)+
   stroke("M5 18v18M5 100v18","#d6a65e",6));
}
// A view from the back passage. The open door and sash cast different
// shapes across the same tile joints as the sun advances.
function passage(key){
 const open=key==="finalDeath",falling=key==="shutter";
 const sky=paintRef("glass"),gold="#ffe2a7";
 const doorway=rect(430,36,146,160,"#261f2a",'stroke="#97664c" stroke-width="6"')+
   rect(440,42,126,144,sky)+path("M440 124l25-17 31 14 30-39 40 19v85H440Z","#907065")+
   stroke("M442 145h124m-124 8h124","#b58b70",4)+rect(440,157,126,29,"#d99868")+
   (open?path("M439 42l49 16v141l-49-13Z",paintRef("timber"),ink,3)+
     stroke("M449 64l27 8v47l-27-8ZM449 125l27 8v48l-27-9Z","#b88157",2)+ell(479,129,4,5,pale):
     rect(440,42,126,144,paintRef("timber"))+windowPane(453,55,99,59,true)+
     stroke("M453 132h100v43H453ZM503 133v43","#c38558",3)+ell(551,127,5,5,pale))+
   path("M430 186h148l16 13H411Z","#a77959",ink,3)+stroke("M413 199H594",gold,3);
 const sash=windowPane(609,48,113,99,true)+
   rect(598,36,136,16,"#463841",'stroke="#211c28" stroke-width="3"')+
   stroke("M606 51v102M725 51v102","#6f4436",7)+
   seq(falling?4:1,i=>rect(607,51+i*12,117,12,"#394454",'stroke="#cb9568" stroke-width="1.5"'))+
   stroke("M725 44h11v78"+(falling?"":"q12 19 0 32-12-13 0-32"),"#f0ce94",3);
 return '<g data-feature="tiled-passage">'+
   path("M382 185H783L987 260H181Z","#766062",ink,2)+
   stroke("M312 208h539M255 232h664"+seq(9,i=>"M"+(390+i*48)+" 185L"+(210+i*92)+" 260"),"#372c38",2)+
   doorway+sash+level(.52,path(falling?"M609 101h112L554 260H352Z":"M609 63h112L481 260H266Z",gold))+
   (open?level(.55,path("M488 186h78l-33 74H377Z",gold)):
    stroke("M607 151L411 260M665 149L490 260","#463b49",8,.47))+
   glow(647,147,142,128)+'</g>';
}
function inside(p,t,key){
 const [a,b,,ground,light]=t;
 const room=brick()+rect(0,0,1200,185,paintRef("cuts"))+
   seq(6,i=>at([70,198,388,748,904,1110][i],0,rect(0,0,17,198,ink)+stroke("M13 0V185","#765054",3)))+
   path("M0 0H216L45 175H0ZM1200 0H983L1158 178H1200Z",ink)+
   stroke("M0 13H1200M0 139H1200M0 150H1200",ink,6)+
   path("M0 185H1200V260H0Z",ground)+roadLines()+
   path("M0 184H1200","none",ink,5)+path("M0 0h1200v12H0Z",ink);
 if(p==="gate")return room+serviceGate(t);
 if(p==="culvert"||p==="cellar")return room+at(342,-31,stoneArch(0,0,391,254))+
   path("M0 260 454 184h217l529 76Z","#4a474e",ink,2)+water("#273643",226)+
   lamp(592,97)+path("M193 65v82h92m555-93v101h129","none","#977b70",8,'opacity=".51"');
 if(p==="church")return room+stoneArch(444,-47,244,222)+
   at(515,19,rect(0,0,105,104,"#c49d7d")+path("M0 0l105 104M105 0 0 104M52 0v104M0 53h105","none","#605665",4)+
   path("M52 8 74 52 52 92 31 52Z","#8d657e",ink,3))+
   seq(3,i=>counter(164-i*38,160+i*28,239,17))+seq(3,i=>counter(729+i*35,160+i*28,239,17))+
   counter(494,157,136,35)+lit(519,135)+lit(609,139)+lit(563,142);
 if(p==="passage")return room+passage(key);
 if(p==="archive"||p==="shop")return room+shelves(88,28,292,p==="shop"?"jars":"books")+
   shelves(806,24,314,p==="shop"?"jars":"books")+
   (key==="challenge"||key==="rebuild"?shopDoor():"")+windowPane(497,35,148,104,true,windowTraffic(key))+
   counter(376,157,390,93)+(key==="workTin"||key==="pinprick"?"":papers(589,151))+
   (p==="shop"?at(460,104,rect(0,48,75,15,ink)+path("M8 48 19 14H60l11 34Z","#5f706d",ink,3)+rect(29,20,26,8,pale)):lit(715,131));
 if(p==="bank")return room+seq(7,i=>at(102+i*147,12,rect(0,0,12,187,"#a38b85")+path("M-12 0h36m-33 12h30m-36 169h45","none",pale,2,'opacity=".48"')))+
   stoneArch(458,-49,250,225)+ell(583,103,71,70,"#53515b",'stroke="#ad8f79" stroke-width="8"')+
   ell(583,103,49,49,"#39434d",'stroke="#89797b" stroke-width="3"')+
   path("M549 104h68m-34-34v68m-24-58 48 48m0-48-48 48","none","#be9e82",4)+
   counter(249,183,673,66)+papers(492,175)+lamp(754,110)+text(584,26,"BELLWICK MUTUAL",13);
 if(p==="repair"||p==="pump")return room+windowPane(486,20,170,96,p==="repair")+shelves(825,25,206,"books")+
   counter(243,156,582,80)+lamp(424,93)+lamp(670,76)+
   (p==="repair"?radio(312,108)+radio(505,94,1.3)+radio(692,117,.75)+
   seq(7,i=>ell(407+i*18,148+i%2*4,5,2,"#d1a98a")):
   at(492,149,path("M-16 0 54-3 81 9 10 14Z","#aa756c",ink,2))+
   path("M206 25v145m0-67h90v54","none","#928384",7)+papers(375,149));
 if(p==="room")return room+windowPane(461,22,222,102)+ell(544,100,195,114,light,'opacity=".12"')+
   path("M271 205 391 142H651l-18 83H271Z","#846675",ink,3)+
   path("M384 151q22-32 99-26l100 20-40 29H347Z","#ccb29c",ink,3)+
   path("M286 210l56-45h294l-3 58H271Z","#91667b",ink,3)+counter(758,170,119,60)+
   ell(808,173,39,9,"#d6b8a1")+ell(794,169,13,5,"#b6a36f")+ell(810,173,15,4,"#9b956d");
 if(p==="shed")return room+seq(20,i=>rect(i*61,0,2,188,"#877080",'opacity=".27"'))+
   path("M361 5h427v226H361Z","#242f3e","#72636b",9)+
   at(376,104,path("M1 22Q20 4 41 4h214l38 57-8 39H0Z","#777372",ink,3)+
   rect(34,12,77,43,"#b19283")+rect(122,12,75,43,"#827285")+ell(63,97,23,23,ink)+ell(238,97,23,23,ink))+
   counter(719,198,161,53)+papers(790,190)+lamp(647,90);
 const win=p==="cafe"?[337,23,366,119]:p==="house"?[414,25,253,106]:[436,18,247,98];
 return room+windowPane(...win,true,windowTraffic(key))+
  (p==="cafe"?seq(4,i=>rect(325+i*102,17,51,13,["#bd827a","#a86b69"][i%2])):
   p==="house"?shelves(767,43,191,"jars"):p==="inn"?shelves(806,15,291,"bar"):"")+
  (p==="witness"?stoneArch(124,-16,160,197):"")+
  (p==="witness"?"":lamp(551,84))+counter(246,164,543,81)+
  (key==="lightBill"?"":ell(408,165,33,7,"#bf9f86")+ell(408,163,23,5,"#574353")+papers(530,165))+
  (p==="house"?radio(663,128,.72):p==="inn"?lit(681,134):p==="witness"?lit(688,132):
  at(682,141,rect(0,7,28,18,"#d2b291",'rx="3"')+ell(28,16,7,7,"none",'stroke="#d2b291" stroke-width="3"')));
}
const outdoors=new Set(["school","road","service","bridge","street","market","ferry","porch","mill","warehouse","ward","depot","court"]);
// Two posts support the numbered rail in front of the arch. Each garment
// uses its hook as the origin so its collar follows the hanger.
function coatRack(){
 const hook=i=>253+i*18;
 const hanger=stroke("M0-3q6-5 5 1l-4 7 23 13h-46L1 5","#c49671",2.5);
 const overalls=(i,tone)=>at(hook(i),81,hanger+
   path("M-19 16L-5 9 4 12 9 9 21 16 29 58 18 60 14 45 21 117 3 119-1 71-5 117-23 115-14 46-18 63-28 59Z",tone,ink,2.6)+
   stroke("M-11 12L0 26 11 12M0 26V57M-15 53H14M4 29H13V37H4Z","#b3a295",1.6)+
   path("M-16 70l6-6 4 5-3 12-9 6ZM8 98l6-10 5 19-10-2Z","#242534","none",0,'opacity=".65"'));
 return '<g data-feature="coat-rack">'+
   [246,530].map(x=>at(x,216,ell(0,1,31,5,ink)+stroke("M0 0V-159",ink,11)+stroke("M2-7V-146","#796566",3)+
     stroke("M-22 0H22","#97796a",5))).join("")+
   rect(235,45,306,24,paintRef("timber"),'stroke="#161622" stroke-width="4"')+
   stroke("M236 47H541","#ca946f",2)+
   seq(16,i=>at(hook(i),81,'<g data-feature="coat-hook">'+text(0,-20,i+1,10).replace('letter-spacing="3"','letter-spacing=".3"')+
     stroke("M0-13V-4q0 10 6 2",ink,5)+stroke("M0-14V-3q0 7 5 1","#d2b28d",2.5)+'</g>'))+
   overalls(2,"#524756")+overalls(6,"#565456")+
   at(hook(12),81,'<g data-feature="school-blazer">'+hanger+
    path("M-23 18L-9 10 0 14 9 10 24 18 34 68 23 72 17 46 19 87 3 88 0 82-4 87-21 85-16 46-23 70-35 65Z","#3c5060",ink,3)+
    path("M-9 11L0 14 9 11 0 38Z",pale)+
    stroke("M-11 13L-14 24-8 23-11 29 0 40 11 29 8 23 14 24 11 13M0 40V81M-16 61H-5M6 61H16","#8ca1ab",1.7)+
    seq(3,i=>ell(1,45+i*11,1.8,1.8,pale))+
    path("M18 41L29 37 31 44 20 48ZM29 40L38 34 38 43 31 42 40 56 36 57Z","#ffcf45","#9c6c31",1)+'</g>')+'</g>';
}
// The equipment exit looks out on the mill. The reservoir entrance has a
// different grille. Keep the light and the yard visible through this mesh.
function serviceGate(t){
 const wire=paintRef("wire");
 const yard=rect(310,33,530,178,paintRef("sky"))+
  path("M310 112L382 79 471 108 497 99 533 112 651 79 739 101 840 72V164H310Z",t[2])+
  rect(310,142,530,68,paintRef("lake"))+ripple(318,145,449,52,48)+
  path("M838 122L570 136 491 152 620 164 778 179 838 199V210H497L484 192 500 177 524 170 448 157 482 139 838 116Z","#887368")+
  stroke("M749 129L572 138 487 151 636 165 774 180 816 193M506 183L554 170","#d7baa0",2)+
  at(321,71,rect(0,19,127,57,"#64505a")+path("M-3 20L52 0 128 10 141 23Z",ink)+
    rect(97,-3,9,18,ink)+windowPane(12,34,20,25)+windowPane(49,34,20,25)+
    ell(104,65,31,31,"#2b3042",'stroke="#ae815d" stroke-width="6"')+
    seq(12,i=>'<path d="M0 0V-31h5" stroke="#c19a73" stroke-width="2.5" fill="none" transform="translate(104 65) rotate('+i*30+')"/>')+
    ell(104,65,6,6,ink,'stroke="#ba805c" stroke-width="3"'))+
  glow(554,151,76,94)+glow(696,94,94,112,true);
 const mesh='<defs><pattern id="ml-'+artId+'-wire" patternUnits="userSpaceOnUse" width="18" height="24">'+
    stroke("M0 0L18 24M18 0L0 24","#111a29",1.8)+stroke("M0 1L18 25","#bcb6a6",.65,.72)+'</pattern></defs>';
 const bars="M315 39H832V210H315ZM527 40V210M650 40V210M315 135H527M650 135H832";
 return '<g data-feature="equipment-gate">'+yard+mesh+
  path("M315 40H527V210H315ZM650 40H832V210H650ZM527 40H650V56H527Z",wire)+
  stroke(bars,ink,12)+stroke(bars,"#5e6669",6)+stroke("M318 132H525M652 132H830M524 44V208M647 44V208","#b6a185",2)+
  rect(285,14,596,23,"#292b36",'stroke="#12131e" stroke-width="5"')+
  stroke("M280 15H885M282 35H887","#ae8269",4)+
  seq(4,i=>at(344+i*151,27,rect(-7,-2,14,16,ink)+ell(0,0,9,9,ink,'stroke="#777275" stroke-width="3"')+ell(0,0,4,4,"#be906e")))+
  path("M307 211H845L999 260H143Z",paintRef("fall"),ink,2)+
  stroke("M234 233H915M307 212H845M320 217H837","#ae9284",2,.55)+
  (t===palette.night?path("M530 210H575L602 260H455Z","#ffdc97","none",1,'opacity=".44"'):"")+
  lamp(257,71,50)+rect(234,120,46,61,"#3c4c54",'stroke="#181725" stroke-width="4"')+
  stroke("M241 129H274M250 137V166M265 137V166",ink,4)+rect(243,141,29,8,"#b7694a")+
  stroke("M245 141H270","#f2bc85",2)+'</g>';
}
// The small door hinges at the right jamb. Its free edge swings toward us.
function wicket(ajar){
 const leaf=rect(0,0,108,149,paintRef("wire"))+
   stroke("M0 0H108V149H0ZM0 73H108M0 148L108 0",ink,10)+
   stroke("M0 0H108V149H0ZM0 73H108M0 148L108 0","#657179",5)+
   stroke("M3 1V145M4 70H107","#edbd83",2)+
   rect(0,61,20,27,"#92674c",'stroke="#251e2c" stroke-width="3"')+stroke("M10 72H38",ink,7)+stroke("M10 70H38",pale,3);
 return '<g data-feature="wicket-'+(ajar?'ajar':'closed')+'">'+
   (ajar?'<g transform="matrix(.73 -.06 0 1.06 565 66)">'+leaf+
    path("M17 69Q24 64 35 69L45 109 39 108 31 119 16 115 10 110Z","#995859",ink,2)+
    stroke("M12 101L31 108 41 98M16 106L31 113 38 107","#edb97f",2)+'</g>':at(536,59,leaf))+
   [74,175].map(y=>rect(636,y,20,12,"#bb9369",'stroke="#252131" stroke-width="2"')).join("")+'</g>';
}
function hoist(twisted){
 const link=(x,y,i,tilt=0)=>'<g transform="translate('+x+' '+y+') rotate('+tilt+')">'+
    ell(0,0,i%2?1.3:3.6,6.1,"none",'stroke="#211e29" stroke-width="4"')+
    ell(0,0,i%2?1.3:3.6,6.1,"none",'stroke="#e2af70" stroke-width="2"')+'</g>';
 // Both runs meet the rim. Turn the links with the chain where the
 // worker grips it, then return around the same loop below his hands.
 const offset=twisted?[16,16,16,16,15,12,6,0,-6,-13,-16,-16,-16,-16]:Array(14).fill(16);
 const strand=side=>seq(offset.length-1,i=>{
   const a=side*offset[i],b=side*offset[i+1];
   return link((a+b)/2,i*8+4,i+Number(side>0),Math.atan2(a-b,8)*180/Math.PI);
 });
 return '<g data-feature="pulley-chain">'+at(698,43,
   rect(-9,-24,18,26,"#766353",'stroke="#191b24" stroke-width="4"')+
   ell(0,0,17,17,"#524853",'stroke="#171621" stroke-width="6"')+
   ell(0,0,16,16,"none",'stroke="#dcab70" stroke-width="3"')+
   stroke("M0-12V12M-12 0H12M-9-9L9 9M-9 9L9-9",ink,3)+ell(0,0,6,6,"#cf8a53",'stroke="#171621" stroke-width="3"')+
   strand(-1)+strand(1)+seq(7,i=>{
     const a=i*Math.PI/6;
     return link(-16*Math.cos(a),104+16*Math.sin(a),i,-i*30);
   }))+'</g>';
}
function gateCrew(){
 const skin="#b4795c",rim="#ebb67e",coat="#374758";
 const cap=path("M-11 11L-13 1Q-9-11 5-9L12-3 13 5 17 10 12 12 10 18 2 18 1 26-13 21Z",skin,ink,2)+
  path("M-14 3L-13-8Q-9-13 6-11L12-7 11-3 20 0 14 2H-4L-8 9-11 10Z",ink)+
  stroke("M-12-7Q-3-13 8-9M-11-3L16-1",rim,1.6)+stroke("M5 5H9M-6 8L3 16H10",ink,2);
 const boot=path("M-8-17L8-17 10-9 21-6Q25-4 24 0H-9Z","#724434",ink,2.6)+
   stroke("M-9 0H24",ink,4)+stroke("M8-9L19-6M3-13L9-15M3-10L9-12",rim,1.5);
 const footing=ell(516,217,66,8,ink,'opacity=".66"')+ell(755,219,58,8,ink,'opacity=".6"');
 const brace='<g data-feature="worker-at-door">'+
  path("M482 136H517L526 152 550 174 549 202 532 202 528 184 503 165 494 208H474L480 176Z","#383343",ink,3)+
  stroke("M503 165L499 153M481 176L491 181M541 182H530M477 199L493 201",ink,3)+
  stroke("M515 146L547 176V196M481 160L478 189","#937568",2)+
  at(483,219,boot)+'<g data-feature="bracing-boot">'+at(543,213,boot)+'</g>'+
  at(503,76,cap)+
  path("M488 92L508 94 517 107 521 143 503 149 474 145 479 112Z",coat,ink,3)+
  path("M488 88L510 93 515 102 484 95ZM481 125L500 127 498 139 481 138Z","#59646b",ink,2)+
  path("M493 103Q485 104 488 117L504 140 531 121 525 111 507 119 501 107Z","#52606a",ink,2.5)+
  path("M524 112L526 103 532 99 537 104 534 116 529 119Z",skin,ink,2)+
  stroke("M482 103L476 136M491 102L498 105 506 120 520 114M520 117L525 125M519 73L520 74",rim,1.7)+'</g>';
 const pull='<g data-feature="worker-at-chain">'+
  path("M739 134L774 143 787 204 769 208 754 164 741 184 738 207 719 205 720 178Z","#283440",ink,3)+
  stroke("M752 164L754 152M741 181L728 182M779 176L769 180M721 199L735 201",ink,3)+
  stroke("M739 144L722 179V197M774 145L785 198","#937568",2)+
  '<g transform="translate(729 216) scale(-1 1)">'+boot+'</g>'+at(778,218,boot)+
  '<g transform="translate(748 68) scale(-1 1) rotate(12)">'+cap+'</g>'+
  path("M749 84L763 91 774 108 780 150 735 143 729 119 734 99Z","#614049",ink,3)+
  path("M747 87L740 101 710 122 688 117 690 107 707 107 731 92Z","#88544c",ink,2.5)+
  path("M754 99Q768 94 770 110L741 124 708 92 717 82 743 104Z","#a56550",ink,2.5)+
  path("M709 92L704 84 706 77 713 76 718 83Z M691 107L684 103 679 109 682 117 691 117Z",skin,ink,2)+
  stroke("M762 98L743 105 719 84M711 96L721 86M739 115L733 110M742 138L774 143M695 106L694 118",rim,2)+
  stroke("M759 122L763 137M741 130L754 134M738 145L773 151",ink,2)+'</g>';
 return footing+brace+pull;
}
function sceneDetails(key){
 const book=(x,y)=>at(x,y,path("M-91 4-6-4 86 13 56 33H-98Z","#5e3948",ink,3)+path("M-86 2-4-7 81 10 54 28-83 23Z","#d2b78f",ink,2)+path("M-5-6l-12 30m58-22 8 2-5 13-7-2Z","none","#a04c51",4));
 const cassette=(x,y)=>at(x,y,rect(-39,0,85,47,"#5b635e",'rx="5" stroke="#26202c" stroke-width="3"')+rect(-24,10,57,20,"#beaa8b",'rx="2"')+ell(-9,20,7,7,ink)+ell(19,20,7,7,ink)+path("M-11 38H18","none","#d6ad82",3));
 const envelope=(x,y)=>at(x,y,path("M-34-13 44-5 31 19-44 10Z","#d5bc99",ink,2)+path("M-34-13 0 7 44-5","none","#805d58",1.3));
 const bag=(x,y,k=1)=>at(x,y,path("M-11-30H11l9 36h-40Z","#be9a73",ink,2)+rect(-7,-17,14,9,"#d8c29a")+path("M-11-27h22","none","#78635e",2),k);
 const lantern=(x,y)=>at(x,y,ell(0,0,38,27,"#ffd091",'opacity=".21"')+path("M-12 12 12 12 9-14H-9Z","#d99e61","#393041",3)+path("M0-14q-10-13 0-13t0 13M-4-7 4 6m-8 0 8-13","none",ink,2));
 const shoreLight=(x,y,k)=>at(x,y,'<g data-feature="lantern-on-bank">'+
   path("M-44 0L-22-5 29-5 51 0 36 5-35 6Z","#594d46",ink,1.5)+
   glow(0,0,58,11)+ell(0,0,18,3,ink)+glow(0,-13,58,61)+lantern(0,-13)+twinkle(0,-14)+'</g>',k);
 const cattleGate=()=>'<g data-feature="cattle-gate">'+
   path("M498 239L531 227 586 229 551 239Z",ink)+
   path("M511 235L498 151 514 149 528 232Z","#563b35",ink,3)+stroke("M502 154l11 76","#d7a279",2)+
   ell(629,202,15,3,ink)+path("M626 202L629 143H640L639 201Z","#72514a",ink,3)+
   stroke("M521 171L617 150 615 193 528 217ZM524 194L617 172M529 216L616 151",ink,9)+
   stroke("M521 171L617 150 615 193 528 217ZM524 194L617 172M529 216L616 151","#a87859",5)+
   stroke("M519 169L618 148M524 192L618 170M529 214L615 191","#e5b77c",1.7)+
   seq(2,i=>at(504+7*i,171+45*i,stroke("M0 3L24-2",ink,7)+ell(4,2,2,2,ivory)+ell(19,-1,2,2,ivory)))+
   at(486,240,path("M0 0L15-7 25-5 44-9 57-3 72 0Z","#453639",ink,1.6)+stroke("M3 0L20-4M33-3l14-2","#aa7960"))+'</g>';
 const van=(x,y,k=1)=>at(x,y,shade(80,85,96)+path("M0 5Q0 0 8 0H109Q116 0 123 8L154 40Q163 48 164 75H0Z","#777674",ink,3)+
   rect(8,10,90,36,"#454350",'rx="5"')+path("M116 9l31 33h-38V9Z","#4d5960",ink,2)+
   path("M39 11L11 44H25L54 11H44L22 44H24L49 11M69 11L39 44H67L95 11M119 17L110 33V40H120L126 25Z","#726d74")+
   stroke("M50 9V47m53-42V70M0 68H159",ink,3)+stroke("M4 6H112M88 53h8m15 0h7","#d6b28c",2)+rect(0,50,7,10,rose)+rect(156,50,6,7,ivory)+
   seq(2,i=>ell(31+i*100,74,14,14,ink)+ell(31+i*100,74,6,6,"#766361")),k);
 const coffin=(x,y)=>at(x,y,path("M-71 11-43-5 24-7 69 5 88 17 61 24-66 23Z","#524052",ink,2)+path("M-66 9-42-9 24-10 73 4 87 15 61 20-67 18Z","#886351",ink,2)+path("M-47 10h14m55 2h13","none","#c39b76",3));
 // Objects share the same light edge, dark outline and contact shadow as the sets.
 const brass="#e7b763",ivory="#efd7b2",rose="#983f46",slate="#364354";
 const stroke=(d,c=ink,w=2,more="")=>path(d,"none",c,w,'stroke-linecap="round" stroke-linejoin="round" '+more);
 const shade=(x,y,w)=>ell(x,y,w,Math.max(3,w*.115),ink,'opacity=".46"');
 const board=(x,y,w=194)=>at(x,y,path(`M-10 0h${w+20}l-10 9H0Z`,"#916957",ink,2)+rect(0,9,w,42,"#54393a")+seq(3,i=>stroke(`M0 ${i*13+11}h${w}`,"#845948")));
 const keyring=(x,y,k=1)=>at(x,y,shade(0,4,34)+stroke("M-15 0H24v6h-5m-7-6v5h-3",ink,7)+stroke("M-15 0H24v6h-5m-7-6v5h-3",brass,4)+ell(-23,0,9,7,"none",'stroke="#edc06e" stroke-width="4"')+stroke("M-28-5l5-1M-5-1H17",ivory,1),k);
 const clock=(x,y,k=1)=>at(x,y,ell(1,4,34,34,ink)+ell(0,0,33,33,"#694740",'stroke="#cc9569" stroke-width="2"')+ell(0,0,27,27,ivory)+seq(12,i=>stroke("M0-24v4","#614340",2,`transform="rotate(${30*i})"`))+stroke("M3 13L0 0-15-14",ink,3)+ell(0,0,3,3,rose),k);
 const phone=(x,y,k=1,color="#315364")=>at(x,y,shade(0,1,44)+stroke("M-31-28q-24-5-18 14T-57 3q-14-4-15-14",ink,3)+
   path("M-38 0l9-27H29l9 27Z",color,ink,3)+rect(-38,-4,76,7,slate,'rx="2"')+
   ell(0,-14,16,11,"#232837",'stroke="#e2ba81" stroke-width="2"')+ell(0,-14,7,5,ivory)+
   path("M-39-28Q-43-46-25-47H25Q43-46 39-28L23-26 19-34H-19L-23-26Z",color,ink,3)+stroke("M-30-43H31","#bcaa92",2),k);
 const ration=(x,y,k=1)=>at(x,y,shade(0,0,29)+path("M-18-66H18l4 54-5 12h-35l-5-10Z","#beaa99",ink,2)+path("M-17-46Q0-42 17-48l2 37-4 7h-31l-4-8Z","#782f40")+rect(-13,-36,26,20,ivory)+stroke("M-8-31H8m-16 5H5m-14 5H1","#79585a",1.5)+ell(0,-61,3,2,ink),k);
 const jar=(x,y,k=1,c=rose)=>at(x,y,shade(0,1,23)+rect(-18,-42,36,42,c,'rx="8" stroke="#231922" stroke-width="2"')+rect(-16,-46,32,8,brass,'rx="2"')+rect(-14,-30,28,20,ivory,'rx="2"')+ell(0,-20,6,6,c)+stroke("M-13-35v20",ivory),k);
 const cup=(x,y,k=1)=>at(x,y,shade(1,3,31)+ell(0,0,28,5,"#afa594")+ell(17,-11,10,8,"none",'stroke="#dcc8ad" stroke-width="5"')+path("M-19-25H19Q17 2 0 0-17 2-19-25",ivory,ink,2)+ell(0,-25,19,5,"#5b3734",'stroke="#ebd2a7" stroke-width="2"')+stroke("M-15-15Q0-11 15-15","#656c83"),k);
 const tin=(x,y,k=1)=>at(x,y,shade(0,3,40)+rect(-30,-44,60,46,"#48635f",'rx="7" stroke="#211d27" stroke-width="2"')+rect(-32,-48,64,10,brass,'rx="3"')+rect(-21,-30,42,21,ivory)+stroke("M-15-24h30m-29 5h19m-20 5h24","#74534b",1.5),k);
 // Keep June's tin and the extension in the same spots on both visits.
 const sewingCounter=open=>'<g data-feature="extension-phone">'+phone(418,163,.95)+'</g>'+
   '<g data-feature="sewing-tin">'+at(587,163,
    shade(0,1,48)+rect(-41,-31,82,33,"#35705c",'rx="7" stroke="#171d28" stroke-width="3"')+
    stroke("M-35-21v15h69","#719879",1.8)+stroke("M-31-2h64","#1c4949",2)+
    ell(0,-13,12,7,"#244a44",'stroke="#dfb667" stroke-width="2"')+stroke("M-5-16l10 6m-10 0 10-6",ivory)+
    (open?'<g data-feature="pins">'+path("M-41-32l7-6h68l7 6v6h-82Z","#1e373b",ink,2)+
      ell(-6,-32,29,6,rose)+seq(3,i=>at(-20+i*11,-32,
       stroke("M0 0l-3-11",ink,3)+stroke("M0 0l-3-11",ivory,1.5)+
       ell(-3,-11,3.3,3.3,i%2?"#cd514a":ivory,'stroke="#3a2029" stroke-width="1"')))+'</g>':"")+
    '<g data-feature="brass-lid" data-state="'+(open?"ajar":"closed")+'" transform="rotate('+(open?16:0)+' 41 -26)">'+
    path("M-44-32l7-7h74l7 7Z",ivory,ink,2)+
    rect(-44,-33,88,9,brass,'rx="3" stroke="#49312a" stroke-width="2"')+stroke("M-40-31H40",ivory,2)+'</g>'+
    (open?'<g data-feature="protruding-pin">'+stroke("M-25-32l-34-25",ink,4)+
     stroke("M-25-32l-34-25","#fff5d4",1.8)+ell(-25,-32,4,4,"#db4c45",'stroke="#3a2029" stroke-width="1"')+
     twinkle(-59,-57)+'</g>':""))+'</g>';
 const thread=()=>'<g data-feature="sewing-cloth">'+
   path("M648 153l92 1 23 17-6 48-32-6-52 6-31-4-7-42Z",ivory,ink,2)+
   path("M636 173h126l-6 45-31-6-52 6-30-4Z","#c8a988")+
   stroke("M647 175l3 34 24 2 51-6 25 5 3-31","#86665f",1.8,'stroke-dasharray="4 4"')+
   stroke("M638 171h121","#fcdfb9",3)+'</g>'+
   '<g data-feature="red-thread">'+at(719,160,shade(0,2,22)+
    ell(0,0,20,6,"#a76c45",'stroke="#302433" stroke-width="2"')+
    rect(-16,-30,32,30,"#ac303c")+seq(8,i=>stroke(`M-15 ${-27+i*3.5}q14 5 30 0`,i%2?"#ec6754":"#7f263b",2))+
    ell(0,-30,20,6,brass,'stroke="#302433" stroke-width="2"')+ell(0,-30,7,3,ink))+
   stroke("M704 154C692 169 666 150 659 170S700 206 706 181Q709 171 698 181T678 191","#a12c3f",3)+
   stroke("M678 191l-14 11",ink,3)+stroke("M678 191l-14 11",ivory,1.4)+'</g>';
 const bottle=(x,y,k=1,fill="#cec4ab")=>at(x,y,shade(0,0,19)+path("M-7-65H7V-46L14-37V-3Q14 2 0 2T-14-3V-37L-7-46Z",fill,ink,2)+rect(-9,-69,18,7,brass)+stroke("M-10-32v21M-4-58v13",ivory),k);
 const thermos=(x,y)=>at(x,y,shade(0,1,26)+rect(-17,-78,34,78,"#36645f",'rx="7" stroke="#26212c" stroke-width="2"')+rect(-17,-78,34,19,"#afa291",'rx="4"')+stroke("M-17-54h34m-34 46h34","#b79578",4)+stroke("M-10-48v31",ivory));
 const coin=(x,y,k=1)=>at(x,y,shade(0,2,15)+ell(0,0,14,8,"#a86b42",'stroke="#db9e5d" stroke-width="2"')+ell(0,-3,14,7,"#d59459",'stroke="#ffe1a4" stroke-width="1.5"')+stroke("M-4-3h7","#975b3f",3),k);
 const seal=(x,y)=>at(x,y,ell(0,0,13,9,rose,'stroke="#581c2f" stroke-width="2"')+stroke("M-7-2q7-8 14 0m-12 4q6-7 10 0m-8 3q3-3 5 0","#d17d62",1.3));
 const map=(x,y,k=1)=>at(x,y,shade(0,9,94)+path("M-96-15L-27-22 18-12 82-19 93 8 22 17-21 9-84 17Z","#ddbd92",ink,2)+stroke("M-28-22l7 31m39-21 4 29M-84-3l65 4 34 10 65-9","#a68567",1.6)+stroke("M-66 11l38-19 30 8 30-8 36 3","#4c686f",3)+ell(31,-8,8,6,"none",'stroke="#9f3a35" stroke-width="2"'),k);
 const print=(x,y,k=1,n=5)=>at(x,y,rect(-53,-38,106,76,"#ddd1b7",'stroke="#57473e" stroke-width="2"')+rect(-47,-32,94,59,"#787671")+
   (n?path("M-46 4l38-26 22 15 11-8 22 16v25h-93Z","#494953")+
    seq(n,i=>at((i-(n-1)/2)*21,3+i%2*4,ell(0,0,6,7,"#292932")+path("M-8 20Q-10 8 0 8T8 20Z",i%2?"#9c8f7d":"#37363a"))):
    path("M-44-28H45L20-3H-20Z","#484550")+path("M-13-24h35L11-8h-34Z",ivory)+stroke("M2-23l-7 13m-15 6v29M20-3v29","#363641",2)),k);
 const pen=(x,y)=>at(x,y,stroke("M-35 12L39-9",ink,6)+stroke("M-35 11L32-8","#ac7e51",3)+path("M-45 15l11-7 2 7Z",brass));
 const notice=(x,y,k=1)=>at(x,y,rect(-41,-51,82,102,ivory,'stroke="#533941" stroke-width="2"')+rect(-32,-42,64,8,rose)+seq(7,i=>stroke(`M-30 ${i*8-23}h${[57,43,52][i%3]}`,"#725455"))+stroke("M-3 37q7-12 6-5t12-2l8 3 10-2",slate),k);
 const crate=(x,y,k=1)=>at(x,y,shade(0,0,70)+rect(-60,-56,120,56,"#71544a",'stroke="#28202a" stroke-width="3"')+seq(3,i=>stroke(`M-56 ${-48+i*16}h112`,"#aa7e5c",10))+stroke("M-52-4l104-48M-54-54v51M54-54v51","#ac7f59",8),k);
 const blankets=(x,y)=>at(x,y,shade(1,0,63)+seq(3,i=>rect(-53+i*4,-17-i*18,104,18,["#996066","#c59871","#526a69"][i],'rx="8" stroke="#26202c" stroke-width="2"')+stroke(`M${-29+i*4} ${-14-i*18}v11m7-11v11`,ivory)));
 const chair=(x,y,k=1)=>at(x,y,shade(0,0,35)+stroke("M-25 0l4-97h42l4 97M-21-59h42m-30-33v33m18-33v33","#432d2d",8)+stroke("M-21-95h42m-42 34h42","#cf9764",3)+rect(-29,-43,58,9,"#aa7555",'rx="2" stroke="#35252e" stroke-width="2"'),k);
 const gloves=(x,y,k=1,c="#d6c6a7")=>at(x,y,path("M-21 0l-7-30q2-7 8-4l8 12-4-33q2-6 7-1l4 21v-31q2-8 8-2l2 31 5-26q3-6 7-1l-3 32 7-19q4-4 7 1l-10 44-1 7Z",c,ink,2)+stroke("M-12-15l14 2 10-4m-24 8 16 1","#825943"),k);
 const laidGlove=(x,y,k,angle,c)=>at(x,y,shade(29,4,40)+
    '<g transform="scale(1 .56) rotate('+angle+')">'+gloves(0,0,1,c)+'</g>',k);
 const apple=(x,y,c)=>at(x,y,'<g data-feature="apple">'+shade(0,10,15)+
   path("M0-10C16-18 20-1 10 10Q5 14 0 11Q-9 15-13 3Q-19-14 0-10Z",c,"#522c38",2)+
   stroke("M0-7l3-11","#493038",2.8)+path("M1-12Q-13-11-10-20Q-2-20 1-12Z","#78753d",ink,1)+
   stroke("M-9-4l2-2","#ebba7f",2)+'</g>');
 const pear=(x,y)=>at(x,y,shade(0,0,19)+path("M-6-31Q0-39 6-31C7-15 20-20 16-8Q14 3 0 1T-17-9C-16-20-7-15-6-31Z","#b6974e",ink,2)+stroke("M-1-33l3-10","#523d34",4)+path("M2-40Q14-53 21-39Q11-33 2-40","#7b8956"));
 const latch=()=>at(463,124,rect(-9,-14,18,39,"#593824",'rx="4" stroke="#211e27" stroke-width="2"')+
   ell(0,0,7,7,brass)+stroke("M0 0l-32-4",brass,7)+stroke("M-2-2l-29-4",ivory,1.6)+
   ell(0,12,3,3,ink)+stroke("M0 12v6",ink,3));
 const foldedCloth=(x,y)=>at(x,y,shade(0,6,65)+glow(0,0,137,39)+
   path("M-66 5L-13-17 57-13 70 8-20 15Z",ivory,ink,2)+stroke("M-51 6l38-16 60 2M-2 12l53-7",rose,1.3)+keyring(1,-2,1.12));
 const stamped=()=>at(559,136,rect(-37,8,74,16,"#5d3850",'rx="3" stroke="#322539" stroke-width="2"')+path("M-17 13H17L6-14Q23-33 0-37T-6-14Z","#7b4833",ink,2)+stroke("M-19 9h38","#b78d69",4));
 const desk=(objects,x=367,y=207,w=253)=>board(x,y,w)+objects;
 const still=(key,svg)=>`<g data-detail="${esc(key)}">${svg}</g>`;
 const draw=()=>{
  switch(key){
  case "road":return stroke("M345 178l-2 8m8-8-2 8m8-8-2 8m8-8-2 8",ivory);
  case "street":return crate(571,230,.55)+at(688,212,rect(-24,-26,48,46,"#172633",'stroke="#a97c51" stroke-width="4"')+stroke("M-16-17h32m-27 8h22m-25 10h28m-25 8h23",ivory,1.6));
  case "inn":return stroke("M704 43L745 16 786 43",ink,2.5)+ell(745,16,3,3,brass)+
    rect(692,39,102,76,paintRef("timber"),'stroke="#211827" stroke-width="3"')+print(743,77,.85,4)+
    cup(538,166)+ell(407,159,31,6,"#909262")+seq(4,i=>stroke(`M${393+i*8} 149q-10-16 2-32`,ivory,1.3,'opacity=".45"'));
  case "repair":return cassette(459,118)+at(647,155,shade(1,9,31)+ell(0,0,24,9,"#905238")+rect(-22,-23,44,23,"#bf693f")+seq(7,i=>stroke(`M-21 ${i*3-22}q22 7 42 0`,"#ea9a59",1.3))+ell(0,-23,24,6,"#dfa664")+ell(0,-23,9,3,ink)+stroke("M20-5Q36 15 74 7t15 4","#54322e",3.8)+stroke("M20-5Q36 15 74 7t15 4","#fba565",1.7));
  case "house":return stroke("M392 32v125m0-39h15m-15-17h21m-21-19h13m-13-18h24",brass,3)+path("M345 75l31-7 4 48-35 6Z",ivory,ink,2)+stroke("M346 93l30-24","#856a4c")+
   at(611,117,path("M-15 13L-13-5H12L15 13Z","#614448")+path("M-19 0v-8q11-17 31-5l7 11H-19Z",slate,ink,2)+
     stroke("M-25-1H12",ink,5)+stroke("M-16-8q15-11 25-4","#8d8274",1.2)+stroke("M-10 6h3m9 0h2",ivory)+
     stroke("M-31 13H27",ink,3));
  case "letter":return envelope(456,155)+notice(562,116,.96)+keyring(637,160);
  case "morning":return ell(422,157,24,12,"#cf985c")+ell(455,158,20,11,"#e5b776")+keyring(535,153,.87)+keyring(551,173,.87);
  case "shopfront":return seq(3,i=>jar(580+41*i,153,.9,[rose,"#695734","#a16b38"][i]))+keyring(590,170,.8);
  case "square":return stroke("M435 72v159","#56403c",11)+notice(435,126,.85)+rect(410,104,47,26,"#c99073")+ell(431,113,6,7,ink)+path("M419 130q13-19 25 0",ink)+map(535,216,.85);
  case "archive":return tin(415,158,.91)+book(544,141)+laidGlove(654,151,.93,78)+laidGlove(646,159,1,101);
  case "church":return seq(14,i=>bag(358+i%7*40+Math.floor(i/7)*12,198+Math.floor(i/7)*22+i%2*3,1));
  case "ferry":return at(379,181,rect(-51,-37,118,74,"#584332",'stroke="#2c2331" stroke-width="3"')+stroke("M-43 5H56m-86-19h5m11-8h7m19 4h6m18 4h6m-42 30h9v7H0Z",ivory,3)+stroke("M-48-28h97M-48 27h64","#91715c",1.5));
  case "return1":return print(440,145,.65,1)+cup(506,163,.83)+cup(603,164,1.1)+rect(533,150,30,13,ivory,'transform="rotate(-10 533 150)"');
  case "lastBus":return book(560,151)+stamped();
  case "missedBus":return map(523,157)+pen(583,161);
  case "mapExit":return map(495,157,.94)+envelope(615,155)+cup(589,147,.7);
  case "cafe":return envelope(572,157)+at(478,146,rect(-42,-16,84,32,"#70424a",'rx="3" stroke="#674534" stroke-width="2"')+stroke("M-32-14v28m64-28v28",ivory,1.6)+text(0,5,"11:10",14));
  case "shopday":return notice(595,106,.96)+bag(665,150,1.32)+tin(712,154,.68);
  case "valevisit":return radio(624,113,.79)+jar(571,153)+pen(606,161);
  case "challenge":return latch()+jar(623,155,1.3)+bag(682,149,1.47);
  case "tomsearch":return crate(438,239,1.2)+print(438,183,1.17)+bag(549,217,1.42);
  case "supper":return cassette(601,119)+apple(446,157,rose)+apple(474,155,"#c17c48")+apple(460,167,"#ad5141")+apple(525,161,rose);
  case "lightBill":return '<g data-feature="kitchen-phone">'+phone(425,168,1.18)+'</g>'+
    '<g data-feature="candle-account">'+book(570,149)+
    seq(4,i=>stroke(`M506 ${155+i*4}l41 -3m28 1 46 7`,"#83614b",1.5))+
    path("M496 166q-9-1-2-13 10 11 2 13",rose)+
    path("M601 152l49-4 8 31-49 7Z","#8cb7c4",ink,1.6)+
    stroke("M622 158l24-4m-22 9 19-3m-16 9 17-3m-18 9 23-4","#344353",1.8)+
    stroke("M615 176l-2-10",ivory,7)+path("M613 164q-6-1-2-9 6 6 2 9",rose)+'</g>';
  case "tape":return cassette(546,116)+stroke("M569 137c11 30-32 28-47 9s-54 15-5 23 75-14 57-29","#362733",3);
  case "knock":return at(565,217,shade(-3,0,19)+path("M-9-84L17-6-9 0Z","#8d425c",ink,2)+stroke("M-9-87v-20q-10-15-16 1",brass,4)+stroke("M-9-74L6-4","#d18b79"));
  case "landing":return at(525,102,
   path("M0 123V28L14 0h210l26 28v95Z","#53505b",ink,4)+stoneArch(96,22,121,96)+
   rect(104,46,99,68,"#302a37")+seq(7,i=>rect(108+i*14,44,3,70,"#a18c7c"))+
   path("M104 84h99","none","#a18c7c",3)+
   path("M0 123h105l-37 25H0Z","#77727a",ink,2)+seq(5,i=>path(`M${7+i*13} ${127+i*3}h47`,"none","#a1958a",1.3))+
   stroke("M154 14V32M151 13H41V26",ink,2)+path("M145 37l8-10h4l8 10Z",brass,ink,1.5)+ell(155,39,2,2,brass))+
    at(566,130,ell(0,0,11,11,"#574849",'stroke="#221f2a" stroke-width="3"')+stroke("M-8-4L7 6H16",brass,3))+
    path("M630 223H767L735 246H597Z","#615559",ink,2)+shade(707,233,19)+lantern(707,220);
  case "culvert":return coatRack();

  case "witness":return ell(488,159,55,11,"#e8d5b9",'stroke="#826760" stroke-width="3"')+ell(488,159,40,7,"#c4b49b")+path("M563 148l41 17-32 12Z",ivory)+ell(572,157,3,2,rose)+phone(656,167,.81);
  case "ada":return notice(528,159,.56)+path("M399 175q11 18 39 7l-10 21-31-7Z","#caad8a",ink,1.5);
  case "lenore":return book(650,143)+tin(462,150,.82)+keyring(511,160)+keyring(505,143,.8);
  case "ledger":return book(552,147)+envelope(426,151)+rect(630,155,25,12,rose)+seq(4,i=>stroke(`M492 ${151+i*5}l39 2m22 0 47 3`,"#75544d",1.3));
  case "lockdown":return seq(6,i=>stroke(`M${490+i*32} 15v107`,ink,2,'opacity=".5"'))+phone(559,156)+keyring(635,156);
  case "gatehouse":return wicket(true)+hoist(true)+gateCrew();
  case "refuge":return desk(map(490,203)+blankets(399,199));
  case "workTin":return sewingCounter(false)+'<g data-feature="receipt">'+
    path("M662 149l89 8-18 20-95-7Z",ivory,ink,2)+stroke("M667 155l35 3m-41 2 25 2m5 6 39 3","#76504c",1.7)+
    at(744,159,pen(0,0),.72)+'</g>';
  case "pinprick":return sewingCounter(true)+thread();
  case "nightwork":return desk(radio(409,150)+phone(554,206,1.15));
  case "mill":return van(390,137,1.1);
  case "human":return bag(819,185,1.73)+envelope(780,194);
  case "vigil":return desk(radio(369,143,1.17)+papers(531,202)+pen(526,208));
  case "offer":return desk(path("M388 190l113-14 88 24-115 27Z",ivory,ink,2)+keyring(488,196,1.49));
  case "consent":return crate(477,231,1.28)+clock(477,127,1.04);
  case "embrace":return desk(ration(455,204,1.25)+keyring(529,204,1.03));
  case "underwell":return stroke("M447 163Q413 79 474-10",ink,4)+desk(phone(435,204,.94,slate)+phone(557,204,1.08));
  case "underterms":return desk(phone(579,204)+tin(421,204)+keyring(463,205)+coin(508,199));
  case "underwake":return desk(ration(553,204)+at(447,177,stroke("M-24-22q-2-70 45 0",ink,7)+path("M-25-20h47L41-34 53-32 30 4 25 26H-29Z","#888b82",ink,3)+stroke("M-25-20h47m-28-8h12","#c5ac8c",6)+stroke("M-15 3l-4 13",ivory)));
  case "trap":return house(327,139,117,79,"#53454b",false)+lantern(454,203)+lantern(382,166);
  case "trapwake":return house(327,139,117,79,"#433c44",false)+van(477,164,.79)+at(358,217,blankets(0,0),.66);
  case "counterplan":return envelope(629,160)+notice(571,116,.83)+pen(545,167);
  case "plan":return van(586,143,.98)+desk(map(484,201)+keyring(418,203,.7)+coin(512,192,.68));
  case "porches":return at(456,222,shade(0,0,25)+path("M-20-39H20L14 0H-14Z","#75655a",ink,3)+stroke("M0-36l-6-62m4 29 26-17m-29 9-15-7","#7d6340",4)+seq(5,i=>ell(-21+i*12,-88-(i%3)*9,15,9,i%2?"#647054":"#4c5c47")));
  case "press":return seq(3,i=>bag(469+i*58,159,1.47))+pen(564,169);
  case "bridge":return stroke("M343 186l32-2",ivory,2)+shade(342,172,17)+lantern(342,159);
  case "cross":return van(585,145,.99)+desk(phone(438,207,1.14,"#44659b")+notice(533,168,.87));
  case "public":return desk(thermos(553,206)+papers(416,201)+pen(433,200));
  case "court":return desk(book(484,183)+seal(518,202)+keyring(581,195,.74));
  case "escape":return shoreLight(722,159,.66)+van(314,141,1.01)+cattleGate();
  case "firstDusk":return bag(587,148,1.72)+bag(681,151,1.35)+ration(627,157,.83);
  case "hungerAid":return cup(565,158)+coin(435,163,1.18)+keyring(507,171,.75);
  case "nightHunt":return stroke("M343 218v-92h258v92m-247-90v45h238v-45M372 200h192m-166 0v18m143-18v18","#453643",8)+stroke("M351 123h250m-228 73h188","#c09270",4);
  case "ration":return bag(445,152,1.52)+ration(643,161);
  case "haven":return desk(print(485,168,1.07,3)+keyring(549,199)+keyring(560,211));
  case "mirror":return at(463,163,rect(-47,-75,94,151,"#58483c",'stroke="#ad825c" stroke-width="7"')+stroke("M-23-13q0-31 24-33t21 46Q20 31 1 31T-23-13M-15-6h7m14 0h8M-8 13q7 6 17 0M-5 1h8m10 4 4 3 2-7","#9bc5da",3));
  case "chair":return chair(460,239,1.14);
  case "parcel":return crate(490,234,1.04)+envelope(497,180)+seal(503,181);
  case "caller":return at(535,145,stroke("M0-33v13",brass,3)+ell(0,5,5,5,brass)+path("M-16 3Q-9 0-10-10Q0-31 11-10Q11 1 16 3Z",brass,ink,2))+desk(envelope(442,201)+seal(436,204)+papers(562,203));
  case "darkCourt":return desk(notice(459,162,.87)+notice(540,166,.78)+pen(505,210));
  case "darkNetwork":return seq(4,i=>chair(394+i*66,226,.86));
  case "nightFinish":return seq(5,i=>coin(569+i*15,162-i%2*7,.75))+keyring(678,150,1.16);
  case "trace":return desk(print(420,163,1,1)+print(545,153,1.34,1));
  case "hunterLetter":return print(432,126,.77,2)+thermos(679,157)+envelope(589,155);
  case "hunterDepot":return desk(
    '<g data-feature="desk-lamp">'+shade(576,207,36)+ell(576,204,27,6,"#3c5251",'stroke="#261f2d" stroke-width="3"')+
    stroke("M576 202L585 126 546 113 535 127",ink,9)+stroke("M575 201L584 126 545 113 534 127",brass,3)+
    ell(585,126,6,6,"#b98548",'stroke="#211a26" stroke-width="3"')+
    level(.41,path("M513 133L393 212H558L541 147Z",paintRef("beam")))+glow(491,174,110,76)+
    path("M508 131Q516 127 526 117L544 125 547 151Z","#3e6060",ink,3)+
    stroke("M509 132L547 151",brass,3)+ell(527,143,6,4,ivory)+'</g>'+book(465,185)+pen(556,208));
  case "hunterInn":return cup(484,156,1.42)+keyring(556,165)+phone(631,162,.8);
  case "phone":return phone(588,157,1.35)+stroke("M523 113l-12-14m24 3-4-15m95 19 14-16m-5 27 20-9",ivory,3);
  case "hunterDawn":return seq(3,i=>bag(554+38*i,151,1.09))+seq(2,i=>bottle(681+32*i,160,.91));
  case "warCouncil":return desk(map(479,199)+seal(439,193)+seal(519,201)+pen(559,207));
  case "warPrep":return print(585,118,.94,0)+seq(3,i=>bottle(652+i*25,160,.65,"#9ab1a9"));
  case "prep:security":return phone(696,163);
  case "prep:ghouls":return seq(3,i=>cup(548+i*65,159,.89))+bottle(704,152,.5,rose);
  case "prep:szlachta":return print(657,112,1.12,0)+phone(559,159);
  case "prep:allies":return phone(696,163);
  case "prep:volunteers":return rect(488,42,165,68,"#293632",'stroke="#86604a" stroke-width="5"')+seq(4,i=>stroke(`M501 ${i*14+55}h64m18 0h32`,ivory,2))+phone(586,163);
  case "warDeployment":return chair(461,241,1.16)+blankets(461,192)+chair(585,239,1.04)+at(586,196,papers(0,0),.58);
  case "dose":return bottle(600,158,1.19,"#9eb1a8")+envelope(654,152)+pen(623,162);
  case "skylight":return crate(649,164,1.06)+print(643,116,.91,0)+keyring(567,161);
  case "sisters":return crate(667,161)+at(540,155,shade(21,6,32)+path("M0-19h17l10 13q18 4 13 13H0Z","#68453f",ink,3)+stroke("M1 3h39",brass)+stroke("M15-12l6-3m-4 7 7-3",ivory,2));
  case "rescue":return shade(457,232,44)+keyring(457,230,1.27);
  case "shutter":return glow(736,132,47,42)+stroke("M736 122q12 19 0 32-12-13 0-32",ivory,3);
  case "warAfter":return book(619,142)+pen(576,158)+keyring(715,155,.8);
  case "closing":return book(592,140)+pen(608,164);
  case "homecoming":return cup(557,156)+cup(648,152)+bottle(698,151,.86);
  case "lastCall":return phone(564,162)+bottle(663,155);
  case "finalDeath":return foldedCloth(498,217);
  case "lostSelf":return phone(586,157,1.21)+rect(524,62,118,30,rose,'stroke="#caad81" stroke-width="2"')+text(583,82,"CLOSED",14);
  case "depart":return at(402,123,bus(0,0,"COUNTY"),.52);
  case "nightShift":return seq(3,i=>chair(410+i*64,241-i,1.02));
  case "exchange":return desk(phone(419,207,.91)+phone(530,207,.91)+phone(641,207,.91),347,208,337);
  case "tenants":return seq(4,i=>keyring(568+65*(i%2),142+Math.floor(i/2)*22,.98))+envelope(714,153);
  case "warWatch":return thermos(611,154)+notice(665,111,.89);
  case "rebuild":return latch()+keyring(573,163)+tin(669,159);
  case "daylight":return path("M563 119h82v17h-82Z",ivory,ink,2)+stroke("M568 122h72m-72 4h26m6 0h39m-71 5h71","#8b6e5d")+
    stroke("M424 117H655",ink,5)+stroke("M425 115H655","#c49467",2)+cup(537,167);
  case "truce":return wicket(false)+hoist(false)+notice(428,132,.93)+seal(443,151)+rect(418,80,20,11,brass)+shade(517,214,20)+lantern(517,202);
  case "shelter":return van(514,123,.55)+at(343,187,pear(0,0),.8);
  case "keep":return seq(3,i=>papers(467+47*i,151+7*i))+tin(636,159,1.12);
  case "lostVan":return stroke("M301 49Q484 109 726 46","#bda688",3)+seq(4,i=>notice(382+81*i,[100,111,110,101][i],.73))+phone(583,161);
  case "debt":return desk(book(478,171)+envelope(561,198)+seal(559,197));
  case "scar":return van(680,153,.68)+shoreLight(548,235,1.25);
  case "bread:0":return seq(3,i=>bag(390+i*51,198,1.34))+at(569,178,lit(0,0),1.15);
  case "bread:1":return at(279,225,shade(-2,1,51)+path("M-42 0v-27l16-8h67v27L29 0Z","#99644f",ink,2)+stroke("M-42-26h71L41-34M29-26v26","#c9966e")+text(-7,-7,"11",20));
  case "bread:2":return seq(12,i=>envelope(422+44*(i%5)+9*Math.floor(i/5),142+14*Math.floor(i/5)));
  case "bread:3":return board(543,147,169)+seq(3,i=>bag(570+i*48,145,1.28));
  case "radio:0":return radio(440,100,1.1)+stroke("M442 101h91l4 50",rose,4);
  case "radio:1":return radio(414,136,.65);
  case "radio:2":return desk(envelope(440,197)+envelope(535,204)+lantern(577,189));
  case "radio:3":return papers(430,157)+radio(571,105,1.07)+pen(452,156);
  case "archive:0":return chair(415,243,1.09)+chair(500,243,1.09)+papers(617,152);
  case "archive:1":return crate(422,230,1.13)+print(422,170,.91,3);
  case "archive:2":return seq(5,i=>cup(380+i*65,153+i%2*17,.87))+papers(583,170);
  case "archive:3":return crate(699,155,.81)+map(559,150,.9)+pen(568,157);
  case "winter:0":return at(409,111,rect(-8,-11,16,157,"#ae8255",'stroke="#40281e" stroke-width="2"')+seq(17,i=>stroke(`M-8 ${i*9-6}h${i%4?6:14}`,ivory)));
  case "winter:1":return crate(491,191)+stroke("M380 174l167 36h66m-92-3-18 30","#ae8862",7)+ell(422,221,22,22,ink,'stroke="#8a6e61" stroke-width="4"')+ell(422,221,6,6,brass);
  case "winter:2":return desk(book(495,184)+pen(514,205));
  case "winter:3":return seq(24,i=>stroke(`M${500+i*6} ${42+(i*37)%74}l-5 15`,"#dfc69f",1))+book(598,142)+keyring(593,155);
  case "deposit:0":return notice(593,109,1.1)+seal(617,143);
  case "deposit:1":return book(522,162)+cup(549,170)+cup(659,177);
  case "deposit:2":return clock(456,85,1.28)+print(554,122,.92,1)+seq(3,i=>notice(629+i*28,141,.4));
  case "deposit:3":return at(402,86,rect(-84,0,167,143,"#442e31",'stroke="#261e27" stroke-width="4"')+rect(-93,3,185,9,"#9d7150")+rect(-94,69,188,13,"#976345")+stroke("M-76 21H76V57H-76ZM-20 29h40",brass,2)+seq(2,i=>ell(i*18-9,136,8,3,brass)));
  case "deposit:4":return stroke("M410 168V32m-29 144q29-25 57 0M389 42q18 37 41 0","#956b4a",6)+envelope(620,182)+seal(619,184);
  case "deposit:5":return stroke("M402 172v-105h49",ink,6)+lamp(451,96,29)+ell(454,167,67,8,"#d7ad73",'opacity=".33"');
  case "deposit:6":return seq(3,i=>at(423+i*54,233-i*8,path("M-23 0l5-18h36l5 18Z","#97745f",ink,2)+ell(0,-17,18,7,"#50454a",'stroke="#c19d76" stroke-width="2"')));
  case "deposit:7":return board(364,184,180)+seq(2,i=>lit(390+i*80,158)+at(419+i*80,167,lit(0,0),.65));
  case "deposit:8":return envelope(622,157)+notice(458,111,.95)+clock(734,51,.81);
  case "deposit:9":return desk(papers(555,198)+laidGlove(408,197,1.14,97,"#b47c57"));
  case "deposit:10":return shade(422,172,86)+coffin(419,147)+shade(340,172,17)+lantern(340,159);
  case "deposit:11":return coffin(634,159)+book(478,173);
  case "deposit:12":return seq(3,i=>notice(438+i*68,146,.75))+book(703,172);
  case "deposit:13":return book(612,143)+seq(4,i=>coin(538+i*14,167,.68));
  case "town:shop":return book(616,144)+seq(4,i=>coin(662+11*i,157,.65));
  case "town:inventory":return seq(4,i=>jar(566+i*42,152,.9,[rose,"#72613f","#ad734e","#5c6342"][i]));
  default:return "";
  }
 };
 const drawing=draw();
 return drawing?still(key,drawing):"";
}
function backdrop(place,light,key,time){
 artId++;
 const t=!time.up&&light==="dawn"?palette.predawn:!time.up&&light==="dusk"?palette.twilight:palette[light];
 const exterior=outdoors.has(place);
 const frame=exterior?outside(place,t,key):inside(place,t,key);
 const foreground=exterior?fringe(place,t,key):roomLight(place,t);
 return `<svg class="scene-landscape" viewBox="0 0 1200 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
 ${inks(light,t)}${rect(0,0,1200,260,paintRef(exterior?"sky":"wall"))}
 ${frame}${foreground}${sceneDetails(key)}
 ${rect(0,0,1200,260,paintRef("grain"))}
 ${rect(0,0,1200,260,paintRef("shade"))}
 </svg>`;
}
/* Original ink portraits. Each figure keeps their own silhouette and colours. */
const cast={
 clerk:["Council clerk","#ba8164","#502c27","#8a5d4f","bun","",.96],
 kit:["Kit","#bb896b","#463332","#565867","short","stubble",1.04],
 emil:["Emil","#b39585","#4a3d3b","#574642","short","lines",1.1],
 driver:["Bus driver","#bd8b71","#382f38","#455d6b","cap","stubble",.96],
 lewis:["Lewis","#bb8d7b","#66595d","#5a7063","recede","glasses",1.08],
 mara:["Mara","#ba846f","#302833","#695267","waves","",.94],
 nell:["Nell","#c99580","#6b4744","#764b53","bob","",1.1],
 lenore:["Lenore","#d4ab96","#3c2a38","#70384f","sweep","",.89],
 owen:["Owen","#b98b78","#b2a1a0","#566474","recede","glasses",.95],
 colm:["Colm","#c79b87","#c6aca0","#464e60","short","beard",1.04],
 ada:["Ada","#c8977b","#b6a19d","#6c6654","bun","lines",.99],
 vale:["Elias Vale","#c2aa9c","#4f4656","#555967","sweep","",.94],
 june:["June","#925e50","#2d2632","#5c5876","curls","",.94],
 miriam:["Miriam","#a96f58","#48323e","#8c6558","scarf","",1.01],
 ruth:["Ruth","#89988c","#33463a","#57604d","recede","lines",.82],
 investigator:["County investigator","#af7861","#3b3647","#4d6671","bob","glasses",.89],
 officer:["Prince’s officer","#c29b8c","#57414c","#484053","short","",.86],
 elsie:["Elsie","#a77054","#544047","#795448","scarf","lines",1.08],
 beth:["Beth","#bd8766","#4e3233","#596a73","waves","",.89],
 vittoria:["Vittoria","#c99a7e","#332934","#686461","bob","",.91],
 wen:["Wen","#dfae91","#44333d","#64516f","short","glasses",.89],
 iona:["Iona","#b7836b","#5e3749","#6d516f","waves","",.88],
 beatrice:["Beatrice","#8e5e52","#353039","#4f5c69","bun","",1.03],
 safiya:["Safiya","#a56b51","#332935","#555875","sweep","",.88],
 rook:["Rook","#a77768","#55434d","#597063","curls","",1.03],
 hester:["Hester","#755044","#2a2431","#855659","curls","",1.08],
 anca:["Anca","#cca391","#8f6969","#554b65","long","",.88],
 isidore:["Isidore","#b19d95","#a69c9b","#4d4855","recede","lines",.9]
};
const portrait=(id,alias)=>BellwickPortrait(id,alias,cast[id]);
// Aliases are what the returning character can tell before learning a name.
const undisclosed={
 kit:"Company foreman",emil:"Anca’s companion",
 lewis:"Council worker",mara:"Radio repairer",nell:"Innkeeper",lenore:"Woman with umbrella",
 owen:"Archive volunteer",colm:"Church caretaker",vale:"Man in the grey coat",june:"Woman at the table",
 miriam:"Woman in a painter’s smock",ruth:"Woman in a water-board coat",elsie:"Market stallholder",beth:"Woman with the letters",
 vittoria:"Woman behind the counter",wen:"Person winding the clock",iona:"Woman at the piano",
 beatrice:"Bank visitor",safiya:"Woman on the parapet",rook:"Woman by the road",
 hester:"Candle keeper",anca:"Woman with the glove",isidore:"Man in the coffin"
};
const leadIntroductions={
 bread:[["colm"],["lewis","beth"],["nell","beth"],[]],
 radio:[["mara"],["lewis"],["lenore"],[]],
 archive:[["owen"],["elsie"],["nell","june"],[]],
 winter:[["lewis"],["elsie"],["lenore"],[]],
 deposit:[[],["vittoria"],["wen"],["iona"],["beatrice"],["safiya","rook"],[],["hester"],["anca"],["anca"],[],["isidore"],[],[]]
};
function portraitLabel(id,key,known){
 if(id==="stranger")return known.has("lenore")?cast.lenore[0]:key==="inn"?"Woman in the snug":"Woman with umbrella";
 if(!known.has(id)){
  if(key==="warCouncil"&&id==="beatrice")return "The Prince";
  if(key==="warPrep"&&id==="anca")return "Emil’s sponsor";
  if(key==="valevisit"&&id==="vale")return "Evening visitor";
  if(key==="refuge"&&id==="miriam")return "Woman at the mill";
 }
 return known.has(id)?cast[id]?.[0]:undisclosed[id]||cast[id]?.[0];
}
function namesFromLeads(seen){
 return Object.entries(leadIntroductions).flatMap(([id,steps])=>steps.flatMap((names,i)=>seen?.[id]?.[i]===true?names:[]));
}
const townCast={market:"elsie",inn:"nell",bridge:"lewis",repair:"mara",church:"colm",archive:"owen",mill:"lenore"};
function figure(place,time,people,compact,key,known,warm=false) {
 const light=warm&&time.light==="night"?"warm":time.light;
 if(!placeNames[place])place="street";
 const identified=people.map(id=>[id==="stranger"?"lenore":id,portraitLabel(id,key,known)]).filter(([id,label])=>cast[id]&&label);
 const faces=identified.map(([id,label])=>portrait(id,label)).join("");
 const visibleNames=identified.map(([,label])=>label);
 const label=key==="gatehouse"?"The service gate. One worker wedges a boot in the small door while another untwists the pulley chain.":
   key==="lightBill"?"Ada’s kitchen. The telephone stands beside her open ledger and a blue candle slip.":
   key==="workTin"?"Ada’s shop. A green sewing tin with a brass lid sits between the extension phone and a delivery form.":
   key==="pinprick"?"Ada’s shop. A pin sticks out from under the brass lid. A spool of red thread rests on the tea towel.":
   place==="road"?"County Road 6: a bus stops before a stone bridge over the reservoir; valley slopes cradle the distant village":placeNames[place];
 return `<figure class="scene-art${compact?" scene-art-inline":""}" data-place="${place}" data-light="${light}" data-sun="${time.up?"up":"down"}" role="img" aria-label="${esc(label+(visibleNames.length?" · "+visibleNames.join(", "):""))}">${backdrop(place,light,key,time)}
 <figcaption class="scene-art-label">${esc(placeNames[place])}</figcaption>
 ${faces?`<div class="scene-portraits" aria-hidden="true">${faces}</div>`:""}</figure>`;
}
function paint(el,key,figureMarkup){
 if(el.dataset.artKey===key)return;
 el.innerHTML=figureMarkup();
 el.dataset.artKey=key;
}
return {
 scenes,endings,leads,placeNames,cast,portraitLabel,namesFromLeads,
 story(el,node,ending,beat,known=new Set(["ada"]),phase=null,s=null){
  const [key,place,tone,...people]=storyFrame(node,ending,beat,phase,s);
  const time=BellwickSun.story(s||{node,ending});
  const cache=[key,place,tone,time.light,time.up,people.join(","),[...known].sort().join(",")].join(":");
  paint(el,cache,()=>figure(place,time,people,false,key,known,tone==="warm"));
 },
 town(el,mode,location,time,known=new Set(["ada"])){
  const place=(mode==="shop"||mode==="inventory"?"shop":location)||"shop";
  const people=(mode==="town"||mode==="contacts")&&townCast[place]?[townCast[place]]:[];
  const cache=["town",mode,place,time.light,time.up,[...known].sort().join(",")].join(":");
  paint(el,cache,()=>figure(place,time,people,false,"town:"+mode,known));
 },
 lead(id,index,place,known=new Set(["ada"]),time=BellwickSun.lead(id,index)){
  return figure(place,time,leads[id]?.[index]||[],true,id+":"+index,known);
 }
};
})();
