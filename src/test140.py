import os,base64
from playwright.sync_api import sync_playwright
# Each prompt appears when it matters, clears when the control is used, and is not repeated.
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox'])
 page=b.new_page()
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.route('https://game.test/**',lambda r:r.fulfill(content_type='text/html',body=open('../SevenSuns.html').read()))
 page.goto('https://game.test/')
 ready=lambda:page.wait_for_function('Object.values(I).every(i=>!i.decode||i.complete)')
 ready()
 ev=page.evaluate
 def setup():
  ev('window.requestAnimationFrame=()=>0;muted=true')
  page.wait_for_timeout(100)
 def snap(name):
  open('visit'+name+'.png','wb').write(base64.b64decode(ev('C.toDataURL()').split(',')[1]))
 def run(seconds,hold=''):
  ev(f"(()=>{{let now=prev;for(let i=0;i<{int(seconds*20)};i++){{{hold};now+=50;frame(now)}}}})()")
 tip=lambda:ev('tips140.state().now')
 seen=lambda:ev('tips140.state().seen')
 setup()
 ev("begin(5);mode='play';mobs=[];shots=[]")
 run(2,"hp=100")
 assert tip()=='start',tip()
 snap('tip_start')
 run(1.5,"K.KeyW=1;K.Space=1")
 ev('for(let k in K)K[k]=0')
 assert 'start' in seen() and tip()!='start'
 # A charging enemy takes precedence, and dashing clears the prompt.
 charge="hp=100;mobs=[{x:x,y:y-3,b:0,k:'a0',h:99,cap:99,delay:.5,lock:Math.PI/2,hit:0,side:1,shield:0}];shots=[]"
 run(1.2,charge)
 assert tip()=='charge',tip()
 ev('scene()');snap('tip_charge')
 run(1,charge+";rush.left=.1")
 assert tip()!='charge' and 'charge' in seen()
 run(4,charge)
 assert tip()!='charge'
 # Seen prompts stay seen after a reload, until replayed from the options.
 page.reload();ready();setup()
 assert {'start','charge'}<=set(seen())
 ev("panel=0;panelKey('KeyT')");assert not ev('tips140.on()')
 ev("panel=0;optionsPage()");snap('tip_options')
 ev("panelKey('KeyR')");assert ev('tips140.on()') and seen()==[]
 ev("panel=-1;begin(5);mode='play';mobs=[];shots=[];tips140.toggle()")
 run(3,"hp=100")
 assert tip()==''
 ev('tips140.toggle()')
 # The war has its own prompts.
 ev("mode='menu';war133.enter();war133.key('Digit1');war133.key('Enter')")
 run(2,"war133.state().fight.safe=9;war133.state().fight.bolts=[]")
 assert tip()=='w-fly',tip()
 snap('tip_war')
 assert not errors,errors
 print('test140 passed')
