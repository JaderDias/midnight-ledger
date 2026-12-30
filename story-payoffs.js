"use strict";

// Ordered to match each scene's complete option list, not the filtered menu.
const STORY_PAYOFFS={
  start:[
    "The driver looks down at the timetable. “The bridge is sound. It’s what happens at the far end. Last Friday I waited at the barrier until the reservoir bell rang. A man came out of the gatehouse and wanted a list of everyone on my bus. The company said I should give it to him, so on Fridays I stop here instead.” He taps your suitcase. “If you hear the bell, look below the road. It’s the barred door in the wall, not the striped arm they stop the buses with.”",
    "The old path drops between two stone walls. The stile has lost its gate, but you can still put a foot in the hollow everyone used before you. From the last rise you spot a maintenance path joining the causeway below the road. It reaches the bridge without passing the barrier."
  ],
  road:[
    "“She started carrying two sets of keys,” Lewis says. “One for doors people knew she could open, one for doors they thought they’d shut.” He puts your suitcase back in your hand. “She made me promise you’d get to her house without owing anyone a ride.”",
    "Lewis looks down at the smear his sleeve has made. “That was fresh this morning. It’s not a road crew mark, whatever anybody tells you.” He rubs the chalk dust from his cuff into his palm. “I’ve only seen those four strokes beside the addresses of occupied houses.”"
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
    {ok:"You lick the end of a pencil and add up the figures on an old gas bill with the envelope underneath. By the time you raise your head the garden is empty.",
     fail:"Your pencil rolls off the table. You catch it, but the envelope slips from under the bill, Ada’s writing facing the window. The man touches his cap and heads for the telephone box."},
    {ok:"In the polished side of the kettle you can see where the man is looking. You turn your back to him. It takes a moment to read the first line by the glow of the stove.",
     fail:"The envelope catches on a pan handle. The man has time to read the big loop of your name before you recover it. You hear the door of the telephone box slam."}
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
    "You cut between two bread stalls into Church Lane. The bell rope is still, but through the half-open door you can hear somebody pulling a chair across the stones.",
    "You follow the old boat sign downhill. The road gets quieter with every house you pass, until the loudest thing is a loose chain knocking against a mooring post."
  ],
  archive:[
    {ok:"You take a rubbing of the indentation under the signature and write the parcel number beside it. The volunteer gives you the cabinet reference, so anyone can find the original without taking your word for it.",
     fail:"Your sleeve brushes the wet ink on your copy. A long black smear runs through the name. The volunteer has to take the grants back upstairs before you can try again."},
    "The volunteer keeps his hand on the cabinet, thinking. “I’ll tell them which copy arrived first,” he says. “Tell Ada I’ll say it with my name attached this time.”"
  ],
  church:[
    {ok:"“Ada told me not to copy it,” Colm says. “The order to put it there came from the council office. I never saw a signature.” He lets you copy the date on the empty line. It’s the week she put you on the bus.",
     fail:"“I’ve had people come here with pens before.” Colm fastens the clasp on the book. You get as far as the porch before he calls after you to keep the loaf."},
    "Colm unties Ada’s paper label, flattens it between his hands, and ties it back on. “I’ll put fresh bread in every morning,” he says. “The names can stay where they are.”"
  ],
  ferry:[
    {ok:"Mara holds the board still while you mark the light below the surface and copy the room number. Seen from this bank, the pencil line points to the overflow building, not the chapel.",
     fail:"The paper splits against the edge of the board. The corner bearing the room number lands in the water. You can still see the little square of light when you shut your eyes."},
    "Mara goes first, leaning back on the rope so you can feel which knot takes the strain. You cross twice before you have to stop looking at your feet. On the way back you leave the rope within reach."
  ],
  return1:[
    "Mara pockets the shopping list and catches up with you in the lane to the archive. There’s a pencil stuck through the knot of her hair.",
    "You ask which way to the church now that the square has filled. The waitress tells you the side door sticks but the one by the vestry won’t.",
    "You borrow a pencil from the café till and head downhill. If the ferry tender drew what he could actually see, you want to stand where he stood.",
    "Mara clears a space on the table and sets down a clean sheet. “Tell me what you saw first, then what you think it means.” You put the accounts where you can look at them together."
  ],
  cafe:[
    "Mara checks the time against the clock above the counter. “I’ll help you at the shop tomorrow,” she says. “Then we can get Lewis and Nell together and ask them about that ticket.”",
    "Mara separates the vouchers and puts the return ticket in her wallet. “Then we have the original if anyone asks where it came from,” she says quietly. She writes 11:10 on the back of her notebook so you can compare it with the tape later."
  ],
  supper:[
    "Lewis turns the fourth apple in his hand. “I promised I wouldn’t tell you the boy was dead because it made the rest of the story easier,” he says. He sets it in the middle of the table. “I should have told you what happened years ago.”",
    "You remember the boy saving his best apple for the walk back down, and the sound his shoes made on the metal ladder. You say those things instead of trying to remember a face. Lewis puts down the fourth apple when you’ve finished."
  ],
  lightBill:[
    "“You’ll sign for all of them?” Venn asks. You say you will. On Tuesday Mr Pye takes your signed tally to the boatyard office. That evening he comes back to show you the credit in his rent book. “Funny thing. He wanted the original. Wouldn’t have a copy.”",
    "“I’ll call again tomorrow, after dark,” Venn says. By the time he calls, every chair in the shop is taken. Mr Pye reads out the rebate they’ve agreed on. Venn asks to speak to you alone. “Who else could have got them all in one room?”"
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
    {ok:"You hold the book flat and copy both sides of the red tab. Lenore checks the page numbers and sets the original on the table beside the carbon copies.",
     fail:"The wet corner tears as you turn it. You save the lines beside the red tab, but the sound makes the person at the file cabinet in the next room stop what they’re doing."},
    {ok:"Lenore draws a short route across the desk with her finger, stopping at two rooms and the service gate. She marks the turn on a scrap of paper for you before going to fetch the people she’s named.",
     fail:"Lenore gets as far as the first room and comes back. Somebody has moved the people without writing it down. She leaves you the ledger and goes to check the second door herself."},
    "You push the plug home. The guard answers the telephone, mutters something about the stairs and leaves his chair spinning. By the time he comes back you have every signature in your pocket. Lenore drops the plug down a drain."
  ],
  ledger:[
    "You put a clean sheet over the address column of the carbon copies and tuck them into your coat. Lenore wraps Vale’s original ledger and puts it in her satchel for safekeeping.",
    "You repeat the names until you can say them without looking down. Lenore slips the book under her coat so your hands are free. She moves toward the service corridor while you listen for the people still in the hall.",
    {ok:"You push in the plug. As the guard runs upstairs you spot a latch behind his chair. It opens onto the passage by Ada’s room. Lenore slips the book and the signed sheets into her satchel. June counts everyone through. By the time Vale turns his key, you’re on the far side of the door.",
     fail:"The guard takes the fault call. You’re still looking for the latch when he glances back and sees the book under Lenore’s arm. He calls up to the road and reads out the description on your visitor’s slip. You hear Vale’s keys."}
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
    "Miriam takes the radio out to the yard. She asks you to leave the yard door open so you can still see the van. “I’d rather talk while we both know how you can leave,” she says."
  ],
  human:[
    "June sorts the papers into two piles and takes the smaller one. You don’t ask her to justify what she leaves out. She keeps the envelope on her lap when the van pulls away.",
    "You mark the envelopes for different destinations without putting the full list on any of them. Mara checks that the two most important pages are traveling with different people."
  ],
  vigil:[
    "You take the radio frequency down to use from the shop. Miriam has you read the last digit back, and rubs it out when she hears herself mistake a six for a five. It is the first agreement tonight you can both keep without anybody handing over a key.",
    "“If I asked you to make me a vampire, would you do it?” She picks up the radio and walks you round to the mill wheel. You can feel the spray from it on your face."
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
    "Ada sits down on the step where you ask her to stop. You tell her you asked Miriam to make you a vampire. She takes off her glasses and rubs the little dents they leave. “I was going to tell you off for the banister,” she says at last.",
    "Miriam asks Ada to wait in the van. “Tell me who’s going home with her.” You count the people upstairs by name. Every time you slip back into counting heartbeats, Miriam gives you the last name again."
  ],
  plan:[
    "You mark the occupied houses first. June takes one side of Bridge Street and you take the other so no household has to wait for somebody to finish explaining across the street.",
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
     fail:"The depot clerk points to the closure order on her desk. She lets you meet the county investigator by the bus washers, off the schedule. You have until the first driver signs in to get a case number."},
    {ok:"Lenore catches the Prince’s officer in the courthouse foyer before Vale can take her aside. Two witnesses from the Camarilla watch her break the seal on the complaint. Vale stops calling this a closed matter.",
     fail:"Vale reaches the courthouse foyer first. By the time you get there, the Prince’s officer has heard his account of a stolen ledger. She wants the name of a witness before she’ll ask him a single question."},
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
    {ok:"The Prince’s officer agrees to keep the reservoir closed to Vale until the Prince hears the charge. Lenore makes her write June’s right to speak into the terms, then read it back.",
     fail:"The Prince’s officer refuses a second audience. She offers safe passage for tonight and reaches for the ledger before you’ve decided whether her promise is worth it."},
    {ok:"You name the people holding copies without giving her their addresses. The Prince’s officer stops asking for the original and starts asking what the people on the list would accept.",
     fail:"The Prince’s officer asks which of your copies can actually be authenticated. In the silence she makes safe passage the only thing she’s willing to put in writing tonight."}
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
    "He lets you keep the form. As he finds the change for his preserves, Mara writes the office reference on a folder and puts the document inside."
  ],
  "tomsearch": [
    "Mara makes a copy of the transfer list. She writes the archive box number in the margin so another person could find it without knowing either of you.",
    "Nell puts the photographs back in their envelope. “I'll bring him round,” she says. “He'll talk more easily if we're all there.”"
  ],
  "refuge": [
    "June asks for a phone and a few hours of sleep. Mara drives her to Holly Farm, then takes Ada on to Church Lane. You leave a note with the owner so June can call you when she wakes.",
    "Mara drives June to Holly Farm and Ada to Church Lane. Lenore takes the sealed evidence packet elsewhere. You agree to meet at the mill on Thursday evening if June wants to come."
  ],
  workTin:[
    "You sign for the tin. The woman on the extension asks you to read back the address. “Eighteen High Street,” you say. “If he comes asking, he can ask me.” You hear her ask someone beside her to see you safely home.",
    "“I’ll chance it,” he says. You ask how much a replacement costs and read him the IOU as you write it. “If he docks you, bring me this.” The woman on the extension waits until the door shuts. “I’ll send somebody over. Stay there a minute.”"
  ],
  pinprick:[
    "“Hands where I can see them.” Miriam spreads her fingers on the glass. You wind the plaster round your thumb with your teeth. When you’ve finished she asks whether she can pick up the bread. By the time you walk back to Ada’s house together the loaf is cool.",
    "Behind the bolt you listen to Miriam dial. “I frightened somebody,” she tells Mara. “Can you come and walk them home?” She waits on the step outside. When Mara arrives, Miriam gives her the loaf to take home with you."
  ],
  "nightwork": [
    "Miriam gives you a number that can be used during daylight. You agree that a customer asking for a private word can be put in touch with the right person without being entered on another list.",
    "You arrange the reports by time and location, keeping the names in a separate envelope. Miriam spots two drivers booked for the same street. She frees one to go back for the woman’s sister."
  ],
  "counterplan": [
    "Mara calls the county investigator from a separate telephone and arranges a meeting at the depot. She asks what paperwork will be needed before anyone leaves the shop.",
    "Ada draws a line through the usual opening hours on the sign. Nell agrees to stay by the telephone and relay requests without asking people to give their names in public."
  ]
});
const FIRST_DAWN={
  embrace:"In the shuttered room at the mill you lie down in your clothes, still picking plaster out of your cuff. You mean to ask Miriam how you’ll know when the sun comes up. You get as far as “How” and finish the question after sunset. A flake of plaster is still balanced on your thumbnail.",
  underwake:"Before dawn Ruth hands the telephone over to the day keeper. You hear a drop of rain hit the kettle. The next sound is the keeper saying goodnight. His breakfast mug is washed and upside down on the draining board. A whole day’s messages are tucked under the tin of keys.",
  trapwake:"Ruth gets you into the mill cellar before sunrise. You close your fist around the little key. When you open it again, the marks have gone from your palm. Upstairs Mara is asking who wants a lift to the shop now the sun’s down. You take the key off the string and put it in your pocket."
};
function storyPayoff(s){
  const beat=s.beat;
  if(!beat||!Object.hasOwn(STORY_PAYOFFS,beat.from)||!Number.isInteger(beat.index))return "";
  if(beat.from==="offer"&&beat.index===1&&s.node==="embrace"&&s.turned)return "Miriam waits through a second silence and asks whether that’s still your answer. When you say it is, she draws the cellar door shut against the light from the yard.";
  const p=STORY_PAYOFFS[beat.from][beat.index];
  const reply=typeof p==="string"?p:(p?(beat.ok?p.ok:p.fail):"");
  if(s.node==="counterplan"&&s.turned&&FIRST_DAWN[beat.from])return joinStory(reply,FIRST_DAWN[beat.from]);
  return reply;
}

STORY_PAYOFFS.mill.push(
  "Miriam gives the floor three taps back. A hand below slides a bolt. The trapdoor opens far enough for you to take the top rung.",
  "“The lower landing on Orchard Lane?” you ask Miriam. She says nobody at the mill made that call. You tell her where you’re going so someone else knows which silence to listen for."
);
Object.assign(STORY_PAYOFFS,{
  underwell:[
    "Ruth puts the small square key on your own ring. She asks you to leave it where you’ll think of it as a key to work, not a way of owing her.",
    "The phone rings twice. Ruth finishes taking the message before she turns back and asks you to say what you meant by after dark."
  ],
  underterms:[
    "Ruth closes the tin without taking back the key. As you reach the last rung she asks whether you want the Sunday morning shift. Her voice does not change.",
    "Ruth asks if you still mean yes now that the room is quiet. You answer without looking at the phone. Only then does she turn off the light."
  ],
  underwake:[
    "Mara flinches. You almost tell her it’s all right. Then she sits down beside you, spreads your coat across both your knees and listens while you tell her why you said yes.",
    "You ask Mara to leave the coat on the step. Ruth takes you halfway up the covered stair to show you how the bolt works from inside. When you get back to the cellar the coat is waiting."
  ],
  trap:[
    "You take the old path up instead of crossing the lit patch. When Mara comes out with the keys, you stop her making the same trip alone.",
    {ok:"At the window you see the coats and the lamp aimed at them. There is nobody to rescue. You take a step back before the floorboard can give you away.",
     fail:"There is no face behind the lamp. Someone has hung a coat on the chair. By the time you hear the door move, the man from the landing has already stepped between it and you."}
  ],
  trapwake:[
    "You ask Mara to come down. “I told him no.” You get as far as “I told him” a second time before she says, “I heard you.” She sits there until you ask for a hand up.",
    "Ruth turns the slip over. On the back Silas has printed the shop’s address for collections. You borrow her pencil and black it out. She offers to warn the people at the boatyard herself."
  ],
  firstDusk:[
    "Ada turns a saucer upside down over the other pouch. She keeps talking about bus timetables while you drink and only then asks what name she should tell people to use.",
    "You leave the ration in the cold drawer and keep the shop lights on until the last customer has gone. Ada puts the closing sign up herself so you can leave by the back."
  ],
  hungerAid:[
    "You hear the key turn over in his hand before he puts it in his pocket. Nell sends you a receipt for the next ration, without a line for what he owes.",
    "He tries the lock himself before he comes back. When he says stop, you stop. He keeps the key and asks Nell for another blanket."
  ],
  nightHunt:[
    {ok:"June waits at the landing while you talk. You come out when you said you would. The volunteer is still sitting where he can see the door open.",
     fail:"You can't get the taste out of your mind long enough to make a promise you trust. You tell June so before the volunteer arrives. The walk back does not make you less hungry."},
    "You take the ration. The blood is cold enough to hurt your teeth. When you go in to tell Mara, you’re still holding the empty bag."
  ],
  haven:[
    "Ada puts your key on the inside of her own ring so it won’t hang where the shop customers can see it. She asks what a safe knock sounds like.",
    "You bring the cot away from the rising line on the wall. Ruth leaves you to turn the bolt without naming the room to anyone else."
  ],
  caller:[
    "The messenger tries to collect the reply without reading it. June keeps her hand on the envelope until the woman has both read it and said what she is taking back.",
    "You give June the list of people still willing to meet. She leaves it folded on the counter while you decide together what each one has given you permission to say."
  ],
  darkCourt:[
    {ok:"You wait for the officer to sign June’s page before you put yours on the table. The next witness sees the signature and chooses to come inside.",
     fail:"The officer refuses to guarantee tomorrow. June leaves with the original statement rather than accepting a favor with no name on it."},
    {ok:"You lead the clerk to an entry she can check against her own files. The Prince cannot call it a rumor without calling her own clerk a liar.",
     fail:"They can’t find the shelf you name. You keep the copy. The clerk records who was present, not what the missing records prove."}
  ],
  darkNetwork:[
    {ok:"The driver goes to look for you down by the yards. Ruth turns the inn’s light off when the last person has crossed the lane.",
     fail:"He loses sight of you and sees the last visitor instead. You tell June which door he turned toward, so she can move the meeting before the next night."},
    {ok:"The woman at the end of the bench finishes giving her own account. Nobody interrupts. June takes names only from the people who raise their hands.",
     fail:"The argument spills into the yard. You get the people back inside, but the driver has seen the door and June can’t use this room again."}
  ],
  nightFinish:[
    "Ada lifts her hand off the key. You take it without writing anybody else’s name into the space beside yours.",
    "You leave the blue receiver on the hook so Ada can hear it when you ring. She gives you a paper bag with something ordinary inside."
  ]
});
Object.assign(STORY_PAYOFFS,{
  hunterLetter:[
    "The investigator fetches her coat. Ada asks her to leave the envelope turned over on the counter; there is no reason for the next person in the shop to see a government stamp.",
    "While you dial the inn, the investigator writes her own number into the margin of the request. If somebody asks to see June’s file tonight, they’ll have to start with her."
  ],
  hunterDepot:[
    {ok:"The investigator signs the restriction herself and reads it back to the clerk. It leaves June’s statement on record without opening her door to another visitor.",
     fail:"The supervisor accepts the restriction from now on, but won’t call back the copy already sent. The investigator takes down the name of the office that received it."},
    {ok:"The other office accepts a sealed transfer and sends back a receipt. The investigator checks it twice before letting the county clerk mark the case referred.",
     fail:"The receiving clerk says this needs a new signature. The investigator gets back on the phone and asks June which part of the wait she wants explained in writing."}
  ],
  hunterInn:[
    {ok:"June asks the last woman whether the number is still safe. When she says yes, June writes it down again instead of assuming it means more than yes.",
     fail:"A woman says the reviewer knew she had already called. June tells her not to apologize and stops you from promising the line can stay open tonight."},
    "You hand Ruth your refuge key. She puts it away and asks what, if anything, you need brought out before morning. June keeps the keys she already has."
  ],
  hunterDawn:[
    "Ada writes nothing in the ledger. She puts the loaf with the things that can wait until evening and asks if you still like it cut thick.",
    "Ada sets the telephone closer to her chair. She doesn’t make you name a night. You watch her leave the receiver facing out so she can find it in the dark."
  ]
});
