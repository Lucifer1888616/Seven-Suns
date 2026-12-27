"""Build the game and pack dist/seven-suns-<version>.zip, ready to upload or share.

The page inside is named index.html, which web hosts such as itch.io expect.
"""
import subprocess
import sys
import zipfile
from pathlib import Path

VERSION = '1.0.0'
here = Path(__file__).resolve().parent
root = here.parent
freedoom = here / 'freedoom-master'

subprocess.run([sys.executable, 'build.py'], cwd=here, check=True)

credits = '\n\n'.join([
    'Seven Suns\nSource code: https://github.com/Lucifer1888616/Seven-Suns\n'
    'The game is free software under the GNU General Public License, version 3 (LICENSE.txt).',
    'The War of the Six Faces and its story adapt The Pleiadian Wars by The Logos / Moshe Reed and '
    'Kingdoms of Min-Hapi, under CC BY-SA 4.0.\nhttps://creativecommons.org/licenses/by-sa/4.0/\n'
    'https://github.com/Lucifer1888616/pleiadian-wars',
    'Some textures and sounds come from Freedoom. Their licence and authors follow.',
    (freedoom / 'COPYING.adoc').read_text(encoding='utf-8'),
    (freedoom / 'CREDITS').read_text(encoding='utf-8'),
])

out = root / 'dist' / f'seven-suns-{VERSION}.zip'
out.parent.mkdir(exist_ok=True)
with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as pack:
    pack.write(root / 'SevenSuns.html', 'index.html')
    pack.write(root / 'LICENSE', 'LICENSE.txt')
    pack.write(root / 'docs' / 'release' / 'HOW-TO-PLAY.txt', 'HOW-TO-PLAY.txt')
    pack.writestr('CREDITS.txt', credits)
print(f'{out.relative_to(root)}  {out.stat().st_size / 1e6:.1f} MB')
