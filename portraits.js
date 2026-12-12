"use strict";

// Linocut portraits. All paths share one plate, so each portrait can be placed
// beside another without clip-path IDs, external fonts or texture downloads.
const BellwickPortrait=(()=>{
  const ink="#151723",black="#0d101b", ivory="#ffe0ad", copper="#df9563";
  const mix=(a,b,t)=>"#"+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,"0")).join("");
  const p=(d,color=ink)=>'<path fill="'+color+'" d="'+d+'"/>';
  const l=(d,color=ink,width=1)=>'<path stroke="'+color+'" stroke-width="'+width+'" fill="none" d="'+d+'"/>';
  const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
  const group=(attrs,body)=>"<g "+attrs+">"+body+"</g>";
  const tr=(transform,body)=>group('transform="'+transform+'"',body);
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join(" ");
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  // Direction, cant, chin width, age, brow, sight line, mouth, costume, hair.
  const studies={
    driver:[1,-4,5,1,0,-1,-1,"uniform","cap"],
    lewis:[-1,5,5,2,2,1,-1,"work","temples"],
    mara:[1,-6,-1,0,1,2,2,"work","tangle"],
    nell:[-1,4,2,1,2,-1,3,"apron","bob"],
    lenore:[1,2,-2,0,-1,-2,1,"fur","coif"],
    owen:[1,-6,-1,2,2,1,1,"tie","temples"],
    colm:[-1,-2,5,2,-1,-1,0,"knit","crop"],
    ada:[1,5,0,2,2,0,2,"shawl","silver"],
    vale:[1,7,3,1,-2,2,1,"tie","slick"],
    june:[-1,-5,-1,0,2,-1,-1,"knit","crown"],
    miriam:[1,2,1,1,-1,1,1,"smock","wrap"],
    ruth:[-1,10,-3,2,0,-1,1,"oilskin","wisp"],
    investigator:[-1,-4,-1,1,0,1,-1,"work","bob"],
    officer:[1,2,1,0,-1,0,-1,"uniform","crop"],
    elsie:[-1,-2,2,2,2,-1,3,"apron","wrap"],
    beth:[1,8,-1,0,2,2,-1,"shawl","waves"],
    vittoria:[1,-2,1,0,-2,-1,1,"fur","fringe"],
    wen:[-1,10,0,0,2,-2,2,"knit","crop"],
    iona:[-1,0,-2,0,1,0,0,"shawl","waves"],
    beatrice:[1,0,1,1,-1,2,-2,"fur","coif"],
    safiya:[1,8,0,0,-1,-2,-1,"uniform","slick"],
    rook:[-1,5,2,0,0,1,0,"oilskin","cropcurl"],
    hester:[1,-4,2,2,1,-2,2,"shawl","crown"],
    anca:[-1,6,-2,0,-1,1,0,"fur","fall"],
    isidore:[1,-10,1,3,0,0,-1,"tie","wisp"],
    kit:[-1,4,4,1,1,1,-1,"work","crop"],
    emil:[1,-2,7,1,-2,-1,1,"knit","slick"],
    clerk:[-1,2,0,0,1,0,2,"work","silver"]
  };
  const portraits=new Map();
  function engraving(id,cast){
    const [,skin,hair,coat,cut,detail,width]=cast;
    const [direction,tilt,jaw,age,brow,gaze,smile,garb,haircut]=studies[id]||[1,0,1,1,1,0,0,"work",cut];
    const salt=[...id].reduce((s,c,i)=>s+c.charCodeAt(0)*(i+1),0);
    const garland=haircut==="crown"||haircut==="cropcurl";
    const pale=id==="ruth"?"#dfd7b1":ivory;
    const glow=mix(skin,pale,.68),light=mix(skin,pale,.34),flesh=mix(skin,"#cc6c4c",.11);
    const half=mix(skin,"#492335",.46),cool=mix(skin,"#313149",.67),dark=mix(skin,ink,.82);
    const cloth=mix(coat,ink,.46),edge=mix(coat,ivory,.42),stitch=mix(coat,ivory,.17);
    const hTone=mix(hair,ink,.38),hLight=mix(hair,ivory,.34);
    const background=mix(coat,"#26232f",.65), sky=mix(coat,salt%3?"#b78b6f":"#6a9299",.65);
    const field=p("M0 0H120V138H0Z",background)+
      p("M0 0H92L0 116Z",sky)+p("M0 0H65L0 78Z",mix(sky,ivory,.26))+
      l(repeat(20,i=>"M"+(85-i*4)+" 0l-102 129"),mix(sky,background,.35),.55)+
      l(repeat(21,i=>"M"+(122-i*3)+" 0l-97 137"),mix(sky,background,.78),.7)+
      p("M120 29L68 138H120Z",mix(background,ink,.43))+
      l("M2 123L2 139M118 0V138",mix(sky,background,.72),1);
    const near=jaw>=3;
    const old=age>=2;
    const facing=direction<0?"translate(120 0) scale(-1 1)":"translate(0)";
    const lens=(a,b,c)=>'translate('+a+' '+b+') scale('+c+' 1)';
    // Outer coat and shoulders, then neck. Foreground collars overlap the face.
    const neck=p("M-10 146L0 119 41 97 44 74 81 65 82 92 118 110 133 146Z",black)+
      p("M-7 145L1 120 36 101 49 112 86 96 118 111 132 145Z",cloth)+
      p("M0 123L36 102 17 125 26 123 14 140H0Z",coat)+
      p("M5 119L35 102 22 114 24 112 1 135Z",edge)+
      p("M41 100L44 74 82 67 81 95 65 120 51 124Z",cool)+
      p("M41 99L45 81 52 96 72 91 56 122Z",half)+p("M41 100L47 105 50 117Z",glow)+
      p("M42 95L53 111 75 91 80 80 80 70 44 71Z",dark)+
      l(repeat(9,i=>"M"+(63+i*2)+" "+(107-i*2)+"l-4 12"),ink,.75);
    function clothing(){
      const turnover=p("M15 139L35 93 52 121 55 138ZM51 138L82 86 99 101 79 138Z",ink)+
        p("M18 138L34 94 49 118 35 101 30 114 34 115Z",stitch)+
        p("M40 138L82 87 101 103 83 110 92 112 67 138Z",coat)+
        p("M39 138L81 86 85 90 60 127 76 112 65 138Z",cloth)+
        l("M35 94L24 116 33 115M40 138L82 87 95 98",edge,1.5)+
        l("M47 137L81 95M87 109L69 136M27 124L19 137",ink,1.4);
      const lined=p("M34 92L51 109 81 91 63 134 47 135Z",mix(edge,ivory,.58))+
        p("M40 103L53 112 59 110 63 128 54 133Z",stitch)+p("M47 114L53 110 58 115 54 122 58 137 45 138 50 121Z",mix("#ae3c38",coat,.24))+
        l("M48 116L54 114M52 123L49 134",ivory,.7);
      const shawl=p("M8 138L29 100 36 95Q40 108 63 116L87 87 100 101 86 138Z",black)+
        p("M16 138L35 96 55 115 85 90 99 104 52 139Z",coat)+
        p("M15 139L33 109 60 116 86 93 90 110 42 139Z",cloth)+
        p("M27 110L35 96 42 106 34 103ZM18 137L38 120 66 110 85 90 71 109Z",edge)+
        l("M19 138L70 117 90 101M20 134L50 121M35 137L73 121M61 137L86 119M25 122L38 115",stitch,1.3);
      const knit=p("M31 99L39 91Q48 107 88 83L85 112 71 128 32 120Z",black)+
        p("M34 99Q48 112 87 88L82 107Q61 125 36 112Z",cloth)+
        l("M32 97Q46 110 86 88M38 112Q46 120 75 109",edge,1.4)+
        l(repeat(13,i=>"M"+(35+4*i)+" "+(102-i*i*.08)+"l-1 10"),ink,1.3);
      const apron=p("M0 139L26 115 41 110 54 128 90 102 120 121V139Z",cloth)+
        p("M37 96L52 124 83 93 96 97 75 128 78 138H29L27 101Z",edge)+
        p("M28 105L37 131 42 136 41 127 72 129 78 138H23Z",coat)+
        l("M30 104L38 125M55 127L86 96",ivory,1.8);
      if(garb==="shawl")return shawl;
      if(garb==="knit")return knit+l("M21 114L38 129 68 134 82 130",stitch,1.3);
      if(garb==="apron"||garb==="smock")return apron+(garb==="smock"?p("M24 116l5 4 2 11-8-10Zm53 9 9-5-2 6-7 4Z",ivory)+dot(17,131,2,copper):"");
      if(garb==="oilskin")return knit+turnover+l("M0 128L18 114M101 109L121 118",edge,4);
      if(garb==="uniform")return lined+turnover+p("M97 102L120 111 119 118 92 109Z",ink)+l("M96 105L117 114",edge,2)+dot(97,106,2,ivory);
      if(garb==="fur")return p("M-2 138L28 85 40 87 47 121 85 76 100 82 84 138Z",black)+
        p("M9 140L25 101 25 92 33 84 45 123 85 77 99 84 81 112 77 129 65 138Z",cloth)+
        l(repeat(10,i=>"M"+(71+i*2)+" "+(99+i*2)+"l10 -21M"+(21+i*2)+" "+(114+i*2)+"l8 -21"),stitch,1.3)+
        p("M59 134L93 86 86 104 77 113 85 110 70 131 73 125Z",edge)+dot(57,126,4,copper)+dot(56,124,1.7,ivory);
      return (garb==="tie"?lined:knit)+turnover;
    }
    function features(){
      const base="M27 47Q24 18 52 15Q78 8 88 35L87 66 80 82 57 99Q51 102 45 100L"+(near?(32-jaw)+" 84":(34-jaw)+" 85")+" 31 76 26 62 28 54 26 49Z";
      const plate=p(base,ink)+p("M27 48Q27 19 53 17 82 12 86 37L86 65 78 81 55 98 46 99 "+(near?29:34)+" 83 28 62 30 53Z",half)+
        p("M28 45L31 31 49 21 68 22 69 32 57 40 50 49 47 56 58 65 61 78 55 82 62 90 52 97 44 96 33 81 28 62 31 53Z",flesh)+
        p("M29 44L31 33 44 24 62 25 55 33 50 44 41 47 35 44Z",light)+
        p("M29 43L32 31 40 26 36 29 31 42 37 40Z",glow)+
        p("M28 60L35 56 42 58 42 63 34 75 36 82 31 74Z",light)+
        p("M28 60L35 58 39 61 32 63 31 68Z",glow)+
        p("M46 98L60 95 68 84 81 62 77 56 65 63 56 72 61 79 61 88 52 91Z",half)+
        p("M65 22L82 29 87 49 84 68 74 83 57 96 63 84 73 72 72 59 69 52 77 42Z",cool)+
        p("M87 43L85 65 78 78 67 89 71 76 73 68 78 63 75 53 79 50Z",dark)+
        p("M54 61L62 57 73 58 67 63 58 65Z",light)+p("M58 64L69 60 63 64 57 65Z",glow)+
        p("M52 73L56 71 61 75 63 83 59 79Z",cool)+
        p("M38 86L45 88 55 86 58 91 50 95 44 94Z",light)+p("M42 90L51 89 47 92 43 92Z",glow)+
        l("M28 44L29 36 36 26M28 59L30 69 35 80",pale,1.8);
      const cheek=l(repeat(near?8:5,i=>"M"+(62+i*1.7)+" "+(71-i*.78)+"l-2 6M"+(60+i*2)+" "+(91-i*1.9)+"l2 -9"),near?dark:cool,.67)+
        l("M39 79L35 82M39 75L35 80M42 76L37 82M40 87L44 93",half,.8);
      const ear=p("M79 58Q84 46 94 50Q100 55 92 66L86 75 81 74 79 69Z",dark)+
        p("M83 54Q95 44 95 56L91 66 86 72 82 71 86 66 90 65 92 56 88 54Z",flesh)+
        p("M84 56L90 55 89 59 86 59 84 65 82 62Z",ink)+l("M85 53Q91 48 94 54",light,1.2);
      function eye(x,y,size){
        const wrinkles=old?l("M-8 4Q-1 9 5 6M8 0L13 -2M9 2L12 3M7 4L10 6",half,.72):"";
        const iris=dot(gaze,-.25,2.65,ink)+dot(gaze-.8,-1, .69,pale);
        return tr(lens(x,y,size),
          p("M-12 -4L-6 -10 9 -11 13 -6 7 -1 -6 3 -10 0Z",half)+
          p("M-10 -3L-8 -6 5 -7 11 -6 7 -3 -5 -2Z",cool)+
          p("M-8 1Q-1 2 7 0L2 4 -6 3Z",light)+
          (id==="isidore"?p("M-8 -2Q1 2 10 -1Q3 5 -8 -2",black):
          p("M-8 0Q-1 -5 8 -1L4 1 0 2 -5 1Z",mix(light,ivory,.4))+iris+
          p("M-9 1Q-4 -5 7 -3L11 -3 7 0Q1 -4 -9 1",black)+
          l("M-7 1L-3 2 2 2 6 1",dark,.7))+
          p("M-11 "+(-6-brow)+"L-10 "+(-9-brow)+" 3 -11 10 -9 13 -6 6 -8 1 -8Z",near?ink:dark)+
          l("M-7 -4Q0 -8 7 -4M-5 5L1 5 5 4",dark,.72)+wrinkles);
      }
      const eyes=eye(36,54,.77)+eye(62,53,1);
      const nose=tr(lens(46,54,near?1.16:id==="ruth"?.76:.96),
        p("M-2 -6L0 -2 -2 10 -7 15 -3 19 0 20 10 17 11 12 4 6 3 -3Z",half)+
        p("M-2 -2L1 0 1 10 4 14 -1 17 -7 15 -3 9Z",light)+
        p("M-2 3L-1 11 0 14 -5 15Z",glow)+
        p("M-7 15L-4 18 -1 18 -1 20 -5 18Z M2 18L5 15 9 16 6 18Z",dark)+
        l("M-3 3L-4 9 -8 15M9 13Q13 16 9 18",half,1.1));
      const mouth=tr(lens(49,82,id==="ruth"?1.39:1),
        p("M-11 "+(-smile)+"L-4 -3 -1 -2 3 -3 13 "+(-smile)+" 2 3 -5 3Z",mix("#872f3c",half,.45))+
        p("M-8 0L-1 1 8 0 1 3 -4 2Z",mix(flesh,"#d47270",.48))+
        p("M-12 "+(-smile)+"L-3 -1 0 -.5 4 -1 13 "+(-smile)+" 4 .5 1 .5 -5 0Z",ink)+
        l("M-4 4L2 5 7 3",half,1.5)+l("M-5 1L0 2",glow,.9));
      const ages=(age?l("M32 40Q45 37 54 39M33 58L39 59M58 60L65 60M55 72L62 80 62 85M39 72L34 80",half,.82):"")+
        (old?l("M34 36L45 34 61 35M37 32L49 30 59 31M40 42L45 46M48 44L52 39M55 58Q63 64 73 56M66 65L60 70M52 95L56 90M33 72L35 68M58 71L65 81 62 89",dark,.83)+l("M36 37L53 36M30 63L32 68M47 38L56 39M55 74L59 81",light,.83):"");
      return plate+ear+cheek+eyes+nose+mouth+ages;
    }
    function hairStyle(){
      const bun=haircut==="silver"||haircut==="coif"||haircut==="tangle";
      let rear="",top="",texture="";
      if(bun){
        const y=id==="beatrice"?19:haircut==="silver"?34:haircut==="coif"?57:26;
        rear=tr("translate(87 "+y+")",p("M-20 1Q-15-20 1-18 20-20 20-3 23 15 5 17-20 24-20 1",black)+
          p("M-13-4Q2-25 18-9 22 4 11 13L16 0 7-10 11-2 1 14Z",hTone)+
          l("M-13-8Q4-18 15-6M11 12Q17-5 0-10M-3-3Q9 1 8 10",hLight,.9));
        if(haircut==="tangle")rear+=p("M76 17L74 10 109 46 108 50Z",copper)+l("M75 16L104 44",ivory,1.5)+p("M72 9L71 6 76 9Z");
      }
      if(["fringe","waves","bob","fall"].includes(haircut)){
        const floor=haircut==="fall"?147:haircut==="waves"?116:id==="vittoria"?85:76;
        rear+=p("M12 "+floor+"Q9 56 20 32L34 14 72 10 95 37 107 "+floor+"Q54 "+(floor-10)+" 12 "+floor,black)+
          p("M12 "+floor+"Q10 47 23 30L35 26 26 49 23 "+(floor-17)+"Z",hTone)+l("M19 39Q14 55 15 "+(floor-14),hLight,1.6);
      }
      if(garland){
        const cap=haircut==="cropcurl";
        const locks=repeat(16,i=>{
          const a=(i*.22)-.13,r=cap?35:40;
          const x=60+Math.floor(Math.cos(a)*r),y=53-Math.floor(Math.sin(a)*33);
          return "M"+x+" "+y+"m-14 3q-6-10 2-16t17-1q14-2 13 12t-16 12q-11 6-16-7Z";
        });
        rear=p(locks,black)+l(locks,hTone,1.7);
        if(!cap)rear+=p("M11 41Q0 65 11 80 2 101 24 109L48 86 84 111Q112 117 109 93 125 85 112 70 119 60 95 41Z",black)+
          l("M13 76Q23 64 12 53M16 96Q5 83 24 80M104 95Q116 89 103 76M107 50L101 56M88 100Q97 91 91 86",hLight,1.3);
        top=p("M21 52L16 31 32 12 69 8 92 18 99 42 90 50 78 59 72 39Q60 43 58 31 48 37 44 30 31 44 30 34Z",black);
        for(let i=0;i<9;i++){
          const x=20+i*8,y=36-Math.floor(Math.sin(i*.45)*18)+(i*5+salt)%8;
          top+=tr("translate("+x+" "+y+") rotate("+(i*21)+")",
            p("M-8 10Q-18-4-7-11 1-17 8-7Q17-4 9 5 5 13-8 10",i%2?hTone:hair)+
            l("M-8 8Q-14-5-3-9 4-10 9-5M3 7Q10 0 2-3",i<4?hLight:hTone,1.3)+p("M-3 4Q-9-3 0-6L-2-2 2 2Z",black));
        }
        texture=l("M19 36Q25 47 19 53M83 49Q72 58 83 67M77 41Q74 45 82 50",hTone,2);
      }else if(haircut==="cap"){
        top=p("M20 43L32 37 65 33 77 63 85 52 94 48 95 27Z",black)+
          p("M16 40L8 28 14 19 42 7 80 6 100 19 95 32 84 43 49 37Z",black)+
          p("M11 28L16 19 45 8 81 8 99 19 78 29 32 28 19 34Z",coat)+
          p("M18 25L21 19 50 8 71 9 48 12 29 24Z",stitch)+
          p("M7 47Q31 23 86 40L77 45Q49 40 36 45L18 50Z",black)+
          p("M11 45Q40 26 84 40L51 38 25 45Z",stitch)+
          l("M12 27L19 34 43 30 78 34 96 25M14 45Q28 35 45 34",edge,1.6)+
          p("M35 23L43 21 49 23 45 29 40 30Z",copper)+l("M38 23L45 22 42 28",ivory,1.5)+dot(83,36,2.5,copper);
      }else if(haircut==="temples"||haircut==="wisp"){
        if(id==="ruth")return [p("M78 70L96 29 94 70 104 80 87 91Z",black),
          p("M73 60L97 32 90 54 79 68Z",cool)+l("M35 25Q54 10 62 20L48 24M78 38L71 31 53 29 47 15M65 70L75 61 73 47 84 29M69 79L71 76 75 74",dark,1.1)+
          p("M36 79L38 83 51 86 63 79 63 81 52 89 41 87Z",dark)+p("M40 82L45 82 44 88ZM55 82L59 82 57 87Z",pale)];
        rear=p("M23 45Q14 16 52 11 85 3 97 36L94 78 80 90 81 58 48 35Z",black);
        top=p("M24 47Q20 27 39 18L35 29 30 35ZM64 18Q88 28 83 47L78 52 75 37Z",hair)+
          p("M64 19L77 22 95 32 93 51 85 51 79 66 76 52 82 45Z",hTone)+
          l("M29 28L25 43M73 23L87 43M73 28L80 49M85 27L90 43M76 24L91 39M76 44L77 57",hLight,1.4)+
          l("M24 31Q31 5 69 14M21 39Q22 17 39 15Q60 10 79 19",hair,2);
        if(id==="owen")top+=p("M23 38L17 23 28 15 22 14 44 4 62 7 78 13 87 24 58 13 40 23 44 18 31 22Z",hair)+l("M25 24L42 10 61 10M29 25L23 39",ivory,1.5);
        if(id==="isidore")top+=p("M90 39L96 94 87 72 79 88 81 75Z",hTone)+l("M89 44L94 77M91 60L85 84",hLight,1);
      }else if(haircut==="wrap"){
        const fabric=id==="miriam"?"#a2493b":"#456a68";
        rear=p("M8 93L20 39 73 12 99 37 93 100 81 76 90 72 33 53 31 86Z",black);
        top=p("M24 58Q13 22 36 13 83-9 99 42L89 51 80 64 70 38 51 29 30 38Z",black)+
          p("M21 46L15 35Q30-4 67 9L91 16 99 43 92 36 86 47 69 29 40 20 25 35Z",fabric)+
          p("M16 34L36 12 61 9 48 19 36 15Z",mix(fabric,ivory,.58))+
          l("M21 34Q34 13 60 9M25 34Q33 15 69 24L90 39M43 24L58 30",mix(fabric,ivory,.48),1.4)+
          l("M34 17L72 22 94 35",black,2)+
          p("M78 16L70 8 83 7 95 14 96 22 103 28 86 26Z",fabric)+
          l("M75 11L93 25M84 10L93 17",ivory,1.4);
      }else{
        const comb={
          bob:"M17 72Q10 19 43 11 86-6 95 38L105 79 77 91 73 42 59 25Q53 38 20 43Z",
          fringe:"M14 75Q8 10 53 9 94 4 97 48L100 91 79 94 71 43 66 43 61 34 62 42 29 40 27 34 26 41 19 44Z",
          waves:"M15 84Q8 66 20 43 13 15 35 17 57-2 80 11Q107 22 97 54L101 70 106 91 100 114Q103 96 83 80L73 43 59 29Q44 47 22 42Z",
          tangle:"M22 56Q15 13 40 12L37 8 55 10 72 8 91 21 94 48 83 52 74 65 73 45 63 29Q42 39 33 31L28 40Z",
          silver:"M23 51Q11 23 40 12 78-2 94 30L91 51 82 51 76 63 72 44 57 27Q37 41 27 33Z",
          coif:"M23 56Q13 7 51 9 91 0 94 43L88 49 79 55 73 39 60 28Q39 38 31 30Z",
          slick:"M25 42Q7 21 33 14L49 5Q98 4 94 42L86 51 77 60 75 41 63 29 48 28 45 32 33 26Z",
          fall:"M16 114Q-3 19 35 12Q84-6 93 32L108 134 90 108 72 80 70 44 52 22 36 35 25 40Z",
          crop:"M23 51L16 27 25 27 20 18 36 18 44 7 60 10 71 6 72 12 90 17 97 31 91 53 84 52 77 61 72 39 62 31 57 38 55 30 40 33 28 43 30 35Z"
        };
        top=p(comb[haircut]||comb.crop,black);
        const deep=haircut==="bob"||haircut==="fall"||haircut==="fringe"||haircut==="waves";
        if(haircut==="silver")top+=p("M22 39Q16 17 43 12 74 3 90 27L93 46 80 54 70 37 58 26 41 32 27 31Z",hair);
        else top+=p("M20 31Q33 6 61 11L83 18 91 35 75 26 54 21 38 27 25 27Z",hair);
        if(deep){
          top+=p("M77 25Q95 44 89 58L101 84 87 78 81 53Z",hTone)+
            l("M80 29L88 44 91 66M79 44L85 72M88 33L94 67",hLight,1)+
            l("M77 44L76 68 80 84M21 41L19 66",hair,2);
          if(haircut==="waves"||haircut==="fall"){
            top+=p("M77 67Q76 77 90 87T96 118L103 101 99 81 92 75Z",hair)+
              l("M74 54Q76 78 88 83T96 111M79 61Q78 75 92 82T100 115M29 26Q18 56 22 72T18 101",hLight,.95);
          }
        }
        let strokes=({
          fringe:"M25 39Q27 15 47 12M35 37L39 21M53 22L57 36M63 24L68 37",
          tangle:"M24 39Q17 13 54 15M35 26L54 19 73 19M58 25Q73 26 89 18M57 24Q79 32 94 30M85 50Q70 55 80 74M36 29Q21 32 19 46",
          slick:"M24 31Q19 14 56 10M30 20Q37 12 69 11M44 29Q70 8 88 25M64 27L85 32M69 30L83 42",
          silver:"M22 37Q22 15 58 10M31 30Q53 8 75 14M46 24Q54 18 61 19 73 23 91 22M64 29Q73 35 87 39",
          crop:"M23 28L38 16M28 33L48 18M52 27L69 11M48 26L50 21M66 27L90 29"
        })[haircut]||"M22 36Q20 17 52 11M27 35Q53 11 67 15M40 29Q70 8 87 29";
        texture=l(strokes,hLight,1.4)+l("M19 32Q22 18 44 12L32 18 24 27",mix(hair,pale,.64),1.7);
        if(id==="mara")texture+=l("M60 24Q80 26 71 41T80 79M44 22Q18 30 27 50",black,1.2);
      }
      return [rear,top+texture];
    }
    function details(){
      let v="";
      if(detail==="glasses"){
        const glasses=id==="wen"?"M23 54a11 10 0 1 0 22 0 11 10 0 1 0-22 0M51 53a12 11 0 1 0 24 0 12 11 0 1 0-24 0":
          "M23 51Q28 49 45 51L44 59Q43 64 30 63L25 61ZM51 50Q61 48 76 49L73 59Q70 64 57 62L53 59Z";
        v+=l(glasses+"M44 53q3-3 8-1M75 51L90 49",ink,2.3)+
          l("M25 50L41 50M53 50L73 49M26 53L29 59M54 52L57 58",pale,.9);
        if(id==="lewis")v+=l("M22 52Q17 64 23 89M88 56Q95 71 86 92",copper,.9);
      }
      if(detail==="beard")v+=p("M30 71L39 78 48 74 59 78 66 72 80 59 77 86 60 109 40 103 32 92Z",hTone)+
        p("M32 74L38 84 44 87 53 88 58 83 71 78 53 108 42 102Z",hair)+
        p("M39 83Q49 78 60 83L52 86 44 86Z",dark)+
        l("M33 77L42 96M38 79L45 78M60 96L70 78M48 90L48 102M54 91L51 101M35 86L40 98",pale,1.4);
      if(detail==="stubble")v+=p("M35 81L43 75 54 75 62 81 54 79 45 79Z",hTone)+
        l(repeat(17,i=>"M"+(35+i*2)+" "+(96-((i-7)**2)*.19)+"l2-4"),dark,.75);
      if(["lenore","beatrice","safiya","miriam","elsie","ada","june"].includes(id))v+=dot(84,72,2.25,copper)+dot(83,71,1,ivory);
      if(id==="lenore"||id==="beatrice")v+=l("M84 73V82",copper,1.4)+p("M84 77L87 82 84 87 81 82Z",ivory);
      if(id==="emil")v+=p("M31 53L29 42 45 46 52 39 68 40 76 47 57 44 48 51Z",cool)+l("M72 53L68 67 56 76M71 54L63 69 59 71",light,1.4);
      return v;
    }
    const [rear,crown]=hairStyle();
    const angle="rotate("+tilt+" 59 63) "+lens(60*(1-width),0,width);
    return field+tr(facing,tr(angle,rear)+neck+clothing()+tr(angle,features()+crown+details()));
  }
  return (id,alias,cast)=>{
    if(!portraits.has(id))portraits.set(id,engraving(id,cast));
    const caption=esc(alias||cast[0]);
    return '<span class="scene-portrait" data-person="'+caption+'"><svg aria-hidden="true" focusable="false" viewBox="0 0 120 138" xmlns="http://www.w3.org/2000/svg">'+portraits.get(id)+'</svg><span>'+caption+'</span></span>';
  };
})();
