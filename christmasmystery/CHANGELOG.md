# RC2 changelog — mapped to Creative Director feedback
Baseline: Hogwarts_Christmas_V5.4_RC1_GM_Testing.zip. RC1 ZIP unchanged.

| Feedback | RC2 change | Status |
|---|---|---|
| Owl too close, appears inside room | Normalized pose sizes; exterior path clipped to window, foreground mullion mask | Implemented; motion needs device review |
| Wrong facing, jumping closeups, inconsistent scale | Inward-facing medium sprites based on Snape/Dumbledore references, stable placement, no entrance animation | Implemented; comic variant review remains |
| Face touch-ups, Dumbledore looks cross-eyed | Reused original medium expression for serious dialogue, comic variant reserved for last pudding joke; cleaned alpha/cropped sprites | Partial; bespoke facial redraw deferred |
| Hat floating | Derived seated Hat/stool composite from supplied artwork | Implemented; interim art |
| Peeves hard to see; Keeper visibility | Increased shade silhouette contrast, added mirror-contained reflection | Implemented with interim art |
| McGonagall smug after bell | Stern bust composited onto medium body during extracting phase | Partial; genuine concerned expression still needs drawing |
| Astronomy exercise lacks purpose | Sinistra's orientation exercise and calibration purpose introduced before chart | Implemented; chart retained |
| Clickable transfer cups unnecessary | Removed interactive cup panel; retained Snape's explanation and narrated simultaneous transfer, then separate fireplace irregularity | Implemented; C03 on completion |
| Mirror reverse not visible during engraving dialogue | Actual engraved reverse shown on cue, no envelope/wax overlay | Implemented |
| Mirror/seal motif mismatch | Derived corrected clock seal/envelope, twelve marks and extra diamond; original art retained | Temporary technical art |
| Library objects pop in and stand out | Single precomposed search illustration, registered touch targets, revealed ticks only after discovery | Implemented with derived art |
| Witness reports and 1891 archive too basic | Paper documents, inspect and file trays/chronology slots, compact conclusion review | Implemented; final deductions still selectable |
| Mara and Elspeth duplicate portraits and premature blue | Static sisters illustration, no portraits; warm until ink returns | Implemented |
| Militaristic findings dialogue | Ask Professor Dumbledore for help; Minerva has told me what you discovered | Implemented |
| Dumbledore comic look wrong for protection | Medium serious scene; comic variant reserved for pudding | Implemented; expression refinement remains |
| Redundant clock sprite | Removed in illustrated clock room | Implemented |
| Ending labels | Dismantle the clock / Prevent extraction / Seal the clock, save the memories; consequences clarified | Implemented |
| Christmas celebration | CSS confetti with reduced-motion fallback | Implemented |
| Approval images | 20 actual Chromium-rendered gameplay frames at desktop/tablet-size | Delivered separately; inline harness limits apply |

No new room, puzzle, ending or magical law. Added concise archive dialogue clarifying Mara's intent and discovery of harm. All three ending consequences retained. New saved board selection state and fresh namespace. 25 GM destinations preserved.

---

# Changelog — V5.4 RC1
## December 10, 2026
- Separate integration copy of V5.4 Hotfix. New save namespace, original untouched.
- Imported RC1 art and authoritative Sprint 1 Story materials, added source audit and asset hashes.
- Revised opening, home/letters, Binns library, Snape evidence, astronomy, student-led route, Keeper/memory, finale and epilogue dialogue; retained existing recovery IDs where not superseded.
- Added delivered frozen rooms, clock room, memory illustration, new owl, expression sprites, Hat setup, envelope/seal, feather. Original artwork untouched.
- Added independent potion strip evidence; preserved deterministic solution. Replaced old consent exercise with three-difference schematic interaction. Added distinct original-memory identification and separation stages; five cooperative modes including Decline.
- Retained hotfix control, bell, Sorting, GM and save systems; local browser voice settings updated.
- State regression suite and six-player inline control path passed. Full artwork/device review remains outstanding. See integration report and known issues.

## RC1 — GM puzzle-testing add-on
- Added 25 direct encounter jumps grouped by act, including all principal puzzles and finale steps.
- Isolated synthetic prerequisite state and separate test save/checkpoint/history namespace; normal save retained and restorable, including across refresh.
- No story, art, puzzle rules or normal progression intentionally changed.
- Added `tests/gm-test-jump.cjs` covering destinations, ending paths, separation/release and save isolation.
