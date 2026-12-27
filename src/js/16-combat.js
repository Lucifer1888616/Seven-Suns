const recovery=2.4
let rush={},burst=null,echo=0,evades=0
function resetFlow(){corona=null;inundation=null;triad=null;impacts=[];rush={left:0,wait:0,dx:0,dy:0,used:false};burst=null;echo=0}
function tone(low,high,duration,volume=.045){
 if(muted||!music||!settings[3])return
 let o=music.createOscillator(),v=music.createGain(),now=music.currentTime
 o.type='triangle';o.frequency.setValueAtTime(low,now);o.frequency.exponentialRampToValueAtTime(high,now+duration)
 v.gain.setValueAtTime(volume*settings[3]/7,now);v.gain.exponentialRampToValueAtTime(.0001,now+duration)
 o.connect(v);v.connect(music.destination);o.start();o.stop(now+duration)
}
function dashAngle(){
 let f=(K.KeyW||K.ArrowUp||0)-(K.KeyS||K.ArrowDown||0),r=(K.KeyD||0)-(K.KeyA||0)
 return a+Math.atan2(r,f)
}
function dash(){
 if(mode!='play'||guide||ledger||atlas||rush.wait>0)return
 let dir=dashAngle()
 for(let m of mobs)if(m.rite&&m.rite.left<=.65&&edge79(m.rite,x,y)<=0&&clear(m))m.rite.counter=true
 rush={left:.18,wait:recovery,dx:cos(dir),dy:sin(dir),used:false}
 tone(660,105,.28)
}
function parry(){
 if(rush.used||ward)return
 rush.used=true;echo=.85;mana+=3;kindle();evades++;tone(440,1320,.38,.11)
}
function stroke(x1,y1,x2,y2,c,w=1){
 g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.strokeStyle=c;g.lineWidth=w;g.stroke();g.lineWidth=1
}
let impacts=[]
let triad=null
const closingNotes=['+12 LIFE','+3 DAMAGE','+4 MANA']
function weaveSpell(m){
 if(m.shield>0)return 0
 if(!triad||triad.done)triad={bits:0,left:4}
 let bit=1<<spell
 if(triad.bits&bit)return 0
 triad.bits|=bit
 if(triad.bits!==7)return 0
 echo130.ready=true;triad.done=true;triad.last=spell;triad.left=1.3
 if(path128){shots=shots.filter(o=>dist(o)>3);notifyPlayer('Interdependence • Nearby shots dissolve')}
 else{sparks=min(7,sparks+1);notifyPlayer('The Many • One spark restored')}
 if(spell===0)hp=min(lifeLimit(),hp+12)
 if(spell===2)mana+=4
 tone(330,990,.38)
 return spell===1?3:0
}
function triadMeter(){
 g.save();g.translate(-469,-37)
 if(!triad){g.restore();return}
 let {bits,left,done,last}=triad
 rect(483,216,147,56,ink)
 label(done?'TRIAD  '+closingNotes[last]:'TRIAD    '+left.toFixed(1)+'s',556,230,11,done?hues[last]:white)
 for(let j=0;j<3;j++){
 let u=510+j*46,lit=bits>>j&1
 circle(u,246,10,hues[j],!!lit);label(j+1,u,250,12,lit?ink:white)
 }
 rect(489,260,135,3,'#48334b')
 rect(489,260,135*left/(done?1.3:4),3,done?gold:jade);g.restore()
}
function ringing90(m){
 return m.b===10&&m.echo81&&m.delay>0&&!(m.shield>0)&&clear(m)
}
function hush90(m){
 m.echo81=false;delete m.lock;m.release=0;m.delay=2.6;m.stun=1.1
 m.hush90=.52
 let count=shots.length
 shots=shots.filter(o=>{
 let dx=o.x-m.x,dy=o.y-m.y,d=hypot(dx,dy)
 if(d>2.8)return true
 for(let r=.05;r<d;r+=.05)if(wall(m.x+dx*r/d,m.y+dy*r/d))return true
 return false
 })
 count-=shots.length
 mana+=min(4,count)
 tone(980,275,.35,.05)
 notifyPlayer('Bell silenced   /   '+count+' cleared   +'+min(4,count)+' mana')
}
function bell90(m,X,Y,H){
 if(m.b!==10)return
 if(m.hush90>0&&!settings[4]&&!settings[6]){
 g.save();g.globalAlpha=m.hush90/.52
 for(let i=0;i<3;i++){
 g.beginPath();g.ellipse(X,Y,H*(.25+i*.12+1-m.hush90/.52),H*.19,i*.38-.38,0,2*pi)
 g.strokeStyle=i===1?white:jade;g.lineWidth=2;g.stroke()
 }
 g.restore()
 }else if(!m.ash&&ringing90(m)){
 g.save();g.translate(X,max(111,Y-H*.48))
 circle(0,0,11,ink);g.strokeStyle=jade;g.lineWidth=2;g.beginPath()
 g.arc(0,0,10,-pi/2,2*pi*m.delay/.65-pi/2);g.stroke()
 label('1',0,4,12,white);g.restore()
 }
}
function bloom97(m){
 return m.b===11&&nav&&!duel&&m.delay>0&&m.delay<=.78&&!(m.stun>0||m.shield>0)&&dist(m)<=8.8&&clear(m)
}
function shelter97(m){
 m.delay=3.1;m.stun=.85;delete m.lock
 nav.grove97={x,y,left:4,caught:0}
 tone(392,784,.45)
 notifyPlayer('Briar ward   /   Stay inside to catch bolts')
}
function within97(o){
 let q=nav?.grove97
 if(!q||hypot(o.x-q.x,o.y-q.y)>1.9)return false
 for(let j=1;j<20;j++)if(wall(q.x+(o.x-q.x)*j/20,q.y+(o.y-q.y)*j/20))return false
 return true
}
function garden97(c,s,depth){
 let q=nav?.grove97
 if(!q)return
 for(let i=0;i<120;i++){
 let a=i*pi/60,u=q.x+1.9*cos(a),v=q.y+1.9*sin(a)
 let d=(u-x)*c+(v-y)*s
 if(d<.64||wall(u,v))continue
 let X=320+330*((v-y)*c-(u-x)*s)/d
 if(!(depth[floor(X)]>d)||!within97({x:q.x+.995*(u-q.x),y:q.y+.995*(v-q.y)}))continue
 let Y=180+(180+eyeLift-levelAt(u,v))/d,h=(settings[4]?0:sin(clock*3+a*5))*6
 circle(X,Y,8/d,'#4fffc748');circle(X,Y,3/d,jade)
 if(i%6===0){
 let z=Y-(34+h)/d
 stroke(X,Y,X,z,jade,2)
 for(let j=-1;j<=1;j++)circle(X+j*6/d,z+abs(j)*4/d,5/d,j?gold:white)
 if(!settings[4])circle(X,z-(clock*30+i*2)%35/d,2,jade)
 }
 }
}
function strikeSpell(m,power){
 if(spell===1&&power>0&&bloom97(m))shelter97(m)
 if(spell===0&&roar93(m)&&!m.shield&&power>0){
 m.weave.broken93=true;mana+=3;tone(330,1200,.26)
 notifyPlayer('Crown broken   /   +3 mana')
 }
 if(spell===0&&power>0&&ringing90(m))hush90(m)
 let hpBefore=m.h,blessed=m===boss&&m.plumes>0&&!(m.shield>0)
 if(blessed){m.plumes--;power++;tone(740,990,.12)}
 damage(m,power)
 let amount=hpBefore-max(0,m.h)
 impacts=impacts.filter(e=>e.mob!==m)
 impacts.push({mob:m,blessed,kind:spell,amount,age:0,x:m.x,y:m.y})
}
function drawImpacts(c,s,depth){
 for(let e of impacts){
 let u=e.x-x,v=e.y-y,d=u*c+v*s,X=320+330*(v*c-u*s)/d
 if(d<.1||X<0||X>=640||depth[floor(X)]<=d)continue
 let p=e.age/.54,C=e.blessed?jade:e.amount?hues[e.kind]:gold,r=min(65,138/d),Y=180
 let h=max(101,Y-r-14-(settings[4]?0:p*13))
 g.save();g.translate(X,Y)
 if(!settings[6]&&!settings[4]&&p<.72){
 g.globalAlpha=1-p/.72
 if(!e.amount){
 for(let i=0;i<8;i++){g.rotate(pi/4);stroke(-r*.4,-r,r*.4,-r,gold,3)}
 }else if(e.kind===0){
 for(let j=0;j<3;j++){
 g.beginPath();g.ellipse(0,r*(.55-1.2*p+j*.24),r*(.35+p),r*.15,0,0,2*pi)
 g.strokeStyle=j===1?white:C;g.lineWidth=1.6;g.stroke()
 }
 }else if(e.kind===1){
 for(let j=0;j<18;j++){
 let b=j*2.4,l=r*(.5+p*1.5)*(1+.2*sin(j))
 let U=cos(b)*l,V=sin(b)*l-r*p*.7
 stroke(U,V,U*.84,V+9,C,3);rect(U-1,V-2,3,3,gold)
 }
 }else{
 for(let j=0;j<7;j++){
 g.rotate(2*pi/7);let L=r*(1.45-p)
 stroke(-6,-L,0,-L+12,C,2);stroke(6,-L,0,-L+12,white,2)
 }
 }
 }
 g.restore()
 let text=!e.amount?'WARD':e.mob.h<=0?'FALLEN':(e.blessed?'✦ ':'')+'−'+e.amount
 let w=text.length*8+12
 rect(X-w/2,h-13,w,18,ink);rect(X-w/2,h+4,w,2,C)
 label(text,X,h,13,C)
 }
}
function drawCast(u,v){
 if(settings[6]||settings[4])return
 if(!burst)return
 let {kind,age,hit,blocked}=burst,p=age/[.16,.32,.44,.29,.45][kind],c=blocked?gold:hues[kind]
 if(p>=1)return
 g.save();g.globalAlpha=1-p
 if(kind===3){
 for(let j=-2;j<=2;j++)stroke(u+j*15*(1-p),v,320+j*3,180,j?c:white,3)
 for(let j=0;j<3;j++){let r=8+25*p+j*6;stroke(320-r,180,320,180-r,c,2);stroke(320,180-r,320+r,180,c,2);stroke(320+r,180,320,180+r,c,2);stroke(320,180+r,320-r,180,c,2)}
 }else if(kind===4){
 for(let j=0;j<16;j++){let l=(p+j/16)%1;circle(320+sin(l*7+j*pi)*22*sin(l*pi),180+(v-180)*l,2+l*3,j%2?c:white)}
 }else if(kind===0){
 for(let s of [-1,1]){
 let X=u,Y=v
 for(let i=1;i<=14;i++){
 let k=i/14,U=u+(320-u)*k+s*12*sin(k*pi)*sin(k*9-p*7),V=v+(180-v)*k
 stroke(X,Y,U,V,c+'44',6);stroke(X,Y,U,V,c,2);X=U;Y=V}}
 }else if(kind===1){
 let r=8+34*p
 for(let i=0;i<26;i++){
 let b=i*2.4,l=r*(.55+.45*sin(i*7))
 stroke(320+l*cos(b),180+l*sin(b),320+(l+9)*cos(b),180+(l+9)*sin(b),i%2?gold:c,2+i%3)}
 circle(320,180,r,c,false);circle(320,180,r*.7,gold,false)
 }else{
 let r=10+19*sin(pi*p)
 circle(320,180,r*.78,'#1d073b99')
 for(let j=0;j<3;j++){
 g.beginPath();g.ellipse(320,180,r*1.4,r*.46,p*4+j*pi/3,0,2*pi);g.strokeStyle=j?c:white;g.stroke()}
 for(let i=0;i<9;i++){
 let b=pi*2*i/9+p,r2=78*(1-p)
 stroke(320+r2*cos(b),180+r2*sin(b),320+r2*.79*cos(b),180+r2*.79*sin(b),c,2)}
 }
 if(p<.38){stroke(u,v,320,180,c+'55',11);stroke(u,v,320,180,white,2)}
 if(hit)for(let s of [-1,1])for(let h of [-1,1])stroke(320+s*9,180+h*9,320+s*15,180+h*15,blocked?gold:white,2)
 g.restore()
}
function weaveWeb(X,Y,r,corner=false){
 g.save();g.translate(X,Y)
 let count=corner?6:10,step=(corner?pi/2:2*pi)/count
 for(let j=0;j<=count;j++){
 let b=j*step,u=cos(b)*r,v=sin(b)*r
 stroke(0,0,u,v,'#befaffba',1.4)
 if(!j)continue
 for(let k=1;k<=4;k++){
 let s=k/4
 g.beginPath();g.moveTo(u*s,v*s)
 g.quadraticCurveTo(cos(b-step/2)*r*s*.76,sin(b-step/2)*r*s*.76,cos(b-step)*r*s,sin(b-step)*r*s)
 g.strokeStyle='#8fe7ffcc';g.stroke()
 }
 }
 g.restore()
}
const omenRadius=1.45
function foretell(m,dt){
 if(m.b!==7||m.wheel)return false
 if(!m.omen){
 if(m.delay>.95)return false
 m.omen={x,y,left:1.65};tone(380,190,.4)
 }
 let o=m.omen
 o.left-=dt
 m.delay=max(.01,o.left*.32)
 if(o.left<=0){
 if(dist(o)<omenRadius&&clear(m))shots.push({x,y,u:0,v:0,col:'#cb84ff'})
 delete m.omen;m.wheel=true;m.delay=2.4;m.release=.27
 tone(190,95,.18)
 }
 return true
}
function oracleRings(c,s,depth){
 for(let m of mobs)if(m.omen){
 let o=m.omen,col=dist(o)<omenRadius?'#ee8cff':jade
 let last=null
 for(let j=0;j<=96;j++){
 let angle=j*pi/48,u=o.x+omenRadius*cos(angle)-x,v=o.y+omenRadius*sin(angle)-y,d=u*c+v*s
 let X=320+330*(v*c-u*s)/d,Y=180+180/d
 if(d<1||depth[floor(X)]<d||X<0||X>=640){last=null;continue}
 if(last){stroke(...last,X,Y,'#371044',5);stroke(...last,X,Y,col,2)}
 if(j%8===0)circle(X,Y,3,white)
 last=[X,Y]
 }
 }
}
const rites79=['Briar snare','Glass fault','Cinder tide','Dusk cross']
const calls79=['LEAVE THE ROOTS','STEP SIDEWAYS','RETREAT OUTSIDE','MOVE DIAGONALLY']
function edge79(o,u,v){
 let dx=u-o.x,dy=v-o.y
 if(abs(dx)>3.5||abs(dy)>3.5)return 5
 if(o.id===0)return Math.sqrt(dx*dx+dy*dy)-1.8
 if(o.id===1)return max(abs(dx*o.s-dy*o.c)-.69,abs(dx*o.c+dy*o.s)-3)
 if(o.id===2)return abs(Math.sqrt(dx*dx+dy*dy)-1.42)-.68
 return max(min(abs(dx),abs(dy))-.53,max(abs(dx),abs(dy))-2.75)
}
function cast79(m,dt){
 if(m.rite){
 let o=m.rite
 if((o.left-=dt)<=0){
 if(o.counter&&edge79(o,x,y)>0&&clear(m)){
 m.open80=2;m.shield=0;tone(580,1160,.35)
 }
 if(edge79(o,x,y)<=0&&clear(m))shots.push({x,y,u:0,v:0,col:jewelTones[o.id]})
 m.release=.27;m.delay=m.open80?2.25:1.25;delete m.rite;tone(240,88,.24)
 }
 return true
 }
 m.charge=max(0,m.charge-dt)
 if(m.charge||m.omen||m.chant||m.lock!==undefined||mobs.some(b=>b.rite||b.omen))return false
 let angle=Math.atan2(y-m.y,x-m.x),c=cos(angle),s=sin(angle),r=m.region===2?1.4:0
 m.rite={id:m.region,x:x-r*c,y:y-r*s,c,s,left:2}
 m.charge=6.5;m.moving=false;tone(240,630,.48)
 return true
}
function ritePanel(){
 let m=mobs.find(o=>o.rite)
 if(!m){
 let target=mobs.find(o=>o.open80>0&&clear(o))
 if(target){
 rect(169,120,302,30,ink)
 label(rites79[target.region].toUpperCase()+'   /   +2 NEXT HIT   '+target.open80.toFixed(1)+'s',320,137,12,gold)
 rect(174,143,292*target.open80/2,3,gold)
 }
 return
 }
 let o=m.rite,safe=edge79(o,x,y)>0||!clear(m),c=safe?jade:jewelTones[o.id]
 rect(155,120,330,30,ink)
 label(rites79[o.id].toUpperCase()+'   /   '+(safe?'CLEAR':calls79[o.id])+'   '+o.left.toFixed(1)+'s',320,137,12,c)
 rect(161,143,318,3,'#362340')
 rect(161,143,318*o.left/2,3,c)
 rect(264,141,2,7,white)
 let ready=o.left<=.65&&!safe&&rush.wait<=0
 let hint=o.counter?(safe?'HOLD CLEAR FOR +2':'GET CLEAR FOR +2'):safe?'OUTSIDE THE RITE':rush.wait>o.left?'DASH RECHARGING':ready?'Z   DASH OUT NOW':'DASH OUT IN FINAL 0.65s'
 rect(221,150,198,19,ready?'#694016':ink)
 label(hint,320,163,11,ready?white:gold)
}
function crest79(m,X,Y,H){
 let c=m.open80>0?gold:jewelTones[m.region],r=H*.39
 if(m.open80>0){
 for(let side of [-1,1]){
 let u=X+side*r
 stroke(u+side*12,Y-11,u,Y,gold,3)
 stroke(u+side*12,Y+11,u,Y,gold,3)
 }
 }
 g.save();g.translate(X,Y-H*.08)
 if(!settings[4])g.rotate(clock*.48)
 circle(0,0,r,c+'33');circle(0,0,r,c,false)
 for(let j=0;j<12;j++){
 g.rotate(pi/6)
 stroke(0,-r,0,-r*(j%3?1.06:1.22),c,max(1,H*.01))
 if(j%3===0)circle(0,-r*1.22,H*.023,white)
 }
 g.restore()
}
function oracleCue(){
 let active=mobs.filter(m=>m.omen).sort((a,b)=>a.omen.left-b.omen.left)
 let m=active.find(o=>dist(o.omen)<omenRadius)||active[0]
 if(!m)return
 let o=m.omen,d=dist(o),safe=d>=omenRadius,col=safe?jade:'#f5a4ff'
 rect(195,89,250,29,ink)
 label('ORACLE   /   '+(safe?'CLEAR':'LEAVE CIRCLE')+'   '+o.left.toFixed(1)+'s',320,106,12,col)
 rect(200,112,240*o.left/1.65,3,col)
}
function silkOverlay(){
 if(!(rush.silk>0))return
 for(let side of [1,-1]){
 g.save();g.translate(side===1?0:640,319);g.scale(side,-1)
 weaveWeb(0,0,125,true);g.restore()
 }
 rect(216,225,208,25,ink)
 label('WEBBED   '+rush.silk.toFixed(1)+'s   /   '+(rush.wait>0?'DASH COOLING':'Z  BREAK FREE'),320,241,11,'#adfaff')
 rect(220,247,200*rush.silk/1.8,2,jade)
}
function hazard(){
 let nearest=1.1,angle=null
 for(let o of shots){
 let u=o.x-x,v=o.y-y,q=o.u*o.u+o.v*o.v
 let lead=-(u*o.u+v*o.v)/q
 if(lead<0||lead>nearest*2.15||hypot(u+o.u*lead,v+o.v*lead)>.54||!clear(o))continue
 nearest=lead/2.15;angle=Math.atan2(v,u)-a}
 if(angle!==null){
 let c=nearest<.42?'#ff5037':gold
 g.save();g.translate(320,180);g.rotate(angle)
 for(let i=0;i<2;i++){
 let v=-54+i*8
 stroke(-10,v+6,0,v,ink,5);stroke(0,v,10,v+6,ink,5)
 stroke(-10,v+6,0,v,c,2);stroke(0,v,10,v+6,c,2)}
 g.restore()}
 if(!settings[4]&&rush.left>0){
 for(let j=0;j<40;j++){
 let b=j*2.4,k=1+((j*17%10)/10)-rush.left*3
 stroke(320+cos(b)*215*k,180+sin(b)*98*k,320+cos(b)*285*k,180+sin(b)*148*k,jade+'85',2)}
 }
 if(rush.wait>0||detail()){rect(9,291,111,24,ink);rect(13,309,103*(1-rush.wait/recovery),3,jade)
 label('Z  DASH  '+(rush.wait>0?rush.wait.toFixed(1):'READY'),64,304,11,rush.wait>0?white:jade)}
 if(echo>0){rect(9,269,132,20,ink);label('DODGE   +3 MANA',75,283,12,gold)}
}

