const scenarioTexts = [
//0
"You're standing in the hallway, looking at the lifeless body. Alex seems shaken, and the other guests are in a state of panic. Alex approaches you and whispers: Do you think it was one of us?",

//1
"Later, during dinner, the group sits in tense silence. One person speaks up: Should we all share where we were when the body was found?",

//2
"Do you tell the truth where you were?",

//3
"Someone across the table narrows their eyes and asks 'Why don’t you want us to talk? Something to hide?'",

//4
"You speak plainly, detailing your exact location and actions. Someone looks at you carefully. 'Did anyone see you there, or were you alone?'(Yes – you were alone. No – You say someone was with you.)",

//5
"You said someone was with you as other nods and continue to share their locations and actions... The night goes on and you are now in the room, trying to sleep... You heard a knock. Open the door?",

//6
"Do you defend your decision calmly?",

//7
"You explain that panic and suspicion won’t help anyone. Another person nods. 'Then let’s be honest. Who saw the victim last?' (Yes → You admit you saw the victim earlier that day. No → You stay silent, unsure if speaking up will help.)",

//8
"You lash out, frustrated by the accusations. Someone narrows their eyes. 'Why are you getting so defensive? Are you hiding something?' (Yes → You snap back, accusing them in return. No → You try to calm down and explain yourself.)",

//9
"The table falls into silence. Jade, glares at you: 'That’s enough. Do you have proof or are you just pointing fingers?'",

//10
"The tension eases slightly. Jade gently asks: 'Okay... Can you at least tell us what made you so upset?' Do you open up about your feelings?",

//11
"You open the door. It’s your close friend, Jade, looking nervous. 'Can I come in? I need to talk...' (Yes → You let Jade in to talk. No → You tell Jade now isn't the time.)",

//12
"You ignore the knock and try to sleep. The knocking stops. But now you’re uneasy. (Yes → Get up and check the hallway. No → Stay in bed and try to sleep.)",

//13
"You almost snap back frustrated by their accusations, but someone hold you back, Alex. 'Calm down, everyone stop accusing someone without evidence. Let's just rest, it's getting late'. The other nods, the tension grows... Agree with Alex?",

//14
"Some glance at you, but one person presses: 'What were they doing?' Do you tell them everything you saw?",

//15
"You stay silent. The tension grows. Someone eyes you for too long... redirect attention by asking who else saw the victim?",

//16
"You throw their suspicion right back at them, your voice sharp. 'Funny, how quick you are to blame me. What were you doing when it happened?' The room holds its breath. Do you press further(yes) or let it drop(no)?",

//17
"You take a breath, lower your tone. 'I’m not hiding anything. I just don’t like being accused without reason.' Some eyes soften, others remain wary. Do you ask everyone to take a deep breath and refocus?",

//18
"You lean forward, eyes locked on Jade. 'I know what I saw. If no one else will say it, I will' Do you describe what you 'remember'seeing… even if your memory is uncertain?",

//19
"You raise your hands slowly. 'Fine. No more accusations—yet. But we all better start talking.' Alex speaks: 'Okay, then let’s go one by one. Start with what you were doing before we found Karin's body.' Do you volunteer to go first?",

//20
"You sigh, lowering your guard. 'It’s just… everything feels like it’s falling apart. I don’t know who to trust.'Another person opens up too, a moment of shared vulnerability... Do you suggest creating a plan to keep everyone safe tonight?",

//21
"You shake your head. 'Does it matter? Talking won’t change anything.' Silence returns, and people start to drift away from the table...Later that night, the house feels too quiet. You lie in bed, staring at the ceiling, mind racing. A sudden creak outside your room jolts you upright. Footsteps—slow, uneven—stop right outside your door. Do you open the door to check, or wait silently in bed?",

//22
"You step aside, letting Jade in. She walks in slowly, eyes darting toward the shadows in the corners of your room. The door clicks shut behind her. Ask what's bothering her?",

//23
"You interrupt, 'I can’t deal with more right now.' Jade pauses, then quietly leaves the room. But something doesn't feel right. You replay Jade’s expression—nervous, almost scared. Was she trying to warn you? Or confess something? Minutes pass. Then an eerie sound breaks the stillness—a soft thud in the hallway. Do you get up and check where Jade went?",

//24
"You quietly get out of bed, every creak of the floorboard like a warning. You open the door a crack… the hallway is empty. But something doesn’t feel right. A faint sound comes from the end of the hallway… like a door creaking. Investigate?",

//25
"You stay in bed, forcing your eyes shut. But sleep doesn’t come easily. Every sound feels louder. Your mind races, imagining footsteps, shadows, danger… You dream of someone standing over your bed—but when you wake up, your door is slightly open... Do you get up to check the hallway (Yes), or pretend you didn’t see it and stay still (No)?",

//26
"'Alex is right. We’re exhausted. We’ll get nowhere like this.' You back down, and the group quietly disperses... You’re alone in your room when you hear a muffled sound outside… check it?",

//27
"'Rest? After what just happened?' you say, standing firm. 'We need answers now.' Some look uneasy... A few stay behind, unwilling to sleep. Tension simmers among those who remain… Take the lead and ask who was the last to see the Karin (Yes), or wait for someone else to speak first (No)?",

//28
"You recount every detail—the victim’s last words, their mood, even who they seemed nervous around. Ree goes quiet. You notice their hands trembling. Confront them?",

//29
"You hesitate and offer only vague information, skipping parts you think might stir suspicion or fear. Eriz voice cuts through: 'You’re hiding something. Why?' Defend yourself (yes) or deflect and accuse them (no)?",

//30
"You clear your throat and ask, 'Did anyone else see the victim today?' Yuri reluctantly admits, 'I did… but only briefly.' Press Yuri for more details?",

//31
"You keep your mouth shut, letting the suspicion grow. You can feel the weight of everyone’s eyes. Jade speaks up: 'We’re all dancing around the truth. This isn’t helping' Speak up?",

//32
"You lean forward. 'Answer me. Where were you? You seem awfully eager to deflect.' The person stammers, caught off guard. Tension rises. Eriz bangs their fist on the table. 'Enough! We’re not getting anywhere like this.' Back down? ",

//33
"You sit back, eyes still locked on them, but say nothing more. The room slowly exhales. The moment passes, but suspicion lingers. Alex quietly suggests, 'We should stop this before it gets worse…' Take a break?",

//34
"You glance around the table. 'Let’s just… breathe. This isn’t helping anyone.' A few nod. The tension eases, if only slightly. Jade speaks up. 'Maybe we start over. One at a time. Who last saw the victim?' All eyes shift—slowly, cautiously—toward you. Remain silent?",

//35
"You remain quiet, letting the silence settle. The mood remains thick, the distrust unresolved. Eriz breaks the silence: 'We’re all acting like strangers. That’s exactly what the killer wants.' Speak up (yes) or stay silent (no)?",

//36
"You speak with conviction, describing a scene that feels real—shadows moving, a muffled sound, someone near the body… but the details are oddly fragmented. Alex nods, 'That sounds like evidence,' while Yuri quietly whispers, 'That doesn’t match what I saw…'",

//37
"You falter. 'Actually... I’m not sure anymore.' A silence follows. You feel eyes on you, judging. Jade frowns. 'How could you not be sure? You said you knew…'",

//38
"You nod. 'I’ll go.' You recount your steps, carefully avoiding the parts you’re unsure of. Some people nod, others exchange glances. Yuri quietly asks, 'Why did you skip the part between 7 and 8 PM?'",

//39
"You fold your arms. 'Let someone else start.' Jade raises an eyebrow, but says nothing. There's something in her eyes that you couldn't quite understand. Eriz begins to speak. Alex whispers: 'why you didn't speak up? something wrong?'",

//40
"'Then let’s stick together. No one’s alone tonight. We make a rotation, we keep lights on, and no more secrets.' There’s a mix of relief and tension as the group agrees. Jade looks at you. 'You’re taking charge now? That’s new…'",

//41
"It’s not your job to fix this. Let someone else step up. You look away as the moment slips by. Someone mutters, 'So… we’re just going to sit here and wait for another body?'",

//42
"Heart pounding, you pull the door open—only to find Jade standing there, half-asleep, holding a glass of water. “I… I thought this was the bathroom,” she mumbles. Jade stares at you a moment longer. 'You okay?' she asks.",

//43
"You hold your breath, listening. The footsteps fade. You don’t know if it was real or just your imagination. Either way, you don’t sleep much that night. Morning comes. Eriz mentions hearing strange sounds last night… and Alex is missing.",

//44
"She sits at the edge of your bed, clasping her hands tightly. 'It’s just—something doesn’t feel right. Earlier, I saw someone near the stairs... they were just standing there, watching. But when I looked again, they were gone. I think it's Alex. I'm not sure'",

//45
"You tell Jade now's not the time and you needed rest. There’s a long pause. Her expression shifts—hurt? Fear? It’s hard to tell in the dim light. 'Alright… I just thought you'd want to know what I remembered.' She turns and walks away down the hall, disappearing into the shadows.",

//46
"You crack your door open. The hallway is dim. A shadow disappears around the corner—was that Jade? Or… someone else?",

//47
"You roll over, pulling the covers tighter. It’s just your imagination. But sleep never comes. Morning comes. A scream shatters the silence. Jade’s body was found—in the bathroom.",

//48
"You step into the hallway, heart pounding. The bathroom door is slightly ajar. You push it open— you saw a small stained fabric on the floor. Leave quickly (yes) or investigate further (no)?",

//49
"You close the door slowly and press your back against it. It’s probably nothing. Probably. But something scratches faintly at the back of your mind—regret? fear? You try to sleep again. Morning comes with a scream—Jade is dead.",

//50
"You slowly rise and inch toward the door. A shadow moves across the hall—Your breath catches— 'Hey,' a voice whispers. You flinch. It’s Jade, standing at the bathroom door, rubbing her eyes.'Sorry... couldn’t sleep either. Did I wake you?'",

//51
"The door creaks slightly… then stops. Nothing follows. But you don’t sleep again. Morning sunlight finally spills in. Screams echo from the hallway. You open the door to check it— Jade's body found in the bathroom. Lifeless.",

//52
"You slip out of bed and move silently toward the door. The hallway looks empty, until— A shadow moves at the far end, quickly disappearing around the corner. You step out and follow, heart pounding. But when you turn the corner—nothing. Something was there. Or someone. You hear footsteps returning. Hide?",

//53
"The sound doesn’t come again… but something outside shifts. A door quietly clicks. You lie awake for hours, staring at the ceiling, unsure if you missed something important.",

//54
"You clear your throat. 'Who saw Karin last? Don’t lie.' There's a pause, then Yuri mutters, 'I did. Earlier. Just briefly.'Others exchange glances, nervous energy crackling. Press Yuri further or shift to other person?",

//55
"You sit back, watching. The silence stretches…Finally, Yuri speaks, voice cracking: 'This is insane. But I did see them. By the hallway.'",

//56
"You step closer. 'You’re shaking. Why? Did they say something to you?' Ree stiffens. 'I—I don’t know what you’re talking about.' The tension in the room spikes. ",

//57
"You say nothing, just watch. The others shift uncomfortably. Ree eventually mutters, 'They were scared. They said… someone was following them.'",

//58
"You raise your voice slightly. 'I’m not hiding anything. I just didn’t think everything needed to be said yet. We’re all shaken.' The room stays quiet. Eriz nods slowly.",

//59
"You narrow your eyes. 'how quick you are to turn the blame. What are you so desperate to hear?' Murmurs ripple through the group. Eriz steps back, frowning. Yuri suggests splitting up for the night. Do you agree or insist everyone stay together?",

//60
"Yuri fidgets. 'They were near the kitchen… said they were going to check something. That’s all.' Jade chimes in, contradicting Yuri’s story—do you side with Yuri (yes) or stay neutral(no)?",

//61
"You nod. 'Thanks, Yuri. Anyone else?' Some tension releases in the room, but you notice Yuri glance at the floor, jaw tight. Jade confesses seeing the victim too—but their story doesn’t match Yuri’s.",

//62
" Jade crosses her arms. Eriz interrupts with a shocking accusation. Do you defend yourself(yes) or turn it back on them(no)?",

//63
"You sit back. 'Maybe Eriz is right… We’re not helping anyone like this.' Eriz nods, some tension lifts, but suspicion still lingers in the air. Later, Jade quietly pulls you aside—'I think I know who’s lying…'",

//64
"You didn't back down. 'We can’t stop just because it’s uncomfortable. Someone here knows more than they’re saying.' Eriz glares at you. 'Then you better be damn sure' The person you accused, Eriz, suddenly breaks down, saying something that changes everything…",

//65
"Others slowly get up and leave in pairs. You're left with your thoughts… and the growing unease. As you head to your room, you hear hushed whispers from the hallway…",

//66
"You hesitate, then shrug. Jade leans closer. 'Did Karin say anything suspicious?' Her voice is soft, but her stare is unblinking...",

//67
"'I think Eriz is right, we need to trust each other or at least try to'",

"",

];

const scenarios = [
{ textIndex: 0, yes: { next: 1, mentalChange: -10, trustChange: +5 }, no: { next: 1, mentalChange: -5, trustChange: -5 } },

{ textIndex: 1, yes: { next: 2, mentalChange: -5, trustChange: +5 }, no: { next: 3, mentalChange: -10, trustChange: -10 } },

{ textIndex: 2, yes: { next: 4, mentalChange: -5, trustChange: +5 }, no: { next: 5, mentalChange: -10, trustChange: -5 } },

{ textIndex: 3, yes: { next: 6, mentalChange: 0, trustChange: +5 }, no: { next: 7, mentalChange: -10, trustChange: -10 } },

{ textIndex: 4, yes: { next: 8, mentalChange: -5, trustChange: -10 }, no: { next: 9, mentalChange: +5, trustChange: +5 } },

{ textIndex: 5, yes: { next: 11, mentalChange: -5, trustChange: +10 }, no: { next: 12, mentalChange: +5, trustChange: 0 } },

{ textIndex: 6, yes: { next: 10, mentalChange: 0, trustChange: +5 }, no: { next: 13, mentalChange: -10, trustChange: -10 } },

{ textIndex: 7, yes: { next: 14, mentalChange: +5, trustChange: +10 }, no: { next: 15, mentalChange: -10, trustChange: -5 } },

{ textIndex: 8, yes: { next: 16, mentalChange: -5, trustChange: -10 }, no: { next: 17, mentalChange: -5, trustChange: +5 } },

{ textIndex: 9, yes: { next: 18, mentalChange: -5, trustChange: -10 }, no: { next: 19, mentalChange: +5, trustChange: +5 } },

{ textIndex: 10, yes: { next: 20, mentalChange: +10, trustChange: +10 }, no: { next: 21, mentalChange: -10, trustChange: -5 } },

{ textIndex: 11, yes: { next: 22, mentalChange: +5, trustChange: +10 }, no: { next: 23, mentalChange: -5, trustChange: -10 } },

{ textIndex: 12, yes: { next: 24, mentalChange: -5, trustChange: 0 }, no: { next: 25, mentalChange: -10, trustChange: 0 } },

{ textIndex: 13, yes: { next: 26, mentalChange: +5, trustChange: +5 }, no: { next: 27, mentalChange: -10, trustChange: -5 } },

{ textIndex: 14, yes: { next: 28, mentalChange: -5, trustChange: +10 }, no: { next: 29, mentalChange: -5, trustChange: -5 } },

{ textIndex: 15, yes: { next: 30, mentalChange: 0, trustChange: +5 }, no: { next: 31, mentalChange: -5, trustChange: -10 } },

{ textIndex: 16, yes: { next: 32, mentalChange: -5, trustChange: +5 }, no: { next: 33, mentalChange: +5, trustChange: -5 } },

{ textIndex: 17, yes: { next: 34, mentalChange: +5, trustChange: +10 }, no: { next: 35, mentalChange: 0, trustChange: -5 } },

{ textIndex: 18, yes: { next: 36, mentalChange: -10, trustChange: +10 }, no: { next: 37, mentalChange: +5, trustChange: -10 } },

{ textIndex: 19, yes: { next: 38, mentalChange: -5, trustChange: +10 }, no: { next: 39, mentalChange: 0, trustChange: -5 } },

{ textIndex: 20, yes: { next: 40, mentalChange: +5, trustChange: +10 }, no: { next: 41, mentalChange: -5, trustChange: -5 } },

{ textIndex: 21, yes: { next: 42, mentalChange: -5, trustChange: +5 }, no: { next: 43, mentalChange: -10, trustChange: 0 } },

{ textIndex: 22, yes: { next: 44, mentalChange: -5, trustChange: +5 }, no: { next: 45, mentalChange: -5, trustChange: -10 } },

{ textIndex: 23, yes: { next: 46, mentalChange: -5, trustChange: +5 }, no: { next: 47, mentalChange: -10, trustChange: -10 } },

{ textIndex: 24, yes: { next: 48, mentalChange: -5, trustChange: +5 }, no: { next: 49, mentalChange: -10, trustChange: -5 } },

{ textIndex: 25, yes: { next: 50, mentalChange: 0, trustChange: +10 }, no: { next: 51, mentalChange: -15, trustChange: -5 } },

{ textIndex: 26, yes: { next: 52, mentalChange: -5, trustChange: 0 }, no: { next: 53, mentalChange: -10, trustChange: -5 } },

{ textIndex: 27, yes: { next: 54, mentalChange: -5, trustChange: +5 }, no: { next: 55, mentalChange: 0, trustChange: 0 } },

{ textIndex: 28, yes: { next: 56, mentalChange: -5, trustChange: -5 }, no: { next: 57, mentalChange: -5, trustChange: +5 } },

{ textIndex: 29, yes: { next: 58, mentalChange: -5, trustChange: +5 }, no: { next: 59, mentalChange: -10, trustChange: -10 } },

{ textIndex: 30, yes: { next: 60, mentalChange: -5, trustChange: +5 }, no: { next: 61, mentalChange: +5, trustChange: +10 } },

{ textIndex: 31, yes: { next: 62, mentalChange: -5, trustChange: -5 }, no: { next: 62, mentalChange: -5, trustChange: -5 } },

{ textIndex: 32, yes: { next: 63, mentalChange: +5, trustChange: +5 }, no: { next: 64, mentalChange: -5, trustChange: -5 } },

{ textIndex: 33, yes: { next: 65, mentalChange: +5, trustChange: +5 }, no: { next: 65, mentalChange: -5, trustChange: -5 } },

{ textIndex: 34, yes: { next: 66, mentalChange: -5, trustChange: +10 }, no: { next: 66, mentalChange: +5, trustChange: -5 } },

{ textIndex: 35, yes: { next: null, mentalChange: -5, trustChange: +5 }, no: { next: null, mentalChange: +5, trustChange: -5 } },

];

let current = 0;
let mental = 100;
let trust = 50;

let gameStartTime;
let gameTimerInterval;

function startGameTimer() {
  gameStartTime = Date.now();
  gameTimerInterval = setInterval(updateGameTimer, 1000);
}

function updateGameTimer() {
  const now = Date.now();
  const elapsedSeconds = Math.floor((now - gameStartTime) / 1000);
  const minutes = Math.floor(elapsedSeconds / 60);
  const seconds = elapsedSeconds % 60;
  document.getElementById("gameTimer").textContent = `Time: ${minutes}m ${seconds}s`;
}

function stopGameTimer() {
  clearInterval(gameTimerInterval);
}

const dialogueEl = document.getElementById("dialogue");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const mentalFill = document.getElementById("mentalFill");
const trustFill = document.getElementById("trustFill");
const introScreen = document.getElementById("introScreen");
const startBtn = document.getElementById("startBtn");

function setButtonsDisabled(state) {
yesBtn.disabled = state;
noBtn.disabled = state;
yesBtn.style.pointerEvents = state ? "none" : "auto";
noBtn.style.pointerEvents = state ? "none" : "auto";
yesBtn.style.opacity = state ? 0.5 : 1;
noBtn.style.opacity = state ? 0.5 : 1;
}

function restartGame() {
  current = 0;
  mental = 100;
  trust = 50;
  introScreen.style.display = "none";
  updateDisplay();
}

function typeText(text, element, callback) {
element.textContent = "";
setButtonsDisabled(true);
let i = 0;

function typeChar() {
if (i < text.length) {
element.textContent += text.charAt(i);
if (!/\s/.test(text.charAt(i))) {

}  
  i++;  
  setTimeout(typeChar, 30);  
} else {  
  setButtonsDisabled(false);  
  if (callback) callback();  
}

}

typeChar();
}

function updateDisplay() {
const scenario = scenarios[current];
typeText(scenarioTexts[scenario.textIndex], dialogueEl);
updateBar(mentalFill, mental);
updateBar(trustFill, trust);
}

function updateBar(bar, value) {
bar.style.width = value + "%";
bar.classList.add("stat-change");
setTimeout(() => bar.classList.remove("stat-change"), 300);
}

function handleChoice(choice) {
const scenario = scenarios[current];
const result = scenario[choice];
if (result) {
mental = Math.max(0, Math.min(100, mental + result.mentalChange));
trust = Math.max(0, Math.min(100, trust + result.trustChange));
}

if (mental <= 0) {
typeText("You lost control. Mental breakdown. Game Over.", dialogueEl, () => {
});
setButtonsDisabled(true);
updateBar(mentalFill, 0);
stopGameTimer();
yesBtn.style.display = "none";
noBtn.style.display = "none";
return;
}

if (trust <= 0) {
typeText("No one trusts you anymore. You're isolated. Game Over.", dialogueEl, () => {
});
setButtonsDisabled(true);
updateBar(trustFill, 0);
stopGameTimer();
yesBtn.style.display = "none";
noBtn.style.display = "none";
return;
}

if (result && result.next !== null) {
current = result.next;
updateDisplay();
} else {
setButtonsDisabled(true);
}
}

yesBtn.addEventListener("click", () => handleChoice("yes"));
noBtn.addEventListener("click", () => handleChoice("no"));

startBtn.addEventListener("click", () => {
introScreen.style.display = "none";
startGameTimer();
updateDisplay();
});

