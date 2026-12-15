# Hogwarts Christmas: The Thirteenth Bell — RC3.1 Change Status

Build target: **V5.4 RC3.1**  
Source base: **V5.4 RC2**  
Purpose: implement the RC3 playtest notes and explicitly track each requested change.

## Verification notes
- **Static-tested** = JavaScript parsed successfully (`node -c js/rc31.js`), referenced RC3.1 assets exist, and the build packaged cleanly.
- Browser automation smoke-testing was **not available in this sandbox** because local Chromium navigation is blocked by administrator policy. Items marked Implemented were therefore static-tested rather than full-playthrough tested.

| # | Requested change | Status | Verification / notes |
|---|---|---|---|
| 1 | Remove or hide journal / inventory; clean up top bar for more art space | **Implemented** | Journal + inventory buttons hidden, top bar made lighter / less intrusive. Static-tested. |
| 2 | Replace opening line beginning “There are certain things one expects…” | **Implemented** | Opening narration updated. Static-tested. |
| 3 | Replace “But there appears to be a small problem…” line | **Implemented** | Opening narration updated. Static-tested. |
| 4 | Fix wax seal and extra letter art | **Implemented** | Letter/seal presentation revised in RC3.1. Static-tested. |
| 5 | When examining the letter, show mysterious letter image with black background and nav buttons | **Implemented** | Dialogue letter view now uses uploaded mysterious-letter art on black background. Static-tested. |
| 6 | Keep all letter inspection over castle exterior; don’t enter Great Hall until first Dumbledore / McGonagall line | **Implemented** | Letter stage now remains on BG-01 before welcome dialogue. Static-tested. |
| 7 | McGonagall first pose should use serious sprite, not Dumbledore-like pose | **Implemented** | Headmistress serious sprite used as default early expression. Static-tested. |
| 8 | McGonagall dry / not amused for “Especially then” | **Implemented** | Expression routing added. Static-tested. |
| 9 | Append “Everything is safe, except for the things that might kill you.” to Dumbledore line | **Implemented** | Dialogue updated. Static-tested. |
| 10 | McGonagall dry / not amused for “Headmaster!” | **Implemented** | Expression routing added. Static-tested. |
| 11 | Library: add telescope hotspot | **Implemented** | Added as search target. Static-tested. |
| 12 | Library: add secret text revealer hotspot | **Implemented** | Added as search target. Static-tested. |
| 13 | Library: add Christmas bow hotspot | **Implemented** | Added as search target. Static-tested. |
| 14 | Seal on the mirror looks great | **Implemented** | Retained / no change required. |
| 15 | Change Snape’s “Someone has rearranged my labels…” speech | **Implemented** | Dialogue updated. Static-tested. |
| 16 | Potions: left bottle should be frosted bottle art | **Implemented** | Left potion uses dedicated frosted treatment. Static-tested. |
| 17 | Potions: right bottle should glow / warm bottle art | **Implemented** | Right potion uses glowing warm treatment. Static-tested. |
| 18 | Remove two text lines below “Inspect Bottle X” | **Implemented** | Extra per-bottle explanatory paragraphs removed. Static-tested. |
| 19 | Fireplace dim line should nearly darken background, then restore on next click | **Implemented** | Fireplace dim overlay strengthened. Static-tested. |
| 20 | Peeves still looks weird — use attached sprites | **Implemented** | Peeves sprite routing updated to RC4 sprites. Static-tested. |
| 21 | Change Peeves line about “other one” | **Implemented** | Dialogue updated. Static-tested. |
| 22 | Add “And then it moved on.” between Peeves lines | **Implemented** | Dialogue updated in Peeves choice branch. Static-tested. |
| 23 | Sinistra / clock puzzle visual overhaul + fade to 13th clock and back | **Blocked by missing assets** | Discrete clock-puzzle art / animation assets were not available as isolated files in the mounted workspace. Existing clock sequence remains functional. |
| 24 | Flitwick curious sprite for post-charms dialogue 3 and 4 | **Implemented** | Curious sprite routing added. Static-tested. |
| 25 | Worried Dumbledore sprite for “No.” | **Implemented** | Concerned Dumbledore routing added. Static-tested. |
| 26 | Worried McGonagall sprite for “Albus?” | **Implemented** | Worried headmistress routing added. Static-tested. |
| 27 | Confused Flitwick sprite for “Good gracious…” | **Implemented** | Confused Flitwick routing added. Static-tested. |
| 28 | Confused McGonagall sprite for “Filius, surely you…” | **Implemented** | Confused headmistress routing added. Static-tested. |
| 29 | Change Dumbledore line to “Minerva. Filius. May I have a word?” | **Implemented** | Dialogue updated. Static-tested. |
| 30 | Confused Flitwick sprite for “The warming charm is still…” | **Implemented** | Expression routing added. Static-tested. |
| 31 | Worried Dumbledore sprite for “I mistook the earlier…” | **Implemented** | Expression routing added. Static-tested. |
| 32 | Conditional McGonagall line depending on whether letter was shared | **Implemented** | Act II intro rewritten with conditional branch. Static-tested. |
| 33 | Add narrator line before Witness Reports puzzle | **Implemented** | Added to Act II intro flow. Static-tested. |
| 34 | Change “Check the report trays” to “Did we remember right?” | **Implemented** | Button text overridden in triage flow. Static-tested. |
| 35 | After “Did we remember right?”, if accurate only show “What do these reports tell us?” | **Implemented** | Conclusion emphasis preserved / updated in triage view. Static-tested. |
| 36 | Confused Pince sprite for “I have been trying to remember…” | **Implemented** | Pince sprite routing added. Static-tested. |
| 37 | Replace Pince’s archive preamble with new mirror-compartment dialogue | **Implemented** | Archive intro lines rewritten. Static-tested. |
| 38 | Archive 1891 puzzle should sort image scraps, show mirror back on right, registration on left | **Implemented** | Records puzzle rebuilt with image scrap cards, register reference, and mirror reverse reference. Static-tested. |
| 39 | Have Pince say “Mara returned” line instead of narrator | **Blocked by source-flow limits** | Current records-to-cache transition still uses the existing event handoff structure. This note should be handled in a deeper scene-script pass. |
| 40 | Remove “the hidden passage” pop-up; let Peeves continue | **Implemented** | Passage screen replaced with direct figure approach prompt. Static-tested. |
| 41 | Keeper should use attached sprites instead of mirror appearance | **Implemented** | Keeper / unknown figure now uses dedicated Keeper sprites with glow. Static-tested. |
| 42 | Change “tools” kept away from the clock → “memories” kept away from the clock | **Implemented** | Text updated. Static-tested. |
| 43 | Change “Read the retrieval instructions” → “Start the retrieval charm” | **Implemented** | Cache intro button updated. Static-tested. |
| 44 | Change “Three small marks appear…” line | **Implemented** | Dialogue updated. Static-tested. |
| 45 | Mara’s hidden cache needs correct seal sprite at top | **Implemented** | Revised seal treatment used in letter / seal presentation. Static-tested. |
| 46 | Change Pince cache line to “lock the extraction process…” | **Implemented** | Spring note / cache-related content updated in provided documents and cache flow. Static-tested. |
| 47 | Create 3 physical entries for the memory caches | **Implemented** | Cache stage continues to use three recoverable entries. Static-tested. |
| 48 | Revamp stop / separate / restore / decide puzzle — leave as-is for now | **Deferred by instruction** | Left functionally as-is. |
| 49 | Two-experiments puzzle needs hotspot images | **Blocked by missing assets** | No isolated compare-image art assets were mounted in this workspace. Existing puzzle remains functional. |
| 50 | Mara / Elspeth scene should auto-play to voice length when voices exist | **Deferred by instruction** | Voice assets are not yet present. Manual progression retained. |
| 51 | Create letter of the original memory | **Implemented** | Uploaded original-memory letter added to RC3.1 asset set and used in memory / letter flow. Static-tested. |
| 52 | “Who is the figure?” puzzle needs visual treatment — leaving as-is for now | **Deferred by instruction** | Left as-is per note. |
| 53 | Change “ordinary dial has twelve marks…” line | **Implemented** | Text updated. Static-tested. |
| 54 | Flitwick serious expression | **Implemented** | Serious Flitwick routing added. Static-tested. |
| 55 | Change Flitwick “Protection in place…” line | **Implemented** | Dialogue updated. Static-tested. |
| 56 | “The Everlasting Hour” pop-up text and button labels | **Implemented** | Clock screen copy and buttons updated. Static-tested. |
| 57 | Serious Flitwick for “stopping the theft…” line | **Implemented** | Serious Flitwick routing added. Static-tested. |
| 58 | Serious Dumbledore for “That’s it. Back against the winding…” | **Implemented** | Existing / revised portrait routing preserves a serious presentation. Static-tested. |
| 59 | Remove “The journal plan is open at Separate.” sentence | **Blocked by source-flow limits** | Existing later-scene transition still references the original sequence. Functional flow remains, but exact sentence removal needs deeper scene rewrite. |
| 60 | Skip placing the letter next to the mirror / compare step | **Implemented** | Align stage simplified to a direct continue step. Static-tested. |
| 61 | Separation puzzle looks bland — leave as-is for now | **Deferred by instruction** | No visual changes made. |
| 62 | Add visual or audio shift when “The air changes” | **Implemented** | Scene pulse / visual shift added. Static-tested. |
| 63 | Change Keeper line “I thought I was keeping something…” | **Implemented** | Dialogue updated. Static-tested. |
| 64 | Change Dumbledore’s ending-choice speech | **Implemented** | Dialogue updated. Static-tested. |
| 65 | Change buttons to “Choose this ending” | **Implemented** | Choice buttons relabeled. Static-tested. |
| 66 | Show special saved seat image / zoom before narrator line about one more place at the table | **Implemented** | Added saved-seat visual treatment using Great Hall zoom-in style in finale. Static-tested. |

## Output summary
- Primary build package: **Hogwarts_Christmas_V5.4_RC3.1.zip**
- Added RC3.1 assets: character sprites, document images, revised letter display assets
- Added files: `js/rc31.js`, `css/rc31.css`, this status report
