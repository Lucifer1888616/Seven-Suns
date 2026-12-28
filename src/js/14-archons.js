function court(){
 if(!duel&&!trial&&nav)visits[n]=survey()
 if(!duel)stash=[max(reserve(),mana),relics,spell,trial?7:max(4,sparks),trial?[]:nav?.sites.map(o=>!!o.blessed),trial?0:nav?.fragments||0,0,trial?0:nav?.quills||0,!trial&&nav?.cuts===3,trial||practice?0:nav?.chests?.reduce((bits,o)=>o.open?bits|(1<<o.id):bits,0)||0];start(n);[mana,relics,spell,sparks=4]=stash;duel=true;mode='intro';down=false
 nav=null;W=19;H=15;x=9.5;y=11.5;gate={x:9.5,y:1.5,k:'gate'}
 courtPlan()
 let life=Math.round([16,19,21,20,26,30,40][n]*[2.5,3.75,5][rank])
 boss={chorus:stash[9]||0,liberty:!!stash[8],plumes:stash[7]||0,courtName:courts[n],gift:stash[6]||[1,2,3].find(i=>stash[5]&(1<<i))||0,boons:[...(stash[4]||[])],x:9.5,y:5.5,b:3,k:'b'+n,h:life,max:life,delay:1,hit:0,round:0,shield:0}
 if(allowed130()&&road131[n]){
 let i=road131[n]-1,k=gain131(i)
 if(i===0)mana+=k
 if(i===1)sparks=min(7,sparks+k)
 if(i===2)ward+=k
 }
 guard=!!flock[n]&&!trial;mobs=[boss];record(boss);timer=0
}
const edicts=['MOONFALL','TWIN COINS','THE MIRROR','IRON CROSS','THE WHEEL','SEVEN BELLS','FALSE SUN']
function sealEdge(s,u,v,index=n){
 let dx=u-s.x,dy=v-s.y,r
 switch(index){
 case 0:return Math.sqrt(dx*dx+dy*dy)-1.85
 case 1:dx=abs(dx)-.95;return Math.sqrt(dx*dx+dy*dy)-1.35
 case 2:return (abs(dx-dy)-1.5)*Math.SQRT1_2
 case 3:return min(abs(dx),abs(dy))-.82
 case 4:r=Math.sqrt(dx*dx+dy*dy);return min(r-1.25,abs(r-3.8)-.5)
 case 5:return min(abs(dy)-.88,abs(abs(dy)-3.4)-.45)
 case 6:return min(Math.sqrt(dx*dx+dy*dy)-1.65,(min(abs(dx+dy),abs(dx-dy))-.72)*Math.SQRT1_2)
 }
}
function marked(s,u,v,index=n){return sealEdge(s,u,v,index)<0}
function roomForStep(u,v){
 return !wall(u-.18,v-.18)&&!wall(u+.18,v-.18)&&!wall(u-.18,v+.18)&&!wall(u+.18,v+.18)
}
function enemyRate(){return [.82,1,1.15][rank]*(seeing?.32:1)}
function escapeStep(s){
 const rate=enemyRate(),speed=(rush.silk?.55:1)*(vows[0]===2?3.6:3)
 const paths=[]
 function track(o,delay){
 if(o.deflected)return
 let u=o.u*2.15*rate,v=o.v*2.15*rate,end=delay
 for(;end<1.65;end+=.02)if(wall(o.x+u*(end-delay),o.y+v*(end-delay)))break
 paths.push({x:o.x,y:o.y,u,v,delay,end})
 }
 for(let o of shots)track(o,0)
 if(boss?.weave)for(let o of volley(boss))track(o,boss.delay/rate)
 let best=null,limit=4
 for(let i of [0,1,7,2,6,3,5,4]){
 let angle=a+i*pi/4,c=cos(angle),b=sin(angle)
 for(let d=.08;d<limit;d+=.08){
 let u=x+d*c,v=y+d*b
 if(!roomForStep(u,v)||!roomForStep(u,y+b*(d-.08)))break
 if(sealEdge(s,u,v)<=.25)continue
 if(d/speed*rate>=s.left&&marked(s,x+c*speed*s.left/rate,y+b*speed*s.left/rate))break
 let hit=false,early=false
 for(let t=0;t<=d/speed+.18&&!hit;t+=.02){
 let travel=min(d,t*speed),px=x+c*travel,py=y+b*travel
 for(let o of paths){
 if(t<o.delay||t>=o.end)continue
 let dx=px-o.x-o.u*(t-o.delay),dy=py-o.y-o.v*(t-o.delay)
 if(dx*dx+dy*dy<.32*.32){hit=true;early=t*speed<=d;break}
 }
 }
 if(early)break
 if(hit)continue
 best={u,v,i,key:['W','W+D','D','S+D','S','S+A','A','W+A'][i]}
 limit=d;break
 }
 }
 return best
}
function compass(step){
 let X=154,Y=68
 g.save();g.translate(X,Y)
 circle(0,0,29,ink);circle(0,0,27,gold,false)
 for(let i=0;i<8;i++){
 if(step&&step.i===i){
 g.beginPath();g.moveTo(0,-25);g.lineTo(7,-13);g.lineTo(0,-16);g.lineTo(-7,-13);g.closePath()
 g.fillStyle=jade;g.fill()
 }else circle(0,-21,1.6,'#ac8961')
 g.rotate(pi/4)
 }
 label(step?step.key:'!',0,4,12,step?white:'#ff996e')
 g.restore()
}
function lostFeather(X,Y,H){
 let phase=settings[4]?0:clock*2
 g.save();g.translate(X,Y+sin(phase)*H*.08);g.scale(H/64,H/64)
 for(let i=4;i>0;i--)circle(0,0,10*i,'#48ffc811')
 circle(0,0,27,'#ffcf7588',false)
 for(let i=0;i<8;i++){
 let b=i*pi/4+phase*.35
 circle(27*cos(b),27*sin(b),i%2?1:2,i%2?jade:gold)
 }
 g.rotate(.46+.1*sin(phase))
 for(let i=0;i<19;i++){
 let w=Math.round(10*Math.sqrt(1-((i-9)/10)**2)),v=16-i*2
 for(let sign of [-1,1]){
 if(sign===1&&i===7||sign===-1&&i===12)continue
 let end=sign*w
 stroke(0,v,end,v-6,'#102235',4)
 stroke(0,v,end,v-6,sign===1?'#32cbab':'#a2ffdb',2)
 rect(end-1,v-7,2,2,gold)
 }
 }
 stroke(0,29,0,-25,'#7e401f',4);stroke(0,29,0,-25,gold,2)
 circle(0,18,4,gold);circle(0,18,2,ink)
 g.restore()
}
function plumeBar(m){
 if(!m.plumes)return
 let v=m.seal?110:83
 rect(216,v-13,208,26,ink)
 rect(216,v+12,208,1,'#46746c')
 for(let i=0;i<3;i++){
 let lit=i<m.plumes,c=lit?jade:'#565368'
 g.save();g.translate(233+17*i,v);g.rotate(.52)
 if(lit&&!settings[4]&&!settings[6])g.translate(0,sin(t*4+i)*1.2)
 for(let j=0;j<6;j++){
 let w=j===0?2:j===5?3:4
 stroke(0,5-j*2,-w,2-j*2,c,1.6)
 if(j!==2)stroke(0,5-j*2,w,2-j*2,lit?'#46bfac':c,1.6)
 }
 stroke(0,9,0,-10,lit?gold:c,1.5)
 g.restore()
 }
 label('+1 DAMAGE  /  '+m.plumes+' HIT'+(m.plumes===1?'':'S'),351,v+4,12,jade)
}
function decree(m,dt){
 if(m.releaseTime)m.releaseTime=max(0,m.releaseTime-dt)
 if(m.h>m.max/2)return
 if(!m.seal){
 if((m.rest=(m.rest||0)-dt)>0)return
 m.seal={x,y,left:2.6};tone(230,110,.42)
 }
 let s=m.seal
 if((s.left-=dt)<=0){
 if(marked(s,x,y)&&m.liberty){m.liberty=false;m.releaseTime=2;tone(330,990,.44)}
 else if(marked(s,x,y)){shots.push({x,y,u:0,v:0,col:gold});tone(130,60,.23)}
 else{m.plumes=3;tone(550,1100,.35)}
 m.seal=null;m.rest=5
 }
}
function forecast(){
 freedomMark()
 plumeBar(boss)
 let s=boss.seal
 if(!s)return
 let danger=marked(s,x,y),c=danger?'#ff996e':jade
 let step=danger&&escapeStep(s)
 if(danger)compass(step)
 g.save();if(n===6){g.translate(-146,74);g.scale(.81,1)}
 rect(188,70,264,27,ink)
 label(edicts[n]+'  /  '+(danger?step?'MOVE '+step.key:'DANGER':'CLEAR')+'  '+s.left.toFixed(1)+'s',320,86,12,c)
 rect(195,91,250,3,'#46364a');rect(195,91,250*s.left/2.6,3,c);g.restore()
}
function dark93(m){return n===6&&m===boss&&m.h<=m.max/2}
function roar93(m){return dark93(m)&&m.weave?.low&&m.round%3===0&&!m.weave.broken93&&m.delay>0}
function crown93(m,X,Y,H){
 if(!dark93(m))return
 let r=H*.38,v=Y-H*.16,lit=roar93(m)
 g.save()
 for(let j=0;j<7;j++){
 let b=pi*(.12+.76*j/6),u=X+r*cos(b),w=v-r*.69*sin(b)
 let size=lit?10:7
 circle(u,w,size+2,ink);circle(u,w,size,lit?jade:gold)
 circle(u,w,size-1.5,ink)
 if(lit){g.save();g.translate(u,w);g.rotate(pi/4);rect(-3,-3,6,6,jade);g.restore()}
 else circle(u,w,2,'#ff70d1')
 }
 g.restore()
}
// Archons walk their courts on a course of their own, and stand still to cast.
const pace142=[1.6,1.5,1.7,1.3,2.1,1.5,1.5]
const bulk142=()=>n===6?2.4:1.5
function fits142(u,v){
 return [[0,0],[-.45,-.45],[.45,-.45],[-.45,.45],[.45,.45]].every(([i,j])=>!wall(u+i,v+j))
}
function roam142(m,dt){
 m.moving=false
 if(m.weave||m.release>0)return
 if((m.rest142=(m.rest142||0)-dt)>0)return
 if(!m.goal142){
 let roll=randomFor(14200+(m.moves142=(m.moves142||0)+1))
 for(let k=0;k<40&&!m.goal142;k++){
 let u=2.5+roll(15),v=2.5+roll(8),far=hypot(u-m.x,v-m.y)
 if(far<3||far>9)continue
 let open=true
 for(let j=.25;j<=far&&open;j+=.25)open=fits142(m.x+(u-m.x)*j/far,m.y+(v-m.y)*j/far)
 if(open)m.goal142={x:u,y:v}
 }
 if(!m.goal142)return
 }
 let u=m.goal142.x-m.x,v=m.goal142.y-m.y,far=hypot(u,v),step=min(far,pace142[n]*dt*(m.h<=m.max/2?1.3:1))
 let X=m.x+u/(far||1)*step,Y=m.y+v/(far||1)*step
 // Never walk onto the pilgrim: choose another course instead.
 if(far<.05||!fits142(X,Y)||hypot(X-x,Y-y)<bulk142()&&hypot(X-x,Y-y)<dist(m)){delete m.goal142;m.rest142=.2;return}
 m.walk=(m.walk||0)+step*8;m.x=X;m.y=Y;m.moving=true
}
function attack(m,dt){
 decree(m,dt)
 roam142(m,dt)
 m.shield=Math.max(0,m.shield-dt)
 m.delay-=dt
 if(m.delay<=.56&&!m.weave){
 m.weave={angle:Math.atan2(y-m.y,x-m.x),low:m.h<=m.max/2}
 if(roar93(m))tone(130,50,.48,.1);else tone(510,730,.09)
 }
 if(m.delay>0)return
 let low=m.weave.low,j=m.round
 shots.push(...volley(m))
 m.weave=null;m.round++;m.release=.27
 if(n===2){let to=[12.5,6.5,9.5][j%3];if(fits142(to,m.y)){m.x=to;delete m.goal142}}
 if(n===3)m.shield=.88
 m.delay=[1.5,1.6,1.55,2.6,1.12,1.55,1.18][n]*(low?.77:1)
}
const sentinels=['Ash Vicar','Brass Magister','Glass Witness','Cinder Prior','Hollow Regent','Choir Master','Eclipse Warden']
function keepHall(m,dt){
 if(dist(m)>9||!clear(m)){m.weave=null;m.delay=max(1,m.delay);return}
 m.delay-=dt
 if(m.delay<=.85&&!m.weave){
 m.weave={angle:Math.atan2(y-m.y,x-m.x),low:m.h<=m.cap/2}
 tone(340,580,.13)
 }
 if(m.delay<=0){
 shots.push(...volley(m).filter(o=>!wall(o.x,o.y)))
 m.round++;m.weave=null;m.delay=m.h<=m.cap/2?1.9:2.4;m.release=.27
 }
}
const keeperRows=[1,0,4,3,5,6,7]
const vestments=new Map()
function vestment(i,frame,phase,dir=0){
 let key=dir*2048+i*256+frame*8+phase
 if(vestments.has(key))return vestments.get(key)
 let canvas=document.createElement('canvas');canvas.width=canvas.height=160
 let p=canvas.getContext('2d'),col=colors[i],wave=sin(phase*pi/4),rise=wave*4
 let bronze='#a15c2c',dark='#110d21',lit='#fff1b8'
 function shape(d,fill,edge=dark,w=1.6){
 let path=new Path2D(d);p.fillStyle=fill;p.fill(path);p.lineWidth=w;p.strokeStyle=edge;p.stroke(path)
 }
 function jewel(u,v,r,c){
 p.beginPath();p.arc(u,v,r,0,pi*2);p.fillStyle=c;p.fill();p.lineWidth=1.4;p.strokeStyle=gold;p.stroke()
 }
 p.translate(80,0)
 if(frame<13)for(let side of [-1,1]){
 p.save();p.scale(side,1);p.translate(0,rise)
 if(i===0){
 for(let j=0;j<5;j++){
 p.save();p.translate(36,58+j*8);p.rotate(j*.17+wave*.05)
 shape('M0 4 Q19 0 39 -37 Q39 -6 19 9 L3 14Z',j%2?'#226399':'#4386ac',dark)
 shape('M9 5 L36 -28 L19 4Z',col,'#91bada',1);p.restore()
 }
 }else if(i===1){
 shape('M26 52 L64 22 L77 27 L67 34 L36 63Z',bronze,gold)
 shape('M67 30 L54 72 H79Z',dark,gold,1)
 shape('M53 70 Q67 94 79 70Z',bronze,gold);jewel(67,63,5,col)
 }else if(i===2){
 for(let j=0;j<3;j++){
 p.save();p.translate(55+j*8,25+j*31+(j%2?rise:-rise))
 shape('M0 -17 L9 0 L0 17 L-9 0Z','#205b52',col)
 shape('M-8 0 Q0 -10 8 0 Q0 10 -8 0',lit);jewel(0,0,3,dark);p.restore()
 }
 }else if(i===3){
 for(let j=0;j<4;j++){
 p.save();p.translate(30+j*11,46+j*9);p.scale(1,1+.13*sin(j+phase*pi/4))
 shape('M-10 3 Q-14 -8 4 -35 Q-1 -21 7 -16 Q17 -2 0 8Z','#d83720',bronze)
 shape('M-5 0 L2 -19 L5 0Z',gold,lit,1);p.restore()
 }
 }else if(i===4){
 shape('M22 57 L50 11 L53 51 L74 30 L68 105 L50 132 L43 78Z','#173245',gold)
 shape('M60 63 L68 48 L63 101 L55 114Z',col,bronze)
 jewel(53,60,6,dark)
 }else if(i===5){
 for(let j=0;j<3;j++){
 p.save();p.translate(39+j*14,22+j*16);p.rotate(wave*.15)
 shape('M-2 0 H2 V53 H-2Z',bronze)
 shape('M-10 53 Q-6 49 -6 41 Q0 29 6 41 Q6 49 10 53Z','#62378b',gold)
 jewel(0,56,3,col);p.restore()
 }
 }else{
 shape('M18 64 Q43 4 76 6 Q53 45 76 121 L60 107 L58 139 L39 114Z','#2b1838',bronze)
 for(let j=0;j<6;j++)jewel(57+8*cos(j),29+j*15,2,col)
 }
 p.restore()
 }
 if(dir&&frame<13)p.drawImage(spun82(keeperRows[i],frame,dir),-80,0)
 else p.drawImage(I.courtfolk,frame*160,keeperRows[i]*160,160,160,-80,0,160,160)
 if(frame<13){
 p.translate(0,10+rise*.4)
 if(i===0){jewel(0,2,9,col);p.fillStyle=dark;p.beginPath();p.arc(4,-1,7,0,pi*2);p.fill()}
 else if(i===6){jewel(0,4,11,dark);p.beginPath();p.ellipse(0,4,23,4,-.32,0,pi*2);p.strokeStyle=gold;p.stroke()}
 else{shape('M-17 3 L-7 10 L0 -8 L7 10 L17 3 L11 18 L0 22 L-11 18Z',bronze,gold);jewel(0,12,5,col)}
 }
 if(vestments.size>220)vestments.delete(vestments.keys().next().value)
 vestments.set(key,canvas);return canvas
}
function aureole(m,X,Y,H){
 let r=H*.42,v=Y-H*.13,col=colors[n]
 g.save();g.translate(X,v)
 g.lineWidth=2
 circle(0,0,r,ink,false);circle(0,0,r*1.07,col,false)
 if(!settings[4])g.rotate(clock*.36)
 for(let j=0;j<14;j++){
 g.rotate(pi/7)
 stroke(0,-r*.95,0,-r*(j%2?1.12:1.29),gold,2)
 circle(0,-r,3,ink);circle(0,-r,2,m.weave?white:col)
 }
 g.restore()
}
function volley(m,index=n){
 let paths=[],b=m.weave.angle,low=m.weave.low,j=m.round
 function bolt(angle,speed,offset=0){
 paths.push({x:m.x+offset,y:m.y,u:cos(angle)*speed,v:sin(angle)*speed,col:colors[index]})}
 function fan(count,gap,speed){for(let i=0;i<count;i++)bolt(b+(i-(count-1)/2)*gap,speed)}
 function wheel(count){for(let i=0;i<count;i++)bolt(j*.39+i*2*pi/count,.87)}

 switch(index){
 case 0:fan(low?5:3,.24,1);break
 case 1:fan(3,.3,.67);fan(2,.29,1.64);break
 case 2:fan(3,.18,1.24);break
 case 3:fan(low?7:5,.21,1.2);break
 case 4:wheel(low?18:13);break
 case 5:for(let i=-3;i<=3;i++)bolt(b+i*.08,1.44-abs(i)*.19,i*.33);break
 case 6:if(low&&!m.weave.broken93)wheel(14);fan(j%2?4:3,.2,j%2?1.4:.96);break
 }
 return paths
}
function threads(draw){
 let caster=duel?boss:mobs.find(o=>o.sentry)
 if(!mobs.length||!caster?.weave)return
 for(let o of volley(caster)){
 let len=hypot(o.u,o.v),du=o.u/len,dv=o.v/len
 for(let i=1;i<500;i++){
 let u=o.x+du*i*.05,v=o.y+dv*i*.05
 if(wall(u,v))break
 if(i%4===0)draw(u,v,(i/4+floor(caster.delay*16))%4===0)
 }
 }
}
function floorThreads(c,s,depth){
 threads((u,v,bright)=>{
 let dx=u-x,dy=v-y,d=dx*c+dy*s
 if(d<1.22)return
 let X=320+330*(dy*c-dx*s)/d
 if(!(depth[floor(X)]>d))return
 let Y=180+180/d,r=min(6,9/d)
 circle(X,Y,r+1,'#481023bf')
 circle(X,Y,r,bright?'#fffbce':'#ff674c')
 })
}
function chooseShard(i){
 if(!(stash[5]&(1<<i)))return
 stash[6]=boss.gift=i
 tone(330,330+i*165,.2)
}
function shatter(m){
 let i=m.gift
 if(!i||m.spent||m.h<=0||m.h>m.max/2)return
 m.spent=true
 if(i===1)hp=min(lifeLimit(),hp+35)
 if(i===2){mana+=18;cd=0}
 if(i===3){shots=[];ward=max(ward,4)}
 notifyPlayer(diadem[i]+' shard   /   '+shardText[i])
 tone(440,1320,.6)
}
const shardText=['','Heal 35 life','Gain 18 mana','Clear shots + 4s ward']
function intro(){
 sky();rect(0,0,640,336,'#0b0919fa')
 let col=colors[n]
 if(boss.gift){
 rect(0,0,640,65,ink)
 label('THE BROKEN DIADEM    /    Choose one gift for phase II',320,15,11,gold)
 for(let i=1;i<=3;i++){
 let u=320+(i-2)*205,on=boss.gift===i,c=gems[i]
 rect(u-98,22,196,40,on?c:'#252036')
 label(i+'   '+diadem[i].toUpperCase(),u,38,13,on?ink:c)
 label(stash[5]&(1<<i)?shardText[i]:'Missing shard',u,54,11,on?ink:white)
 }
 }else for(let i=0;i<7;i++)circle(224+i*32,33,5,i<=n?col:'#413452')
 for(let r=98;r<149;r+=14)circle(145,180,r,col+'55',false)
 g.drawImage(I.courtfolk,160*floor(t*6%8),160*(8+n),160,160,25,60+sin(t*2)*3,240,240)
 label('HEAVEN 0'+(n+1)+'   /   '+spheres[n].toUpperCase()+'   /   '+powers[n].toUpperCase(),450,90,13,col)
 label(rulers[n].toUpperCase(),450,131,24,white,'center','serif')
 label(stages128[path128][n].toUpperCase(),450,151,10,c128())
 reflections[n].forEach((line,i)=>label(line,450,171+i*19,12))
 label(tips[n],450,251,11,col)
 label('ENTER   /   FACE THE RULER',450,284,14,gold);boonPanel(true)
 label(courts[n].toUpperCase()+(boss.plumes?'    ✦    '+boss.plumes+' / 3 FEATHERS    ✦    TAB MAP':'    ✦    TAB   /   ARENA MAP'),320,351,11)
}

