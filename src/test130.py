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
 def state():
  return ev("JSON.parse(localStorage.getItem('sevenSuns.minHapi.river.v1'))")
 for p in [0,1]:
  key('n');key(str(1+p));key('Enter');key('j');snap('home129');key('b');snap('start129'+str(p))
  key('ArrowRight')
  for i in range(3):
   r=state()['turn129'][p][i]
   for j in range(min(r,7-r)):key('ArrowLeft' if r<4 else 'ArrowRight')
   page.wait_for_timeout(450)
   snap('step129'+str(p)+str(i));key('Enter')
   assert state()['stage129'][p]==i+1
   if i==0:
    page.reload();page.wait_for_function('Object.values(I).every(i=>!i.decode||i.complete)');key('j');key('b')
  snap('final129'+str(p));key('Enter');snap('reply129'+str(p));key('Escape');key('p');key('r');key('e');key('6');snap('reed129'+str(p));key('Escape');key('Escape');key('Escape')
 assert state()['stage129']==[3,3]
 assert not errors,errors
 for p in [0,1]:
  ev(f"path128={p};hero={p};begin(130);hp=45;mana=10;sparks=0;muted=true;shots=[{{x:x+1,y,u:0,v:0}}];cd=5;until=0")
  key('Shift+q')
  assert ev("echo130.time>0&&!echo130.ready"),ev('[echo130,mode,notice]')
  snap('echo130'+str(p))
  ev('save();loadSlot(0)')
  assert ev("echo130.time>0&&!echo130.ready")
  ev("()=>{for(let i=0;i<70;i++)pulse130(.05)}")
  assert ev("path128?echo130.caught===1:hp===60&&mana===16&&sparks===3")
  assert ev("()=>{triad=null;for(spell of [0,1,2])weaveSpell({shield:0});return echo130.ready}")
  ev("mode='menu'")
 assert not errors,errors
