const creatures=['Ash Ram','Bone Herald','Briar Fiend','Ember Bat','Reed Spider','Veil Cantor','Violet Oracle','Gilded Keeper',...rulers]
const notes=[
 ['Its horns carry the soot of lost books.','Up close it lowers its horns to rush.','Sidestep as the red ring fills.'],
 ['A bone mask hides the herald’s oath.','It circles before planting its feet.','Break sight behind a stone column.'],
 ['Three thorns spring from one seed.','The middle one flies straight at you.','Slip between the outer two.'],
 ['It folds its wings before it strikes.','Its claws can only reach you up close.','Back away while casting Tide.'],
 ['The spider runs along the riverbank.','It alternates webs and paired bolts.','Dash to tear through the silk.'],
 ['A cold halo marks the cantor.','Follow the jade thread to its ally.','Hit the cantor to break its hymn.'],
 ['The oracle keeps its feet planted.','Leave the violet mark or take cover.','Ten sparks follow the prophecy.'],
 ['The keeper flashes gold after a cast.','Dash into gold to gain four mana.','Jade marks two seconds of +1 damage.']]
let guide=false,leaf=0,book=Array(27).fill(-1),aimed=null
creatures[22]='Cinder Centaur';creatures[23]='Bell Wraith';creatures[24]='Briar Stag'
notes[22]=['Four hooves, a crown of burning iron.','Dodge to bait a wall or another foe.','9 drains the stunned centaur.']
notes[23]=['A lost bell sings through its wings.','Hit with Tide between the chimes.','Cleared bolts restore up to 4 mana.']
notes[24]=['An old forest walks on cloven feet.','Cast Cinder as it readies its thorns.','The ward catches bolts for 4 seconds.']
creatures[25]='Vigil Maw'
notes[25]=['Its halo binds a stolen spark.','The middle star flies ahead.','Sidestep, then slip between the two.']
creatures[26]='Sinister Cultist'
notes[26]=['They serve archons for rank and power.','Strike mid-prayer for mana and marks.','Drain marked foes with 9 within 4s.']
const pageOf=m=>m.b>=9?m.b+13:m.sentry?15+n:m.b===3?8+n:m.b>3?m.b-1:m.b
function record(m,kill=false){
 let p=pageOf(m)
 if(book[p]<0){book[p]=0;leaf=p}
 if(kill)book[p]++
}
function turn(dir){
 for(let j=1;j<=book.length;j++){let p=(leaf+dir*j+book.length)%book.length;if(book[p]>=0){leaf=p;return}}
}
const keeperNotes=[
 ['Three rays widen to five.','Step sideways after the fan locks.'],
 ['Two fast sparks overtake three slow ones.','Wait for the second wave before returning.'],
 ['Three bolts fly in a narrow fan.','Strafe past the outer ray after lock.'],
 ['Five rays widen to seven.','Use the hall pillars to split the fan.'],
 ['Thirteen spokes become eighteen.','Back away to widen the gaps.'],
 ['Seven bolts leave a line of seven mouths.','The middle bolt reaches you first.'],
 ['Alternating fans gain a ring of sparks.','Find a gap outside the locked fan.']
]
function keeperEntry(h){
 let col=colors[h],time=settings[4]?0:t,round=floor(time/2)%4
 let frame=[0,4,8,9,10,11,4,0][floor(time*4)%8]
 g.drawImage(vestment(h,frame,floor(time*7)%8,inspect82),47,77,208,208)
 label(book[15+h]?'DEFEATED':'SIGHTED',151,298,12,gold)
 label(spheres[h].toUpperCase()+'   /   '+greatHalls[h].toUpperCase(),430,92,12,col)
 label(sentinels[h].toUpperCase(),430,121,22,white,'center','serif')
 keeperNotes[h].forEach((v,j)=>label(v,430,145+17*j,12,j?col:white))
 for(let j=0;j<2;j++){
 let u=351+j*158,v=222
 rect(u-74,174,148,102,'#070818')
 circle(u,v,40,col+'44',false)
 let rays=volley({x:0,y:0,round,weave:{angle:pi/2,low:!!j}},h)
 for(let o of rays){
 let r=hypot(o.u,o.v),d=36/r,x0=u+o.x*16
 stroke(x0,v,x0+o.u*d,v+o.v*d,col+'85',1.4)
 let f=settings[4]?.8:(time%2)/2
 circle(x0+o.u*23*f,v+o.v*23*f,2.4,gold)
 }
 circle(u,v,4,white)
 label((j?'HALF LIFE':'OPENING')+'  /  '+rays.length,u,292,11,col)
 }
}
function journal(){
 let i=leaf,known=book[i]>=0,b=i>=8&&i<22,h=i>=22?n:i>=15?i-15:b?i-8:n,col=i>=22?tint81[i-22]:colors[h]
 rect(0,0,640,360,ink)
 g.drawImage(I.vistas,0,h*180,640,180,0,0,640,180)
 rect(0,0,640,180,'#0b0919a8')
 rect(20,17,600,326,'#b88645');rect(21,18,598,324,'#100c20ed')
 label('✦   THE BOOK OF WATCHERS   ✦',320,44,16,gold,'center','serif')
 label(book.filter(v=>v>=0).length+' / 27',569,43,12,col)
 for(let j=0;j<27;j++)circle(99+j*17,63,j===i?5:3,book[j]<0?'#514052':j===i?white:col)
 for(let j=0;j<4;j++)circle(151,184,75+j*8,col+'55',false)
 if(known&&i>=15&&i<22)keeperEntry(h)
 else if(known){
 let cycle=floor(t*8)%24,f=cycle<16?cycle%8:8+floor((cycle-16)/2)
 g.drawImage(spun82(i>=22?i-7:i,settings[4]?0:f,inspect82),46,77,210,210)
 label(b?spheres[h].toUpperCase()+'   /   '+powers[h].toUpperCase():'WARDEN   /   '+String(i+1).padStart(2,'0'),434,104,12,col)
 label(creatures[i].toUpperCase(),434,138,23,white,'center','serif')
 let lines=b?[lies[h],names[h],tips[h]]:notes[i]
 lines.forEach((v,j)=>label(v,434,174+21*j,12,j==2?col:white))
 rect(305,238,258,1,'#624637')
 label(b?(book[i]?'SEAL BROKEN':'SEAL INTACT'):'DEFEATED   '+book[i],434,263,13,gold)
 }else{label('?',151,207,61,gold);label('Sight a warden to reveal its entry.',430,186,13)}
 label('← →  PAGE     ↑ ↓  ROTATE    /    '+labels82[inspect82]+'      J  CLOSE',320,321,12,white)
}
function motes(){
 for(let j=0;j<43;j++){
 let X=(j*113+sin(clock+j)*14+640)%640,Y=33+((j*71+clock*(n%2?-1:1)*(9+j%13))%280+280)%280
 rect(X,Y,n===2?3:1,n===4?5:2,colors[n]+'75')
 }
}

let directionCache={}
function readAhead(path){
 let turn='',at=0,stair='',riseAt=0,warning=0
 let enemies=new Set(mobs.map(o=>floor(o.y)*W+floor(o.x)))
 for(let i=1;i<min(13,path.length);i++){
 let p=path[i],q=path[i-1],r=path[i+1]
 if(!turn&&r!==undefined&&r-p!==p-q){
 let cross=(p%W-q%W)*(floor(r/W)-floor(p/W))-(floor(p/W)-floor(q/W))*(r%W-p%W)
 turn=cross>0?'RIGHT':cross<0?'LEFT':'BACK';at=i
 }
 if(!stair&&nav.rise&&nav.rise[p]!==nav.rise[q]){
 stair=+nav.rise[p]>+nav.rise[q]?'UP':'DOWN';riseAt=i
 }
 if(!warning&&[p,p-1,p+1,p-W,p+W].some(b=>enemies.has(b)))warning=i
 }
 return {turn,at,stair,riseAt,warning}
}
function trailPanel(guide){
 let {path,signals}=guide
 if(!signals||path.length<2)return
 let {turn,at,stair,riseAt,warning}=signals,quiet=guide.dest.detours
 let base=canRecall()?141:78,c=quiet?jade:gold
 rect(10,base,108,34+(stair?16:0)+(warning?16:0),'#0a0718ed')
 let v=base+13
 label(turn?turn+' IN '+at:path.length>13?'STRAIGHT': 'STRAIGHT ON',64,v,11,c)
 for(let i=1;i<=12;i++){
 let p=path[i],h=p===undefined?0:+(nav.rise?.[p]||0)
 rect(17+(i-1)*8,base+28-h,6,3+h,p===undefined?'#463d54':warning===i?'#ff7664':at===i?white:c)
 }
 v+=33
 if(stair){
 let sign=stair==='UP'?1:-1
 for(let j=0;j<3;j++)rect(16+4*j,v-5+(1-j)*sign*3,5,3,'#91dfff')
 label(stair+' IN '+riseAt,72,v,11,'#91dfff');v+=16
 }
 if(warning)label('FOE AT TILE '+warning,64,v,11,'#ff897e')
}
function guidedPath(){
 if(duel||atlas||!nav||(!nav.target&&!seek&&mobs.length))return
 let dest=nav.target||items.find(o=>o.k===(seek==='ibis'?'cage':'lotus')&&seek)||gate
 let pos=floor(x)+W*floor(y)
 if(directionCache.dest!==dest||directionCache.pos!==pos||directionCache.map!==map){
 directionCache={pos,dest,map,path:route().reverse()}
 }
 return directionCache
}
function riverTrail(c,s,depth){
 let guide=guidedPath()
 if(!guide)return
 let path=guide.path,quill=guide.dest.key==='KeyU'
 guide.signals=readAhead(path)
 let {at,warning}=guide.signals
 for(let i=min(13,path.length-2);i>=0;i--){
 let p=path[i],q=path[i+1],dx=q%W-p%W,dy=floor(q/W)-floor(p/W)
 let u=p%W+.5-x,v=floor(p/W)+.5-y
 let glow=settings[4]||settings[6]?0:(1+cos(clock*4-i*1.3))*.5
 for(let side of [-1,1])for(let j=0;j<=14;j++){
 let f=j/14,h=(.2-.32*f),w=side*.22*f
 let U=u+h*dx-w*dy,V=v+h*dy+w*dx,d=U*c+V*s
 if(d<1.32)continue
 let X=320+330*(V*c-U*s)/d,Y=180+(180+eyeLift-levelAt(x+U,y+V))/d
 if(!(depth[floor(X)]>d))continue
 let r=max(.7,6/d)
 let tint=i&&i===warning?'#ff775d':i&&i===at?white:nav.rise&&nav.rise[p]!==nav.rise[q]?'#91dfff':quill||guide.dest.detours?jade:gold
 circle(X,Y,r*1.9,tint+'32')
 circle(X,Y,r,glow>.84&&tint===gold?white:tint)
 }
 }
}
function canRecall(){
 return mode==='play'&&!duel&&!practice&&!trial&&!mobs.length&&nav?.gateKnown
}
function shortcut(guide){
 if(!guide||guide.dest===gate||!guide.path.length)return null
 let sites=nav.sites.filter(o=>o.active)
 if(guide.siteCount!==sites.length){
 guide.siteCount=sites.length
 let path=route(sites,guide.dest)
 let site=sites.find(o=>floor(o.y)*W+floor(o.x)===path[0])
 let saved=guide.path.length-path.length
 guide.jump=site&&saved>0?{site,saved}:null
 }
 return guide.jump
}
function returnTravel(key){
 if(!canRecall())return
 if(key==='KeyV'){
 x=gate.x;y=gate.y;nav.standBack=false;nav.target=null;seek=false
 rush.left=0;atlas=false;down=false;until=0
 tone(300,840,.36);save();mode='provision';document.exitPointerLock?.()
 return
 }
 let jump=shortcut(guidedPath())
 if(!jump)return notifyPlayer('No shorter shrine route')
 x=jump.site.x;y=jump.site.y;rush.left=0;down=false
 tone(370,890,.34);discover();save()
 notifyPlayer(shrineNames[nav.sites.indexOf(jump.site)]+' shrine   •   '+jump.saved+' tiles saved')
}
function returnPanel(guide){
 let jump=shortcut(guide)
 rect(10,78,108,jump?61:21,ink)
 label('V  GREEN GATE',64,92,11,jade)
 if(!jump)return
 let name=shrineNames[nav.sites.indexOf(jump.site)]
 rect(16,98,96,1,'#926e39')
 label('Y  '+name.toUpperCase(),64,114,11,gold)
 label('Save '+jump.saved+' tiles',64,130,10,white)
}
function direction(){
 let guide=guidedPath()
 if(!guide)return
 let {dest,path}=guide
 let key=nextLock()
 if(key&&path.at(-1)===floor(key.y)*W+floor(key.x))dest={title:lockNames[key.id]+' key'}
 if(!path.length&&nextLock()){rect(9,39,128,22,ink);label('LOCKED   /   X KEY',73,54,11,gold)}
 if(!path.length)return
 let next=path[1]??path[0]
 for(let j=2;j<min(path.length,8);j++){
 if(path[j]-path[j-1]!==path[1]-path[0])break
 next=path[j]
 }
 let dir=Math.atan2(floor(next/W)+.5-y,next%W+.5-x)-a
 let title=dest.title||(dest===gate?'Gate':dest.k==='lotus'?'Lotus':dest.k==='cage'?'Ibis':dest.site!==undefined?shrineNames[dest.site]:'Pin')
 rect(10,39,108,37,ink)
 g.save();g.translate(29,57);g.rotate(dir)
 g.beginPath();g.moveTo(0,-13);g.lineTo(9,9);g.lineTo(0,5);g.lineTo(-9,9);g.closePath();g.fillStyle=gold;g.fill();g.restore()
 label(title.toUpperCase(),78,54,12,gold)
 label((path.length-1)+' tiles',78,68,10,white)
 trailPanel(guide)
 if(canRecall())returnPanel(guide)
}

