# V5.4 Director's Cut RC1 — Integration report
December 10, 2026. Integration playtest candidate; not the Christmas release.

## Sources and authority
- `Hogwarts_Christmas_V5.4_Directors_Cut_Hotfix.zip`: executable baseline, unchanged original archive.
- `Thirteenth_Bell_V5_4_Sprint1_Story_Handoff(1).zip`: supplied replacement narrative, continuity, cue and voice direction, authorized puzzle specifications; included verbatim in `docs/RC1_story/`.
- `Thirteenth_Bell_V54_RC1_Art(1).zip`: art imported into `assets/rc1/`, never overwriting existing artwork. Manifest entries verified; checksums compared where supplied. Review-candidate art remains provisional as described in its README.
- Puzzle Department text handoff: prioritize stability and accessibility, retain working puzzles, implement Story-authorized revisions, defer speculative redesign. No separate archive exists.
- Locked Narrative Bible v1.0 preserved in Story package.

## Integration matrix
| Feature | Status | Notes |
|---|---|---|
| Complete three-act progression | Implemented | Simulated all three group sizes and endings; six-player browser control run passed. Intended 90 minutes, not timed. |
| Hotfix GM, navigation, save, Sorting and bell | Retained / partially reverified | State tests and control path pass. Native device audio and full GM control visual retest outstanding. |
| Revised story | Partially implemented | 139 revised spoken ID entries mapped plus Act I revisions, Binns/Sinistra references, new student route, Keeper encounter, memory name labels, finale and restored epilogue. Old compatible recovery IDs retained. Full manual line-by-line/cue reconciliation still needed; exact staging and optional beats not all integrated. |
| Castle title, Christmas home and owl | Implemented with temporary staging | New home, new owl poses and extra envelope/seal, first student's readable invitation. Flight registration and physical timing still review. |
| Character expression art | Partially implemented | Existing reviewed map matched by text and speaker, neutral fallback for changed lines, delivered sister and shade art; no repeated entrance animation for new portraits; Sorting setup art. Listener persistence, matched new-line expressions, individual facing and eye-line review pending. |
| Warm and frozen environments | Implemented | New frozen Hall/library/courtyard and clock chamber; warm originals preserved. Cold art is not an exact pixel match. No window snow mask yet. |
| Library search | Retained | Original hotspot guide, art and three discoveries. No real-device visual alignment verification; prior quill embedded in background. Mirror reverse old draft with approved seal overlay. |
| Potions | Implemented with temporary assets | Independent text strips COLD/ROOM/WARM and frost; all six permutations tested; existing bottle art and transfer animation. No separate physical strip graphics or production fireplace effect. |
| Astronomy | Implemented with temporary assets | Existing chart and XII/XIII interaction; narrative calibration explanation revised in dialogue. Further instrument redesign deferred per Puzzle Department. |
| Witness and archive evidence | Retained | Working text cards, new student-led route. Additional visual redesign deferred. |
| Mirror confrontation | Partially implemented | New shade and revised branch lines; layered reflection timing and mask not production grade. |
| Procedure | Implemented | Same deterministic single-source validation, simplified operation labels. Four tool matches plus four ordered steps. |
| Memory comparison | Implemented with temporary assets | Schematic matched panels, exact three differences and identical echo vessel, non-color text, hints, incorrect feedback, GM reveal. Exact illustration missing. |
| Identity evidence | Implemented with temporary assets | Existing paired claim/evidence buttons retained as permitted by Story; illustration matching not added. |
| Original-memory identification | Implemented with temporary assets | Three visual cards with descriptive labels; warm Hall/courtyard art stands in for displaced memories. |
| Separation | Implemented with temporary assets | Separate placement screen, each token assigned once, correct/incorrect feedback, saved assignments, GM reveal. Single explicit hint plus assistance; additional progressive hint levels pending. |
| Cooperative restoration | Partially implemented | Five authorized choices, decline valid, confirmed contributions, all endings gated on release. Full individual tool-task assignment and contribution animation still pending. |
| All endings/epilogue | Implemented with temporary assets | Branch dialogue, restored fuller final speech and dynamic extra place setting; production resolution animations and table art pending. |
| Castle Magic | Retained | Existing 0–10 scale and effects; expanded low-magic narrative consequences deferred, no ending restriction. |
| Physical activities | Retained | Charms and cache, GM confirmation and fallback. |
| Audio | Partially implemented | Retained pre-rendered bell waveform and local voice fallback with revised rate/pitch settings. No final recordings supplied; no new full sound design. |
| GM correction controls | Partially implemented | Existing safe checkpoint rollback and bypass controls retained; arbitrary item/clue editing and expanded pause/resume not added. |
| Tablet/TV layout | Partially implemented | Existing responsive CSS retained, additional controls 48px minimum where practical. Actual iPad/TV and full-art desktop layout unverified. |

## Source changes
New runtime modules: `js/rc-art.js`, `js/rc-final.js`; changed `story.js`, `authorized.js`, `game.js`, `later.js`, `state.js`, `audio.js`, `css/game.css`, `index.html`, `ASSET_MANIFEST.json`. Existing art and bell files preserved. Test code updated for revised stages. The old consent classification screen is superseded by the approved three-difference comparison; original identification no longer implicitly separates the memory. See `RC1_SOURCE_INVENTORY.md` for imported file inventory and art manifest verification.

## No creative canon changes
No additional scenes beyond existing 18, no new endings, no time travel or resurrection. Existing optional/recovery dialogue retained where a direct ID replacement was absent. Temporary schematic comparison and selection controls are implementation accommodations; no new magical laws.
