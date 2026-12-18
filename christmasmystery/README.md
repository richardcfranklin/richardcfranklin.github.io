# Hogwarts Christmas: The Thirteenth Bell
## V5.4 RC3.2 — Consolidated Code / Clean Assets

**Authoritative development baseline.** This private repository is the authoritative code-only successor to the working Windows-fixed clean-assets installation. It contains no `assets/` directory. Preserve the already-migrated media library exactly as it is.

### Install on your computer (GitHub)
1. Back up the working game directory and preserve the entire clean `assets/` folder. Clone this private repository with GitHub Desktop into a separate local directory.
2. Copy the existing consolidated `assets/` folder into the clone beside `index.html`. It is ignored by Git; do not upload it. Do not copy older code or apply historical release patches.
3. Optional: run `python verify_assets.py` from the game directory to verify the local asset library.
4. Open `index.html` in Chrome or Edge. For cross-device testing on a trusted home network, run `python -m http.server 8000` in the clone and open the computer's local IP address with port 8000 on your other devices.
5. For subsequent updates, use Fetch/Pull in GitHub Desktop. Keep local artwork separate and use a branch for your own code edits.

The build label remains **RC3.2**. The approved Pince wording revision is tracked in Git, including the new confused-expression dialogue box.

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
- Future development changes are tracked in this repository. Media updates are separate and the manifest must be kept current. Do not reintroduce release-specific media folders.

No new puzzle or voice integrations are included in this baseline and dialogue revision. See the project status for RC4.
