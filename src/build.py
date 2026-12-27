"""Build SevenSuns.html from template.html, the scripts in js/ and the art and sound assets.

The scripts are joined in filename order into one <script>, so they share a single scope:
a const or let must be declared in an earlier file than any code that runs it at load time.
"""
import base64
import html
import json
from pathlib import Path

here = Path(__file__).resolve().parent
freedoom = here / 'freedoom-master'

art = ("palm scarab obelisk ibis cage vistas seals lotus spire vault slab torch flask gem relic "
       "wand0 wand1 wand2 wand3 wand4 min gate courtfolk nightfolk angle0 angle1 angle2 angle3 angle4 "
       "vigil cultist eclipse93 shrines98 arches100 earth103 halls104 fronts105 niches106 crowns107 "
       "falls108 shore109 veils110 courts111 ascent112 borders113 altars114 canopy115 goddess116 "
       "temple116 garden116 gifts117 river118 heavens119 harp120 portrait121 reed121").split()
patches = "marble1 stonew1 brbrick rsky1 sky3 sky1 mwall1_1 redrock mossrock brick2".split()
files = ([here / (name + '.png') for name in art]
         + [freedoom / 'patches' / (name + '.png') for name in patches]
         + [freedoom / 'sounds' / (name + '.wav') for name in ('dsplasma', 'dsfirxpl')])


def read(path):
    return path.read_text(encoding='utf-8')


def data_url(path):
    kind = 'audio/wav' if path.suffix == '.wav' else 'image/png'
    return 'data:' + kind + ';base64,' + base64.b64encode(path.read_bytes()).decode()


script = ''.join(read(path) for path in sorted((here / 'js').glob('*.js')))
page = (read(here / 'template.html')
        .replace('__GAME__', script)
        .replace('ASSETS', json.dumps({path.stem: data_url(path) for path in files}))
        .replace('LICENSE', read(freedoom / 'COPYING.adoc'))
        .replace('GPLTEXT', html.escape(read(here.parent / 'LICENSE'), quote=False)))
(here.parent / 'SevenSuns.html').write_text(page, encoding='utf-8', newline='\n')
