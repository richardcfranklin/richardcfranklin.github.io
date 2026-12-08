# Hogwarts Christmas: The Thirteenth Bell
## V5.1 — The Illustrated Adventure | December 7, 2026

A complete three-act playable release candidate based on `Hogwarts_Christmas_V5_skeleton(1).zip`, the locked December 1 story handoff, and `Thirteenth_Bell_V5_Visual_Package.zip`. Six default players (3–10 supported), one GM, approximately 90 minutes **target**, not a measured family playthrough. No internet or external API required.

### Launch
1. Extract the entire ZIP to a folder; do not run the HTML inside the archive.
2. Open `index.html` in Chrome or Edge. If local-file behavior prevents saving or loading, use a local server: in the extracted game folder run `py -m http.server 8000` on Windows or `python3 -m http.server 8000` on macOS/Linux, then open `http://localhost:8000/`.
3. Connect to the TV, use the browser's full-screen mode, choose player names, and begin. Gear or F8 opens GM controls; close the panel before returning to players. Use voice only after checking the device's offline speech voices and volume.
4. Read `GM_GUIDE.md` (spoilers) and print `assets/props/invitations.html` and `assets/props/cache.html`. The extra letter page is separate; use the canonical printable seal. Hide the three cache fragments in safe areas.

### Saves and release scope
V5 save key is intentionally unchanged; a compatible V5 skeleton save can resume, subject to the browser's storage/origin rules. A fresh game is recommended for visual QA. If moving folders or using a different localhost port, the prior save may not be accessible. GM Save checkpoint and Restore checkpoint use the same local browser storage. Retain the original skeleton archive as a rollback. All three endings are present; later-act dialogue remains a provisional development draft pending Story Department review.

### Files
- `js/game.js` / `js/later.js`: original game flow, puzzles, and later-act logic with targeted updates.
- `js/visual.js`: art helpers and placement coordinates from the visual package.
- `assets/v5/`: complete authoritative visual package (including references and placement guides). Approved originals are unchanged. Runtime-only derivative crops/mask are in `assets/runtime/`.
- `assets/manifest.json`: runtime ID mapping. The V5 package's own CSV is retained as supplied. Redundant Phase One background/reference copies and superseded framed portraits from the skeleton are removed from this release; the original skeleton is the rollback source.
- `story/`: locked story handoff (spoilers). No later approved scripts beyond this package were supplied.
- `CHANGELOG.md`, `PROJECT_STATUS.md`, `ART_REQUESTS.md`, `TEST_REPORT.md`: handoff to the next development chat.

### Before Christmas
Do a full family/GM run to measure pacing, sound, readability and physical challenges. Test on actual iPad Safari and TV. Later room staging, feather, key and final character illustrations remain provisional. Do not confuse the successful automated paths with a timed in-person playtest.
