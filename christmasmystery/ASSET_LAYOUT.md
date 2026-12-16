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
