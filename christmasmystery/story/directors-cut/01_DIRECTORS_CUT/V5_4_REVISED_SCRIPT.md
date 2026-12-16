# V5.4 Director’s Cut — complete replacement narrative
Source: Act I v1.1 and Acts II/III v1.0; preserve existing technical IDs, map new line suffixes to current implementation. Brackets are staging, not speech. No unchosen player speech.

# Act I — Encounter and cutscene scripts v1.1
Target 33–35 minutes (up to 40 with discussion). Dialogue below is recordable; bracketed directions are not spoken. Recurring motifs: clock emblem with extra diamond above twelve marks, instrumental phrase of traditional The First Noel (original recording), saving a place at the table. Do not reveal their meaning yet.

## A1-01 — An Unexpected Invitation (0–4 min)
C01; physical letters; narrator and Dumbledore. CS01 runtime 50–65 seconds. [Castle title fades to an ordinary family home: lit tree, wrapped gifts, frosted window. Owl silhouette crosses window; wings and parchment. Pause for physical delivery, then transition to snowy castle approach after letters.]
NARRATOR: There are certain things one expects at Christmas. Snow upon the rooftops. A fire in the grate. Perhaps a few Christmas presents beneath the tree. But every so often, Christmas brings something altogether unexpected.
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
DUMBLEDORE: An extra letter? How very curious. Owls seldom make mistakes. They do, however, have rather firm opinions about where things belong. Let us have a look.
[Seal close-up.]
DUMBLEDORE: Not our usual seal. And considerably older than our usual stationery. I shall make a few inquiries. Keep it safe, if you would. A letter without a name is still somebody’s letter.
State reported; positive faculty trust once; sealInspected=true because close-up is shown. Return letter to inventory unopened.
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
State opened; letterContentsKnown=true. Show seal close-up before unfolding; sealInspected=true.
D01-C Keep it safe and say nothing for now:
NARRATOR: You carefully tuck the unfamiliar envelope away. For the briefest moment, the wax seal feels warm against your fingers. Then the sensation disappears.
State concealed. All branches grant C01 and letter inventory; physical envelope stays unopened unless chosen. GM can deliver manually.
I01 Optional button: Examine the wax seal (before decision or later from inventory). [Enlarge twelve-mark clock with extra diamond; no opening.] NARRATOR: The seal shows a clock face with a small mark above its dial. It is unlike the crest on your other invitations. Set sealInspected=true; record image and description. If mirror emblem known, enable comparison. Button: Return to letter. No trust change. Later Read letter button explicitly opens it, displays PROP-002 and sets letterContentsKnown=true without changing original letterChoice. Reporting chosen before arrival is pending until arrival; apply trust once. Confirm inventory and report status visibly.

## A1-02 — A Hat with Opinions (4–10 min)
E01 Great Hall welcome. [Warm music, trees, candles, enchanted snow.]
DUMBLEDORE: Welcome to Hogwarts! How lovely to have you here. We generally receive our new students in September, a perfectly respectable month with one serious defect: a complete absence of Christmas pudding.
MCGONAGALL: Headmaster. We have not yet Sorted them, let alone fed them.
DUMBLEDORE: Quite right, Minerva. Tonight you may meet our professors and explore a little. Bring your curiosity. It is a surprisingly useful piece of school equipment, and considerably lighter than a cauldron.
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
MCGONAGALL: Especially then. [Looks over spectacles.]
DUMBLEDORE: Off you go, then. Hogwarts is particularly good at surprising people who think they know what to expect. Most pleasantly, I should add.
MCGONAGALL: Headmaster!
[Map; four rooms accessible in flexible order.] Show each confirmed house and strength on student card; never voice an unselected answer. Map shows completion status; selecting a room opens it, returning preserves discoveries.

## A1-03 — Library of Curious Things (10–16 min)
[NARRATOR: Shelves rise into the shadows. Somewhere among them a book gives a tiny sneeze. Hold two seconds; allow optional inspection before the task.]
E01 [Fireplace, pages, footsteps.] MADAM PINCE: First-years? No food. No running. No experimental magic near the books.
MADAM PINCE: Professor Binns has arranged an exhibition of historical enchanted objects. He selected three historical objects for your Christmas orientation. Their descriptions are on this card. Look about if you wish, but do try not to rearrange anything.
P01 [Approved Library background; three distinct hotspots; found count. Each tap opens an inspection panel; return resumes remaining targets.]
OBJ-01 [Quill writes “Kindly stop staring.”] PINCE: Yes. That one has always had a rather unpleasant temperament.
OBJ-02 [Sand flows upward.] PINCE: An interesting little enchantment. Entirely useless for keeping accurate time, of course.
OBJ-03 / M01 [Discovery] Enlarged tarnished silver mirror, ordinary library reflection. Button: Examine the mirror.
M02 [Mandatory event] Ordinary reflection holds 1 second; dissolve over 0.5 seconds into a warm historical Christmas room: tree, hearth, table, no identifiable people. Hold 3 seconds; faint three-note motif. Dissolve back over 0.5 seconds. Caption: “The reflection changes to a Christmas room that is not the library.”
PINCE (after event): Good heavens. That was not this room. It usually reflects nothing more remarkable than the dust on my shelves.
[Button: Turn the mirror over. Do not close until event and emblem shown; GM may reveal both directly.]
M03 [Reverse] Flip or crossfade to engraved clock with twelve marks and extra diamond. NARRATOR: A tiny clock is engraved on the back. Above its dial is a curious extra mark.
[Grant C02; journal confirmation. mirrorEmblemSeen=true.]
If sealInspected: NARRATOR: The design matches the seal on the extra letter. [Show both; mark emblemMatchKnown=true.]
Otherwise: NARRATOR: The engraving is unusually precise. [Optional button Examine the letter’s seal; show seal and mirror together only after inspection; no assumption of recognition.]
M04 [Optional research] PINCE: Every object in this collection has a catalogue entry. The older ones are in a ledger somewhere behind my desk.
Choices: Check the historical catalogue / Return to the collection.
On Check: PINCE: Silver mirror... yes, here it is. Donated around 1892. M. Vale. No enchantment recorded. A remarkably unhelpful description.
[Card: “Mirror, silver. Donated circa 1892. M. Vale. Enchantment unclassified.” catalogueKnown=true; optional journal entry. Back to collection.]
On Return: [Close inspection; no research flag; catalogue remains available from Library until supper.]
E02 [After all three objects found or GM completed, M02–M03 witnessed.] PINCE: Well done. And nothing broken, either. Professor Binns authorized supervised loans from this exhibition. You may take it, or I can keep it here for you. Carefully, either way.
D04-A Borrow the mirror. PINCE: Very well. I shall put your names in the loan ledger. Do bring it back in one piece. [Inventory: Tarnished mirror added; mirrorBorrowed=true; mirrorLocation=party.]
D04-B Leave it in the collection. PINCE: Sensible enough. I shall keep it at my desk if you need another look. [Journal: Mirror available at library desk; mirrorBorrowed=false; mirrorLocation=library.]
[Return to map. Revisiting permits inspection, research and retrieval; no repeat reward.]
Hints: 1 Examine shelves as well as desk. 2 Highlight undiscovered target region. 3 Show remaining targets and complete inspections, including mirror event and reverse. GM skip grants C02 after equivalent reveal; offer borrow/leave or record library availability. No optional research invented. Fallback: ordinary–Christmas–ordinary stills with captions and reaction. Never show Mara/Elspeth portraits here.

## A1-04 — A Most Inconvenient Mix-Up (16–21 min)
[NARRATOR: The stone classroom smells of herbs and warm brass. A row of stoppered bottles waits on the bench.]
E01 SNAPE: So. These are the visitors. I had been assured that this evening would involve a minimum of interruptions. Evidently, I was misinformed.
SNAPE: Someone has rearranged my labels. I had intended to correct them myself, but since you are here, let us see whether you can recognize an elementary mistake. Match each bottle to its contents. No tasting, smelling or spells. I would prefer that you use your brains first.
P01 [Three distinct bottles; original labels remain visible beside new answer slots. Reference card and inspectable close-ups available throughout.]
SNAPE: Each potion appears once. Every original label is wrong. The properties of the sealed bottles are listed beside them. You have everything you need.
[Reference card: Cooling Elixir leaves persistent frost on the OUTSIDE of its sealed bottle at room temperature. Warming Draught alone keeps a brass test strip above room temperature. Transfer Tonic does neither in a sealed bottle; it requires two vessels to transfer warmth. All three have stood at room temperature. The attached strips read COLD, ROOM, or WARM; no touching required.]
A: squat round bottle, original Warming Draught label, visible frost crystals on exterior, strip COLD. Inspect: “Frost crystals remain on the outside of the sealed glass.”
B: tall faceted bottle, original Cooling Elixir label, dry glass, strip ROOM. Inspect: “Dry glass; test strip reads ROOM.”
C: short square bottle, original Transfer Tonic label, dry glass, strip WARM with rising heat icon. Inspect: “Dry glass; test strip reads WARM.”
[Objective: Assign Cooling Elixir, Warming Draught, Transfer Tonic exactly once. Evidence always available; inspect opens zoom and caption, not a hidden clue.]
Optional specialty button: Ask [eligible student's name] to examine the frost. [No student voice.] NARRATOR: [Name]'s careful examination draws attention to the frost on Bottle A. Only Cooling Elixir produces persistent frost. The WARM strip on C identifies Warming Draught; B is the remaining potion. [Highlight frost and reference sentence; record assistance once. If no eligible specialty, use Ask for a hint. Do not hard-code Cordelia or invent a power.]
Incomplete/duplicate: UI “Use each potion name once before submitting.” No penalty. Incorrect complete: SNAPE: No. The old labels are all wrong. The frost and the WARM strip are evidence. The old labels are not. Preserve answers.
Hints H1: Inspect the glass and test strips. H2: A has frost, so it is Cooling Elixir; C has a WARM strip. H3: C is Warming Draught; B is Transfer Tonic. GM reveal uses same evidence; mark assisted separately.
Solution: A Cooling Elixir, B Transfer Tonic, C Warming Draught.
E02 Correct: SNAPE: Correct. An encouraging absence of incompetence.
Assisted: SNAPE: Now that the labels are correct, observe carefully.
[Two cups: left donor steaming, right recipient cold. Labels “Warm cup” and “Cold cup”. Hold 1 second.]
SNAPE: Observe the Transfer Tonic. A warming potion introduces warmth. This potion does something quite different.
[One drop in cold cup; over 2 seconds left steam disappears and frost forms on rim while right cup begins steaming. Hold 2 seconds; both changes visible together. Caption: “The warm cup cools as the cold cup warms.”]
SNAPE: The warmth has not been created. It has been moved. Something gains. Something loses. A distinction that careless practitioners frequently discover too late.
[Grant C03. Optional Compare the cups: show before/after side by side; journal deduction.]
[Fireplace dims AFTER demonstration, separate cue.] SNAPE: Hmm. That was not part of the demonstration. An irregularity in the castle's warming charms, presumably. I shall investigate. You, meanwhile, will refrain from experimenting with the tonic.
[Return to map. Always show demonstration and grant C03 on bypass. Do not imply tonic caused castle-wide failure.]

## A1-05 — Peeves and the Missing Minute (21–25 min)
[NARRATOR: Snow lies along the cloister arches. Somewhere a suit of armour is humming through its visor.]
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
PEEVES: No idea who it was. Not a student. Not a ghost. And certainly not a respectable poltergeist.
PEEVES: Kept asking people if they remembered a song. Asked the Fat Lady. Asked a suit of armour. Asked ME. So naturally, I sang seventeen verses of something completely different.
[Leans closer.] Didn't laugh, though. Didn't even tell me to be quiet. Just said, "That's not her voice."
[Faint melody.] Odd little creature. [Grant C04 before D05-3; pause for discussion. Never voice unselected answers.]
D05-3 What should Peeves do about the mysterious stranger?
- Help us discover who it is. (+1) PEEVES: An investigation! With absolutely no permission whatsoever? Splendid.
- Play a harmless trick and see how they react. (+2) PEEVES: A scientific experiment involving mischief! My favorite kind.
- Leave them alone. They sound rather upset. (0; keeperConcernExpressed=true) PEEVES: Upset? Hmm. Suppose they did sound a bit miserable. Kept listening as though they expected someone to answer.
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
[Prepared card signed Professor Sinistra; telescope slowly turns.]
ON-SCREEN: Christmas observation exercise — Professor Sinistra. For our Christmas visitors: this teaching instrument divides each observation cycle into twelve equal positions. Complete the repeating sequence to calibrate it. Identify the position that completes the pattern. The enchanted chart records twelve observations during each cycle.
P01: circular chart with 12 numbered positions; repeating sequence large gold, medium silver, small copper. Positions 1–11 filled; 12 blank. Three answer options. Correct=small copper. Use size and text in addition to color. Wrong: Examine the repeating groups of three observations. Hints: compare first three with next three; identify group; complete position 12. After correct or GM skip, reveal a separate 13th point between 12 and 1, labeled XIII. This is a supernatural reveal, NOT a trick answer.
E02 [Mechanical click; brass frame glows.]
NARRATOR: The chart records your final observation. Then, just as the cycle should begin again, something unexpected happens.
[Historical annotation:] An extra interval recorded between the close of one cycle and the beginning of the next. Observation inconsistent with ordinary temporal measurement. December 1891.
NARRATOR: According to the instrument, there is a moment between two moments. An observation that should not exist. The instrument was calibrated correctly; the extra point is not a missing answer.
[Faint single bell; point disappears.] NARRATOR: And then the chart returns to normal.
Grant C05 automatically, including date 1891. Button: Save a copy of the annotation; show document image and “Annotation saved”; chartAnnotationSaved=true. If mirror or letter emblem seen, offer Compare chart and clock mark; otherwise defer until known. Show both extra positions without claiming causation. Allow speculation without explanation.

## A1-07 — A Little Christmas Magic (28–32 min)
[NARRATOR: In a quiet corner of the Great Hall, a feather hangs above a table without a thread in sight.]
E01 FLITWICK: Ah! Wonderful! You're here! I do hope you've been enjoying yourselves. Now, there's no need to look nervous. We won't be attempting anything particularly advanced. Not after the unfortunate incident with the Christmas crackers last year.
[Feather floats.] Many young witches and wizards imagine that powerful magic is simply a matter of one person casting a very powerful spell. But some enchantments work rather better when several people contribute. The trick is not to cast the loudest spell. It's to notice what everyone else is doing.
[Feather drifts.] Let's see whether you can manage a simple cooperative levitation charm. Everyone who wishes may take part. Wingardium Leviosa!
P01 physical challenge: keep balloon or lightweight object aloft 30 seconds; each player contributes at least once. Clear safe area, gentle taps, no holding. GM supervises and determines completion. If balloon drops retry once or assist. Seated soft-object pass or coordinated gestures acceptable for accessibility. No digital motion tracking required.
E02 first failure: FLITWICK: Oh, very nearly! Remember, pay attention to where the others are. A good enchantment doesn't require everyone to do the same thing at the same time.
Dominating player: FLITWICK: Remarkable enthusiasm! Now let's see whether we can distribute a little of that enthusiasm among the rest of the class.
Success: FLITWICK: Splendid! Absolutely splendid! Did you notice what happened? Each of you contributed something small, and together you sustained something none of you needed to manage alone.
[Feather rises and glows.] Cooperative enchantments are rather extraordinary in that respect. When the participants contribute willingly and respond to one another, the whole charm becomes more stable. Remember that. It may prove useful someday.
Assisted: FLITWICK: An excellent first attempt! These things take practice. The important thing is that you worked together. We can consider the lesson complete.
All outcomes grant C06. Assisted completion plays cooperative stabilization explanation from success, starting “Cooperative enchantments…” GM records actual participants only; do not claim universal success if not observed. Show lesson complete and participation recorded. No repeat reward.
E03 [Faint motif; feather hesitates.] FLITWICK: Curious.
[Adjusts wand.] There have been one or two rather peculiar irregularities in the castle's enchantments today. Nothing for you to worry about, I'm sure.
[Normal dinner bell.] Ah! Supper! Off you go, then. I recommend the treacle tart, if you can get to it before Professor Dumbledore.

## A1-08 — The Thirteenth Bell (32–35 min)
CS01 [Button: Join Christmas supper. Available when C01–C06 and orientation completion confirmed; GM can resolve missing encounters with required reveals first. Tap initiates audio; no second tap for chimes. Warm Hall, full motif, laughter and dishes. Hold festive atmosphere ~30–45 seconds including dialogue.]
DUMBLEDORE: Ah, there you are! Hogwarts has a curious habit of making an evening disappear. I hope yours has disappeared pleasantly.
MCGONAGALL: And that none of you has been encouraging Peeves.
If high rapport: DUMBLEDORE: I did notice a suit of armour wearing a particularly fetching Christmas bonnet.
MCGONAGALL: I have already spoken to it.
DUMBLEDORE: Christmas is a splendid excuse to gather people together. Even the ghosts come to supper, although I have never quite understood their interest in the menu.
[Gentle laughter.]
DUMBLEDORE: Wherever your adventures may take you, tonight there is a place for you here. Merry Christmas.
[Applause; food appears.]
CS02 [First ordinary chime begins on cue B=0. DUMBLEDORE, quietly after onset:] Ah. The Christmas bells.
[Exactly twelve ordinary chimes, then three seconds of silence after last audible tail. See cue sheet. No ominous underscoring.]
CS03 [Extra chime at T=0, deeper, lingering; celebration ambience cuts; candles flicker, colors drain.]
DUMBLEDORE (quiet, involuntary): No.
MCGONAGALL: Albus?
[Decorations lose color; snow stops vanishing, candles extinguish. Two notes of interrupted carol, then silence.]
FLITWICK: Good gracious... Minerva? Why is there a tree in the Great Hall?
MCGONAGALL: Filius, surely you— [Stops, looks at decorations.] I... [Pause.] I don't remember.
[Letter trembles, seal glows regardless of choice. If mirrorLocation=party, show indistinct silhouette in reflected Christmas room. Otherwise no mirror shot. Faint motif.]
UNKNOWN VOICE (distant, searching): There you are. [Pause.] Again. Just once more.
[Unnatural ticking; shadow crosses reflection only if mirror carried; no face.]
DUMBLEDORE: Minerva, keep the students together. Filius, the warming charms. I shall see to the boundary. [Dumbledore moves to doors; Flitwick to hearth; McGonagall stays with group. Do not depict staff leaving together.]
MCGONAGALL: Students, remain together!
[Fade black; three slow ticks. Title: The Thirteenth Bell. Subtitle: Christmas is slipping away.]
[Record bell witnessed, clockPhase=extracting, act1Complete=true; retain all flags. At full-game continuation, fade back to the same Hall a minute later; staff remain at their stations. See cue sheet for GM fallback and replay. Player-facing captions: Unknown voice, never Keeper.]


# Act II — The Christmas That Was Forgotten
## A2-01 — Something Is Missing (35–40 min)
[Same Hall one minute later. Dumbledore at doors, Flitwick at hearth, McGonagall with group. No replay of bell. A student witness is represented by a caption, not a new portrait.]
A2-01-E01-01 NARRATOR: The tables are still laid. The snow is settling on the plates. No one seems quite sure what to do with it.
A2-01-E01-02 MCGONAGALL: Stay together, please. The professors are securing the castle. For now, stay in the Great Hall.
A2-01-E01-03 FLITWICK: The warming charm is still intact. Yet the hearth will not warm the room.
A2-01-E01-04 DUMBLEDORE: I mistook the earlier disturbances for minor faults. I was wrong. We must contain whatever is spreading.
[Player action Inspect the Hall; six evidence cards in spec, from observable events or attributed witness statements. P01 sort and conclude. No professor assigns a lesson.]
A2-01-P01-INTRO NARRATOR: What has changed, and what has stayed the same? Compare what people remember with what the enchantments are doing.
A2-01-P01-WRONG UI: A missing memory is different from a charm failing. Look at the witness statements again.
A2-01-P01-CORRECT NARRATOR: Every loss concerns Christmas. Other memories and ordinary objects remain. [C07]
[Letter glows; optional compare with C02/C05; Peeves appears near door.]
A2-01-E02-01 PEEVES: Firsties! That funny little visitor is back. Near the library again. And nobody's even told me not to go there!
[Choices: Report the discovery / Ask Peeves to show the way / Follow the glowing letter toward the Library. Report: McGonagall examines evidence; MCGONAGALL: Very well. The library passage is within our protective boundary. Go straight there, together. I shall be at the Hall if you need me. Set routeApproach=reported, bounded trust +1. Other two: PEEVES: Ooh, an expedition! [Students approach door; McGonagall notices before they cross.] MCGONAGALL: Just where do you think you are going? [Show the existing evidence panel, not assumed speech.] MCGONAGALL: The library passage is protected. Straight there and back if anything changes. No detours. Set routeApproach=peeves or letter; no trust bonus; Peeves guidance or letter pulse respectively. No adult escort; faculty keep boundary. This preserves safe authorization while giving initiative to players.]
[If reported letter earlier DUMBLEDORE from doorway: Keep that curious letter close. It may matter more than I thought. If not reported, offer Show letter / Keep private; showing adds disclosed flag; no forced opening.]
[Transition Return to Library. GM assist shows six observations and correct conclusion, grants C07; route default only with GM confirmation. Compact skip optional comparison and banter.]

## A2-02 — The Forgotten Student (40–46 min)
BG-03 altered Library; Pince text-only acceptable. C08, C09. No new room. Mirror available regardless of earlier choice.
**A2-02-E01-01 NARRATOR:** The library is colder now. Frost has gathered on the windows, and the little enchanted exhibition has gone very quiet.
**A2-02-E01-02 PINCE:** I have been trying to remember why I put holly on the catalogue desk. I cannot. At least the catalogue itself is still in order. Mostly.
[If mirrorLocation=library, show it on desk.]
**A2-02-E01-03 PINCE (left):** Your mirror is just where you left it. In view of the circumstances, I think you had better take it with you.
Button “Retrieve the mirror” → add to inventory once, mirrorLocation=party; show acquired. GM fallback Pince hands it over, narrate actual transfer. If already carried: **A2-02-E01-04 PINCE:** Set the mirror here for a moment, if you please. I want to compare its mark with the records. [No inventory removal.]
[Catalogue if already known: **A2-02-E01-05 PINCE:** You found the old entry earlier. M. Vale, circa 1892. Let us see what else survives from that period. If unknown: **A2-02-E01-06 PINCE:** This mark belongs to an object in our historical collection. Here is its entry: silver mirror, donated circa 1892, M. Vale. Enchantment unclassified. [Display; set catalogueKnown=true. This is now required research, optional Act I discovery remains rewarded.]]
**A2-02-E01-07 PINCE:** The register and some loose papers are filed under that mark. You may examine them. I must see to the books before the damp does. [Pince retreats to shelves; students select Search the archive.]

### A2-02-P01 — The Archive of 1891
[Show six document cards, four event slots and two corroborating reference cards. See exact text and logic in PUZZLE_SPEC. Players reconstruct chronology and identify creator, effect and recoverability.]
**A2-02-P01-INTRO NARRATOR:** Four dated pages and two reference records. Which story do they tell?
**A2-02-P01-WRONG PINCE:** Those entries do not quite agree. Look at their dates and the notes about what was taken and what was returned.
**A2-02-P01-CORRECT PINCE:** Mara Vale. A student here in 1891. And the clock was her work. This is rather more significant than an unidentified mirror.
**A2-02-P01-ASSIST PINCE:** These are the four entries in their proper order. The register identifies Mara; the winter notes name her clock; the spring record confirms that the stolen recollections were returned.
[Grant C08 and C09; journal shows title Everlasting Hour now, not before.]
**A2-02-E02-01 NARRATOR:** Mara returned the displaced recollections before sealing her clock. Breaking it now, before recovering them, could destroy the stored impressions. [Show supporting H3/H4.]
**A2-02-E02-02 PINCE:** Her last note mentions a cache of safety tools. There is a separate instruction folded into the back of the catalogue. I will keep it ready for you.
[Show cache heading only; actual route clues delivered A2-04.]

### A2-02-E03 — Peeves callback (same Library doorway)
[SFX soft rattle, no extra room.]
High rapport >=4 or peevesFavor: **A2-02-PEE-H PEEVES:** Firsties! Remember that little passage I told you about? I saw your peculiar friend there again. Just now! Look in that funny mirror of yours. It was listening to one of those, too. [Set passageLeadKnown=true.]
Neutral 1–3: **A2-02-PEE-N PEEVES:** Oi! Your odd little stranger's been sniffing round the old passage near here. Looking into mirrors! I told you it wasn't a proper ghost. [Set passageLeadKnown=true.]
Low <=0: **A2-02-PEE-L PEEVES:** Oh, it's YOU. I'll tell you a secret if you can tell me this: what has hands but can't throw a snowball? [Buttons “A clock”, “A suit of armour”, “We surrender”. Correct: **A2-02-PEE-L1 PEEVES:** A clock! Clever-clogs after all. Wrong/surrender: **A2-02-PEE-L2 PEEVES:** A clock, you goose! Even I knew that. Both then: **A2-02-PEE-L3 PEEVES:** Your strange friend is near the old passage. Looking into mirrors. Go on, then! [Set passageLeadKnown=true. No penalty; optional 15-sec banter, skip if compact.] ]
If keeperConcernExpressed: **A2-02-PEE-C PEEVES:** Still looked miserable, mind. Kept waiting for somebody to answer. Not much fun to tease, really.
If GM skips callback: Pince: **A2-02-PEE-GM PINCE:** Peeves mentioned a figure near the old passage. He said it was looking into mirrors. [Set passageLeadKnown=true.]
Transition: mirror flickers; button “Examine the reflection”. C08–09 and mirror in party required. Compact: keep only one Peeves line or GM equivalent.

## A2-03 — The Keeper (46–51 min)
[Library desk. Player taps Examine reflection. Ordinary shelves, then warm room from Act I; a dark shape crosses the glass, eclipsing the hearth. Hold 2 seconds. No recognizable face. Letter seal pulses in inventory and on desk if carried; mirror image turns toward it. No forced opening.]
A2-03-E01-01 UNKNOWN FIGURE: You have something of mine.
A2-03-E01-03 UNKNOWN FIGURE: The letter. It was meant for her. Give it back.
[Options, no automatic student speech: Offer to help find the voice / Ask why the letter matters / Refuse to surrender the letter.]
A2-03-HELP UNKNOWN FIGURE: You would help? Bring it to me. But do not touch the clock. [keeperApproach=help, rapport +1]
A2-03-QUESTION UNKNOWN FIGURE: It was a promise. I cannot remember the name. I know the voice. [keeperApproach=question, rapport unchanged]
A2-03-REFUSE UNKNOWN FIGURE: You cannot keep it from me. I have waited too long. [keeperApproach=refuse, rapport -1]
A2-03-E01-05 UNKNOWN FIGURE: I am doing what I was left to do. I wound the clock again. I heard her. Only for a moment.
[Reflection flickers; three-note motif breaks. Figure reaches toward glass, not through it.]
A2-03-E02-01 UNKNOWN FIGURE: Every time I hear her, it slips away. Just a little longer.
[Figure fades; letter remains. C10, transcript of universal admission. Optional Examine letter: pulse subsides; no new identity.]
A2-03-E02-02 NARRATOR: The figure has gone. Mara's safety record mentioned tools kept away from the clock. If the clock is running again, those tools may be the only safe way to stop it.
[Button Examine Mara's cache instruction. No professor accompanies encounter. GM shows reflection and admission; no forced branch. Compact retain demand, admission and disappearance.]

## A2-04 — Mara's Hidden Cache (51–59 min)
Library desk, physical pause; three hidden envelopes. C11–12. In-world explanation: Mara concealed tools with a retrieval charm; Pince finds instructions, which translate to physical family space. No extra digital location.
**A2-04-E01-01 PINCE:** The instruction you found refers to a retrieval charm. The seal on it matches the mirror. [Show folded page: “If the clock wakes, recover the key and reversal instructions before approaching it. I have concealed them apart from the mechanism.” Signed M. Vale.]
**A2-04-E01-02 PINCE:** It appears the charm can recover the objects without opening the clock. Try touching the seal. [Player taps; three riddles appear. Pince maintains desk charm, not an escort.]
**A2-04-E01-03 NARRATOR:** Three small marks appear on the parchment. The words settle into instructions for places in your own surroundings.
[Display three GM-configured clues; see props file. Set cacheStarted. Button “Begin search” pauses story, not a hard countdown. GM validates physical finds in any order; players can split into pairs safely or search together.]
**A2-04-FIND-K PINCE:** A winding key. Mara's note says it must be turned back to arrest the extraction. Do not use it until you reach the mechanism. [Show key and note; C11; inventory Winding Key.]
**A2-04-FIND-R PINCE:** Part of a Reversal Charm. It returns displaced recollections to their owners. There are instructions on the back. Keep them with the key. [C12; inventory charm fragment.]
**A2-04-FIND-N NARRATOR:** A personal note. It appears Mara was trying to preserve the voice of someone very dear to her. She also knew her experiment had hurt others. [Show note exact prop; cacheNoteKnown=true. Do not name Elspeth yet.]
[Each confirmation displays 1/3, 2/3, 3/3 and item; no duplicate flags.]
**A2-04-GM NARRATOR:** The retrieval charm flickers. An owl appears with the missing parcel. [Show only missing props, physically hand out or display digital equivalent; same find lines.]
**A2-04-E02-01 NARRATOR:** The tools are accounted for. The archive pages and recovered instructions can now be read together.
Transition “Reconstruct Mara's instructions”. All three items or GM equivalents required; no extra scavenger stage. Compact: give direct locations after ~3 min, then owl fallback.

## A2-05 — The Broken Enchantment (59–65 min)
[Library worktable. Students select Lay out the tools; show R1–R4 evidence from puzzle spec, no actual operation.]
A2-05-E01-01 NARRATOR: The recovered instructions fit the torn edge of the archive page. Reparo! [Optional button Reparo joins visual parchment; ordinary arrange button equivalent; no new ability gate.]
A2-05-P01-INTRO UI: Match each action to its tool, then put the actions in order. This is a plan, not the actual spell.
A2-05-P01-WRONG UI: [Specific unmet constraint from spec, never generic rejection.]
A2-05-P01-CORRECT NARRATOR: Stop. Separate. Restore. Decide. The plan is complete. [C13; save plan.]
A2-05-P01-MEM-INTRO NARRATOR: Two illustrated experiments appear on the last page. Both begin in the same room. Find what changed when the recollection was taken, and when it was offered.
[Side-by-side visual spot-the-difference per spec. No guessing based on color.]
A2-05-P01-MEM-CORRECT NARRATOR: When the memory was taken, its owner lost it. When it was offered willingly, the owner kept it and an echo appeared. [Show Mara's note about fading naturally; C14.]
A2-05-E02-01 NARRATOR: The letter lies beside the mirror. Its glass begins to shine. The Christmas room is returning, clearer this time.
[Button Look into the mirror. GM shows solved plan and all difference highlights, grants C13–14. Compact same with one group explanation.]

## A2-06 — Elspeth (65–69 min)
Library, mirror memory overlay MEM-001; C15–17. The original memory is observed here, not yet separated in mechanism. No time travel. Original letter stays inventory. 
### A2-06-CS01 — A place at my table (~65–85 sec)
[Ordinary library reflection -> warm domestic Christmas room, December 1891; two approved portraits in warm frame, no new location/navigation. Original carol motif played softly. No illness imagery necessary.]
**A2-06-CS01-01 YOUNGER GIRL (Elspeth, recording label only):** And the ghosts really come to supper?
**A2-06-CS01-02 MARA:** Of course. They float straight through the tables. It makes passing the potatoes rather complicated.
**A2-06-CS01-03 YOUNGER GIRL:** What about Peeves? Has anyone ever hit him with a Christmas pudding?
**A2-06-CS01-04 MARA:** Not successfully. Though I believe the pudding survived.
[Elspeth laughs. Mara unfolds a letter.]
**A2-06-CS01-05 MARA:** Look. Your very own invitation. Not quite official, but I have made it as grand as I could.
**A2-06-CS01-06 YOUNGER GIRL:** Will you save me a place when I come?
**A2-06-CS01-07 MARA:** Always, Elspeth. Right next to me. [Only now change subtitle label Younger girl to Elspeth; name appears on envelope after scene.]
**A2-06-CS01-08 ELSPETH:** Then you must tell me everything. Even the boring bits.
**A2-06-CS01-09 MARA:** Especially the boring bits?
**A2-06-CS01-10 ELSPETH:** Especially those. [Laugh; hum short motif, optional original recording.]
[Memory fades. Name Elspeth appears on the digital envelope recipient field and, if contents already known, its blank salutation; physical GM provides name overlay on envelope or slips name card onto visible blank, no forced opening or need to alter original.]
**A2-06-CS01-11 NARRATOR:** The ink returns to the empty space on the letter. Elspeth. The invitation was hers.
[Grant C15; letterRecipientKnown=true. If unopened, offer “Read the letter” (exact Act I text, now with restored name) or “Keep it sealed”; promise is already known from memory. Neither gates finale.]

### A2-06-P01 — Who is the figure?
[Three evidence claims with support matching; original memory accessible as still/transcript. Display additional spring notebook leaf and echo record, see PUZZLE_SPEC. The puzzle verifies inference, not a test of whether the family felt sad.]
**A2-06-P01-INTRO NARRATOR:** We know whose voice it wants. But who is asking for it? Mara's last record describes something she left behind. Compare that with what we have seen.
**A2-06-P01-WRONG NARRATOR:** The figure remembers the promise, but it could not remember the name. Read what Mara wrote about the guardian and its instructions.
**A2-06-P01-CORRECT NARRATOR:** A magical echo of Mara. Not Mara herself, and not her ghost. It remembered the promise but forgot the reason she sealed the clock.
**A2-06-P01-ASSIST NARRATOR:** The guardian is a magical impression of Mara, made to protect the memory and prevent harm. The figure's own words fit that record. We cannot know what happened to either sister afterward.
[Grant C16–17; set originalMemoryRevealed=true, figure captions now “The Keeper”.]
**A2-06-E02-01 DUMBLEDORE (remote magical communication or portrait panel; no new room):** The boundary is holding. Your findings have reached me. [Show player action Send findings before this line; journal packet sent via enchanted parchment, no contents of unopened letter.] I recognize the passage from Mara's records. It leads beneath the castle.
**A2-06-E02-02 DUMBLEDORE:** I can protect the chamber with Professor Flitwick. You know the tools and have seen the memory. I think you are in the best position to explain to its guardian what it has forgotten. We shall be with you.
**A2-06-E02-03 MCGONAGALL (remote):** Stay within the protection. We shall meet you at the entrance to the chamber.
[Button “Enter the passage”. Fade through existing Library passage art/black with steps, not extra room. Transition A3-01. Compact: preserve entire memory if possible, auto-match evidence with one player explanation; cut repeated mentor lines.]

# Act III — The Everlasting Hour
## A3-01 — Beneath Hogwarts (69–74 min)
Clock chamber (existing skeleton location; request art only if missing). Entry C01–17 and all four components available; clockPhase=extracting. Faculty visible or portrait panels. No new room. No countdown that creates irreversible harm.
**A3-01-E01-01 NARRATOR:** The passage descends beneath the familiar stonework of Hogwarts. The ticking grows louder. At its end stands an extraordinary clock. Its ordinary dial has twelve marks. Above them, a thirteenth glows.
[Clock appears; fragments of festive rooms and music circle it. Show current extraction through fading ordinary memory image and new stored echo; no named player memory taken.]
**A3-01-E01-02 FLITWICK:** Protection in place! The enchantment will not reach beyond this boundary while we hold it. But the clock is still drawing memories from within it.
**A3-01-E01-03 DUMBLEDORE:** We must stop that process without breaking the vessel that holds the memories. We are ready when you are.
[Keeper emerges beside clock; now use approved Keeper design CHAR-09; visually echo Mara but translucent; label The Keeper only after C16.]
**A3-01-E01-04 KEEPER:** You found the tools. Give me the letter. I can hear her almost clearly now.
If help: **A3-01-CB-A KEEPER:** You said you would help. Please. I have waited so long.
If question: **A3-01-CB-B KEEPER:** You wanted to know why it mattered. Now you know, do you not?
If refuse: **A3-01-CB-C KEEPER:** I thought you meant to take it from me. Why have you come?
If assisted/no choice: skip callback.
**A3-01-E01-05 MCGONAGALL:** We have seen the memory. But first we must stop the clock from taking any more.
[Action options: “Use the Winding Key to arrest extraction”; “Review Mara's instructions”; “Examine the clock”. Review shows saved procedure; examine shows XIII and stored echoes. No destructive option or premature release.]
**A3-01-E02-01 KEEPER:** No! If you stop it, I shall lose her again.
[The figure reaches toward mechanism; ticking rises. Faculty shield flares, but does not harm Keeper.]
**A3-01-E02-02 DUMBLEDORE:** Stopping the theft need not destroy what you have kept. Let us show you.
[Player initiates key action. Display slot and direction from note: turn backward; optional reversible selection between forward/backward, wrong direction blocked by safety instruction, no harm. Prefer single explicit action if skeleton has no dial. Assign willing operator via GM/party selection.]
**A3-01-E02-03 FLITWICK:** That's it. Back against the winding. Slowly now.
[Key turns, thirteenth mark dims, incoming memory strands stop; stored echoes remain. clockPhase=arrested, keyUsed=true.]
**A3-01-E02-04 FLITWICK:** Extraction has stopped! The memories are still inside.
**A3-01-E02-05 KEEPER:** I can still hear something. Faintly.
**A3-01-E02-06 MCGONAGALL:** Good. The first step is complete. Now we can separate what belongs to you from what belongs to everyone else.
[Journal: clock arrested; memories not yet restored. Button “Separate the original memory”. GM assist performs same visual and lines, never jumps to released. Compact: skip callback and optional inspections; keep Keeper fear, key action, explicit distinction.]

## A3-02 — The Counter-Enchantment (74–80 min)
Clock chamber, cooperative final challenge A3-02-P01; entry arrested. This is the payoff of C01–06 and C11–14. GM assigns tasks to 3–10 players, with no one required to disclose personal memories. Full challenge specification in PUZZLE_SPEC.
**A3-02-E01-01 NARRATOR:** The key has done its work. The journal plan is open at Separate. The clock is quiet, but the glass is full of memories.
**A3-02-E01-02 FLITWICK:** Do you remember our levitation exercise? Small contributions, carefully coordinated. The same principle will help keep the Reversal Charm stable. Everyone who wishes to contribute can do so.
[Show role/task cards. Each is a meaningful action; players select or GM assigns. Record only actual contribution, no fictional student dialogue.]
**A3-02-P01-01 UI:** Separate: place the letter beside the mirror, then identify the matching memory.
[Anchor operator places letter in reading position, not lost to clock. Mirror operator aligns front to stored echoes. Show three clearly distinct echoes and letter name/promise: original = two sisters with invitation; displaced = Great Hall feast and courtyard song. All additional displaced memories represented by those two exemplars.]
**A3-02-P01-02 UI:** Which scene matches the letter and the memory you witnessed?
[Choose original image; incorrect: **A3-02-P01-WRONG MCGONAGALL:** Compare the invitation and its promise with what is shown in the glass. Do not choose by brightness. Correct highlights original; set originalIdentified=true only. Then display three tokens and two trays: Original (keep apart) and Displaced (return). Tap each token then destination; confirm O1 original and O2/O3 displaced. Set originalSeparated=true only after correct placement. See spec.]
**A3-02-P01-03 KEEPER:** That's her. That's the one. [After identification and separation, not before.]
**A3-02-P01-04 FLITWICK:** Now the Reversal Charm. We must sustain it together while the other memories return to their owners.
[Charm operator confirms saved instructions. Cooperative contribution round. Each player offered Silent Recollection / Cherished Christmas Memory / Wish / Rhythm or Gesture / Decline. Decline: FLITWICK: Of course. You are welcome to watch, or join in later if you wish. No contribution credit or penalty. Faculty fill coordination as needed. No text or audio recording of content. GM can confirm an accessible seated or nonverbal contribution. Willing participants only; GM/faculty fill unclaimed slots. Shared echoes are copies; wish/gesture is coordination, not a stolen memory or fuel.]
**A3-02-P01-05 FLITWICK:** Think of something you are happy to share, if you wish. You need not tell us what it is. You may keep the rhythm, or simply watch. Nobody is to give up a memory.
[Each contribution adds a small glow to ring around mechanism. Flitwick fills any missing coordination with faculty assistance. No timer failure. Once ready button “Release the displaced memories”; if wrong order, show unmet step rather than advance.]
**A3-02-P01-06 KEEPER:** You can remember something… and let others remember it too?
**A3-02-P01-07 DUMBLEDORE:** Of course. Sharing a memory need not diminish it. The memories you took can return to their owners, while the original one remains separate.
**A3-02-P01-08 FLITWICK:** Ready. Together now. Let the memories return.
[GM/group confirms. Light threads flow OUT of clock toward castle, not into the Keeper. Original stays in distinct anchor outline. Multiple echoes leave; clock inventory shows no displaced memories. clockPhase=released, memoriesRestored=true, set restorationParticipation.]
**A3-02-P01-09 NARRATOR:** The air changes. Somewhere above you, a song begins again. A light returns to a distant window. The memories are finding their way home.
**A3-02-E02-01 KEEPER:** I thought I was keeping something safe. I was taking it from them. Mara knew that. I had forgotten.
[Show original echo, not renewed indefinitely.]
**A3-02-E02-02 MCGONAGALL:** The memories are returned. But the mechanism is still capable of harm unless we decide what to do with it.
**A3-02-E02-03 DUMBLEDORE:** We could dismantle it now that the other memories are safe. We could remove its compulsory enchantment and finish Mara's gentler design. Or we could disconnect it, seal it properly and allow its guardian a different home. All three would end the danger.
[Grant C18 only after restoration and three options displayed. Button “Discuss the future of the clock”. Compact: use single group contribution round, show separated original and return animation; faculty assistance never pretends players acted.]

## A3-03 — The Keeper's Choice (80–85 min)
Entry memoriesRestored=true, clockPhase=released, C18. No branch before restoration. Give family time to discuss. Keeper acknowledges responsibility irrespective of rapport. 
**A3-03-E01-01 KEEPER:** I remembered the promise, and the sound of her laughing. I thought that if I could keep it exactly as it was, nothing could ever be lost.
**A3-03-E01-02 KEEPER:** But I was making other people lose the very things I was trying to protect. I am sorry.
**A3-03-E01-03 MCGONAGALL:** You cannot undo the choice you made. You can help ensure it never happens again.
**A3-03-E01-04 DUMBLEDORE:** The memories are safe. Mara gave us the means to stop the harm. You have done that. Now we must decide what becomes of the clock.
[Show three equal-sized cards, same visual weight, all benefits and sacrifices visible. No recommended badge, ranking, score or secret preferred ending. Optional Ask each character about option returns neutral fact only.]
- Destroy the clock / The Final Hour: Take the clock apart forever. It cannot harm anyone again. The preserved memory and the Keeper fade; the letter and story remain.
- Repair the clock / The Living Hour: Remove its ability to take memories. It can keep only willingly shared echoes, which may fade and be renewed by choice. The Keeper stays to guard it with the professors.
- Seal the clock / The Quiet Hour: Disconnect it and close it permanently. The original memory rests and may fade. The Keeper moves into an enchanted portrait; the clock is no longer used.
**A3-03-E01-05 DUMBLEDORE:** There is no need to hurry this part. The danger is contained. Choose together.
[Group discusses; selection previews, confirmation commits; change before confirmation allowed. If tie, GM facilitates discussion or group-agreed vote; no default. All options available even with low rapport.]

### ENDING-A / A3-03-CS-A — The Final Hour (Destroy)
**A3-03-CS-A01 KEEPER:** If the clock is gone, I will not be able to hear her again.
**A3-03-CS-A02 DUMBLEDORE:** Not in this enchantment. But her letter will remain. And those who have heard her story can remember it.
**A3-03-CS-A03 KEEPER:** Then let it end. I was supposed to keep others safe. I can still do that much.
[Keeper withdraws from mechanism. Faculty dismantle now-empty dangerous mechanism under protection; no violent effect. Clock hands stop, brass separates, original echo gently fades. Letter remains physical/digital.]
**A3-03-CS-A04 KEEPER:** Please… remember that she laughed.
[Soft final laugh motif from remembered scene, not living Elspeth speaking anew. Keeper fades peacefully as binding dissolves.]
**A3-03-CS-A05 MCGONAGALL:** The mechanism is dismantled. It cannot be used again. The memories are safe.
[Set clockDisposition=destroyed, keeperDisposition=faded, originalEcho=ended; finalDecision=destroy, clockPhase=resolved.]

### ENDING-B / A3-03-CS-B — The Living Hour (Repair)
**A3-03-CS-B01 KEEPER:** I could hear her again? Without taking anything from anyone?
**A3-03-CS-B02 FLITWICK:** We can remove the part of the charm that extracts memories. Mara's notes describe a gentler enchantment. It will preserve willingly offered echoes, but they will soften with time. Nobody will be compelled to renew them.
**A3-03-CS-B03 KEEPER:** Not forever, then. I think… I think I can accept that.
**A3-03-CS-B04 DUMBLEDORE:** You may remain its guardian, if you wish. Professor Flitwick and I will supervise its use. Nothing is to be taken without permission.
**A3-03-CS-B05 KEEPER:** I wish to stay. To remember why it was made safe.
[Faculty and players confirm Mara's repair instructions, remove compulsory extraction visibly, disable XIII extraction mark. Original echo remains softly accessible. Optional button “Confirm safe repair” is confirmation of group choice, no new puzzle.]
**A3-03-CS-B06 FLITWICK:** The old extraction enchantment is gone. The new charm cannot take a memory. A most remarkable improvement, I must say.
[Set clockDisposition=repaired, keeperDisposition=guardian, originalEcho=accessibleFading; finalDecision=repair, clockPhase=resolved.]

### ENDING-C / A3-03-CS-C — The Quiet Hour (Seal)
**A3-03-CS-C01 KEEPER:** If it is sealed, what becomes of me?
**A3-03-CS-C02 DUMBLEDORE:** We can give your remaining impression a different home. A portrait, perhaps. You need not remain bound to this mechanism.
**A3-03-CS-C03 KEEPER:** And the memory?
**A3-03-CS-C04 DUMBLEDORE:** It will lie dormant. We shall not keep it vivid by force. It may fade, as memories do.
**A3-03-CS-C05 KEEPER:** Then close it. I have stood beside this clock for quite long enough.
[Faculty disconnect energy source first; XIII mark goes dark. Dumbledore transfers remaining echo to a simple portrait overlay using the Keeper art. Seal closes across clock; no reopening for ordinary use. Letter remains.]
**A3-03-CS-C06 KEEPER (portrait):** It's rather quiet here. I think I shall like that.
**A3-03-CS-C07 MCGONAGALL:** The clock is disconnected and sealed. It cannot draw upon anyone's memories.
[Set clockDisposition=sealed, keeperDisposition=portrait, originalEcho=dormantFading; finalDecision=seal, clockPhase=resolved.]

### Shared transition
**A3-03-E02-01 DUMBLEDORE:** Well. I believe there is a supper upstairs that has been waiting rather patiently for us. Shall we go?
[Button “Return to the Great Hall”; use same transition backward. All branches resolved, no second bell. GM recovery: if cutscene skipped, show branch-specific benefit/sacrifice and final state captions; do not skip actual group decision. Compact: preserve Keeper's responsibility, option cards, decision and branch resolution; remove optional questions.]

## A3-04 — A Place at the Table (85–90 min)
Great Hall BG-02 warm original. Entry resolved, memoriesRestored=true. Shared restoration sequence, ending-specific acknowledgment, individualized credits. No extra activities required.
**A3-04-CS01-01 NARRATOR:** By the time you return to the Great Hall, the fire is warm again. The candles rise one by one. Color returns to the trees, and the music finds the notes it had lost.
[Reverse bell visuals over 10–15 sec; original carol motif resolves into full warm music. Ambient laughter resumes. Do not imply restoration only now; memories returned in A3-02, this is witnessed payoff.]
**A3-04-CS01-02 FLITWICK:** Ah! Christmas trees! Of course! What an extraordinary thing to forget. And what an excellent use you made of our little practical lesson.
**A3-04-CS01-03 MCGONAGALL:** You showed judgment as well as courage. I am pleased to say that you have made a very promising beginning at Hogwarts.
[Snowball rolls across foreground, stops beside plate.]
**A3-04-CS01-04 PEEVES:** Christmas is BACK! And so am I! Whoever hid the pudding had better tell me why!
**A3-04-CS01-05 MCGONAGALL:** Peeves. Not the pudding.
**A3-04-CS01-06 PEEVES:** Not the pudding? What a dreadful sort of Christmas!
[Peeves vanishes, laughter. If high rapport optional **A3-04-PEE-H PEEVES:** Good work, firsties. Don't tell anybody I said so!]
[Ending-specific short acknowledgment, not a second decision.]
Destroy **A3-04-END-A DUMBLEDORE:** The clock is gone, but its story is not. We shall keep Mara's letter somewhere safe.
Repair **A3-04-END-B DUMBLEDORE:** Mara's invention has a gentler purpose now. We shall see that it stays that way.
Seal **A3-04-END-C DUMBLEDORE:** The clock can rest. Its guardian has a new home. And the letter shall have a place in our history.

### A3-04-E01 — Personal recognition
**A3-04-E01-01 DUMBLEDORE:** Now, there is something I ought to say to each of you. A school is not made extraordinary by its staircases or its splendidly inconvenient ghosts. It is made extraordinary by its students.
[Display each player's name, house and one verified contribution. GM may speak name; optional prerecorded lines without name. Use one line per player. If no tracked specific action, use neutral strength acknowledgment, not fictional claim.]
- REC-01 observation: You noticed a detail that might easily have been missed. That is a gift worth cultivating.
- REC-02 interpretation: You helped make sense of evidence that did not at first seem to fit together.
- REC-03 logic: You helped us put the enchantment's instructions in their proper order. A most important distinction.
- REC-04 creativity: You helped the group find another way of looking at the problem.
- REC-05 communication: You helped us think about what the guardian was trying to say.
- REC-06 cooperation: You helped hold a difficult charm steady. There is a great deal of magic in knowing how to work with others.
- REC-07 courage: You took part when the situation had become rather more serious than a Christmas orientation.
- REC-08 persistence: You kept working when the answer was not immediately apparent.
- REC-09 compassion: You helped us consider the person behind the mystery, as well as the danger.
- REC-10 resourcefulness: You helped recover something we needed, and made use of what you found.
- REC-11 neutral fallback: I hope you will bring your curiosity and your particular talents with you when you return. We shall be glad to see you.
[Rules: select verified contribution category first; if absent use neutral line, even if Sorting strength known. Group-size 10 use shorter captions or GM reads name+one clause; no duplicated forced achievements.]

### A3-04-CS02 — The extra place
[Show table with player count +1 place setting; letter rests at additional plate, name Elspeth visible. No ghost or living person appears.]
**A3-04-CS02-01 NARRATOR:** There is one more place at the table than there are students. And beside the empty plate lies a letter whose recipient is no longer forgotten.
**A3-04-CS02-02 DUMBLEDORE:** Someone made a promise a very long time ago. I think we can keep a little part of it tonight.
[Pause, warm motif. Dumbledore looks from the letter to the students; soften expression.]
**A3-04-CS02-03 DUMBLEDORE:** Wherever Elspeth's story may have led, there is a place for her memory here. And there is a place for every one of you.
[Hold approximately two seconds; return to gentle whimsy.]
**A3-04-CS02-04 DUMBLEDORE:** Now then. I suggest we eat before the pudding makes another attempt at escape.
[Optional soft laughter.]
**A3-04-CS02-05 DUMBLEDORE:** Merry Christmas.
[Fade to warm Hall or title card “Merry Christmas from Hogwarts.” Music continues briefly. Optional physical final letter from props file, no required extra activity. gameComplete=true. No sequel hook. GM transition to actual family Christmas celebration. Compact: use single group commendation + short individual captions, preserve extra place and last lines.]
