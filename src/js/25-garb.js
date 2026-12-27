// SEVEN SUNS CXLI • Marks of the Strains
// Each strain wears its trait on the body. A decorated copy of the creature's current frame is
// painted once, fitted to that frame's outline, and kept for reuse.
const garbed=new Map(),garbIds=new WeakMap()
let garbCount=0
// The colour washed lightly over each strain: index matches strains.
const strainHue=['','#ff6a1a','#52d65a','#55d8ff','#ff1f3d','#d86bff','#8d99ab','#d6f5a0']
function garb141(m,source,sx,sy){
 let k=m.strain,id=garbIds.get(source)
 if(!id)garbIds.set(source,id=++garbCount)
 // Two or three phases give the glow and flames movement without repainting every frame.
 let phase=settings[4]||settings[6]?0:floor(clock*6)%3,angry=k===4&&m.h<=m.cap/2?1:0
 let key=[k,id,sx,sy,phase,angry].join()
 let done=garbed.get(key)
 if(done)return done
 let body=document.createElement('canvas');body.width=body.height=160
 let b=body.getContext('2d',{willReadFrequently:true})
 b.imageSmoothingEnabled=false
 b.drawImage(source,sx,sy,160,160,0,0,160,160)
 // Find the outline of this frame so details sit on the creature whatever its shape.
 let data=b.getImageData(0,0,160,160).data,left=160,right=0,top=160,low=0,sumX=0,sumY=0,count=0
 for(let j=0;j<160;j+=2)for(let i=0;i<160;i+=2)if(data[(j*160+i)*4+3]>100){
  left=min(left,i);right=max(right,i);top=min(top,j);low=max(low,j);sumX+=i;sumY+=j;count++
 }
 if(!count){left=40;right=120;top=30;low=150;sumX=80;sumY=90;count=1}
 let cx=sumX/count,cy=sumY/count,w=right-left,h=low-top
 let out=document.createElement('canvas');out.width=out.height=160
 let p=out.getContext('2d')
 p.imageSmoothingEnabled=false
 function path(points,fill,edge,width=2){
  p.beginPath();points.forEach(([u,v],i)=>i?p.lineTo(u,v):p.moveTo(u,v));p.closePath()
  if(fill){p.fillStyle=fill;p.fill()}
  if(edge){p.strokeStyle=edge;p.lineWidth=width;p.stroke()}
 }
 function line(points,color,width){
  p.beginPath();points.forEach(([u,v],i)=>i?p.lineTo(u,v):p.moveTo(u,v));p.strokeStyle=color;p.lineWidth=width;p.stroke()
 }
 function dot(u,v,r,color){p.beginPath();p.arc(u,v,r,0,pi*2);p.fillStyle=color;p.fill()}
 function glow(u,v,r,inner,outer){
  let q=p.createRadialGradient(u,v,0,u,v,r);q.addColorStop(0,inner);q.addColorStop(.45,outer);q.addColorStop(1,outer.slice(0,7)+'00')
  dot(u,v,r,q)
 }
 const keep=(u,r)=>max(r+1,min(159-r,u))
 // ---- behind the body
 if(k===3){
  // Two afterimages: the creature is in more than one place.
  for(let [shift,color] of [[-13-phase*2,'#3ae8ff'],[13+phase*2,'#a86bff']]){
   let ghost=document.createElement('canvas');ghost.width=ghost.height=160
   let q=ghost.getContext('2d');q.drawImage(body,0,0);q.globalCompositeOperation='source-in';q.fillStyle=color;q.fillRect(0,0,160,160)
   p.globalAlpha=.6;p.drawImage(ghost,shift,0);p.globalAlpha=1
  }
 }
 if(k===4){
  // A crown of flame tongues, far taller once enraged.
  for(let i=0;i<11;i++){
   let t=i/10,u=left-6+t*(w+12),base=top+h*(.55-.3*sin(t*pi)),rise=(angry?46:26)*(.6+.4*abs(sin(i*2.3+phase*2)))
   path([[u-9,base+14],[u-3+phase*2,max(2,base-rise)],[u+9,base+14]],i%2?'#ff2038':'#ff8a1e')
  }
 }
 p.drawImage(body,0,0)
 // ---- painted onto the body only
 p.globalCompositeOperation='source-atop'
 p.globalAlpha=k===6?.24:.2;p.fillStyle=strainHue[k];p.fillRect(0,0,160,160);p.globalAlpha=1
 if(k===1){
  // Molten fissures spreading from the core.
  for(let i=0;i<7;i++){
   let a=i*pi*2/7+.4,u=cx,v=cy,points=[[u,v]]
   for(let j=1;j<=4;j++){u+=cos(a+(j%2?.5:-.5))*w*.13;v+=sin(a+(j%2?.5:-.5))*h*.13;points.push([u,v])}
   line(points,'#3a0d04',5);line(points,phase===1?'#ffe27a':'#ff7a18',2.5)
  }
 }
 if(k===6){
  // Riveted steel bands across chest, waist and shins.
  for(let [at,tall] of [[.36,13],[.56,11],[.76,9]]){
   let v=top+h*at
   p.fillStyle='#151a22';p.fillRect(0,v-2,160,tall+4)
   p.fillStyle='#8793a6';p.fillRect(0,v,160,tall)
   p.fillStyle='#dbe3ef';p.fillRect(0,v,160,3)
   for(let u=left+4;u<right;u+=13){dot(u,v+tall*.6,3,'#232a35');dot(u-1,v+tall*.6-1,1.3,'#f4f8ff')}
  }
  p.fillStyle='#151a22';p.fillRect(cx-4,top+h*.36,8,h*.5)
 }
 if(k===4)for(let i=0;i<3;i++){
  let u=cx-w*.2+i*w*.16
  line([[u+10,cy-h*.12],[u-6,cy+h*.2]],'#2a0207',6);line([[u+10,cy-h*.12],[u-6,cy+h*.2]],'#ff3048',3)
 }
 p.globalCompositeOperation='source-over'
 // ---- worn on top
 if(k===1){
  let r=max(13,w*.17)+phase*2
  glow(cx,cy,r*2,'#fff6c8ee','#ff7a18aa');dot(cx,cy,r*.6,'#ffb02a');dot(cx,cy,r*.32,'#fff8d8')
  p.strokeStyle='#4a1204';p.lineWidth=3;p.beginPath();p.arc(cx,cy,r*.72,0,pi*2);p.stroke()
 }
 if(k===2){
  // Clutches of egg sacs, each with something curled inside.
  for(let [u,v,r] of [[cx-w*.32,cy-h*.14,15],[cx+w*.3,cy-h*.2,13],[cx+w*.22,cy+h*.12,11],[cx-w*.2,cy+h*.2,10],[cx-w*.36,cy+h*.04,8]]){
   u=keep(u,r);let s=r+(phase===1?1:0)
   dot(u,v,s+2,'#10300f');dot(u,v,s,'#7be36acc');dot(u+1,v+2,s*.45,'#1d4a22');dot(u+3,v,s*.18,'#f4ff9a');dot(u-s*.38,v-s*.4,s*.2,'#f0fff0')
  }
 }
 if(k===7){
  // A broken shell still on the head.
  let u=cx,v=top+12
  path([[u-22,v+6],[u-19,v-8],[u-11,v-3],[u-5,v-14],[u+3,v-6],[u+10,v-15],[u+16,v-4],[u+22,v-9],[u+23,v+6]],'#eee6c4','#5b5232')
 }
 if(k===3){
  // A tear through the middle, and shards turning about it.
  let v=floor(top+h*.45),slice=document.createElement('canvas');slice.width=160;slice.height=14
  slice.getContext('2d').drawImage(out,0,v,160,14,0,0,160,14)
  p.clearRect(0,v,160,14);p.drawImage(slice,11,v)
  p.fillStyle='#d6fbff';p.fillRect(left-4,v,w+8,2);p.fillRect(left+8,v+12,w,2)
  for(let i=0;i<5;i++){
   let a=i*pi*2/5+phase*.42,u=keep(cx+cos(a)*(w*.55+8),7),q=keep(cy+sin(a)*h*.34,11)
   path([[u,q-11],[u+6,q],[u,q+11],[u-6,q]],i%2?'#c58bff':'#7df3ff','#17103a')
  }
 }
 if(k===4){
  // Burning eyes and horns of fire.
  let v=top+h*.2
  for(let side of [-1,1]){
   glow(cx+side*9,v,angry?12:9,'#ffffffee','#ff1028cc')
   path([[cx+side*12,top+10],[cx+side*30,max(3,top-14)],[cx+side*22,top+14]],'#ff3b30','#3c0008')
  }
 }
 if(k===5){
  // Three orbs held in a fan, one for each shot.
  let base=max(34,top+14)
  for(let [side,rise] of [[-1,6],[0,24],[1,6]]){
   let u=keep(cx+side*max(30,w*.4),13),v=max(14,base-rise-phase)
   line([[cx,top+h*.3],[u,v]],'#e7b4ffaa',3)
   glow(u,v,17,'#ffffffee','#b23bffbb');path([[u,v-10],[u+8,v],[u,v+10],[u-8,v]],'#e9b6ff','#3b0b58')
  }
 }
 if(k===6){
  // Pauldrons and a browed helm stand proud of the outline.
  for(let side of [-1,1]){
   let u=keep(cx+side*w*.34,21),v=top+h*.3
   path([[u-19,v+10],[u-16,v-9],[u,v-18],[u+16,v-9],[u+19,v+10],[u,v+4]],'#9aa6b8','#161b24',3)
   line([[u-12,v-7],[u,v-13],[u+12,v-7]],'#eef3fb',2.5)
   path([[u+side*8,v-13],[u+side*20,v-28],[u+side*15,v-8]],'#cfd8e6','#161b24')
   dot(u,v-3,3,'#232a35')
  }
  let v=top+h*.13
  path([[cx-20,v+7],[cx-17,v-10],[cx,v-17],[cx+17,v-10],[cx+20,v+7],[cx+8,v+2],[cx,v+10],[cx-8,v+2]],'#8793a6','#161b24',3)
  line([[cx,v-15],[cx,v+7]],'#eef3fb',3)
 }
 if(garbed.size>=420)garbed.delete(garbed.keys().next().value)
 garbed.set(key,out)
 return out
}

