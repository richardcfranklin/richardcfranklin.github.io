# Hogwarts Christmas: The Thirteenth Bell — Acts II & III Production Handoff v1.0
December 7, 2026 | Story Department | Essential Christmas Edition | Developer-only spoilers

## Authority and scope
Narrative Bible v1.0 remains unchanged; CANON_REFERENCE.md is a verbatim copy of the supplied Act I revision's canon reference. ACT1_SCRIPT_v1.1.md and its developer handoff remain the upstream encounter baseline. This package implements the ten established remaining scenes, not a rewrite of Act I. The actual skeleton source was not supplied; adapt these scene/line/state identifiers to it, preserve working systems and reconcile existing interactions rather than duplicate them. No new major location: altered Great Hall, Library, existing passage (transition using Library art), clock chamber already in canon, and the original memory as a close-up overlay. Reuse approved Phase One art. No external assets or code included.

Files: ACT2_SCRIPT.md, ACT3_SCRIPT.md, PUZZLE_SPEC.md, GM_AND_PHYSICAL_PROPS.md, DEVELOPER_QA_AND_CUES.md, CANON_REFERENCE.md. Scripts are exact spoken/caption text; bracketed directions and IDs are not spoken. Buttons are unvoiced actions unless the player explicitly elects a spoken response. Each paragraph under a line ID is a recordable clip; suffix sequential segments if necessary. Player names are runtime captions or GM-read, never guessed recordings. Optional lines may be omitted using the compact route; core facts remain. No unchosen PLAYER speech.

## Timing (elapsed from start of whole game)
| Scene | Minutes | Core activity |
|---|---|---|
| A2-01 Something Is Missing | 35–40 | Evidence triage P01, C07 |
| A2-02 The Forgotten Student | 40–46 | Archive reconstruction P01, C08–09 |
| A2-03 The Keeper | 46–51 | Letter demand and negotiated response, C10 |
| A2-04 Mara's Hidden Cache | 51–59 | Physical hunt, C11–12 |
| A2-05 The Broken Enchantment | 59–65 | Procedure and consent deduction P01, C13–14 |
| A2-06 Elspeth | 65–69 | Memory and identity deduction P01, C15–17 |
| A3-01 Beneath Hogwarts | 69–74 | Arrest extraction |
| A3-02 The Counter-Enchantment | 74–80 | Collaborative separation and release, C18 |
| A3-03 The Keeper's Choice | 80–85 | Three legitimate endings |
| A3-04 A Place at the Table | 85–90 | Shared epilogue |

These are four substantial digital investigation puzzles (not counting physical hunt or finale). The fourth is a compact evidence-matching deduction after the memory; protect the memory's emotional pacing. Time targets untested. If Act I runs to 40 min, use compact route to recover five minutes; do not cut ending discussion or required evidence. All ten scenes complete with GM assistance if needed. No real-time irreversible loss. Group default six, 3–10 supported.

## Continuity gates
At Act I handoff clockPhase=extracting; C01–06 present or deliver equivalent recap. Preserve letterChoice, letterContentsKnown, sealInspected, facultyTrust, mirrorLocation/borrowed, optional catalogue and comparison flags, Peeves rapport/favor/concern, actual player contributions, houses/strengths. Do not assume optional evidence. C07 after triage; C08–09 after records; C10 after demand regardless of response; C11–12 after cache; C13–14 after procedure; C15–17 after memory deduction; C18 after restoration and three options explained. All ending choices accessible, no rapport gate. Explicitly stop extraction before separating and releasing; release before permanent resolution. Original letter remains physically and digitally recoverable in every branch. Neither sister's fate is revealed. Keeper never a ghost or actual Mara. New historical excerpts and puzzle evidence below are delegated elaborations, not additional magical laws. No new side quests.


---

# Act II — The Christmas That Was Forgotten
## A2-01 — Something Is Missing (35–40 min)
Location BG-02 altered Great Hall. Entry: Act I title fades; clock extracting. Do not replay bell. Music absent except faint broken carol. Staff visibly working. C07 puzzle.

**A2-01-E01-01 NARRATOR:** The last note of the bell seems to hang in the air. The Great Hall is still there. The tables are still laid. But the room feels as though someone has taken something out of it that you cannot quite name.

**A2-01-E01-02 MCGONAGALL:** Everyone together, please. Away from the floating candles. Professor Flitwick, can you secure the warming charms?

**A2-01-E01-03 FLITWICK:** At once! The charms themselves are intact, Minerva. Something is interfering with them.

**A2-01-E01-04 DUMBLEDORE:** I had hoped our earlier irregularities were nothing more than an elderly castle being temperamental. I was mistaken. We shall put a boundary around the affected enchantments. No one is to leave it without permission.

[Show golden protective boundary around Hall; faculty remain in place. No immunity claim. McGonagall supervises players.] 

**A2-01-E01-05 MCGONAGALL:** You have spent the evening in parts of the castle we have not had time to examine. Show us what you noticed. Not what you think happened yet. What you actually observed.

Conditional, once, before puzzle:
- reported: **A2-01-LR DUMBLEDORE:** That curious letter you showed me earlier. I believe it may be rather more important than I realized.
- opened: **A2-01-LO MCGONAGALL:** Keep that unusual letter and its contents safe. We may need to compare them with other evidence.
- concealed: **A2-01-LC MCGONAGALL:** Is there anything else you discovered this evening that we ought to know about? Anything at all?
  Button “Show the extra letter” → **A2-01-LC1 MCGONAGALL:** Thank you. Next time, bring something unusual to us a little sooner. For now, keep it safe. Set letterDisclosed=true, bounded trust improvement once. Button “Keep it private for now” → **A2-01-LC2 MCGONAGALL:** Very well. Keep your belongings close, and tell me if anything else behaves strangely. No forced disclosure; later Keeper reaction still possible. Preserve original letterChoice.

### A2-01-P01 — What has actually changed?
[Present six paired observation cards and three evidence trays; see PUZZLE_SPEC. Cards are fresh witness observations, not secret Act I deductions. Players choose how to sort and then select conclusion. All cards inspectable.]
**A2-01-P01-INTRO MCGONAGALL:** We have reports from around the Hall. Separate what people cannot remember from the enchantments that are failing and the things that remain quite ordinary. Then tell me which explanation fits.
**A2-01-P01-WRONG MCGONAGALL:** Look at the second half of each report. Is it a memory that is missing, an enchantment that has stopped working, or something that has not changed?
**A2-01-P01-CORRECT MCGONAGALL:** Precisely. Not every memory, and not every enchantment. The losses all have something to do with Christmas.
**A2-01-P01-ASSIST FLITWICK:** Here, compare these two reports. They remember their lessons and their families, but cannot remember particular Christmas traditions. The festive charms are failing alongside those losses.
[Grant C07 only after conclusion/reveal. Show journal update.]
**A2-01-E02-01 DUMBLEDORE:** Professor Flitwick, I think we must prevent this influence from reaching the rest of the castle. We cannot risk sending it beyond these walls.
**A2-01-E02-02 FLITWICK:** I can hold the boundary with you. It will take both of us to keep the affected charms contained.
**A2-01-E02-03 MCGONAGALL:** There was that curious historical mirror in the library. And an instrument that recorded an extra observation. I will escort you back to the library. You may examine the records while I maintain a safe passage. You will not wander off. Is that understood?
[No assumed student answer. Button “Return to the Library”. High trust optional: **A2-01-E02-TRUST MCGONAGALL:** Your observations have been unusually useful. I shall rely on you to keep them organized. Low trust: **A2-01-E02-CAUTION MCGONAGALL:** We shall check each discovery together before acting on it. Same access.]
**A2-01-E02-04 DUMBLEDORE:** We shall keep the castle safe while you look for the cause. If you find something you cannot explain, do not attempt to force it. A mystery is much less troublesome than an explosion.
Transition Library; C07 required; on assist show correct cards. Compact: omit conditional trust line and last Dumbledore line.

## A2-02 — The Forgotten Student (40–46 min)
BG-03 altered Library; Pince text-only acceptable. C08, C09. No new room. Mirror available regardless of earlier choice.
**A2-02-E01-01 NARRATOR:** The library is colder now. Frost has gathered on the windows, and the little enchanted exhibition has gone very quiet.
**A2-02-E01-02 PINCE:** I have been trying to remember why I put holly on the catalogue desk. I cannot. At least the catalogue itself is still in order. Mostly.
[If mirrorLocation=library, show it on desk.]
**A2-02-E01-03 PINCE (left):** Your mirror is just where you left it. In view of the circumstances, I think you had better take it with you.
Button “Retrieve the mirror” → add to inventory once, mirrorLocation=party; show acquired. GM fallback Pince hands it over, narrate actual transfer. If already carried: **A2-02-E01-04 PINCE:** Set the mirror here for a moment, if you please. I want to compare its mark with the records. [No inventory removal.]
[Catalogue if already known: **A2-02-E01-05 PINCE:** You found the old entry earlier. M. Vale, circa 1892. Let us see what else survives from that period. If unknown: **A2-02-E01-06 PINCE:** This mark belongs to an object in our historical collection. Here is its entry: silver mirror, donated circa 1892, M. Vale. Enchantment unclassified. [Display; set catalogueKnown=true. This is now required research, optional Act I discovery remains rewarded.]]
**A2-02-E01-07 PINCE:** I've found a school register and some loose papers in the historical collection. They were filed separately. See if you can establish which belong together and put them in order.

### A2-02-P01 — The Archive of 1891
[Show six document cards, four event slots and two corroborating reference cards. See exact text and logic in PUZZLE_SPEC. Players reconstruct chronology and identify creator, effect and recoverability.]
**A2-02-P01-INTRO PINCE:** Dates first. Then compare the writer's name and mark with the mirror. A convincing theory requires more than an interesting coincidence.
**A2-02-P01-WRONG PINCE:** Those entries do not quite agree. Look at their dates and the notes about what was taken and what was returned.
**A2-02-P01-CORRECT PINCE:** Mara Vale. A student here in 1891. And the clock was her work. This is rather more significant than an unidentified mirror.
**A2-02-P01-ASSIST PINCE:** These are the four entries in their proper order. The register identifies Mara; the winter notes name her clock; the spring record confirms that the stolen recollections were returned.
[Grant C08 and C09; journal shows title Everlasting Hour now, not before.]
**A2-02-E02-01 MCGONAGALL:** The Everlasting Hour. A device that takes recollections from their owners. If it has begun working again, destroying it before we know how to recover those recollections could be disastrous.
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
Same Library, close-up of mirror, shadow partly obscured. Developer identity Keeper; player captions “Unknown figure” until A2-06. Do not use Mara portrait likeness recognizably yet. C10.
**A2-03-E01-01 NARRATOR:** The glass clouds. A shape moves where the reflection of the library ought to be. It draws nearer.
**A2-03-E01-02 UNKNOWN FIGURE:** You have something of mine.
[Extra letter trembles, seal shown even if concealed; this is an observable event, not forced reading.]
**A2-03-E01-03 UNKNOWN FIGURE:** The letter. It was meant for her. Give it back.
**A2-03-E01-04 MCGONAGALL:** Who are you? What have you done to the castle?
**A2-03-E01-05 UNKNOWN FIGURE:** I am doing what I was left to do. I wound the clock again. I heard her. Only for a moment. If I can just make it clear again…
[Record C10 recognition and attachment. Three actual choices. No relinquish action; letter stays party.]
- D01 “Offer to help find the voice” → **A2-03-D01-A UNKNOWN FIGURE:** You would help? Then find the letter's proper place. Bring it to me. But do not touch the clock. [keeperRapport +1; approach=help.]
- D01 “Ask why the letter matters” → **A2-03-D01-B UNKNOWN FIGURE:** Because it was a promise. I remember that much. I cannot remember the name. I know the voice. I would know it anywhere. [rapport unchanged; approach=question; optional note promiseKnown.]
- D01 “Refuse to surrender the letter” → **A2-03-D01-C UNKNOWN FIGURE:** You cannot keep it from me. I have waited too long. [Glass darkens; rapport −1; approach=refuse.]
[If opened before, optional narrator: **A2-03-E01-OPEN NARRATOR:** The words about a promise and a place at the table seem suddenly more significant. If not opened, optional “Read the letter” displays exact Act I text, sets contents known, does not overwrite letterChoice. Physical GM instructs opening only if selected.]
**A2-03-E02-01 UNKNOWN FIGURE:** Every time I hear her, it slips away again. I must keep it. Just a little longer.
[For 2 sec show silhouettes of other stolen festive images crossing the glass, not their identities. The figure reaches toward letter; shadow causes mirror to tremble. No contact.]
**A2-03-E02-02 MCGONAGALL:** Enough. Whatever you are preserving, it is costing other people something they have not agreed to lose.
**A2-03-E02-03 UNKNOWN FIGURE:** You do not understand.
[Figure disappears; glass normal.]
**A2-03-E02-04 MCGONAGALL:** We need those safety tools. We will not attempt to fight an enchantment we barely understand.
Transition “Recover Mara's cache”. Compact: omit optional reading callback and second figure speech, but retain demand and voice motive. No rapport-dependent access. GM bypass: narrate demand/voice, choose no approach flag rather than invent response; C10 granted.

## A2-04 — Mara's Hidden Cache (51–59 min)
Library desk, physical pause; three hidden envelopes. C11–12. In-world explanation: Mara concealed tools with a retrieval charm; Pince finds instructions, which translate to physical family space. No extra digital location.
**A2-04-E01-01 PINCE:** Here is the folded instruction. Mara did not trust anyone to leave all the tools beside the clock. Sensible, considering what it could do.
**A2-04-E01-02 MCGONAGALL:** It is a retrieval charm. It has hidden the objects beyond this room, where they can be recovered without disturbing the clock itself. I can keep the charm open while you retrieve them.
**A2-04-E01-03 NARRATOR:** Three small marks appear on the parchment. The words settle into instructions for places in your own surroundings.
[Display three GM-configured clues; see props file. Set cacheStarted. Button “Begin search” pauses story, not a hard countdown. GM validates physical finds in any order; players can split into pairs safely or search together.]
**A2-04-FIND-K PINCE:** A winding key. Mara's note says it must be turned back to arrest the extraction. Do not use it until you reach the mechanism. [Show key and note; C11; inventory Winding Key.]
**A2-04-FIND-R PINCE:** Part of a Reversal Charm. It returns displaced recollections to their owners. There are instructions on the back. Keep them with the key. [C12; inventory charm fragment.]
**A2-04-FIND-N MCGONAGALL:** A personal note. It appears Mara was trying to preserve the voice of someone very dear to her. She also knew her experiment had hurt others. [Show note exact prop; cacheNoteKnown=true. Do not name Elspeth yet.]
[Each confirmation displays 1/3, 2/3, 3/3 and item; no duplicate flags.]
**A2-04-GM NARRATOR:** The retrieval charm flickers. An owl appears with the missing parcel. [Show only missing props, physically hand out or display digital equivalent; same find lines.]
**A2-04-E02-01 MCGONAGALL:** Well done. We have the tools. Now we must work out how to use them without making matters worse.
Transition “Reconstruct Mara's instructions”. All three items or GM equivalents required; no extra scavenger stage. Compact: give direct locations after ~3 min, then owl fallback.

## A2-05 — The Broken Enchantment (59–65 min)
Library worktable overlay. C13–14. Four-component tool puzzle plus consent distinction. Act I C03/C06 evidence visible for reference; optional comparison flags not required.
**A2-05-E01-01 MCGONAGALL:** The key, the mirror, the letter and the charm. Four pieces of a plan, and none is much use alone.
**A2-05-E01-02 PINCE:** The archive contained the first half of Mara's instructions. Your recovered fragment completes the sequence. Arrange them before attempting anything.
### A2-05-P01 — Arrest, separate, release, resolve
[Players match tools to three operations, with separation requiring two tools; arrange four operation cards; then classify two memory tests and select safe conclusion. See PUZZLE_SPEC. No actual use yet.]
**A2-05-P01-INTRO MCGONAGALL:** Which tool stops the harm? Which identifies the original recollection? Which restores the others? And what must happen before anyone decides the clock's fate?
**A2-05-P01-WRONG MCGONAGALL:** Think about what the next step needs. Returning memories while the clock is still taking them would accomplish very little.
**A2-05-P01-CORRECT MCGONAGALL:** Arrest the extraction. Separate the original memory from the others. Return the stolen recollections. Only then decide what to do with the mechanism.
[Grant C13; show procedure saved, still not executed.]
**A2-05-P01-MEM-INTRO PINCE:** There is a final entry. Two tests of memory magic. Compare what happens to the person in each.
[Show test A forced removal, test B willing recollection copy. Player-led deduction.]
**A2-05-P01-MEM-WRONG PINCE:** Look at what the person can still remember afterward. Is the original gone, or is a copy present beside it?
**A2-05-P01-MEM-CORRECT MCGONAGALL:** A willing recollection leaves the original with its owner. An extracted one leaves an absence. That distinction may be the most important thing Mara discovered.
**A2-05-P01-MEM-02 PINCE:** She was unable to finish a safer version of the clock. Her notes suggest it could preserve willingly offered echoes if it stopped trying to keep them perfectly vivid forever.
[Grant C14; no unlimited fuel; no final option selection yet.]
**A2-05-P01-ASSIST MCGONAGALL:** Here is the sequence and the evidence. Stop the theft, identify and separate the original with mirror and letter, return the others with the charm, then decide the clock's future. A willingly shared memory creates an echo without removing the original; that is not the same as feeding the old enchantment forever.
**A2-05-E02-01 NARRATOR:** As the letter and mirror are placed beside one another, the glass begins to shine. The room that appeared earlier is returning, clearer this time.
**A2-05-E02-02 MCGONAGALL:** Let it show us what it can. Do not attempt the Reversal Charm yet.
Transition “Look into the mirror”. Compact: GM place procedure cards and ask group to explain one step; show both memory tests.

## A2-06 — Elspeth (65–69 min)
Library, mirror memory overlay MEM-001; C15–17. The original memory is observed here, not yet separated in mechanism. No time travel. Original letter stays inventory. 
### A2-06-CS01 — A place at my table (~65–85 sec)
[Ordinary library reflection -> warm domestic Christmas room, December 1891; two approved portraits in warm frame, no new location/navigation. Original carol motif played softly. No illness imagery necessary.]
**A2-06-CS01-01 ELSPETH:** And the ghosts really come to supper?
**A2-06-CS01-02 MARA:** Of course. They float straight through the tables. It makes passing the potatoes rather complicated.
**A2-06-CS01-03 ELSPETH:** What about Peeves? Has anyone ever hit him with a Christmas pudding?
**A2-06-CS01-04 MARA:** Not successfully. Though I believe the pudding survived.
[Elspeth laughs. Mara unfolds a letter.]
**A2-06-CS01-05 MARA:** Look. Your very own invitation. Not quite official, but I have made it as grand as I could.
**A2-06-CS01-06 ELSPETH:** Will you save me a place when I come?
**A2-06-CS01-07 MARA:** Always, Elspeth. Right next to me.
**A2-06-CS01-08 ELSPETH:** Then you must tell me everything. Even the boring bits.
**A2-06-CS01-09 MARA:** Especially the boring bits?
**A2-06-CS01-10 ELSPETH:** Especially those. [Laugh; hum short motif, optional original recording.]
[Memory fades. Name Elspeth appears on the digital envelope recipient field and, if contents already known, its blank salutation; physical GM provides name overlay on envelope or slips name card onto visible blank, no forced opening or need to alter original.]
**A2-06-CS01-11 NARRATOR:** The ink returns to the empty space on the letter. Elspeth. The invitation was hers.
[Grant C15; letterRecipientKnown=true. If unopened, offer “Read the letter” (exact Act I text, now with restored name) or “Keep it sealed”; promise is already known from memory. Neither gates finale.]

### A2-06-P01 — Who is the figure?
[Three evidence claims with support matching; original memory accessible as still/transcript. Display additional spring notebook leaf and echo record, see PUZZLE_SPEC. The puzzle verifies inference, not a test of whether the family felt sad.]
**A2-06-P01-INTRO MCGONAGALL:** We know whose voice it wants. But who is asking for it? Mara's last record describes something she left behind. Compare that with what we have seen.
**A2-06-P01-WRONG MCGONAGALL:** The figure remembers the promise, but it could not remember the name. Read what Mara wrote about the guardian and its instructions.
**A2-06-P01-CORRECT MCGONAGALL:** A magical echo of Mara. Not Mara herself, and not her ghost. It remembered the promise but forgot the reason she sealed the clock.
**A2-06-P01-ASSIST MCGONAGALL:** The guardian is a magical impression of Mara, made to protect the memory and prevent harm. The figure's own words fit that record. We cannot know what happened to either sister afterward.
[Grant C16–17; set originalMemoryRevealed=true, figure captions now “The Keeper”.]
**A2-06-E02-01 DUMBLEDORE (remote magical communication or portrait panel; no new room):** The boundary is holding. Professor McGonagall has shown me your findings. I recognize the passage from Mara's records. It leads beneath the castle.
**A2-06-E02-02 DUMBLEDORE:** I can protect the chamber with Professor Flitwick. You know the tools and have seen the memory. I think you are in the best position to explain to its guardian what it has forgotten. We shall be with you.
**A2-06-E02-03 MCGONAGALL:** Stay within the protection, follow the sequence you worked out, and stop if anything goes wrong. We will not be far away.
[Button “Enter the passage”. Fade through existing Library passage art/black with steps, not extra room. Transition A3-01. Compact: preserve entire memory if possible, auto-match evidence with one player explanation; cut repeated mentor lines.]


---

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
[Journal: clock arrested; memories not yet restored. Button “Prepare the Reversal Charm”. GM assist performs same visual and lines, never jumps to released. Compact: skip callback and optional inspections; keep Keeper fear, key action, explicit distinction.]

## A3-02 — The Counter-Enchantment (74–80 min)
Clock chamber, cooperative final challenge A3-02-P01; entry arrested. This is the payoff of C01–06 and C11–14. GM assigns tasks to 3–10 players, with no one required to disclose personal memories. Full challenge specification in PUZZLE_SPEC.
**A3-02-E01-01 MCGONAGALL:** The key has done its work. We must identify the original memory before we release the others.
**A3-02-E01-02 FLITWICK:** Do you remember our levitation exercise? Small contributions, carefully coordinated. The same principle will help keep the Reversal Charm stable. Everyone who wishes to contribute can do so.
[Show role/task cards. Each is a meaningful action; players select or GM assigns. Record only actual contribution, no fictional student dialogue.]
**A3-02-P01-01 DUMBLEDORE:** Begin with the letter. That is what connects the clock to the memory Mara chose to preserve.
[Anchor operator places letter in reading position, not lost to clock. Mirror operator aligns front to stored echoes. Show three clearly distinct echoes and letter name/promise: original = two sisters with invitation; displaced = Great Hall feast and courtyard song. All additional displaced memories represented by those two exemplars.]
**A3-02-P01-02 MCGONAGALL:** Which of these belongs to the original enchantment? The letter and the mirror should agree.
[Choose original image; incorrect: **A3-02-P01-WRONG MCGONAGALL:** Compare the invitation and its promise with what is shown in the glass. Do not choose by brightness. Correct highlights original, separates all others. Set originalSeparated=true.]
**A3-02-P01-03 KEEPER:** That's her. That's the one.
**A3-02-P01-04 FLITWICK:** Now the Reversal Charm. We must sustain it together while the other memories return to their owners.
[Charm operator confirms saved instructions. Cooperative contribution round. Each player offered one choice: recall a happy Christmas moment silently; invent a joyful Hogwarts moment; offer a wish for someone; or help by holding the agreed rhythm/gesture. No text or audio recording of content. GM can confirm an accessible seated or nonverbal contribution. Willing participants only; GM/faculty fill unclaimed slots. Shared echoes are copies; wish/gesture is coordination, not a stolen memory or fuel.]
**A3-02-P01-05 FLITWICK:** Think of something you are happy to share, if you wish. You need not tell us what it is. Or simply help us keep the charm steady. Nobody is to give up a memory.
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
**A3-03-E01-04 DUMBLEDORE:** We do not know what became of either sister. But we know what Mara intended when she closed this chamber. You have recovered her instructions, and you have returned the memories. What remains is a decision about the future.
[Show three equal-sized cards, same visual weight, all benefits and sacrifices visible. No recommended badge, ranking, score or secret preferred ending. Optional Ask each character about option returns neutral fact only.]
- Destroy / The Final Hour: Dismantle the clock permanently. Original magical echo ends; Keeper's binding dissolves and it fades. Letter and witnessed story remain. No reactivation possible.
- Repair / The Living Hour: Remove compulsory extraction; preserve willingly offered echoes that can fade and be renewed voluntarily. Original remains accessible, Keeper guardian with faculty oversight. No perfect permanence.
- Seal / The Quiet Hour: Disconnect energy and permanently seal mechanism; original impression dormant and may fade naturally. Transfer Keeper's remaining impression to enchanted portrait with Dumbledore's help; device not available for ordinary use.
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
[Pause, warm motif.]
**A3-04-CS02-03 DUMBLEDORE:** Wherever Elspeth's story may have led, there is a place for her memory here. And there is a place for every one of you.
**A3-04-CS02-04 DUMBLEDORE:** Now then. I suggest we eat before the pudding makes another attempt at escape.
[Optional soft laughter.]
**A3-04-CS02-05 DUMBLEDORE:** Merry Christmas.
[Fade to warm Hall or title card “Merry Christmas from Hogwarts.” Music continues briefly. Optional physical final letter from props file, no required extra activity. gameComplete=true. No sequel hook. GM transition to actual family Christmas celebration. Compact: use single group commendation + short individual captions, preserve extra place and last lines.]


---

# Investigation and restoration puzzle specifications
All puzzles are offline, use existing UI patterns where possible, have inspectable evidence, tap-to-select/tap-to-place alternatives to dragging, no hover-only data, and no required trivia or color recognition. Display textual labels on every card. Incorrect answers retain work and incur no irreversible penalty. Three progressive hints per puzzle; GM resolve shows the complete evidence and conclusion before granting clues. Optional student specialties may direct attention to specific evidence, not gate it or speak on behalf of the student. Use shuffled card order but stable IDs. Keep 3–10 players engaged by inviting different evidence leads; one input operator does not own all decisions. Dialogue IDs refer to ACT2_SCRIPT/ACT3_SCRIPT.

## A2-01-P01 — What has actually changed? (3–4 min)
Purpose: derive C07 from concrete observations, not guess which spell caused them. Three trays labelled Missing recollection / Failing festive charm / Unchanged. Each witness report is a single card with one explicitly classified finding. Six cards, no category quota disclosed. The comparison statements are in the text, not dependent on optional Act I discoveries.

| Card ID | Exact card text | Correct tray |
|---|---|---|
| T1 | Flitwick recognizes the Great Hall tree, but cannot remember why it is there. | Missing recollection |
| T2 | A student remembers their family and school lessons, but cannot recall their usual Christmas song. | Missing recollection |
| T3 | The enchanted snow used to vanish before touching the tables. Now it falls onto the plates. | Failing festive charm |
| T4 | The seasonal warming charm is intact, but the room it warms is growing cold. | Failing festive charm |
| T5 | McGonagall can still name the students and recall the instructions she gave them earlier. | Unchanged |
| T6 | An ordinary door still opens and closes; the stairway and stone walls are where they were. | Unchanged |

After all placed, ask “Which explanation fits all six observations?” Options: (a) All memories and magic are disappearing; (b) Christmas recollections are being lost, and festive charms are failing alongside them; (c) The castle's physical history has been rewritten. Correct b. Selecting b before sorting does not complete puzzle. Evidence: T1–2 establish specific memory loss, T3–4 establish seasonal effects, T5–6 refute universal loss or physical rewrite. No conclusion yet about memory location, source, or irreversibility. Feedback incorrect category: mark tray needing review, no global reset. Incorrect conclusion: “Which reports show things that still work or are still remembered?” Correct: script CORRECT, display journal update C07. Hint 1: read each card's second clause. Hint 2: T1/T2 are recollections; T3/T4 are charms. Hint 3: show all trays and answer with contrast. Specialty example: “Ask [name] to compare the witness reports” highlights T2 and T5; text “Both mention ordinary memories that remain intact.” GM assist shows completed trays and b, plays ASSIST. Uniqueness: category definitions and single main finding determine each card; only b fits all observations.

## A2-02-P01 — The Archive of 1891 (4–5 min)
Purpose: discover clock creator and recoverability from corroborated records. Present six cards, four chronology slots (earliest to latest), two reference slots labelled School register / Object catalogue. All cards inspectable. These are newly scripted historical excerpts consistent with canon; do not introduce Elspeth's name or echo identity yet. Use same clock mark from Act I.

| Card ID | Exact document text | Correct placement |
|---|---|---|
| H1 | Autumn 1891 — Personal notebook, M.V. “My sister's illness is worsening. I promised to show her a Hogwarts Christmas. If only a moment could remain as clear as the day it happened.” | 1 |
| H2 | December 1891 — Experiment sheet, M. Vale, clock mark. “The Everlasting Hour. The preserved recollection repeated with extraordinary clarity. The instrument recorded an interval beyond the ordinary twelve.” | 2 |
| H3 | Early 1892 — Experiment sheet, same mark. “A pupil could not recall a Christmas celebration after the clock drew upon it. The impression appeared within the mechanism instead. It had been displaced, not erased.” | 3 |
| H4 | Spring 1892 — Safety record, M. Vale, same mark. “I have stopped extraction and returned the displaced recollections. I cannot yet finish the safer design. I shall seal the device and place its safety tools apart. Consult the retrieval instruction.” | 4 |
| H5 | Hogwarts school register, 1891 — Mara Vale, student. Research interests: charms and enchanted objects. Initials M.V. | School register |
| H6 | Historical collection catalogue — Mirror, silver. Donated circa 1892. M. Vale. Enchantment unclassified. [Clock mark shown beside inventory sketch.] | Object catalogue |

Then two claim questions. Q1 “Who made the Everlasting Hour?” options Mara Vale / the catalogue keeper / an unknown modern professor. Correct Mara; require select supporting H2 and H5 (H4 also corroborates, accepted alternate support H4 in place of H2 only if H2 has already been placed and read). Q2 “What do the records establish about stolen recollections?” options destroyed forever / displaced and recoverable / sent into the past. Correct displaced and recoverable; support H3 + H4. To minimize input burden, use paired prewritten claim-and-evidence choices or allow two evidence taps per claim. Wrong feedback: “The dates establish order, but the signature and the outcome establish what happened.” Hint 1: distinguish dated events from reference records. Hint 2: H1→H2→H3→H4; compare initials with H5. Hint 3: show full solution, highlight H3 and H4 as proof of recovery. Correct/assist use script lines, grant C08 and C09. No reward for guessing without reading; all cards remain accessible after completion. If catalogue known from Act I, highlight prior discovery rather than re-awarding. If mirror left, retrieval happens before puzzle. Uniqueness: four nonoverlapping periods impose total order, H5/H6 labelled types; H2 + H5 name creator, H3/H4 explicitly contradict other conclusions.

## A2-05-P01 — The Broken Enchantment (4–5 min)
Purpose: reconstruct a working procedure and distinguish willing copies from extraction. Use four tool cards and four ordered operation cards, plus two memory test cards. The evidence is explicitly presented; no need to remember exact wording from prior scenes. Inventory cards remain real inventory; arranging is simulation only, no consumption or actual clock operation.

Reference strips (exact text):
- R1, key note (cache): “Turn the Winding Key backward to arrest extraction. Do not disturb the stored impressions.”
- R2, archive: “The original letter identifies the recollection chosen for preservation. The silver mirror makes the stored impressions distinguishable. Use both after extraction has stopped.”
- R3, recovered charm fragment: “Return only the displaced recollections to their owners. First distinguish them from the original. Several willing participants may steady the reversal together.”
- R4, archive: “Do not dismantle, alter, or permanently seal the mechanism until the displaced recollections have been safely returned.”
- R5, Act I C03: “Warmth moved from one cup to another. The first became cold.”
- R6, Act I C06: “Willing, coordinated participation stabilizes an enchantment.”

Step A: match tool cards Winding Key / Tarnished Mirror / Original Letter / Reversal Charm to operation slots (one, two, one, zero tools respectively), then order operations. Cards:
1. Arrest extraction — Key.
2. Identify and separate original — Mirror + Letter (order within pair immaterial).
3. Release displaced recollections — Reversal Charm.
4. Resolve the mechanism permanently — no additional component required; decision later, faculty support.
Uniqueness proof: R1 stops extraction; R2 explicitly after arrest and requires both tools; R3 requires separation; R4 requires release before resolution. Strict chain gives one order, tool mapping unique. Never confuse mirror inspection in A2-06 with actual separation inside mechanism in A3-02.

Step B: show two illustrated experiments with identical initial person/remembered song. Test A “The clock extracts the recollection without asking. Afterward, the person cannot recall the song; an impression remains in the device.” Test B “The person willingly recalls and shares the song. Afterward, the person still remembers it; an echo is also visible.” Ask match labels Extraction / Willing echo; correct A/B. Then choose safe principle: “One happy memory powers the original clock forever” / “The old extraction must be removed; willingly offered echoes can soften and be renewed by choice” / “Erase the person's original memory to preserve a copy.” Correct second; read Mara's note: “An offered echo need not be held at perfect vividness. Let it fade naturally, and renew it only by choice. My safer design is unfinished.” This is canon's research, not an extra source of infinite fuel. C13 after step A, C14 after step B. Feedback as script. Hint 1: identify what must stop first and what must remain with owner. Hint 2: key first, mirror and letter next; Test B leaves original intact. Hint 3: show order, mapping, both tests and correct conclusion. GM resolve presents full procedure and both tests, grants both clues. No future ending selected here. Save procedure as readable journal card; revisit in chamber.

## A2-06-P01 — Who is the figure? (2–3 min, after 65–85s memory)
Purpose: derive C16/C17, not interrupt C15 emotional reveal. Present three paired claim slots with six evidence cards (two per slot). Use compact click-to-match or paired answer cards, allow reading transcript. The memory name reveal C15 happens automatically before puzzle. Claim slots and exact evidence cards:
- Claim 1: “Whose voice is being sought?” E1: memory transcript: “Always, Elspeth. Right next to me.” E2: figure: “It was meant for her… I know the voice.” Correct conclusion Elspeth's voice (not Mara's or a current student's). E1 and E2 combined support attachment; actual letter name confirms. 
- Claim 2: “What is the figure?” E3: Mara's spring notebook: “I have left an enchanted impression of myself to guard the sealed clock. It contains what I remember and what I have learned; it is not my living self.” E4: figure: “I am doing what I was left to do… I cannot remember the name” (use shared line “I am doing what I was left to do” universally; name clause only if question selected). Correct conclusion Mara's magical echo (not Mara herself or her ghost). 
- Claim 3: “What instruction has it forgotten?” E5: guardian instruction leaf: “Guard the sealed clock. Protect the original memory. Prevent the enchantment from harming others.” E6: observed evidence: “The figure said, ‘I wound the clock again. I heard her.’ Christmas recollections are now missing.” Correct conclusion prevent harm and respect the seal (not preserve every recollection forever or invite Elspeth to Hogwarts). 
Players match pairs to claims and select conclusion from three options per claim (can combine pair+conclusion into one tap selection per row). Each pair's direct subject distinguishes it; no assumption about sister's eventual fate. C16 and C17 granted only after correct/assisted explanation. E4 must not display unselected branch dialogue; use universal line. E6 is supported by the figure's universal admission “I wound the clock again. I heard her” and current clock behavior; add record from same notebook “Renewal of the seasonal enchantments may expose the seal as it weakens; the guardian must not wind the clock again.” Do not assert a new cause beyond canon. McGonagall confirms deduction; caption “The figure reactivated the clock to recover Elspeth's voice; the old seal had weakened and seasonal enchantments offered an opportunity.” Hint 1: compare what Mara wrote with what the figure remembers. Hint 2: E3 explicitly describes an impression; E5 lists its instructions. Hint 3: show all pairs and conclusions, play ASSIST. Uniqueness: E1/letter names recipient, E3 defines nature, E5 + observed harm show forgotten safety instruction. Neither age nor death is used as evidence. Optional compassion callback if concern flag: McGonagall “You were right to notice its distress. We still have to stop what it is doing.”

## A3-02-P01 — Collaborative restoration (6 min, not counted as investigation puzzle)
Sequence is gated, not timed. A3-01 must first arrest with key. Six meaningful contributions for six players: (1) key operator from previous scene, (2) letter reader/anchor placer, (3) mirror aligner, (4) evidence interpreter selects original, (5) charm reader/sequence confirmer, (6) coordination leader or Keeper interlocutor. Every participant can also choose a voluntary recollection or gesture. For 3 players combine tasks; for 7–10 split evidence inspection, consent/coordination and release confirmation, rotate input, invite each to contribute once. No person is excluded by house or specialty. A player may decline; faculty cover task, do not fabricate participation. No required disclosure, no recording of recollection.
1. Verify arrested, all components, letter name. Display letter and mirror. Place letter and align mirror (buttons or tap targets; clear highlighted result). 
2. Three image cards with text: O1 “Two sisters laughing beside a Christmas tree; a handwritten invitation between them”; O2 “The Great Hall supper; floating candles and decorated trees”; O3 “A courtyard celebration; a group singing a carol.” Correct O1 matches letter and original memory. O2/3 representative stolen echoes, not only two memories in clock. Incorrect explains compare letter. Selecting O1 separates original; visual distinct outline and caption, no release yet. 
3. Confirm Reversal Charm; display operation order and C06. Invite willing participation, GM/group check individual task completion. Voluntary real/invented happy memory creates a non-destructive echo; wish/gesture is willing coordination. No claim that memories fuel original indefinitely. If none wishes to recall, faculty can offer its own willingly shared recollection, players may coordinate. No participation gate beyond group/GM confirms ready. 
4. Release button enabled only once originalSeparated and charmReady and arrested. Show all displaced echoes returning, original remains. Set released and memoriesRestored; C18 after choice explanation. No final resolution until A3-03. 
Hints: H1 read letter and identify depicted promise; H2 O1 is original, separate before release; H3 GM places tools, faculty stabilizes, group confirms and watches full restoration. Wrong action never consumes or destroys component. If user attempts release early, state “First stop extraction / identify the original / prepare the charm” as appropriate. Actual contribution tracker records completed task, not mere selection. GM can demonstrate and log assistance without claiming universal success. All paths lead to same restored memory state before endings.


---

# GM narrative guide and printable physical props
## Preparation before Christmas
Prepare existing Act I materials plus three sealed envelopes labeled on inside K, R, N. No new expensive props. Key may be a printed image or ordinary decorative key (not a household lock key needed for access). Reversal Charm is paper. Personal note is paper. Hide within safe reachable areas selected by GM; no climbing, appliances, electrical outlets, outdoor searches or private belongings. No locked spaces. Configure the three clues using existing physical challenge fields, or GM reads custom clues; examples below are optional and not a claim about the family's home. Keep duplicate digital copies and printed originals at GM station. Prepare a small paper strip with “Elspeth” for the original letter reveal, and optional final letter. Use the same clock emblem on papers as Act I; do not label anything Memory Anchor on player-facing material before Act II explanation. No spoilers on envelope exterior.

## A2-04 physical hunt (8 minutes)
At start, display all three clues concurrently; allow team search or pairs (3–10 players). Default examples, only if corresponding safe hiding location exists:
- K: “Where stories stand shoulder to shoulder, seek the little thing that turns.” Hide envelope next to books on an accessible shelf.
- R: “Where tired travelers rest their heads, a sleeping secret waits beside them.” Hide beside a living-room cushion, not under a heavy object.
- N: “Where winter visitors leave their coats, a folded promise waits.” Hide on an accessible coat hook or nearby surface.
GM can replace clue and location independently. Before play verify each clue points unambiguously to its chosen area. If a location is unsafe or absent, use a direct safe clue. Never require searching the whole house. Confirm each find on screen, order arbitrary. After 2 minutes, provide region hint; after 4, specific surface; after 6, hand remaining envelopes or use owl fallback. At 8 minutes end search. On shorter route give all clues directly and recover at ~4 minutes. Do not assign a player an action they did not perform. Count found only after GM confirmation; distinguish assisted delivery. Exact text below, print each separately.

---
PROP-K — THE WINDING KEY (inside envelope)

To arrest the extraction, turn the Winding Key backward. Do not disturb the stored impressions. The clock must be stopped before the displaced recollections are returned.

M. Vale

[Include key drawing or physical key.]

---
PROP-R — REVERSAL CHARM FRAGMENT (inside envelope)

Return only the displaced recollections to their owners. First distinguish them from the original. Several willing participants may steady the reversal together.

The original must remain separate until the fate of the mechanism is decided.

M. Vale

---
PROP-N — PERSONAL NOTE (inside envelope)

I had thought that if I could keep one moment perfectly clear, I need never be afraid of forgetting it. I did not understand what the clock would take from other people.

Her voice is precious to me. So are the recollections that belong to everyone else. I must not forget that again.

I have put the tools where they can be recovered without opening the clock. I hope there will never be a need for them.

Mara

---
PROP-NAME — reveal at A2-06 after memory only: Elspeth
[Place over blank recipient line; keep original letter intact. If physical letter unopened, reveal name digitally and offer opening now, not a forced physical action. The magical name return is observed in either case.]

---
OPTIONAL PROP-FINAL — give after epilogue, no extra activity

HOGWARTS SCHOOL OF WITCHCRAFT AND WIZARDRY

Dear students,

It is not every Christmas that Hogwarts finds itself in need of a little help from its newest students. You have shown that courage, curiosity and kindness are rather useful forms of magic, particularly when practiced together.

Thank you for helping us remember what matters. There will always be a place for you at our table.

Merry Christmas,

Albus Dumbledore
Headmaster

---
## Pacing and intervention
| Elapsed | Target | Compact route if late |
|---|---|---|
| 40 | C07 | Place first two cards, ask conclusion, show rest |
| 46 | C08–09 | Reveal chronology, players identify proof of recovery |
| 51 | C10 | One response to figure, omit optional letter callback |
| 59 | Cache complete | Direct locations at 3 min, owl missing items |
| 65 | C13–14 | Pre-place tools, players order steps and compare two tests |
| 69 | C15–17 | Preserve memory, GM match evidence with one group explanation |
| 74 | Arrested | Direct key action, omit extra inspection/callback |
| 80 | Released/C18 | One group contribution round, faculty fill gaps |
| 85 | Final decision | Keep all options and meaningful discussion; omit optional queries |
| 90 | Epilogue | Short individual captions, preserve extra place and farewell |

If Act I finishes at 40 rather than 35, reclaim 1 minute triage, 1 minute archive, 2 minutes hunt, 1 minute procedure. If group is ahead, allow deliberation and reading; no filler. The clock's apparent urgency is narrative, not a failure timer. Never cut memory reveal, consent distinction, arrest/release separation, ending tradeoffs, or extra place. Optional dialogue marked compact in scripts. GM can pause for discussion or accessibility. 

## GM recovery scripts (read verbatim if UI/audio fails)
A2-01: “People remember ordinary things, but particular Christmas memories are missing. Festive charms are failing alongside those losses.” Grant C07 after showing equivalent reports.
A2-02: “The school register names Mara Vale. Her 1891 notes name the Everlasting Hour. In 1892 she recorded a displaced memory and its successful return.” Show cards; grant C08–09; retrieve mirror if needed.
A2-03: “The figure recognizes the extra letter and demands it. It is trying to recover a particular voice.” Grant C10; no invented branch.
A2-04: “The owl has brought the missing parcels.” Deliver equivalents, verify K/R/N, grant C11–12.
A2-05: “Arrest extraction; identify and separate the original with the letter and mirror; release the stolen memories with the Reversal Charm; then resolve the mechanism. A willingly shared memory leaves the original with its owner.” Show two tests, grant C13–14.
A2-06: Read entire memory dialogue or transcript, show recipient name, then “The notebook identifies a magical echo of Mara, created to guard the clock, protect the original and prevent harm. It forgot the safety instruction. Neither sister's eventual fate is known.” Grant C15–17.
A3-01: “The key has stopped extraction. The stolen memories remain within.” Set arrested, show equivalent before/after.
A3-02: “The original is separate. With willing coordination, the charm returns all displaced memories. They are safe, but the mechanism must still be resolved.” Set released only after visible/narrated sequence; show all three choices and grant C18.
A3-03: Read the chosen branch's complete benefit and sacrifice, confirm group decision, then branch dialogue. Do not choose for them.
A3-04: Read shared restoration and final table dialogue. Recognize each real contribution or use neutral welcome. End warmly.

GM may provide direct puzzle answers after hints, without penalty or reduced ending access. No need for family to perform character voices; they may if they choose. Use optional final prop only after credits. If an audio clip fails, show caption and allow GM read; if a visual fails, show equivalent labelled still/text. Do not silently grant a discovery the players have not heard or seen.


---

# Developer integration, clue matrix, audio/visual cues, and QA
## Scene state contract
Adapt identifiers to existing skeleton. Avoid migration that discards Act I flags. Preserve existing house/abilities/GM/inventory/journal/saves; local offline HTML/JS, iPad Safari and TV. Store idempotent sets for evidence and completion, stable line IDs for audio, dialogue index/puzzle state/branch for resume. Do not replay state mutations on revisiting or reloading. Manual skip means equivalent reveal + explicit GM acknowledgment, not silently moving flags. Keep optional discoveries distinct from required. The scripts are production specifications, not code or tested build.

| Scene | Entry | Writes / exit condition |
|---|---|---|
| A2-01 | act1Complete, extracting, C01–06 | C07; letterDisclosed if selected; containmentActive=true after faculty cue; then escorted Library |
| A2-02 | C07 | mirrorLocation=party, mirrorBorrowed=true; catalogueKnown=true after display; C08/09; passageLeadKnown after witness; cacheLeadKnown=true |
| A2-03 | C08/09, mirror party | C10; keeperApproach=help/question/refuse/unselected; keeperRapport delta applied once; promiseKnown optional; keep letter party |
| A2-04 | C10, cache lead | cacheFound set K/R/N (source=physical or assisted); key and charm inventory once; cacheNoteKnown; C11/12 |
| A2-05 | K/R/N, letter, mirror | procedureKnown=true, C13; willingEchoKnown=true, C14; no mechanism mutation |
| A2-06 | C13/14 | C15 after memory, letterRecipientKnown; C16/17 after evidence; originalMemoryRevealed=true; identityKnown=true; chamberProtectionReady after faculty cue |
| A3-01 | C01–17, 4 components, protection | keyUsed=true, clockPhase=arrested; all stored impressions remain |
| A3-02 | arrested | originalSeparated, charmReady; contribution records; memoriesRestored=true, clockPhase=released; C18 after options explanation |
| A3-03 | released, memoriesRestored, C18 | endingPreview separate from committed finalDecision; branch states clockDisposition, keeperDisposition, originalEcho; clockPhase=resolved only after resolution cue |
| A3-04 | resolved | ending acknowledgment, epilogueSeen; gameComplete=true at end |

State names are semantic contracts, not mandatory new engine. A2-03 rapport initial default 0; apply +1/0/-1 once. No ending gate. Faculty trust thresholds use existing implementation; if no tiers, use reported/disclosed vs not, but never block. Preserve actual Act I `mirrorBorrowed` meaning current possession. `letterChoice` immutable, `letterContentsKnown` set only when full text displayed, `letterRecipientKnown` independent (name visible on envelope or in journal even if contents remain unopened). Use original approved Act I letter text if opened later. All four components must be available at finale; neither letter nor mirror consumed. `clockPhase` strictly extracting→arrested→released→resolved, no implicit reset. `originalMemoryRevealed` is observed; `originalSeparated` is actual operation after arrest. C18 granted before final choice but after release; all options visible. Do not accidentally fire restoration on procedure puzzle or memory cinematic.

## Required clue and object matrix
Player-facing journal text below is exact recommended wording; later-payoff column is dev-only. Keep C01–06 unchanged from Act I v1.1, including optional comparisons. If migrated incomplete, recap C01–06 with visible evidence/GM lines before A2-01. Optional links can enrich journal but never gate clues.

| ID | Scene / evidence | Journal text | Payoff / fallback |
|---|---|---|---|
| C07 | A2-01 triage | Particular Christmas recollections are missing. Ordinary memories remain, while festive charms are failing. | Targeted effect; GM reports |
| C08 | A2-02 H2/H5 | Mara Vale, a Hogwarts student in 1891, created the Everlasting Hour to preserve a recollection. | Historical identity; Pince archive |
| C09 | A2-02 H3/H4 | The clock displaces recollections into its mechanism. Mara successfully returned them in 1892. Destroying the mechanism before recovery risks losing them. | Safe reversal; McGonagall recap |
| C10 | A2-03 demand | The unfamiliar figure recognizes the extra letter and wants it returned. It is trying to recover a particular voice. | Emotional motive; GM testimony |
| C11 | A2-04 K | Turning the Winding Key backward arrests extraction without releasing stored memories. | Arrest; duplicate prop |
| C12 | A2-04 R | Mara's Reversal Charm returns displaced recollections to their owners after they are separated from the original. | Release; duplicate prop |
| C13 | A2-05 procedure | Arrest extraction. Use the letter and mirror to identify and separate the original. Release displaced recollections. Only then resolve the mechanism. | Actual procedure; saved card/GM |
| C14 | A2-05 tests | A willingly offered memory creates an echo without removing the original. A safer design would allow echoes to fade and be renewed by choice. | Cooperation and repair; two test cards |
| C15 | A2-06 memory | The invitation was addressed to Elspeth Vale, Mara's younger sister. Their promise at Christmas is the original memory. | Identifying original; transcript/name reveal |
| C16 | A2-06 echo record | The figure is a magical echo of Mara, created to guard the sealed clock. It is neither Mara herself nor her ghost. | Identity; notebook |
| C17 | A2-06 safety leaf | Mara intended the guardian to protect the memory without allowing harm. It forgot that instruction and reactivated the clock to hear Elspeth. | Responsibility; safety leaf + observed testimony |
| C18 | A3-02 after release | The stolen recollections have returned. We may dismantle the clock, remove its compulsory extraction enchantment and repair it, or disconnect and permanently seal it. | Final decision; faculty explanation |

Objects: extra letter from every Act I branch, mirror from borrowed or explicit retrieval, key from K, Reversal Charm fragment from R plus archive completion in A2-05 (same inventory item upgraded, no fifth component), personal note N as journal evidence only. If existing inventory uses different IDs, map semantic aliases. Do not rename player-facing mirror to Memory Mirror before archive explanation; no secret terms leak before discovery. Every journal entry shows new/equivalent reveal once, may replay anytime. Optional connections: C03+C09 transfer/displacement analogy, C04+C10 voice search, C02+C08 clock mark, C05+C08 extra interval, C06+C14 coordinated consent (not equivalence), C01+C15 invitation promise. Show comparison only when both observations known; do not mark optional comparison completed automatically unless actually displayed. No new mandatory puzzles. Exact optional comparison captions:
- “Like the warmth in Snape's cups, a recollection can move from its owner into the mechanism.”
- “Peeves heard the figure searching for a song; the figure now says it wants a particular voice.”
- “The mark on the mirror matches Mara's experiment sheets.”
- “Mara recorded an extra interval in December 1891, just as the Astronomy chart did tonight.”
- “Flitwick's lesson showed how willing coordination steadies a charm; Mara's notes distinguish willing recollection from extraction.”
- “The extra invitation's promise of a place at the table belongs to Elspeth.”

## Visual and audio cue sheet
Use existing approved Gothic pen-and-ink/selective-color art, not a style reset. Phase One manifest verified file names BG-02 Great Hall, BG-03 Library, BG-05 Courtyard, CHAR-01 Headmaster, 02 Headmistress, 03 MischievousSpirit, 04 CharmsProfessor, 07 ElspethVale, 08 MaraVale, 09 Keeper. Existing skeleton may have additional art not supplied; check before requesting. Pince text-only as previously authorized. Cue timing relative to each beat; voice-driven pauses, never hard-cut dialogue. Audio files stable naming e.g. a2_06_cs01_01_elspeth.mp3; split long segments as needed. Caption every essential sound/event. Start/resume with user gesture on iPad; no additional required taps within automatic cinematic, GM can advance/replay. Volume restrained; no jump scare. Do not use film soundtrack; original recording of traditional carol motif from Act I.

| Cue ID | Scene trigger | Visual | Audio / timing | Fallback |
|---|---|---|---|---|
| V201 | A2-01 entry | Altered Hall, same desaturation as bell; staff portraits and protective light perimeter | residual ticking 2s then fade; low wind | altered still and caption |
| V202 | A2-01 triage | six readable witness cards; tray confirmations | quiet tap; no punitive sound | text cards |
| V203 | A2-02 entry | Library dim/cold, frost overlay; catalogue/mirror close-up | page turn, fireplace absent | original BG with tinted overlay |
| V204 | A2-02 archive | six document cards; matching clock mark | page rustle optional | readable text |
| V205 | Peeves callback | approved portrait, slight motion | rattle, laugh | static portrait/text |
| V206 | A2-03 mirror | ordinary glass clouds 2s; obscured Keeper silhouette, no identifiable face | distant motif, voice filtered lightly, no horror sting | silhouette still + caption |
| V207 | A2-03 demand | letter tremble, seal pulse, shadow reaches, retreats | soft parchment, rising tick then silence | still with captions |
| V208 | A2-04 cache | three envelope slots and item images; tally after confirmation | optional soft chime each find; owl wings on assist | text card and GM physical prop |
| V209 | A2-05 procedure | tool cards and ordered diagram; two memory tests with before/after labelled original vs echo | soft confirmation | textual diagram |
| V210 | A2-06 CS01 | normal mirror -> warm domestic room within oval, Mara/Elspeth portraits; no illness/death imagery | motif ~2s, exact voice dialogue ~65–85s including pauses, laugh | stills and transcript |
| V211 | A2-06 name | faded recipient replaced by Elspeth; 2s hold; optional physical name strip | paper, faint motif | labelled name card |
| V212 | A2-06 deduction | notebook, safety leaf, paired evidence; then Keeper identity label | understated confirmation | text |
| V301 | A3-01 chamber | existing clock chamber; clock with ordinary 12 + extra mark; stored memories | mechanical ticks, faculty protection sound | static chamber/clock diagram |
| V302 | A3-01 arrest | backward key turn ~2s; incoming strands stop, stored echoes stay | ticking slows/stops, no release sound | before/after captions |
| V303 | A3-02 separation | original vs displaced echoes, letter and mirror; glow distinct outlines | soft glass tone | labelled images/text |
| V304 | A3-02 cooperation | individual confirmed contribution adds light; no timed penalty | gentle accumulating chord, optional | tally, GM-led gesture |
| V305 | A3-02 release | threads exit clock toward castle 6–10s; original remains | carol fragment resumes, warm chord | two state stills and narration |
| V306A | Destroy | clock separates, XIII gone, original and Keeper fade ~8s | soft remembered laugh motif, not new voice | branch end card |
| V306B | Repair | compulsory extraction symbol disabled, original softly visible, Keeper remains ~8s | quiet chord | branch end card |
| V306C | Seal | disconnect energy, XIII dark; Keeper portrait overlay; seal closes ~8s | soft closure tone | branch end card |
| V307 | A3-04 Hall | reverse bell effects ~10–15s; warm original Hall | full motif, laughter, fire | original BG + narration |
| V308 | A3-04 table | count+1 places; name Elspeth beside empty plate, no apparition | pause, warm motif, final greeting | tabletop still or simple diagram with caption |

Essential assets to request if absent: clock chamber art, readable clock with separate extraction mark/hand/key slot, Winding Key, Reversal Charm and document cards (can use programmatic parchment), two-sister domestic memory overlay or static close-up using approved portraits, stored memory exemplars, optional Keeper portrait frame, extra place setting/letter overlay. Reuse original library mirror/letter assets and same emblem. No new major location requested; domestic memory is non-navigable insert already in narrative. Priority: chamber, memory, letter name, state-changing clock/release and final table. Motion may be CSS fades/overlays, no complex animation prerequisite. All artwork/sounds are cues only, not produced here.

## Acceptance and regression test plan (not executed on actual game)
1. All 10 scene IDs route correctly from completed Act I to epilogue. Act I v1.1 state retained, no new required room; if incomplete migration, recap missing mandatory clues visibly. Three branches of letterChoice × mirror party/library × optional catalogue known/unknown × Peeves high/neutral/low; test representative Cartesian combinations and all individual flags. Concern independent of score. Open later doesn't overwrite letterChoice. Unknown/assisted choice doesn't pretend action.
2. Each of four puzzles: unique intended solution with displayed evidence, wrong/duplicate/incomplete placement cannot advance, no reset on failure, three hints work, assist reveals all facts and grants exact required IDs. Test accessible tap placements and legible TV text. No forced player utterance. No assumed optional journal discovery. Verify cards cite observed lines, not unchosen dialogue. All clue links independent of Act I room order.
3. Cache K/R/N all six orders, each missing singly and all missing, repeated confirmation, no duplicated inventory. GM fallback identical required clues. User-defined safe location clues and seated/no-search fallback. 
4. Identity not in player UI/audio filenames visible before A2-06; name reveal before identity puzzle. Both sisters' future unknown. If letter unopened, name reveal independent of full contents; player may open later. Keeper is echo, no living return. No actual separation or release during Act II.
5. Arrest key changes extracting→arrested, cannot release early. Wrong echo does not consume inventory. Match original and return all other memories; optional contributions and accessible alternatives, faculty cover missing. Test 3/6/10 players, all decline personal memories, no fabricated participation. `memoriesRestored=true` before ending selection; C18 after three options. All branches equally available for every rapport/trust; confirm and cancel preview; no default on tie.
6. Destroy fades Keeper and original echo; Repair removes extraction and keeps guardian/fading accessible echo; Seal disconnects, dormant fading impression and portrait. All restore Christmas, letter survives. Epilogue unique recognition actual contributions or neutral fallback, extra setting = players+1, no apparition. No sequel hook.
7. Save/resume at each scene entry and exit, mid puzzle, cache after one item, Keeper branch, memory name reveal, arrested but not released, separated but not released, released before ending, committed choice during cutscene, epilogue. Replay no duplicate state changes. Preserve phase monotonicity and committed choice. If skip/replay, use equivalent captions and proper state, not mutate twice. Test older saves with missing fields derived from actual progress/evidence, not guesses.
8. GM direct advance checks dependencies and delivers equivalent missing evidence. Test audio muted/unavailable, iPad gesture and background interruption, manual cue fallback, offline all assets local, no unsupported touch/hover. Test short dialogue path with all mandatory lines and endings. Actual pacing playtest target 55 minutes from bell finish, adjust optional material first.

## Scope decisions and limitations
New historical snippets, witness reports, fictional retrieval clue templates, puzzle layouts, branch dialogue and timing are delegated encounter-level details. No change to locked canon. No major side quests, locations or systems added. Skeleton source and actual latest playtest logs were not provided; scene/state mapping, art availability beyond Phase One, audio production and timing must be verified by Game Development. The fourth investigation puzzle is deliberately compact to protect the emotional memory scene; four substantial puzzle interactions within 34 minutes is ambitious and compact paths are included. No claim of tested code or recorded audio.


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
