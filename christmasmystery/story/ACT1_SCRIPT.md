# Act I — Encounter and cutscene scripts v1.0
Target 33–35 minutes (up to 40 with discussion). Dialogue below is recordable; bracketed directions are not spoken. Recurring motifs: clock emblem with extra diamond above twelve marks, instrumental phrase of traditional The First Noel (original recording), saving a place at the table. Do not reveal their meaning yet.

## A1-01 — An Unexpected Invitation (0–4 min)
C01; physical letters; narrator and Dumbledore. CS01 runtime 50–65 seconds. [Snowy sky, wind, distant bells, owl carrying letters, warm music, castle reveal, wings and parchment.]
NARRATOR: There are certain things one expects at Christmas. Snow upon the rooftops. A fire in the grate. Perhaps a parcel or two beneath the tree. But every so often, Christmas brings something altogether unexpected.
NARRATOR: This particular Christmas Eve, somewhere between the ordinary world and the extraordinary, a rather determined owl was making its final delivery. And the letters it carried were addressed to you.
[Owl approaches; envelope close-up. Text: You have received a letter. GM pauses for physical delivery.]

PROP-001 — personalized invitation:
HOGWARTS SCHOOL OF WITCHCRAFT AND WIZARDRY
Headmaster: Albus Dumbledore
Dear [Student Name],
It is my considerable pleasure to invite you to Hogwarts for a rather extraordinary Christmas Eve.
Before beginning your formal magical education, you and your fellow students are invited to attend a special Christmas orientation, during which you will be Sorted, introduced to some of our most distinguished professors, and given an opportunity to discover a little of the magic that awaits you.
A Christmas supper will follow in the Great Hall.
No previous magical experience is necessary. Curiosity, however, is strongly encouraged.
We have saved you a place at our table.
Yours sincerely,
Albus Dumbledore, Headmaster
P.S. Do try to arrive before supper. The pudding has a rather unfortunate habit of disappearing.

E01 — extra envelope: old parchment, unusual seal, no legible recipient.
NARRATOR: But there appears to be a small problem. The owl has delivered one more letter than there are students. And this one seems to have forgotten whom it was meant for.
D01-A Report it to Professor Dumbledore (on arrival):
DUMBLEDORE: An extra letter? How curious. Our owls are generally very reliable, although one of them once delivered my correspondence to a particularly surprised badger. May I see?
[Seal close-up.]
DUMBLEDORE: Hmm. That is not our usual seal. I shall make a few inquiries. In the meantime, I think you should keep it. It did, after all, find its way to you.
State reported; positive faculty trust.
D01-B Open it and investigate:
NARRATOR: The parchment crackles as you unfold it. The handwriting is delicate, though several words have faded with age.
PROP-002 — actual letter text:
My dearest ______,
You should see Hogwarts at Christmas!
There are enchanted candles, enormous trees, and enough pudding to make even the ghosts jealous.
I have not forgotten my promise.
One day, I shall show you everything myself.
Until then, there will always be a place for you at my table.
And when you hear the Christmas bells, think of me.
With all my love,
M.
[Three notes of motif.]
NARRATOR: There is no date. No address. And where the recipient's name ought to be, the ink has almost entirely disappeared.
State opened; letterContentsKnown=true.
D01-C Keep it safe and say nothing for now:
NARRATOR: You carefully tuck the unfamiliar envelope away. For the briefest moment, the wax seal feels warm against your fingers. Then the sensation disappears.
State concealed. All branches grant C01 and letter inventory; physical envelope stays unopened unless chosen. GM can deliver manually.

## A1-02 — A Hat with Opinions (4–10 min)
E01 Great Hall welcome. [Warm music, trees, candles, enchanted snow.]
DUMBLEDORE: Welcome! Welcome to Hogwarts! I am delighted that you could join us for Christmas. Normally, we would wait until September to introduce our newest students to the castle. But September has a rather regrettable shortage of Christmas pudding.
MCGONAGALL: Headmaster.
DUMBLEDORE: Quite right, Minerva. There are other educational considerations. Tonight, you will have an opportunity to explore a few of our classrooms, meet some of our professors, and discover whether magic is quite as straightforward as you imagined. I assure you, it is not.
MCGONAGALL: Before any of that, however, you must be Sorted. Your house will be your home during your time at Hogwarts. Your fellow students will become your friends, your companions, and occasionally your most considerable source of frustration. When I call your name, please step forward.
SORTING HAT: Christmas Eve? Really? I had rather hoped to spend the evening beside the fire. Very well. Let's see what we've got.
E02 individual Sorting: preserve current algorithm, house preference, unique intro and strength. 35–45 seconds each for six; GM direct assignment fallback.
HAT-INTRO-01 Well, well. There's considerably more going on in here than I expected.
HAT-INTRO-02 Ah! An interesting mind. Though it could do with a little tidying.
HAT-INTRO-03 Hmm. You and I are going to have a rather interesting conversation.
HAT-INTRO-04 Oh, now this is promising. Rather a lot of possibilities.
HAT-INTRO-05 Goodness. You've brought quite a collection of opinions with you.
HAT-INTRO-06 Another one! Very well. Try not to think about Christmas pudding while I'm working.
HAT-INTRO-07 Interesting. You're not quite what you appear to be, are you?
HAT-INTRO-08 Ah, I recognize that sort of determination. Difficult to discourage, I imagine.
HAT-INTRO-09 A curious one. That's generally a good sign. Generally.
HAT-INTRO-10 Right. Let's see where you'll cause the least amount of trouble.
Optional questions (only if existing system needs them):
- Locked door nobody remembers: investigate; research history; gather friends; decide whether worth opening.
- Friend falsely accused: defend; discover truth; stand beside them; prove innocence.
- Extraordinary talent: courage in danger; understand unknown; help others; accomplish impossible.
HAT-GRYFFINDOR: Not easily frightened, are you? Or perhaps frightened and willing to carry on anyway. There's an important difference. Better be... GRYFFINDOR!
HAT-HUFFLEPUFF: Ah, someone who understands that the most important person in the room isn't always oneself. A rather valuable quality. HUFFLEPUFF!
HAT-RAVENCLAW: Questions upon questions. And when you finally find an answer, it seems to produce another question entirely. RAVENCLAW!
HAT-SLYTHERIN: Resourceful. Determined. And not particularly fond of being told something can't be done. SLYTHERIN!
Strength bank (descriptive, not exclusive powers):
ST-01 Observation: You notice things other people walk straight past. Don't lose that habit.
ST-02 Interpretation: You have a knack for making sense of things that seem hopelessly complicated.
ST-03 Logic: You rather enjoy discovering how things fit together, don't you?
ST-04 Creativity: When the obvious answer doesn't work, you seem quite capable of inventing another.
ST-05 Communication: You may discover that the right words can accomplish more than the strongest spell.
ST-06 Cooperation: You have an uncommon talent for bringing out the best in other people.
ST-07 Courage: You are capable of taking the first step when nobody else quite dares.
ST-08 Persistence: Once you've decided something matters, you don't give up particularly easily.
ST-09 Compassion: You understand that there is often more to someone than what they show the world.
ST-10 Resourcefulness: I suspect you'd find a way out of a room without a door.
E03 departure:
MCGONAGALL: Very good. Until supper, you may explore the designated classrooms and the courtyard. Professor Flitwick will be expecting you for a short practical lesson later this evening. You will remain together. You will observe all instructions. And under no circumstances will you follow Peeves anywhere.
DUMBLEDORE: Particularly if he insists that it is a shortcut.
MCGONAGALL: Especially then.
DUMBLEDORE: Now, off you go. The castle is full of wonderful things. Most of them entirely harmless.
MCGONAGALL: Headmaster!
[Map; four rooms accessible in flexible order.]

## A1-03 — Library of Curious Things (10–16 min)
E01 [fireplace, pages, footsteps] MADAM PINCE: First-years? I suppose someone has explained the rules. No food. No running. No unnecessary noise. And absolutely no experimental magic near the books.
MADAM PINCE: Professor Flitwick has arranged a small exhibition of historical enchanted objects for your visit. Unfortunately, someone has rearranged it. I have my suspicions about who. Find the three objects listed on this card, and do try not to rearrange anything else.
P01 hidden objects: self-writing quill, unusual hourglass, tarnished mirror. Distinct discoverable objects in illustrated environment; inspect after click. Not a three-button grid.
OBJ-01 [quill writes Kindly stop staring.] PINCE: Yes. That one has always had a rather unpleasant temperament.
OBJ-02 [sand flows upward.] PINCE: An interesting little enchantment. Entirely useless for keeping accurate time, of course.
OBJ-03 [mirror reflects warmly lit Christmas room, then fades; faint motif.] PINCE: Oh. That is peculiar. I don't recall it doing that before.
[Inspect reverse: clock emblem.] If seal inspected, NARRATOR: You recognize the design immediately. The same curious emblem appears on the seal of the extra invitation. Otherwise: There is a tiny emblem engraved on the back: a clock, with a curious mark above its dial.
Optional question: Do you know where the mirror came from?
PINCE: It belongs to the historical collection. The catalogue entry is rather old. Let me see...
[Card: Mirror, silver. Donated circa 1892. M. Vale. Enchantment unclassified.]
PINCE: There. I shall have to update that entry.
E02 PINCE: Well done. And nothing broken, either. Professor Flitwick did say you were permitted to borrow one of the exhibition objects for your practical lesson. You may take the mirror, if you wish. Carefully.
Borrow or leave for Act II retrieval. C02 always granted. Hint 1 shelves as well as desk; hint 2 highlight region; hint 3 identify remaining objects and show emblem. Journal and inventory persist.

## A1-04 — A Most Inconvenient Mix-Up (16–21 min)
E01 SNAPE: So. These are the visitors. I had been assured that this evening would involve a minimum of interruptions. Evidently, I was misinformed.
SNAPE: Someone has removed the labels from three perfectly serviceable potions and replaced them incorrectly. Before they can be used, they must be identified. You will not taste them. You will not smell them. You will not throw them at one another. I should hope that last instruction is unnecessary.
PLAYER: Are we allowed to use magic?
SNAPE: I would prefer that you use your brains first.
P01 three bottles: A labeled Warming Draught, B Cooling Elixir, C Transfer Tonic. Clues: every original label is incorrect; A does not contain Transfer Tonic; each potion appears exactly once. Answer A Cooling Elixir, B Transfer Tonic, C Warming Draught. Unique solution. Incorrect: No. Consider what each bottle cannot contain before deciding what it does. Hints: start with A; A cannot be Warming or Transfer; reveal A and let players finish.
E02 SNAPE: Correct. An encouraging absence of incompetence.
[Two cups, one steaming and one cold.]
SNAPE: Observe the Transfer Tonic. A warming potion introduces warmth. This potion does something quite different.
[Drop in cold cup; it steams as warm cup cools and frosts.]
SNAPE: The warmth has not been created. It has been moved. Something gains. Something loses. A distinction that careless practitioners frequently discover too late.
[Fireplace dims.] SNAPE: Hmm. That was not part of the demonstration.
PLAYER: What happened to the fire?
SNAPE: An irregularity in the castle's warming charms, presumably. I shall investigate. You, meanwhile, will refrain from experimenting with the tonic.
Always show demonstration and grant C03, even on bypass.

## A1-05 — Peeves and the Missing Minute (21–25 min)
E01 [Snowy courtyard, peaceful music, whistle, snowball strikes screen.]
PEEVES: Firsties! Firsties! Fresh from the Hat! One looks confused and another looks flat!
[Laugh.] Oh, splendid! New people to annoy. Tell me, little witches and wizards. Has old McGonagall given you the speech about behaving yourselves?
D05-1 Has McGonagall told you to behave yourselves?
- Yes. Especially around you. (+1) PEEVES: Especially me? Oh, how lovely! I'm practically a subject of study!
- We were hoping you'd teach us how not to. (+2) PEEVES: Apprentices! At last! This is going to be an excellent Christmas.
- She didn't mention you at all. (-1) PEEVES: DIDN'T MENTION ME? I'll have a word with her Christmas tree.
D05-2 If you could enchant one thing in the castle for Christmas, what would it be?
- Snape's chair, to sing whenever he sits down. (+2) PEEVES: Ooooooh! Musical Snivelling! I like the way you think.
- The staircases, to take people where they actually want to go. (0) PEEVES: How horribly sensible. Where's the entertainment in that?
- The Christmas pudding, so it never runs out. (+1) PEEVES: Infinite pudding! Think of the opportunities for throwing it!
E02 PEEVES: Oh, you'd have enjoyed the other one! Much stranger than you lot. Kept wandering about the corridors, listening at doors.
PLAYER: Who?
PEEVES: Dunno. Not a student. Not a ghost. And certainly not a respectable poltergeist.
PLAYER: What were they doing?
PEEVES: Asking people if they remembered a song. Asked the Fat Lady. Asked a suit of armour. Asked ME. So naturally, I sang seventeen verses of something completely different.
[Leans closer.] Didn't laugh, though. Didn't even tell me to be quiet. Just said, "That's not her voice."
[Faint melody.] Odd little creature.
D05-3 What should Peeves do about the mysterious stranger?
- Help us discover who it is. (+1) PEEVES: An investigation! With absolutely no permission whatsoever? Splendid.
- Play a harmless trick and see how they react. (+2) PEEVES: A scientific experiment involving mischief! My favorite kind.
- Leave them alone. They sound rather upset. (0; keeperConcernExpressed=true) PEEVES: Upset? Hmm. Suppose they did sound a bit miserable.
E03 PEEVES: And another thing! I was having a perfectly lovely time dropping snow down the back of a suit of armour when the courtyard clock went funny. Tick, tick, tick... nothing.
[Three ticks, silence.] Then it went on as if nothing had happened. Stole a whole minute from me, it did! And I've important things to do with my minutes.
Rapport >=4: PEEVES: Tell you what. Since you're such an entertaining collection of firsties, I'll let you in on a secret. There's an old passage near the library that the stranger keeps poking about in. If I discover anything else, you'll be the first to know. (optional passage clue; peevesFavor=true)
Rapport 1–3: PEEVES: Anyway, I'm off. There are Christmas decorations in desperate need of improvement.
Rapport <=0: PEEVES: And don't think I'm telling you where it went! You can find that out yourselves, clever-clogs!
[Laughter, snowball.] All branches grant C04. Later: high rapport volunteers shortcut, neutral gives clue after brief conversation, low asks riddle/joke first. Concern flag adds recollection of stranger's distress. Never gate completion.

## A1-06 — The Star That Shouldn't Be There (25–28 min)
E01 [Approved domed observatory; winter sky, brass telescope, enchanted chart.]
NARRATOR: From the top of the Astronomy Tower, Hogwarts seems almost impossibly peaceful. Beyond the castle, the snow-covered grounds disappear into darkness. Above you, the stars are shining.
[Use view through observatory window or dome opening; do not replace approved art.]
ON-SCREEN: Christmas observation exercise. Identify the position that completes the pattern. The enchanted chart records twelve observations during each cycle.
P01: circular chart with 12 numbered positions; repeating sequence large gold, medium silver, small copper. Positions 1–11 filled; 12 blank. Three answer options. Correct=small copper. Use size and text in addition to color. Wrong: Examine the repeating groups of three observations. Hints: compare first three with next three; identify group; complete position 12. After correct or GM skip, reveal a separate 13th point between 12 and 1, labeled XIII. This is a supernatural reveal, NOT a trick answer.
E02 [Mechanical click; brass frame glows.]
NARRATOR: The chart records your final observation. Then, just as the cycle should begin again, something unexpected happens.
[Historical annotation:] An extra interval recorded between the close of one cycle and the beginning of the next. Observation inconsistent with ordinary temporal measurement. December 1891.
NARRATOR: According to the instrument, there is a moment between two moments. An observation that should not exist.
[Faint single bell; point disappears.] NARRATOR: And then the chart returns to normal.
Grant C05; optional copy annotation. Allow speculation without explanation.

## A1-07 — A Little Christmas Magic (28–32 min)
E01 FLITWICK: Ah! Wonderful! You're here! I do hope you've been enjoying yourselves. Now, there's no need to look nervous. We won't be attempting anything particularly advanced. Not after the unfortunate incident with the Christmas crackers last year.
[Feather floats.] Many young witches and wizards imagine that powerful magic is simply a matter of one person casting a very powerful spell. But some enchantments work rather better when several people contribute. The trick is not to cast the loudest spell. It's to notice what everyone else is doing.
[Feather drifts.] Let's see whether you can manage a simple cooperative levitation charm. Everyone must take part.
P01 physical challenge: keep balloon or lightweight object aloft 30 seconds; each player contributes at least once. Clear safe area, gentle taps, no holding. GM supervises and determines completion. If balloon drops retry once or assist. Seated soft-object pass or coordinated gestures acceptable for accessibility. No digital motion tracking required.
E02 first failure: FLITWICK: Oh, very nearly! Remember, pay attention to where the others are. A good enchantment doesn't require everyone to do the same thing at the same time.
Dominating player: FLITWICK: Remarkable enthusiasm! Now let's see whether we can distribute a little of that enthusiasm among the rest of the class.
Success: FLITWICK: Splendid! Absolutely splendid! Did you notice what happened? Each of you contributed something small, and together you sustained something none of you needed to manage alone.
[Feather rises and glows.] Cooperative enchantments are rather extraordinary in that respect. When the participants contribute willingly and respond to one another, the whole charm becomes more stable. Remember that. It may prove useful someday.
Assisted: FLITWICK: An excellent first attempt! These things take practice. The important thing is that you worked together. We can consider the lesson complete.
All outcomes grant C06 and record participation. For assisted completion, explicitly retain the cooperative stabilization explanation from success.
E03 [Faint motif; feather hesitates.] FLITWICK: Curious.
[Adjusts wand.] There have been one or two rather peculiar irregularities in the castle's enchantments today. Nothing for you to worry about, I'm sure.
[Normal dinner bell.] Ah! Supper! Off you go, then. I recommend the treacle tart, if you can get to it before Professor Dumbledore.

## A1-08 — The Thirteenth Bell (32–35 min)
CS01 [Great Hall warm reveal, trees, candles, enchanted snow vanishes before food, complete warm motif, laughter and dishes. Allow ~30–45 seconds of festive atmosphere.]
DUMBLEDORE: Well! What a pleasure it is to see you all here. I trust you've enjoyed your first evening at Hogwarts, and that the castle has revealed at least a few of its secrets.
MCGONAGALL: And that none of you has been encouraging Peeves.
If high rapport: DUMBLEDORE: I did notice a suit of armour wearing a particularly fetching Christmas bonnet.
MCGONAGALL: I have already spoken to it.
DUMBLEDORE: Christmas at Hogwarts is one of my favorite occasions. There are few things more wonderful than gathering together with people who matter to us. Particularly when someone else has done the washing-up.
[Laughter.] And so, wherever you have come from, and wherever your adventures may take you... Tonight, there is a place for you here. Merry Christmas.
[Applause, food appears.]
CS02 [First normal bell; music quiets.] DUMBLEDORE: Ah. The Christmas bells.
[Exactly 12 ordinary chimes total, about 1 second apart; camera drifts toward high window or ceiling. Hold ~3 seconds silence. Thirteenth chime deeper, distorted, lingering. Music and celebratory ambience cut. No ominous music beforehand.]
CS03 [Every candle flickers.] DUMBLEDORE: No. [Quiet, involuntary.]
MCGONAGALL: Albus?
[Wave of desaturation; trees fade; decorations lose color; snow no longer vanishes; candles extinguish in sequence. Christmas song plays two notes and stops.]
FLITWICK: Good gracious... Minerva? Why is there a tree in the Great Hall?
MCGONAGALL: Filius, surely you— [Stops, looks at decorations.] I... [Pause.] I don't remember.
[Seventh letter trembles, seal glows; if mirror borrowed it shows indistinct silhouette. Distant fragment of melody.]
KEEPER (unidentified distant voice): There you are. [Pause.] Again. Just once more.
[Unnatural ticking; shadow crosses reflected Christmas room; no face.]
DUMBLEDORE: Minerva. Filius. With me, please. Quickly.
MCGONAGALL: Students, remain together!
[Fade black, three slow ticks. Title: The Thirteenth Bell. Subtitle: Christmas is slipping away.]
Clock phase extracting; preserve all flags. End V4 at natural cliffhanger or transition into A2-01 if present. No jump scare, no scream. If mirror left behind, use letter glow and distant voice alone. Do not show Keeper name in player-facing captions; label Unknown voice.
