# V5.4 RC3.2 corrective patch

This is a replacement-file patch for the RC3.1 archive, not a standalone game. Keep all existing assets and files. Back up the RC3.1 folder or GitHub branch. Extract this ZIP directly into the game root (the folder containing index.html), merging js/, css/, assets/ and tests/. Replace existing files when prompted. Commit/push the same relative paths to GitHub Pages. Refresh the page after deployment. A successful startup shows the small RC3.2 label at the upper left; the gear at the upper right opens GM controls. Start a new adventure or use the isolated GM test shortcuts to evaluate changes; existing save keys are retained. Older saved dialogue queues are migrated by known ID or exact prior text where possible.

## Changes
- Header removed from document flow; scene uses 100% of viewport height while preserving illustrated background aspect ratio. Voice, fullscreen, Castle Magic, journal and inventory are available in the GM panel. Browser/OS chrome is outside game control.
- Replaced the broken, unloaded RC3.1 integration with a new RC3.2 script, explicitly loaded after all earlier script layers. The old rc31.js and rc31.css are not needed or loaded; they can remain on disk.
- Updated active dialogue entries, including opening, Snape, Peeves, McGonagall letter branch, Pince archive scenes, clock-room dialogue and ending choice; corrected the Keeper line to 'were meant to be shared, not stolen' per earlier agreement.
- Applied supplied expressions, letter inspection artwork, new seal/envelope, transparent potion images, six Library hotspots, archive journal illustrations, saved-seat artwork, and revised buttons.
- Removed ordinary letter/mirror placement and hidden-passage interstitial; retained required flags and existing clue/ending logic. Preserved the final celebration and GM test tools.

## Verified
- All changed JS files passed syntax validation.
- Executed three-, six-, and ten-player simulated full adventures and all three endings, with 18/18 required clues in each run. State tests also exercised incorrect puzzle answers, hints, assisted completion, state serialization, six potion permutations, 65,536 procedure answer vectors, 12,000 Sorting runs, and separation guards. See tests/RC32_STATE_RESULTS.txt.
- Chromium inline harness loaded the actual HTML script order and styles, then rendered the opening, archive and potions with packaged artwork. Confirmed the revised opening line, a scene starting at y=0 and occupying all 740 pixels of test viewport height, one floating GM gear, functioning GM panel controls, archive selection, new ending labels and clock callout. No page exceptions in this targeted run.

## Limitations / outstanding work
- The entire revised visual presentation has not been device-tested. Actual GitHub Pages deployment, iPad Safari, audio and full timing remain unverified. Inline Chromium storage was simulated and artwork embedded at display size. State tests are not equivalent to a complete browser playthrough.
- The separate Celestial Clock and Mara memory comparison prototypes have NOT been integrated here; the existing working puzzle mechanics remain. Further finale, figure-identity and separation visuals and voice-driven timing are deferred. Three physical cache printables from the existing application are retained; no new physical art was created in this patch. Character framing, all new hotspot positions, every revised line in context, and the saved-seat animation need creative playtesting. This is not a claim that every item of the 66-note report has passed visual verification.
