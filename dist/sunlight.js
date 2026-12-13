"use strict";

// The sun belongs to the scene, even underground or in a lamplit room.
// Keep the two sides of sunrise and sunset distinct from the art palette.
const BellwickSun=(()=>{
 const day={up:true,light:"day"}, night={up:false,light:"night"};
 const sunset={up:true,light:"dusk",note:"Sunset near"};
 const dusk={up:false,light:"dusk",note:"Just set"};
 const beforeDawn={up:false,light:"dawn",note:"Sunrise near"};
 const sunrise={up:true,light:"dawn",note:"Just risen"};
 const scenes={
   start:sunset,road:sunset,street:sunset,inn:sunset,repair:sunset,house:dusk,letter:night,
   morning:sunrise,shopfront:day,square:day,archive:day,church:day,ferry:day,return1:day,cafe:day,
   shopday:day,valevisit:dusk,tomsearch:day,supper:night,lightBill:night,tape:night,knock:night,landing:night,culvert:night,
   witness:night,ada:night,lenore:night,ledger:night,lockdown:night,gatehouse:night,refuge:beforeDawn,workTin:dusk,pinprick:night,
   nightwork:dusk,mill:night,vigil:night,offer:night,consent:night,underwell:night,underterms:night,
   trap:night,human:night,embrace:beforeDawn,underwake:beforeDawn,trapwake:beforeDawn,
   counterplan:dusk,plan:night,porches:night,press:night,bridge:night,cross:beforeDawn,
   public:beforeDawn,court:beforeDawn,escape:beforeDawn,
   firstDusk:night,hungerAid:night,nightHunt:night,haven:beforeDawn,caller:night,
   darkCourt:night,darkNetwork:night,nightFinish:night,
   hunterLetter:night,hunterDepot:night,hunterInn:night,hunterDawn:beforeDawn,
   warCouncil:night,warPrep:night,warDeployment:night,warAfter:beforeDawn
 };
 const interludes={sire:dusk,ration:night,trace:night,phone:beforeDawn};
 const leads={
   bread:[day,day,day,dusk],radio:[day,day,night,beforeDawn],
   archive:[day,day,night,day],winter:[day,sunset,night,dusk],
   deposit:[...Array(13).fill(night),beforeDawn]
 };
 function story(s){
   const f=s.flags||{};
   if(s.interlude)return interludes[s.interlude];
   if(s.node==="end"){
     if(f.finalDeath)return sunrise;
     if(f.lostSelf)return night;
     if(f.warDone)return f.warExile||f.warDone==="depart"?dusk:night;
     if(f.hunterDone||f.nightsDone)return night;
     // The human epilogues end in the sun. Older vampire saves wait indoors.
     return day;
   }
   if(s.node==="warAfter"&&s.flags&&warSunrise(s))return sunrise;
   return scenes[s.node];
 }
 function lead(id,index,turned=false){
   const time=leads[id][index];
   return turned&&time.up?night:time;
 }
 function town(s){
   // Free play after the ending follows the character’s own trading hours.
   if(s.node==="end")return s.turned?night:day;
   return story(s);
 }
 const sun='<circle cx="12" cy="12" r="4.5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2.1 2.1m11.4 11.4 2.1 2.1m0-15.6-2.1 2.1M6.3 17.7l-2.1 2.1"/>';
 const moon='<path d="M20.7 15.3A9.3 9.3 0 0 1 8.7 3.3a9.3 9.3 0 1 0 12 12Z"/><path d="M17 2v6m-3-3h6m0 4v3m-1.5-1.5h3"/>';
 function badge(time){
   const state=time.up?"up":"down";
   return '<span class="sun-state" data-sun="'+state+'"><svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+
     (time.up?sun:moon)+'</svg>Sun '+state+(time.note?'<span> · '+time.note+'</span>':'')+'</span>';
 }
 return {story,lead,town,badge,scenes};
})();
