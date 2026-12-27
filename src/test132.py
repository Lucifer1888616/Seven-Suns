import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox'])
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
 for i in range(7):
  choice=i%3+1
  ev(f"begin(131);start({i});pledge131={choice};mode='provision';until=0;mana=50;sparks=4")
  key('f');assert ev('screen128')=='fire'
  if i==0:page.wait_for_timeout(1200);snap('fire131')
  key(str(choice));key(str(choice%3+1))
  assert ev('slots[0].road131[n]')==choice
  if i in [1,2,6]:snap('fire131'+str(i))
  key('Enter')
  ev("road131=[];loadSlot(0);mode='provision'")
  key('Enter')
  assert ev('mode==="intro"&&[mana===62,sparks===7,ward>=6][road131[n]-1]'),ev('[mode,mana,sparks,ward,road131]')
  ev('court()')
  assert ev('[mana===62,sparks===7,ward===6][road131[n]-1]')
 page.reload();page.wait_for_function('Object.values(I).every(i=>!i.decode||i.complete)')
 page.wait_for_timeout(800)
 assert ev("JSON.parse(localStorage.getItem('sevenSuns.guests'))")==[1,2,3,1,2,3,1]
 key('j');key('p');key('h');snap('hall132')
 for i in range(7):
  key('t')
  if i in (0,2,6):snap('home132'+str(i))
 key('e');key('Escape');key('Escape')
 assert ev("mode==='menu'")
 assert not errors,errors
