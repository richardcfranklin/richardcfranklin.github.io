#!/usr/bin/env python3
"""Read-only integrity check of the existing Windows-fixed RC3.2 media library."""
import argparse, hashlib, json, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parent
EXTRAS = {'assets/manifest.json': '11c510b2e3d756bccaa51378687b17f3e4994e107e2b75c8526404e9467eb983', 'assets/props/cache.html': 'ca86bd2bece36f099b57b273f4b5810fd4eae828773526867b90c43149681257', 'assets/props/invitations.html': 'c2bb15b258882fc17151a274b63646a4bb42055495ff2a65e22a6449d85af58d'}

def digest(p):
    h = hashlib.sha256()
    with p.open('rb') as f:
        for b in iter(lambda: f.read(1024 * 1024), b''):
            h.update(b)
    return h.hexdigest()

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('game_folder', nargs='?', type=Path, default=ROOT,
                        help='Game root containing assets/; defaults to this script’s folder')
    args = parser.parse_args()
    m = json.loads((ROOT / 'ASSET_MANIFEST.json').read_text(encoding='utf-8'))
    expected = {}
    for row in m['media']:
        path = row['destination']
        key = path.casefold()
        value = (path, row['sha256'])
        if key in expected and expected[key] != value:
            raise ValueError('Case-insensitive filename collision: ' + path)
        expected[key] = value
    errors = []
    for path, sha in [*expected.values(), *EXTRAS.items()]:
        file = args.game_folder / path
        if not file.is_file(): errors.append('Missing: ' + path)
        elif digest(file) != sha: errors.append('Content mismatch: ' + path)
    if errors:
        print('\n'.join(errors), file=sys.stderr)
        print('Verification failed; no files were changed.', file=sys.stderr)
        return 1
    print(f'PASS: {len(expected)} media files and {len(EXTRAS)} supporting asset files match the Windows-fixed RC3.2 baseline. No files changed.')
    return 0

if __name__ == '__main__':
    sys.exit(main())
