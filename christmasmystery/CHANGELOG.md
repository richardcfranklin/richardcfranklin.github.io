# Changelog

## V5.4 RC4 development — Integration 04: Audition voice playback
- Added 20 approved local-only audition recordings, GM preview panel and exact-text recorded dialogue selection; preserved browser TTS fallback and manual navigation.
- Added cancellation, replay, two-part Keeper playback and regression tests. No dialogue text changed. See docs/RC4_AUDITION_VOICES.md.

## V5.4 RC4 development — Integration 03: The Christmas Catastrophe (Act II)
- Replaced witness report sorting with the supplied six-location illustrated Great Hall investigation, journal, hints and final theory; preserved C07 and the Library route.
- Added four original local-only WebPs, persistent state, GM assistance/reset and regression coverage. See docs/RC4_WITNESS_REPORTS.md.

## V5.4 RC4 development — Integration 02: Mara’s Christmas Memory (Act II)
- Replaced the schematic with the approved ten-hotspot comparison artwork; preserved the story-critical Test A/B deduction, C14 and cinematic continuation.
- Added persistent progress, hints, reset, GM assist, one local-only PNG and deterministic regression coverage. See docs/RC4_MARA_MEMORY.md.

## V5.4 RC4 development — Integration 01: Celestial Clock (A1-06-P01)
- Replaced the Astronomy Tower repeating-pattern exercise with the approved v0.3 three-ring celestial clock; retained original room artwork, C05, annotation, and narrative continuation.
- Added clockwise coupled moves, three hints and specialty assistance, undo/reset before discovery, timed twelve-light/XIII reveal, sound toggle, reduced motion, saved positions and history, and GM-assisted reveal.
- Saved completion is idempotent; existing isolated GM test jumps and normal adventure storage remain unchanged.
- Added ten local-only art files to the asset manifest, and new state/timing and browser regression tests. See docs/RC4_CELESTIAL_CLOCK.md for installation, QA status and integration decisions.

## RC3.2 — approved Pince dialogue revision (GitHub baseline)
- Replaced the post-archive explanation with the creative director’s exact wording.
- Added the next Pince warning as a separate dialogue box with the existing confused portrait.
- Preserved existing archive branches and saved dialogue position; test contract updated.
- Established private GitHub code-only workflow; no artwork upload, version bump or other gameplay change.

## V5.4 RC3.2 — Consolidated Code / Clean Assets
- Starting point: working Windows-fixed RC3.2 clean-assets code package.
- Canonicalized final Act I and Acts II–III dialogue/evidence tables, asset registry, Library object roster/hotspots, ending definitions and Act II entry logic. Removed late duplicate assignments, retaining the exact legacy dialogue migration map.
- Combined visual helpers into `visual.js`; ordered encounter/GM-test wrappers into `adventure-integration.js`; renamed GM infrastructure to `gm-controls.js`. Preserved internal identifiers, execution order and existing initial render calls.
- Combined two stylesheets in their original order; added cache-busting query strings without altering visible version or save namespace.
- Reformatted active runtime modules for readability. Removed obsolete JS/CSS files and superseded test harnesses; current tests load the actual `index.html` sequence. Retained original story/recording references and clearly separated historical reports.
- Removed the `assets/` directory from the distribution (including the manifest and printables inside it, which the installed clean library already contains). Added optional read-only verifier. No media changes or migration required. Embedded bell fallback retained in `js/bell-track.js` for unchanged offline behavior.
- Verified exact canonical data equality, active-state regressions and targeted Chromium equivalence against the Windows-fixed baseline. No new creative changes.
