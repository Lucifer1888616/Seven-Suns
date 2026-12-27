let sparks=0,ritual=null
const prayer=()=>hero?'Solar Swarm':'Seven Hands'
function kindle(){
 if(ritual||sparks===7)return
 sparks++
 if(sparks===7){tone(392,784,.45);notifyPlayer('Q   '+prayer()+' ready')}
}
function scarabTarget(r){
 let score=o=>r.focusFire?1-cos(Math.atan2(o.y-y,o.x-x)-a):o.solarHits||0
 return mobs.filter(o=>dist(o)<10&&clear(o)&&!o.shield)
 .sort((p,q)=>score(p)-score(q)||dist(p)-dist(q))[0]
}
function scarabSight(c,s,depth){
 if(!hero||!ritual||ritual.count>=7)return
 let m=scarabTarget(ritual)
 if(!m)return
 let u=m.x-x,v=m.y-y,d=u*c+v*s
 if(d<.1)return
 let X=320+330*(v*c-u*s)/d
 if(!(depth[floor(X)]>d))return
 let R=min(76,143/d),Y=178
 for(let i of [-1,1])for(let j of [-1,1]){
 let U=X+i*R,V=Y+j*R
 for(let color of [ink,gold]){
 let width=color===ink?5:2
 stroke(U,V,U-i*R*.32,V,color,width)
 stroke(U,V,U,V-j*R*.32,color,width)
 }}
}
let echo130={ready:true,time:0,count:0,caught:0}
const echoName130=()=>path128?'Open Hand':'One Chord'
const allowed130=()=>!trial&&!practice&&!pilgrimage
function cast130(){
 if(!allowed130()){notifyPlayer('Three Worlds • Standard campaign only');return}
 if(!temple116.earned()){notifyPlayer('Temple • J then B to learn this path');return}
 if(echo130.time>0)return
 if(!echo130.ready){notifyPlayer('Recharge with spells 1, 2 and 3 in 4s');return}
 echo130={ready:false,time:3,count:0,caught:0}
 pulse130(0);save()
}
function pulse130(dt){
 let q=echo130
 if(q.time<=0||!allowed130())return
 q.time=max(0,q.time-dt)
 if(q.count<3&&q.time<=3-q.count){
 let j=q.count++,pitch=[294,370,440][path128?2-j:j]
 tone(pitch,pitch,1.2,.07)
 if(path128){ward=max(ward,.55);rush.silk=0}
 else{hp=min(lifeLimit(),hp+5);mana+=2;kindle()}
 }
 if(path128){
 let before=shots.length
 shots=shots.filter(o=>dist(o)>[5,3.5,2][q.count-1])
 let caught=before-shots.length
 q.caught+=caught
 cd=max(0,cd-caught*.5)
 }
 if(!q.time)notifyPlayer(path128?'Open Hand • '+q.caught+' missiles released':'One Chord • Life, mana and sparks')
}
function draw130(){
 if(!allowed130()||!temple116.earned())return
 let q=echo130,c=c128()
 if(q.time>0){
 let j=q.count-1
 if(!settings[4]&&!settings[6]){
 g.save();g.translate(320,180)
 let f=3-q.time-j
 g.globalAlpha=.68*sin(pi*f)
 let r=75+135*(path128?1-f:f)
 for(let a=0;a<7;a++){
 g.rotate(2*pi/7);riverLotus(0,-r,.68,f)
 }
 circle(0,0,r,c,false);circle(0,0,r+4,c,false);g.restore()
 }
 rect(97,37,446,25,ink)
 label(world128[j]+'  •  '+(path128?q.caught+' released':'+5 life  +2 mana'),320,56,12,c)
 }
 if(!(q.time>0||q.ready||detail()))return
 rect(12,153,147,22,ink)
 label(q.time>0?echoName130()+'  '+q.time.toFixed(1):q.ready?'Shift Q  '+echoName130():'Triad to recharge',85,168,11,q.ready||q.time?c:white)
}

function invoke(){
 if(ritual){
 if(hero&&ritual.count<7){ritual.focusFire=!ritual.focusFire;tone(420,ritual.focusFire?600:260,.12)}
 return
 }
 if(sparks<7){notifyPlayer('Light all seven by defeating foes or dodging');return}
 if(hero&&!mobs.some(o=>dist(o)<10&&clear(o)&&!o.shield)){notifyPlayer('Find an exposed foe within 10 tiles');return}
 if(hero)for(let m of mobs)m.solarHits=0
 if(path128){
 shots=shots.filter(o=>dist(o)>[4,6,8][realm128(n)])
 ward=max(ward,1.5+realm128(n)*.5);notifyPlayer('Let go   •   The pattern breaks')
 }else{hp=min(lifeLimit(),hp+6+realm128(n)*2);mana+=3;notifyPlayer('Om Hapi Namaha   •   Life and mana')}
 sparks=0;ritual={age:0,count:0,aim:null,caught:0,distinct:0,focusFire:false};save()
}
function pulse(dt){
 let r=ritual
 if(!r)return
 r.age+=dt
 if(r.age>=2.9){ritual=null;return}
 if(r.count===7||r.age<.34+r.count*.32)return
 let i=r.count++,pitch=[294,330,392,440,494,587,660][i]
 tone(pitch,pitch*1.03,.48,.08)
 if(hero){
 let target=scarabTarget(r)
 r.aim=target?{x:target.x,y:target.y}:null
 if(target){
 if(!target.solarHits){
 r.distinct=(r.distinct||0)+1
 if(r.distinct===3){mana+=3;tone(660,990,.3)}
 }
 target.solarHits=(target.solarHits||0)+1
 damage(target,2)
 }
 }else{
 hp=min(lifeLimit(),hp+5);mana+=2
 if(i===0)rush.silk=0
 if(i===3)rush.wait=0
 let before=shots.length
 shots=shots.filter(o=>dist(o)>3.5)
 r.caught=min(7,(r.caught||0)+before-shots.length)
 if(i===6){
 let span=r.caught*.5
 ward=max(ward,span)
 if(span)notifyPlayer('Min-Hapi   /   '+span.toFixed(1)+'s of shelter')
 }
 }
}
function procession(){
 let r=ritual
 if(!r)return
 let col=hero?gold:jade
 g.save();g.beginPath();g.rect(0,31,640,289);g.clip()
 let opacity=min(1,r.age*6,(2.9-r.age)*3)
 for(let j=0;j<7;j++){
 let b=pi*(1.5+(j-3)*.225),p=(r.age-.34-j*.32)/.32
 let U=320+sin(b-pi*1.5)*188,V=184+cos(b-pi*.5)*82
 let active=p>=0&&p<1
 let size=active&&!settings[4]?66:46
 g.globalAlpha=opacity*(p>=1?.24:1)
 if(!hero&&j<r.caught){
 g.globalAlpha=opacity
 circle(U,V,24,'#155059cb');circle(U,V,25,gold,false)
 }
 if(active&&!settings[4]&&!settings[6]){
 let end=320
 if(hero&&r.aim){
 let delta=Math.atan2(r.aim.y-y,r.aim.x-x)-a
 end=320+330*sin(delta)/max(.1,cos(delta))}
 for(let k=0;k<18;k++){
 let f=k/18,px=U+(end-U)*f,py=V+(180-V)*f+sin(f*pi)*sin(r.age*10)*20
 circle(px,py,1+4*abs(sin(f*pi)),col+'99')}
 circle(U,V,34+p*20,col,false)
 if(!hero)circle(320,180,32+p*88,jade+'80',false)
 }
 g.drawImage(hero?I.scarab:I.palm,U-size/2,V-size/2,size,size)
 if(!hero&&j<r.caught){circle(U,V+18,5,ink);circle(U,V+18,3,gold)}
 }
 if(hero){
 g.globalAlpha=opacity
 rect(207,269,226,37,ink)
 label('SWARM   /   '+(r.focusFire?'FOCUS':'SPREAD')+'   '+r.count+'/7',320,283,12,gold)
 label((r.distinct>=3?'+3 MANA':(r.distinct||0)+'/3 FOES')+(r.count<7?'    Q  '+(r.focusFire?'Spread':'Focus'):''),320,299,11,jade)
 }else{
 g.globalAlpha=opacity
 let caught=r.caught||0
 rect(207,269,226,37,ink)
 label('MIN-HAPI   /   '+caught+' OF 7 CAUGHT',320,283,12,gold)
 label(r.count===7?'Shelter   '+(caught*.5).toFixed(1)+'s':r.count===4?'Dash restored':'Each bolt grants 0.5s shelter',320,299,11,jade)
 }
 g.restore()
}
function prayerMeter(){
 let col=hero?gold:jade
 rect(483,277,147,38,ink)
 label('Q  '+prayer().toUpperCase(),556,292,12,sparks===7||ritual?col:white)
 for(let j=0;j<7;j++){
 let u=499+19*j,lit=ritual?j>=ritual.count:j<sparks
 circle(u,304,6,lit?col:'#675567',false)
 circle(u,304,lit?4:1,lit?col:'#675567')}
 if(sparks===7)rect(483,276,147,2,col)
}

let inundation=null
function flood(){
 let prior=hp
 hp=min(lifeLimit(),hp+35)
 inundation={age:0,gain:hp-prior}
 if(hp>prior)tone(392,784,.46,.06)
}
function riverLotus(X,Y,size,open){
 g.save();g.translate(X,Y);g.scale(size,size)
 for(let i of [-3,3,-2,2,-1,1,0]){
 g.save()
 g.rotate(i*(.12+.34*open))
 let h=45-abs(i)*5
 g.beginPath();g.moveTo(0,1)
 g.bezierCurveTo(-13,-8,-9,-h*.64,0,-h)
 g.bezierCurveTo(9,-h*.64,13,-8,0,1)
 let grad=g.createLinearGradient(0,0,0,-h)
 grad.addColorStop(0,'#11213e');grad.addColorStop(.52,abs(i)>1?'#147c7b':'#16bc99');grad.addColorStop(1,'#e6fff0')
 g.fillStyle=grad;g.fill();g.strokeStyle='#093841';g.lineWidth=2;g.stroke()
 stroke(0,-4,0,5-h,'#e8ffd9a0',1)
 circle(0,-h,1.65,gold)
 g.restore()
 }
 circle(0,-2,7,ink);circle(0,-2,6,gold);circle(0,-2,4,'#217d79')
 circle(0,-3,2,white);g.restore()
}
let corona=null
function sunTargets(){return mobs.filter(m=>dist(m)<5&&clear(m))}
function sunburst(){
 let hits=0,blocked=0
 for(let m of sunTargets()){
 let before=m.h
 damage(m,5)
 if(m.h<before)hits++
 else blocked++
 }
 corona={hits,blocked,age:0}
 if(hits)tone(196,588,.34,.05)
}
function solarWings(){
 if(!hero||!corona)return
 let p=corona.age/1.45,open=settings[4]?1:sin(min(1,p*4)*pi/2)
 g.save()
 g.globalAlpha=settings[6]?.9:min(1,p*12,(1-p)*5)
 g.translate(320,284)
 for(let side of [-1,1]){
 g.save();g.scale(side,1)
 for(let j=0;j<12;j++){
 let d=j/11,u=21+d*110*open,v=-3-d*d*30*open
 g.save();g.translate(u,v);g.rotate(-.3-d*.65*open)
 let h=15+(1-d)*12
 g.beginPath();g.moveTo(-7,0);g.lineTo(7,0);g.quadraticCurveTo(9,h*.6,0,h);g.quadraticCurveTo(-7,h*.7,-7,0)
 g.fillStyle=j%2?'#186880':'#133654';g.fill()
 g.strokeStyle='#ecab46';g.lineWidth=1.4;g.stroke()
 stroke(0,4,0,h-4,'#55ccda',1.5)
 g.restore()
 }
 for(let j=0;j<3;j++){
 g.beginPath();g.moveTo(12,-9+j*4)
 g.quadraticCurveTo(85*open,2+j*4,148*open+10,-47*open+j*7)
 g.strokeStyle=[gold,'#b14b21','#ffdd87'][j];g.lineWidth=3;g.stroke()
 }
 g.restore()
 }
 for(let j=0;j<16;j++){
 g.rotate(pi/8)
 stroke(0,-16,0,-(j%2?21:27)*open,gold,2)
 }
 circle(0,0,18,ink);circle(0,0,16,gold);circle(0,0,13,'#b43618');circle(0,0,10,'#ff9132');circle(0,0,6,'#fff6ac')
 g.restore()
 let msg=corona.hits+' HIT'+(corona.blocked?'  /  '+corona.blocked+' BLOCKED':'')
 let top=ritual?246:301
 rect(246,top,148,18,ink);label(msg,320,top+13,12,gold)
}
function drawFlood(){
 if(hero||!inundation)return
 let p=inundation.age/1.65,still=settings[4],time=still?.54:p
 g.save()
 g.globalAlpha=settings[6]? .82:min(1,p*10,(1-p)*5)
 if(!still){
 for(let j=0;j<3;j++){
 g.beginPath()
 for(let u=0;u<=640;u+=4){
 let v=314+6*sin(u*.044+time*11+j)+4*cos(u*.072-time*15)+j*3
 g.lineTo(u,v)
 }
 g.strokeStyle=['#71ffd9','#1fa2a4','#75d9ff'][j];g.lineWidth=2;g.stroke()
 }
 }
 for(let i=-3;i<=3;i++){
 let q=min(1,max(0,(time-.055*abs(i))*4)),X=320+i*45
 if(!q)continue
 let rise=1-(1-q)**3,Y=348-rise*(i?41:55)
 riverLotus(X,Y,i?.62:.95,rise)
 if(!still&&!settings[6])for(let k=0;k<4;k++){
 let b=(time*1.5+k*.25+abs(i)*.18)%1
 circle(X+14*sin(k*7+b*4),Y-22-37*b,1.9*(1-b),jade)
 }
 }
 if(!ritual){
 rect(281,298,78,19,ink)
 label(inundation.gain?'+'+inundation.gain+' LIFE':'FULL LIFE',320,311,12,jade)
 }
 g.restore()
}
function links87(target){
 if(!(target.light87>0)||target.shield>0)return []
 return [target,...mobs.filter(m=>m!==target&&m.light87>0&&!(m.shield>0)&&dist(m)<=7&&clear(m))
 .sort((a,b)=>dist(a)-dist(b)).slice(0,3)]
}
function reap87(target){
 let group=links87(target),amount=0,old=hp
 for(let m of group.length?group:[target]){
 let before=m.h
 delete m.light87
 let power=group.length&&m===target?5:3
 strikeSpell(m,power)
 amount+=min(power,max(0,before-max(0,m.h)))
 }
 hp=min(lifeLimit(),hp+min(8,amount))
 if(group.length){
 tone(525,1040,.32,.07)
 notifyPlayer('Confluence  ×'+group.length+'    +'+(hp-old)+' life')
 }
}
function sigil87(m,X,Y,H){
 if(!(m.light87>0)||m.ash)return
 let r=min(12,max(6,H*.065)),col=m.shield>0?gold:hues[3]
 g.save();g.translate(X,max(85,Y-H*.47));g.lineWidth=2
 circle(0,0,r+2,ink)
 g.strokeStyle=col;g.beginPath();g.arc(0,0,r,-pi/2,2*pi*m.light87/4-pi/2);g.stroke()
 g.rotate(pi/4);rect(-r*.42,-r*.42,r*.84,r*.84,spell===4?hues[4]:white)
 g.restore()
}
function targets86(){return mobs.filter(m=>{let b=Math.atan2(m.y-y,m.x-x)-a;return cos(b)>0&&abs(sin(b))*dist(m)<(m.b==3?(n===6?min(1.83,dist(m)*.39):.66):m.b===13?.30:.4)&&clear(m)}).sort((p,q)=>dist(p)-dist(q))}
function staff(){
 let bob=settings[4]?0:(K.KeyW||K.KeyS||K.KeyD||K.KeyA)?5:1
 let u=(duel&&n===6?483:320)+sin(6*t)*bob,v=209+sin(9*t)*bob+max(0,fire)*(settings[4]?0:26)
 let col=hues[spell]
 g.drawImage(I['wand'+spell],u-72,v,144,144)
 g.globalCompositeOperation='lighter'
 for(let i=1;i<9;i++)circle(u,v+37,i*(flash>0&&!settings[6]?8:4),col+'0e')
 if(!settings[4])for(let i=0;i<11;i++)rect(u+sin(t*2+i*19)*26,v+52-((t*35+i*13)%58),2,2,col)
 g.globalCompositeOperation='source-over';drawCast(u,v+37)
 if(ward>0){g.strokeStyle=jade;g.lineWidth=5;g.strokeRect(2,32,636,290);g.lineWidth=1}
}
let pick86=-1
const keys86=[1,2,3,8,9]
function ready86(){return mode==='play'&&!atlas&&!ledger&&!guide&&!retrace&&panel<0}
function close86(confirm){
 if(confirm&&pick86>=0)spell=pick86
 pick86=-1;down=false;K.Space=0
}
function cycle86(step){
 if(pick86>=0)pick86=(pick86+step+5)%5
 else spell=(spell+step+5)%5
}
C.addEventListener('wheel',e=>{
 if(!ready86()||!e.deltaY||e.ctrlKey)return
 e.preventDefault();cycle86(Math.sign(e.deltaY))
},{passive:false})
function altar86(){
 let i=pick86,col=hues[i]
 g.drawImage(I.vistas,0,n*180,640,180,0,0,640,360)
 rect(0,0,640,360,'#090516dc')
 for(let j=0;j<2;j++){
 let v=j?308:49
 stroke(34,v,606,v,'#956334',1)
 for(let x of [34,606]){g.save();g.translate(x,v);g.rotate(pi/4);rect(-3,-3,6,6,gold);g.restore()}
 }
 label('THE FIVE STAVES',320,34,22,gold,'center','serif')
 label('LIFE '+hp,39,32,12,white,'left');label(mana+' MANA',601,32,12,jade,'right')
 for(let j=0;j<5;j++){
 let X=96+112*j,c=hues[j],on=i===j
 rect(X-52,66,104,147,on?c:'#664530');rect(X-51,67,102,145,on?'#241831':'#100e20')
 for(let r=6;r>0;r--)circle(X,123,r*7,c+(on?'12':'08'))
 g.drawImage(I['wand'+j],X-41,85,82,82)
 circle(X,70,12,on?c:ink);label(keys86[j],X,74,13,on?ink:gold)
 label(spells[j],X,181,14,c)
 label(price(j)?price(j)+' MANA':'FREE',X,200,11,mana<price(j)?'#ff806a':white)
 }
 let lines=[['Rapid fire  •  1 damage','Finish the Triad with Tide to restore 12 life.'],['4 damage  •  3 splash damage','Finish the Triad with Cinder for 3 extra damage.'],[(vows[3]===2?10:7)+' damage  •  Single target','Finish the Triad with Eclipse to recover 4 mana.'],['5 damage  •  Up to four targets','Line up enemies. A shield stops the beam.'],['3 damage  •  Range 3.5','Drain up to 3 life, or 8 across linked enemies.']][i]
 label(lines[0],320,239,16,col);label(lines[1],320,263,13,white)
 label(mana<price(i)?'LOW MANA   •   Casting switches to Tide':i<3?'TRIAD   •   Hit with 1, 2 and 3 within four seconds':'CONFLUENCE   •   Mark with 8, then drain with 9 within 4s.',320,289,11,gold)
 label('← → or scroll to browse     Enter to equip     Esc to cancel',320,336,12,white)
}

