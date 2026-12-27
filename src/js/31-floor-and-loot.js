function terraceFloor(c,s){
 let surfaces=stone103();if(!fabric104)ceiling104(c,s,null)
 let rite=mobs.find(m=>m.rite)?.rite,shade=rite&&[[58,219,125],[74,167,255],[255,95,32],[206,92,252]][rite.id]
 wet102=false;mask102.data.fill(0)
 let {light,stride,water,shade102}=grow(),phase99=settings[4]?0:floor(clock*8)
 let buf=ground.data,heights=nav.rise,stone=steps112()
 eyeLift=0
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
 let u=x+i*.26,v=y+j*.26
 eyeLift+=(wall(u,v)?levelAt(x,y):levelAt(u,v))/9
 }
 for(let i=0;i<640;i++){
 let h=(i-320)/330,u=c-h*s,v=s+h*c,X=floor(x),Y=floor(y),sx=Math.sign(u),sy=Math.sign(v),U=abs(1/u),V=abs(1/v),A=(u>0?X+1-x:x-X)*U,B=(v>0?Y+1-y:y-Y)*V,j=145
 while(j>0){
 let dx=A<=B,d=dx?A:B,l=+heights[Y*W+X],top=180+eyeLift-24*l,end=floor(top/d)
 let m=dx?X+sx:X,b=dx?Y:Y+sy,stop=wall(m,b),next=stop?l:+heights[b*W+m]
 let slope=habitat.slopes[Y*W+X],zone=+nav.terrain[Y][X],room=habitat.crypts[Y*W+X]||nav.houses?.list[nav.houses.cells[Y*W+X]-1],court=nav.houses?.courts?.[Y*W+X],mats=surfaces[room||court?3:zone]
 for(;j>max(0,stop?0:end);j--){
 let z=top/j,P=x+z*u,Q=y+z*v,tile=mats[z>3.7?1:0],p=((floor(Q*54)&511)*512+(floor(P*54)&511))*4,k=((j-1)*640+i)*4
 let f=.21+.78*min(1,1.45/z),edge=(j-end)*d
 if(room&&(X===room.x||Y===room.y)&&!l){
 tile=fabric104;p=((room.id*128+(floor(Q*128)&127))*640+512+(floor(P*128)&127))*4
 }
 if(slope){
 let h=abs(slope)===1,along=h?P:Q,across=h?Q:P
 let q=((zone*152+(floor((slope>0?-along:along)*128)&127))*384+(floor(across*128)&127))*4
 for(let t=0;t<3;t++)buf[k+t]=stone[q+t]*f
 }else{
 let rim=nav.bars[b*W+m]&&edge<75?1-edge/75:0
 buf[k]=tile[p]*f+10+rim*54;buf[k+1]=tile[p+1]*f+4+rim*38;buf[k+2]=tile[p+2]*f+15+rim*20
 if(!room&&!court&&z<8&&(!stop||j>end)){
 let U=P-X-.5,V=Q-Y-.5
 for(let axis=0;axis<2;axis++){
 let offset=axis?V:U,weight=abs(offset)-.12
 if(weight<=0)continue
 let dir=offset>0?1:-1,other=axis?+nav.terrain[Y+dir][X]:+nav.terrain[Y][X+dir]
 if(other===zone)continue
 let blend=min(.5,weight*1.32),alt=surfaces[other][z>3.7?1:0]
 for(let ch=0;ch<3;ch++)buf[k+ch]+=(alt[p+ch]-tile[p+ch])*blend*f
 }
 }
 }
 if(!stop||j>end){
 let off=(floor(Q*12)*stride+floor(P*12))*3
 let code=room?0:water[off/3]
 if(code){
 let id=(code-1)>>3,style=(code-1)&3,swap=(code-1)&4,pal=banks99[id]
 let U=swap?Q:P,V=swap?P:Q
 let a=floor(U*36),b=floor(V*36),glow=1,rgb
 if(style<2){
 let wave=sine102[(a*3+b*13+phase99*5)&255]+sine102[(a*7-b*9-phase99*4)&255]+sine102[(a+b*5+phase99*3)&255]
 rgb=pal[style||wave>2.61?1:0]
 glow=(1.12+wave*.16+((a*3+b*11)%17)*.009)*(.55+f*.48)
 let radius=habitat.ripples[off/3]
 if(radius){
 let crest=sine102[(radius*8-(settings[6]?0:phase99*16))&255]
 glow*=1+.22*crest
 glow+=.32*max(0,crest)**3+.35*max(0,1-radius/20)
 }
 if(!style&&l===0){wet102=true;mask102.data[k+3]=id===2?29:min(130,58+z*8+wave*9)}
 }else{
 let row=floor(b/11),seam=b%11
 let g1=sine102[(a*2+row*63)&255]+sine102[(a*7+row*157)&255]*.3
 let grain=sine102[(floor(V*130)*27+floor(g1*11))&255]
 let grit=((a*31+b*17+a*b*11)%47)/47-.5
 let split=(a+row*29)%103
 rgb=pal[2]
 glow=(style===3?1.24:seam===0?.24:seam===1?1.42:seam===10?.65:1.0)*f
 glow*=1+grit*.17+(id===0?grain*.17+g1*.07:(tile[p]-75)*.002+grit*.14)
 if(id!==0&&split===0)glow*=.42
 if(style===3&&b%11===3)rgb=[232,188,90]
 }
 buf[k]=rgb[0]*glow;buf[k+1]=rgb[1]*glow;buf[k+2]=rgb[2]*glow
 }
 let occlusion=.38+.72*shade102[off/3]/255
 buf[k]*=occlusion;buf[k+1]*=occlusion;buf[k+2]*=.16+.86*occlusion
 buf[k]+=light[off];buf[k+1]+=light[off+1];buf[k+2]+=light[off+2]
 let mark=habitat.court115[off/3]
 if(mark&&!slope&&!room&&!code){
 let tint=nav.hall.claimed?jade114:mark===3?sun114:inlay115[n],strength=mark===1?.085:.78
 for(let ch=0;ch<3;ch++)buf[k+ch]=buf[k+ch]*(1-strength*.82)+strength*tint[ch]*(.41+.59*f)
 }
 let seal114=habitat.seals114[off/3]
 if(seal114&&!slope){
 let site=nav.sites[(seal114-1)>>1],color=site.blessed?sun114:site.active?jade114:ash114
 let strength=seal114%2?.17:.83
 for(let h=0;h<3;h++)buf[k+h]=buf[k+h]*(1-strength*.72)+color[h]*strength*(.45+.55*f)
 }
 }
 if(rite){
 let e=edge79(rite,P,Q)
 if(e<=0){
 let band=e>-.07||abs((P+Q)*3-Math.round((P+Q)*3))<.057
 let intensity=band?1:.28+.22*(2-rite.left)
 for(let l=0;l<3;l++)buf[k+l]=buf[k+l]*.57+shade[l]*intensity+(e>-.04?85:0)
 }
 }
 buf[k+3]=255
 }
 if(stop)break
 if(next>l){
 let w=(dx?y+d*v:x+d*u)*5,frac=w-floor(w)
 for(;j>0&&j*d>top-24;j--){
 let k=((j-1)*640+i)*4,r=top-j*d,f=1/(1+d*.16)
 let q=((+nav.terrain[b][m]*152+151-min(23,max(0,floor(r))))*384+(floor(w*25.6)&127))*4
 buf[k]=stone[q]*f;buf[k+1]=stone[q+1]*f;buf[k+2]=stone[q+2]*f;buf[k+3]=255
 }
 }
 X=m;Y=b;if(dx)A+=U;else B+=V
 }
 }
 g.putImageData(ground,0,181)
}
function drawKey(X,Y,H,id){
 let c=lockColors[id]
 g.save();g.translate(X,Y);g.scale(H/30,H/30)
 for(let r=22;r>=10;r-=3)circle(0,0,r,c+'18')
 g.rotate(.65)
 for(let [w,col] of [[6,ink],[3,c],[1,white]]){
 g.lineWidth=w;g.strokeStyle=col;g.beginPath();g.arc(0,-8,6,0,pi*2);g.moveTo(0,-2);g.lineTo(0,12);g.lineTo(6,12);g.moveTo(0,7);g.lineTo(4,7);g.stroke()
 }
 g.restore()
}
const jewelTones=['#60ffc0','#88dfff','#ff8863','#ea9aff']
function huntChest(){
 let list=nav.chests.filter(o=>!o.open)
 if(!list.length)return notifyPlayer('All four treasures recovered')
 let p=route(list)[0],dest=list.find(o=>floor(o.x)+floor(o.y)*W===p)
 if(!dest){seekLock();return}
 seek=false;nav.target={x:dest.x,y:dest.y,key:'Chest',title:'Treasure'}
 notifyPlayer(spiritNames[dest.id]+'   /   '+['Life','Mana','Ward','Ankh'][dest.id])
}
let bonds77=[0,0,0,0]
function rank77(i){return bonds77[i]>=18?2:bonds77[i]>=6?1:0}
function gift77(i){
 let r=rank77(i)
 return ['+'+(3+r)+' life','+'+(2+r)+' mana','E cooldown -'+(2+r)+'s',(1+r*.25)+'s of ward'][i]
}
function stars77(i,u,v){
 let level=rank77(i),c=jewelTones[i],p=bonds77[i],limit=level===0?6:18
 for(let j=0;j<3;j++){
 let X=u-15+15*j
 for(let k=-4;k<=4;k++)rect(X-4+abs(k),v+k,9-2*abs(k),1,j<=level?c:'#504462')
 }
 rect(u-58,v+10,116,3,'#45384f')
 rect(u-58,v+10,116*min(1,(p-(level?6:0))/(limit-(level?6:0))),3,c)
 label(level===2?'MASTERED':p+' / '+limit+' wardens',u,v+27,11,level===2?gold:white)
}
let wheel78=null
function canWheel(){
 return mode==='play'&&!atlas&&!duel&&!trial&&!practice&&nav?.chests&&panel<0&&!guide&&!ledger
}
function cycle78(step){
 let i=escort76()
 if(i<0)return notifyPlayer('C  Track your first spirit chest')
 for(let j=1;j<4;j++){
 let v=(i+step*j+4)%4
 if(nav.chests[v].open)return escortKey('Digit'+(v+1))
 }
 notifyPlayer('C  Track another spirit chest')
}
function open78(button){
 if(!canWheel())return
 wheel78={button,slot:-1,u:0,v:0};down=false;until=0;mode='wheel'
}
function close78(cancel=false){
 let i=wheel78.slot
 wheel78=null;mode='play';down=false
 if(cancel||i<0)return
 if(nav.chests[i].open)escortKey('Digit'+(i+1))
 else notifyPlayer('Spirit locked   /   0  Track its chest')
}
function point78(u,v){
 let r=hypot(u,v),s=min(1,117/max(1,r))
 wheel78.u=u*s;wheel78.v=v*s
 wheel78.slot=r<35?-1:(Math.round(Math.atan2(v,u)*2/pi)+5)%4
}
function wheelPage(){
 scene()
 rect(0,0,640,360,'#060619bd')
 for(let r of [69,74,122,126])circle(320,177,r,'#83634d',false)
 for(let i=0;i<4;i++){
 let z=i*pi/2-pi/2,c=jewelTones[i],on=i===wheel78.slot,open=nav.chests[i].open
 let u=320+cos(z)*166,v=177+sin(z)*102
 let edge=on?white:open?c:'#615776'
 rect(u-70,v-43,140,86,edge);rect(u-68,v-41,136,82,on?'#38294a':'#100d21')
 if(i===escort76())rect(u-30,v-43,60,4,gold)
 label(['W','D','S','A'][i],u-53,v-24,12,edge)
 if(open)label(['I','II','III'][rank77(i)],u+50,v-24,11,c)
 visitSpirit(i,u,v-14,57,i+1)
 label(spiritNames[i],u,v+16,14,white,'center','serif')
 label(open?gift77(i):'LOCKED',u,v+33,11,edge)
 }
 let i=wheel78.slot
 circle(320,177,55,ink);circle(320,177,54,i<0?gold:jewelTones[i],false)
 label(i<0?'CHOOSE':!nav.chests[i].open?'LOCKED':i===escort76()?'ACTIVE':'RELEASE',320,174,13,i<0?gold:jewelTones[i])
 label(i<0?'A SPIRIT':!nav.chests[i].open?'0  DETAILS':i===escort76()?'SPIRIT':'TO SWITCH',320,190,11,white)
 if(i>=0)circle(320+wheel78.u,177+wheel78.v,4,white)
 rect(0,326,640,34,ink)
 label('Mouse or WASD    /    Release to choose    /    Esc cancels',320,344,12,white)
}
function escort76(){
 if(duel||practice||trial||!nav?.chests)return -1
 let i=nav.escort??nav.chests.findIndex(o=>o.open)
 return nav.chests[i]?.open?i:-1
}
function favor76(){
 let i=escort76()
 if(i<0)return
 let prior=rank77(i)
 bonds77[i]=min(18,bonds77[i]+1)
 let r=rank77(i),before=[hp,mana,cd,ward][i]
 if(i===0)hp=min(lifeLimit(),hp+3+r)
 if(i===1)mana+=2+r
 if(i===2)cd=max(0,cd-2-r)
 if(i===3)ward+=1+r*.25
 let gain=Math.abs([hp,mana,cd,ward][i]-before)
 if(gain>0){
 nav.favorAt=clock
 nav.favorText=['+'+gain+' LIFE','+'+(2+r)+' MANA',cd?'E -'+(2+r)+'s':'E READY','+'+(1+r*.25)+'s WARD'][i]
 }
 if(r>prior){
 tone(390,1170,.8);notifyPlayer(spiritNames[i]+'  '+(r===2?'III':'II')+'   /   '+gift77(i))
 }
}
function escortKey(k){
 if(['Digit0','Escape','Enter'].includes(k)){mode='play';down=false;return}
 if(!/^Digit[1-4]$/.test(k))return
 let i=+k[5]-1,o=nav.chests[i]
 mode='play';down=false
 if(!o.open){
 nav.target={x:o.x,y:o.y,key:'Chest',title:'Chest'};seek=false;directionCache={}
 notifyPlayer('Trail to '+spiritNames[i])
 }else{
 nav.escort=i;delete nav.favorAt
 tone(370,760,.42);notifyPlayer(spiritNames[i]+'   /   '+gift77(i))
 }
 save()
}
function escortPage(){
 let active=escort76()
 rect(0,0,640,360,'#0e0a1c')
 for(let j=0;j<120;j++)rect(j*149%640,j*71%360,1,1,'#78607e')
 label('HEAVEN 0'+(n+1)+'    /    '+spheres[n].toUpperCase(),320,24,12,gold)
 label('Winged Companions',320,55,28,white,'center','serif')
 label('Defeat 6 and 18 wardens with a spirit to strengthen its gift.',320,77,12,jade)
 nav.chests.forEach((o,i)=>{
 let u=92+i*152,c=jewelTones[i],on=active===i
 rect(u-72,94,144,223,on?c:'#4a3852')
 rect(u-71,95,142,221,on?'#172932':'#1c152c')
 label(lands[i].toUpperCase(),u,114,11,c)
 circle(u,161,37,c+'32',false);circle(u,161,32,c+'37',false)
 visitSpirit(i,u,161,90,i+1)
 label(spiritNames[i],u,216,15,white,'center','serif')
 label(gift77(i),u,236,12,c)
 stars77(i,u,247)
 rect(u-65,282,130,26,on?c:'#36294a')
 label((i+1)+'  '+(on?'ACTIVE':o.open?'CHOOSE':'TRACK CHEST'),u,299,12,on?ink:gold)
 })
 label('1–4 Choose   •   Hold ` for wheel   •   [ ] Cycle   •   0 Return',320,349,12,gold)
 label('Ranks last all run. Reopen each chest in the next heaven.',320,331,12,white)

}
function escortHud(){
 if(!nav?.chests||duel||atlas||triad||trial||practice)return
 let i=escort76(),lit=i>=0&&clock-nav.favorAt<1.5
 if(i<0&&!detail())return
 rect(10,213,108,32,ink)
 if(i<0){label('0   SPIRITS',64,233,11,gold);return}
 visitSpirit(i,31,229,34,1)
 for(let j=0;j<3;j++)rect(54+j*17,238,14,2,j<=rank77(i)?jewelTones[i]:'#45384f')
 label(lit?nav.favorText:'0  '+['MOTH','BAT','BIRD','SCARAB'][i],80,232,10,jewelTones[i])
}
function collectChest(){
 for(let o of nav?.chests||[])if(!o.open&&dist(o)<.86&&clear(o)){
 o.open=true
 if(nav.escort===undefined)nav.escort=o.id
 if(nav.target?.key==='Chest'&&nav.target.x===o.x&&nav.target.y===o.y)nav.target=null
 let reward=['+35 life','+24 mana','+12 seconds of ward','+1 Ankh'][o.id]
 if(o.id===0){
 if(hp>=lifeLimit()){ward+=6;reward='+6 seconds of ward'}
 else hp=min(lifeLimit(),hp+35)
 }
 if(o.id===1)mana+=24
 if(o.id===2)ward+=12
 if(o.id===3)relics++
 let count=nav.chests.filter(b=>b.open).length
 if(count===4){relics+=2;reward+='   ✦   Set complete +2 Ankhs'}
 tone(380,930,.45);tone(570,1395,.6)
 notifyPlayer(count+'/4   '+lands[o.id]+'   /   '+reward);save()
 }
}
const caskets=[]
function casket(o,X,Y,h){
 let k=o.id+(o.open?4:0),c=jewelTones[o.id]
 if(!caskets[k]){
 let b=document.createElement('canvas');b.width=b.height=64
 let r=b.getContext('2d')
 function box(x,y,w,h,t){r.fillStyle=t;r.fillRect(x,y,w,h)}
 function gem(x,y,z,t){for(let j=-z;j<=z;j++)box(x-z+abs(j),y+j,2*(z-abs(j))+1,1,t)}
 let dark='#190e23',brass='#bf7430',pale='#ffe396'
 function plate(x,y,w,h){
 box(x,y,w,h,dark);box(x+1,y+1,w-2,h-2,brass);box(x+1,y+1,w-2,1,pale);box(x+1,y+2,1,h-3,'#ffbd54')
 }
 if(o.open){plate(6,11,52,28);box(9,14,46,22,'#331733');box(12,17,40,17,dark)}
 else{
 for(let i=0;i<15;i++){
 let w=floor(Math.sqrt(1-(i/15)**2)*8)
 box(13-w,33-i,38+2*w,2,dark);box(15-w,33-i,34+2*w,1,['#472034','#692941','#a64a36','#63213c','#38172b'][floor(i/3)])
 }
 for(let x of [12,45])plate(x,19,7,17)
 plate(11,18,42,4)
 }
 box(5,34,54,26,dark)
 for(let j=0;j<4;j++)box(7,36+j*5,50,4,['#793431','#572038','#622431','#401629'][j])
 for(let x of [6,14,44,52]){plate(x,35,6,23);for(let v of [39,51])box(x+2,v,2,2,pale)}
 plate(5,33,54,5);plate(5,55,54,5)
 for(let x of [8,49])plate(x,59,7,4)
 gem(32,36,12,dark);gem(32,36,10,pale);gem(32,36,9,brass);gem(32,36,7,dark)
 if(!o.open){gem(32,36,5,c);gem(31,34,2,'#fff')}
 caskets[k]=b
 }
 g.save();g.translate(X,Y);g.scale(h/64,h/64)
 g.fillStyle='#10071ba8';g.beginPath();g.ellipse(0,-2,32,4,0,0,pi*2);g.fill()
 if(!o.open){
 let glow=g.createRadialGradient(0,-34,3,0,-34,47);glow.addColorStop(0,c+'ba');glow.addColorStop(1,c+'00')
 g.fillStyle=glow;g.fillRect(-47,-81,94,94)
 for(let j=0;j<10;j++){
 let u=sin(j*49)*26,v=-45-(j*13+(settings[4]?0:clock*14))%32
 rect(u-2,v,5,1,c);rect(u,v-2,1,5,white)
 }
 }
 g.drawImage(caskets[k],-32,-64);g.restore()
}
const signs70=['SUN','REED','MOON','STAR'],inks70=['#ffc95a','#65ebaf','#8ddcff','#e6a2ff']
function veilOrder(){
 let pick=randomFor(7070)
 function shuffle(v){for(let j=v.length-1;j;j--){let i=pick(j+1);[v[j],v[i]]=[v[i],v[j]]}return v}
 return [shuffle([0,1,2,3]),shuffle([0,1,2])]
}
function mark70(id,x,y,r){
 let c=inks70[id]
 g.save();g.translate(x,y);g.scale(r/16,r/16)
 circle(0,0,16,'#100d20');circle(0,0,16,c,false)
 if(id===0){circle(0,0,6,c);for(let j=0;j<12;j++){g.rotate(pi/6);stroke(0,9,0,13,c,1.6)}}
 if(id===1){stroke(0,11,0,-11,c,2);for(let i of [-1,1])for(let j of [-3,4])stroke(0,j+3,i*7,j-4,c,2)}
 if(id===2){circle(-1,0,10,c);circle(3,-3,9,'#100d20');circle(7,2,1.4,c)}
 if(id===3){for(let i=0;i<8;i++){g.rotate(pi/4);stroke(0,0,0,i%2?12:8,c,2)}circle(0,0,4,white)}
 g.restore()
}
function verseKey(k){
 let seq=nav.verse??=[]
 if(k==='Escape'||k==='KeyN'){mode='play';down=false;save();return}
 if(nav.chanted||!nav.hidden.every(o=>o.open))return
 if(k==='Backspace')seq.pop()
 if(k==='KeyR')seq.length=0
 if(/^Digit[1-4]$/.test(k)){
 let id=+k[5]-1
 if(seq.length===4)seq.length=0
 if(seq.includes(id))return
 seq.push(id);tone(250+id*70,450+id*95,.23)
 if(seq.length===4&&seq.join()===veilOrder()[0].join()){
 nav.chanted=true;relics++;sparks=7;tone(392,1176,1)
 }
 }
 mode='play';save();mode='verse'
}
function versePage(){
 let [order,indices]=veilOrder(),count=nav.hidden.filter(o=>o.open).length,seq=nav.verse||[],done=nav.chanted
 rect(0,0,640,360,'#090817')
 for(let j=0;j<180;j++)rect(j*127%640,(j*17+j*j)%360,1,1,'#a79468')
 for(let r=175;r<320;r+=16)circle(320,370,r,'#302137',false)
 label('HEAVEN 0'+(n+1)+'   /   '+spheres[n].toUpperCase()+'     ✦     '+count+' OF 3 INSCRIPTIONS',320,22,12,gold)
 label('The Lost Verse',320,54,28,white,'center','serif')
 label('Each pair must stand together, in the order shown.',320,76,13,jade)
 nav.hidden.forEach((o,i)=>{
 let u=120+200*i,j=indices[i]
 rect(u-94,90,188,76,o.open?'#3d3556':'#272135');rect(u-93,91,186,74,'#161328')
 if(!o.open){label('EYE  '+(i+1),u,121,12,gold);label('Still veiled',u,144,12,'#b0a6ba');return}
 for(let k=0;k<2;k++){let id=order[j+k],x=u-48+k*96
 mark70(id,x,119,18);label(signs70[id],x,155,11,inks70[id])}
 stroke(u-14,119,u+14,119,gold,2);stroke(u+8,113,u+14,119,gold,2);stroke(u+8,125,u+14,119,gold,2)
 })
 label(done?'THE VERSE IS WHOLE    /    +1 ANKH   •   PRAYER FILLED':count<3?'G finds the next eye. Open all three to play.':seq.length===4?'Check the pairs. Choose a new first sign to retry.':'Press 1–4 or click each sign once to compose the verse.',320,191,12,done?jade:gold)
 for(let i=0;i<4;i++){
 let x=161+i*106
 if(i<3)stroke(x+24,224,x+82,224,done?jade:'#715064')
 if(seq[i]!==undefined)mark70(seq[i],x,224,21)
 else{circle(x,224,20,'#785d69',false);label(i+1,x,229,14,'#baa5b5')}
 let active=count===3&&!done&&(!seq.includes(i)||seq.length===4)
 rect(x-49,260,98,42,active?'#413251':'#201a32')
 mark70(i,x-29,281,13);label((i+1)+' '+signs70[i],x+15,285,12,active?white:'#998ea6')
 }
 label(done?'The three voices return to the One.':'+1 Ankh and a full prayer for completing the verse',320,322,12,jade)
 label('BACKSPACE  Undo     R  Clear     N / ESC  Return',320,346,12,gold)
}
function nearVeil(){return nav?.hidden?.find(o=>!o.open&&dist(o)<1.24&&clear(o))}
function listenVeil(){
 let o=nearVeil()
 if(!o){
 let left=nav.hidden.filter(r=>!r.open)
 if(!left.length)return notifyPlayer('All hidden rooms revealed    /    N  Read verse')
 let path=route(left),p=path[0]
 if(!path.length)return notifyPlayer('The next eye lies beyond a lock   /   X  Track key')
 let r=left.find(b=>floor(b.x)+floor(b.y)*W===p)
 let bearing=Math.round(Math.atan2(r.y-y,r.x-x)*4/pi+8)%8
 tone(300,490,.32)
 return notifyPlayer(lands[+nav.terrain[floor(r.y)][floor(r.x)]]+'   /   '+['East','Southeast','South','Southwest','West','Northwest','North','Northeast'][bearing]+'   /   '+(path.length-1)+' steps by trail')
 }
 carveSecret(o)
 if(nav.target?.key==='Eye'&&nav.target.x===o.x&&nav.target.y===o.y)nav.target=null
 for(let [p,k] of [[o.center,'relic'],[o.center-o.cross,'gem'],[o.center+o.cross,'flask'],[o.cells[1],'torch'],[o.cells[3],'torch']])
 items.push({x:p%W+.5,y:floor(p/W)+.5,k,item:true})
 habitat=null;directionCache={}
 tone(190,880,.85);tone(285,1320,.8)
 notifyPlayer('Veil lifted   ✦   '+nav.hidden.filter(r=>r.open).length+' of '+nav.hidden.length+'    /    N  Read verse')
 save()
}
let irisArt
function eyeTile(){
 if(irisArt)return irisArt
 let b=document.createElement('canvas');b.width=b.height=128
 let h=b.getContext('2d'),c='#78ffdc'
 h.translate(64,64)
 let f=h.createRadialGradient(0,0,10,0,0,63)
 f.addColorStop(0,'#160c23');f.addColorStop(.58,'#10172bee');f.addColorStop(1,'#0eedcd00')
 h.fillStyle=f;h.fillRect(-64,-64,128,128)
 function ring(x,y,r,col,w=1){h.strokeStyle=col;h.lineWidth=w;h.beginPath();h.arc(x,y,r,0,2*pi);h.stroke()}
 ring(0,0,42,'#e4ac5f',2);ring(0,0,48,c)
 for(let i=0;i<32;i++){h.rotate(pi/16);h.fillStyle=i%4?c:'#ffda92';h.fillRect(-1,45,2,i%4?5:13)}
 h.beginPath();h.moveTo(-37,0);h.quadraticCurveTo(0,-39,37,0);h.quadraticCurveTo(0,39,-37,0);h.strokeStyle='#ffdf97';h.lineWidth=3;h.stroke()
 ring(0,0,13,c,7);ring(0,0,8,'#fffabc',2);ring(-4,-4,2,'white',3)
 return irisArt=b
}
