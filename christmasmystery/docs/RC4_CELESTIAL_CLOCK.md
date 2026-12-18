# RC4 development · Integration 01 — Celestial Clock

Baseline: GitHub main commit 867e3873ef6c9cd5ef66cab33510d38b288fbb2a (approved Pince dialogue). Approved input: Celestial_Clock_v0.3_GameDev_Handoff, scene A1-06, puzzle A1-06-P01.

## Integration decisions

- The new clock replaces only the repeating-pattern exercise. The original Astronomy Tower background, opening narration, C05 title/text, exact historical annotation and December 1891 date, subsequent two lines and room completion remain. The setup sentence now describes the approved alignment objective. The old final-observation narration is presented as a caption (and via the existing optional narrator voice) during the continuous lamp/XIII reveal rather than cutting to another dialogue screen.
- Starting positions [3,2,4], exact move vectors, cumulative angles, 500 ms input lock around the 480 ms motion, three progressive hints and current shortest-path suggestion are preserved. Astronomy students can request the equivalent second hint. General hint access is unconditional. No Observation/Logic specialty was added because the existing specialty list does not contain those specialties.
- Twelve lamps (150 ms apart), hesitation, and XIII with annotation; no advance until Continue. Reduced motion removes rotations/fades but retains the timed lights because the sequence is the evidence. Existing optional audio context supplies prototype-style synthesized clicks/chimes, off by default.
- State lives in the existing save object as celestialClock; every accepted turn/hint/undo/reset saves. Mid-animation saves resume at the saved arrangement; a final-turn or mid-reveal save replays the reveal. Solved saves show the discovery without re-emitting completion, ensure C05 idempotently, and lock reset/undo. A legacy RC3.2 starReveal save receives the full new reveal, while already-finished rooms retain existing progress. An incomplete legacy pattern exercise starts at the new approved scramble. Old queued intro text migrates to the new objective.
- C05 and A1-06-P01 completion are recorded when the annotation is shown; the existing astronomy room completion and Castle Magic award occur only after Continue and existing closing dialogue. Public prototype GM disclosure removed. Existing GM Assist astronomy calls the component; GM restart before discovery uses the same reset. Existing isolated test jump, manual and scene checkpoints, and normal save keys retained.
- All original media stays where it is. Add only ten exact supplied v0.3 images under assets/props/astronomy, named celestial-clock-<original filename>. Git excludes them; no asset folder restructure. Root ASSET_MANIFEST.json includes hashes. Asset path scanner observes these files.

## Installation and playtest

1. Checkout or switch to rc4-development. Do not merge to main yet.
2. Extract the separately delivered RC4 celestial-clock asset add-on into the existing game root, merging directories (no existing assets replaced).
3. Run `python verify_assets.py` and `node tests/run-all.cjs --installed` from the root.
4. Open index.html; gear or F8 → Act I → Celestial Clock. Test without hints, with hints, leave/reenter, reload mid-turn/reveal, GM assist, and Continue. Return to normal adventure using the GM test return.
5. For native browser verification run `python tests/celestial-clock-browser.py` with Python Playwright and installed Chromium (`CHROMIUM_PATH` if needed).

## Actual QA results
- Verified source files against the GitHub main blob hashes before editing, including Pince dialogue changes. Baseline suite passed.
- Full state/control suite passes: 13 active JavaScript syntax checks; unchanged runtime contract/Pince exact dialogue; 3/6/10-player Act I routes, all 18 mandatory clues and 3 endings; 25 GM jump fixtures; existing evidence, transfer and memory regressions.
- New deterministic VM tests pass: actual script chain, independent reverse BFS all 512 states, shortest solution length 5, worst minimum 21, all 30 permutations; animation input lock, 3 hints, undo/reset, exactly 12 timed lamps before XIII, C05 and puzzle completion once, mid-turn/reveal/solved reload, legacy intro/reveal migration, GM test isolation, continuation.
- All 122 observed asset URLs in manifest; read-only integrity verifier passes with 198 media + 3 supporting files.
- Browser test authored but could not launch in this executor: /usr/bin/chromium wrapper exists, actual Chromium executable is absent. Native mouse/touch/keyboard, visual layout/legibility and audio behavior therefore remain to be verified on Windows/TV and iPad Safari. No 3–5 minute group playtest duration claim. RC4 is not an approved playable release until human testing.

