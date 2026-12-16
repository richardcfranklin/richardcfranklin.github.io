# Source map — authoritative runtime

`index.html` is the source of truth for script load order. All code is plain classic-script JavaScript for local/offline browser compatibility. Do not switch to ES modules or introduce a build server as part of a routine patch.

| Load order | File | Responsibility |
|---:|---|---|
| 1 | `js/assets.js` | Final ASSETS registry, canonical media resolver and legacy logical aliases. |
| 2 | `js/data.js` | Houses, specialties, Sorting data. |
| 3 | `js/story.js` | Final Act I SCRIPT; SOURCE retains original reference passages used to extract letter/Hat text. |
| 4 | `js/state.js` | Save namespace, default state, persistence and escaping. |
| 5 | `js/bell-track.js` | Embedded original bell waveform fallback (not an external artwork file). |
| 6 | `js/audio.js` | Narration and bell playback, timing and interruption logic. |
| 7 | `js/gm-controls.js` | Checkpoints, reached-scene history and bell preview. |
| 8 | `js/visual.js` | Base and approved art staging, expression mapping, prop and memory rendering. |
| 9 | `js/game.js` | Act I controls and progression, base renderer, puzzle state, event delegation and GM actions. |
| 10 | `js/authorized.js` | Final Acts II–III AUTH, CLUE52, CARD52 tables; stable dialogue IDs. |
| 11 | `js/later.js` | Later-act puzzles, evidence gates, endings, route/letter branch and progression. |
| 12 | `js/adventure-integration.js` | Ordered memory/separation visuals, evidence boards and hotspots, GM test fixtures, final character/cinematic staging, old-save dialogue migration. |

`css/game.css` contains the full stylesheet in original cascade order. The later compact HUD/RC3.2 rules are kept at the end. The prior `hotfix.js`, `rc-art.js`, `rc-final.js`, `rc2.js`, `gm-test-jump.js`, `rc32.js` and `rc32.css` are no longer separate runtime files. Existing fallback chains within the active modules intentionally remain; replacing all dispatch functions at once would be a higher-risk rewrite.

## Asset contract
`ASSET_MANIFEST.json` is the unchanged Windows-fixed media inventory. `assets/manifest.json` and the two HTML printables remain in the installed assets library. Do not infer that the old prefixes in alias keys are physical folders. Use `mediaPath()` or current canonical path. Keep case exactly as recorded for GitHub Pages. Add new files to functional folders rather than old release-numbered directories. Run `python verify_assets.py` to check the baseline media installation.

## Narrative contract
Edit actual dialogue in SCRIPT or AUTH; do not add another late dialogue override. Some Act I inline lines live in `game.js`, and later dialogue is assembled in `later.js`/`adventure-integration.js`. Preserve save-compatible dialogue IDs, clue IDs, and stage/action names. The `old32` mapping retains original historical text only to migrate old saved queues. Update mappings deliberately if a future dialogue correction requires backward compatibility. The handoffs under `story/` are original story/recording references; current executable tables take precedence over older wording. `docs/history/` is archival and not a claim of current verification.

## QA
`node tests/run-all.cjs` loads current scripts from `index.html`, checks syntax, compares the captured baseline data digest, simulates adventures, tests GM jumps, evidence boards, and checks asset references. `node tests/run-all.cjs --installed` checks the physical asset files too. The captured runtime-contract hash is deliberately locked to this version; future intentional story/asset/puzzle changes require updating it and recording why. Browser-equivalence harness `tests/compare-browser.py` takes an extracted Windows-fixed baseline code directory and uses the installed clean media library; see test report. It requires Playwright, Pillow and Chromium and does not alter runtime source files.
