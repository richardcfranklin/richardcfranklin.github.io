# Hogwarts Christmas: The Thirteenth Bell
## V5.4 RC3.2 — Consolidated Code / Clean Assets

**Authoritative development baseline.** This is the complete code-only replacement for the working Windows-fixed clean-assets installation. It is not another patch, and it contains no `assets/` directory. Preserve the already-migrated media library exactly as it is.

### Install on your computer
1. Back up the working game directory (or commit it to Git). Do not delete the only copy of your artwork or your repository's `.git` directory.
2. In the game directory containing the working `index.html`, keep the entire `assets/` folder. Move the old game-specific files and folders outside that directory for rollback. Do not combine the old and new JavaScript trees.
3. Extract this ZIP into that game directory, with `index.html` directly beside `assets/` (not inside an extra nested folder). The archive contains all required code, documentation and tests; do not apply older RC patches.
4. Optional: run `python .\verify_assets.py` in PowerShell from the game directory. It validates the same 188 media files plus three supporting asset files; it never modifies or deletes anything. No migration is required.
5. Open `index.html` in Chrome or Edge. For GitHub Pages, commit/push the game directory changes and refresh after deployment. The visible version stays **RC3.2** because gameplay has not changed. Script/style query strings use `v=3.2-clean-code` to avoid stale cached code.

For the real game, use the normal adventure (not a GM test session). Open the floating gear or F8 for GM controls, voice, fullscreen, journal, inventory, Castle Magic and isolated test destinations. Printables are in the existing `assets/props/invitations.html` and `assets/props/cache.html`.

### Folder layout
```
index.html
js/                        12 active scripts; load order in index.html
css/game.css               all presentation rules, original cascade order
assets/                    existing Windows-fixed media library (not in ZIP)
ASSET_MANIFEST.json         authoritative media contract
verify_assets.py            optional read-only media verification
story/                     original narrative and recording references
       directors-cut/      historical director's-cut reference package
tests/                    current state/control, asset and comparison tests
docs/                     current development and QA guidance
README.md
PROJECT_STATUS.md
CHANGELOG.md
```

### Development and testing
- Read `PROJECT_STATUS.md` and `docs/SOURCE_MAP.md` before making changes. Current runtime tables and code are authoritative for behavior; old story documents are design references, not an excuse to revert approved dialogue.
- Run `node tests/run-all.cjs` from the game root (Node.js is optional for play, required for these developer tests). Add `--installed` to check media-file existence as well.
- Read `docs/TEST_REPORT.md` for executed results and limitations. `docs/history/` is for provenance only, not deployment instructions.
- Preserve the save namespace `hogwarts_christmas_v54_rc2`, all stable scene/action/clue/dialogue IDs and the installed asset filenames. The same browser/origin can continue existing saves. Moving to a different origin may create a separate browser storage area, as before.
- Future development deliveries should contain the entire code tree plus the updated manifest, and a separate media update only when necessary. Do not reintroduce release-specific media folders.

No new puzzle or voice integrations are included in this cleanup. See the project status for RC4.
