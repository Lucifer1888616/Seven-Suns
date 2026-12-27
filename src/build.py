from pathlib import Path
Path("..").mkdir(exist_ok=True,parents=True)
import base64,json,pathlib
P=pathlib.Path
f=P('freedoom-master')
files=[P(k+".png") for k in "palm scarab obelisk ibis cage vistas seals lotus spire vault slab torch flask gem relic wand0 wand1 wand2 wand3 wand4 min gate courtfolk nightfolk angle0 angle1 angle2 angle3 angle4 vigil cultist eclipse93 shrines98 arches100 earth103 halls104 fronts105 niches106 crowns107 falls108 shore109 veils110 courts111 ascent112 borders113 altars114 canopy115 goddess116 temple116 garden116 gifts117 river118 heavens119 harp120 portrait121 reed121".split()]+[f/'patches'/(i+'.png') for i in 'marble1 stonew1 brbrick rsky1 sky3 sky1 mwall1_1 redrock mossrock brick2'.split()]+[f/'sounds'/(i+'.wav') for i in ['dsplasma','dsfirxpl']]
P('../SevenSuns.html').write_text(P('game').read_text().replace('WAR133',P('war133.js').read_text()).replace('TIPS140',P('tips140.js').read_text()).replace('GARB141',P('garb141.js').read_text()).replace('ASSETS',json.dumps({i.stem:'data:'+('audio/wav' if i.suffix=='.wav' else 'image/png')+';base64,'+base64.b64encode(i.read_bytes()).decode() for i in files})).replace('LICENSE',(f/'COPYING.adoc').read_text()))
