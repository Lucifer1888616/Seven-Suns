const tint81=['#ff7947','#82efff','#a8ed74','#ff67b8','#58ffcf']
function crossing89(m,length){
 let dx=cos(m.lock),dy=sin(m.lock),hit=null,first=Infinity
 for(let o of mobs){
 if(o===m||o===boss||o.h<=0)continue
 let u=o.x-m.x,v=o.y-m.y,d=u*dx+v*dy,w=abs(v*dx-u*dy)
 if(d<0||d>length+.56||w>=.56)continue
 let contact=max(0,d-Math.sqrt(.56*.56-w*w))
 if(contact>length||contact>=first)continue
 let blocked=false
 for(let r=0;r<=contact;r+=.05)if(!roomForStep(m.x+dx*r,m.y+dy*r)){blocked=true;break}
 for(let j=1;j<10&&!blocked;j++)if(wall(m.x+dx*contact+(u-dx*contact)*j/10,m.y+dy*contact+(v-dy*contact)*j/10))blocked=true
 if(!blocked){first=contact;hit=o}
 }
 return hit
}
function crash89(m,o){
 m.stun=1.35;m.rushing=0;m.delay=1.5;m.light87=4;m.halo88=.55
 delete m.lock
 tone(165,42,.32,.1)
 let msg='Wall impact'
 if(o){
 if(o.shield>0)msg='Shield impact'
 else{
 o.light87=4;o.halo88=.55
 damage(o,4)
 msg='Trampled'
 }
 }
 if(clear(m))notifyPlayer(msg+'   /   9 Siphon')
}
function stars89(m,X,Y,H){
 if(m.b!==9||!(m.stun>0))return
 let y=max(89,Y-H*.37),r=min(42,H*.24)
 for(let j=0;j<3;j++){
 let a=2*pi*j/3+(settings[4]?0:clock*6)
 let u=X+cos(a)*r,v=y+sin(a)*r*.24
 stroke(u-4,v,u+4,v,gold,2);stroke(u,v-5,u,v+5,gold,2)
 }
}
function hooves81(c,s,depth){
 for(let m of mobs)if(m.b===9&&m.lock!==undefined&&!m.rushing&&clear(m)){
 let dx=cos(m.lock),dy=sin(m.lock),victim=crossing89(m,.83*5.6)
 if(victim&&clear(victim)){
 let u=victim.x-x,v=victim.y-y,d=u*c+v*s,X=320+330*(v*c-u*s)/d
 if(d>1&&depth[floor(X)]>d){
 let Y=max(92,180-130/d)
 rect(X-36,Y-12,72,16,ink);label(victim.shield>0?'BLOCK':'TRAMPLE',X,Y,11,gold)
 }
 }
 for(let j=0;j<47;j++){
 let r=j*.1,u=m.x+r*dx,v=m.y+r*dy
 if(wall(u,v))break
 for(let h of [-.56,.56,0]){
 if(!h&&j%5)continue
 let U=u-dy*h,V=v+dx*h,d=(U-x)*c+(V-y)*s
 if(d<1||wall(U,V))continue
 let X=320+330*((V-y)*c-(U-x)*s)/d,Y=180+(180+eyeLift-levelAt(U,V))/d
 if(!(depth[floor(X)]>d))continue
 circle(X,Y,10/d,'#e545224d');circle(X,Y,5/d,h?'#ff6539':'#ffda74')
 }
 }
 }
}
function wildTurn(m,dt,b,d){
 let id=m.b-9
 if(m.delay>.78){
 let stride=d>[3,4,3,4.5,3.6][id]?[1.13,.55,.6,.86,.89][id]:(id===1||id===3)&&d<2?-.65:0
 let slide=id===3?m.side*.72:id===1?m.side*1.18:0
 let u=m.x+dt*(stride*cos(b)-slide*sin(b)),v=m.y+dt*(stride*sin(b)+slide*cos(b))
 if(roomForStep(u,v)){
 m.walk=(m.walk||0)+hypot(u-m.x,v-m.y)*9;m.moving=!!(stride||slide);m.x=u;m.y=v
 }else m.side*=-1
 }else if(m.lock===undefined){m.lock=b;tone([165,610,325,320,195][id],[85,915,155,970,780][id],.24,.025)}
 if((m.delay-=dt)>0)return
 m.lock??=b
 m.release=.26
 if(!id){m.rushing=.83;m.delay=2.75;return}
 let rank=m.rank84||0
 if(id===4)m.rank84=min(2,rank+1)
 let angles=id===4?Array.from({length:1+2*rank},(_,i)=>(i-rank)*.23):id===3?[-.32,0,.32]:id===1?[-.12,.12]:[-.56,-.28,0,.28,.56]
 for(let offset of angles){
 let angle=m.lock+offset,s=id===3?(offset?.69:1.52):id===1?1.25:.88
 shots.push({x:m.x,y:m.y,u:cos(angle)*s,v:sin(angle)*s,col:tint81[id]})
 }
 if(id===1&&!m.echo81){m.echo81=true;m.delay=.65;tone(715,890,.2,.035);return}
 m.echo81=false;m.delay=id===1?2.6:3.1;delete m.lock
}
function castingSign(m,X,Y,H){
 let p=1-m.delay/(m.b>=9?.78:.56)
 if(m.ash||m.release>0||p<0||m.b===4&&dist(m)>1.4)return
 let col=m.b>=9?tint81[m.b-9]:m.lock!==undefined?'#ff442e':m===boss?colors[n]:['#ff7445','#ffcf78','#fd89cd',gold,'#ff583e','#8bdcff',jade,'#c998ff',gold][m.b]
 let count=m.b===13?1+2*(m.rank84||0):m.b===12?3:m.b===11?5:m.b===10?2:m===boss?7:m.b===7?10:m.b===2?3:m.b===5&&m.paired?2:1
 let r=m===boss&&n===6?min(106,H*.37):H*(m===boss?.4:.46),v=m===boss&&n===6?Y-H*.20:Y-H*.06
 g.save();g.translate(X,v)
 g.lineWidth=max(1,r*.025)
 circle(0,0,r,ink,false)
 g.strokeStyle=col;g.beginPath();g.arc(0,0,r,-pi/2,2*pi*p-pi/2);g.stroke()
 for(let j=0;j<count;j++){
 let angle=count===10||count===7?2*pi*j/count:(j-(count-1)/2)*.48
 g.save();g.rotate(angle);g.translate(0,-r)
 let z=max(2,r*(.07+.075*p))
 g.rotate(pi/4);rect(-z,-z,z*2,z*2,ink);rect(-z*.76,-z*.76,z*1.52,z*1.52,col)
 g.restore()
 }
 g.restore()
}
function pose(m){
 if(m.rushing>0&&m.b===9)return floor(clock*17)%8
 if(m.ash)return 13+min(2,floor(m.ash*8))
 if(m.hit>0)return 12
 if(m.release>0)return m.release>.13?10:11
 if(m.chant)return m.delay>.48?8:9
 if(m.delay<(m.b>=9?.78:.56)&&(m.b!==4||dist(m)<1.3))return m.delay<.25?9:8
 if(m.b===4||m.b===12||m.b===10||m===boss)return floor(clock*9+m.x)%8
 if(m.moving&&m.walk)return floor(m.walk)%8
 return floor(clock*2+m.y)%2?0:4
}
function praying88(m){
 return m.b===13&&m.delay<=.78&&!(m.release>0)&&!(m.stun>0)&&!(m.shield>0)&&dist(m)<=8.8&&clear(m)
}
function break88(m){
 let rank=min(2,m.rank84||0),range=3+rank
 function gap(o){return hypot(o.x-m.x,o.y-m.y)}
 function open(o){
 let d=gap(o)
 if(d>range||o.shield>0||!clear(o))return false
 for(let j=.04;j<d;j+=.06)if(wall(m.x+(o.x-m.x)*j/d,m.y+(o.y-m.y)*j/d))return false
 return true
 }
 let group=mobs.filter(o=>o!==m&&open(o)).sort((a,b)=>gap(a)-gap(b)).slice(0,1+rank)
 for(let target of [m,...group]){target.light87=4;target.halo88=.55}
 mana+=1+rank
 m.rank84=0;m.delay=1.95;delete m.lock
 tone(570,110,.23)
 notifyPlayer('Prayer broken   +'+(rank+1)+' mana   /   9 Siphon')
}
function halo88(m,X,Y,H){
 if(!(m.halo88>0)||settings[4]||settings[6])return
 let t=1-m.halo88/.55,r=min(75,H*(.18+t*.31))
 g.save();g.translate(X,Y);g.globalAlpha=1-t
 for(let j=0;j<12;j++){
 g.rotate(pi/6)
 let w=j%2?3:6
 stroke(0,-r+w,0,-r-w,j%2?jade:gold,2)
 }
 g.restore()
}
function damage(m,q){if(m.shield>0)return;if(m.strain===6&&q>2)q=2;if(m.open80>0&&q>0){q+=2;delete m.open80;tone(850,320,.22);notifyPlayer('Rite broken   /   +2 damage')}
 if(q>0&&praying88(m))break88(m)
 if(m.b===8&&m.fracture>0)q++;if(m.chant){silence(m);notifyPlayer("Hymn broken");tone(460,120,.25)}if(m===boss&&Math.ceil(m.h/3)>Math.ceil((m.h-q)/3))kindle();m.h-=q;if(m===boss)shatter(m);m.hit=.1;if(m.strain===3&&m.h>0&&q>0)blink(m);if(m.h<=0){if(m!==boss&&mobs.includes(m))favor76();if(m.oath)sever(m);if(m.crown)breakCrown(m);if(m!==boss)kindle();record(m,true);if(m!==boss)ashes.push({...m,ash:.001,hit:0});mobs=mobs.filter(v=>v!==m);sound('dsfirxpl');strainDeath(m);if(!mobs.length){shots=[];if(practice)return;if(duel){ritual=null;mode='reflect';wrong=false;down=false;beginFall94();return}msg=duel?'Seal broken. Enter the green sun.':'Enter the green sun to challenge '+rulers[n]+'.';timer=8}}}
let inspect82=0
const labels82=['FRONT','FRONT RIGHT','RIGHT','REAR RIGHT','BACK','REAR LEFT','LEFT','FRONT LEFT']
function facing82(m){
 if(!Number.isFinite(m.yaw82))return 0
 let theta=Math.atan2(y-m.y,x-m.x)-m.yaw82
 return (Math.round(theta*4/pi)%8+8)%8
}
function orient82(m,dt){
 let dx=m.x-m.prevX82,dy=m.y-m.prevY82,angle=Math.atan2(y-m.y,x-m.x)
 let moving=m.moving&&hypot(dx,dy)>.00001
 let aim=m.lock??m.weave?.angle
 if(m.yaw82===undefined)m.yaw82=(m===boss||m.sentry)?angle:floor((m.x*11+m.y*7)%8)*pi/4
 if(!moving&&aim===undefined&&(dist(m)>8.8||!clear(m)))return
 let wanted=aim??(moving?Math.atan2(dy,dx):angle)
 let change=Math.atan2(sin(wanted-m.yaw82),cos(wanted-m.yaw82))
 let maxTurn=dt*(aim!==undefined||m.delay<.56?7.8:moving?4.4:2.6)
 m.yaw82+=max(-maxTurn,min(maxTurn,change))
}
function tick(dt){
 pulse130(dt)
 let before=mobs
 for(let m of before){m.prevX82=m.x;m.prevY82=m.y}
 step82(dt)
 for(let m of before){
 if(!m.ash)orient82(m,dt*enemyRate())
 delete m.prevX82;delete m.prevY82
 }
}
const turns82=new Map()
function spun82(row,frame,dir){
 let key=(row*16+frame)*8+dir
 if(turns82.has(key))return turns82.get(key)
 let tile=document.createElement('canvas');tile.width=tile.height=160
 let h=tile.getContext('2d'),side=min(dir,8-dir)
 if(dir>4){h.translate(160,0);h.scale(-1,1)}
 let source=row===20?I.eclipse93:row===19?I.cultist:row===18?I.vigil:side?I['angle'+side]:row===15?I.angle0:row>15?I.nightfolk:I.courtfolk
 let r=row>=18?side:side?row:row>=15?row-15:row
 h.drawImage(source,frame*160,r*160,160,160,0,0,160,160)
 if(turns82.size>=250)turns82.delete(turns82.keys().next().value)
 turns82.set(key,tile)
 return tile
}
function step82(dt){
 pulse(dt);if(mode!="play"){ritual=null;return}
 rush.silk=max(0,(rush.silk||0)-dt);rush.wait=max(0,rush.wait-dt);echo-=dt
 if(triad&&(triad.left-=dt)<=0)triad=null
 impacts=impacts.filter(e=>(e.age+=dt)<.54)
 if(corona&&(corona.age+=dt)>=1.45)corona=null
 if(inundation&&(inundation.age+=dt)>=1.65)inundation=null
 if(burst)burst.age+=dt
 keyStep();collectChest();discover();gather(dt);timer-=dt;cd=max(0,cd-dt);fire-=dt;flash-=dt;hurt-=dt
 a+=dt*2.4*settings[1]/5*((K.ArrowRight||0)-(K.ArrowLeft||0))
 let f=(K.KeyW||K.ArrowUp||0)-(K.KeyS||K.ArrowDown||0),r=(K.KeyD||0)-(K.KeyA||0),s=dt*(rush.silk?.55:1)*(vows[0]===2?3.6:3)/max(1,hypot(f,r))
 let dx=s*(cos(a)*f-sin(a)*r),dy=s*(sin(a)*f+cos(a)*r)
 const free=roomForStep
 if(rush.left>0){
 let travel=min(dt,rush.left)*12,steps=Math.ceil(travel/.09)
 for(let j=0;j<steps;j++){
 let startX=x,startY=y
 let X=x+rush.dx*travel/steps,Y=y+rush.dy*travel/steps
 if(free(X,y))x=X;if(free(x,Y))y=Y
 if(!duel)breakOnDash(startX,startY)
 for(let m of mobs)if(m.b===8&&m.shield>0)shatterWard(m)
 for(let o of shots)if(dist(o)<.24&&clear(o)){o.deflected=true;parry()}
 }
 }else{if(free(x+dx,y))x+=dx;if(free(x,y+dy))y+=dy}
 if(K.KeyE&&!cd){cd=(10-flowers*.75)*(vows[5]===2?.7:1);if(!hero)flood();else sunburst();flash=.25;sound('dsfirxpl')}
 if((down||K.Space)&&fire<=0){if(mana<price(spell)){spell=0;msg='Mana depleted. Tide restored.';timer=2}
 mana-=price(spell);fire=[vows[2]===2?.168:.21,.44,.66,.56,.55][spell];flash=.08;sound('dsplasma')
 let line85=targets86()
 let target=line85.find(m=>spell!==4||dist(m)<=3.5)
 burst={kind:spell,age:0,hit:!!target,blocked:target?.shield>0}
 if(spell===3)tone(420,1250,.25,.08)
 if(spell===4)tone(340,90,.36,.09)
 if(spell===1)tone(180,48,.38,.13)
 if(spell===2)tone(920,80,.5,.12)
 if(target){
 if(spell==1)for(let m of [...mobs]){if(m!==target&&dist(m)<7&&hypot(m.x-target.x,m.y-target.y)<(vows[3]===1?3.9:2.6)&&clear(m))strikeSpell(m,3)}
 if(spell===3){
 for(let m of line85.slice(0,4)){let before=m.h;strikeSpell(m,5);if(m.shield>0)break;if(m.h>0&&m.h<before)m.light87=4}
 }else if(spell===4){
 reap87(target)
 }else strikeSpell(target,[1,4,vows[3]===2?10:7][spell]+weaveSpell(target))
 }}
 seeing=(K.ShiftLeft||K.ShiftRight)&&focus>0
 focus=max(0,min(1,focus+dt*(seeing?(vows[2]===1?-.16:-.32):(K.ShiftLeft||K.ShiftRight)?0:.13)))
 if(nav?.grove97&&(nav.grove97.left-=dt)<=0)delete nav.grove97
 let realDt=dt
 dt*=enemyRate()
 clock+=dt;ashes=ashes.filter(m=>(m.ash+=dt)<.375)
 for(let m of mobs){if(m.h<=0)continue;if(m.hush90>0)m.hush90-=dt;if(m.halo88>0)m.halo88-=dt;if(m.light87>0)m.light87=max(0,m.light87-dt);m.release=(m.release||0)-dt;m.moving=false;m.hit-=dt;if(m.open80>0)m.open80=max(0,m.open80-dt);if(m===boss){attack(m,dt);continue}
 if(m.sentry){keepHall(m,dt);continue}
 if(m.stun>0){delete m.rite;m.stun=max(0,m.stun-dt);continue}
 if(m.rushing>0){
 let step=min(dt,m.rushing)*5.6,u=m.x+step*cos(m.lock),v=m.y+step*sin(m.lock)
 if(m.b===9){
 let victim=crossing89(m,step)
 if(victim){crash89(m,victim);continue}
 if(!free(u,v)){crash89(m,null);continue}
 }
 m.rushing-=dt
 if(free(u,v)){m.x=u;m.y=v;m.walk=(m.walk||0)+step*12;m.moving=true}
 else m.rushing=0
 if(dist(m)<.64&&clear(m)&&!(m.b===9&&rush.left>0)){
 m.rushing=0
 if(rush.left>0)parry()
 else if(!ward&&hurt<=0){hp-=[6,10,15][rank];hurt=vows[4]===2?.85:.4}
 }
 if(m.b===9&&rush.left>0&&dist(m)<.64&&clear(m))parry()
 if(m.rushing<=0)delete m.lock
 continue
 }
 m.shield=max(0,m.shield-dt);if(m.fracture>0)m.fracture=max(0,m.fracture-dt)
 if(dist(m)>8.8||!clear(m)){delete m.rite;if(m.omen){delete m.omen;m.delay=1.5}if(m.b>=9&&m.lock!==undefined){m.delay=1.45;m.echo81=false}delete m.lock;if(m.chant)silence(m);continue}
 let d=dist(m),b=Math.atan2(y-m.y,x-m.x),type=m.b
 if(type>=9){wildTurn(m,dt,b,d);continue}
 if(m.region!==undefined&&cast79(m,dt))continue
 if(type===7&&foretell(m,dt))continue
 if(type===6&&mend(m,dt))continue
 if(m.delay>.99&&boundMate(m))m.delay-=dt*.4
 if(m.crown===2&&m.delay>.6)m.delay-=dt*.28
 let speed=type==4?1.95:type==8?.3:type==7?0:.55
 let frenzy=m.strain===4&&m.h<=m.cap/2
 if(frenzy){speed*=1.9;if(m.delay>.6)m.delay-=dt*.9}
 if(m.crown===1)speed*=1.4
 let stride=d>(type==4?.55:1.5)?speed:0,slide=type==5?m.side*.95:0
 if(type===1&&d<5&&m.delay>.56){stride=d<2?-.38:.24;slide=.78*m.side}
 if(m.delay<=.56&&type!==4){
 stride=slide=0
 if(type===0&&m.lock===undefined&&d<4.5&&m.delay>.4)m.lock=b
 }
 let u=m.x+dt*(cos(b)*stride-sin(b)*slide),v=m.y+dt*(sin(b)*stride+cos(b)*slide)
 if(free(u,v)){m.moving=!!(stride||slide);m.walk=(m.walk||0)+hypot(u-m.x,v-m.y)*10;m.x=u;m.y=v}else m.side*=-1
 if((m.delay-=dt)>0)continue
 m.release=.27;m.delay=[2.4,1.65,2.5,0,.95,2,3,2.8,3.2][type]
 if(type===0&&m.lock!==undefined){m.rushing=.7;m.release=0;continue}
 if(type==4){if(d<1&&rush.left>0){parry()}else if(d<1&&!ward&&hurt<=0){hp-=[6,10,15][rank];hurt=vows[4]===2?.85:.35}else {m.delay=.25;m.release=0};continue}
 if(m.crown===3)m.shield=.65
 if(type==8)m.shield=1.1
 if(type===5){
 m.paired=!m.paired
 if(m.paired){shots.push({x:m.x,y:m.y,u:cos(b)*.83,v:sin(b)*.83,silk:true,col:'#8fe7ff'});continue}
 }
 if(type===7)m.wheel=false
 let angles=type==7?Array.from({length:10},(_,j)=>j*pi/5):type==2?[-.25,0,.25]:type==5?[-.09,.09]:[0]
 let speed2=type==8?1.65:type==7?.75:1
 if(m.strain===5)angles=[...new Set(angles.flatMap(z=>[z-.3,z,z+.3]))]
 for(let z of angles)shots.push({x:m.x,y:m.y,u:cos(b+z)*speed2,v:sin(b+z)*speed2,col:type>3?colors[type-4]:gold})}
 // The Archon is solid: the pilgrim is held at arm's length.
 if(duel&&boss&&mobs.includes(boss)&&dist(boss)<bulk142()){
 let turn=Math.atan2(y-boss.y,x-boss.x),far=bulk142()
 for(let k=0;k<16;k++){
 let at=turn+(k%2?1:-1)*Math.ceil(k/2)*pi/8,u=boss.x+cos(at)*far,v=boss.y+sin(at)*far
 if(roomForStep(u,v)){x=u;y=v;break}
 }
 }
 shots=shots.filter(o=>{if(o.deflected)return false;o.x+=o.u*dt*2.15;o.y+=o.v*dt*2.15;if(nav?.grove97&&within97(o)){
 let q=nav.grove97
 if(++q.caught<=4){hp=min(lifeLimit(),hp+1);tone(440,550,.1)}
 return false
 }if(dist(o)<.24){if(rush.left>0){parry();return false}if(o.silk){if(!ward&&hurt<=0&&!rush.silk){rush.silk=1.8;tone(640,160,.28)}return false}
 if(hurt<=0&&!ward){if(guard){guard=false;ward=1.6;tone(440,880,.5);notifyPlayer('The ibis sheltered you');save();return false}if(practice)scars++;hp-=[7,12,18][rank];hurt=vows[4]===2?.85:.4}return false}return !wall(o.x,o.y)})
 rush.left=max(0,rush.left-realDt)
 if(hp<=0)mode='dead'
 else if(!practice&&mode=="play"&&!mobs.length&&dist(gate)<.65){if(!duel){if(!nav.standBack){save();mode='provision';down=false;until=0;document.exitPointerLock?.()}}else if(n==6)mode='threshold';else {start(n+1);if(trial)court()}}
}
