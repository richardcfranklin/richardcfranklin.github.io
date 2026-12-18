# RC4 development · Integration 03 — The Christmas Catastrophe

Baseline: c9c00daf72c9a86392acc52c5c83c95f8a72fad4 (Mara comparison). Approved handoff: Christmas_Catastrophe_v0.4_Integrated_Hall(1).html and matching WebP. Encounter A2-01-P01 / v5_triage.

## Integration decisions

- Replaces the old six-report tray sorting with the supplied six-location Great Hall investigation, including exact coordinates, inspect/action/result stages, evidence journal, three hints, wrong-theory feedback, all four theory options, and completion screen. All four original embedded WebPs are extracted byte-for-byte; the separate supplied hall WebP matches the embedded hall exactly. Original visual effects (snow and feather) use CSS and respect reduced motion. Responsive fallback location buttons are retained.
- Preserves the canonical C07 clue, mandatory conclusion and existing route choice/Library story progression. Completion screen now has Continue the adventure instead of Return to Hall; the adventure records C07 and invokes its existing dialogue/continuation on Continue. Original encounter wording remains in the prototype module; the locked AUTH and historical P52 report data are not edited. Old report sorting is no longer reachable in play. The prototype investigation text is inline, not yet part of the recorded dialogue manifest.
- Stores found IDs, inspected item, modal view, hint level, final conclusion and assist state in the existing save object. In-progress legacy report placements restart the new investigation because they represent different observations; completed adventure saves are unchanged. No legacy answer or accept action can bypass the new encounter.
- Existing GM assist reveals all observations for review and requires confirmation; the new reset button restarts only this encounter before conclusion. Existing GM test jump is isolated and retains normal adventure state. No other puzzles or voice files touched.

## Installation and playtest

1. Pull rc4-development. Extract RC4_Witness_Reports_Asset_Addon.zip into game root, merging assets/ without replacing existing assets.
2. Run python verify_assets.py and node tests/run-all.cjs --installed.
3. Open index.html, F8 → Act II → Witness reports. Check six locations, feather animation, snowfall, evidence journal, hints, reload while inspecting, wrong theories, correct conclusion and Continue. Return from GM test; also test GM assist/reset.
4. Optional: python tests/witness-reports-browser.py with Playwright and Chromium. CHROMIUM_PATH can point to installed Chromium.

## QA

- Full deterministic suite passes: 15 script syntax checks; exact locked baseline dialogue and evidence data; prior clock and Mara comparison; 3/6/10-player adventures with all 18 clues and all endings; 25 GM fixtures; archive board; six witness locations, duplicate/early guards, modal persistence, hints/reset, wrong theories, required C07 and GM isolation; all 127 observed media URLs in manifest.
- All four WebPs verified against the supplied HTML byte-for-byte; manifest records their exact hashes. Full installed media check requires all prior local asset add-ons.
- Native browser script authored, not executed: this executor has no Chromium binary. Human Windows/TV and iPad Safari visual/touch testing remains pending. No timing or audio-production claims.
