# Consolidated code QA report

## Baseline and scope
Input: `Hogwarts_RC3.2_Clean_Assets_Windows_Fix.zip` (the successful Windows-fixed clean-assets code package). The prior full consolidated archive was not used. The test installation's media was recreated from the intact full RC3.2 archive using the Windows-fixed migration utility, and independently verified. No physical media is shipped in this archive.

## Executed checks
- All 12 active JavaScript files passed `node --check`.
- Exact serialized equality of final SCRIPT, AUTH, ASSETS, MEDIA_PATHS, Library roster/hotspots, endings, old-save migration table, puzzle rows/answers, clue/evidence tables, expression maps, cache text/defaults and save key. Captured baseline SHA-256: `2a0a86c4c1724ba692c726b4f83c2ff55de6fbdb1edb18ba621a8f3b6449f122` (including final newline). The new `runtime-contract.cjs` asserts that digest and exercises legacy queue migration by text and dialogue ID.
- Three full simulated adventures (3, 10 and 6 players), all three letter approaches, all 18 clues per run and all three ending resolutions.
- Incorrect/incomplete/assisted puzzle paths; 12,000 Sorting simulations; 65,536 procedure answer combinations; all six potion permutations; memory comparison and separation guards.
- All 25 isolated GM jump destinations; normal/test save and checkpoint isolation; resume, cancellation, all ending routes and release progression.
- Evidence-board placement, replacement, persistence, incorrect conclusions, hints, assistance and reward checks; transfer/mirror/memory timing checks.
- All 112 observed runtime asset paths mapped to the manifest and physically present in the reconstructed clean media library.
- Read-only verifier checked all 188 unique media files and three supporting asset files against SHA-256; no asset modified. No case-insensitive destination collisions.

## Real Chromium comparison
The actual markup and active scripts/styles from each version were loaded into an inline Chromium document (localStorage and confirm shims used for test isolation). All 25 GM jump fixtures had matching game state, storage contents, game/GM markup, scene classes/styles and scene geometry. Six representative 1366 × 768 frames (opening, Library, Potions, archive with selected record, Keeper and clock) were rendered with original media bytes and compared pixel-for-pixel. All six matched exactly; no page exceptions. The comparison script is included for repeatability and requires an intact baseline code directory and the clean media library.

## Limitations
This is targeted behavioral and visual equivalence testing, not exhaustive proof of equivalence under all browser/device conditions. It does not test actual Windows file navigation, iPad Safari, real localStorage across deployment origins, full GitHub Pages deployment, recorded audio or a complete timed family run. The existing fallback dispatch chain and intermediate render calls remain intentionally preserved rather than being redesigned. The prior puzzle prototypes, unresolved art/polish notes and recording work have not been integrated. No new images or screenshots are distributed because the tested frames are identical.

## Executed state test output
```
PASS: 12 active script syntax checks.
PASS: exact captured baseline dialogue, asset paths, evidence tables, puzzle answer data, Library roster/hotspots, ending definitions, save key and migration map; old saved lines migrate correctly.
3 reported passed simulated Act I
3 destroy passed all 18 clues and ending
10 concealed passed simulated Act I
10 seal passed all 18 clues and ending
6 opened passed simulated Act I
6 repair passed all 18 clues and ending
incorrect/incomplete answer, three hints, assist reveal + save reload, premature release/ending guards passed
12,000 first-position-only Sortings: { E: 2968, S: 3006, W: 3099, T: 2927 }
Procedure exact vector, wrong-row feedback, saved stable shuffle and 65,536 combinations passed
RC1: comparison repeated/unchanged/wrong taps, hints, save/resume and GM reveal; separation wrong placement, save/resume and assist; all six potion permutations passed
25 jump fixtures rendered; all endings reachable; separation to release; test reload and normal save/checkpoint isolation; cancel passed.
triage placement, replacement, persistence, incorrect conclusion, three hints, GM reveal and mandatory rewards passed
records placement, replacement, persistence, incorrect conclusion, three hints, GM reveal and mandatory rewards passed
Transfer explanation and C03, mirror reverse, warm memory/name timing and no duplicated chamber clock passed.
PASS: 112 distinct asset URLs observed in registry, helper families and GM fixtures; all are present in canonical manifest.
PASS: all current state/control and asset-path tests.

```


## Post-consolidation Pince revision
Re-ran the complete Node regression suite with the approved replacement files. Both exact lines, confused portrait path, archive routes, next/previous navigation, old-save migration, 18 clues, three endings and 25 GM jump fixtures passed. This was an automated runtime test; manual device playtesting remains outstanding.
