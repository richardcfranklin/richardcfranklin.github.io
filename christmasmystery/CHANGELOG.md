# Changelog

## V5.4 RC3.2 — Consolidated Code / Clean Assets
- Starting point: working Windows-fixed RC3.2 clean-assets code package.
- Canonicalized final Act I and Acts II–III dialogue/evidence tables, asset registry, Library object roster/hotspots, ending definitions and Act II entry logic. Removed late duplicate assignments, retaining the exact legacy dialogue migration map.
- Combined visual helpers into `visual.js`; ordered encounter/GM-test wrappers into `adventure-integration.js`; renamed GM infrastructure to `gm-controls.js`. Preserved internal identifiers, execution order and existing initial render calls.
- Combined two stylesheets in their original order; added cache-busting query strings without altering visible version or save namespace.
- Reformatted active runtime modules for readability. Removed obsolete JS/CSS files and superseded test harnesses; current tests load the actual `index.html` sequence. Retained original story/recording references and clearly separated historical reports.
- Removed the `assets/` directory from the distribution (including the manifest and printables inside it, which the installed clean library already contains). Added optional read-only verifier. No media changes or migration required. Embedded bell fallback retained in `js/bell-track.js` for unchanged offline behavior.
- Verified exact canonical data equality, active-state regressions and targeted Chromium equivalence against the Windows-fixed baseline. No new creative changes.
