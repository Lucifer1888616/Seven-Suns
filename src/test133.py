from playwright.sync_api import sync_playwright
import base64
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 page=b.new_page(viewport={'width':800,'height':450})
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.route('https://game.test/**',lambda r:r.fulfill(content_type='text/html',body=open('../SevenSuns.html').read()))
 page.goto('https://game.test/')
 ready=lambda:page.wait_for_function('Object.values(I).every(i=>!i.decode||i.complete)')
 ready()
 ev=page.evaluate
 def key(k):page.keyboard.press(k)
 def snap(name):
  page.wait_for_timeout(150)
  open('visit'+name+'.png','wb').write(base64.b64decode(ev('C.toDataURL()').split(',')[1]))
 def state(expr):return ev('(()=>{let s=war133.state(),f=s.fight;return '+expr+'})()')
 ev("muted=true;localStorage.setItem('sevenSuns.guests','[1,2,3,0,0,0,2]')")
 page.reload();ready();ev('muted=true')
 snap('menu133')
 key('w');assert ev("mode==='war'")
 assert state('s.gift')=={'story':1,'meal':2,'vigil':1}
 snap('map133')
 def open_face(i):
  key(str(i+1));assert state('s.view')=='brief'
  if i==0:snap('brief133')
  key('Enter');assert state('s.view')=='fight'
  assert state('f.max')==8+2
 def finish():
  # Put the ship beside the Face and let one real shot land the last blow.
  ev("(()=>{let f=war133.state().fight;f.safe=99;f.boss.h=.01;f.ranks=[];f.wave=3;f.charge=f.slam=null;f.bolts=[];f.motes=[];f.shots=[{x:f.boss.x,y:f.boss.y,u:0,v:0,light:f.id===0?f.decree:f.light,power:1}]})()")
  page.wait_for_timeout(120)
 for i in range(6):
  open_face(i)
  ev('war133.state().fight.safe=99')
  page.keyboard.down('Space');page.wait_for_timeout(900);page.keyboard.up('Space')
  page.wait_for_timeout(1400);snap('face133'+str(i))
  if i==0:
   # Only the decreed light harms Authority.
   key(str((state('f.decree')+1)%3+1));before=state('f.boss.h')
   ev("(()=>{let f=war133.state().fight;f.shots=[{x:f.boss.x,y:f.boss.y,u:0,v:0,light:f.light,power:1}]})()")
   page.wait_for_timeout(80);assert state('f.boss.h')==before
   key('p');assert state('s.paused');t=state('f.t');page.wait_for_timeout(200);assert state('f.t')==t;key('p')
  if i==1:
   # Hierarchy is untouchable while a rank stands.
   assert state('f.ranks.length')>0
   before=state('f.boss.h')
   ev("(()=>{let f=war133.state().fight;f.shots=[{x:f.boss.x,y:f.boss.y,u:0,v:0,light:0,power:1}]})()")
   page.wait_for_timeout(80);assert state('f.boss.h')==before
  if i==3:assert min(state('f.adapt'))>=0 and state('f.adapt[0]')>0
  finish()
  if i==5:
   # Striking while it falls raises it again; holding fire ends it.
   assert state('f.quiet!==null')
   page.keyboard.down('Space');page.wait_for_timeout(120);page.keyboard.up('Space')
   assert state('f.quiet===null&&f.boss.h>0&&s.view==="fight"')
   finish();snap('quiet133');page.wait_for_timeout(3800)
  assert state('s.view')=='won',(i,state('[s.view,f.boss.h]'))
  assert state('s.felled')&(1<<i)
  if i==0:snap('won133')
  page.wait_for_timeout(600);key('Enter');assert state('s.view')=='map'
 assert state('s.felled')==63
 # Keeping the splinter leaves the seventh sun dark and asks again.
 key('7');assert state('s.view')=='cube';snap('cube133');key('3');snap('keep133');key('Enter');key('7')
 assert state('s.view')=='cube';key('1');page.wait_for_timeout(100);snap('end133');key('Enter');snap('lit133')
 page.reload();ready();ev('muted=true');key('w')
 assert state('[s.felled,s.choice]')==[63,1]
 key('r');key('r');assert state('[s.felled,s.choice]')==[0,0]
 # Losing and retrying.
 key('1');key('Enter');ev('(()=>{let f=war133.state().fight;f.hp=1;f.safe=0;f.bolts=[{x:f.x,y:f.y,u:0,v:0,r:4,col:"#fff"}]})()')
 page.wait_for_timeout(120);assert state('s.view')=='lost';snap('lost133')
 key('Escape');key('Escape');assert ev("mode==='menu'")
 # Mouse entry and the existing campaign still work.
 box=page.locator('canvas').bounding_box()
 page.mouse.click(box['x']+470*box['width']/640,box['y']+17*box['height']/360);assert ev("mode==='war'")
 key('Escape');key('Enter');assert ev("mode==='intro'||mode==='play'"),ev('mode')
 assert not errors,errors
 print('test133 passed')
