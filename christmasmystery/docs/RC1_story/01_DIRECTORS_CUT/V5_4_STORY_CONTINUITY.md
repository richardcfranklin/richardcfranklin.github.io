# V5.4 Story continuity and implementation contract
## Authority and scope
Read revised script and puzzle spec as paired replacements for story presentation. Preserve current game systems, IDs, save format and approved assets. Source review: Narrative Bible digest, Act I v1.1, Acts II/III production scripts, PM playtest brief. No V5.2 source code was supplied or found among mounted files; the reported validator fault is not diagnosed in code. Reconcile aliases, dialogue IDs and existing UI with actual skeleton. No new major rooms or side quests. No locked magical rule or ending change.

## Immersion pass: traversal and agency (mandatory presentation, optional interactions)
Reuse existing map, backgrounds and fades. At first entry to each room show 2–3 seconds of environment before portrait or instructions. Add a tiny optional interaction on existing screen, not new mandatory activity, no clue or inventory reward. Limit to one per room and at most 10 seconds each; skip freely. Use caption/static overlays if assets unavailable. Map can show a brief corridor silhouette or simply a dark fade with footsteps; no navigable corridor, no artificial travel delay. On departure from Sorting, narration: “Somewhere overhead a staircase grinds into a new position. A portrait mutters that it was perfectly happy where it was.” Optional Inspect portrait → PORTRAIT (text only): “If you see my dog, tell him I am not climbing down to fetch him.” Library optional Tap grumpy book → “Kindly read my title from a respectful distance.” Potions optional Inspect cupboard → a cork hops, SNAPE: “Leave that one alone. It has opinions.” Courtyard optional Tap armour → hums carol, visor rattles; Astronomy optional Look through telescope → stars drift across eyepiece, no clue reward. Great Hall optional Pull cracker before supper → silly paper crown overlay, “A crown three sizes too large.” Never interrupt bell cinematic or lock required progress. After bell reuse the same optional objects with colder lighting; no need for alternate mandatory interactions. Familiar spells as action labels where clear: Lumos — illuminate engraving (equivalent ordinary inspect; no gate); Reparo — join archive fragments (visual only); Wingardium Leviosa — start existing Charms practical. No new spell inventory or exclusive skill required. Optional house specialty help uses real existing ability if available, otherwise general hint. Do not add points or penalties without existing system support.

## Faculty movement and information
A1-08 Dumbledore at Hall doors, Flitwick hearth, McGonagall students; A2-01 same location one minute later. Students inspect firsthand evidence, choose lead, gain permission to use protected Library passage (even if they try to follow Peeves or letter before asking). No adult accompanies A2-02 through A2-06; Pince is a local librarian, not a guide. Faculty remain occupied containing spread. No student-only magic or immunity. Optional Ask a professor via existing help/GM UI, with location explicit: McGonagall at Hall, not appearing physically. Use progressive hints, not unsolicited answers. Students send evidence to Dumbledore in A2-06, he locates passage using archive records; staff rendezvous at chamber entrance A3-01, hold protection. They assist only after students lead. No arbitrary adult disappearance, unsafe instruction, or forced disobedience. Route choice changes guidance and trust acknowledgment, not destination or clue access.

## Clue release table
| ID | Grant point | Information visible |
|---|---|---|
| C01 | extra letter arrives | unknown recipient, optional seal/contents |
| C02 | mirror event + reverse | impossible room, clock mark; optional match/catalogue |
| C03 | transfer demo | warmth moved, not created |
| C04 | Peeves universal testimony | figure seeks voice/song |
| C05 | chart anomaly | extra interval; December 1891 |
| C06 | Charms reveal | willing coordinated magic stabilizes charm |
| C07 | Hall classification | Christmas-specific loss, not all magic |
| C08 | archive | Mara and Everlasting Hour |
| C09 | archive | displaced impressions recoverable |
| C10 | direct Mirror encounter | figure recognizes letter, admits rewinding |
| C11 | key confirmed | stops extraction |
| C12 | charm confirmed | returns displaced memories |
| C13 | procedure solved | separate original using mirror + letter before return |
| C14 | paired tests solved | voluntary copy leaves original; not perpetual fuel |
| C15 | Mara says name in memory, letter reveal | Elspeth; no fate known |
| C16 | visual evidence matching | figure is magical echo of Mara |
| C17 | same matching | guardian forgot prevent-harm instruction |
| C18 | actual restoration complete, choices displayed | three safe resolutions |
No name in player-visible inventory, journal, filenames displayed, captions, puzzle headings or alt text before C15. Use “Unknown recipient” and “Younger girl.” Use Unknown figure until C16; internal identifiers may remain. Hide all developer-only spoilers. Optional deductions update when both prerequisites known; do not invent observations. All 24 Act I exploration orders legal. On assisted completion show evidence/reveal first then grant clue once. No optional catalogue/rapport/letter reading required; recover mirror at A2-02 if left behind. All cache finds any order. Journal can replay evidence without duplicating inventory or rapport.

## State contract / QA
Preserve existing names where possible; conceptual additions routeApproach, originalIdentified, originalSeparated, charmReady, memoryTestDifferences (set), planComplete. Save at every confirmed action; resume pending cinematic from checkpoint without repeating awards or replaying thirteenth chime unexpectedly. Persist actual contribution choices and allow change before release; never store private recollection content. Existing letterChoice/letterDisclosed, facultyTrust, peevesRapport/favor, keeperConcernExpressed/keeperApproach, mirrorLocation, catalogueKnown, clue and artifact sets persist. If legacy keeperApproach enum differs, map help/question/refuse to existing callbacks. GM assist has separate marker, not fictitious student achievement. All routes converge C01–18; phase extracting/arrested/released/resolved only, with flags for separation. Ending choice unavailable before released; confirm explicit group choice, no default. Regression: each letter branch × mirror location × rapport tier × three endings; no requirement to exhaust cartesian product manually if automated. Test all 24 room orders, correct and wrong plan permutations, all 6 potion permutations, all decline finale, GM bypass every puzzle, interrupted save/resume, audio disabled, iPad touch and offline. No code tests claimed here.

## Timing
0–35 Act I; 35–40 Hall, 40–46 Archive, 46–51 figure, 51–59 cache, 59–65 plan/tests, 65–69 memory/identity, 69–74 key, 74–80 identification/separation/restoration, 80–85 choice, 85–90 epilogue. New wonder pauses replace repeated instructions, not extra scenes. Compact route: skip optional interactions, use single Peeves callback, solve archive with GM evidence, give direct cache locations at 3 minutes, show solved procedure/test differences if behind, preserve name reveal and final discussion. At minute 75 prioritize restoration over optional inspection. Keep three-second silence and epilogue breathing room. Timings untested.

## Physical props and GM recovery (retained baseline; V5.4 overrides dialogue and timings where conflicting)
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


## Unchanged canon reference (developer only)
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
