function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function label(s,x,y,size,c=white,align='center',font='monospace'){g.textAlign=align;g.font='bold '+size+'px '+font;g.fillStyle=c;g.fillText(s,x,y)}
function circle(x,y,r,c,fill=true){g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=g.strokeStyle=c;fill?g.fill():g.stroke()}
function sound(k){if(!muted&&settings[3]){let u=I[k].cloneNode();u.volume=.23*settings[3]/7;u.play().catch(()=>{})}}
let altar=0,lights=0,hint=-1
const offerings=['','30 life','15 mana','One ankh','Seven sparks']
function flipLamp(i){return (1<<i)|(1<<((i+6)%7))|(1<<((i+1)%7))}
function initialLights(i){
 let dice=randomFor(420+i),mask=127,keys=[0,1,2,3,4,5,6]
 for(let j=0;j<=i;j++)mask^=flipLamp(keys.splice(dice(keys.length),1)[0])
 return mask
}
function lampHint(){
 for(let m=1;m<128;m++){
 let v=lights
 for(let i=0;i<7;i++)if(m>>i&1)v^=flipLamp(i)
 if(v===127)return Math.log2(m&-m)
 }
}
function petition(){
 let i=nearbySite()
 if(i<1||nav.sites[i].blessed)return
 altar=i;lights=initialLights(i);hint=-1;mode='lamps';down=false
 if(document.pointerLockElement)document.exitPointerLock()
}
function touchLamp(i){
 lights^=flipLamp(i);hint=-1;tone(240+i*55,440+i*55,.22)
 if(lights!==127)return
 nav.sites[altar].blessed=true
 if(path128){shots=[];rush.silk=0}else{mana+=2;hp=min(lifeLimit(),hp+5)}
 if(altar===1)hp=min(lifeLimit(),hp+30)
 if(altar===2)mana+=15
 if(altar===3)relics++
 if(altar===4)sparks=7
 ward=max(ward,2);mode='play';tone(440,990,.7)
 notifyPlayer(shrineNames[altar]+' restored  /  '+offerings[altar]);save()
}
function lampPos(i){let b=2*pi*i/7-pi/2;return [170+104*cos(b),179+104*sin(b)]}
function sanctuary(){
 sky();rect(0,0,640,360,'#09061ab8')
 for(let r of [75,80,104,128,132])circle(170,179,r,'#987449',false)
 for(let i=0;i<7;i++){
 let [u,v]=lampPos(i),lit=lights>>i&1
 circle(u,v,22,i===hint?jade:lit?gold:'#846483')
 circle(u,v,20,lit?'#aa5524':'#211730')
 circle(u,v,16,lit?gold:'#382442')
 label(i+1,u,v+6,17,lit?ink:white)
 if(i===hint)circle(u,v,26,jade,false)
 }
 bird(n,170,161,90)
 label(lights.toString(2).split('1').length-1+' / 7',170,218,15,gold)
 rect(314,57,309,242,'#100a20ec')
 label(spheres[n].toUpperCase()+'   /   '+shrineNames[altar].toUpperCase(),469,86,12,jade)
 label('Seven Lamps',469,124,29,gold,'center','serif')
 label('Light every lamp in the circle.',469,157,13,white)
 label('Each press flips that lamp',469,184,12,white)
 label('and both of its neighbors.',469,201,12,white)
 label('GIFT   /   '+offerings[altar].toUpperCase(),469,246,14,gold)
 label('In court   /   '+(altar+3)+'   '+miracles[altar],469,270,12,jade)
 label('1–7  Press lamp     H  Hint     R  Reset     ESC  Leave',320,351,12,white)
}
function sky(){
 let grad=g.createLinearGradient(0,0,0,360);grad.addColorStop(0,ink);grad.addColorStop(.7,'#38203d');grad.addColorStop(1,'#b05036');rect(0,0,640,360,grad)
 for(let i=0;i<180;i++)rect(i*137%640,i*i*17%349,1,1,i%3?gold:white)
 for(let i=0;i<9;i++)circle(467,166,103+i*12,'#79503f',false)
 for(let i=0;i<7;i++){let b=pi+i*pi/6;circle(467+143*cos(b),166+143*sin(b),5,gold)}
 g.drawImage(I.min,307,16+(settings[4]?0:3*sin(t)),320,320)
 rect(0,336,640,24,ink)
}
let spell=0,mana=24,items=[],relics=0,ward=0,stash=null
const spells=['TIDE','CINDER','ECLIPSE','PRISM','SIPHON'],hues=[jade,'#ff7746','#c395ff','#73dcff','#ff547e'],cost=[0,3,5,4,3]
let flock=[],guard=false,melody=[],played=0,beatAt=-1,lit=-1,ring=0,songTime=0,miss=false
const canticles=['The ink runs. A name returns to the page.','The river flows through an open hand.','A second light makes the water brighter.','The sun crosses the courtyard unbidden.','The body remembers the joy of flight.','A new voice changes the old refrain.','The last ring opens to an endless sky.']
const notesHz=[293.66,349.23,440,523.25],chords=['#6ef1ff','#ffbb52','#fe8de0','#89fba2']
function bird(row,u,v,size){
 g.drawImage(I.ibis,160*floor(t*8%8),160*row,160,160,u-size/2,v-size/2,size,size)
}
function nearby(){return items.find(o=>o.k==='cage'&&dist(o)<1.7&&clear(o))}
function sing(k){
 lit=k;ring=.36
 let f=notesHz[k]*[1,1.125,1.25,1.334,1.5,1.667,2][n]
 tone(f,f,.8,.14);tone(f*2,f*2,.46,.04)
}
function listen(failed=false){
 let pick=randomFor(407)
 melody=Array.from({length:3+floor(n/2)},()=>pick(4))
 if(melody.every(v=>v===melody[0]))melody[1]=(melody[0]+1)%4
 songTime=failed?-.95:-.45;miss=failed;lit=beatAt=-1;played=ring=0;mode='song';down=false
}
function leaveSong(){
 mode='play';down=false;timer=0;save()
}
function answerSong(k){
 if(mode!='song'||beatAt<melody.length)return
 if(k!==melody[played]){tone(190,110,.33);listen(true);return}
 sing(k)
 if(++played===melody.length){
 flock[n]=true;items=items.filter(o=>o.k!='cage');mana+=18;seek=false
 mode='freed';save()
 }}
function hymn(dt){
 let free=mode=='freed'
 if(!free){
 songTime+=dt;ring-=dt
 let index=floor(songTime/.62)
 if(index>beatAt&&index<melody.length){beatAt=index;miss=false;sing(melody[index])}
 if(index>=melody.length)beatAt=melody.length
 }
 let listening=beatAt<melody.length
 rect(0,0,640,360,ink);g.drawImage(I.vistas,80,n*180,640,180,0,0,640,180)
 rect(0,0,640,180,'#0d091d9f')
 label(spheres[n].toUpperCase()+'   ✦   SONG '+(n+1)+' OF 7',320,31,12,gold)
 label(free?'The ibis takes flight':'The captive ibis',320,65,27,white,'center','serif')
 if(free){
 bird(n,320,148,158)
 label(canticles[n],320,242,14,colors[n])
 label(path128?'A cage opens. Neither bird nor keeper is fixed.':'Logos Commonwealth • Each freed voice shelters another.',320,267,12)
 label('+18 mana • Ibis shields the first court hit.',320,287,12)
 label('ENTER   /   RETURN',320,330,13,gold);return}
 bird(n,320,125,100);g.drawImage(I.cage,265,72,110,110)
 label(miss?'Listen again. The song is unchanged.':listening?'Remember the order of the lights.':'Repeat the song with 1–4 or click the lights.',320,201,13,white)
 for(let i=0;i<4;i++){
 let u=170+100*i,c=chords[i],on=lit===i&&ring>0
 if(on)circle(u,250,37,c+'66')
 circle(u,250,30,ink);circle(u,250,28,c,false);circle(u,250,22,on?c:c+'33')
 label(i+1,u,257,20,on?ink:c)}
 for(let i=0;i<melody.length;i++){
 let u=320+(i-(melody.length-1)/2)*27
 circle(u,304,8,i<played?chords[melody[i]]:listening&&beatAt===i?white:'#614e69')
 if(i<played)label(melody[i]+1,u,308,11,ink)}
 label('R  REPLAY      •      ESC  LEAVE      •      M  SOUND '+(muted?'OFF':'ON'),320,340,11,gold)
}

function gather(dt){
 let follow=false
 ward=max(0,ward-dt)
 items=items.filter(o=>{
 if(o.k=='cage'||o.k=='torch'||dist(o)>.48||!clear(o))return true
 if(o.k==='quill'){
 nav.quills=min(3,(nav.quills||0)+1)
 msg='Feathers of Ma’at   '+nav.quills+'/3   •   +1 per opening hit'
 tone(440,700+nav.quills*110,.42)
 if(nav.target?.key==='KeyU'){nav.target=null;follow=true}
 }
 if(o.k=='lotus'){if(path128){rush.silk=0;ward=max(ward,2)}else{hp=min(lifeLimit(),hp+7);mana+=2}flowers++;seek=false;cd=0;msg='Lotus '+flowers+' / 7    •    Blessing restored    •    Faster recharge'}
 if(o.k=='flask'){if(hp>=lifeLimit())return true;hp=min(lifeLimit(),hp+40);msg='Crimson draught   +40 life'}
 if(o.k=='gem'){mana+=15;msg='Star crystal   +15 mana'}
 if(o.k=='relic'){relics++;msg='Ankh found   /   R grants shelter'}
 timer=2;return false})
 if(follow&&items.some(o=>o.k==='quill'))scout('KeyU')
}
const mosaics=[]
function mosaic(i){
 if(mosaics[i])return mosaics[i]
 let b=document.createElement('canvas').getContext('2d')
 b.drawImage(I.slab,0,0,128,128)
 b.fillStyle=colors[i]+'18';b.fillRect(0,0,128,128)
 b.translate(64,64)
 b.strokeStyle=colors[i]+'65';b.lineWidth=1.4
 const ornaments=[
 'M0 -27 A27 27 0 1 0 21 17 A24 24 0 0 1 0 -27Z',
 'M0 -29 L0 23 M-23 24 H23 M-27 -12 H27 M-20 -12 l-9 19 q9 12 18 0Z M20 -12 l-9 19 q9 12 18 0Z',
 'M-32 0 Q0 -32 32 0 Q0 32 -32 0Z M-12 0 A12 12 0 1 0 12 0 A12 12 0 1 0 -12 0',
 'M-25 17 L-31 -18 L-13 0 L0 -25 L13 0 L31 -18 L25 17Z M-25 10 H25',
 'M-22 -26 H22 V19 H-22Z M-30 -4 H-16 V8 H16 V-4 H30 V26 H20 V19 H-20 V26 H-30Z M0 -19 L8 -9 L0 1 L-8 -9Z',
 'M-27 -11 Q0 -25 27 -11 M-27 11 Q0 25 27 11 M-24 -5 V5 M-16 -9 V9 M-8 -13 V13 M0 -16 V16 M8 -13 V13 M16 -9 V9 M24 -5 V5',
 'M-18 0 A18 18 0 1 0 18 0 A18 18 0 1 0 -18 0 M-31 11 Q-35 3 0 -6 Q34 -17 31 -11 Q30 -5 0 6 Q-31 17 -31 11Z']
 b.stroke(new Path2D(ornaments[i]))
 b.strokeStyle='#be975f68'
 b.beginPath();b.arc(0,0,36,0,2*pi);b.stroke()
 for(let j=0;j<4;j++){
 b.stroke(new Path2D('M-64 -59 H64 M-45 0 L0 -45 L45 0 M-53 -53 H-17 L-53 -17Z'))
 b.strokeStyle=colors[i]+'48'
 b.stroke(new Path2D('M-46 -46 H-34 L-46 -34Z'))
 b.strokeStyle='#be975f68';b.rotate(pi/2)
 }
 return mosaics[i]=b.getImageData(0,0,128,128).data
}
const inlay115=[[117,239,255],[255,205,104],[122,245,175],[255,145,84],[231,122,255],[142,171,255],[255,91,64]]
const sun114=[255,176,39],jade114=[35,238,198],ash114=[156,142,177]
function shrineHalo(o,c,s,depth){
 let i=nav.sites.indexOf(o),col=o.blessed?gold:o.active?jade:'#d9c6ff'
 let u=o.x-x,v=o.y-y,d=u*c+v*s
 if(d<.85||d>12)return
 let X=320+330*(v*c-u*s)/d
 if(!(depth[floor(X)]>d))return
 let Y=180+(eyeLift-levelAt(o.x,o.y)-236)/d
 if(Y>46&&X>18&&X<622){
 circle(X,Y,11,ink);circle(X,Y,10,col,false)
 label(i+1,X,Y+4,13,col)
 }
 if(o.active&&!settings[4]&&!settings[6])for(let j=0;j<12;j++){
 let t=(clock*.36+j/12)%1,q=X+167*sin(j*5+t)/d
 if(depth[floor(q)]>d)circle(q,Y+(365-300*t)/d,max(1,5/d),col)
 }
}
let ground=g.createImageData(640,145)
function pavement(c,s){
 let base=mosaic(n),field=nav?.terrain?worldArt():null
 let buf=ground.data,k=0,seal=duel&&mobs.length&&boss?.seal
 let heat=seal?1-min(1,seal.left/2.6):0
 for(let j=1;j<=145;j++){
 let z=180/j,U=x+z*(c+320/330*s),V=y+z*(s-320/330*c),f=.19+j*.0055
 for(let i=0;i<640;i++,U-=z*s/330,V+=z*c/330){
 let p=(((floor(V*44)&127)*128)+(floor(U*44)&127))*4
 let id=field&&z<24?nav.terrain[floor(V+((p>>2)%13-6)*.036)]?.[floor(U+((p>>6)%11-5)*.04)]:3
 let tile=id<3?field[id].ground:base
 buf[k++]=tile[p]*f+10;buf[k++]=tile[p+1]*f+4;buf[k++]=tile[p+2]*f+15;buf[k++]=255
 if(seal&&z<24){
 let edge=sealEdge(seal,U,V)
 if(edge<0){
 let rim=edge>-.068,line=abs(edge*3-Math.round(edge*3))<.065
 let glyph=abs(abs((U+V)*1.5%1-.5)+abs((U-V+64)*1.5%1-.5)-.38)<.045
 buf[k-4]+=rim?225:73+heat*46+(line?56:glyph?35:0)
 buf[k-3]+=rim?145:line?28:0
 buf[k-2]+=rim?43:17
 }
 }
 }}
 g.putImageData(ground,0,181)
}
