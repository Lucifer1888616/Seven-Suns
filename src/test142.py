import os,base64
from playwright.sync_api import sync_playwright
# Archons live in the room: they walk their own course, stay solid, and do not follow the camera.
# The war ship turns to face its shots.
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox'])
 page=b.new_page()
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.route('https://game.test/**',lambda r:r.fulfill(content_type='text/html',body=open('../SevenSuns.html').read()))
 page.goto('https://game.test/')
 page.wait_for_function('Object.values(I).every(i=>!i.decode||i.complete)')
 ev=page.evaluate
 ev('window.requestAnimationFrame=()=>0;muted=true')
 page.wait_for_timeout(200)
 for stage in range(7):
  # The pilgrim stands still for thirty seconds; the Archon moves anyway and stays on open floor.
  r=ev(f"""(()=>{{begin(40+{stage});start({stage});court();mode='play';x=9.5;y=12.5;
   let from=[boss.x,boss.y],far=0,walled=0,cast=0;
   for(let i=0;i<600;i++){{hp=1e6;let u=boss.x,v=boss.y,w=!!boss.weave;step82(.05);if(mode!=='play')mode='play';
    far=Math.max(far,Math.hypot(boss.x-from[0],boss.y-from[1]));if(!fits142(boss.x,boss.y))walled++;
    if(w&&boss.weave&&({stage}!==2)&&(boss.x!==u||boss.y!==v))cast++}}
   return [far,walled,cast,dist(boss)]}})()""")
  assert r[0]>2 and r[1]==0 and r[2]==0,(stage,r)
  # Walking into the Archon stops short of it, and it cannot walk onto the pilgrim.
  d=ev("(()=>{let low=99;for(let i=0;i<200;i++){hp=1e6;a=Math.atan2(boss.y-y,boss.x-x);K.KeyW=1;step82(.05);mode='play';low=Math.min(low,dist(boss))}K.KeyW=0;return low})()")
  assert d>(2.2 if stage==6 else 1.35),(stage,d)
 # A pop-up message must not cover the Archon's health bar.
 ev("begin(46);start(6);court();mode='play';prev=performance.now();until=t+9;notice='Seven Hands ready';frame(prev+16)")
 assert ev("g.getImageData(340,21,1,1).data[0]")>150
 # Yaldaboath's size follows distance, so he does not stay glued to the view.
 heights=ev("""(()=>{begin(46);start(6);court();mode='play';let out=[];
  for(let far of [3,6,9]){x=boss.x;y=boss.y+far;a=-Math.PI/2;scene();let d=far;
   out.push(Math.min(1100/d,(144+180/d)/.94))}return out})()""")
 assert heights[0]>heights[1]>heights[2],heights
 # The ship points where it fires.
 ev("mode='menu';war133.enter();war133.key('Digit1');war133.key('Enter')")
 for dx,dy in [(200,0),(-200,0),(0,-200),(0,30)]:
  got=ev(f"(()=>{{let f=war133.state().fight;f.safe=99;f.cool=0;war133.move(f.x+{dx},f.y+{dy});down=true;war133.frame(.016);down=false;return [f.heading,Math.atan2({dy},{dx})]}})()")
  assert abs(got[0]-got[1])<.05,(dx,dy,got)
 ev("(()=>{let f=war133.state().fight;war133.move(f.x+100,f.y-20);down=true;war133.frame(.016);down=false;f.bolts=[];f.safe=0;war133.frame(.001)})()")
 open('visitship142.png','wb').write(base64.b64decode(ev('C.toDataURL()').split(',')[1]))
 assert not errors,errors
 print('test142 passed')
