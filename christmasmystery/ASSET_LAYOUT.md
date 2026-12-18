# Existing clean media layout — unchanged

This release contains **no assets directory**. Keep your successful Windows-fixed RC3.2 migration. Do not rerun migration or rename any artwork. The existing library is expected to contain 188 unique media files, two printable HTML files and one manifest. `ASSET_MANIFEST.json` retains source/destination and hashes for media; `docs/history/ASSET_MOVE_MAP.csv` records old locations for provenance. The current runtime resolver supports legacy logical aliases but uses the canonical destinations below.

```
assets/
  manifest.json
  backgrounds/
  characters/
    expressions/
    reference/
  animation/owl/
  documents/archive/
  effects/
  memories/
  props/
    astronomy/
    clock/
    general/
    letters/
    library/
    potions/
    cache.html
    invitations.html
  audio/
```

`keeper.png` and `keeper-runtime.png` are distinct images; preserve both exactly. The read-only `verify_assets.py` checks the 188 unique media destinations plus three supporting files and will report missing or modified content. An intentional future asset update requires updating manifest hashes and runtime paths together. No image re-encoding, resizing or media removal occurred in this consolidation.

## RC4 development — Celestial Clock (A1-06-P01)
Install only the ten approved v0.3 art files prefixed `celestial-clock-` into the existing `assets/props/astronomy/` directory. No existing file is renamed, replaced, or removed; do not rerun migration. The asset manifest now lists 198 media files (188 baseline + 10 additions), plus the same three supporting files. Run `python verify_assets.py` after adding the files. Keep the entire local assets directory excluded from Git.

## RC4 development — Mara’s Christmas Memory (Act II)
Extract the separate memory asset add-on to the game root. Adds only assets/props/memory/mara-christmas-comparison.png (the exact embedded source PNG). Manifest now lists 199 unique media destinations plus three supporting files. Keep all local media excluded from Git.

## RC4 development — Witness reports (Act II)
Extract the separate witness reports asset add-on to the game root. Adds four original WebPs under assets/props/witness/. Manifest now lists 203 unique media destinations plus three supporting files. No previous image is replaced.

## RC4 development — Approved audition voices
Extract the audition voice asset add-on into the game root. Adds 20 exact MP3s under assets/audio/auditions/. Manifest now lists 223 media destinations plus three supporting files. Do not replace the previous audio or artwork; assets stay local.
