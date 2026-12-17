from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 page=b.new_page(viewport={'width':800,'height':450})
 page.on('pageerror',lambda e:print(e))
 page.route('https://game.test/**',lambda r:r.fulfill(content_type='text/html',body=open('../SevenSuns.html').read()))
 page.goto('https://game.test/')
 def key(k):page.keyboard.press(k)
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 import base64
 def snap(name):
  page.wait_for_timeout(220)
  open('visit'+name+'.png','wb').write(base64.b64decode(page.evaluate('C.toDataURL()').split(',')[1]))
 page.evaluate("begin(321);muted=true;save();until=0;mode='menu'")
 page.wait_for_function('Object.values(I).every(i=>!i.decode||i.complete)');page.evaluate('menu()')
 before=page.evaluate('JSON.stringify(Object.entries(localStorage).filter(([k])=>k!==`sevenSuns.minHapi.river.v1`))')
 ev=page.evaluate
 snap('menu128')
 for path in range(2):
  tag=str(path)
  key('n');key(str(path+1));snap('path128'+tag)
  for i in range(6):key('ArrowRight')
  snap('six128'+tag);key('Enter')
  key('j');key('r');key('e');key('8');snap('teach128'+tag);key('Escape');key('p');key('r');key('e');key('8');snap('moshe128'+tag);key('Escape');key('Escape');key('Escape')
  ev("begin(432);muted=true;hp=60;sparks=7;shots=[{x,y}];invoke();save();mode='pause'")
  assert ev("path128?ward>0:hp>60")
  assert ev("()=>{triad=null;sparks=0;shots=[{x,y}];for(spell of [0,1,2])weaveSpell({shield:0});spell=0;return path128?shots.length===0:sparks===1}")
  ev("mode='play';scene();mode='pause'")
  assert ev("slots[0].path128")==path
  ev("path128=1-path128;loadSlot(0)")
  assert ev("path128")==path
  for i in range(7):
   ev(f"n={i};mode='reflect';wrong=false")
   if i==3:snap('arch128'+tag)
   key(str(ev('answers[n]')))
   assert ev('screen128')=='rite',ev('[screen128,mode,n]')
   key('Space')
   if i==3:snap('rite128'+tag)
   key('Space');key('Space')
  assert ev("done128===127&&mode==='gift'")
  ev("mode='threshold'");snap('threshold128'+tag);key('Enter');snap('shore128'+tag)
  ev("mode='win'");snap('win128'+tag);key('Enter');snap('end128'+tag)
  if path:
   for i in range(3):key('Enter')
   snap('silence128')
  key('Enter');assert ev("mode==='menu'")
 assert not errors,errors
