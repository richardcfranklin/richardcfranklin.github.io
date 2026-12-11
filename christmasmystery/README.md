# Hogwarts Christmas: The Thirteenth Bell
## V5.4 RC2 — Interactive and Visual Restoration

Based on the RC1 GM Testing executable. Three acts, 18 clues, three endings, 3–10 players, six default. Intended duration 90 minutes, not timed again. All 25 isolated GM jumps preserved.

### Start
Extract the entire archive. Open index.html in Chrome or Edge, or run `python3 -m http.server 8000` (macOS/Linux) / `py -m http.server 8000` (Windows) in the extracted application folder, then open http://localhost:8000/. For iPad on a trusted local network, use the host computer's LAN address and port. No required internet or API. GitHub Pages deployment: replace the entire game directory together, including new JS and assets; refresh the page. Begin a fresh game. RC2 uses `hogwarts_christmas_v54_rc2` and its own test/checkpoint storage; RC1 saves are not migrated or overwritten.

F8 or the gear opens the GM panel. Choose **Jump to any area — puzzle testing**, pick a destination, and use **Return to normal adventure** afterwards. Print invitations and cache props from assets/props. Bell preview remains available independently of story progress. Voice-off and caption fallbacks remain. See GM_GUIDE.md, CREATIVE_DIRECTOR_GUIDE.md, TEST_REPORT.md and KNOWN_ISSUES.md.

### Development
`js/rc2.js` is the integration layer; it preserves existing stable state and puzzle IDs. Runtime derivatives are in assets/rc2; originals are retained. tests/build_rc2_assets.py documents the derivative process. Run node tests/state.cjs, node tests/gm-test-jump.cjs and node tests/rc2_board.cjs. tests/rc2_browser.py is the Chromium inline screenshot/control harness; it uses a local storage shim and display-sized copies of the actual artwork. See test logs. No device or production-server certification is implied. Story authority remains the locked Bible and RC1 Story package, amended by the RC2 Creative Director feedback recorded in CHANGELOG.md.
