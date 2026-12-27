import os
from playwright.sync_api import sync_playwright
# Every generated province must be fully reachable, and each enemy strain must behave.
CHECK='''([seed,st])=>{
 muted=true;run=seed
 let bad=[]
 try{n=st;x=6.5;y=7.5;duel=false;boss=null;items=[];mobs=[];vows=[];trial=false;practice=false;province()}catch(e){return ['CRASH '+e.message+' '+(e.stack.split('\\n')[1]||'').trim()]}
 const at=o=>floor(o.y)*W+floor(o.x),open=p=>map[floor(p/W)][p%W]==='.'
 // walk the floor, opening each lock as its key is reached and each veil as it is found
 let bars={...nav.bars},seen=new Set([at(home)]),stuck=false,got=new Set(),veils=new Set(nav.hidden.map(o=>o.door)),inside=new Set(nav.hidden.flatMap(o=>o.cells))
 for(;;){
  let q=[...seen]
  for(let p of q)for(let v of [p-1,p+1,p-W,p+W])if(!seen.has(v)&&!bars[v]&&(open(v)||inside.has(v))){seen.add(v);q.push(v)}
  let key=nav.locks.find(k=>!got.has(k.id)&&seen.has(at(k)))
  if(!key)break
  got.add(key.id);for(let p of key.doors)delete bars[p]
 }
 if(got.size<nav.locks.length)bad.push('key unreachable')
 for(let [name,list] of [['item',items],['mob',mobs],['site',nav.sites],['chest',nav.chests],['gate',[gate]],['lock',nav.locks]])
  for(let o of list){if(!Number.isFinite(o.x)){bad.push(name+' no position '+(o.k||''));continue}
   if(!open(at(o)))bad.push(name+' in wall '+(o.k||''));else if(!seen.has(at(o)))bad.push(name+' unreachable '+(o.k||''))}
 if(nav.hidden.length!==3)bad.push('veils '+nav.hidden.length)
 if(nav.chests.length!==4)bad.push('chests '+nav.chests.length)
 if(nav.locks.length!==2||nav.locks.some(k=>!k.doors?.length))bad.push('locks bad')
 if(nav.art98.zones.length!==8)bad.push('sanctuaries '+nav.art98.zones.length)
 if(nav.houses.list.length!==8)bad.push('houses '+nav.houses.list.length)
 let near=mobs.filter(m=>hypot(m.x-home.x,m.y-home.y)<4).length
 if(near)bad.push('foes at spawn')
 // could the gate be walked to without opening either lock?
 let s2=new Set([at(home)]),q=[at(home)]
 for(let p of q)for(let v of [p-1,p+1,p-W,p+W])if(!s2.has(v)&&!nav.bars[v]&&open(v)){s2.add(v);q.push(v)}
 if(s2.has(at(gate)))bad.push('gate not behind locks')
 let count={};for(let m of mobs)count[m.b]=(count[m.b]||0)+1
 return bad}'''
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
 for s in range(20):
  for stage in range(7):
   bad=ev(CHECK,[(s*2654435761+12345)%4294967296,stage])
   assert not bad,(s,stage,bad)
 # Difficulty raises the health of ordinary foes, and later heavens show every strain.
 def total(rank):return ev(f"rank={rank};begin(77);mobs.reduce((t,m)=>t+m.h,0)")
 assert total(0)<total(1)<total(2)
 kinds=set()
 for seed in range(5):
  ev(f"rank=1;begin({900+seed});start(6)")
  kinds|=set(ev('mobs.map(m=>m.strain||0)'))
  assert ev('mobs.every(m=>m.cap>=m.h&&m.h>0)')
 assert {1,2,3,4,5,6}<=kinds,kinds
 def lone(strain,extra=''):
  ev(f"""rank=1;begin(5);mode='play';let m={{x:x+.1,y:y-2,b:1,k:'a1',h:12,cap:12,delay:9,hit:0,side:1,shield:0,strain:{strain}}};
  mobs=[m,{{x:x,y:y-3,b:1,k:'a1',h:99,cap:99,delay:99,hit:0,side:1,shield:0}}];shots=[];total=2;{extra}""")
 lone(6);assert ev('(()=>{let m=mobs[0];damage(m,7);return m.h})()')==10
 lone(1);assert ev('(()=>{damage(mobs[0],99);return shots.length})()')==8
 lone(2);assert ev('(()=>{damage(mobs[0],99);return mobs.filter(m=>m.strain===7).length})()')==2
 assert ev('mobs.filter(m=>m.strain===7).every(m=>m.h===3&&roomForStep(m.x,m.y))')
 lone(3);assert ev('(()=>{let m=mobs[0],u=m.x,v=m.y;damage(m,1);return m.x!==u||m.y!==v})()')
 lone(5,"mobs[0].delay=.01;")
 ev('step82(.02)');assert ev('shots.length')==3
 # Every strain draws and fights for several seconds without error.
 ev("rank=2;begin(31);start(6);mode='play';hp=1e6")
 ev("(()=>{let now=prev;for(let i=0;i<400;i++){now+=50;if(i%40===0){let m=mobs[(i/40*7)%mobs.length|0];if(m&&roomForStep(m.x,m.y+1.5)){x=m.x;y=m.y+1.5;a=-Math.PI/2}}K.Space=1;frame(now)}K.Space=0})()")
 assert not errors,errors
 print('test138 passed')
