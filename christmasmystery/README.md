# Hogwarts Christmas: The Thirteenth Bell
## V5.2 — The Complete Story | December 7, 2026

Narrative integration playtest candidate, built from V5.1 The Illustrated Adventure. The Narrative Bible v1.0 remains locked; the Creative Director has authorized Act I v1.1 and Acts II–III v1.0. The playable experience uses these sources, with compact interface staging and provisional effects; see PROJECT_STATUS and TEST_REPORT for exceptions. Approximately 90 minutes is a design target, not measured playtime. Six default players, 3–10 supported, one GM, offline local HTML/CSS/JS.

### Start here
1. Extract this entire archive, then open index.html in Chrome or Edge. If browser local-file storage is blocked, run `py -m http.server 8000` (Windows) or `python3 -m http.server 8000` (macOS/Linux) in the extracted directory and open http://localhost:8000/.
2. Start a **fresh V5.2 adventure**; the new save key is hogwarts_christmas_v52. V5.1 saves are not overwritten, but are not migrated into the revised puzzle state. Do not mix versions within a playthrough. Local storage is specific to browser and origin. F8 or gear opens the GM panel. Save checkpoints and restore within the same V5.2 version.
3. Configure the cache clues in GM controls before beginning; print assets/props/invitations.html and assets/props/cache.html. Prepare six named envelopes (or player count), one extra envelope, balloon/soft alternative and safe hidden cache. Read GM_GUIDE.md.
4. Keep voice off for the first visual/dialogue review; browser speech synthesis is optional scratch narration. No final recordings are included. Fullscreen on TV, test volume before bell. GM can read captions.
5. Read PLAYTEST_GUIDE.md for review priorities and TEST_REPORT.md for actual test coverage. This is not the December 25 release.

### Source files
- js/game.js: Act I flow, revised dialogue/evidence interactions, existing sorting and GM systems.
- js/authorized.js: later-act line IDs, authorized captions, investigation card texts, clue wording.
- js/later.js: Act II/III state, puzzles, branches, physical cache, finale and epilogue.
- js/visual.js: original approved illustrated assets and runtime compositing; asset manifest retained.
- story/ACT1_AUTHORIZED_v1.1.md, story/ACT2_3_AUTHORIZED_v1.0.md: production authority. story/CANON.md: locked canon. Earlier handoffs retained for history. Recording CSVs are planning catalogs, not final lock or recorded audio.
- tests/state.cjs and tests/browser_inline.py: updated automated tests (Node; optional Python Playwright/Chromium/Pillow for browser harness).
- docs/previous_v51/: historical reports, not current acceptance claims.
