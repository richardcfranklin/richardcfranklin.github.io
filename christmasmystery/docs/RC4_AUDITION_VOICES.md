# RC4 development · Integration 04 — Approved audition voices

Baseline: 9b718fac662544dfb422f504b45db765922427bb (witness reports). Input: approved_78c3a006.zip, 20 MP3s and audio_manifest.json.

## Integration decisions

- All 20 recordings remain byte-for-byte original; files are local-only under assets/audio/auditions/. Manifest metadata is copied into the code and asset manifest contains each exact file hash and duration. No gain adjustments, silence trims, effects, or API calls. All MP3s decoded with FFmpeg; spoken wording is taken from the supplied manifest, not independent transcription.
- With existing Voice on, use approved recordings only for whole displayed text and matching speaker, ignoring smart punctuation/whitespace differences. Act I reachable matches: Dumbledore “No.”, Sorting Hat introduction, Peeves introduction, Flitwick's tree question, McGonagall's “Students, remain together!”, plus two sequential Keeper clips for the single displayed UNKNOWN VOICE line “There you are. Again. Just once more.” Snape's short “Hmm…” is an exact static line but current potion sequence uses a longer line, so stays synthesized on that route. The rest are preview-only because the actual text differs or is not spoken in the current sequence. No recorded snippets substituted for longer lines; no dialogue altered. 
- GM → Voice auditions (RC4 test) lists and plays all 20 clips independently, even with Voice off, without writing adventure state. Closing GM, Stop voice preview, mute, Pause, scene changes, GM jump and hide page stop playback. Auditions cannot interrupt active bell cinematic. Existing Replay restarts the current entire line; manual arrows still control progression. Re-rendering an unchanged line does not restart it.
- If local MP3 playback fails or is blocked, use existing local browser TTS for the full matching line (or the remaining second Keeper phrase). Unmatched lines always use the existing TTS, and text remains visible even without a supported local voice. No auto-advance and no audio-driven Mara/Elspeth cinematic timing yet.
- Save keys, story IDs, puzzle data, prior asset files and all narrative remain unchanged. No new audio files committed to Git.

## Installation and playtest

1. Pull rc4-development. Extract RC4_Audition_Voice_Asset_Addon.zip into the existing game root, merging assets/; retain all earlier add-ons.
2. Run python verify_assets.py and node tests/run-all.cjs --installed.
3. Open index.html; F8/gear → scroll to Voice auditions (RC4 test). Play any sample, switch sample mid-play, Stop voice preview, close GM. Enable Voice on for the adventure.
4. To hear recordings in context: F8 → Act I → Supper and bells, advance to bells, then let them run or use GM Equivalent reveal. Dumbledore's “No.”, Flitwick's question, two-part Keeper reveal and McGonagall's instruction should use the recordings, other lines synthesized. Verify Replay, Previous, Continue, mute, and GM pause, and that no clips overlap.
5. Sorting Hat opening and first Peeves courtyard dialogue are also exact matches in normal adventure. Audio remains manual-advance for this audition.

## QA

- All 20 source MP3s decoded and matched SHA-256 hashes; 147 observed media paths mapped, total 223 manifest media files plus three supporting assets. Full installed verification requires previous local media.
- Full deterministic suite passes: 16 active scripts, prior three puzzles, locked narrative contract, 3/6/10-player routes, all 18 clues/three endings, 25 GM fixtures. Mock media tests verify exact/partial mismatches, replay, cancellation, errors, stale promises, Keeper sequence, mute/pause, visibility, jump/scene exit, previews without save changes.
- Browser/device sound quality, autoplay permissions, volume consistency and iPad Safari behavior remain unverified; this executor has no native Chromium binary. Human listening required. These are audition samples, not the final production dialogue manifest.
