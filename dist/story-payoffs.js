"use strict";

// Ordered to match each scene's complete option list, not the filtered menu.
const STORY_PAYOFFS={
  start:[
    "The driver looks down at the timetable. “The bridge is sound. It’s what happens at the far end. Last Friday I waited at the barrier until the reservoir bell rang. A man came out of the gatehouse and wanted a list of everyone on my bus. The company said I should give it to him, so on Fridays I stop here instead.” He taps your suitcase. “If you hear the bell, look below the road. It’s the barred door in the wall, not the striped arm they stop the buses with.”",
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
    "Mara checks the time against the clock above the counter. “I’ll help you at the shop tomorrow,” she says. “Then we can get Lewis and Nell together and ask them about that ticket.”",
    "Mara separates the vouchers and puts the return ticket in her wallet. “Then we have the original if anyone asks where it came from,” she says quietly. She writes 11:10 on the back of her notebook so you can compare it with the tape later."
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
    {ok:"You wait at the bottom of the steps until the lamp comes round again. The guide rail leaves a space just large enough to stand in without casting a shadow across the door. You use that space and step onto the gallery the moment the guard turns.",
     fail:"The lamp stays away one beat longer than you counted on. The guard catches the end of your shadow and calls after you. You reach the other side, but he leaves his circuit to look."},
    {ok:"You have time to clear the iron before it drops. Once you are on the gallery, you stand still until the vibration leaves the soles of your feet. The man with the lamp hasn’t turned.",
     fail:"Your bag clips the cold iron as you cross the gallery threshold. The clang travels farther than you do. You leave the gate behind, but the sound makes the guard turn toward the pump rooms."}
  ],
  culvert:[
    "You lift the bolt, then wedge the door with a flat piece of wood. Cool air moves past your wrist. Someone coming back in the dark will only have to push.",
    "You leave the bolt where it is. The sound of a plate being set down leads you toward the lit room before you have to choose another turn."
  ],
  witness:[
    "June tells you which corner of the dressing to hold. You wait until she can take the pressure off herself. Leaving her there is harder now that she looks you in the eye. She tells you anyway which of the doors the guard is about to open.",
    "“She could have,” Vale says. June turns her head. “You told me what would happen to my brother.” He doesn't contradict her; he tells the guard you have five minutes with Ada instead of ten. June names the room he was hoping you wouldn't know to ask for."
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
    "You repeat the names until you can say them without looking down. Lenore slips the book under her coat so your hands are free. She moves toward the mill door while you listen for the people still in the hall."
  ],
  lockdown:[
    {ok:"You recite the line countersigned by Vale, then the one in which he changed the date. He recognizes both. He goes to the phone to get the corresponding register removed before you can name it to anyone else. For as long as that call lasts, the service corridor is out of his sight.",
     fail:"Vale lifts the phone without breaking eye contact. You have told him exactly which entry matters, and he sends a man to wait at the road. June moves into the service corridor while he is dealing with you. You catch up to her at the outer door."},
    {ok:"You ask the porter to move June to the service door on the pretext that the floor needs mopping. He takes the bucket the long way, with June behind him and Ada behind her. At the corridor he leaves the mop lying across the threshold so the latch won’t catch.",
     fail:"The porter puts down his bucket and asks the switchboard to check your instructions. June spots the personnel door before he can finish and holds it for Ada. Somebody on the other end of the line hears the door scrape and asks which way you went."}
  ],
  gatehouse:[
    {ok:"June asks whether the worker still has her spare thread in his coat. He looks at her wrist, then pulls the chain clear by hand, officially to stop it twisting again. The gate opens far enough for Ada to walk beside the last person out. He leaves his report blank.",
     fail:"He won't release the wide gate. June opens the smaller door and you bring the line through it one by one. By the time the last person is out, the worker has reached the telephone and given Vale the direction you took."},
    {ok:"You trip the breaker and put June’s hand on the wall first. She passes the turn back down the line. Nobody has to raise their voice before you reach the outside, and the worker has no direction to give when Vale asks.",
     fail:"One of the lamps is on a different circuit. You lead the others under its light before the worker can reach the breaker again. The door stays open long enough, but he names the mill over the telephone before you've cleared the yard."}
  ],
  mill:[
    "Miriam holds the yard gate while you count people into the van. When you pause at the last seat, she tells you to take it if you want it, not to leave it empty in case you're supposed to be useful somewhere else.",
    "Miriam takes the receipt out to the wall. She asks you to leave the yard door open so you can still see the van. “I’d rather talk while we both know how you can leave,” she says."
  ],
  human:[
    "June sorts the papers into two piles and takes the smaller one. You don’t ask her to justify what she leaves out. She keeps the envelope on her lap when the van pulls away.",
    "You mark the envelopes for different destinations without putting the full list on any of them. Mara checks that the two most important pages are traveling with different people."
  ],
  vigil:[
    "You take the radio frequency down to use from the shop. Miriam has you read the last digit back, and rubs it out when she hears herself mistake a six for a five. It is the first agreement tonight you can both keep without anybody handing over a key.",
    "You ask her to say what turning someone actually means. She goes quiet for long enough to make you wonder if you’ve offended her. “All right,” she says. “I’ll tell you the parts people usually wait to tell you later.”"
  ],
  offer:[
    "“Then go,” Miriam says, without making you thank her. She holds the door while you step out. Mara opens the passenger side of the van when she sees you cross the yard.",
    "Miriam fetches two chairs. You end up sitting on a step instead, so she puts one chair by the open door and takes the other down with her. There is no reason to talk until you have something to say."
  ],
  consent:[
    "You go up the stairs without looking back to see if she’s annoyed. At the top, you catch the breath you were holding. Mara moves her flask to make you a place, and the seat is still warm.",
    "Miriam asks you to say it once more in your own words. She lets you get to the end of the sentence. Only then does she reach for the cellar door."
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
    {ok:"June asks the depot clerk to come out and read her statement rather than make her say it through the glass. The clerk sees that she signed it before the closure order arrived. She opens the staff entrance and records who was there to see it.",
     fail:"The depot clerk won't give you the usual witness room with the closure order on his desk. He lets the investigator see you by the bus washers, off the schedule, with less time to get a case number before he has to account for the building."},
    {ok:"Lenore reads the charge in the courthouse foyer before Vale can get it heard in a side room. The officer has to acknowledge it with the cleaner and the two drivers still close enough to hear. Vale stops calling this a closed matter.",
     fail:"Vale gets to the officer first and tells her you have taken a private record. She gives you a hearing anyway, but on his terms: she asks whom you can name as a witness before she will ask him a single question."},
    {ok:"You show Lewis the council car’s reflection in a siding window and agree to leave by the lane that bends behind the warehouse. By the time the watcher notices the empty loading bay, the van is already beyond the barrier he was told to watch.",
     fail:"You find a way around the car, but the watcher sees the van turn into the lane. He calls the service gate ahead. The van still has a head start, but the clean crossing you were counting on is gone."}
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
    {ok:"You catch the lantern’s reflection where the lane bends and give the driver the signal before the near wheel sinks. The last axle clears the post as the gate swings back.",
     fail:"The van can’t make the turn before the gate swings shut. You get the people out of the vehicle and keep the dry copy above your head as you move them toward the bank."},
    {ok:"You stay at the gate and call people through by name. When the last person answers from the other side, there is nothing left for you to prove by staying.",
     fail:"Your grip slips as June reaches the far side. You get one arm over the concrete lip, and her hand closes around it before you can try again."}
  ]
};
Object.assign(STORY_PAYOFFS,{
  "shopday": [
    "Beth lets you copy the letter after covering the address with her hand. You mark the date and the reference number, then give her the original to take home.",
    "Beth writes a number on the back of a receipt. She asks you to leave a message rather than ring her house, and you agree to do exactly that."
  ],
  "valevisit": [
    "Vale says the appointments are a matter for the council. He does not seem surprised that you know about them. He leaves his card, pays for the preserves and tells you to call if you change your mind.",
    "He permits you to keep the form. Mara puts it in a folder with Beth's notice as soon as the door closes. Both documents carry the same office reference."
  ],
  "tomsearch": [
    "Mara makes a copy of the transfer list. She writes the archive box number in the margin so another person could find it without knowing either of you.",
    "Nell puts the photographs back in their envelope. “I'll bring him round,” she says. “He'll talk more easily if we're all there.”"
  ],
  "refuge": [
    "June asks for a phone, a few hours of sleep and a copy of the page with her own name. You write the requests down and make sure she knows which room can be locked from inside.",
    "Mara drives the first group to the farm, and Lenore takes a sealed envelope to a different address. You agree on a time to meet again that doesn't depend on Vale's timetable."
  ],
  "nightwork": [
    "Miriam gives you a number that can be used during daylight. You agree that a customer asking for a private word can be put in touch with the right person without being entered on another list.",
    "You arrange the reports by time and location, leaving the names in a separate envelope. Miriam notices a gap in the route and asks you to help her check it tomorrow."
  ],
  "counterplan": [
    "Mara calls the investigator from a separate telephone and arranges a meeting at the depot. She asks what paperwork will be needed before anyone leaves the shop.",
    "Ada draws a line through the usual opening hours on the sign. Nell agrees to stay by the telephone and relay requests without asking people to give their names in public."
  ]
});
function storyPayoff(s){
  const beat=s.beat;
  if(!beat||!Object.hasOwn(STORY_PAYOFFS,beat.from)||!Number.isInteger(beat.index))return "";
  if(beat.from==="offer"&&beat.index===1&&s.node==="embrace"&&s.turned)return "Miriam waits through a second silence and asks whether that’s still your answer. When you say it is, she draws the cellar door shut against the light from the yard.";
  const p=STORY_PAYOFFS[beat.from][beat.index];
  return typeof p==="string"?p:(p?(beat.ok?p.ok:p.fail):"");
}
