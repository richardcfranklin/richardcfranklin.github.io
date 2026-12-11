# Hogwarts Christmas: The Thirteenth Bell
## V5.4 — Director's Cut: RC1 integration candidate | December 10, 2026

This integration candidate is based directly on the V5.4 Technical Hotfix with revised Story and Art handoffs and scoped Puzzle Department guidance. State and browser-control paths passed; actual device and full-art visual review remains outstanding. All three acts remain playable; the 90-minute target has not been remeasured.

### Startup
1. Extract the entire ZIP to a new folder. Open `index.html` in Chrome or Edge. If local file storage or audio is restricted, open a terminal in the extracted game directory and run `py -m http.server 8000` (Windows) or `python3 -m http.server 8000` (macOS/Linux), then open `http://localhost:8000/`. For iPad on the same trusted local network, use the computer's local network address with port 8000; ensure the local firewall allows the connection. No internet dependency. Stop the server after play.
2. Start a fresh adventure. RC1 uses `hogwarts_christmas_v54_rc1`; hotfix and V5.2 saves remain untouched. No automatic migration. Six default players, 3–10 supported.
3. Open the GM gear (or F8). Save a checkpoint, configure physical cache clues, and use the new **Preview bell audio only** control to test volume and audio continuity before play. The preview does not change story state. Stop audio/timer if needed. The actual cinematic starts automatically after the last supper caption on Continue. If audio is blocked, tap Enable sound / restart chimes or choose silent captions. On background interruption, restart explicitly; no silent skipping.
4. Print `assets/props/invitations.html` and `assets/props/cache.html`. Follow the GM guide and existing narrative handoffs. Use a safe space for physical activities. Voice on/off remains scratch browser narration, separate from bell audio.
5. Follow `CREATIVE_DIRECTOR_GUIDE.md` for a smoke test and full review. Refer to `KNOWN_ISSUES.md` and `TEST_REPORT.md` for limits. Keep the V5.4 Hotfix ZIP unchanged for rollback.

### Development
`js/hotfix.js` handles GM status/scene restore and isolated bell preview. `js/audio.js` uses one shared AudioContext and one decoded prerecorded waveform; `js/bell-track.js` contains an embedded copy for offline file opening. `js/game.js` preserves Act I flow and scoring, with shuffled answer positions and an unbiased deterministic tie-breaker. `js/later.js` preserves puzzle content and uses saved answer state as the sole source of validation. `ASSET_MANIFEST.json` includes runtime mappings and asset hashes. Current story authority is in `docs/RC1_story/`; old documents retained only as references. See `INTEGRATION_REPORT.md` and `KNOWN_ISSUES.md` for exact scope.

### Puzzle testing add-on
Press F8 or the gear icon and choose **Jump to any area — puzzle testing**. Pick one of 25 destinations. The game creates an isolated test save with earlier prerequisites supplied, leaving the normal RC1 save intact. Return using **Return to normal adventure** in the GM panel. Existing normal RC1 save namespace is unchanged. See GM_GUIDE.md.
