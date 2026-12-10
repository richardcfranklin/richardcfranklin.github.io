# RC1 QA report
Actual executed checks, December 10, 2026.

- Node syntax check: every JS module passed.
- State simulation: three-player/report/destroy; ten-player/conceal/seal; six-player/open/repair. All passed from opening to final state with 18 required clues. Two Act I room orders used. Tests exercise new student-led route, investigation, physical confirmations, mirror retrieval, comparison, send-findings, original identification, separation and restoration.
- Incorrect/incomplete witness answer, three hints, GM solved reveal, save serialization/resume and premature restoration/ending guards passed.
- 65,536 procedure answer vectors independently enumerated: one correct vector; incorrect row feedback and correct progression verified.
- 12,000 first-position-only Sorting simulations: approximately even distribution; order persists on saved state.
- All six complete Potions arrangements tested: only A Cooling/B Transfer/C Warming accepted.
- Memory comparison unchanged tap, duplicate tap, premature/wrong conclusion, hints, saved progress and assisted reveal passed.
- Separation wrong placement rejected; saved progress and GM-assisted solved assignment passed.
- Six-player Chromium inline control harness: complete path through Repair ending, 18 clues, no page exceptions. It invokes DOM controls (including potions input events) with storage shim and no full-art rendering; not a native file/HTTP, physical activity, sound or family pacing test.
- Direct file navigation attempt blocked by administrator policy. Full-art inlining harness timed out without results. Neither counted as pass.
- All 152 art manifest entries located; supplied checksums matched. 217 asset files indexed, all static registry paths exist. This is not exhaustive runtime visual reference verification.

## Executed logs
See `tests/RC1_STATE_LOG.txt` and `tests/RC1_BROWSER_CONTROL_LOG.txt`. Run `node tests/state.cjs` from game root. Chromium control harness requires Python Playwright and Chromium; use `python tests/browser_controls.py` in an appropriate environment. Test-only harness is not a game dependency.

## Not yet verified
Actual iPad Safari, TV readability, full-art rendered scene composition, local HTTP/file playback, recorded narration, all bell strikes audible on target hardware, all 24 Act I exploration permutations, every branch combination, every individual puzzle hint/GM/save combination, full real-world playthrough duration, exhaustive media requests, actual physical activities. Retained technical hotfix WAV and playback system were not altered apart from local speech settings; previous hotfix tests are historical, not RC1 audio tests. Browser test skipped bell using GM equivalent reveal.

## Release gate
State path and DOM controls pass. This is an integration candidate for a targeted smoke test followed by Creative Director playthrough, not a fully visually/device-qualified RC1. Production completeness not certified.

## GM puzzle-testing add-on verification
Executed `node tests/state.cjs` (existing three-act regression, all endings, puzzle tests, 12,000 Sorting simulations) and `node tests/gm-test-jump.cjs` (25 destination fixtures rendered through mocked DOM, all three ending branches, separation-to-release, persisted test progress on fresh runtime load, original save and checkpoint unchanged, cancel behavior). Both passed. This is a state/control simulation, not a device/browser layout or audio test; actual GM menu display and refresh should be checked in Chrome/iPad Safari. Synthetic prerequisites deliberately bypass preceding discoveries only within the isolated test session.
