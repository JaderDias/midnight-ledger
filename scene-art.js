"use strict";

/* Each scene names its location, light, and visible cast. The painted geometry
   is keyed by location so that returning to it feels like returning somewhere. */
const BellwickArt=(()=>{
const scenes={
  start:["road","dusk","driver"],road:["bridge","dusk","lewis"],street:["street","dusk","mara"],
  inn:["inn","warm","nell","stranger"],repair:["repair","warm","mara"],house:["house","warm"],
  letter:["house","night"],morning:["house","day","mara"],square:["market","day","mara","stranger"],
  archive:["archive","day","owen"],church:["church","day","colm"],ferry:["ferry","day","mara"],
  return1:["cafe","day","mara"],cafe:["cafe","day","mara","nell","stranger"],
  supper:["house","warm","nell","lewis","mara"],tape:["house","night","mara"],
  knock:["porch","night","lenore"],landing:["ferry","night"],culvert:["culvert","night"],
  witness:["witness","night","vale","june"],ada:["room","warm","ada"],lenore:["pump","night","lenore"],
  ledger:["pump","warm"],gatehouse:["gate","night","june","ada"],
  mill:["mill","night","miriam","lenore","mara"],human:["shed","warm","mara","june","ada"],
  offer:["mill","night","miriam"],embrace:["cellar","night","miriam"],plan:["warehouse","night","lewis","mara"],
  porches:["ward","night","june"],press:["inn","warm","mara","june","nell"],bridge:["bridge","night","lewis"],
  cross:["warehouse","dawn","vale","lewis"],public:["depot","dawn","investigator","mara","june"],
  court:["court","dawn","officer","lenore","vale"],escape:["bridge","dawn","ada"]
};
const endings={
  daylight:["depot","day"],truce:["gate","dusk","june"],shelter:["bridge","dawn","june","mara","ada"],
  keep:["house","dawn","ada"],debt:["court","night","officer"],scar:["ferry","dawn","june"]
};
const leads={
 bread:[["colm"],["lewis"],["beth"],["beth"]],
 radio:[["mara"],["lewis"],["lenore"],["mara"]],
 archive:[["owen"],["elsie"],["nell"],[]],
 winter:[["lewis"],["elsie"],["lenore"],["ada"]],
 deposit:[[],["vittoria"],["wen"],["iona"],["beatrice"],["safiya","rook"],["rook"],["hester"],
   ["safiya"],["anca"],["rook"],["vittoria","isidore","iona"],["beatrice"],[]]
};
const placeNames={
 road:"County Road 6",bridge:"The causeway",street:"High Street",inn:"The Bream Inn",
 repair:"Bell’s Repair",house:"Ada’s kitchen",market:"Market Square",archive:"Public archive",
 church:"St. Orison’s",ferry:"The lower landing",cafe:"The square café",porch:"Ada’s back step",
 culvert:"Under the causeway",witness:"The room beneath the water",room:"The room with the window",
 pump:"The pump office",gate:"The service gate",mill:"The old mill",shed:"The dry shed",
 cellar:"The mill cellar",warehouse:"The apple warehouse",ward:"The lower ward",
 depot:"County bus depot",court:"The old courthouse",shop:"Ada’s shop",bank:"Bellwick Mutual"
};
const palette={
 dusk:["#30253d","#cf8574","#444155","#272d35","#e9b083"],
 day:["#506674","#b9b7a3","#677b76","#354d49","#e6c887"],
 night:["#10182b","#515976","#30394f","#182537","#d9a971"],
 warm:["#31212b","#985d4d","#59404a","#2c2732","#ffd094"],
 dawn:["#39364f","#df9d84","#57576a","#25333e","#f1b992"]
};
const ink="#151923", pale="#ead3a1";
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
const rect=(x,y,w,h,fill,more="")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${more}/>`;
const path=(d,fill,stroke="none",width=1,more="")=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" ${more}/>`;
const ell=(x,y,rx,ry,c,more="")=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" ${more}/>`;
const text=(x,y,value,size=14)=>`<text x="${x}" y="${y}" fill="${pale}" text-anchor="middle" font-family="Georgia,serif" font-size="${size}" letter-spacing="3">${esc(value)}</text>`;
const at=(x,y,svg,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})">${svg}</g>`;
const windowPane=(x,y,w=37,h=56)=>rect(x-5,y-5,w+10,h+10,ink)+rect(x,y,w,h,"#bc875b")+path(`M${x+w/2} ${y}v${h}m${-w/2} ${-h/2}h${w}`,"none","#513b3d",4)+path(`M${x-6} ${y+h+6}h${w+12}`,"none","#66545a",5);
const house=(x,y,w,h,wall,glow=true)=>at(x,y,rect(0,0,w,h,wall)+
  path(`M-8 7 ${w*.49} ${-h*.53} ${w+8} 7Z`,ink,"#85716e",2)+rect(w*.70,-h*.47,12,h*.58,ink)+
  (glow?windowPane(w*.13,h*.29,w*.18,h*.31)+windowPane(w*.65,h*.29,w*.18,h*.31):"")+
  rect(w*.45,h*.44,w*.16,h*.56,"#262430")+path(`M2 14h${w-4}M4 ${h-10}h${w-8}`,"none","#dec1a0",1,'opacity=".24"'));
const tree=(x,y,k=1)=>at(x,y,path("M-12 0Q-5-26-8-56L-35-89-17-79-5-70 -12-127-2-107 4-73 21-99 31-105 15-76 9-44 13 0Z",ink)+
 ell(-22,-104,33,17,"#192531",'opacity=".8"')+ell(20,-115,39,23,"#24323a",'opacity=".8"')+
 ell(-3,-135,27,19,"#313d42",'opacity=".75"'),k);
const reeds=(x,y,n=14)=>at(x,y,seq(n,i=>path(`M${i*8} 5q-7 -${12+i%5*4} ${i%2?7:-9} -${29+i%7*4}M${i*8} 1l${i%2?-13:12} -${17+i%8}`,"none",ink,2)));
const roadLines=()=>seq(11,i=>path(`M${i*145-180} 260 ${540+i*12} 152`,"none","#ba9e8e",1,'opacity=".22"'));
const water=(c,y=153)=>rect(0,y,1200,260-y,c)+seq(42,i=>{const x=(i*173)%1190,yy=y+5+(i*37)%(254-y);return path(`M${x} ${yy}h${15+i%7*15}`,"none","#d9ae90",i%6===0?2:1,`opacity="${.12+i%4*.055}"`)});
const bus=(x,y,sign)=>at(x,y,path("M0 16Q0 0 20 0H224Q243 0 248 22L256 70H0Z","#4d5a5d",ink,3)+
 rect(3,43,248,14,"#9c6154")+seq(7,i=>rect(12+i*32,12,25,24,"#a29383"))+
 rect(204,45,43,18,"#3d4448")+ell(48,72,17,17,ink)+ell(207,72,17,17,ink)+ell(48,72,7,7,"#777579")+ell(207,72,7,7,"#777579")+
 rect(228,18,24,17,"#dac588")+text(166,60,sign,9));
const stoneArch=(x,y,w,h)=>at(x,y,path(`M0 ${h}V${w*.5}a${w/2} ${w/2} 0 0 1 ${w} 0v${h-w*.5}Z`,"#232834","#97847e",4)+
 path(`M12 ${h}V${w*.5}a${w/2-12} ${w/2-12} 0 0 1 ${w-24} 0v${h-w*.5}`,"none","#5b5158",6)+
 seq(9,i=>{const a=Math.PI*Math.min(1,i/8),cx=w/2+Math.cos(a)*w/2,cy=w/2-Math.sin(a)*w/2;return path(`M${cx} ${cy}l${Math.cos(a)*18} ${-Math.sin(a)*18}`,"none","#a69487",2)}));
const brick=(y=0)=>seq(13,i=>path(`M0 ${y+i*19}h1200M${(i%2)*37} ${y+i*19}v19`,"none","#be9e96",1,'opacity=".16"'))+
 seq(38,i=>path(`M${(i*131)%1200} ${y+(i%13)*19}v18`,"none","#cba49b",1,'opacity=".16"'));
const lamp=(x,y)=>at(x,y,ell(0,11,45,33,"#e8b379",'opacity=".12"')+path("M0-29V0m-16 12h32L8-2H-8Z","#c49568",ink,3)+ell(0,13,6,3,"#f8d7a4"));
const counter=(x,y,w,h,c="#604449")=>at(x,y,path(`M-23 0h${w+46}l-20 15h${-w-6}Z`,"#917067",ink,1)+rect(0,15,w,h,c)+seq(Math.floor(w/54),i=>path(`M${i*54+12} 16v${h-3}`,"none","#ab8a7f",1,'opacity=".34"')));
const shelves=(x,y,w,kind)=>at(x,y,rect(0,0,w,163,"#272632")+seq(3,row=>seq(Math.floor(w/21),i=>{
 const yy=row*49,xx=i*21+5,hh=12+(i*9+row*7)%29,col=["#bc8865","#776f77","#586864","#ad6861","#9e9377"][ (i+row*2)%5 ];
 return kind==="jars"?rect(xx,yy+40-hh/2,15,hh/2,col,'rx="3"')+rect(xx+1,yy+37-hh/2,13,4,"#d4ae7d"):
  rect(xx,yy+42-hh,12+i%3*3,hh,col)+path(`M${xx+2} ${yy+38-hh}h8`,"none",pale,1);
 })+rect(-5,row*49+42,w+10,6,"#826263")));
const radio=(x,y,k=1)=>at(x,y,rect(0,0,85,54,"#654142",'rx="7" stroke="#26202c" stroke-width="3"')+
 rect(8,9,38,33,"#2d282f",'rx="3"')+seq(7,i=>path(`M12 ${13+i*4}h29`,"none","#99836a",1))+
 rect(53,12,22,10,"#bf9c73")+ell(65,35,7,7,"#201e29")+path("M13 0l-29-35","none","#a9a09a",2),k);
const papers=(x,y)=>at(x,y,path("M-64 4-13-17 73 4 22 21Z","#b29b83",ink)+path("M-55-1-8-19 58-5 25 14Z","#e2c399",ink)+
 seq(5,i=>path(`M${-32+i*9} ${-6+i*2}l36 8`,"none","#725659",1)));
const lit=(x,y)=>at(x,y,ell(0,-16,26,20,"#ffc588",'opacity=".15"')+rect(-4,0,8,27,"#d8bc8e")+path("M0 0Q-8-8 2-17 7-6 0 0Z","#ffd99a"));
const stair=()=>seq(10,i=>path(`M${265-i*18} ${157+i*11}h${566+i*36}`,"none","#b69176",3,'opacity=".42"'));
function outside(p,t){
 const [,,hill,ground,light]=t;
 const sky=ell(819,52,68,31,light,'opacity=".13"')+
  ell(819,52,23,22,light,'opacity=".74"')+
  path("M0 132Q144 51 310 126T590 109Q734 78 792 114T1200 81V260H0Z",hill)+
  path("M0 160Q146 97 312 153T578 132Q795 106 923 157T1200 143V260H0Z",ground)+
  seq(10,i=>house(413+i*54,122+(i*9)%21,36,23,i%2?"#555057":"#62555e"));
 if(p==="road")return sky+path("M560 134H634Q558 170 522 187T457 260H148Q243 208 360 178T560 134Z","#514954",ink,3)+
   path("M556 148Q355 197 303 260","none",pale,3,'stroke-dasharray="14 12" opacity=".6"')+
   bus(246,140,"BELLWICK")+tree(133,232,1.3)+tree(1068,220,1.28)+reeds(493,263,18);
 if(p==="bridge"||p==="ferry")return sky+water(ground,148)+(p==="bridge"?
   path("M-10 151H1210V184H-10Z","#726068",ink,3)+seq(11,i=>path(`M${i*116} 187v-36m7 20h109`,"none","#92807a",3))+
   path("M0 184h1200M0 158h1200","none",ink,5)+tree(321,197,1.24)+reeds(54,263,14):
   path("M0 177 328 171 378 260H0Z","#4f4b51")+path("M281 190l284-17 35 14-181 20Z","#80665d",ink,3)+
   at(466,193,path("M-55 0 141 0 113 32H-41Z","#714e4a",ink,4)+path("M-50 7h183","none","#d6ae88",2)+rect(26,-29,55,30,"#5a4d50")+windowPane(36,-23,14,12)+path("M20-30h71","none",ink,4))+
   reeds(680,263,33));
 if(p==="mill")return sky+water(ground,188)+at(343,45,rect(0,53,507,132,"#5e4d59")+path("M-27 56 160 0 517 39 547 67Z",ink,"#756272",3)+
   windowPane(80,87,46,53)+windowPane(262,92,55,48)+rect(170,103,54,93,ink)+
   ell(390,155,60,60,"#27313a",'stroke="#a4826d" stroke-width="9"')+
   seq(12,i=>`<path d="M390 156v-61" stroke="#b48b69" stroke-width="4" transform="rotate(${i*30} 390 156)"/>`)+ell(390,155,9,9,"#b48b69"))+
   reeds(73,260,32);
 if(p==="porch")return sky+at(206,0,rect(0,0,564,230,"#695261")+path("M-17 52h610L545 7H51Z",ink)+
   rect(218,61,133,158,"#29303b")+windowPane(51,80,70,88)+lamp(194,77)+
   path("M174 216h220l60 44H126Z","#635865",ink,3)+seq(3,i=>path(`M${165-i*14} ${225+i*11}h${253+i*28}`,"none","#a88b85",2)))+tree(895,255,1.35);
 if(p==="warehouse"||p==="depot"||p==="court"){
   const label={warehouse:"BELLWICK · APPLE CO-OP",depot:"COUNTY BUS DEPOT",court:"OLD COURTHOUSE"}[p];
   return sky+path("M0 202H1200V260H0Z","#47505a")+at(208,33,rect(0,34,711,135,"#625964")+
   (p==="court"?path("M-26 48 350-19 735 48Z",ink,"#9f8584",2)+seq(7,i=>rect(32+i*103,60,15,105,"#ab928b")):path("M-23 44H737L706 20H13Z",ink))+
   rect(267,59,180,99,ink)+seq(10,i=>path(`M267 ${64+i*9}h180`,"none","#756375",2))+
   windowPane(70,80,67,48)+windowPane(555,80,67,48)+rect(234,20,245,21,"#453c46")+text(356,35,label,12))+
   (p==="depot"?bus(258,167,"COUNTY"):p==="warehouse"?at(413,173,counter(0,10,110,33)):stair());
 }
 const street=sky+rect(0,209,1200,51,"#4d444f")+roadLines()+
   seq(9,i=>house(i*146-33,96+(i*17)%42,126,97-(i*11)%24,["#5b4b55","#68565e","#796069","#504954"][i%4]));
 if(p==="market")return street+seq(3,i=>at(288+i*171,156,path("M0 24 12 0h124l17 24Z","#c58e76",ink,2)+
   seq(5,j=>path(`M${14+j*24} 1h12l${4+j} 23h-14Z`,"#765466"))+
   path("M8 25v55m131-55v55","none",ink,3)+counter(11,55,128,24)));
 if(p==="ward")return street+tree(277,250,1.16)+path("M435 233l65-27h30l-53 33Z","#bc977c","none",1,'opacity=".34"');
 return street+rect(391,167,134,19,"#242b32")+text(458,181,"BELL’S REPAIR",10)+
   rect(596,169,114,19,"#392b39")+text(652,183,"THE BREAM INN",9)+tree(208,256,.84);
}
function inside(p,t){
 const [a,b,,ground,light]=t;
 const room=brick()+path("M0 185H1200V260H0Z",ground)+roadLines()+
   path("M0 184H1200","none",ink,5)+path("M0 0h1200v12H0Z",ink);
 if(p==="culvert"||p==="gate"||p==="cellar")return room+at(342,-31,stoneArch(0,0,391,254))+
   path("M0 260 454 184h217l529 76Z","#4a474e",ink,2)+water("#273643",226)+
   (p==="gate"?at(444,94,seq(9,i=>rect(i*27,0,6,104,"#9b8a80"))+rect(0,35,221,5,"#a79785")):"")+
   lamp(592,97)+path("M193 65v82h92m555-93v101h129","none","#977b70",8,'opacity=".51"');
 if(p==="church")return room+stoneArch(444,-47,244,222)+
   at(515,19,rect(0,0,105,104,"#c49d7d")+path("M0 0l105 104M105 0 0 104M52 0v104M0 53h105","none","#605665",4)+
   path("M52 8 74 52 52 92 31 52Z","#8d657e",ink,3))+
   seq(3,i=>counter(164-i*38,160+i*28,239,17))+seq(3,i=>counter(729+i*35,160+i*28,239,17))+
   counter(494,157,136,35)+lit(519,135)+lit(609,139)+lit(563,142);
 if(p==="archive"||p==="shop")return room+shelves(88,28,292,p==="shop"?"jars":"books")+
   shelves(806,24,314,p==="shop"?"jars":"books")+windowPane(497,35,148,104)+lamp(579,49)+
   counter(376,157,390,93)+papers(589,151)+(p==="shop"?at(460,104,rect(0,48,75,15,ink)+path("M8 48 19 14H60l11 34Z","#5f706d",ink,3)+rect(29,20,26,8,pale)):lit(715,131));
 if(p==="bank")return room+seq(7,i=>at(102+i*147,12,rect(0,0,12,187,"#a38b85")+path("M-12 0h36m-33 12h30m-36 169h45","none",pale,2,'opacity=".48"')))+
   stoneArch(458,-49,250,225)+ell(583,103,71,70,"#53515b",'stroke="#ad8f79" stroke-width="8"')+
   ell(583,103,49,49,"#39434d",'stroke="#89797b" stroke-width="3"')+
   path("M549 104h68m-34-34v68m-24-58 48 48m0-48-48 48","none","#be9e82",4)+
   counter(249,183,673,66)+papers(492,175)+lamp(754,110)+text(584,26,"BELLWICK MUTUAL",13);
 if(p==="repair"||p==="pump")return room+windowPane(486,20,170,96)+shelves(825,25,206,"books")+
   counter(243,156,582,80)+lamp(424,93)+lamp(670,76)+
   (p==="repair"?radio(312,108)+radio(505,94,1.3)+radio(692,117,.75)+
   seq(7,i=>ell(407+i*18,148+i%2*4,5,2,"#d1a98a")):
   at(492,109,path("M-16 0 54-3 81 17 10 24Z","#aa756c",ink,2)+papers(26,3))+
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
 return room+windowPane(...win)+
  (p==="cafe"?seq(4,i=>rect(325+i*102,17,51,13,["#bd827a","#a86b69"][i%2])):
   p==="house"?shelves(767,43,191,"jars"):p==="inn"?shelves(812,44,179,"jars"):"")+
  (p==="witness"?stoneArch(124,-16,160,197):"")+
  lamp(551,84)+counter(246,164,543,81)+
  ell(408,165,33,7,"#bf9f86")+ell(408,163,23,5,"#574353")+papers(530,165)+
  (p==="house"?radio(663,128,.72):p==="inn"?lit(681,134):p==="witness"?lit(688,132):
  at(682,141,rect(0,7,28,18,"#d2b291",'rx="3"')+ell(28,16,7,7,"none",'stroke="#d2b291" stroke-width="3"')));
}
const outdoors=new Set(["road","bridge","street","market","ferry","porch","mill","warehouse","ward","depot","court"]);
let artId=0;
function backdrop(place,light){
 const id=++artId;
 const t=palette[light]||palette.dusk;
 const [a,b]=t;
 return `<svg class="scene-landscape" viewBox="0 0 1200 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
 <defs><linearGradient id="scene-wash-${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
 <pattern id="scene-grain-${id}" x="0" y="0" width="13" height="9" patternUnits="userSpaceOnUse"><path d="M1 2h2m5 4h1m1-5h1M2 8h1" fill="none" stroke="#f8d3ad" stroke-width=".55" opacity=".27"/></pattern></defs>
 ${rect(0,0,1200,260,`url(#scene-wash-${id})`)}
 ${outdoors.has(place)?outside(place,t):inside(place,t)}
 ${rect(0,0,1200,260,`url(#scene-grain-${id})`)}
 </svg>`;
}

/* Original ink portraits. Each figure keeps their own silhouette and colours. */
const cast={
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
 investigator:["Investigator","#af7861","#3b3647","#4d6671","bob","glasses",.89],
 officer:["Court officer","#c29b8c","#57414c","#484053","short","",.86],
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
const hairBack={
 waves:"M17 70Q9 35 26 20 53-5 75 13 99 24 83 64L91 100 13 100Z",
 bob:"M14 76Q10 19 44 14 84 1 84 60L89 87 13 86Z",
 long:"M17 82Q6 23 38 14 84 2 85 48L90 111H10Z",
 bun:"M25 51Q2 14 34 8 43-5 62 4L73 15Q94 31 75 57Z",
 curls:"M13 68Q5 51 15 43 8 25 26 23 21 5 45 11 57 1 68 13 85 6 84 25 99 30 88 47 98 57 86 79L76 93 16 93Z"
};
const hairFront={
 cap:"M18 45Q14 19 47 18 80 10 83 31l-4 9-45-2-9 13Z",
 recede:"M20 53 18 35Q20 19 35 17L31 31l-5 19Zm56-2-3-14-10-12 2-9Q82 22 82 44Z",
 waves:"M16 53Q9 31 29 18 47 1 69 14 86 17 85 39L73 56 74 31Q56 24 46 27 41 41 21 47Z",
 bob:"M18 59Q9 30 30 19 52 4 74 18 86 28 81 60L72 45 67 31 51 34 36 29 24 46Z",
 sweep:"M20 53Q12 30 31 18 57 7 76 18 87 27 81 52L74 43 70 28Q51 49 24 43Z",
 short:"M18 52Q13 24 29 21L31 14 42 17 51 11 57 14 70 13 82 25 80 50 74 43 70 27 62 30 51 25 40 30 30 29 23 46Z",
 bun:"M18 54Q14 25 33 18 54 11 71 20 89 32 78 54L70 30Q54 41 27 37Z",
 curls:"M16 54Q6 43 18 32 17 22 29 23 30 11 44 17 54 7 64 17 79 15 80 28 89 35 83 53L73 41 66 44 59 34 47 39 36 33 26 43Z",
 scarf:"M15 68Q6 32 28 19 55 5 77 19 93 35 86 74L77 90 72 77 78 43Q57 33 44 32L24 42 23 71 30 86 19 92Z",
 long:"M18 59Q7 32 31 17 44 7 53 13 63 9 77 22 89 38 78 57L71 40 52 23Q44 35 26 42Z"
};
function portrait(id,alias){
 const [name,skin,hair,coat,cut,detail,width]=cast[id];
 const style= cut==="cap"?coat:cut==="scarf"?coat:hair;
 const face=`<g transform="translate(${50*(1-width)} 0) scale(${width} 1)">`+(
   ell(25,57,6,10,skin)+ell(75,57,6,10,skin)+
   path("M23 45Q22 25 48 24 75 25 77 45L73 73Q69 85 52 93 37 91 28 76Z",skin,ink,1.4)+
   path("M55 28Q76 28 77 49L72 71Q66 85 52 92L51 84 62 73 58 64 66 56 64 42Z","#6d424a","none",1,'opacity=".36"')+
   path("M29 52q6-5 15 0m13 0q8-5 15 0","none",hair,2.4)+
   path("M30 56q7-4 14 0m13 0q7-4 14 0","none","#46323a",1.6)+
   ell(37,56,2,2,ink)+ell(64,56,2,2,ink)+
   path("M49 55l-4 12 6 2m-11 7q9 3 19-1m-15 5q6 2 11 0","none","#714852",1.5)+
   path(hairFront[cut],style,ink,1)+
   (detail==="glasses"?rect(27,51,20,12,"none",'rx="4" stroke="#352c37" stroke-width="2"')+
     rect(54,51,20,12,"none",'rx="4" stroke="#352c37" stroke-width="2"')+path("M47 54h7","none","#352c37",2):
    detail==="beard"||detail==="stubble"?path("M27 67q8 17 18 15l4-4 6 4q12-1 18-15l-4 15-17 11-17-7Z",hair,"none",1,`opacity="${detail==="beard"?.85:.32}"`):
    detail==="lines"?path("M39 45h19m-28 18 7 3m25-1 7-3m-29 9-4 5m24-6 4 6","none","#704a52",1,'opacity=".58"'):"")+
   (cut==="cap"?path("M23 38q28-6 58 1l8 6q-21 2-41-4Z","#526878",ink,2):""))+"</g>";
 return `<span class="scene-portrait" data-person="${esc(alias||name)}"><svg aria-hidden="true" focusable="false" viewBox="0 0 100 115">
 ${rect(0,0,100,115,"#252331")}${ell(50,56,43,50,"#695261",'opacity=".58"')}
 ${path("M0 96 100 6M2 107 100 19M23 111 100 37","none","#987682",1,'opacity=".25"')}
 ${hairBack[cut]?path(hairBack[cut],hair,ink,1):""}
 ${path("M0 115Q4 95 33 86L46 82H56L70 86Q97 97 100 115Z",coat,ink,2)}
 ${path("M36 77v15l14 12 15-12V77Z",skin,ink,1.2)}
 ${path("M33 87l16 16-8 12H21l8-21Zm33-1-16 17 7 12h21l-7-21Z","#212432","none",1,'opacity=".6"')}
 ${face}</svg><span>${esc(alias||name)}</span></span>`;
}
const townCast={market:"elsie",inn:"nell",bridge:"lewis",repair:"mara",church:"colm",archive:"owen",mill:"lenore"};
function figure(place,light,people=[],compact=false) {
 if(!placeNames[place])place="street";
 const faces=people.map(id=>id==="stranger"?portrait("lenore","Woman with umbrella"):cast[id]?portrait(id,id==="owen"&&place==="archive"&&!compact?"Archive volunteer":""):"").join("");
 const visibleNames=people.map(id=>id==="stranger"?"woman with umbrella":id==="owen"&&place==="archive"&&!compact?"archive volunteer":cast[id]?.[0]).filter(Boolean);
 return `<figure class="scene-art${compact?" scene-art-inline":""}" data-place="${place}" data-light="${light}" role="img" aria-label="${esc(placeNames[place]+(visibleNames.length?" · "+visibleNames.join(", "):""))}">${backdrop(place,light)}
 <figcaption class="scene-art-label">${esc(placeNames[place])}</figcaption>
 ${faces?`<div class="scene-portraits" aria-hidden="true">${faces}</div>`:""}</figure>`;
}
function paint(el,key,figureMarkup){
 if(el.dataset.artKey===key)return;
 el.innerHTML=figureMarkup();
 el.dataset.artKey=key;
}
return {
 scenes,endings,leads,placeNames,cast,
 story(el,node,ending){
  const key=node==="end"?"end:"+ending:node;
  const [place,light,...people]=(node==="end"?endings[ending]:scenes[node])||scenes.start;
  paint(el,key,()=>figure(place,light,people));
 },
 town(el,mode,location,night){
  const place=(mode==="shop"||mode==="inventory"?"shop":location)||"shop";
  const people=(mode==="town"||mode==="contacts")&&townCast[place]?[townCast[place]]:[];
  const light=night?"night":"day";
  paint(el,"town:"+mode+":"+place+":"+light,()=>figure(place,light,people));
 },
 lead(id,index,place){return figure(place,id==="deposit"?(index===13?"dawn":"night"):"dusk",leads[id]?.[index]||[],true);}
};
})();
