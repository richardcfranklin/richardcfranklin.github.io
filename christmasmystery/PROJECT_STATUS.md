# Project status — RC3.2 Consolidated Code

## Authoritative baseline
The Windows-fixed RC3.2 clean-assets edition is the exact baseline for this behavior-preserving pass. The user has confirmed the migrated asset folder works. This archive contains the complete replacement code only. It supersedes the earlier patch layers and failed large consolidated download; it requires the already-working clean-assets folder, not an old RC1/RC2/RC3 asset directory.

## Scope frozen for consolidation
- No dialogue, puzzle answer, clue, ending, hotspot, artwork, character routing, GM control, storage key, or physical prop intentionally changed. Existing presentation and audio behavior remain.
- The RC3.2 compact floating GM gear and visible version label are retained.
- Existing three-act game, 3–10 players, 18 mandatory clues, all three endings, and 25 isolated GM jumps are retained.
- Prior working fallback rendering and ordered interaction wrappers remain in a single integration module. Legacy media aliases remain as logical lookup keys, not physical folders.

## Next release — RC4
Integrate approved standalone Celestial Clock and memory-comparison prototypes as separate scoped work, including state, completion and GM fallback integration. Neither is integrated by this consolidation. Procedure, identity and separation visual redesigns remain outside this pass. Recorded dialogue, automatic audio-driven Mara/Elspeth timing, score/SFX and final cinematic polish remain later production work. Retain locked magical rules and ending options.

## QA still required
Human playtest of every requested creative change, actual Windows and iPad Safari/GitHub Pages behavior, offline launch on target devices, physical prop preparation, final audio behavior and full 90-minute pacing. Six representative screens were compared in Chromium, not a full device certification. See `docs/TEST_REPORT.md` and the historical RC3.2 patch notes for original limitations. This pass does not claim that every RC3.1 playtest note was fixed; it preserves the current working RC3.2 implementation.
