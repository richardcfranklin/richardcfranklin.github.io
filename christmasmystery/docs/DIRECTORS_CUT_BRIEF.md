# Hogwarts Christmas: The Thirteenth Bell
## Game Development — V5.4 Director's Cut

We have completed a full V5.2 playthrough.

The next build is **V5.4 — Director's Cut**, a comprehensive refinement of the complete 90-minute adventure.

Your assignment is to repair critical defects, improve cinematic presentation, make puzzles genuinely solvable, integrate updated narrative and visual assets, and produce a complete tested build.

Use the latest verified V5.2 game source as your codebase.

Do not reconstruct the game from memory or replace established working systems unnecessarily.

## Phase 1 — Immediate technical hotfix

Begin these fixes while Story and Art prepare their revisions.

### 1. Fix the GM panel

The panel is still displaying code or raw CSS instead of the intended controls.

Identify the actual rendering defect.

Do not merely hide the malformed output.

Verify that the panel displays proper controls and that scene selection, puzzle bypass, save, and state correction work.

### 2. Fix the thirteen-chime sequence

The visual counter advances but the audio stops after approximately five chimes.

Implement a reliable audio sequence containing:
- Twelve ordinary bell strikes.
- A short period of silence.
- One deeper, distinct thirteenth strike.

Use a locally stored, real bell audio recording where possible.

Ensure it continues through all thirteen strikes even in iPad Safari.

Use a reliable Web Audio scheduling method or a single pre-rendered audio sequence, with no dependence on browser-generated beeps.

After the user initially enables audio, the sequence should begin automatically when the cinematic reaches the correct point.

Provide a GM replay and fallback control.

Ensure subtitles and visual animation remain synchronized.

### 3. Fix puzzle progression

Investigate the current Stop → Separate → Restore puzzle.

It reportedly rejected an apparently correct answer and only progressed after guessing at the Reversal Charm.

Inspect the actual validation rules, state requirements, displayed instructions and accepted answers.

Log the exact success criteria.

Make the result deterministic and unambiguous.

Provide an explanation when a selection is incorrect, rather than silently failing.

### 4. Improve navigation

Replace large Previous, Replay and Continue controls with compact, accessible arrow/replay icons.

Maintain large touch targets.

Previous must review dialogue safely without undoing irreversible game decisions.

Replay should repeat the current spoken line or effect, not reload the scene.

Continue should advance exactly once.

### 5. Fix Sorting Ceremony answer bias

Currently, answer position appears tied to Hogwarts house.

Separate scoring values from visual answer order.

Shuffle answer display order in a stable, unbiased way per player/question.

Persist that order through save/refresh so a partially completed Sorting Ceremony doesn't rearrange unexpectedly.

Test that repeatedly selecting the first displayed answer does not systematically yield one house.

Respect intentional player house preference if already implemented.

## Phase 2 — Cinematic integration

### 6. Title and opening

Keep the castle exterior for the title screen.

After Begin Adventure, transition to the new illustrated family home at Christmas.

Use the approved new letter and seal artwork.

Display the Hogwarts invitations as readable parchment illustrations with dynamic text.

Preserve the physical envelope delivery cue.

### 7. Camera and character staging

Use chest-up or waist-up speaker portraits for most dialogue scenes.

Maintain separate full-body sprite support for scenes that benefit from it.

Do not reload or slide a character into view every time they speak if the character image or placement hasn't changed.

Use active-speaker emphasis and subtle animation.

Flip sprites horizontally as appropriate so characters placed on the right generally face toward the center of the stage.

Preserve explicit pose exceptions when the artwork requires a particular facing direction.

Do not mirror text, asymmetrical badges or important objects inadvertently.

### 8. Sorting Hat staging

Position the Hat on its stool, or use the approved McGonagall-held version.

Do not allow it to float without narrative justification.

### 9. Dialogue interface

Keep the compact, TV-readable dialogue layout.

Avoid unnecessary panel reflows or screen jumps.

Preserve character identity, captions, Previous, Replay and Continue.

Make all controls touch-friendly and usable with a mouse.

### 10. Scene transitions

Integrate the new short atmospheric descriptions for major rooms.

Preserve flexible exploration order.

Fix the end-of-Act-I to beginning-of-Act-II faculty continuity according to Story's revised handoff.

### 11. Voice refinement

Prepare or integrate character-specific voice settings and recorded lines.

Make voices distinctive without copying movie actors.

Use separate settings for pitch, rate, pauses and expressive delivery where supported.

Preserve subtitles and a voice-off mode.

## Phase 3 — Puzzle integration

### 12. Potions

Implement the revised, logically proven puzzle.

Display meaningful evidence directly in the scene.

Remove duplicate reference-card instructions.

Ensure the player can solve the puzzle without a hint or random guessing.

Test all possible bottle arrangements.

Animate the demonstration and subsequent fireplace dimming.

### 13. Astronomy

Integrate the redesigned observation exercise and instrument sprites.

Ensure the player understands why the exercise exists.

Animate its response and the unexpected thirteenth observation.

Maintain the approved observatory background.

### 14. Visual memory comparison

Implement the new side-by-side spot-the-difference puzzle.

Support tap and mouse input, clear feedback, hints and GM bypass.

Track discovered differences and grant the proper clues.

### 15. Keeper and Mirror

Integrate the Keeper's reflection sequence.

Use proper shade sprites, layered reflection imagery and subtle movement.

The first appearance should be mysterious rather than a full identity reveal.

### 16. Who Is the Figure?

Implement the approved visual matching/deduction puzzle.

Players should compare evidence and form a supported conclusion.

No unexplained answer selection.

### 17. Identify the original memory

Build a real visual interaction, based on Story's exact specification.

State the objective clearly and show which clues can be used.

Ensure that the original memory can be selected and confirmed.

### 18. Separate the memories

Implement an intuitive visual separation mechanic.

The player should understand what is being separated and why.

Provide correct/incorrect feedback and a clear success animation.

### 19. Cooperative counter-enchantment

Implement these choices for each participant:

- Silent Recollection
- Cherished Christmas Memory
- Wish
- Rhythm or Gesture
- Decline

Every choice must be valid.

Do not require disclosure of personal experiences.

Track contributions and show a visible effect on the restoration.

### 20. Clock finale

Integrate the new clock environment and interactive components.

Preserve the canonical sequence: Stop → Separate → Restore → Decide.

All stolen memories must be returned before the three ending choices become available.

Make the choices easy to understand.

Preserve all three endings.

### 21. Ending

Use the revised ending dialogue, optional final Mara/Elspeth illustration, and restored Christmas visuals.

Preserve the narrative meaning of the extra place setting.

## Phase 4 — Living castle presentation

### 22. Post-bell environments

Integrate new frozen environments or overlays.

Do not replace approved original warm versions.

Keep camera alignments consistent between states so the change is immediately recognizable.

### 23. Great Hall snowfall

Implement subtle snow behind the Great Hall windows.

Use layering or masks to keep the effect outside.

Avoid drawing snow over students, professors, foreground tables or dialogue panels.

### 24. Castle Magic

Audit every place where Castle Magic is modified or checked.

Determine whether it currently has gameplay effects.

If not, implement a modest set of meaningful effects:

- Reckless actions may reduce it.
- Protective choices may preserve it.
- Completing certain cooperative actions may restore it.
- Low magic may change encounters or add assistance requirements.

Do not make the game unwinnable.

Do not make Castle Magic determine whether players can select one of the three endings.

Keep the system simple, visible and narratively justified.

## Phase 5 — QA and release

### Required automated and manual checks

- All three acts complete.
- Six-player default roster.
- Three- and ten-player scaling.
- Sorting order no longer correlates with fixed answer positions.
- GM panel renders correctly.
- Previous, Replay and Continue work.
- Thirteen audible chimes play in sequence.
- All revised puzzles have correct, independently verifiable solutions.
- All puzzle bypasses preserve mandatory clues.
- All three final endings work.
- Save and resume at major checkpoints.
- No missing or broken asset references.
- No character image unnecessarily re-enters on every line.
- Right-side characters face appropriately inward.
- iPad-size landscape layout.
- Offline local server operation.
- No essential API or internet dependency.

Where possible, use programmatic tests for puzzle logic and a complete browser playthrough.

Do not claim successful iPad Safari testing without testing on that device.

### Release deliverables

Provide:

1. Complete `V5.4_Directors_Cut.zip`.
2. `README.md` with local startup instructions.
3. `CHANGELOG.md`.
4. `TEST_REPORT.md`.
5. `GM_GUIDE.md`.
6. `ASSET_MANIFEST.json`.
7. `KNOWN_ISSUES.md`.
8. A short list of remaining improvements suitable for the Christmas release.

Preserve V5.2 as a working rollback.

### Scope and autonomy

Proceed without intermediate approval on routine engineering and integration decisions.

Do not redesign approved characters, change locked magical rules, remove major story beats or invent a fourth ending.

Where artwork remains unavailable, use temporary replacements without blocking the entire release.

Prioritize correct gameplay, narrative clarity and reliable progression over secondary visual polish.

**The goal is a polished, coherent, complete 90-minute Director's Cut—not a larger game.**