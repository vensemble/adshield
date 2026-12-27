"""Makes the two zip files of a release from the files of the extension, without documents, tests and tools.

adshield-X.zip has a folder inside, for "Load unpacked". adshield-X-webstore.zip has manifest.json at the top, for the
Chrome Web Store.

    python tools/package.py [folder for the zip files]
"""
import json
import re
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FILES = ['manifest.json', 'LICENSE', 'NOTICE.md', 'TRADEMARKS.md', '*.js', '*.css', 'data/*.lzma', 'filters/*.txt', 'icons/*.png',
         'noop/*', 'rules/*.json', 'scriptlets/*.js', 'ui/*']


def main():
    out = Path(sys.argv[1] if len(sys.argv) > 1 else ROOT.parent)
    manifest = json.loads((ROOT / 'manifest.json').read_text('utf-8'))
    files = sorted({f for pattern in FILES for f in ROOT.glob(pattern) if f.is_file()})
    names = {f.relative_to(ROOT).as_posix() for f in files}
    # Every file that the extension asks for by its name has to be there.
    worker = (ROOT / 'background.js').read_text('utf-8')
    needed = {*manifest['icons'].values(), *manifest['action']['default_icon'].values(), manifest['action']['default_popup'], manifest['options_ui']['page'],
              manifest['background']['service_worker'], *(r['path'] for r in manifest['declarative_net_request']['rule_resources']),
              *re.findall(r"'([\w/]+\.js)'", re.search(r'importScripts\((.*?)\)', worker)[1]), 'scriptlets/common.js', 'scriptlets/run.js'}
    if missing := needed - names:
        sys.exit(f'Missing: {missing}')
    for suffix, folder in (('', 'adshield/'), ('-webstore', '')):
        target = out / f"adshield-{manifest['version']}{suffix}.zip"
        with zipfile.ZipFile(target, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
            for f in files:
                data = f.read_bytes()
                if f.suffix not in ('.lzma', '.png', '.gif'):
                    data = data.replace(b'\r\n', b'\n')  # git on Windows changes the line ends: the zip has them as in the repository
                z.writestr(zipfile.ZipInfo.from_file(f, folder + f.relative_to(ROOT).as_posix()), data, zipfile.ZIP_DEFLATED, 9)
        print(f'{target}: {len(files)} files, {target.stat().st_size:,} bytes')


if __name__ == '__main__':
    main()
