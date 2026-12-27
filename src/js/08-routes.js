const paths={KeyU:['quill','Feather'],Digit9:['hall','Hall'],KeyN:['room','Chamber'],Digit6:['flask','Life'],Digit7:['gem','Mana'],Digit8:['relic','Ankh']}
const diadem=['','Blood','Star','Sun'],gems=['','#ff6278','#78caff','#ffce70'],bounty=['','25 life','10 mana','1 ankh']
function huntCrown(){
 let living=mobs.filter(o=>o.crown).sort((a,b)=>a.crown-b.crown)
 let m=living.find(o=>o.crown>(nav.target?.crown||0))||living[0]
 seek=false
 nav.target=m?{x:m.x,y:m.y,crown:m.crown,title:diadem[m.crown]}:null
 nav.notice=m?'C   '+diadem[m.crown]+' Crown   /   '+bounty[m.crown]+'   •   C next   0 reset':'No crowned wardens left'
}
function breakCrown(m){
 if(nav)nav.fragments=(nav.fragments||0)|(1<<m.crown)
 if(m.crown===1)hp=min(lifeLimit(),hp+25)
 if(m.crown===2)mana+=10
 if(m.crown===3)relics++
 if(nav?.target?.crown===m.crown)nav.target=null
 if(nav)nav.notice=''
 tone(660,990,.35)
 notifyPlayer(diadem[m.crown]+' Crown   /   +'+bounty[m.crown])
}
function regalia(m,X,Y,H){
 if(!m.crown||m.ash)return
 let c=gems[m.crown],s=min(1.45,H/128)
 g.save();g.translate(X,Y-H*.46);g.scale(s,s)
 circle(0,0,22,c+'38');circle(0,0,18,c,false)
 let path=new Path2D('M-16 -7 L-8 0 L0 -14 L8 0 L16 -7 L12 8 H-12 Z')
 g.fillStyle=ink;g.fill(path);g.strokeStyle=gold;g.lineWidth=2;g.stroke(path)
 rect(-12,10,24,2,gold);g.rotate(pi/4);rect(-4,-4,8,8,c)
 g.restore()
}
function scout(key){
 let [kind,title]=paths[key]
 let options=kind==='hall'?(nav.hall&&!nav.hall.claimed?[nav.hall]:[]):kind==='room'?nav.rooms.flatMap(([i,j],id)=>nav.seen[id]?[]:[{x:i+.5,y:j+.5,id}]):items.filter(o=>o.k===kind)
 if(kind==='hall'&&!options.length){nav.notice='Hall already claimed';nav.target=null;seek=false;return}
 let path=route(options),dest=options.find(o=>floor(o.y)*W+floor(o.x)===path[0])
 seek=false
 nav.target=dest?{x:dest.x,y:dest.y,id:dest.id,key,title}:null
 nav.notice=dest?'':kind==='room'?'All chambers explored':'No '+title.toLowerCase()+' left'
 if(!dest)notifyPlayer(nav.notice)
}
function route(options,origin={x,y}){
 if(!options&&nav?.target?.detours)return quietTrail(floor(origin.y)*W+floor(origin.x))
 let flower=items.find(o=>o.k==(seek==='ibis'?'cage':'lotus'))
 let code=o=>floor(o.y)*W+floor(o.x),goals=new Set((options||(nav?.target?[nav.target]:seek&&flower?[flower]:mobs.length?mobs:[gate])).map(code)),q=[code(origin)],prev=new Map([[q[0],null]])
 for(let p of q){
 if(goals.has(p)){let result=[];while(p!=null){result.push(p);p=prev.get(p)}return result}
 for(let v of [p+1,p-1,p+W,p-W])if(!prev.has(v)&&!wall(v%W,floor(v/W))){prev.set(v,p);q.push(v)}
 }
 return !options&&nextLock()?route([nextLock()],origin):[]
}
let journeys=[]
let preview72=null
function quietPath(root,end,opened,weight){
 let penalty=new Int16Array(W*H)
 for(let o of mobs){
 let p=floor(o.y)*W+floor(o.x)
 penalty[p]+=weight*2
 for(let i of [p-1,p+1,p-W,p+W])penalty[i]+=weight
 }
 let prev=new Int32Array(W*H).fill(-1),cost=new Int32Array(W*H).fill(2147483647),bins=[[root]]
 cost[root]=0
 for(let d=0;d<bins.length;d++){
 if(!bins[d])continue
 for(let p of bins[d]){
 if(cost[p]!==d)continue
 if(p===end){
 let path=[p]
 while(p!==root){p=prev[p];path.push(p)}
 return path
 }
 for(let b of [p+1,p-1,p+W,p-W]){
 let c=d+1+penalty[b]
 if(cost[b]<=c||map[floor(b/W)]?.[b%W]!=='.'||(nav.bars[b]||0)>opened)continue
 cost[b]=c;prev[b]=p;(bins[c]??=[]).push(b)
 }
 }
 }
 return []
}
function quietTrail(start){
 let target=nav.target,leg=target.detours.find(r=>!r.keyStop||!nav.locks[r.id].open)
 if(!leg)return []
 let i=leg.cells.indexOf(start)
 if(i>=0)return leg.cells.slice(i).reverse()
 return quietPath(start,leg.cells.at(-1),0,target.weight)
}
function previewRoute(id,delta=1){
 let direct=plan73(id,delta,0)
 if(!direct)return
 let best=direct
 for(let w of [2,7,20]){
 let alt=plan73(direct.id,1,w)
 if(alt&&(alt.near.length<best.near.length||alt.near.length===best.near.length&&alt.path.length<best.path.length))best=alt
 }
 preview72={...direct,direct,best}
}
function switch73(){
 let {best,direct,weight}=preview72
 if(best===direct)return
 preview72={...(weight?direct:best),direct,best,start:t}
}
function plan73(id,delta,weight){
 for(let i=0;i<journeys.length;i++){
 id=(id+journeys.length)%journeys.length
 if(!journeys[id].o.open)break
 id+=delta
 }
 let row=journeys[id]
 if(!row||row.o.open)return
 let code=o=>floor(o.y)*W+floor(o.x),root=code({x,y}),stops=[],path=[root],opened=0
 if(row.steps<0)stops.push(nextLock())
 if(row.both)stops.push(nav.locks[1])
 stops.push(row.o)
 let legs=[],ascents=0
 for(let o of stops){
 let end=code(o)
 if(weight){
 let line=quietPath(root,end,opened,weight)
 if(!line.length)return
 let first=path.length-1
 path.push(...line.reverse().slice(1))
 legs.push({first,last:path.length-1,tag:o===row.o?row.detail:lockNames[o.id]+' key',c:o===row.o?jade:lockColors[o.id]})
 root=end;opened=o.id+1;continue
 }
 let prev=new Int32Array(W*H).fill(-1),q=[root]
 prev[root]=root
 for(let p of q){
 if(p===end)break
 for(let b of [p+1,p-1,p+W,p-W]){
 if(prev[b]!==-1||map[floor(b/W)][b%W]!=='.'||(nav.bars[b]||0)>opened)continue
 prev[b]=p;q.push(b)
 }
 }
 if(prev[end]<0)return
 let part=[]
 for(let b=end;b!==root;b=prev[b])part.push(b)
 let first=path.length-1
 path.push(...part.reverse())
 legs.push({first,last:path.length-1,tag:o===row.o?row.detail:lockNames[o.id]+' key',c:o===row.o?jade:lockColors[o.id]})
 root=end;opened=o.id+1
 }
 for(let j=1;j<path.length;j++)if(+nav.rise[path[j]]>+nav.rise[path[j-1]]&&(j===1||+nav.rise[path[j-1]]<=+nav.rise[path[j-2]]))ascents++
 let cells=new Set(path),near=mobs.filter(o=>{
 let p=code(o)
 return [p,p+1,p-1,p+W,p-W].some(b=>cells.has(b))
 })
 return {id,row,legs,path,ascents,near,start:t,weight}
}
function pathPage(){
 let {id,row,legs,path,ascents,near,start}=preview72
 let U=p=>18+4*(p%W),V=p=>49+4*floor(p/W)
 rect(0,0,640,360,'#0e0a19')
 label('0'+(id+1)+'    /    '+lands[row.region].toUpperCase(),16,29,13,gold,'left')
 label(row.detail,386,30,21,white,'right','serif')
 rect(14,45,376,272,'#715c48');rect(15,46,374,270,'#171123')
 for(let v=0;v<H;v++)for(let u=0;u<W;u++)if(map[v][u]==='.')rect(16+4*u,47+4*v,4,4,landInk[+nav.terrain[v][u]])
 for(let o of near){let p=floor(o.y)*W+floor(o.x);circle(U(p),V(p),4,'#fc7666')}
 for(let l of legs){
 g.beginPath()
 for(let j=l.first;j<=l.last;j++)g.lineTo(U(path[j]),V(path[j]))
 g.strokeStyle=l.c;g.lineWidth=2.5;g.stroke()
 }
 let marker=settings[4]?0:floor((t-start)*max(6,path.length/10))%path.length
 function pin(p,c,s){circle(U(p),V(p),8,ink);circle(U(p),V(p),8,c,false);label(s,U(p),V(p)+4,11,c)}
 pin(path[0],white,'S')
 legs.forEach((l,i)=>pin(path[l.last],l.c,i+1))
 circle(U(path[marker]),V(path[marker]),3,white)
 label(preview72.weight?'QUIET ROUTE':'SHORTEST',406,26,12,gold,'left')
 label((path.length-1)+' steps',622,27,15,white,'right')
 legs.forEach((l,i)=>{
 let y=47+34*i
 rect(404,y,220,29,'#231c38');rect(404,y,3,29,l.c)
 label((i+1)+'  '+l.tag,414,y+19,12,l.c,'left')
 label('+'+(l.last-l.first),615,y+19,12,white,'right')
 })
 label('ELEVATION',405,171,12,gold,'left')
 label(ascents+' climbs',622,171,12,white,'right')
 rect(404,182,220,46,'#201931')
 let X=j=>406+215*j/max(1,path.length-1)
 for(let l of legs)for(let j=l.first;j<=l.last;j++){
 let h=2+6*Number(nav.rise[path[j]])
 rect(X(j),225-h,Math.ceil(215/max(1,path.length-1))*(j===l.last?0:1)+1,h,l.c)
 }
 rect(X(marker),182,1,46,white)
 circle(411,247,4,'#fc7666');label(near.length+(near.length===1?' warden':' wardens')+' on or by trail',425,251,12,white,'left')
 let {best,direct,weight}=preview72
 let other=weight?direct:best
 rect(404,260,220,22,best===direct?'#21192c':'#3e3050')
 label(best===direct?'No quieter route found':'S  '+(weight?'Short':'Quiet')+' • '+(other.path.length-1)+' steps • '+other.near.length+(other.near.length===1?' foe':' foes'),514,275,11,best===direct?'#bbafc6':gold)
 rect(404,287,220,30,'#19504a');label('ENTER   FOLLOW TRAIL',514,307,13,jade)
 label('‹   PREVIOUS',76,343,12,gold);label('ESC   ROUTE LIST',320,343,12,white);label('NEXT   ›',562,343,12,gold)
}
function showRoutes(){
 preview72=null
 if(!nav?.hidden||!nav.chests||!nav.locks)return
 journeys=[]
 function walk(skipAmber){
 let root=floor(y)*W+floor(x),queue=[root],steps=new Int16Array(W*H).fill(-1)
 steps[root]=0
 for(let p of queue)for(let q of [p-1,p+1,p-W,p+W]){
 if(steps[q]>=0||map[floor(q/W)]?.[q%W]!=='.'||(nav.bars[q]||0)>skipAmber)continue
 steps[q]=steps[p]+1;queue.push(q)
 }
 return steps
 }
 let now=walk(0),after=nextLock()?.id===0?walk(1):now
 for(let [group,name] of [[nav.chests,'Chest'],[nav.locks,'Key'],[nav.hidden,'Eye']]){
 group.forEach((o,i)=>{
 let region=+nav.terrain[floor(o.y)][floor(o.x)],title=name==='Key'?lockNames[i]+' key':name==='Eye'?'Eye '+(i+1):'Chest'
 let p=floor(o.y)*W+floor(o.x)
 journeys.push({o,region,title,both:after!==now&&after[p]<0,key:name==='Chest'?'Chest':name==='Eye'?'Eye':'KeyX',steps:now[p],detail:name==='Chest'?['Life','Mana','Ward','Ankh'][region]+' chest':name==='Eye'?'Veiled eye '+(i+1):title})
 })
 }
 journeys.sort((a,b)=>a.region-b.region)
 mode='routes';until=0;down=false
}
function routeChoice(k){
 let chosen=preview72
 if(preview72){
 if(k==='KeyS')return switch73()
 let id=preview72.id
 if(k==='ArrowLeft'||k==='ArrowUp')return previewRoute(id-1,-1)
 if(k==='ArrowRight'||k==='ArrowDown')return previewRoute(id+1)
 if(/^Digit[1-9]$/.test(k))return previewRoute(+k[5]-1)
 preview72=null
 if(k==='Enter')k='Digit'+(id+1)
 else if(k!=='Tab')return
 }else if(k==='KeyP'||k==='ArrowRight')return previewRoute(max(0,journeys.findIndex(r=>nav.target?.x===r.o.x&&nav.target?.y===r.o.y)))
 if(['Escape','KeyR','Tab'].includes(k)){mode='play';atlas=k!=='Tab';return}
 if(!/^Digit[1-9]$/.test(k))return
 let row=journeys[+k[5]-1]
 if(!row||row.o.open)return
 let {o,title,key}=row
 nav.target={x:o.x,y:o.y,title,key:key==='KeyX'?'RouteKey':key}
 if(chosen?.weight){
 nav.target.weight=chosen.weight
 nav.target.detours=chosen.legs.map((l,i)=>({cells:chosen.path.slice(l.first,l.last+1),keyStop:i<chosen.legs.length-1,id:nav.locks.findIndex(o=>floor(o.y)*W+floor(o.x)===chosen.path[l.last])}))
 }
 seek=false;atlas=false;mode='play';directionCache={}
 if(row.steps<0&&nextLock())notifyPlayer(lockNames[nextLock().id]+' key first   /   '+title+' marked')
 else if(key==='Eye')notifyPlayer('Press G at the eye to open the wall')
 save()
}
function routePage(){
 if(preview72)return pathPage()
 rect(0,0,640,360,'#0d0a19')
 let done=journeys.filter(r=>r.o.open).length
 label('HEAVEN 0'+(n+1)+'   /   '+spheres[n].toUpperCase(),26,24,12,gold,'left')
 label('Routes through '+names[n],25,52,23,white,'left','serif')
 label(done+' / '+journeys.length+' FOUND',610,33,13,jade,'right')
 journeys.forEach((r,i)=>rect(515+i*11,43,8,4,r.o.open?jade:'#493a56'))
 let col=['#72e6a8','#93c3ff','#ffa571','#dfacff']
 for(let [u,s] of [[75,'REGION'],[276,'DESTINATION'],[474,'WALKING ROUTE']])label(s,u,77,11,'#ab9fbf','left')
 journeys.forEach(({region,o,steps,detail,both},i)=>{
 let v=86+i*25,c=col[region],here=+nav.terrain[floor(y)][floor(x)]===region
 let active=nav.target?.x===o.x&&nav.target?.y===o.y
 rect(24,v,592,23,active?'#423146':i%2?'#1b162e':'#221c37')
 rect(24,v,4,23,c)
 label(o.open?'✓':i+1,47,v+16,13,o.open?jade:gold)
 label(lands[region],75,v+16,13,c,'left')
 if(here)circle(227,v+11,3,white)
 label(detail,276,v+16,13,o.open?'#ac9fbc':white,'left')
 label(o.open?'Found':both?'Amber → Azure':steps<0?'Via '+(lockNames[nextLock()?.id]||'next')+' key':steps===0?'Here':steps+' steps',474,v+16,12,o.open?jade:steps<0?gold:white,'left')
 })
 label('1–9  Follow     P  Preview     ← →  Compare routes',320,328,12,white)
 label('R  Map     /     Tab  Resume     /     G  Open an eye on arrival',320,349,11,gold)
}
