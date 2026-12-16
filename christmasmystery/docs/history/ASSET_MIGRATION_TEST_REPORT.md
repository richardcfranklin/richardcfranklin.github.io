# Asset migration verification

Baseline: intact Hogwarts_Christmas_V5.4_RC3.2.zip. This is a media-path cleanup, not the unavailable consolidated build.

- Original asset folder: 299 files, 330,684,889 bytes.
- Canonical media: 188 unique files, 183,587,576 bytes (not including the small rewritten printables and manifest).
- All retained media SHA-256 hashes match the original archive. 191 files in installed asset folder (188 media, two printables, one manifest).
- Migration utility executed successfully from original extracted archive to fresh target; repeat verification passed.
- Actual RC3.2 state regression: three-, six-, ten-player runs; 18 clues and three endings; incorrect/incomplete and assisted puzzle paths; 12,000 sorting trials; 65,536 procedure combinations; six potion permutations passed.
- Existing GM jump and RC2 board suites passed (25 test destinations, evidence-board state, save/checkpoint isolation); these older suites intentionally load the historical pre-RC32 wrapper chain.
- New path audit loads actual index.html script order: 112 distinct asset URLs observed across asset registry, dynamic helper families and GM fixtures; all are represented in manifest. Installed-file existence check passed.
- No browser/device visual comparison was performed. Conservative fallback assets retained; theoretical minimum not proven. No dialogue, puzzle rules, save key or active execution order changed.

## Windows filename correction
The two distinct Keeper images now use keeper.png and keeper-runtime.png. Migration rejects case-insensitive destination collisions before copying. Verified fresh migration (188 media hashes), RC3.2 state tests and 112 asset URL checks on Linux; no native Windows run.
