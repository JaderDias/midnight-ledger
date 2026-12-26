"use strict";

// Layered panoramas for the three books. A central 3.3:1 safe area keeps
// the subject in view on a narrow phone as well as a landscape display.
function ChronicleArt(place) {
  const jade = ["pagoda","incense","counter","abyss","plane"].includes(place);
  const gold = ["venice","shelter","frame","bar","newyork"].includes(place);
  const [sky,haze,far,lit,accent] = jade ?
    ["#071c2a","#6fc5af","#254956","#fff3bf","#f97553"] : gold ?
    ["#23132d","#ed9262","#743344","#ffdc91","#cf4940"] :
    ["#100f2b","#bd5772","#522441","#ffe5ae","#f66c88"];
  const ink="#100f20", black="#090b16";
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
  const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
  const path=(d,c)=>`<path d="${d}" fill="${c}"/>`;
  const line=(d,c,w=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  const orb=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const windows=(x,y,n,m,step)=>repeat(n*m,i=>i%5===3?"":rect(x+i%n*step,y+Math.floor(i/n)*11,step*.42,5,i%3?lit:haze));
  const lantern=(x,y)=>line(`M${x} 0V${y+35}`,ink,3)+rect(x-9,y,18,24,accent)+rect(x-5,y+2,10,20,lit)+rect(x-9,y-3,18,3,ink)+rect(x-9,y+27,18,3,ink);
  const water = rect(0,161,800,39,sky)+repeat(85,i=>rect(i*157%794,163+i*19%37,4+i%21,1,i%4?far:haze))+
    repeat(10,i=>rect(492+(i*17%22),163+4*i,4+31-i*3,2,i%2?haze:lit));
  const skyline = repeat(23,i=>{
    const x=i*36,y=60+i*49%81;
    return rect(x,y,34,168-y,ink)+rect(x+5,y-6,20,7,ink)+windows(x+4,y+6,4,Math.floor((160-y)/11),7);
  });
  const city = skyline + path("M310 166V86H315V64H321V42H355V64H360V86H365V166Z",black)+
    line("M324 43V15M352 43V15",black,2)+windows(326,48,4,10,7)+
    path("M594 169L604 51H644L654 169Z",black)+line("M608 53V21M640 53V21M604 55L647 108L598 157M644 55L601 108L650 157",black,2)+
    line("M604 55L647 108L599 158M644 55L601 108L650 158",far,3)+water;
  const ridge = path("M0 94L105 59L170 87L225 72L318 127L399 92L445 114L571 70L605 81L714 53L800 88V169H0Z",far)+
    path("M0 99L151 151L292 113L453 147L552 110L645 141L800 75V169H0Z",ink);
  const temple = (x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${line("M0 -43V0",black,3)}${orb(0,-29,4,black)}${repeat(4,i=>{
    const w=41+i*8,h=30*i;
    return rect(-w*.54,h,w*1.08,33,black)+windows(-w*.39,h+7,4,1,w*.22)+
      path(`M${-w} ${h-8}Q-30 ${h+1} 0 ${h-22}Q30 ${h+1} ${w} ${h-8}L${w-9} ${h+4}H${9-w}Z`,black)+rect(8-w,h+3,w*2-16,2,accent);
  })}</g>`;
  const candles = repeat(4,i=>{
    const x=238+i*23,y=127+13*(i%3);
    return rect(x,y,12,178-y,lit)+path(`M${x+6} ${y}q-11 -7 0 -21q10 16 0 21`,lit);
  });
  const table = rect(0,176,800,24,black)+rect(0,176,800,2,far);
  const curtain = path("M0 0H212Q188 68 93 131L135 200H0ZM800 0H588Q612 68 707 131L665 200H800Z",black);
  const view = rect(0,0,800,200,ink)+rect(145,0,510,169,far)+rect(152,0,496,161,sky)+
    repeat(8,i=>rect(170+i*60,60+i*43%61,55,102-i*43%61,black)+windows(180+i*60,69+i*43%61,4,3,11))+
    line("M275 0V161M400 0V161M525 0V161M152 95H648",far,6)+table;
  const venice = repeat(16,i=>{
    const x=i*52,y=100+i*37%27;
    return rect(x,y,52,166-y,ink)+path(`M${x-2} ${y}l28 -17 28 17Z`,ink)+windows(x+7,y+6,4,2,11);
  })+path("M250 145V86Q250 58 279 51V40H286V51Q315 58 315 86V145ZM354 133V47H350L368 15L386 47H382V133Z",black)+
    windows(262,81,4,1,12)+windows(359,54,3,1,7)+water+
    path("M0 118H96Q192 31 288 118H315V169H231Q190 94 149 169H0Z",black)+
    line("M85 120Q192 20 300 120",haze,2)+path("M427 152Q464 179 560 154L575 143Q567 179 462 174Q432 170 427 152",black)+
    line("M552 164L564 143L556 139M475 165L451 183",black,3)+
    repeat(4,i=>rect(650+i*32,126+i%2*13,8,72,black));
  let detail="";
  switch(place) {
    case "venice": detail=venice+lantern(104,46)+lantern(693,72);break;
    case "pagoda": detail=ridge+temple(318,54,1)+temple(650,105,.5)+water+
      path("M0 179Q100 154 235 194L285 200H0ZM800 154Q687 159 585 200H800Z",black)+
      lantern(170,38)+lantern(210,59)+lantern(604,23);break;
    case "newyork": detail=city+line("M20 70Q115 120 222 44Q405 190 673 49Q716 95 800 99",black,5)+
      line("M222 41V182M673 46V182M0 132H800",black,12);break;
    case "chicago": detail=city+path("M0 187L800 167V200H0Z",black)+
      line("M113 194V52Q113 27 148 34M687 186V52Q687 27 652 34",black,6)+orb(148,35,7,lit)+orb(652,35,7,lit)+
      path("M182 194Q255 148 165 120Q281 126 222 189Q293 180 266 145Q307 166 248 200H175ZM584 190Q677 122 588 113Q639 136 544 190Z",black);break;
    case "frame": detail=rect(0,0,800,200,ink)+rect(259,17,282,153,haze)+rect(265,23,270,141,black)+rect(270,28,260,131,lit)+rect(273,31,254,125,far)+
      orb(408,84,38,haze)+path("M273 129L318 89L381 134L434 114L465 80L527 122V156H273Z",ink)+
      path("M385 144L402 87L390 69L416 79L435 63L418 91L431 144Z",black)+orb(410,73,9,black)+table+curtain;break;
    case "abyss":detail=ridge+rect(0,0,800,200,"#04223090")+
      path("M0 200Q260 132 477 171Q665 142 800 200Z",black)+
      path("M447 142Q331 99 377 53Q424 8 484 58Q544 47 545 98Q540 154 447 142Z",far)+
      repeat(6,i=>line(`M445 142L${375+i*30} ${81-Math.sin(i*.65)*32}`,haze,2))+
      path("M312 179Q293 143 315 134L313 120H339L337 134Q359 143 340 179Z",haze)+rect(310,117,32,5,lit)+
      path("M340 132Q391 111 427 133Q503 94 592 132Q515 168 440 148Q393 136 340 132",ink)+orb(385,125,4,lit);break;
    case "incense":detail=ridge+temple(539,73,.8)+table+candles+path("M365 130H444Q433 177 405 177Q378 177 365 130",ink)+
      line("M394 130L380 76M410 130L427 61",lit,2)+line("M427 60C451 38 411 21 436 0M380 76C361 62 400 48 382 28",haze,3);break;
    case "plane":detail=path("M0 140L272 130L520 91L569 52L590 49L558 101L207 184L0 190Z",far)+line("M0 140L272 130L520 91L569 52",lit,2)+
      path("M0 0H259Q154 98 259 200H0ZM800 0H541Q646 98 541 200H800Z",ink);break;
    case "garage":detail=city+rect(0,0,800,35,black)+rect(0,142,800,58,ink)+repeat(4,i=>rect(i*220+50,30,39,119,black)+rect(i*220+50,97,39,9,haze))+
      rect(335,32,130,6,lit)+line("M270 142L144 200M530 142L656 200",far,4)+path("M282 168V141L311 132L351 101H440L468 130L518 142V168Z",black)+
      path("M326 130L355 107H397V130ZM405 107H437L459 130H405Z",far)+orb(328,164,18,black)+orb(469,164,18,black)+rect(501,143,17,6,lit);break;
    case "bar": case "club":detail=rect(0,0,800,200,ink)+repeat(11,i=>rect(130+i*50,0,25,175,far))+
      path("M265 175L367 30H433L535 175Z",haze)+orb(400,60,24,lit)+line("M400 0V44",black,3)+table+curtain+
      (place==="bar"?candles:repeat(9,i=>orb(283+i*29,172,4,lit)));break;
    case "counter":detail=view+rect(200,20,400,69,ink)+repeat(4,i=>rect(209+i*98,27,88,54,far)+rect(217+i*98,36,65,6,lit)+windows(222+i*98,51,5,2,12))+
      rect(224,128,95,48,black)+rect(221,122,101,8,haze)+rect(231,136,68,16,lit);break;
    case "shelter":case "ward": detail=view+curtain+repeat(2,i=>rect(194+i*233,154,176,22,ink)+rect(194+i*233,133,176,21,haze)+rect(194+i*233,125,54,12,lit)+rect(188+i*233,102,6,74,black)+rect(370+i*233,119,6,57,black))+
      (place==="ward"?line("M397 17V60M376 38H418",accent,10):line("M397 15V70M382 32H412",lit,4));break;
    case "table":detail=view+candles+path("M366 150H480L505 176H343Z",lit)+line("M410 157H461M386 164H473",far,2)+lantern(583,48);break;
    case "window":detail=view+curtain+path("M361 151L379 134H427L459 166H343Z",ink)+orb(361,157,12,accent)+
      line("M248 119L330 38M194 96L249 41M476 119L549 46M509 138L578 69",far,2);break;
    default:throw Error("Unknown panorama "+place);
  }
  return `<svg viewBox="0 0 800 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="sky-${place}" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset=".8" stop-color="${haze}"/></linearGradient></defs>
    ${rect(0,0,800,200,"url(#sky-"+place+")")}${repeat(50,i=>orb(i*131%800,7+i*47%95,i%6?.6:1.2,lit))}
    ${orb(512,73,48,"#ffdfb422")}${orb(512,73,39,lit)}
    ${line("M16 66H283M357 95H577M432 101H682M254 51H432",haze,1)}${detail}</svg>`;
}
if (typeof module !== "undefined") module.exports = ChronicleArt;
