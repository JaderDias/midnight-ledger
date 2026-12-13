const fs=require("node:fs");
module.exports=function load({town=false,art=false}={}){
  return ["story","story-middle","story-end","story-payoffs","investigation","war","blood","sunlight",
    ...(town?["town-data","town-stories","town-engine"]:[]),...(art?["portraits","scene-art"]:[]),"game"]
      .map(f=>fs.readFileSync("dist/"+f+".js","utf8")).join("\n")+"\n";
};
