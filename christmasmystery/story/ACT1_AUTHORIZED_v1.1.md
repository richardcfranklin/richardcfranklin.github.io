# Thirteenth Bell — Act I Revision v1.1
December 3, 2026 | Proposed for Creative Director approval

# Developer handoff — Act I v1.1 (proposed for approval)
Read ACT1_SCRIPT_v1.1.md as full replacement for v1.0 script; CANON_v1.0_UNCHANGED.md is unchanged baseline. PUZZLES_AND_CLUES.md, CUE_SHEET.md and CHANGE_LOG.md define patch. Original GM_AND_QA baseline retained separately; v1.1 overrides conflicting interaction, timing and journal guidance. Existing game source and media separate. No new mandatory activity, no Act II implementation. Target bell ~30–35 minutes, finish ~35–40 maximum. Preserve existing systems and approved art; no external imagery. Flitwick can reuse Great Hall, Astronomy uses approved domed observatory, Pince text-only acceptable. Six default players, 3–10 supported, extra letter wording for other sizes. Keep local offline HTML/JS and iPad/TV readability.

## State contract (adapt names to existing architecture)
|State|Write condition / invariant|
|---|---|
|letterChoice|Initial reported/opened/concealed immutable; subsequent explicit reading separate|
|letterContentsKnown|True only when contents displayed/opened; stays true|
|sealInspected|True only after enlarged seal displayed (report/open/inspect); no automatic recognition otherwise|
|facultyTrust|Apply report benefit once on arrival; no repeat on reload|
|mirrorEmblemSeen, mirrorReflectionSeen|Set on corresponding observed or equivalent GM reveal; C02 after both|
|mirrorLocation, mirrorBorrowed|library or party; synchronize inventory; default library; no duplicate item; mirrorBorrowed reflects current possession|
|catalogueKnown|Optional card shown; no automatic on skip|
|emblemMatchKnown|True after both marks observed and comparison displayed; journal re-openable|
|transferCompared|Explicit before/after compare; not prerequisite for C03|
|chartAnnotationSaved, chartEmblemCompared|Explicit optional actions; compare requires C05 and observed emblem|
|peevesRapport, peevesFavor, keeperConcernExpressed|Preserve existing score and branches; write once per choice; concern independent of rapport|
|playerContributions, houses, strengths|Existing schema; actual confirmed participation; no fabricated speech|
|specialtyAssistance|Record eligible student and action once, optional; honor existing resource rules|
|discoveredClues, completedEncounters|Idempotent sets; mandatory evidence granted after reveal or equivalent GM narration|
|assistedEncounters|Record completion assistance separately, never mark optional discovery by default|
|clockPhase, act1Complete|Extracting at extra chime; complete at title; preserve all prior flags|

## Action audit and implementation
Letter inspect opens close-up, return closes; report pending/confirmed status visible; opening displays actual text; conceal keeps sealed. Sorting answer only on explicit choice; house card updates. Map room buttons navigate and show completion. Library object inspection, reverse, catalogue, borrow/leave and retrieval as script; no dead buttons. Potions inspection gives evidence, answer slots update, submit validates, hint reveals next level, specialty action highlights reference, correct/assist displays demonstration. Peeves choices each distinct reaction; no automatic player lines. Astronomy answer feedback, XIII reveal, annotation saved toast, comparison only with known emblem. Charms start/retry/assist via GM, actual participation and completion confirmation. Journal entries expand to evidence or optional comparison, no empty action. Supper starts once orientation and C01–06 complete; GM resolve gaps before start. No repeat scoring or inventory when revisiting/replaying. Persist across save/load; migration defaults unknown optional flags false, mirror location derived from actual inventory, don't infer observation from room visit alone. If old save lacks evidence flags but completed room, offer equivalent reveal on resume or GM resolution; preserve progress.

## Acceptance tests (not yet executed against game)
1. Scan rendered dialogue and audio metadata: no unselected player speech. Test all three Peeves answers per question, unique responses, score thresholds and concern separate. Existing score range and favors preserved.
2. Report/open/conceal × seal inspected/not where possible: letter retained; correct contents visibility; match only when both marks seen. Open later does not overwrite initial choice. Group sizes 3,6,10.
3. Library: three distinct hotspots, event visible before Pince reaction, reverse before C02. Catalogue optional; exact 1892/M. Vale entry; borrow/leave/retrieve inventory correct; skip equivalent reveal without optional research. Mirror absent/present at bell.
4. Potions: test all six permutations, only A Cooling/B Transfer/C Warming succeeds; duplicate/incomplete rejected; frost and text consistent; specialty/no specialty; all hints; assisted demo identical; C03 after observed transfer.
5. All 24 exploration permutations, including Astronomy before Library and vice versa; optional comparisons appear when prerequisites satisfied; no fixed-order transition. All C01–06 before bell, with all optional actions declined and with each mandatory encounter assisted.
6. Save/resume at letter choice, mirror event/reverse, puzzle answers, Peeves branch, before supper and after bell; no duplicate rewards or lost clues. Replay same evidence without state duplication. Older save migration check.
7. Charms success, failure, assist, seated alternative; C06 principle always delivered; actual participation logged.
8. iPad Safari and TV: readable evidence and captions, touch targets, no hover-only info; start supper via gesture, count exactly 12 ordinary + 3 seconds silence + 1 extra; no extra tap; muted fallback, interruption/resume, GM manual steps, optional mirror shot; no identity spoiler. End clock extracting and act1Complete with saved state.
9. Playtest pacing with family discussion, optional actions and hints; trim repeated text/retries first, not mandatory reveals. No new rooms, activities, or changed endings.

## GM preparation
Use existing personalized letters, extra sealed envelope, balloon/soft alternative, safe area, names/pronunciations and printed clue register. Have ordinary/Christmas mirror stills and labelled cup before/after fallback; test local chimes. Checkpoints 4 arrival,10 Sorting,~28 exploration,32 Charms,35 bell complete. Flexible room order. Manual assistance equivalent observations, no fabricated optional details. Preserve full physical and narrative experience; no permanent failure.

## Approval and limitations
Creative Director approval requested for revised dialogue, frost teaching clue, optional comparisons and UI/state conventions. No changes to locked narrative material. The actual playable source, exact Cordelia line and iPad logs were not supplied for review; this patch is based on written feedback and Dec 1 handoff. Art/audio cues are specifications, not newly produced assets. Timing and integration require developer testing. Do not claim playtest verification from this narrative package.


---

# Act I — Encounter and cutscene scripts v1.1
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
MCGONAGALL: Headmaster.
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
MCGONAGALL: Especially then.
DUMBLEDORE: Off you go, then. Hogwarts is particularly good at surprising people who think they know what to expect. Most pleasantly, I should add.
MCGONAGALL: Headmaster!
[Map; four rooms accessible in flexible order.] Show each confirmed house and strength on student card; never voice an unselected answer. Map shows completion status; selecting a room opens it, returning preserves discoveries.

## A1-03 — Library of Curious Things (10–16 min)
E01 [Fireplace, pages, footsteps.] MADAM PINCE: First-years? No food. No running. No experimental magic near the books.
MADAM PINCE: Professor Flitwick has arranged an exhibition of historical enchanted objects. Someone has rearranged it. Find the three objects on this card, and do try not to rearrange anything else.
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
E02 [After all three objects found or GM completed, M02–M03 witnessed.] PINCE: Well done. And nothing broken, either. Professor Flitwick has permitted you to borrow the mirror for your practical lesson. You may take it, or I can keep it here for you. Carefully, either way.
D04-A Borrow the mirror. PINCE: Very well. I shall put your names in the loan ledger. Do bring it back in one piece. [Inventory: Tarnished mirror added; mirrorBorrowed=true; mirrorLocation=party.]
D04-B Leave it in the collection. PINCE: Sensible enough. I shall keep it at my desk if you need another look. [Journal: Mirror available at library desk; mirrorBorrowed=false; mirrorLocation=library.]
[Return to map. Revisiting permits inspection, research and retrieval; no repeat reward.]
Hints: 1 Examine shelves as well as desk. 2 Highlight undiscovered target region. 3 Show remaining targets and complete inspections, including mirror event and reverse. GM skip grants C02 after equivalent reveal; offer borrow/leave or record library availability. No optional research invented. Fallback: ordinary–Christmas–ordinary stills with captions and reaction. Never show Mara/Elspeth portraits here.

## A1-04 — A Most Inconvenient Mix-Up (16–21 min)
E01 SNAPE: So. These are the visitors. I had been assured that this evening would involve a minimum of interruptions. Evidently, I was misinformed.
SNAPE: Three potions. Three incorrect labels. Put the correct name on each bottle. You will not taste them, smell them or cast spells at them. I would prefer that you use your brains first.
P01 [Three distinct bottles; original labels remain visible beside new answer slots. Reference card and inspectable close-ups available throughout.]
SNAPE: Each potion appears once. Every original label is wrong. Fortunately, the cooling potion has a rather distinctive effect on the glass. Consult the reference card before you begin.
[Reference card: Cooling Elixir leaves persistent frost on the OUTSIDE of its sealed bottle at room temperature. Warming Draught and Transfer Tonic do not. The latter requires two vessels to demonstrate its effect; do not test it yourself. All three have stood at room temperature.]
A: squat round bottle, original Warming Draught label, visible frost crystals on exterior. Inspect: “Frost crystals remain on the outside of the sealed glass.”
B: tall faceted bottle, original Cooling Elixir label, dry glass. Inspect: “The outside of the glass is dry. No frost.”
C: short square bottle, original Transfer Tonic label, dry glass. Inspect: “The outside of the glass is dry. No frost.”
[Objective: Assign Cooling Elixir, Warming Draught, Transfer Tonic exactly once. Evidence always available; inspect opens zoom and caption, not a hidden clue.]
Optional specialty button: Ask [eligible student's name] to examine the frost. [No student voice.] NARRATOR: [Name]'s careful examination draws attention to the frost on Bottle A. Compare that with the reference card: only one potion can cause it. [Highlight frost and reference sentence; record assistance once. If no eligible specialty, use Ask for a hint. Do not hard-code Cordelia or invent a power.]
Incomplete/duplicate: UI “Use each potion name once before submitting.” No penalty. Incorrect complete: SNAPE: No. The old labels are all wrong. Compare the frost with your reference card, then reconsider what remains. Preserve answers.
Hints H1: Compare Bottle A's glass with the reference card. H2: Only Cooling Elixir produces that frost, so A is Cooling Elixir. H3: C cannot be Transfer Tonic and Cooling Elixir is already assigned. C must be Warming Draught; the remaining potion belongs in B. GM reveal uses same evidence; mark assisted separately.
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
ON-SCREEN: Christmas observation exercise. Identify the position that completes the pattern. The enchanted chart records twelve observations during each cycle.
P01: circular chart with 12 numbered positions; repeating sequence large gold, medium silver, small copper. Positions 1–11 filled; 12 blank. Three answer options. Correct=small copper. Use size and text in addition to color. Wrong: Examine the repeating groups of three observations. Hints: compare first three with next three; identify group; complete position 12. After correct or GM skip, reveal a separate 13th point between 12 and 1, labeled XIII. This is a supernatural reveal, NOT a trick answer.
E02 [Mechanical click; brass frame glows.]
NARRATOR: The chart records your final observation. Then, just as the cycle should begin again, something unexpected happens.
[Historical annotation:] An extra interval recorded between the close of one cycle and the beginning of the next. Observation inconsistent with ordinary temporal measurement. December 1891.
NARRATOR: According to the instrument, there is a moment between two moments. An observation that should not exist.
[Faint single bell; point disappears.] NARRATOR: And then the chart returns to normal.
Grant C05 automatically, including date 1891. Button: Save a copy of the annotation; show document image and “Annotation saved”; chartAnnotationSaved=true. If mirror or letter emblem seen, offer Compare chart and clock mark; otherwise defer until known. Show both extra positions without claiming causation. Allow speculation without explanation.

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
DUMBLEDORE: Minerva. Filius. With me, please. Quickly.
MCGONAGALL: Students, remain together!
[Fade black; three slow ticks. Title: The Thirteenth Bell. Subtitle: Christmas is slipping away.]
[Record bell witnessed, clockPhase=extracting, act1Complete=true; retain all flags. End at cliffhanger; no Act II content. See cue sheet for GM fallback and replay. Player-facing captions: Unknown voice, never Keeper.]



---

# Narrative change log — v1.0 → proposed v1.1
Baseline: December 1 story handoff. Locked canon unchanged. All changes below are encounter-level proposals for Creative Director approval, not new magical laws. Full replacement script supplies exact dialogue and conditions.
|ID|Original|Revision|Reason|
|---|---|---|---|
|A1-01 E01|“Our owls are generally very reliable... badger.”|“Owls seldom make mistakes. They do, however, have rather firm opinions about where things belong.”|Gentle absurdity without extra speech|
|A1-01 E01|“Hmm. That is not our usual seal...”|“Not our usual seal. And considerably older than our usual stationery... A letter without a name is still somebody’s letter.”|Observant, warm; no early identification|
|A1-01 I01|Seal inspection implied|Explicit enlarged seal, no opening, journal update; later reading explicit|Visible action, no assumed knowledge|
|A1-02 E01|“Welcome! Welcome... shortage of Christmas pudding.”|“Welcome to Hogwarts!... a complete absence of Christmas pudding.”|Concise whimsy|
|A1-02 E01|“There are other educational considerations...”|“Bring your curiosity. It is a surprisingly useful piece of school equipment, and considerably lighter than a cauldron.”|Distinctive warmth|
|A1-02 E03|“Most of them entirely harmless.”|“Hogwarts is particularly good at surprising people who think they know what to expect. Most pleasantly, I should add.”|Less implication of knowingly unsafe orientation|
|A1-02 E02|Individual Sorting|Visible house/strength confirmation, no assumed student speech|Agency|
|A1-03 E01|“I don't recall it doing that before.”|Visible ordinary–Christmas–ordinary reflection, then “Good heavens. That was not this room...”|Reaction follows evidence|
|A1-03 E01|Inspect reverse / letter seal|Mandatory turn-over; conditional match or explicit inspect|C02 guaranteed; no fake recognition|
|A1-03 E01|Optional “Do you know where the mirror came from?”|Pince introduces ledger; explicit Check historical catalogue or Return|Natural reason to research; no unchosen speech|
|A1-03 E02|“You may take the mirror, if you wish.”|Borrow or leave, distinct dialogue, inventory/location confirmation|Consequences clear|
|A1-04 E01|PLAYER: “Are we allowed to use magic?”|Snape directly forbids casting and retains “I would prefer that you use your brains first.”|No forced speech|
|A1-04 P01|“Bottle A does not contain Transfer Tonic.”|Persistent exterior frost plus always-visible reference card; A Cooling/B Transfer/C Warming unchanged|Positive visual evidence; unique logic|
|A1-04 P01|Vague specialty observation reported in playtest; exact build line unavailable|Optional named student highlights frost and corresponding reference sentence|Actionable assistance without forced dialogue|
|A1-04 E02|Warmth demonstration; PLAYER: “What happened to the fire?”|Simultaneous visible loss/gain, then separate fireplace failure and unsolicited Snape explanation|No forced speech; clear causal distinction|
|A1-05 E02|PLAYER: “Who?”|Peeves: “No idea who it was.”|No false question|
|A1-05 E02|PLAYER: “What were they doing?”|Peeves: “Kept asking people if they remembered a song.”|No false question|
|A1-05 D05-3|“Suppose they did sound a bit miserable.”|Adds “Kept listening as though they expected someone to answer.”|Optional emotional inference|
|A1-06 E02|Optional annotation copy|Explicit save confirmation and optional comparison when emblem observed|Order-independent connections|
|A1-07 E02|Assisted completion grants clue|Always teach stabilization; record actual participation|No invented success|
|A1-08 CS01|“Well! What a pleasure...” / washing-up joke|“Ah, there you are!... I hope yours has disappeared pleasantly.” / ghosts at supper joke|Whimsy, no longer speech|
|A1-08 CS02–03|Approximate chimes and reactions|Automatic timed 12 + 3 seconds silence + 13; cue sheet, GM fallback, conditional mirror|Reliable dramatic contrast|
|Cross-scene|Optional connections generally described|Explicit predicates, journal distinction, replay-safe flags|No room-order locks or unobserved clues|

Audit: all four PLAYER-tagged lines in source removed; optional Library question converted to real action. Existing Peeves answer choices remain selectable, not automatically spoken. Existing Sorting questions/answers remain user-selected. Retained physical invitation text, historical catalogue wording, all mandatory clue IDs, three legitimate endings, and established arc. New frost property is a local fictional potion teaching rule, not a new rule for the clock. Added flags are suggested aliases, not a required architecture rewrite. No Act II content authored or modified.


---

# Puzzle specifications and clue-connection matrix — v1.1
Proposed encounter revisions; no change to Narrative Bible v1.0. Exact dialogue and stage directions in ACT1_SCRIPT_v1.1.md are authoritative for this proposed patch.

## Library A1-03-P01 / M01–M04
Keep approved Library background; three discoverable object overlays (quill, hourglass, mirror); no new room. Maintain found/inspected states independently, count unique objects only. Quill text and upward sand visible. Mirror uses separate close-up with ordinary library reflection first, warm Christmas room second, ordinary again, then reverse. Do not deliver Pince reaction before visible event. Require reflection and reverse even if puzzle assisted; optional catalogue and borrowing remain decisions. Use one identical twelve-mark emblem with extra diamond for both physical/digital letter and mirror. No name, identifiable person or future artifact terminology in reflection. If player exits early, reopen pending step; GM may deliver equivalent stills plus caption. Mirror left behind remains at Pince's desk; revisiting allows explicit retrieval, not duplicate inventory. Catalogue entry is optional and introduced verbally before button; show card, save optional journal automatically. On leave, no mirror shot during bell; on borrow, mirror silhouette. Inspection is not borrowing. No extra mandatory puzzle.
Hints H1 shelves and desk; H2 highlight undiscovered object's region; H3 reveal remaining objects and complete mandatory inspections. Invalid tap: brief “Nothing unusual here” or neutral feedback; no penalty. Found item repeat opens inspection without increment. Completion: “3/3 objects found”, required C02, explicit mirror location. Art: mirror front/reverse, reflection masks or two static crops, same emblem, readable catalogue card; use approved Library art and report missing overlays to Art.

## Potions A1-04-P01
Original labels A Warming, B Cooling, C Transfer; all wrong, each identity exactly once. A squat round with persistent exterior frost; B tall faceted dry; C square dry. All sealed and at room temperature. Reference card visible throughout: only Cooling Elixir causes persistent external frost; neither other potion does. Transfer requires two vessels. Shape differentiates; color is decorative, never evidence. Visible frost must be accompanied by inspection text; no contradictory steam or frost on other bottles. Keep old labels visibly distinct from answer slots. Tap inspection opens zoom and evidence; back preserves answers. Assign each of three names; submit. No real-world chemistry or physical potion test.
Unique proof: frost forces A=Cooling. C cannot be Transfer (wrong old label), nor Cooling (used), so C=Warming. Remaining B=Transfer, consistent with wrong Cooling label. Enumerating all six permutations under constraints leaves exactly one. The original abstract clue 'A is not Transfer' is replaced by inspectable positive evidence. All incorrect permutations rejected; incomplete/duplicate assignments get validation, not a story penalty. Correct and assisted lines differ. Hint levels, specialty line, and feedback in script; no requirement to possess a specialty. If using existing ability costs, do not change system; same evidence remains freely inspectable and GM bypass available. After correct or assist play two-cup demonstration in full: warm donor loses warmth as cold recipient gains, same frame, labels and captions. Fireplace fades only afterward; not caused by tonic. Grant C03 after visible demonstration. Art request: three silhouette-distinct bottles, persistent frost overlay, legible original labels, two cups with swap of steam/frost, fireplace light overlay. If animation unavailable use labeled before/after stills. Do not add new environment.

## Clue-connection matrix
Mandatory evidence is granted after its reveal, including equivalent GM presentation. Optional deductions never gate supper or later endings. Do not credit unobserved optional details. Journal should separate Observation from Possible connection.
|ID and source|Mandatory observation and journal text|Optional investigation / response|Optional journal update / flag|Later payoff (developer only)|
|---|---|---|---|---|
|C01 A1-01|An extra invitation arrived with ours; its recipient is unknown.|Examine seal without opening; enlarged emblem; read only on explicit opening.|sealInspected: Clock with extra mark. letterContentsKnown: writer promises recipient a place at table.|Anchor identity, promise|
|C02 A1-03|Mirror briefly reflected a different Christmas room. A clock with an extra mark is engraved on reverse.|Compare seal and mirror side-by-side once both observed; check historical catalogue if desired.|emblemMatchKnown: Same design on both objects. catalogueKnown: silver mirror, circa 1892, M. Vale, enchantment unclassified.|Historical artifact connection|
|C03 A1-04|Warmth moved from one cup to another. The first cup became cold.|Compare the cups; before/after labels shown together.|transferCompared: The gain in one vessel coincided with a loss in the other; warmth was transferred, not created.|Memory extraction principle|
|C04 A1-05|Peeves saw a figure searching for a song or voice, saying “That's not her voice.”|D05-3 concern choice yields Peeves's recollection that it seemed to expect an answer; other choices retain their own response.|keeperConcernExpressed: The stranger may be seeking someone important to it (inference, not confirmed fact). peevesFavor optional passage clue.|Motive and later rapport|
|C05 A1-06|A thirteenth observation appeared in a twelve-part cycle; similar observation recorded December 1891.|Save annotation; compare chart with observed clock emblem.|chartAnnotationSaved: document available; chartEmblemCompared: Both have an extra mark beyond twelve; relationship unknown.|Artificial extra interval|
|C06 A1-07|Willing, coordinated participation can stabilize an enchantment.|Replay feather demonstration if desired; GM confirms actual participants.|Participation log: each observed contribution, no fabricated accomplishment.|Cooperative reversal|

## Order-independent connections
After any evidence event, recompute availability from actual observed flags. Seal+mirror: if both observed, automatic recognition and journal match (explicit side-by-side view), replay comparison available in journal. Chart+either emblem: offer optional compare when C05 and (sealInspected or mirrorEmblemSeen); if both symbols available show both, else show observed one only. Button opens chart and emblem side-by-side; NARRATOR: “Twelve ordinary positions, and something extra. The resemblance is striking, though it proves very little by itself.” On close mark chartEmblemCompared and record inference. If missing counterpart, no locked mystery button: add later when available. Transfer comparison shows two-cup before/after and text “The gain in one cup came at the expense of the other.” Set transferCompared only on explicit comparison. No optional inference about motives unless concern chosen. C06 replay has no extra reward. Comparisons take seconds and replace unnecessary clicks, not new puzzles; skip all optional actions without blocking progress. No player-facing terms Everlasting Hour, Memory Anchor, Reversal Charm, Keeper or ending solutions.


---

# Visual and audio cue sheet — v1.1
All timings nominal; speech length may shift subsequent spoken cues. Use approved backgrounds/characters, local files, original carol recording, captions for essential events. Missing overlays use labeled stills; request assets separately. No new major environment.
|Cue|Trigger|Visual|Audio / feedback|
|---|---|---|---|
|A1-01-CS01|Start|Snow, owl, castle, envelopes; pause physical delivery|Wind, wings, parchment, warm music|
|A1-01-I01|Inspect seal|Large emblem; return without opening|Caption of extra mark; optional paper sound|
|A1-02-E02|Confirmed Sorting|House announcement and named strength|Hat line, optional fanfare|
|A1-03-OBJ01/02|Inspect|Quill writes; sand reverses|Scratch; Pince response|
|A1-03-M02|Examine mirror|1s ordinary, .5s dissolve, 3s Christmas room, .5s dissolve back|Faint three notes; caption then Pince|
|A1-03-M03|Turn over|Engraved reverse; match if known|C02 journal toast|
|A1-03-M04|Catalogue choice|Readable catalogue card|Pince reads; optional journal toast|
|A1-03-D04|Borrow/leave|Inventory or location confirmation|Distinct response|
|A1-04-P01|Inspect bottle|Zoom and exterior frost or dry glass; original labels|Text evidence; no hint cost for inspection|
|A1-04-E02|Correct/assist|Two cups before; drop; 2s synchronized transfer, 2s hold|Snape explanation, C03; fireplace dims separately|
|A1-05|Encounter|Snowball, Peeves, expression/lean|Whistle, laugh, faint motif, three ticks then silence|
|A1-06|Correct/assist|Fill 12 then reveal XIII; annotation|Click, faint single bell, C05|
|A1-07|Physical completion|Feather rises/glows; then hesitates|Flitwick explanation, C06, motif, separate dinner bell|

## A1-08 cinematic timing
Tap Join Christmas supper unlocks audio in the browser (resume audio context and preload local files as supported); user gesture initiates whole sequence. Do not require taps per bell. Warm Hall and dialogue for ~30–45 seconds (can extend for actual recordings). No ominous score. After applause/food, start bell timeline B=0. Normal chime onsets B=0,1,2,3,4,5,6,7,8,9,10,11 seconds; first Dumbledore line after first onset, duck voice/music as needed. Use normal chime samples with audible tail ending by B=12; fade celebration ambience/music to zero by B=12. B=12–15 absolute silence (no dialogue, ticking, ambience). B=15 extra chime onset = T=0. If samples have longer tail, shift extra onset to exactly 3 seconds after last tail; preserve 12 normal onsets and silence. No accidental dinner bell counted: it occurs in previous scene.
|Relative T|Visual / state|Audio / dialogue|
|---|---|---|
|0|Candles flicker simultaneously; set clockPhase=extracting once|Deep unnatural thirteenth chime, no sudden volume spike|
|0.5–3|Begin Hall desaturation|Dumbledore “No.” then McGonagall “Albus?”|
|3–8|Trees/decor fade; snow stops vanishing; candles extinguish|Two interrupted carol notes, then quiet|
|8–16|Flitwick looks toward tree; McGonagall hesitates|Faculty lines as scripted, pauses respected|
|16–21|Letter trembles and glows; optional mirror shot only if carried|Faint motif|
|21–29|Indistinct silhouette only if mirror carried; otherwise letter/Hall|Unknown voice: “There you are. [pause] Again. Just once more.”|
|29–37|Reflection shadow if carried; faculty reactions|Ticking, Dumbledore and McGonagall lines|
|37–42|Fade black; title/subtitle; act1Complete=true|Three slow ticks, then quiet|
Speech finish controls next spoken cue if recording runs long; do not cut lines to meet nominal timing. Keep exact bell count/silence independent. Captions “Bell 1 of 12” through “Bell 12 of 12” optional accessible mode; after silence caption “An unexpected thirteenth chime”; never preview extra chime. No jump scare. Unknown voice label only.

## GM and playback reliability
GM Start cinematic uses same gesture unlock. If audio blocked show explicit Enable sound or Continue with captions; never claim audio played. Silent mode uses same onsets, visible pulse and caption, then extra pulse and Hall transformation. GM pause/resume preserves cue index; if interrupted on iPad backgrounding, pause and resume explicitly or restart from pre-bell checkpoint; cancel prior timers/audio to prevent doubled chimes. GM manual step: warm supper, normal bells 1–12 one at a time, three-second hold, extra bell, transformation, faculty, letter/optional mirror, voice, title. Offer manual completion with equivalent narration and record assisted. Replay presentation without repeating state writes, inventory grants or trust. Save before cinematic and after completion; if mid-cinematic resume not supported restart from saved pre-bell cue without duplicate state. Test local audio on iPad Safari and TV; no actual media or code supplied here.


---

# Locked Narrative Bible v1.0 — implementation digest
Timeless Hogwarts during Dumbledore's tenure. No Harry/Ron/Hermione cameo necessary. The family are new students attending a genuine Christmas orientation before formal education. Dumbledore suspects minor irregularities, not imminent danger; faculty is already investigating. No prophecy, bloodline or child-only magic. After the bell faculty contain spreading effects, protect students and supervise investigation; players have fresh observations and tools, earn responsibility and act with adult support. New arrivals have fewer Hogwarts Christmas memories; faculty protection limits further effects, not immunity.

## History and magical rules (developer-only spoilers)
In autumn 1891 Mara Vale (~16) worries for her ill sister Elspeth (~10), lively and funny. At Christmas she writes an unofficial invitation, promising a place at her table. She creates the Everlasting Hour to preserve a happy memory of them together. Early 1892 discovers compulsory extraction harms others; spring 1892 stops it, restores stolen memories, separates tools, seals clock and creates a magical echo to guard it. Neither sister's ultimate fate is known. Keeper is not a ghost or soul, has incomplete memories, can reconsider immediate decisions but cannot grow into a complete human life. It remembers protecting Elspeth's voice and forgets preventing harm. Annual renewal of seasonal charms plus deteriorating seal lets it deliberately reactivate clock; it expels the original letter via unfinished delivery intention attaching to Hogwarts owl correspondence. Clock retains anchor imprint, so works without physical letter. Recipient name fades with anchor identity; restored when Mirror identifies original memory.

Clock preserves echoes, not time; no resurrection or time travel. Forced vividness consumes emotional resonance from related Christmas memories; removes access, storing recoverable impressions. The artificial thirteenth hour is superimposed on normal time, not a stop to time; thirteenth bell signals full extraction. Seasonal memory-linked charms fail (cold, faded decorations, forgotten songs); physical reality not rewritten. Voluntary recollection produces a copy without removing original; not unlimited fuel. Safe repair lets echoes fade naturally and be renewed willingly. Clock phases: dormant, awakening, extracting, arrested, released, resolved. No permanent failure based on elapsed real time.

Four components: Winding Key arrests extraction (Act II cache); Memory Mirror reveals and separates echoes (Act I Library); Reversal Charm returns stolen memories (Act II fragments); Memory Anchor is seventh letter (Act I). Sequence: arrest -> identify/separate with Mirror and Anchor -> release using cooperative Reversal Charm -> resolve. All endings restore stolen memories first. Destroy: dismantle clock, original impression ends, Keeper fades, letter/story remain. Repair: remove compulsory extraction, willingly shared fading echoes, Keeper guardian under supervision. Seal: disconnect energy, dormant original impression naturally fades, Keeper transferred to portrait with Dumbledore's assistance. Foreshadow transfer principles in Act I; no reveal of solutions/endings to players yet. All endings equally legitimate, available regardless of rapport. Epilogue restored Great Hall, extra place setting honors Elspeth, no resurrection.

## Later scene continuity (not to implement yet)
A2-01 faculty emergency (C07 Christmas memories affected); A2-02 Mara records (C08 creator, C09 recoverability); A2-03 Keeper demands letter (C10); A2-04 physical cache (C11 key, C12 reversal); A2-05 deduction (C13 separation, C14 voluntary copies); A2-06 original memory (C15 Elspeth, C16 echo, C17 Mara intended no harm); A3-01 arrest; A3-02 cooperative restoration (C18 three safe resolutions); A3-03 final choice; A3-04 epilogue. Preserve all Act I flags across transition. No early terms Everlasting Hour, Keeper, Memory Anchor or Reversal Charm in player-facing journal. Never make necessary clues optional or lock progress because of early choices.

## Narrative pillars and character register
Wonder before peril; discovery before explanation; consistent magic; compassion alongside courage; every player a protagonist. Original characters and Christmas Invitation tradition are adventure-specific, not official canon. Dumbledore host→mentor→collaborator, admits limits and never takes credit. McGonagall authority→supervisor→advocate, protection balanced with earned trust. Peeves nuisance→witness→unlikely ally, not responsible for awakening. Flitwick enthusiastic teacher→adviser; coordination lesson returns in finale. Sorting Hat theatrical, observant, no prophecy. Mara inventive, loving, ambitious, overconfident, recognizes harm and acts responsibly; house unspecified. Elspeth playful, curious, interested in Hogwarts, not defined by illness; no diagnosis or fate specified. Keeper unseen presence→threat→confused guardian→recognition→responsibility. It can resist or assist release but cannot overpower faculty indefinitely; coercion risks stored impressions. It originally guards seal, protects memory and prevents harm, but loses context of first/third instructions. Avoid portraying it as a generic monster. Snape/Pince minor Act I roles only.

## Original memory and recurring motifs
Christmas visit home, 1891: Mara describes Hogwarts; Elspeth asks whether ghosts attend supper and whether Peeves has been hit with pudding. Mara makes a pretend invitation, Elspeth asks her to save a place at the table. They laugh and perhaps sing a short carol. This is the cherished moment, not a death scene. Exact later dialogue still pending. Letter, voice, melody, table and unfinished promise recur. No resurrection or reveal of future fate. Faculty protection contains clock influence before new arrivals' broader memories are affected. Decorations fail because seasonal charms depend on festive associations; no rewriting architecture. The echo is artifact-bound and has limited ability to respond to evidence, not a human soul. Mara separated tools deliberately for safety; mirror harmless by itself, donated to collection circa 1892; key and instructions concealed. Original letter was retained inside mechanism until awakening. Clock's anchor imprint keeps it running even without letter.

## Full 90-minute beat sheet (future scenes not part of Act I implementation)
0–4 A1-01 An Unexpected Invitation; 4–10 A1-02 Sorting; 10–16 A1-03 Library; 16–21 A1-04 Potions; 21–25 A1-05 Peeves; 25–28 A1-06 Astronomy; 28–32 A1-07 Charms; 32–33 A1-08 Bell (expanded script targets finish by 35, adjust subsequent pacing).
33–38 A2-01 Something Is Missing: faculty protects castle, students share observations, earn supervised investigation. C07.
38–45 A2-02 The Forgotten Student: revisit Library, reconstruct school records and journal, identify Mara, recoverable memories, hiding clue. C08–09.
45–51 A2-03 The Keeper: mirror/portrait or indistinct figure demands letter; help/refuse/question changes rapport. C10.
51–59 A2-04 Mara's Hidden Cache: real-world hunt for three envelopes/objects (key, reversal fragment, personal note); GM owl fallback. C11–12.
59–65 A2-05 The Broken Enchantment: deduce functions and correct order, learn destruction before release risks loss; freely recalled copies. C13–14.
65–69 A2-06 Elspeth: Mirror reveals original memory, name returns, identity/purpose of Keeper established. Faculty helps locate chamber. C15–17.
69–74 A3-01 Beneath Hogwarts: protective faculty magic, Winding Key arrests theft.
74–80 A3-02 Counter-Enchantment: each participant contributes, separate original using Mirror and Anchor, return stolen memories with Reversal Charm and willing coordination. C18 safe resolutions. Recollection may be invented or a Christmas wish; no personal disclosures required.
80–85 A3-03 Keeper's Choice: accept responsibility, group chooses Destroy (Final Hour), Repair (Living Hour), Seal (Quiet Hour). All legitimate; no early rapport gates.
85–90 A3-04 A Place at the Table: restored colors/candles/song/warmth, Peeves joke, McGonagall compliment, Flitwick recognition, Dumbledore individual acknowledgments, additional place setting and letter with Elspeth's name. End warmly, no sequel hook.

## Master clue dependencies
C01 extra letter → anchor; C02 clock emblem → artifact connection; C03 transfer → extraction; C04 voice search → Keeper motive; C05 extra interval → bell; C06 coordinated intention → reversal. C07 Christmas memories targeted → scope; C08 Mara created clock in 1891 → origin; C09 displaced memories recoverable → no premature destruction; C10 Keeper recognizes letter → attachment; C11 Winding Key arrests → stop extraction; C12 Reversal Charm returns → restoration; C13 original memory separation → safe reversal; C14 voluntary recollection non-destructive → restoration/repair; C15 Elspeth recipient → revelation; C16 Keeper is echo → persuasion; C17 Mara intended no harm → responsibility; C18 three safe resolutions → decision. Required clues have backup professor, document, owl or GM delivery. Optional details can be missed. Historical and mechanical investigations converge before ending branches.

## Scope and production priorities
Essential: opening/Sorting, four exploration locations, three pre-bell digital puzzles, Charms, bell, directed investigation, physical hunt, one substantial reconstruction puzzle, cooperative finale, three ending variations sharing epilogue. Five major narrated sequences (arrival, bell, original memory, confrontation, restoration). Reuse changed room art. Enhanced only after full game works: additional sightings, Sorting lines, memory animation, portraits, optional common rooms/quests; defer extensive branches and combat. Target full adventure playable by Dec 12, integration by Dec 19, playtest/fixes by Dec 23, freeze/prep Dec 24, play Dec 25. Planning targets, not verified commitments.

## Continuity safeguards
No prophecy or secretly deliberate recruitment to solve crisis; no arbitrary child-only magic or adult disappearance. No time travel, resurrection, Keeper soul, automatic restoration through destruction, unlimited energy from one memory, mandatory personal disclosure, permanent puzzle failure, or objectively best ending. The Keeper's fate differs in each ending; sealed clock disconnected and echo transferred to portrait, repaired clock no compulsory extraction, destroyed mechanism and echo binding dissolved. Destroy/repair/seal all occur AFTER restoration. Shared recollection stabilizes reversal in every ending, only repair changes long-term mechanism. Developer-only spoilers must not leak to Act I UI. Earlier illustrative images not approved assets.


---

# Act I GM guide, clue register and developer acceptance criteria
## Clues (player-facing observations)
C01 The Unclaimed Letter — An additional Hogwarts invitation arrived with ours. Its recipient is unknown.
C02 The Clock Emblem — An unusual mark appears on the back of an enchanted mirror: a clock with a curious extra mark. If seal inspected, add: It resembles the seal on the extra invitation.
C03 The Transfer Tonic — Warmth moved from one cup to another. The first cup became cold.
C04 Peeves' Peculiar Visitor — An unfamiliar figure was searching for a particular voice or song.
C05 An Impossible Observation — The Astronomy chart recorded a thirteenth observation during a twelve-part cycle. Something similar was recorded in 1891.
C06 Cooperative Magic — Professor Flitwick demonstrated that willing, coordinated participation can stabilize an enchantment.
End-of-act observation: The castle bells rang thirteen times. Immediately afterward, Hogwarts began changing.
Optional: M. Vale catalogue entry, chart annotation, passage clue, letter contents. Do not reveal terms Everlasting Hour, Keeper, Memory Anchor or Reversal Charm prematurely. Mandatory clues survive all choices and GM assistance.

## State and callbacks (adapt to current game architecture)
letterChoice=reported/opened/concealed; letterContentsKnown; sealInspected; facultyTrust; player houses and individual strengths; mirrorBorrowed (otherwise available in Library); catalogueKnown; peevesRapport (sum of three responses); peevesFavor; keeperConcernExpressed; discoveredClues; completedEncounters; playerContributions; clockPhase. Preserve across save/resume and Act II transition. Do not introduce a formal role/class system. No morality meter. All three future endings available.
Reported callback A2-01 DUMBLEDORE: That curious letter you showed me earlier. I believe it may be rather more important than I realized.
Concealed callback A2-01 MCGONAGALL: Is there anything else you discovered this evening that we ought to know about? Anything at all?
Opened: recognize personal promise later. Catalogue early discovery rewards recognition, never blocks progress. Mirror remains retrievable. Peeves variations as scripted. Flitwick participation and Sorting strength pay off in finale.

## Pacing / prep
0–4 letters; 4–10 Sorting; 10–16 Library; 16–21 Potions; 21–25 Peeves; 25–28 Astronomy; 28–32 Charms; 32–35 supper and bell. Flexible exploration order; these times are guideposts, not forced transitions. If behind, trim repeated optional dialogue, inspections and retries. Keep individual Sorting, three required magical observations, Peeves testimony, cooperative activity and bell. If ahead allow discussion, then trigger supper when ready around 29–30 minutes. No filler. Grant required clue plus equivalent reveal when skipping. Never interrupt a non-interruptible puzzle with the bell.
Prepare one personalized envelope per player, extra old envelope with seal and blank name, actual letter inside, owl delivery location, balloon/soft alternative and clear safe area, names/pronunciation, printed clue register. Test bell volume, dialogue captions, manual completion, scene advance. For 3–10 players adjust individual dialogue length and letter count. GM can choose house, hint or resolve puzzles, confirm physical success, advance with mandatory evidence, pause/replay cinematic. No permanent loss from failure or clock time.

## Visual and audio narrative requirements
Use approved media separately; no images included in story package. Main backgrounds: exterior, Great Hall, Library, Potions, Courtyard, Astronomy. Props: old envelope and recurring clock emblem, quill/hourglass/mirror, three bottles, two cups, chart, feather. Mirror reflection/silhouette and Hall desaturation/candle fade can be overlays. Owl flight can be simple animation. Missing assets are art requests, not additional mandatory environments. Madam Pince text-only acceptable. Do not change approved character designs or commission new major art on story authority. Voice: narrator warm intimate; Dumbledore eccentric gentle; McGonagall precise dry; Hat opinionated; Pince clipped; Snape deliberate; Peeves rapid playful; Flitwick bright; unknown voice searching/desperate. Original carol recording; no film soundtrack required. Prioritize bell, opening, Sorting, Peeves, Flitwick; others text acceptable. Record short logical segments named by scene and character (e.g. a1_08_keeper_voice_01.mp3). SFX owl wings, paper, normal bell, thirteenth bell, candle extinction, ticking, snowball, quill. Captions for all essential information.

## Acceptance criteria
- Physical delivery pause works; all letter branches preserve inventory and correct contents visibility.
- Every player individually Sorted; 3–10 supported; existing systems preserved.
- Four rooms accessible in any order; no fixed-order dependency; all C01–C06 granted before supper, including on GM skips.
- Library three distinct visible targets; emblem reveal, optional catalogue, borrow/leave mirror and later availability.
- Potions unique solution A Cooling/B Transfer/C Warming; demonstration always shows corresponding loss.
- Peeves three choices with exact reactions and persistent rapport/concern flags; C04 universal.
- Astronomy correct small copper; 13th observation appears only after completion/assistance; accessible non-color cues.
- Charms physical activity safe and inclusive; assisted completion teaches principle; participation recorded.
- Supper warm before 12 ordinary bells, silence, then extra chime; visual/audio shift, no premature identity reveal.
- Journal accurately reflects what was observed; save/resume retains state; captions and skip/replay; local offline play; GM fallback.
- Act I ends with clock extracting, Act II handoff available; not whole-game ending. Test all branches and bypasses against source before claiming complete.
