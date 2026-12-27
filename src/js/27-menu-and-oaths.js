function menu(){
 if(calendarOpen)return dayMenu()
 if(transfer)return landing()

 sky()
 label('✦    U    /    COURT OF ECHOES    /    PRACTICE    ✦',176,44,10,gold)
 label('SEVEN',176,104,58,white,'center','serif');label('SUNS',176,161,68,gold,'center','serif')
 label('D   /   '+ranks[rank].toUpperCase()+'    •    '+['Gentle','Standard','Severe'][rank],176,186,13,jade)
 label('T  Boss trial'+(slots[3]?'    •    Y  Resume trial':''),176,203,11,gold)
 for(let i=0;i<2;i++){let Y=220+i*43;rect(39,Y,275,37,i===hero?gold:ink);rect(40,Y+1,273,35,i===hero?'#432332':ink)
 label((i?'2   Solar Exile':'1   Min-Hapi Devotee'),52,Y+16,14,i===hero?gold:white,'left')
 label(i?'E  Sunburst    Q  Solar Swarm':'E  Inundation  Q  Seven Hands',52,Y+30,10,jade,'left')}
 rect(320,278,300,55,'#100918ee')
 rect(320,278,300,1,gold)
 for(let i=0;i<2;i++)label(slotText(i),332,296+i*20,12,slots[i]?gold:'#aa9096','left')
 if(slots[2]||volatile){rect(320,252,300,26,ink);label(slots[2]?'B   RESUME EMBEDDED CHECKPOINT':'Tab only • P then X to keep a copy',470,270,12,jade)}
 rect(320,155,300,40,gold);rect(321,156,298,38,'#07313c')
 rect(30,5,292,24,ink);label('N   '+names128[path128].toUpperCase()+'   /   PATHS',176,21,12,c128())
 rect(330,5,280,24,'#d8283a');rect(331,6,278,22,'#1c0a14');label('W   WAR OF THE SIX FACES',470,21,12,'#ff9aa4')
 label('J   TEMPLE OF MIN-HAPI',470,172,14,gold)
 label('PEACEFUL  •  SEVEN OFFERINGS  •  DIALOGUE',470,187,10,jade)
 rect(320,198,300,25,ink);label('G   DAILY PILGRIMAGE',470,215,12,gold)
 rect(320,226,300,25,ink);label('I   IMPORT CHECKPOINT',470,243,12,jade)
 label('ENTER  NEW RUN   •   L  USE CODE',176,321,12,gold)
 label('O   OPTIONS',174,352,12,jade)
 label('/   HOW TO PLAY',463,352,12,gold)
}
function start(i){echo130={ready:true,time:0,count:0,caught:0};sparks=3;ritual=null;guard=false;resetFlow();
 spell=0;mana=reserve();ward=0;relics=vows[1]===2?1:0;focus=1;seeing=false;duel=false;boss=null;n=i;mode='play';hp=lifeLimit();cd=fire=flash=hurt=0;x=6.5;y=7.5;a=-pi/2;shots=[];gate={x:6.5,y:1.5,k:'gate'}
 ashes=[];seek=atlas=false;province();if(n>0&&(done128&(1<<(n-1)))){if(path128)ward=5;else mana+=7}msg=lies[n];timer=3;if(!trial&&!practice)notifyPlayer(world128[realm128(n)]+' • '+stages128[path128][n]+' • Shift T')
}
const wall=(x,y)=>map[floor(y)]?.[floor(x)]!='.'||!!nav?.bars?.[floor(y)*W+floor(x)],dist=m=>hypot(m.x-x,m.y-y)
function clear(m){let d=dist(m);for(let i=.05;i<d;i+=.08)if(wall(x+(m.x-x)*i/d,y+(m.y-y)*i/d))return false;return true}
let ashes=[],clock=0
const vitality=[3,4,5,0,3,4,4,5,7]
function canMend(m,p){
 if(!p||p===m||p.h<=0||p.h>=(p.cap||vitality[p.b])||dist(p)>7||!clear(p))return false
 let u=p.x-m.x,v=p.y-m.y
 if(hypot(u,v)>4)return false
 for(let i=1;i<64;i++)if(wall(m.x+u*i/64,m.y+v*i/64))return false
 return true
}
function silence(m){
 delete m.chant;m.delay=2.1;m.release=.18
}
function mend(m,dt){
 if(!m.chant&&m.delay<=.96&&m.delay>.8){
 let p=mobs.filter(o=>canMend(m,o)).sort((a,b)=>a.h/(a.cap||vitality[a.b])-b.h/(b.cap||vitality[b.b]))[0]
 if(p){
 p.voice??=1+max(0,...mobs.map(o=>o.voice||0))
 m.chant=p.voice;m.delay=.96;tone(300,610,.32)
 }
 }
 if(!m.chant)return false
 let p=mobs.find(o=>o.voice===m.chant)
 if(!canMend(m,p)){silence(m);return true}
 if((m.delay-=dt)<=0){
 p.h=min((p.cap||vitality[p.b]),p.h+2);silence(m);m.delay=3;tone(610,920,.25)
 }
 return true
}
function oathMate(m){
 return m.oath&&mobs.find(o=>o!==m&&o.oath===m.oath)
}
function boundMate(m){
 let o=oathMate(m)
 if(!o)return
 let dx=o.x-m.x,dy=o.y-m.y
 if(hypot(dx,dy)>5)return
 for(let i=1;i<64;i++)if(wall(m.x+dx*i/64,m.y+dy*i/64))return
 return o
}
function crossesBond(m,o,X,Y,U,V){
 let dx=U-X,dy=V-Y,bx=o.x-m.x,by=o.y-m.y,det=dx*by-dy*bx
 if(abs(det)<1e-9)return false
 let u=m.x-X,v=m.y-Y,t=(u*by-v*bx)/det,f=(u*dy-v*dx)/det
 return t>=-1e-8&&t<=1.00000001&&f>0&&f<1
}
function trackPair(){
 let pairs=mobs.filter(o=>o.anchor&&o.oath).sort((a,b)=>a.oath-b.oath)
 if(!pairs.length){notifyPlayer('No pairs remain');return}
 let m=pairs.find(o=>o.oath>(nav.target?.pair||0))||pairs[0]
 nav.target={x:m.x,y:m.y,pair:m.oath,title:'Pair '+m.oath}
 seek=false
 nav.notice='T   Next pair    •    Z   Dash through each link before either falls'
}
// The play screen shows what can be acted on now. Holding Shift lists everything else.
const detail=()=>!!(K.ShiftLeft||K.ShiftRight)
function chainPanel(){
 if(!nav||nav.cuts===undefined||duel)return
 let count=nav.cuts,remaining=mobs.filter(o=>o.anchor&&o.oath).length
 let col=count===3?jade:count+remaining<3?'#ffb691':'#ebbaff'
 if(detail()){rect(534,210,101,20,ink)
 label(remaining?'T PAIRS  '+count+'/3':count===3?'UNBOUND':'CUTS  '+count+'/3',584,224,11,col)}
 if(nav.target?.pair){
 rect(125,68,390,21,ink)
 label(count+remaining<3?'Z   Break a chain for mana and a double stun':'Z   Cut all three chains to block one boss seal',320,82,12,col)
 }
}
function freedomMark(){
 if(!boss.liberty&&!boss.releaseTime)return
 let ready=boss.liberty
 rect(10,113,127,42,ink)
 for(let i=0;i<3;i++){
 let X=38+i*35
 circle(X-5,125,5,jade,false);circle(X+5,125,5,jade,false)
 stroke(X-3,131,X+3,119,gold,2)
 }
 label(ready?'SEAL GUARD':'SEAL BLOCKED',73,148,11,ready?jade:gold)
}
function breakOnDash(X,Y){
 for(let m of mobs){
 if(!m.anchor||!m.oath)continue
 let o=boundMate(m)
 if(o&&crossesBond(m,o,X,Y,x,y)){
 if(nav)nav.cuts=(nav.cuts||0)+1
 sever(m);staggerOath(m)
 mana+=4
 notifyPlayer(nav?.cuts===3?'Unbound   •   Seal guard earned   •   +4 mana':'Chain broken   •   Both stunned   •   +4 mana')
 }
 }
}
function bondCue(){
 if(duel||atlas||rush.wait>0||!nav)return
 let dir=dashAngle()
 for(let m of mobs){
 if(!m.anchor||!m.oath||dist(m)>7.2)continue
 let o=boundMate(m)
 if(!o)continue
 let U=x,V=y
 for(let j=1;j<=24;j++){
 let X=U+.09*cos(dir),Y=V+.09*sin(dir)
 if(!roomForStep(X,Y)||!roomForStep(X,V))break
 if(crossesBond(m,o,U,V,X,Y)){
 rect(241,98,158,21,ink)
 rect(241,118,158,1,jade)
 label('Z   BREAK CHAIN',320,112,13,jade)
 return
 }
 U=X;V=Y
 }
 }
}
function staggerOath(o){
 o.stun=1.6;o.delay=max(1,o.delay);o.shield=0;o.rushing=0
 delete o.lock;delete o.omen;delete o.chant
}
function sever(m){
 let o=oathMate(m)
 if(!o)return
 if(nav?.target?.pair===m.oath){nav.target=null;nav.notice=''}
 delete o.oath;delete m.oath
 staggerOath(o)
 tone(710,170,.26)
}
function oathLinks(c,s,depth){
 for(let m of mobs){
 if(!m.anchor)continue
 let o=boundMate(m)
 if(!o||min(dist(m),dist(o))>11)continue
 let phase=settings[4]?0:clock*3
 for(let j=0;j<=24;j++){
 let f=j/24,u=m.x+(o.x-m.x)*f-x,v=m.y+(o.y-m.y)*f-y,d=u*c+v*s
 if(d<.5)continue
 let X=320+330*(v*c-u*s)/d,Y=180+(65*sin(pi*f)-24)/d,r=min(7,12/d)
 if(!(depth[floor(X)]>d))continue
 circle(X,Y,r+1,ink)
 circle(X,Y,r,j%2?'#de80ff':gold,false)
 if(j%6===0)circle(X,Y,r*.7,cos(phase+j*.2)>0?white:'#c267ff')
 }
 }
}
function hymnThreads(c,s,depth){
 for(let m of mobs)if(m.chant){
 let p=mobs.find(o=>o.voice===m.chant)
 if(!p)continue
 let phase=settings[4]?0:clock*1.4
 for(let i=0;i<=96;i++){
 let f=i/96,u=m.x+(p.x-m.x)*f-x,v=m.y+(p.y-m.y)*f-y,d=u*c+v*s
 if(d<.2)continue
 let X=320+330*(v*c-u*s)/d
 if(!(depth[floor(X)]>d))continue
 let Y=180-(42+65*sin(pi*f))/d,r=min(6,7/d)
 circle(X,Y,r*1.6,'#053a4480')
 circle(X,Y,r,jade)
 if((f*4-phase+10000)%1<.17)circle(X,Y,r*.76,white)
 if(i===96){rect(X-9,Y-2,18,5,white);rect(X-2,Y-9,5,18,white)}
 if(!i){let top=max(70,Y-195/max(1.18,d));rect(X-44,top,88,18,ink);label('MENDING',X,top+12,11,jade);rect(X-42,top+17,84*(1-m.delay/.96),2,jade)}
 }
 }
}
function shatterWard(m){
 if(m.b!==8||!(m.shield>0)||dist(m)>.82||!clear(m))return
 m.shield=0;m.fracture=2;m.delay=max(2.4,m.delay)
 mana+=4;tone(950,160,.32)
 notifyPlayer('Ward broken   +4 mana   •   +1 damage')
}
function giltRing(m,X,Y,H){
 if(m.b!==8||m.ash||!(m.shield>0||m.fracture>0))return
 let intact=m.shield>0,shade=intact?gold:jade
 let r=.47*H,split=intact?0:1-m.fracture/2
 g.save();g.translate(X,Y-H*.05)
 if(!settings[4])g.rotate((intact?1.1-m.shield:split)*.38)
 for(let i=0;i<8;i++){
 g.rotate(pi/4)
 let y=-r*(1+(settings[4]?0:split*.22)),w=.38*r
 if(intact){
 stroke(-w,y,w,y,'#673725',5);stroke(-w,y,w,y,shade,2)
 stroke(-w,y*.94,w,y*.94,'#ffe4a5',1)
 }
 g.save();g.translate(0,y);g.rotate(pi/4)
 let z=max(2,r*.073)
 rect(-z,-z,z*2,z*2,ink);rect(-z*.77,-z*.77,z*1.54,z*1.54,shade)
 if(intact)rect(-z*.4,-z*.4,z*.8,z*.8,white)
 g.restore()
 }
 g.restore()
}
