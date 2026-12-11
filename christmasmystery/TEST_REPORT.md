# RC2 QA report — executed tests

- Node state suite: 3/6/10 players and reported/opened/concealed branches; all 18 clues and destroy/repair/seal; wrong/incomplete inputs, hints, assistance, saved state and early release/ending guards. 12,000 first-position Sortings: 3017/3001/2998/2984. Procedure 65,536 vectors; all six potion permutations; comparison and separation tests.
- GM suite: all 25 jump fixtures, all endings, separation/release, reload, normal save/checkpoint isolation, cancel.
- New RC2 suite: triage and archive placement/replacement/persistence, incorrect conclusion, all three hints, GM reveal and mandatory rewards; transfer C03, engraved reverse, memory color cue, no duplicate chamber clock.
- Chromium inline harness: complete six-player Repair control path, 18 clues, no page exceptions. Actual packaged images rendered at display size for 20 captures, desktop 1280×800 and tablet-size 1180×820. Some controls used DOM clicks, not all physical pointer events. Storage shim, not actual browser persistence. Direct local navigation blocked by administrator; full local-server path not executed. The screenshot harness used display-sized WebP copies of actual assets. Audio listening, real iPad Safari, GitHub deployment, TV, physical hunt, timed family playthrough not verified in this run. Bell system preserved, not acoustically retested.
- Existing 217 asset file hashes unchanged before manifest update; 20 new art derivatives. Manifest regenerated. See tests/RC2_*_LOG.txt for executed outputs.

These results verify state and control paths, not production qualification or visual approval.
