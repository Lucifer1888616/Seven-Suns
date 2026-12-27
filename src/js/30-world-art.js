const lancets=[]
function windowArt(k){
 if(lancets[k])return lancets[k]
 const tile=document.createElement('canvas');tile.width=tile.height=128
 const p=tile.getContext('2d'),hue=colors[k],dark='#100d24',rim='#dca465',lit='#fff1ae'
 p.drawImage(I[walls[k]],0,0,128,128)
 function pane(path,fill,line=dark,width=1.4){
 let q=new Path2D(path);p.fillStyle=fill;p.fill(q);p.strokeStyle=line;p.lineWidth=width;p.stroke(q)
 }
 function disk(x,y,r,c,b=dark){p.beginPath();p.arc(x,y,r,0,2*pi);p.fillStyle=c;p.fill();p.strokeStyle=b;p.lineWidth=1.3;p.stroke()}
 for(let i of [0,5,10]){
 let d=16+i
 pane('M'+d+' 118 V55 Q'+d+' 26 64 '+(3+i)+' Q'+(128-d)+' 26 '+(128-d)+' 55 V118Z',i===0?'#35243b':i===5?'#755047':dark,i===5?rim:'#150f21',2)
 }
 for(let i=0;i<5;i++){
 let x=29+i*14
 for(let j=0;j<4;j++){
 let y=82+j*8
 pane('M'+x+' '+y+' l7 -7 7 7 -7 7Z',(j+i)%2?hue:'#99577c')
 }
 }
 disk(64,55,38,dark,rim)
 p.save();p.translate(64,55)
 let count=[12,10,16,12,8,14,18][k]
 for(let i=0;i<count;i++){
 p.rotate(2*pi/count)
 let w=74/count
 pane('M0 -17 Q'+(-w*2)+' -29 0 -36 Q'+w*2+' -29 0 -17',i%2?hue:['#527ad6','#ef8543','#159b86','#ffcf58','#4472bb','#e65390','#b94029'][k])
 disk(0,-30,1.6,lit,hue)
 }
 p.restore()
 disk(64,55,20,dark,rim)
 const motifs=[
 'M71 41 A15 15 0 1 0 78 61 A13 13 0 0 1 71 41',
 'M49 49 L79 49 M64 42V67 M56 67H72 M54 49L48 60H60Z M74 49L68 60H80Z',
 'M47 55Q64 36 81 55Q64 74 47 55',
 'M50 47L58 54L64 43L70 54L78 47L74 63H54Z M54 66H74',
 'M55 67V43L60 47H68L73 43V67 M51 54L55 61H73L77 54 M54 65H74',
 'M49 61 Q64 74 79 61 Q64 68 49 61 M64 64V40 M56 63V45 M72 63V45',
 'M64 39L69 50L80 55L69 60L64 71L59 60L48 55L59 50Z']
 pane(motifs[k],k===4||k===5?dark:hue,lit,1.6)
 if(k===2||k===6)disk(64,55,k===2?6:8,dark,rim)
 if(k===2)disk(64,55,2,lit)
 for(let i of [12,116]){for(let j of [18,110])disk(i,j,4,hue,rim)}
 for(let y of [114,119,123]){p.fillStyle=dark;p.fillRect(5,y,118,4);p.fillStyle=rim;p.fillRect(5,y,118,1)}
 return lancets[k]=tile
}
function firmament(){
 const time=settings[4]?0:clock,col=colors[n],offset=-81-(a+pi/2)*640/pi
 const wrap=v=>((v+200)%1280+1280)%1280-200
 let X=wrap(offset+480),Y=84
 g.save()
 g.globalCompositeOperation='lighter'
 // Each ribbon repeats at the panorama seam.
 for(let j=0;j<640;j+=2){
 let p=(j-offset)*pi/640
 let fade=min(1,max(0,(abs(j-X)-28)/32))
 let v=59+14*sin(3*p+time*.17+n)+6*cos(8*p-time*.26)
 let h=15+12*cos(13*p+time*.31)+5*sin(43*p)
 let strength=fade*(.5+.5*sin(5*p+n+time*.23))*.18
 for(let k=0;k<6;k++){
 g.globalAlpha=strength*(1-k/6)
 rect(j,v-k*h/6,2,1+h/6,col)
 }
 }
 g.translate(X,Y)
 g.rotate(time*.055*(n%2?-1:1))
 g.globalAlpha=.42
 circle(0,0,48,col,false);circle(0,0,51,col,false)
 for(let j=0;j<60;j++){
 g.rotate(pi/30)
 stroke(0,-48,0,j%5?-50:-55,col)
 }
 g.globalAlpha=.88
 g.rotate(-time*.19)
 for(let j=0;j<=n;j++){
 g.rotate(2*pi/(n+1))
 circle(0,-50,5,col+'33')
 stroke(-4,-50,4,-50,col);stroke(0,-56,0,-44,col)
 circle(0,-50,1.6,white)
 }
 g.restore()
}
function weather101(c,s,depth){
 let time=settings[4]?0:clock,seed=randomFor(10102)
 let colours=['#83ffcb','#8ed6ff','#ff7735','#d8a6ff']
 let wrap=v=>((v+7)%14+14)%14-7
 g.save()
 g.beginPath();g.rect(0,31,640,288);g.clip()
 // Haze follows the depth and region of each visible ray.
 for(let i=0;i<640;i+=4){
 let d=min(depth[i]-.02,7),h=(i-320)/330
 let id=+nav.terrain[floor(y+d*(s+h*c))]?.[floor(x+d*(c-h*s))]
 if(!colours[id])continue
 let f=min(.23,d*.034)
 for(let j=0;j<6;j++){
 g.globalAlpha=f*(1-j/6)
 rect(i,179+8*j,4,8,colours[id]);rect(i,171-8*j,4,8,colours[id])
 }
 }
 // Shafts of light are anchored in world space.
 for(let o of habitat.fords){
 let u=o.cx+.5-x,v=o.cy+.5-y,d=u*c+v*s
 if(d<1.2||d>10)continue
 let X=320+330*(v*c-u*s)/d
 if(!(depth[floor(X)]>d))continue
 let Y=180+(180+eyeLift-levelAt(o.cx+.5,o.cy+.5))/d
 let tint=colours[o.id],w=165/d
 let grad=g.createLinearGradient(0,32,0,Y)
 grad.addColorStop(0,tint+'33');grad.addColorStop(.65,tint+'12');grad.addColorStop(1,tint+'00')
 for(let i=-2;i<=2;i++){
 let a=X+i*w*.43+sin(time*.36+o.cy+i)*w*.11
 let b=a+(o.id===2?-1:1)*(Y-32)*.39
 g.globalAlpha=i%2?.47:.93
 g.beginPath();g.moveTo(b,32);g.lineTo(b+w*.22,32);g.lineTo(a+w*.54,Y);g.lineTo(a,Y);g.fillStyle=grad;g.fill()
 }
 }
 if(settings[4]){g.restore();return}
 let wind=.6+.4*sin(time*.38+n)
 for(let j=0;j<580;j++){
 let f=seed(1000)/1000,b=seed(628)/100
 let u=wrap(seed(1400)*.01-x+.22*sin(time*.75+b)),v=wrap(seed(1400)*.01-y+.16*cos(time+b))
 let d=u*c+v*s
 if(d<.85||d>6.9)continue
 let X=320+330*(v*c-u*s)/d
 if(!(depth[floor(X)]>d))continue
 let id=+nav.terrain[floor(y+v)]?.[floor(x+u)]
 if(!colours[id])continue
 let floorY=180+(180+eyeLift-levelAt(x+u,y+v))/d
 let p=(f+time*(id===0?1.3:id===1?.8:id===2?.34:.16))%1
 let Y=floorY-(id===2||id===3?p:1-p)*870/d
 if(Y<25||Y>320)continue
 let r=min(2.8,4.5/d)
 g.globalAlpha=min(.8,(d-.85)*.67,(7-d)*.34)*(settings[6]?.6:1)
 if(id===0){
 if(j%5){
 if(p>.95){g.beginPath();g.ellipse(X,floorY,80*(p-.95)*r,r,0,0,2*pi);g.strokeStyle='#a5ffe5';g.stroke()}
 else stroke(X,Y,X-r*wind*2,Y+r*8,'#bafaff95',1)
 }else{
 g.save();g.translate(X,Y);g.rotate(b+time*2);rect(-2*r,-r,4*r,2*r,'#84bd42');rect(-r,0,2*r,1,'#ecff99');g.restore()
 }
 }else if(id===1){
 if(p>.94)stroke(X-r*3,floorY,X+r*3,floorY,'#9feeff')
 else{stroke(X,Y-6*r,X,Y,'#65abff88',r);circle(X,Y,r,'#caffff')}
 }else if(id===2){
 let U=X+sin(b+time*2)*r*4
 circle(U,Y,3*r,'#fa50183a');stroke(U,Y,U+r,Y+r*3,'#ff622c',r);rect(U,Y,r,r,'#ffde76')
 }else{
 g.save();g.translate(X,Y);g.rotate(.8*sin(b+time))
 stroke(-2*r,0,2*r,0,'#fabcff');stroke(0,-3*r,0,3*r,'#fee9bd');circle(0,0,r,'#ffffdf');g.restore()
 }
 }
 g.restore()
}
function skyfall(c,s,depth){
 if(settings[4])return
 const time=clock,seed=randomFor(483),tint=['#d9f5ff','#ffdf74','#bfff89','#ff9152','#79eaff','#d7a1ff','#ffce90'][n]
 const wrap=v=>((v+6)%12+12)%12-6
 g.save()
 for(let j=0;j<175;j++){
 let f=seed(1000)*.001,t=time*(.7+f*.6),b=seed(628)*.01
 let u=wrap(seed(1200)*.01-x+[.28,.06,-.3,.12,-1.2,.2,-.4][n]*t+.12*cos(b+t))
 let v=wrap(seed(1200)*.01-y+.18*sin(b+t))
 let z=wrap(seed(1200)*.01+[.8,1.3,.58,-1.1,5,-.48,.94][n]*t)/3
 let d=u*c+v*s
 if(d<.85||d>5.9)continue
 let X=320+330*(v*c-u*s)/d,Y=180+320*z/d
 if(Y<30||Y>284||!(depth[floor(X)]>d))continue
 let r=min(2.3,3.4/d)
 g.globalAlpha=min(.68,(d-.85)*.6,(5.9-d)*.34)*(Y>178?.44:1)
 if(n===4){stroke(X,Y,X-2*r*c,Y+10*r,tint);continue}
 if(n===2||n===0){g.save();g.translate(X,Y);g.rotate(t+b);rect(-r,-r*.5,2*r,r,tint);g.restore();continue}
 if(n===3||n===6)stroke(X,Y,X+r,Y+(n===3?4:-5)*r,tint+'88',r)
 if(n===1||n===5){stroke(X-2*r,Y,X+2*r,Y,tint);stroke(X,Y-3*r,X,Y+3*r,tint)}
 circle(X,Y,r,tint)
 }
 g.restore()
}
let terrainArt
function worldArt(){
 return terrainArt??=[0,1,2].map(kind=>{
 let seed=123+kind,R=k=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296*k
 function sheet(w,h){let b=document.createElement('canvas');b.width=w;b.height=h;return b.getContext('2d')}
 let ctx=sheet(128,128)
 function box(c,x,y,w,h){ctx.fillStyle=c;ctx.fillRect(floor(x),floor(y),Math.ceil(w),Math.ceil(h))}
 function poly(c,...p){ctx.fillStyle=c;ctx.beginPath();for(let i=0;i<p.length;i+=2)ctx.lineTo(p[i],p[i+1]);ctx.fill()}
 function glow(x,y,r,c){let b=ctx.createRadialGradient(x,y,0,x,y,r);b.addColorStop(0,c);b.addColorStop(1,c.slice(0,7)+'00');box(b,x-r,y-r,r*2,r*2)}
 function wash(h,c,d){let b=ctx.createLinearGradient(0,0,0,h);b.addColorStop(0,c);b.addColorStop(1,d);box(b,0,0,1280,h)}
 let grass=['#214436','#242040','#784437'][kind]
 box(grass,0,0,128,128)
 for(let i=0;i<4400;i++){
 let u=R(128),v=R(128),r=i<350?10:2
 box(R(2)<1?'#0a062532':'#ffdd9820',u,v,1+R(r),1+R(r*.55))
 if(i<200)box(['#91b447','#7792c5','#e79557'][kind],u,v,1+R(2),1)
 }
 let ground=ctx.getImageData(0,0,128,128).data
 ctx=sheet(384,128)
 if(!kind){
 wash(128,'#082331','#59c1ac')
 for(let i=0;i<110;i++)box(i<70?'#306264':'#193a42',R(384),0,1+R(5),128)
 for(let i=0;i<7;i++){
 let u=25+i*55+R(8)
 for(let j=0;j<18;j++){
 let v=40+R(57),t=u+R(90)-45
 poly('#17182a',u-6,v+13,u+8,v,t,12)
 }
 for(let j=0;j<30;j++){
 let d=R(22)-11
 poly(j<14?'#181528':d>0?'#603c37':'#362434',u+d,0,u+d+4,0,u+d+3,94,u+d*3,124,u+d-1,99)
 }
 for(let j=0;j<80;j++)box('#ca91554a',u+R(9),R(105),1,R(16))
 }
 for(let i=0;i<380;i++){
 let u=R(384),v=i<230?R(37):109+R(19)
 for(let j=0;j<60;j++)box(['#0a2126','#104036','#1e7151','#529947','#afcb58'][floor(j/13)],u+R(26)-13,v-R(j/5),1+R(5),2)
 }
 for(let i=0;i<68;i++){
 let u=R(384),v=35+R(46)
 box('#153627',u,22,1,v-22)
 for(let j=28;j<v;j+=3)box('#64aa50',u+R(5)-2,j,2,3)
 glow(u,v,8,'#fd85ff88');box('#ffbef4',u,v,2,2)
 }
 for(let i=0;i<46;i++){
 let u=R(384),v=108+R(19)
 glow(u,v,10,'#00fff885');box('#aaffef',u,v,1,5);box('#32e7ee',u-2,v-1,5,2);box('#ccffff',u-1,v-2,3,1)
 }
 }else{
 let colors=kind===1?['#100f26','#211d43','#332d57','#504373','#716797']:['#361c2c','#683236','#994536','#c66743','#ed9654']
 box(colors[0],0,0,384,128)
 let row=v=>Array.from({length:21},(_,i)=>[i*21-14+R(11),v+R(8)])
 let last=row(-10)
 for(let v=4;v<145;v+=kind===1?19:11){
 let next=row(v)
 for(let i=0;i<20;i++){
 let [u,h]=last[i],[l,t]=last[i+1]
 poly(colors[1+floor(R(3))],u,h,l,t,...next[i+1],...next[i])
 poly(colors[floor(R(3))],u,h,...next[i],...next[i+1])
 poly(colors[4],u,h,l,t,u+6,h+2)
 }
 last=next
 }
 for(let i=0;i<6100;i++)box(R(2)<1?'#ffffff20':'#00000035',R(384),R(128),R(3),1)
 if(kind===1)for(let i=0;i<13;i++){
 let u=R(384),v=i%3?127:0,s=v?1:-1
 glow(u,v-16*s,55,'#465cffca')
 for(let j=0;j<6;j++){
 let l=u+R(28)-14,t=l+R(24)-12,h=v-s*(10+R(53)),d=h+9*s
 poly('#532a99',l-6,v,t-4,d,t,h,t+5,d,l+5,v)
 poly('#49cfff',l-6,v,t-4,d,t,h,t,d,l,v)
 poly('#dfedff',t-4,d,t,h,t+5,d,t,d+4*s)
 poly('#9873ff',l+4,v,t+4,d,t+5,d,l+6,v)
 }
 }
 }
 let wall=ctx.canvas;ctx=sheet(1280,180)
 wash(180,['#002e3800','#0a0719','#ff693600'][kind],['#66debc','#64509b','#ff935a'][kind])
 for(let j=0;j<3;j++)for(let u=0;u<1280;u+=6){
 let v=89+j*30+18*sin(u*pi/128*3+j)+R(25),c=[['#27716f','#155257','#0d313e'],['#322954','#231d41','#110d27'],['#ae5353','#773747','#452039']][kind][j]
 if(kind===0){box(c,u,v,2,140);for(let h=0;h<6;h++)poly(c,u,v+h*8,u-6-h*2,v+23+h*8,u+6+h*2,v+23+h*8)}
 else if(kind===1)poly(c,u-20,0,u+18,0,u,194-v)
 else poly(c,u-56,180,u,v-R(32),u+44,180)
 }
 return {ground,wall,sky:ctx.canvas}
 })
}
function crowns107(c,s){
 let list=[]
 for(let o of nav.art98?.zones||[]){
 let u=o.x+.5-x,v=o.y+.5-y,d=u*c+v*s
 if(d<3)continue
 let X=320+330*(v*c-u*s)/d
 if(X< -100||X>740)continue
 list.push({X,d,k:o.kind})
 }
 for(let {X,d,k} of list.sort((a,b)=>b.d-a.d)){
 let h=min(162,3800/(d+9)),bob=settings[4]||settings[6]?0:2*sin(clock*.74+k)
 let Y=180-1820/(d+6)-h*.50+bob
 g.globalAlpha=min(.96,(d-3)/6,43/d)
 g.drawImage(I.crowns107,k*192,0,192,192,Math.round(X-h/2),Math.round(Y),Math.round(h),Math.round(h))
 }
 g.globalAlpha=1
}

function landSky(){
 let weights=[0,0,0,0],total=0
 for(let j=floor(y)-4;j<=y+4;j++)for(let i=floor(x)-4;i<=x+4;i++){
 let zone=nav.terrain[j]?.[i],b=max(0,4-hypot(j+.5-y,i+.5-x))**2
 if(zone!==undefined){weights[zone]+=b;total+=b}
 }
 g.save()
 for(let z=0;z<3;z++)if(weights[z]){
 g.globalAlpha=weights[z]/total
 for(let r=-1;r<=1;r++)g.drawImage(worldArt()[z].sky,Math.round((-81-(a+pi/2)*640/pi)%1280)+1280*r,0)
 
 }
 g.restore()
}
let eyeLift=0
function levelAt(u,v){return +(nav?.rise?.[floor(v)*W+floor(u)]||0)*24}
let habitat,floraSheets={}
const banks99=[
 [[15,69,77],[58,206,176],[147,91,42]],
 [[20,43,112],[80,200,253],[104,128,162]],
 [[99,25,19],[255,114,28],[76,54,55]],
 [[46,19,75],[172,97,222],[136,103,70]]]
function rivers99(stride,props,lamp){
 let roll=randomFor(9937),water=new Uint8Array(stride*H*12),fords=[]
 for(let [cx,cy] of nav.rooms){
 if(nav.art98?.zones.some(o=>o.x===cx&&o.y===cy))continue
 let id=+nav.terrain[cy][cx],flip=roll(2),phase=roll(500)/100,w=12+roll(9)
 let score=(a,b)=>{let i=cx+(flip?a:b),j=cy+(flip?b:a);return map[j]?.[i]==='.'&&!+nav.rise[j*W+i]&&!nav.bars[j*W+i]}
 if(!score(0,0))continue
 let bridge=[-2,-1,1,2].every(j=>score(0,j))
 if(!bridge&&[-2,-1,1,2].every(j=>score(j,0))){flip=1-flip;bridge=true}
 if(!bridge)continue
 let len=46+roll(14)
 let bend=u=>Math.round(8*sin(u*.068+phase)*min(1,abs(u)/19))
 for(let u=-len;u<=len;u++){
 let offset=bend(u),width=w+3*sin(u*.18+phase)+sin(u*.51)
 for(let v=-31;v<=31;v++){
 let j=cy*12+6+(flip?u:v),i=cx*12+6+(flip?v:u),p=floor(j/12)*W+floor(i/12)
 if(+nav.rise[p]||nav.bars[p])continue
 let edge=width-abs(v-offset)-max(0,abs(u)-len+12)*1.6
 let style=abs(u)<=10&&abs(v)<=27?abs(u)>=9?4:3:edge<0?0:edge<1.8?2:1
 if(style)water[j*stride+i]=1+id*8+flip*4+style-1
 }
 }
 for(let u of [-1,1])for(let v of [-1,1]){
 let X=cx+.5+u*(flip?1.84:1),Y=cy+.5+v*(flip?1:1.84)
 if(wall(X,Y)||+nav.rise[floor(Y)*W+floor(X)]||items.some(o=>hypot(X-o.x,Y-o.y)<.54))continue
 props.push({x:X,y:Y,id,variant:0,k:'flora',ford:true,scale:172})
 lamp(X,Y,18,banks99[id][1].map(c=>c*.46))
 }
 for(let sign of [-1,1])for(let z=2;z<=4;z++){
 let u=sign*z,v=(roll(2)?1:-1)*(w+4)/12+bend(12*u)/12
 let X=cx+.5+(flip?v:u),Y=cy+.5+(flip?u:v)
 if(!wall(X,Y)&&!+nav.rise[floor(Y)*W+floor(X)])props.push({x:X,y:Y,id,k:'flora',variant:1,scale:104+roll(85)})
 }
 fords.push({cx,cy,id,flip})
 }
 return {water,fords}
}
let lanterns99=[]
function lantern99(id){
 if(lanterns99[id])return lanterns99[id]
 let b=document.createElement('canvas');b.width=b.height=80
 let h=b.getContext('2d'),c=hues98[id]
 function box(x,y,w,v,k){h.fillStyle=k;h.fillRect(x,y,w,v)}
 let f=h.createRadialGradient(40,29,1,40,29,30)
 f.addColorStop(0,c+'c0');f.addColorStop(1,c+'00');box(0,0,80,64,f)
 box(34,34,12,44,'#170f22');box(36,36,3,38,'#95512b')
 for(let j of [39,48,69,74]){box(31,j,18,5,'#241325');box(32,j,16,2,gold)}
 for(let j=0;j<=13;j++){
 let r=1+floor(j*.72)
 box(40-r,12+j,r*2,1,'#341832');box(40-r,12+j,2,1,gold)
 }
 box(30,25,20,16,ink);box(33,25,14,13,c);box(38,26,4,10,white)
 for(let i of [35,43])box(i,25,1,14,'#5a3244')
 box(29,23,22,2,gold);box(38,9,4,5,c)
 return lanterns99[id]=b
}
const sine102=Float32Array.from({length:256},(_,i)=>sin(i*pi/128))
function daylight102(stride,props,fords){
 let b=document.createElement('canvas');b.width=stride;b.height=H*12
 let h=b.getContext('2d'),angle=n*.87+.48,u=cos(angle),v=sin(angle)
 h.fillStyle='white';h.fillRect(0,0,stride,b.height)
 h.beginPath()
 for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(map[j][i]==='#')h.rect(i*12,j*12,12,12)
 h.fillStyle='#00000012'
 for(let t=24;t>=2;t-=2){h.setTransform(1,0,0,1,t*u,t*v);h.fill()}
 h.resetTransform();h.fillStyle='#262626';h.fill()
 function shadow(x,y,r,L){
 h.fillStyle='#000000a0'
 h.beginPath();h.ellipse(x*12,y*12,r,r*.72,0,0,2*pi);h.fill()
 h.fillStyle='#00000068';h.beginPath()
 h.ellipse(x*12+L*u,y*12+L*v,L+r,r*.8,angle,0,2*pi);h.fill()
 }
 for(let o of props)shadow(o.x,o.y,o.ford?1.7:o.scale/55,o.scale/37)
 for(let o of nav.sites)shadow(o.x,o.y,4,8)
 for(let o of fords){
 let x=o.cx+.5,y=o.cy+.5
 for(let q of [-1,1])shadow(x+(o.flip?0:q*1.58),y+(o.flip?q*1.58:0),3,9)
 h.lineWidth=4;h.strokeStyle='#00000046';h.beginPath()
 h.moveTo(x*12+u*19-(o.flip?0:19),y*12+v*19-(o.flip?19:0))
 h.lineTo(x*12+u*19+(o.flip?0:19),y*12+v*19+(o.flip?19:0));h.stroke()
 }
 let tmp=document.createElement('canvas');tmp.width=stride;tmp.height=b.height
 let ctx=tmp.getContext('2d');ctx.filter='blur(2px)';ctx.drawImage(b,0,0)
 let a=ctx.getImageData(0,0,stride,b.height).data
 let shade=new Uint8Array(a.length/4)
 for(let j=0;j<shade.length;j++)shade[j]=a[4*j]
 return shade
}
const mask102=g.createImageData(640,145),pool102=document.createElement('canvas')
pool102.width=640;pool102.height=145
const stencil102=document.createElement('canvas')
stencil102.width=640;stencil102.height=145
let wet102=false
function reflection102(){
 if(!wet102||!nav?.rise||duel)return
 let h=pool102.getContext('2d')
 stencil102.getContext('2d').putImageData(mask102,0,0)
 h.clearRect(0,0,640,145)
 let t=settings[4]?0:clock
 // Sample the skyline in reverse, with small travelling ripples.
 for(let j=0;j<145;j++){
 let k=sin(j*.39+t*2)+sin(j*.77-t*3)
 let shift=Math.round(k*(1+j*.022))
 h.drawImage(C,0,180-j+Math.round(k*1.6),640,1,shift,j,640,1)
 }
 h.globalCompositeOperation='destination-in'
 h.drawImage(stencil102,0,0)
 h.globalCompositeOperation='source-over'
 g.drawImage(pool102,0,181)
}
function springs108(stride,rivers,lamp){
 let falls={},ripples=new Uint8Array(rivers.water.length),roll=randomFor(10833)
 let doors=new Set(nav.hidden?.map(o=>o.door))
 for(let j=2;j<H-2;j++)for(let i=2;i<W-2;i++){
 let p=j*W+i
 if(map[j][i]!=='#'||doors.has(p)||nav.houses?.cells[p]||nav.art98?.walls[p]!==undefined)continue
 for(let [u,v] of [[1,0],[0,1],[-1,0],[0,-1]]){
 let q=p+u+v*W
 if(map[j+v][i+u]!=='.'||roll(6)||[1,2,3].some(r=>{
 let b=p+r*(u+v*W)
 return map[j+r*v]?.[i+r*u]!=='.'||nav.bars[b]||+nav.rise[b]||nav.houses?.cells[b]||nav.houses?.courts?.[b]
 }))continue
 let id=+nav.terrain[j+v][i+u],x=i+.5+.51*u,y=j+.5+.51*v
 if(Object.values(falls).some(o=>hypot(o.x-x,o.y-y)<6))continue
 falls[p]={x,y,u,v,id}
 lamp(x,y,24,[[8,73,51],[20,57,109],[138,42,4],[83,34,107]][id])
 for(let l=0;l<25;l++)for(let w=-20;w<=20;w++){
 let X=x+(u*l+v*w)/12,Y=y+(v*l+u*w)/12,b=floor(Y)*W+floor(X),k=floor(Y*12)*stride+floor(X*12)
 let r=hypot(l,w*1.25)
 if(r>20+2*sin(w*.48+l*.26)+sin(l)||rivers.water[k]||+nav.rise[b]||nav.houses?.cells[b]||nav.bars[b])continue
 rivers.water[k]=id*8+1
 ripples[k]=1+floor(r*5)
 }
 break
 }
 }
 return {falls,ripples}
}

function banks109(stride,water,props,taken,lamp){
 let roll=randomFor(10907),used=new Set()
 for(let j=14;j<(H-1)*12;j+=2)for(let i=14;i<(W-1)*12;i+=2){
 let k=j*stride+i,b=water[k]-1
 if(b<0||(b&3)>1||water[k-2]&&water[k+2]&&water[k-2*stride]&&water[k+2*stride])continue
 let x=i/12,y=j/12,p=floor(y)*W+floor(x)
 if(used.has(p)||taken.has(p)||nav.houses?.cells[p]||nav.houses?.courts?.[p]||wall(x,y)||+nav.rise[p]||roll(4))continue
 if(props.some(m=>abs(m.x-x)<.57&&abs(m.y-y)<.57))continue
 let id=b>>3
 used.add(p)
 props.push({x,y,k:'flora',id,variant:0,bank:1+3*id+roll(3),scale:98+roll(55)})
 if(id)lamp(x,y,8,[[0,0,0],[12,35,65],[103,36,7],[61,18,65]][id])
 }
}

function passes113(lamp){
 let choices=[],passes=[]
 for(let j=3;j<H-3;j++)for(let i=3;i<W-3;i++){
 let p=j*W+i
 for(let step of [1,W]){
 let cross=step===1?W:1,from=+nav.terrain[j][i],to=+nav.terrain[floor((p+step)/W)][(p+step)%W]
 if(from===to)continue
 let clear=q=>map[floor(q/W)][q%W]==='.'&&!nav.bars[q]&&!nav.houses?.cells[q]&&!nav.houses?.courts?.[q]&&!+nav.rise[q]
 if(!clear(p)||!clear(p+step))continue
 let score=0
 for(let h=-2;h<=3;h++)for(let w=-1;w<=1;w++)if(clear(p+h*step+w*cross))score+=w?1:3
 if(score<14)continue
 choices.push({x:i+.5+(step===1?.5:0),y:j+.5+(step===W?.5:0),horizontal:step===W,score,from,to})
 }
 }
 for(let o of choices.sort((a,b)=>b.score-a.score)){
 if(passes.some(q=>hypot(o.x-q.x,o.y-q.y)<6))continue
 passes.push(o)
 for(let side of [-1,1]){
 let id=side<0?o.from:o.to
 lamp(o.x+(o.horizontal?0:side*.85),o.y+(o.horizontal?side*.85:0),19,[[9,61,32],[21,48,95],[106,43,13],[63,29,87]][id])
 }
 }
 return passes
}

function grow(){
 if(habitat?.owner===nav)return habitat
 let roll=randomFor(6807),props=[],stride=W*12,light=new Uint8ClampedArray(stride*H*12*3)
 function lamp(u,v,r,c){
 let X=floor(u*12),Y=floor(v*12)
 for(let j=max(0,Y-r);j<=min(H*12-1,Y+r);j++)for(let i=max(0,X-r);i<=min(stride-1,X+r);i++){
 let f=1-((X-i)**2+(Y-j)**2)/(r*r)
 if(f<=0)continue
 let p=(j*stride+i)*3
 for(let k=0;k<3;k++)light[p+k]+=c[k]*f*f
 }
 }
 let taken=new Set([...items,...nav.sites,...nav.chests||[],...nav.locks||[],gate,home,nav.hall].map(o=>floor(o.y)*W+floor(o.x)))
 for(let o of nav.hidden||[])if(o.open)for(let p of o.cells)taken.add(p)
 for(let j=1;j<H-1;j++)for(let i=1;i<W-1;i++){
 let p=j*W+i
 let court=nav.houses?.courts?.[p]
 if(court){
 if(abs(court.w)===2&&court.r%3===2&&!taken.has(p)&&!nav.bars[p]){
 props.push({x:i+.5,y:j+.5,k:'torch',item:true});lamp(i+.5,j+.5,26,[136,76,25])
 }
 continue
 }
 if(nav.houses?.cells[p]){
 let o=nav.houses.list[nav.houses.cells[p]-1]
 if(map[j][i]==='#'&&niche106(o,i,j)){
 let tint=[[12,69,45],[41,59,23],[18,59,114],[37,41,90],[151,48,9],[108,67,17],[62,34,90],[93,29,112]][o.k]
 lamp(i+.5,j+.5,27,tint)
 }
 if(abs(i-o.x)===3&&abs(j-o.y)===3&&map[j][i]==='.'&&!taken.has(p)){
 props.push({x:i+.5,y:j+.5,k:'torch',item:true});lamp(i+.5,j+.5,29,[135,71,21])
 }
 continue
 }
 if(map[j][i]!=='.'||+nav.rise[p]||taken.has(p)||nav.bars[p]||roll(10)>4)continue
 let edges=[[1,0],[0,1],[-1,0],[0,-1]].filter(([u,v])=>map[j+v][i+u]==='#')
 if(!edges.length||edges.length>2)continue
 let [u,v]=edges[roll(edges.length)],x=i+.5+u*.29,y=j+.5+v*.29,id=+nav.terrain[j][i],variant=roll(4)
 props.push({x,y,id,k:'flora',variant,scale:135+roll(95)})
 lamp(x,y,13,[[9,47,34],[19,36,75],[66,19,6],[64,42,13]][id])
 }
 for(let o of items)if(o.k==='torch')lamp(o.x,o.y,27,[86,46,12])
 let seals114=new Uint8Array(stride*H*12)
 for(let [id,o] of nav.sites.entries()){
 lamp(o.x,o.y,24,[9,30,35])
 for(let j=-18;j<=18;j++)for(let i=-18;i<=18;i++){
 let r=hypot(i+.5,j+.5),u=floor(o.x*12)+i,v=floor(o.y*12)+j
 if(r>17||u<0||u>=stride||v<0||v>=H*12||levelAt(u/12,v/12)!==levelAt(o.x,o.y))continue
 let t=Math.atan2(j+.5,i+.5)
 let bright=r>15.8||abs(r-9)<.65||abs(r-12-2*cos(t*(id+4)))<.8
 seals114[v*stride+u]=1+id*2+Number(bright)
 }
 }
 for(let o of nav.art98?.zones||[]){
 let id=floor(o.kind/2),color=[[14,100,64],[34,84,134],[160,54,10],[100,43,106]][id]
 for(let j=0;j<48;j++){
 let a=j*pi/24
 lamp(o.x+.5+4.45*cos(a),o.y+.5+4.45*sin(a),7,color)
 }
 lamp(o.x+.5,o.y+.5,19,color)
 // Bake the inlaid stone pattern into the static light map.
 for(let j=-60;j<=60;j++)for(let i=-60;i<=60;i++){
 let u=abs(i),v=abs(j),r=hypot(i,j),theta=Math.atan2(j,i)
 let band=[abs(r-34-7*cos(theta*6)),abs(u+v-42),min(abs(r-31),abs(r-37)),abs(max(u,v)-41)][id]
 let glint=[abs(r-18-5*sin(theta*4))<1,(u===v&&u<30),r<48&&r>21&&abs(sin(theta*8))<.12,(u%12===0&&v>37||v%12===0&&u>37)][id]
 if(band>1&&!glint)continue
 let off=(((o.y*12+6+j)*stride)+o.x*12+6+i)*3
 for(let k=0;k<3;k++)light[off+k]+=color[k]*(glint?.8:1.15)+18
 }
 }
 let court115=new Uint8Array(stride*H*12)
 if(nav.hall){
 let {x:u,y:v}=nav.hall
 for(let i=-43;i<=43;i++)for(let j=-43;j<=43;j++){
 let r=hypot(i+.5,j+.5),theta=Math.atan2(j+.5,i+.5)
 if(r>42)continue
 let ring=abs(r-40)<1||abs(r-35)<.7||abs(r-13)<1
 let petal=abs(r-24-9*cos(theta*(n+4)))<1.2
 court115[(floor(v*12)+j)*stride+floor(u*12)+i]=ring?3:petal?2:1
 }
 for(let i of [-1,1])for(let j of [-1,1])lamp(u+2.55*i,v+2.55*j,21,[75,43,15])
 }
 let crypts={}
 for(let o of nav.hidden||[])if(o.open){
 let id=+nav.terrain[floor(o.y)][floor(o.x)],room={id,x:o.center%W,y:floor(o.center/W),crypt:true,cross:o.cross,step:(o.center-o.door)/2}
 for(let p of o.cells)crypts[p]=room
 lamp(room.x+.5,room.y+.5,25,[[12,77,51],[26,62,110],[135,47,14],[94,29,100]][id])
 }
 let rivers=rivers99(stride,props,lamp),springs=springs108(stride,rivers,lamp)
 banks109(stride,rivers.water,props,taken,lamp)
 return habitat={owner:nav,court115,seals114,passes:passes113(lamp),slopes:slope112(),crypts,props,stride,light,...rivers,...springs,shade102:daylight102(stride,props,rivers.fords)}
}
function floraTile(id,v){
 let index=id*4+v
 if(floraSheets[index])return floraSheets[index]
 let b=document.createElement('canvas');b.width=b.height=80
 let h=b.getContext('2d'),r=randomFor(6811+index)
 function box(x,y,w,l,c){h.fillStyle=c;h.fillRect(x,y,w,l)}
 function poly(c,...a){h.fillStyle=c;h.beginPath();for(let i=0;i<a.length;i+=2)h.lineTo(a[i],a[i+1]);h.fill()}
 function glow(x,y,size,c){let f=h.createRadialGradient(x,y,1,x,y,size);f.addColorStop(0,c+'cd');f.addColorStop(1,c+'00');box(x-size,y-size,size*2,size*2,f)}
 h.fillStyle='#08061aba';h.beginPath();h.ellipse(40,75,32,4,0,0,pi*2);h.fill()
 if(id===0){
 for(let i=0;i<50;i++){
 let x=15+r(50),y=32+r(37),u=x+8-r(17)
 poly(['#103633','#17604b','#398547','#81b345'][r(4)],u,74,x,y,x+5,y+9,u+3,74)
 }
 for(let i=0;i<5;i++){
 let x=12+i*13,y=22+r(34),w=6+r(6)
 glow(x,y,18,'#44ffde');box(x-2,y,4,72-y,'#36888a');box(x,y,1,70-y,'#acffed')
 for(let j=0;j<w;j++){
 let d=floor(Math.sqrt(w*w-j*j))
 box(x-d,y-j,2*d,1,j<2?'#ccfffc':j<6?'#1fc3c7':'#46f2cf')
 }
 for(let j=0;j<6;j++)box(x+r(w)-4,y-r(w-3)-2,2,2,'#faffea')
 }
 }else if(id===1){
 for(let i=0;i<7;i++){
 let x=12+9*i,y=12+abs(i-3)*10+r(17),u=x+(i-3)*3
 glow(u,y,18,'#8462ff')
 poly('#391e8f',x-7,73,u-7,y+11,u,y,u+7,y+13,x+8,73)
 poly('#48bcfc',x-6,72,u-7,y+11,u,y,u+1,y+15,x,71)
 poly('#a571fe',x,71,u+1,y+15,u+7,y+13,x+4,70)
 poly('#efffff',u-7,y+11,u,y,u+7,y+13,u+1,y+15)
 }
 }else if(id===2){
 for(let i=0;i<9;i++){
 let x=12+r(52),y=30+r(35),w=6+r(9)
 poly('#341c29',x-w,74,x-w+4,y,x+w-4,y-3,x+w,74)
 poly('#a04234',x-w,74,x-w+4,y,x+3,y+6,x+6,74)
 poly('#f58942',x-w+4,y,x+w-4,y-3,x+3,y+6)
 glow(x,y,14,'#ff4311')
 for(let j=0;j<5;j++)box(x+r(7)-4,y+j*5,2,6,j%2?'#ff6811':'#ffcf52')
 }
 }else{
 for(let i=0;i<5;i++){
 let x=12+i*14,y=24+r(33)
 box(x-6,y,12,73-y,'#603343');box(x-5,y,8,73-y,'#d18450');box(x-4,y,4,73-y,'#ffe095')
 box(x-6,y,12,2,'#fffac6');box(x-3,y,2,7+r(9),'#fff1ac');box(x,y-4,1,5,'#110821')
 glow(x,y-8,22,'#ff9921');poly('#ffbb28',x-4,y-5,x+2,y-18,x+4,y-5,x,y-2)
 poly('#fffad3',x-2,y-5,x,y-12,x+2,y-4,x,y-3)
 }
 }
 return floraSheets[index]=b
}
const wingCache=[],spiritNames=['Lotus moth','Glass bat','Sunbird','Amethyst scarab']
function wingFrame(id,frame){
 let index=id*12+frame
 if(wingCache[index])return wingCache[index]
 let b=document.createElement('canvas');b.width=80;b.height=64
 let h=b.getContext('2d'),phase=frame*pi/6,f=sin(phase),c=jewelTones[id],base=['#107568','#354893','#b62922','#713391'][id],edge='#190f2a'
 h.translate(40,31)
 function dot(x,y,r,color){h.fillStyle=color;h.beginPath();h.arc(x,y,r,0,pi*2);h.fill()}
 function shape(color,...p){
 h.beginPath();for(let i=0;i<p.length;i+=2)h.lineTo(Math.round(p[i]),Math.round(p[i+1]))
 h.closePath();h.fillStyle=color;h.fill();h.strokeStyle=edge;h.lineWidth=1;h.stroke()
 }
 let halo=h.createRadialGradient(0,0,0,0,0,31);halo.addColorStop(0,c+'99');halo.addColorStop(1,c+'00');h.fillStyle=halo;h.fillRect(-31,-31,62,62)
 for(let side of [-1,1]){
 h.save();h.scale(side,1)
 let u=29+5*cos(phase),v=-6-16*f
 if(id===0){
 shape(base,0,0,16,1,21,11,15,17,12,14,17,28,9,22,3,9)
 shape(c,1,1,16,5,13,13,8,10)
 shape(base,1,-3,11,v-1,u,v-5,u-4,v+8,16,7,3,5)
 shape(c,3,-1,12,v+1,u-4,v-2,u-8,v+6,14,4)
 dot(16,v*.56+1,4,edge);dot(16,v*.56+1,2,gold)
 shape(gold,0,-4,5,-13,11,-15,5,-11)
 }else if(id===1){
 let k=v-4
 shape(base,1,-3,12,k,19,k-3,u+3,v+8,u-5,v+8,u-10,v+14,14,9,10,14,4,7)
 shape('#668cef',4,1,14,k+2,10,10)
 shape(c,14,k+1,u-6,v+6,19,v+8)
 shape(c,2,-3,10,-16,9,-6,6,0)
 dot(11,-1,1,white)
 }else if(id===2){
 shape('#ec4621',0,2,8,9,9+3*f,26,4,15,2,29,0,20)
 for(let j=4;j>=0;j--){
 let a=u-j*4,z=v+j*6
 shape(j%2?'#dc391e':'#fa8128',2,-2,a-10,z-3,a+2,z-7,a-4,z+3,7,7)
 shape('#ffe56e',7,1,a-4,z-3,a-6,z+1)
 }
 shape(gold,0,-4,6,-13,4,-5,2,1)
 }else{
 for(let j=0;j<3;j++)shape(gold,4,j*4-3,14,j*6-8,16,j*7-12,15,j*6-6,6,j*4)
 for(let j=0;j<4;j++)shape(j%2?c:gold,4,-3,u+1-j*3,v+j*6-3,u-2-j*3,v+j*6+3,5,5)
 shape(base,0,-6,9,-2,9,9,3,16,0,16)
 shape(c,2,-2,6,1,6,10,3,12)
 }
 h.restore()
 }
 if(id===3){dot(0,-13,7,edge);dot(0,-13,6,gold);dot(-1,-14,3,'#fff7bc')}
 else shape(base,-5,0,0,-9,5,0,0,16)
 dot(0,-3,6,edge);dot(0,-3,4,base)
 for(let j of [-2,2])dot(j,-4,1.3,white)
 dot(0,4,2.5,gold)
 return wingCache[index]=b
}
function visitSpirit(id,X,Y,size,phase,rare=false){
 let beat=settings[4]?0:(mode==='escort'||mode==='wheel')?t:clock,frame=settings[4]?2:floor((beat*(id===1?20:15)+phase*4)%12)
 let u=X+size*.16*sin(beat*1.8+phase),v=Y+size*.11*cos(beat*2.7+phase)
 g.save()
 if(rare)g.globalAlpha*=.78
 if(!rare&&!trial&&!practice&&rank77(id)>0){
 let r=size*.36
 circle(u,v,r,jewelTones[id]+'66',false)
 for(let j=0;j<rank77(id)*4;j++){
 let z=j*pi/(2*rank77(id))+beat
 circle(u+r*cos(z),v+r*sin(z),max(1,size*.023),rank77(id)===2?gold:jewelTones[id])
 }
 }
 g.drawImage(wingFrame(id,frame),Math.round(u-size/2),Math.round(v-size*.4),size,size*.8)
 g.restore()
}
function drawFlora(o,X,d,depth){
 if(d<.92||d>11)return
 let size=o.scale/d,Y=180+(180+eyeLift-levelAt(o.x,o.y))/d-size*.95,L=X-size/2
 if(o.bank&&(L>=640||L+size<0))return
 let sheet=o.bank?I.shore109:o.ford?lantern99(o.id):floraTile(o.id,o.variant)
 g.save();g.globalAlpha=min(1,(d-.92)*2,(11-d)*.4)
 for(let i=max(0,floor(L)),end=min(640,L+size);i<end;){
 if(depth[i]<=d){i++;continue}
 let left=i;while(i<end&&depth[i]>d)i++
 g.save();g.beginPath();g.rect(left,0,i-left,360);g.clip()
 if(o.bank){
 let phase=settings[4]||settings[6]?0:floor(clock*(o.id===2?9:5)+o.x*4+o.y*6)&7
 g.drawImage(sheet,80*phase,80*(o.bank-1),80,80,L,Y,size,size)
 g.restore();continue
 }
 g.drawImage(sheet,L,Y,size,size)
 if(o.variant===2&&d>1.5&&d<8)visitSpirit(o.id,X,Y+size*.09,size*.47,o.x+o.y,true)
 if(!settings[4]&&!settings[6]){
 let t=clock*.45+o.x
 for(let j=0;j<4;j++){
 let q=(t+j*.25)%1
 rect(X+size*.31*sin(j*13+t),Y+size*(.75-q*.65),max(1,5/d),max(1,6/d),['#c8ff76','#c9fbff','#ff9334','#ffe688'][o.id])
 }
 }
 g.restore()
 }
 g.restore()
}
let material103
function stone103(){
 if(material103)return material103
 let b=document.createElement('canvas');b.width=b.height=512
 let h=b.getContext('2d',{willReadFrequently:true})
 return material103=[0,1,2,3].map(id=>{
 h.drawImage(I.earth103,0,id*512,512,512,0,0,512,512)
 let near=h.getImageData(0,0,512,512).data
 h.filter='blur(1.3px)';h.drawImage(I.earth103,0,id*512,512,512,0,0,512,512);h.filter='none'
 return [near,h.getImageData(0,0,512,512).data]
 })
}
let stone112
function steps112(){
 if(stone112)return stone112
 let b=document.createElement('canvas');b.width=384;b.height=608
 let h=b.getContext('2d');h.drawImage(I.ascent112,0,0)
 return stone112=h.getImageData(0,0,384,608).data
}
function slope112(){
 let slopes=new Int8Array(W*H)
 for(let p=0;p<W*H;p++)if(+nav.rise[p]>0&&+nav.rise[p]<6)
 for(let step of [1,-1,W,-W])if(+nav.rise[p+step]>+nav.rise[p]&&map[floor((p+step)/W)][(p+step)%W]==='.'){slopes[p]=step;break}
 return slopes
}
