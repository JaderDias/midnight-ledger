"use strict";

// Ordered to match each scene's complete option list, not the filtered menu.
const STORY_PAYOFFS={
  start:[
    "The driver looks down at the timetable. “The bridge is sound. It’s what happens at the far end. Last Friday I waited at the barrier until the reservoir bell rang. A man came out of the gatehouse and wanted a list of everyone on my bus. The company said I should give it to him, so on Fridays I stop here instead.” He taps your suitcase. “If you hear the bell, watch the gate, not the road.”",
    "The old path drops between two stone walls. The stile has lost its gate, but you can still put a foot in the hollow everyone used before you. From the last rise you spot a maintenance path joining the causeway below the road. It reaches the bridge without passing the barrier."
  ],
  road:[
    "“She started carrying two sets of keys,” Lewis says. “One for doors people knew she could open, one for doors they thought they’d shut.” He puts your suitcase back in your hand. “She made me promise you’d get to her house without owing anyone a ride.”",
    "Lewis looks down at the smear his sleeve has made. “That was fresh this morning. It’s not a road crew mark, whatever anybody tells you.” He rubs the chalk dust from his cuff into his palm. “I’ve only seen it beside numbers where somebody lives.”"
  ],
  street:[
    "You turn the brass fish and ask for whatever is still hot. From behind the serving hatch a woman calls, “Sit under the radiator. I haven’t lit the one by the door yet.” You take the seat she points out.",
    "Mara switches off her bench lamp so she can see your face through the glass. When you say you’re Ada’s family, she takes the CLOSED sign off its hook, turns it around, and lets you in."
  ],
  inn:[
    "Nell takes your empty bowl. “She paid for a second supper the last time she came in,” she says. “I don’t think she meant it for herself.” She slips a roll into a bag for you, and neither of you mentions the woman in the snug.",
    "You copy the date onto the back of your bus ticket. The photograph has caught the woman’s ring against Ada’s empty place setting: a narrow silver band with a dark stone. You write that down too, so it won’t be just a resemblance by tomorrow."
  ],
  repair:[
    "Mara considers the promise, then writes her home number on the back of a repair ticket. “That’s for after closing. Ring twice if I don’t answer the first time.” It’s the first thing she’s handed you that isn’t Ada’s.",
    "Mara writes the date and Ada’s name on a fresh box, leaving the old label untouched. She sends you away with the repair ticket and puts the original cassette in the drawer she uses for things she can’t replace."
  ],
  house:[
    "You sit in Ada’s chair. The paper slides out in one motion, with the dry sound of a page taken from an old book. It has been folded around something smaller.",
    "You test the back bolt and find it doesn’t seat unless you lift the handle. You do that first. Then, by the stove, with the door quiet behind you, you open Ada’s letter."
  ],
  letter:[
    "You slip the key into your pocket and push the chain to the end of its slot. Whoever left the parcel could have stayed to watch you open the door. You leave the porch light burning anyway.",
    "You write down eleven o’clock, the wet hem, and the polished shoes. When you lay the brass key on the page to hold it flat, you notice the towel is damp on only one side. Somebody carried it under a coat."
  ],
  morning:[
    "Mara reads the line about not volunteering twice. She stops asking whether Ada might simply have gone away. Then she folds the letter along its original creases and gives it back to you.",
    "Mara turns the key over without reaching for the envelope under your elbow. “All right. I can show you what this opens without knowing what she wrote.” She fetches her coat."
  ],
  shopfront:[
    "You turn the shop key once to make sure it catches. Then you put it on a separate ring from the brass council key. You can come back to count stock and open the till whenever you’re ready."
  ],
  square:[
    "Mara points you away from the wide council steps. The side door is down an alley that smells of wet cardboard. You take the brass key out before you reach it.",
    "You cut between two bread stalls toward the church. The bell rope is still, but through the half-open door you can hear somebody pulling a chair across the stones.",
    "You follow the old boat sign downhill. The road gets quieter with every house you pass, until the loudest thing is a loose chain knocking against a mooring post."
  ],
  archive:[
    "You take a rubbing of the indentation under the signature and write the parcel number beside it. The volunteer gives you the cabinet reference, so anyone can find the original without taking your word for it.",
    "The volunteer keeps his hand on the cabinet, thinking. “I’ll tell them which copy arrived first,” he says. “Tell Ada I’ll say it with my name attached this time.”"
  ],
  church:[
    "“Ada told me not to copy it,” Colm says. “The order to put it there came from the council office. I never saw a signature.” He lets you copy the date on the empty line. It’s the week she put you on the bus.",
    "Colm unties Ada’s paper label, flattens it between his hands, and ties it back on. “I’ll put fresh bread in every morning,” he says. “The names can stay where they are.”"
  ],
  ferry:[
    "Mara holds the board still while you mark the light below the surface and copy the room number. Seen from this bank, the pencil line points to the overflow building, not the chapel.",
    "Mara goes first, leaning back on the rope so you can feel which knot takes the strain. You cross twice before you have to stop looking at your feet. On the way back you leave the rope within reach."
  ],
  return1:[
    "Mara writes down the words you heard, without putting her own guess beside them. You leave her to keep the table and take the side lane to the archive.",
    "You push your cup onto its saucer and ask which way to the church now that the square has filled. The waitress tells you the side door sticks but the one by the vestry won’t.",
    "You borrow a pencil from the café till and head downhill. If the ferry tender drew what he could actually see, you want to stand where he stood.",
    "Mara clears a space on the table and sets down a clean sheet. “Tell me what you saw first, then what you think it means.” You put the accounts where you can look at them together."
  ],
  cafe:[
    "Mara checks the time against the clock above the counter. “I’ll come by after supper,” she says. “If the others are still there, I can wait until they’re ready to talk.”",
    "Mara separates the vouchers and puts the return ticket in her wallet. “Then I know where to look if you’re not back,” she says quietly. She repeats the crossing time to make sure you heard the same one."
  ],
  supper:[
    "Lewis turns the fourth apple in his hand. “I promised I wouldn’t tell you the boy was dead because it made the rest of the story easier,” he says. He sets it in the middle of the table. “I should have told you his name years ago.”",
    "You remember the boy saving his best apple for the walk back down, and the sound his shoes made on the metal ladder. You say those things instead of trying to remember a face. Lewis puts down the fourth apple when you’ve finished."
  ],
  tape:[
    "Mara puts a blank cassette in the second deck. While the reels turn, you wait behind the door without lifting the chain. She keeps the duplicate in a different room before waving you over.",
    "You tell Mara that you’d spent twenty-seven years mistaking a bus ride for a decision you’d made. She doesn’t tell you what Ada meant. She takes her hand off the recorder and lets you finish speaking."
  ],
  knock:[
    "Lenore takes you down the steps one at a time. She stops just short of the water and points out the rail that stays dry when the gate is open. “Wait where I stop,” she says. “Not where I start.”",
    "You ask Mara to come with you. You show her the passage Ada described on the tape and turn away from the road Lenore was watching. Mara tests the first step before giving you the signal to follow."
  ],
  landing:[
    {ok:"You wait for the lamp to come back. When the guard repeats his greeting, you see where the light never reaches: a recess behind the stair. You use the recess to pass without either man turning.",
     fail:"The lamp stays away one beat longer than you counted on. The guard catches the end of your shadow and calls after you. You reach the other side, but he leaves his circuit to look."},
    {ok:"You go as the gate begins to lift. Your shoulder brushes the cold iron, but your bag clears it. By the time the lamp swings back, you’re out of its reach.",
     fail:"The bottom of the gate catches the metal buckle on your bag. You wrench it free and get through. The clang travels farther than you do."}
  ],
  culvert:[
    "You lift the bolt, then wedge the door with a flat piece of wood. Cool air moves past your wrist. Someone coming back in the dark will only have to push.",
    "You leave the bolt where it is. The sound of a plate being set down leads you toward the lit room before you have to choose another turn."
  ],
  witness:[
    "June tells you which corner of the dressing to hold. You wait until she can take the pressure off herself. Then she points beyond the table, to the little room with a lit window that shouldn’t be there.",
    "“She could have,” Vale says. June turns her head. “You told me what would happen to my brother.” He doesn’t contradict her. She tells you where Ada is before he can give you a different answer."
  ],
  ada:[
    "Ada pulls her second sock on and stands with a hand against the wall. “Then let them choose which door they use,” she says. “Don’t make us all follow you just because you found us.”",
    "Ada shows you the corner of the cover where she wrote the order of the missing pages. “Keep a copy away from me too,” she says. “If only one of us has it, he only has to stop one of us.”"
  ],
  lenore:[
    {ok:"You hold the book flat and copy both sides of the red tab. Lenore checks the page numbers before she slides the original out from under your hand.",
     fail:"The wet corner tears as you turn it. You save the lines beside the red tab, but the sound makes the person at the file cabinet in the next room stop what they’re doing."},
    {ok:"Lenore draws a short route across the desk with her finger, stopping at two rooms and the service gate. She marks the turn on a scrap of paper for you before going to fetch the people she’s named.",
     fail:"Lenore gets as far as the first room and comes back. Somebody has moved the people without writing it down. She leaves you the ledger and goes to check the second door herself."}
  ],
  ledger:[
    "You put a clean sheet over the address column before folding the pages into your coat. The numbers that prove the arrangement can still be read; someone glancing over your shoulder won’t learn where June sleeps.",
    "You repeat the names until you can say them without looking down. Then you close the book for long enough to hear which way the people in the hall are moving."
  ],
  gatehouse:[
    {ok:"You ask the worker with the plaster to look at the people behind you. He pulls the chain clear by hand, officially to stop it twisting again. While he holds it, everybody gets past.",
     fail:"He won’t release the main gate. June opens the smaller door and you bring the line through it one by one. By the time the last person is out, the worker has reached the telephone."},
    {ok:"You trip the breaker and put June’s hand on the wall first. She passes the turn back down the line. Nobody has to raise their voice before you reach the outside.",
     fail:"One of the lamps is on a different circuit. You lead the others under its light before the worker can reach the breaker again. The door stays open long enough, but he has seen your faces."}
  ],
  mill:[
    "You tell Miriam you’re going in the van, as you are. She steps aside and puts her hand on the iron gate to stop it swinging back. You count people into the yard instead of counting the things you might be able to do as somebody else.",
    "Miriam puts down the strip of cloth. “Ask me away from the others,” she says. “I don’t want you to mistake their need for your answer.” She takes you toward the wheel."
  ],
  human:[
    "June sorts the papers into two piles and takes the smaller one. You don’t ask her to justify what she leaves out. She keeps the envelope on her lap when the van pulls away.",
    "You mark the envelopes for different destinations without putting the full list on any of them. Mara checks that the two most important pages are traveling with different people."
  ],
  offer:[
    "“Then go,” Miriam says, without making you thank her. She holds the door while you step out. Mara opens the passenger side of the van when she sees you cross the yard.",
    "Miriam waits through a second silence and asks whether that’s still your answer. When you say it is, she draws the cellar door shut against the light from the yard."
  ],
  embrace:[
    "Ada listens while you tell her what Miriam did and what you chose. After a while she asks what you need from her now. You tell her to sit far enough away that you can hear yourself think.",
    "Miriam tells you to count the people in the van by name, not by heartbeat. When you lose your place, she starts again at the same name without letting it become a test."
  ],
  plan:[
    "You mark the occupied houses first. June takes one side of the lane and you take the other so no household has to wait for somebody to finish explaining across the street.",
    "Mara puts the ledger in a bag that can survive the rain. You take it back to the inn, where Nell has left a light on over the printer.",
    "You ask Lewis to show you the route at the speed the van will actually move. He takes a torch and a piece of white cloth, then tells you to leave your own light off."
  ],
  porches:[
    "You take the first family to the rendezvous with June. They bring a bag of coats for the people behind them. June stays long enough to show them where to wait away from the road.",
    "You tuck the route under the empty doorstep’s mat, far enough in that rain won’t take it. The last woman agrees to point it out to anybody who comes back for the others."
  ],
  press:[
    "You keep the statements in a separate envelope from the ledger copies. June checks that you took the page with her signature, then folds the flap herself.",
    "June strikes two names from the outgoing copy and leaves her own. You put the page on the glass again. This time the record that leaves the room is the one she agreed to."
  ],
  bridge:[
    "You tie white cloth low to the rail, where it will catch the driver’s eye without showing from the crest. Lewis checks from van height and moves the last marker a hand’s width to the left.",
    "Lewis takes the passenger list but gives you the folder back. “If I have to stop, it won’t be with both things in the same place.” You agree on where to meet and take the lane separately."
  ],
  cross:[
    "You leave Vale waiting by the warehouse. Mara gets the people willing to speak into the van. At the depot she walks ahead with both hands clear so the woman behind the glass can see who’s coming.",
    "You ask Lenore to read the first entry where the court can hear both her and the people it concerns. She tells you to bring the book to the old courthouse and comes with you.",
    "You put the folder down long enough to help a child into the van. The side road won’t take another vehicle beside you. That’s the reason you choose it."
  ],
  public:[
    {ok:"The investigator checks that June wants her statement attached, then date-stamps the first page in front of you. She reads the reference number back so you can write it down.",
     fail:"The investigator won’t open a case on the documents you can safely name today. She copies the cover sheet with June’s permission and tells you exactly what she would need to make it count."},
    {ok:"The investigator seals the statement with June watching and opens a second file under the witness reference. The public index records the case, not the people in it.",
     fail:"The investigator can keep the names sealed, but she can’t take testimony on the terms you need this morning. June leaves with her envelope and you keep the second copy."}
  ],
  court:[
    {ok:"The officer writes the next audience into the agreement and names who must attend. Lenore asks her to read that clause out twice before anybody signs.",
     fail:"The officer refuses a second audience. She offers safe passage for tonight and reaches for the ledger before you’ve decided whether her promise is worth it."},
    {ok:"You name the people holding copies without giving her their addresses. The officer stops asking for the original and starts asking what the people on the list would accept.",
     fail:"The officer asks which of your copies can actually be authenticated. In the silence she makes safe passage the only thing she’s willing to put in writing tonight."}
  ],
  escape:[
    {ok:"You catch the lantern’s reflection where the lane bends and give the driver the signal before the near wheel sinks. The last axle clears the gate as it comes down.",
     fail:"The van can’t make the turn before the gate drops. You get the people out of the vehicle and keep the dry copy above your head as you move them toward the bank."},
    {ok:"You stay at the gate and call people through by name. When the last person answers from the other side, there is nothing left for you to prove by staying.",
     fail:"Your grip slips as June reaches the far side. You get one arm over the concrete lip, and her hand closes around it before you can try again."}
  ]
};
function storyPayoff(s){
  const beat=s.beat;
  if(!beat||!Object.hasOwn(STORY_PAYOFFS,beat.from)||!Number.isInteger(beat.index))return "";
  const p=STORY_PAYOFFS[beat.from][beat.index];
  return typeof p==="string"?p:(p?(beat.ok?p.ok:p.fail):"");
}
