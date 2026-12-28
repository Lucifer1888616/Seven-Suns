function fronts105(c,s,depth){
 for(let o of nav.houses.list){
 let dx=o.x+.5-x,dy=o.y+.5-y
 if(abs(dx)>20||abs(dy)>20)continue
 for(let flip of [0,1]){
 let along=flip?dx:dy,across=flip?dy:dx
 if(abs(along)<=4.5)continue
 let gap=along-Math.sign(along)*4.5
 for(let i=0;i<640;i++){
 let h=(i-320)/330,u=c-h*s,v=s+h*c
 let d=gap/(flip?u:v)
 if(!(d>.025&&d<16&&d<=depth[i]+.0001))continue
 let w=(flip?v:u)*d-across
 if(abs(w)>=4.5)continue
 let base=180+eyeLift-levelAt(x+u*(d-.001),y+v*(d-.001)),height=660/d
 g.globalAlpha=min(1,(16-d)*.25)
 g.drawImage(I.fronts105,floor((4.5+w)*128),o.k*256,1,256,i,180+base/d-height,1,height+1)
 }
 }
 }
 g.globalAlpha=1
}

function arches100(c,s,depth){
 if(!nav?.rise||duel)return
 let arches=[]
 function add(u,v,horizontal,id,wide,variant){
 let dx=u-x,dy=v-y,d=dx*c+dy*s
 if(d<-.5||d>13||abs(dy*c-dx*s)>d+wide)return
 arches.push({dx,dy,d,horizontal,id,wide,variant,base:180+eyeLift-levelAt(u,v)})
 }
 if(nav.hall)for(let sign of [-1,1]){
 let {x:u,y:v}=nav.hall
 add(u,v+sign*2.6,true,n,5.6,3)
 add(u+sign*2.6,v,false,n,5.6,3)
 }
 for(let o of habitat.passes)add(o.x,o.y,o.horizontal,(o.horizontal?y<o.y:x<o.x)?o.to:o.from,3.3,2)
 for(let o of habitat.fords)add(o.cx+.5,o.cy+.5,!o.flip,o.id,3.65,0)
 for(let o of nav.art98?.zones||[]){
 for(let sign of [-1,1]){
 let v=o.kind%2
 add(o.x+.5+sign*3*v,o.y+.5+sign*3*(1-v),!v,floor(o.kind/2),3.1,1)
 }
 }
 for(let o of arches.sort((a,b)=>b.d-a.d)){
 let {dx,dy,horizontal,id,base,wide,variant}=o
 for(let i=0;i<640;i++){
 let slope=(i-320)/330,u=c-s*slope,v=s+c*slope
 let d=horizontal?dy/v:dx/u
 if(!(d>1.05&&d<depth[i]&&d<13))continue
 let f=.5+(horizontal?u*d-dx:v*d-dy)/wide
 if(f<0||f>=1)continue
 let height=wide*(variant===2?247:variant===3?182:220)/d,y0=180+base/d-height
 g.globalAlpha=min(1,(d-1.05)*2,(13-d)*.28)
 if(variant===3)g.drawImage(I.canopy115,floor(f*384),id*256,1,256,i,y0,1,height)
 else if(variant===2)g.drawImage(I.borders113,id*256+floor(f*256),0,1,192,i,y0,1,height)
 else g.drawImage(I.arches100,id*192+floor(f*192),variant*128,1,128,i,y0,1,height)
 }
 }
 g.globalAlpha=1
}
const foot102=document.createElement('canvas')
foot102.width=1;foot102.height=64
{
 let h=foot102.getContext('2d')
 for(let j=0;j<64;j++){h.fillStyle='rgba(8,6,18,'+(.65*(j/63)**3)+')';h.fillRect(0,j,1,1)}
}
function niche106(o,i,j){
 let a=abs(i-o.x),b=abs(j-o.y)
 return max(a,b)<4&&(a+b)%2===0||max(a,b)===4&&min(a,b)===2
}
function inside104(){return nav?.houses?.list[nav.houses.cells[floor(y)*W+floor(x)]-1]}
function sky128(){
 let level=realm128(n),phase=settings[4]||settings[6]?0:t*.18
 let tint=path128?['#60dca1','#67ecf4','#b3f7e6'][level]:['#ffd78a','#ffac9e','#fff6b4'][level]
 g.save()
 for(let j=0;j<4;j++){
 let hx=320+((j*320-a*640/pi+1920)%1280+1280)%1280-640,hy=82+13*sin(j*13+n)
 if(hx< -90||hx>730)continue
 let glow=g.createRadialGradient(hx,hy,2,hx,hy,84)
 glow.addColorStop(0,tint+'59');glow.addColorStop(1,tint+'00')
 rect(hx-84,hy-84,168,168,glow)
 if(!path128)circle(hx,hy,8,tint)
 for(let k=0;k<7;k++){
 let b=phase+k*2*pi/7,r=24+level*10+4*sin(phase*2+k)
 let px=hx+r*cos(b),py=hy+r*sin(b)
 if(!level){circle(hx,hy,21+3*k,tint+'48',false);continue}
 if(level===1)circle((px+hx)/2,(py+hy)/2,18,tint+'88',false)
 if(path128)stroke(px,py,hx+(24+level*10+4*sin(phase*2+k+2))*cos(b+4*pi/7),hy+(24+level*10+4*sin(phase*2+k+2))*sin(b+4*pi/7),tint+'88',1)
 else stroke(hx,hy,px,py,tint+'99',1)
 circle(px,py,2,tint)
 }
 }
 g.restore()
}

function scene(){
 let house=(nav?.rise&&grow().crypts[floor(y)*W+floor(x)])||inside104(),glass=windowArt(n),rows=H,veils=new Set(nav?.hidden?.filter(o=>!o.open).map(o=>o.door))
 aimed=null
 let c=cos(a),s=sin(a),depth=[]
 for(let j=-1;j<=1;j++)g.drawImage(I.vistas,0,n*180,1280,180,Math.round((-81-(a+pi/2)*640/pi)%1280)+j*1280,12,1280,180)
 firmament()
 if(nav?.terrain){landSky();if(!house)crowns107(c,s)}
 if(!house)sky128()
 rect(0,0,640,180,colors[n]+'14');eyeLift=0;if(nav?.rise)terraceFloor(c,s);else pavement(c,s)
 if(nav?.houses||house)ceiling104(c,s,house||nav.houses.list.find(o=>abs(o.x+.5-x)<10&&abs(o.y+.5-y)<10&&(o.x+.5-x)*c+(o.y+.5-y)*s>4))
 for(let i=0;i<640;i++){
 let h=(i-320)/330,u=c-h*s,v=s+h*c,X=floor(x),Y=floor(y),sx=Math.sign(u),sy=Math.sign(v),U=abs(1/u),V=abs(1/v),A=(u>0?X+1-x:x-X)*U,B=(v>0?Y+1-y:y-Y)*V,d,side
 do{side=A>B;if(side){Y+=sy;d=B;B+=V}else{X+=sx;d=A;A+=U}}while(!wall(X,Y))
 depth.push(d);let H=360/d,w=side?x+d*u:y+d*v
 // Two of the four wall faces run right to left on screen. Mirror their columns so art reads correctly.
 let tw=side?(v>0?-w:w):(u<0?-w:w)
 let horizon=180+(eyeLift-levelAt(side?X:X-sx,side?Y-sy:Y))/d,bar=nav?.bars?.[Y*W+X]
 if(bar){g.drawImage(I.ascent112,128*bar+floor((tw-floor(tw))*128),152*(+nav.terrain[Y][X]),1,128,i,horizon-H*.84,1,H*1.34+1);continue}
 let outer=X==0||Y==0||X==W-1||Y==rows-1,high=outer?H*.42:0
 let rose=(X+Y*3+n)%5===0,stained=!rose&&((X+Y)%4===0||(!outer&&(X==4||X==8)))
 let biome=nav?.terrain?.[Y]?.[X]
 let deco98=nav?.art98?.walls[Y*W+X]
 let building=nav?.houses?.list[nav.houses.cells[Y*W+X]-1]
 let vault=nav?.rise&&habitat.crypts[Y*W+X-(side?sy*W:sx)]
 if(duel&&boss?.courtName){
 let row=n*384,col=floor((w-floor(w))*128)
 if(outer){
 high=H*2.3
 let offset=floor((w-(side?5:8))*128)
 g.drawImage(I.courts111,(offset+3840)%384,row,1,384,i,horizon-H/2-high,1,H+high)
 }else g.drawImage(I.courts111,384+128*((X+Y)%2)+col,row+256,1,128,i,horizon-H/2,1,H)
 g.globalAlpha=min(.47,d*.033+(side?.1:0))
 rect(i,horizon-H/2,1,H,ink);g.globalAlpha=1
 continue
 }else if(vault){
 let back=(side?sy*W:sx)===vault.step
 let col=back?floor((w-(side?vault.x:vault.y)+1)*128):floor((tw-floor(tw))*128)
 high=0
 if(back)g.drawImage(I.veils110,max(0,min(383,col)),128*vault.id,1,128,i,horizon-H/2,1,H)
 else g.drawImage(I.halls104,128*((X+Y)%2)+col,vault.id*128,1,128,i,horizon-H/2,1,H)
 rose=true
 }else if(building){
 let style=(abs(X-building.x)+abs(Y-building.y)+building.k)%3
 high=house?max(0,eyeLift/d):0
 if(niche106(building,X,Y)){
 let frame=settings[4]||settings[6]?0:floor(clock*(building.k===4?7:3)+X+Y)&3
 g.drawImage(I.niches106,frame*128+floor((tw-floor(tw))*128),128*building.k,1,128,i,horizon-H/2-high,1,H+high)
 }else g.drawImage(I.halls104,128*style+floor((tw-floor(tw))*128),128*building.id,1,128,i,horizon-H/2-high,1,H+high)
 rose=true
 }else if(deco98!==undefined){
 high=H*(.28+.14*((X+Y)%3))
 g.drawImage(I.shrines98,128*deco98+floor((tw-floor(tw))*128),0,1,128,i,horizon-H/2-high,1,H+high)
 rose=true
 }else if(biome<3){
 high=H*(biome==0?.92:biome==1?.68:.12+((X*3+Y*7)%5)*.095)
 let col=((floor(tw*80)+(side?Y:X)*137+n*61)%384+384)%384,cut=biome==0?floor(11+6*sin(col*pi/32)+3*cos(col*pi/8)+2*sin(col*pi/3)):biome==2?floor(6+4*sin(col*pi/24)+2*cos(col*pi/6)):0
 high-=(H+high)*cut/128
 g.drawImage(worldArt()[biome].wall,col,cut,1,128-cut,i,horizon-H/2-high,1,H+high)
 let face=side?sy:sx
 g.globalAlpha=.07+min(.11,1/(d+1)*.19)
 g.drawImage(I.earth103,(floor(tw*85)+(side?Y:X)*31)&511,biome*512+((X*37+Y*41)%200),1,280,i,horizon-H/2-high,1,H+high)
 g.globalAlpha=face===1?.11:.045
 rect(i,horizon-H/2-high,1,H+high,face===1?'#0b0920':'#ffe3ad')
 g.globalAlpha=1
 rose=true
 }else g.drawImage(rose?glass:stained?I.seals:I[walls[n]],rose||stained?floor((tw-floor(tw))*128):((floor(tw*128)%I[walls[n]].width)+I[walls[n]].width)%I[walls[n]].width,stained?n*128:0,1,128,i,horizon-H/2-high,1,H+high)
 g.globalAlpha=min(.86,d*.085+(side?.21:.04))*(rose?.51:1);rect(i,horizon-H/2-high,1,H+high,ink);g.globalAlpha=1
 if(nav?.rise){
 let base=horizon+H*.5
 g.globalAlpha=1
 g.drawImage(foot102,0,0,1,64,i,base-H*.47,1,H*.47)
 }
 if(nav?.rise){
 let o=habitat.falls[Y*W+X]
 if(o&&o.u===(side?0:-sx)&&o.v===(side?-sy:0)){
 let frame=settings[4]||settings[6]?0:floor(clock*12+X+Y)%12
 let height=(H+high)*.96
 g.globalAlpha=max(.25,1-d*.055)
 g.drawImage(I.falls108,128*frame+floor((tw-floor(tw))*128),192*o.id,1,192,i,horizon+H*.5-height,1,height+1)
 g.globalAlpha=1
 }
 }
 if(veils.has(Y*W+X)){
 g.globalAlpha=settings[4]||settings[6]?1:.81+.18*sin(clock*3)
 g.drawImage(eyeTile(),floor((tw-floor(tw))*128),0,1,128,i,horizon-H*.5,1,H);g.globalAlpha=1
 }}
 if(!house)arches100(c,s,depth)
 if(nav?.houses&&!house)fronts105(c,s,depth)
 reflection102()
 if(house){}else if(nav?.rise&&!duel)weather101(c,s,depth);else skyfall(c,s,depth)
 if(!house)riverTrail(c,s,depth)
 if(!house)garden97(c,s,depth)
 hooves81(c,s,depth)
 floorThreads(c,s,depth)
 oracleRings(c,s,depth)
 for(let m of [...(practice&&keeperDrill?[]:[gate]),...(nav?.hall&&!nav.hall.claimed?[{...nav.hall,k:"relic",item:true,hall:true}]:[]),...(nav?.sites||[]),...(nav?.chests||[]),...(nav?.locks||[]).filter(o=>!o.open),...(nav?.rise?habitat.props.filter(o=>dist(o)<11):[]),...items,...ashes,...mobs,...shots].sort((a,b)=>dist(b)-dist(a))){
 let u=m.x-x,v=m.y-y,d=u*c+v*s;if(d<.08||d>17||(m.k=="obelisk"&&d<.8))continue
 let demon=m.b!==undefined
 let X=320+330*(v*c-u*s)/d,H=300/(demon?max(d,1.18):d)*(m.sentry?1.65:m.b===9?1.58:m.b===13?1.0425:m.b>=10?1.39:m.b===3?1.9:m.b==4?1.04:m.b==8?1.4:demon?1.24:m.item?(m.k=="obelisk"?1.04:m.k=="cage"?.93:m.k=="torch"?.87:m.k=="lotus"?.65:.36):m.k?1:.13)
 // An Archon grows as you near it, but never so far that its head leaves the screen.
 if(m===boss)H=min((n===6?1100:540)/max(d,1.18),(144+180/max(d,1.18))/.94)
 if(m.strain)H*=m.strain===7?.62:m.strain===6?1.16:1
 let Y=demon?180+180/max(d,1.18)-H*.46:180+(m.item?(m.k=="obelisk"?31:m.k=="cage"?34:m.k=="torch"?29:104)/d:0)+(m.k?5*sin(t*3+m.x):0)
 Y+=(eyeLift-levelAt(m.x,m.y))/d
 if(m.b==4)Y-=H*(.12+.06*sin(clock*8+m.x))
 if(m.b===10||m.b===12)Y-=H*(.11+.045*sin(clock*5+m.x))
 if(m.b==3)Y=180+180/max(d,1.18)-H*(n===6?.44:.46)
 if(m.k==="obelisk"){H=390/d;Y=180+(180+eyeLift-levelAt(m.x,m.y))/d-H/2}
 if(m.k==="flora"){drawFlora(m,X,d,depth);continue}
 if(X+H/2<0||X-H/2>=640)continue
 if(!m.k){if(depth[floor(X)]>d){
 for(let i=4;i>0;i--){
 let U=u-m.u*i*.065,V=v-m.v*i*.065,D=U*c+V*s
 if(D>.05){let q=320+330*(V*c-U*s)/D;if(depth[floor(q)]>D)circle(q,Y,H*(.28-i*.05),(m.col||gold)+'66')}}
 if(m.silk){weaveWeb(X,Y,min(80,H*1.65));circle(X,Y,min(9,H*.34),white);continue}
 circle(X,Y,H*.6,'#ff412988');circle(X,Y,H*.33,m.col||gold);circle(X,Y,H*.2,white)}continue}
 if(m.k==='coffer'){
 let size=min(265,193/d),bottom=180+(180+eyeLift-levelAt(m.x,m.y))/d
 for(let i=max(0,floor(X-size*.76)),end=min(640,X+size*.76);i<end;){
 if(depth[i]<=d){i++;continue}
 let l=i;while(i<end&&depth[i]>d)i++
 g.save();g.beginPath();g.rect(l,0,i-l,360);g.clip();casket(m,X,bottom,size)
 if(!m.open&&d>1.05)visitSpirit(m.id,X,bottom-size*1.14,size*.92,m.id+1)
 g.restore()
 }
 continue}
 if(m.k==='sunkey'){if(depth[floor(X)]>d)drawKey(X,Y-102/d,min(H*1.3,152),m.id);continue}
 if(m.k==='quill'){
 if(depth[floor(X)]>d)lostFeather(X,Y-124/d,min(135,H*1.65))
 continue
 }
 if(m.hall&&depth[floor(X)]>d){
 for(let j=1;j<=5;j++)circle(X,Y,H*(.35+j*.12),'#ffc84e20')
 circle(X,Y,H*.65,gold,false);circle(X,Y,H*.8,colors[n],false)
 }
 if(m.k=='lotus'&&depth[floor(X)]>d){circle(X,Y,H*.56,'#ff57d837');circle(X,Y,H*.75,'#ff63bb19')}
 if(m.k==='obelisk'&&nav)shrineHalo(m,c,s,depth)
 if(m.k=='obelisk'&&m.active&&depth[floor(X)]>d){
 for(let j=0;j<8;j++)circle(X,Y,H*(.10+j*.044),(m.blessed?gold:jade)+'0b')
 circle(X,Y,H*(.12+.03*sin(4*t)),m.blessed?gold:jade,false)}

 if(m.k=='torch'&&d<6&&depth[floor(X)]>d){
 let r=H*(.51+.05*sin(t*14+m.x)),q=Y-H*.23
 let light=g.createRadialGradient(X,q,0,X,q,r);light.addColorStop(0,'#ffac39cc');light.addColorStop(1,'#ff551100');rect(X-r,q-r,2*r,2*r,light)}
 if(m.region!==undefined&&!m.ash&&depth[floor(X)]>d)crest79(m,X,Y,H)
 if(m.sentry&&!m.ash&&depth[floor(X)]>d)aureole(m,X,Y,H)
 if(demon&&depth[floor(X)]>d){castingSign(m,X,Y,H)}
 let sprite=demon?I.courtfolk:I[m.k],sx=demon?pose(m)*160:0,sy=demon?(m===boss?8+n:m.b>3?m.b-1:m.b)*160:0
 if(m.k==="obelisk"){sprite=I.altars114;sx=160*nav.sites.indexOf(m);sy=m.blessed?320:m.active?160:0}
 if(m.b>=9){sprite=I.nightfolk;sy=(m.b-9)*160}
 if(demon){
 let dir=facing82(m),frame=pose(m)
 if(dark93(m)){sprite=spun82(20,frame,dir);sx=sy=0}
 else if(m.sentry){sprite=vestment(n,frame,settings[4]?0:floor(clock*7)%8,dir);sx=sy=0}
 else if(m.b===13||m.b===12||frame<13&&(dir||m.b===9)){
 let row=m.b>=9?m.b+6:sy/160
 sprite=spun82(row,frame,dir);sx=sy=0
 }
 }
 if(demon&&m.strain){sprite=garb141(m,sprite,sx,sy);sx=sy=0}
 if(m.ash)g.globalAlpha=1-m.ash/.375
 if(m.shield>0)g.filter='sepia(1) brightness(1.8)';else if(m.hit>0&&!settings[6])g.filter='brightness(1.6)'
 if(m===gate&&mobs.length)g.filter='grayscale(1) brightness(.45)'
 let left=X-H/2,right=min(640,Math.ceil(X+H/2))
 for(let j=max(0,Math.ceil(left));j<right;){
 if(depth[j]<=d){j++;continue}
 let start=j;while(j<right&&depth[j]>d)j++
 let width=min(j-start,left+H-start)
 if(demon&&!m.ash&&width>3&&mode=='play'&&!atlas&&abs(X-start-width/2)<H*.24){
 record(m)
 if(start<=320&&j>320&&abs(X-320)<H*.28)aimed=m
 }
 if(width>0&&m.k=='cage')g.drawImage(I.ibis,160*floor(t*8%8)+sx+160*(start-left)/H,160*n,width*160/H,160,start,Y-H/2,width,H)
 if(width>0)g.drawImage(sprite,sx+160*(start-left)/H,sy,width*160/H,160,start,Y-H/2,width,H)
 }
 g.globalAlpha=1;g.filter='none'
 if(depth[floor(X)]>d){giltRing(m,X,Y,H);regalia(m,X,Y,H);bell90(m,X,Y,H);crown93(m,X,Y,H);stars89(m,X,Y,H);halo88(m,X,Y,H);sigil87(m,X,Y,H)}}
 oathLinks(c,s,depth)
 hymnThreads(c,s,depth)
 drawImpacts(c,s,depth)
 scarabSight(c,s,depth)
 if(!settings[4])motes();staff();drawFlood();solarWings();procession()
 if(hurt>0){if(settings[6]){rect(0,31,4,289,'#fd5353');rect(636,31,4,289,'#fd5353')}else rect(0,0,640,360,'#ff214236')}
 if(settings[5]){
 for(let [u,v] of [[1,0],[-1,0],[0,1],[0,-1]])for(let [col,w] of [[ink,6],['#f6ff53',3]])stroke(320+6*u,180+6*v,320+14*u,180+14*v,col,w)
 circle(320,180,3,ink);circle(320,180,1.6,white)
 }else{circle(320,180,6,white,false);circle(320,180,1,white)}
 rect(0,0,640,31,ink);label('0'+(n+1)+'  '+spheres[n].toUpperCase()+'   /   '+(house?.crypt?["Lotus Reliquary","Lunar Reliquary","Scarab Reliquary","Watchful Reliquary"][house.id]:house?houseNames104[house.k]:nav?.hall&&dist(nav.hall)<5.5?greatHalls[n]:district98()?places98[district98().kind]:nav?.terrain?lands[+nav.terrain[floor(y)][floor(x)]]:names[n]).toUpperCase(),14,20,13,gold,'left')
 if(gauntlet&&!atlas)pacePanel()
 if(repeatHall)label('REPLAY   /   '+elapsed.toFixed(2)+'s',623,20,13,jade,'right')
 else if(gauntlet)label((pick+1)+'/7   '+elapsed.toFixed(1)+'s',623,20,13,gold,'right')
 else label(mobs.length?duel?'BOSS  /  '+(boss.h<=boss.max/2?'II':'I'):'WARDENS  '+mobs.length:'GATE OPEN',623,20,13,mobs.length?white:jade,'right')
 if(timer>0&&!(echo130.time>0&&allowed130()&&temple116.earned())){rect(97,37,446,25,ink);label(msg,320,55,13,white)}
 if(duel&&mobs.length){rect(324,2,212,27,ink);label(roar93(boss)?'1  TIDE   /   BREAK THE CROWN':boss.weave?.broken93?'CROWN BROKEN   /   DODGE FAN':rulers[n].toUpperCase()+(boss.shield?'  /  SHIELDED':boss.weave?'  /  LOCKED':''),430,14,11,colors[n]);rect(336,20,188,5,'#473646');rect(336,20,188*boss.h/boss.max,5,colors[n]);if(roar93(boss))rect(336,26,188*boss.delay/.56,3,jade);forecast()}
 rect(0,320,640,40,ink)
 belt()
 if(!atlas&&(spell>=3||mana<price(spell))){
 let path=targets86(),status=''
 if(mana<price(spell))status='LOW MANA'
 else if(path.length){
 let stop=path.findIndex(m=>m.shield>0)
 status=stop===0?'SHIELDED':spell===4?(dist(path[0])>3.5?'CLOSER':path[0].light87>0?'LINK ×'+links87(path[0]).length:'IN RANGE'):'PIERCE ×'+min(4,stop<0?path.length:stop)
 }
 if(path[0]?.light87>0&&!(path[0].shield>0)){
 let m=path[0],txt=(spell===3?'9 SIPHON':'MARK')+'  '+m.light87.toFixed(1)+'s'
 rect(270,84,100,17,ink);label(txt,320,96,11,hues[3])
 }
 if(status){rect(282,198,76,15,ink);label(status,320,209,10,hues[spell])}
 }
 if(seeing)rect(0,31,640,289,'#33ddff12')
 if(!atlas){
 if(detail()){rect(534,144,101,16,ink);label('J  FIELD GUIDE',584,156,10,gold);rect(534,160,101,15,ink);label('H  PROGRESS',584,171,10,jade)}
 if(nav?.grove97){
 let q=nav.grove97,inside=within97({x,y})
 rect(207,291,226,22,ink)
 label((inside?'BRIAR WARD':'OUTSIDE WARD')+'  '+q.left.toFixed(1)+'s   ×'+q.caught,320,305,12,inside?jade:gold)
 rect(208,310,224*q.left/4,2,jade)
 }
 if(aimed&&bloom97(aimed)){
 rect(208,64,224,19,ink);label('2   CINDER   /   BRIAR WARD',320,77,12,gold)
 rect(208,81,224*aimed.delay/.78,2,jade)
 }
 if(aimed&&ringing90(aimed)){
 rect(210,64,220,19,ink);label('1   TIDE   /   SILENCE THE BELL',320,77,11,jade)
 rect(210,81,220*aimed.delay/.65,2,jade)
 }
 if(aimed?.b===9&&aimed.lock!==undefined&&!aimed.rushing){
 rect(212,64,216,19,ink);label('Z   /   DASH ASIDE',320,77,12,gold)
 }
 if(aimed&&praying88(aimed)){
 let rank=1+(aimed.rank84||0)
 rect(212,64,216,19,ink)
 label('BREAK PRAYER   /   +'+rank+' MANA',320,77,12,jade)
 rect(212,81,216*max(0,aimed.delay)/.78,2,gold)
 }
 if(aimed&&!duel&&timer<=0){
 if(aimed.b===8&&(aimed.shield>0||aimed.fracture>0)){
 let active=aimed.shield>0,col=active?gold:jade
 let tip=!active?'EXPOSED   +1 DAMAGE':rush.wait>0?'DASH RECHARGING':dist(aimed)>2.95?'MOVE CLOSER':'Z   DASH INTO WARD'
 rect(228,63,184,21,ink);label(tip,320,76,11,col)
 rect(233,80,174*(active?aimed.shield/1.1:aimed.fracture/2),2,col)
 }
 let i=pageOf(aimed)
 rect(228,37,184,26,ink);label(aimed.region!==undefined?rites79[aimed.region].toUpperCase():aimed.sentry?sentinels[n].toUpperCase():aimed.stun>0?'STUNNED  '+aimed.stun.toFixed(1)+'s':boundMate(aimed)?'OATHBOUND  •  HASTE':aimed.crown?diadem[aimed.crown].toUpperCase()+' CROWN • '+(aimed.shield?'WARD':bounty[aimed.crown]):(aimed.strain?strains[aimed.strain].toUpperCase()+' ':'')+creatures[i].toUpperCase()+(aimed.shield?' • WARD':''),320,51,12,gems[aimed.crown]||white)
 rect(233,56,174,3,'#50223c');rect(233,56,min(174,174*aimed.h/(aimed.cap||[3,4,5,3,4,4,5,7][i])),3,aimed.shield?gold:colors[n])
 }}
 if(!atlas){
 let sentinel=mobs.find(o=>o.sentry)
 if(sentinel&&dist(sentinel)<9&&clear(sentinel)){
 rect(183,70,274,22,ink)
 label(sentinel.weave?'LOCKED   /   Dodge the dotted paths':greatHalls[n].toUpperCase()+'   /   RELIC SEALED',320,85,12,colors[n])
 }
 draw130();ritePanel();oracleCue();silkOverlay();hazard();triadMeter();prayerMeter();if(duel&&mobs.length)boonPanel(false)
 if(nearbySite()>=0&&timer<=0){rect(151,257,338,21,ink);label(shrineNames[nearbySite()].toUpperCase()+'   /   TAB • 1–5 • ENTER TO TRAVEL',320,271,12,jade)}
 if(nearby()){rect(166,282,308,26,ink);label('I   /   Listen to the captive ibis',320,300,13,jade)}
 if(guard){let u=nav&&(nav.target||seek||!mobs.length)?150:36;bird(n,u,65,58);label('WARD',u,104,10,gold)}
 if(detail()&&!duel&&nav?.quills!==undefined){rect(534,193,101,16,ink);label((nav.target?.key==='KeyU'?'U STOP   ':'U FIND   ')+nav.quills+'/3',584,205,10,jade)}
 if(detail()&&!duel&&items.some(o=>o.k==='cage')){rect(534,176,101,16,ink);label('TAB + I   IBIS',584,188,10,jade)}
 }
 if(!atlas&&nearbySite()>0&&!nav.sites[nearbySite()].blessed){
 rect(149,257,342,22,ink);label('B   Seven Lamps    /    '+offerings[nearbySite()]+'    •    Tab  Travel',320,272,12,gold)}
 if(!atlas&&nav?.hidden){
 let close=nearVeil()
 if(detail()){rect(534,249,101,18,ink)
 label(close?'G  LIFT VEIL':'G  EYES  '+nav.hidden.filter(o=>o.open).length+'/'+nav.hidden.length,584,262,11,close?jade:gold)}
 if(nav.hidden.length===3&&nav.hidden.some(o=>o.open)&&!nav.chanted){
 rect(534,267,101,10,ink);label('N  VERSE',584,275,10,jade)}
 if(close){rect(215,214,210,23,ink);label('G   /   LIFT THE VEIL',320,230,13,jade)}
 }
 if(detail()&&!atlas&&nav?.chests){
 rect(534,230,101,18,ink);label('C  CHESTS  '+nav.chests.filter(o=>o.open).length+'/4',584,243,11,gold)
 }
 if(detail()&&!atlas&&nextLock()){
 rect(10,248,108,17,ink);label('X  '+lockNames[nextLock().id].toUpperCase()+' KEY',64,260,11,lockColors[nextLock().id])
 }
 escortHud();if(!atlas)chainPanel();bondCue();direction();chart(atlas);tips140.draw()
}
