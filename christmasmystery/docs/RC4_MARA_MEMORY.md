# RC4 development · Integration 02 — Mara’s Christmas Memory

Baseline: rc4-development, ca056b4f94306fd79d7856b91146a020a57434d0 (Celestial Clock). Input: Mara_Christmas_Memory_Playable(3).html. Encounter: A2-05-P01-MEM, v5_consent, Act II.

## Integration decisions

- Replaces the temporary three-difference schematic with the exact embedded PNG (unmodified 1448×1086), original 1408×1056 coordinate space and all ten supplied hotspot IDs, positions, radii and labels. Only the right image is interactive; misses and repeat taps do not increment progress. Green confirmation rings/checks, counter, reset and completion message are retained. The original transient miss ripple is omitted; text feedback remains. Native SVG keyboard activation and focus styling retained.
- The art shows visual differences, not the literal experimental song/vessel outcomes. The ten differences unlock a separate review of the two existing written experimental results (from the authoritative P52 data). Players retain the original Test A/B deduction before unlocking C14 and continuing into the original memory cinematic. No AUTH dialogue, clue descriptions, narration IDs, ending logic or existing media changed.
- Three progressive, non-revealing hints, with the third identifying the next unmarked object by name. Existing GM Assist reveals all ten and leaves the deduction available. Reset is available before the conclusion, and assistance stays recorded if the player resets.
- State stored in the existing save object as maraMemory: found IDs, hints, assistance, review mode and feedback. Saves on every accepted action, including reset and review. Legacy incomplete three-difference saves restart the new board because the schematic spots have no exact mapping; completed Act II saves are not rolled back. C14 is awarded only through the existing completion routine. GM test jumps remain isolated.
- No additional game audio. No changes to the Celestial Clock or other puzzles.

## Installation and test

1. While on rc4-development, pull the updated code. Do not merge to main yet.
2. Extract RC4_Mara_Memory_Asset_Addon.zip into the existing game root, keeping its assets/ directory structure. Do not replace the entire assets folder. One PNG is added.
3. Run python verify_assets.py and node tests/run-all.cjs --installed from the game root.
4. Open index.html, press F8 or use gear → Act II → Memory comparison. Test a miss, repeat, hint, reset, all ten targets, reload partway, then Continue and both deduction choices. Confirm C14 and original memory cinematic. Test GM Assist and return to normal adventure.
5. Optional native test: python tests/mara-memory-browser.py with Python Playwright and Chromium. CHROMIUM_PATH may point to an installed browser.

## QA

- Full deterministic suite passed: 14 active script syntax checks, exact approved baseline dialogue/rules, Celestial Clock, 3/6/10-player routes and all 18 clues/three endings, 25 GM fixtures, memory completion guards, state reload, reset, hint, misses, duplicate taps, GM isolation, legacy migration and 123 observed asset URLs mapped.
- The supplied art was inspected and extracted byte-for-byte; manifest hash and dimensions verified. Full installed-media check requires the local Celestial Clock add-on and existing consolidated assets; not performed in this code-only checkout.
- Native browser test authored but not run: Chromium binary absent in executor. Windows/TV and iPad Safari visual, touch, and timing playtesting remain required.
