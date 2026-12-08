# V5.1 quality assurance — December 7, 2026

## Passed
- Verified SHA-256 for all 90 entries in `assets/v5/asset_manifest.csv` against the extracted original artwork. No source art modified.
- `node --check` passed for every JS file. `node tests/state.cjs` passed three Act I paths with 3, 6, 10 players, all three later endings, C01–C18, assisted later challenges, clock state transitions and serialized final state reload.
- `tests/browser_inline.py` passed all three complete Chromium click paths on the final code: 6 players / opened / destroy (normal four later puzzles, three cache selections and all ritual participants); 3 players / reported / repair (assisted later stages); 10 players / concealed / seal (assisted later stages). The 10-player viewport was 1024×768; other two 1280×720. Alternate room order, foil clicks, wrong astronomy answer followed by correct answer, borrow/leave mirror, physical GM assistance, three Peeves answers, six pre-bell clues, all 18 final clues, and released-before-resolved assertions passed. No page errors were reported by harness. A repeat after visual alignment changes also passed.
- Visual screenshots reviewed: library normalized overlays, Pince sprite, seal/mirror, potion labels and transfer, chart, later clock, memory, final stage. Geometry was inspected and adjusted. The candle clone patch, matching masks and owl registration remain approximate. Reduced-motion snapshot uses static frames; actual wing animation and timings require device review.

## Test boundary / blockers
- Actual browser `file://` and `http://127.0.0.1` navigation returned ERR_BLOCKED_BY_ADMINISTRATOR in this environment. The inline harness runs the game HTML, CSS, scripts and real DOM interactions in Chromium using local compressed image copies and a test-only localStorage shim. It does not test actual deployment-origin storage permissions, network/file loading or native Safari. Node state test verifies serialization; true local-origin save/resume should be tested on the user's machine.
- All tested click paths skipped the bell animation. Actual timed 12+1 bell playback, audio, voice and owl motion have not been validated. No actual iPad Safari, TV, physical prop challenge or timed 90-minute family playtest. Not exhaustive branch coverage.
- No revised approved later scripts were present; new lines are provisional. No final chamber/home art, late character sprites, hand-painted final chart, key/charm fragment illustrations. No claim of final visual acceptance.

## Reproduce
From extracted root: `node tests/state.cjs`; for automated inline browser harness, install Python Playwright and Pillow, set `CHROMIUM` if the executable differs, and run `python tests/browser_inline.py`. Normal launch is in README. The original `tests/browser.py` remains as an Act I direct-file test from the skeleton.
