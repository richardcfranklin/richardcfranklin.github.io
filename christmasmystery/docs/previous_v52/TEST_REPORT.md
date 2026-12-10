# V5.2 verification report

## Executed
- `node --check` on all game JS files.
- `node tests/state.cjs`: 3-player reported/leave/destroy, 10-player concealed/borrow/seal, 6-player opened/borrow/repair. All 18 clue IDs, clock phase resolved and intended ending verified. These are simulated action-level tests using a DOM/storage shim, not actual timed human gameplay.
- Negative tests: incomplete evidence rejected, three triage hints, GM reveal before C07, simulated save/reload of the reveal, premature release and ending blocked.
- `python tests/browser_inline.py`: one complete 6-player opened/borrow/repair path using headless Chromium with inlined assets and localStorage shim. Actual JS/DOM event handlers, all puzzle answers via change events, finale/epilogue; no recorded page errors. Inlined art is downscaled for the harness only. Direct file navigation was blocked by administrator policy; real local-file behavior is not certified. The harness uses DOM click/change dispatch, not physical input or an exact end-user browser setup. Native select automation exhibited unexpected selection changes; actual touch/mouse usability needs checking.
- All V5.1 authoritative art files under assets/v5 compared byte-for-byte to V5.1 by SHA256; no differences.

## Not executed / remaining
Actual TV and iPad Safari, timed 90-minute family run, exact 12+silence+extra audio timing, sound/animation production, all 24 Act I orders, all 6 cache orders and all branch combinations, every GM recovery and every mid-scene resume, historical save migration (deliberately isolated), complete accessibility review. Do not treat simulated paths as proof of every production specification.
