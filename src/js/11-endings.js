let fall94=null
function beginFall94(){
 if(n!==6||practice)return
 fall94={age:0,bells:0};until=0
}
function ending94(dt){
 let f=fall94
 f.age+=dt
 let age=f.age,still=settings[4],p=still?1:min(1,max(0,(age-.45)/3.15)),r=still?1:min(1,max(0,(age-2.9)/1.6))
 let count=min(7,floor(p*7))
 if(count>f.bells){f.bells=count;let hz=[220,247,294,330,392,440,659][count-1];tone(hz,hz,.45,.046)}
 g.save()
 g.drawImage(I.vistas,0,1080,640,180,0,0,640,360)
 rect(0,0,640,360,'#09051bd9')
 let glow=g.createRadialGradient(320,160,0,320,160,238)
 glow.addColorStop(0,r>.5?'#6bfed7':'#e768bf');glow.addColorStop(1,'#11082000')
 g.globalAlpha=.25+.45*r;rect(0,0,640,340,glow);g.globalAlpha=1
 for(let j=0;j<92;j++){
 let u=(j*193)%640,v=(j*79+360-(still?0:age*(5+j%12)))%360
 rect(u,v,j%3+1,1,j%3?gold:jade)
 }
 for(let radius of [103,107,122,125])circle(320,164,radius,radius===107?gold:'#96644f',false)
 if(r>0){
 g.save();g.globalAlpha=r
 for(let j=0;j<32;j++){
 let b=j*pi/16
 stroke(320,164,320+154*cos(b),164+154*sin(b),'#ffdb833d',2)
 }
 for(let j=0;j<7;j++){
 let w=88-j*10
 g.beginPath();g.moveTo(320-w,262);g.lineTo(320-w,165)
 g.quadraticCurveTo(320-w,113+j*8,320,62+j*13)
 g.quadraticCurveTo(320+w,113+j*8,320+w,165);g.lineTo(320+w,262)
 g.fillStyle=j===6?'#fffadd':'#123045';g.fill();g.strokeStyle=j%2?gold:jade;g.lineWidth=2;g.stroke()
 }
 for(let j=0;j<8;j++)rect(286-j*12,260+j*4,68+j*24,3,j%2?gold:jade)
 g.restore()
 }
 if(p<1){
 let tile=spun82(20,age<.45?10:12,0)
 for(let j=0;j<20;j++)for(let i=0;i<20;i++){
 let id=i*83+j*139,q=min(1,max(0,(p-(19-j)*.032-(id%11)*.014)*4))
 if(q===1)continue
 let u=200+i*12+q*(i-10)*6,v=51+j*12-q*q*(40+id%95)
 g.globalAlpha=1-q
 if(q>.21)rect(u,v,4,4,id%2?gold:jade)
 else g.drawImage(tile,i*8,j*8,8,8,u,v,12,12)
 }
 g.globalAlpha=1
 }
 for(let j=0;j<7;j++){
 let b=pi*(1.04+.92*j/6),u=320+144*cos(b),v=172+133*sin(b)
 let q=still?1:min(1,max(0,(age-.9-j*.45)/1.1))
 u+=(320+42*(j-3)-u)*q;v+=(302-v)*q
 circle(u,v,14,ink);circle(u,v,13,q?jade:gold,false)
 if(!q)label(['I','II','III','IV','V','VI','VII'][j],u,v+4,12,gold)
 else {g.save();g.translate(u,v);g.rotate(pi/4);rect(-5,-5,10,10,jade);rect(-2,-2,4,4,white);g.restore()}
 }
 label(r>.5?'THE SEVENTH GATE':'THE FALL OF YALDABOATH',320,25,17,white,'center','serif')
 rect(0,325,640,35,ink)
 label(r>.5?'The last seal opens.':count+'  /  7    SEALS BROKEN',320,347,13,jade)
 label('Enter   Skip',626,347,11,gold,'right')
 g.restore()
 if(age>=(still?1.5:5.5))fall94=null
}
function discern(k){
 if(k!=answers[n]){wrong=true;return}
 mode='gift';down=false;save();if(!(done128&(1<<n)))open128('rite')
}
let shore=null
const lightsOfHome=Array.from({length:7},(_,i)=>[320+221*cos(-pi/2+i*2*pi/7),177+112*sin(-pi/2+i*2*pi/7)])
const voices95=[
 ['I washed the moon’s reflection from my hands.','A green hand lifted the reed beside mine.','I heard my own name beneath the river.','Seven palms turned upward to catch the rain.','Min-Hapi poured the flood into a single seed.','The Logos stirred in the reeds.','The last gate opened on the riverbank.'],
 ['The moon kept watch on my first night of exile.','I hid one ember in the folds of my cloak.','A stranger warmed her hands beside my fire.','We traced a road between the stars.','My scattered sparks returned as a swarm.','I heard the Logos in the morning birds.','I saw my old doorway shining in the sun.']]
function trail95(q){
 if(!q.order95)q.order95=lightsOfHome.map((_,i)=>i).filter(i=>q.lit>>i&1)
 return q.order95
}
function guide95(q){
 let list=lightsOfHome.filter((_,i)=>!(q.lit>>i&1))
 return q.to&&hypot(q.u-q.to[0],q.v-q.to[1])>2?q.to:list.sort((a,b)=>hypot(q.u-a[0],q.v-a[1])-hypot(q.u-b[0],q.v-b[1]))[0]||[320,177]
}
function path95(q,T){
 let order=trail95(q),[u,v]=guide95(q),col=hero?gold:jade
 for(let i=1;i<order.length;i++){
 let [a,b]=lightsOfHome[order[i-1]],[c,d]=lightsOfHome[order[i]]
 stroke(a,b,c,d,col+'99',1.5)
 }
 let len=hypot(q.u-u,q.v-v)
 if(len<25)return
 for(let j=12+(T*22)%12;j<len-10;j+=12){
 circle(q.u+(u-q.u)*j/len,q.v+(v-q.v)*j/len,2,col)
 }
 circle(u,v,26+2*sin(T*3),col,false)
}
function seal95(q,T){
 g.save();g.translate(320,177)
 let col=hero?gold:jade
 for(let j=0;j<7;j++){
 g.rotate(2*pi/7)
 let c=(q.lit>>j&1)?col:'#ae90cd'
 g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-25,-31,0,-48);g.quadraticCurveTo(25,-31,0,0)
 g.fillStyle=c+'36';g.fill();g.strokeStyle=c;g.lineWidth=1.5;g.stroke()
 if(hero)stroke(0,-18,0,-55,c,2)
 else circle(0,-34,3,c)
 }
 circle(0,0,15,ink);circle(0,0,13,col,false)
 circle(0,0,6+sin(T*2),q.lit===127?white:col)
 g.restore()
}
function crossRiver(){
 if(trial){mode='win';return}
 shore??={u:320,v:264,lit:0,last:-1}
 mode='shore';down=false;save()
}
let song96=null
function complete96(){return mode==='win'&&!trial&&shore?.lit===127}
function card96(active=-1){
 let cv=document.createElement('canvas');cv.width=1920;cv.height=1080
 let ctx=cv.getContext('2d'),accent=hero?'#ffca71':'#7dedd0',cream='#fff1ce'
 ctx.scale(3,3)
 function text96(txt,x,y,size,col=cream,align='center',font='serif'){
 ctx.fillStyle=col;ctx.font='bold '+size+'px '+font;ctx.textAlign=align;ctx.fillText(txt,x,y)
 }
 function line96(x,y,a,b,c,w=.7){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke()}
 function orb(x,y,r,c,fill=false){ctx.beginPath();ctx.arc(x,y,r,0,2*pi);ctx.strokeStyle=ctx.fillStyle=c;ctx.lineWidth=.7;if(fill)ctx.fill();else ctx.stroke()}
 let bg=ctx.createRadialGradient(152,177,8,154,175,323)
 bg.addColorStop(0,hero?'#794239':'#175762');bg.addColorStop(.51,'#24193e');bg.addColorStop(1,'#100e22')
 ctx.fillStyle=bg;ctx.fillRect(0,0,640,360)
 for(let i=0;i<220;i++)orb(18+(i*167+run%223)%269,18+(i*73)%324,i%4?.4:.85,'#ffe7b580',true)
 for(let j of [9,13]){ctx.strokeStyle=j===9?gold:'#916b49';ctx.strokeRect(j,j,640-2*j,360-2*j)}
 for(let x of [11,629])for(let y of [11,349]){orb(x,y,5,gold,true);orb(x,y,3,'#160d25',true)}
 text96('S E V E N   S U N S',152,42,11,gold)
 text96(hero?'Solar Exile':'Min-Hapi Devotee',152,320,16,cream)
 text96(names128[path128],305,46,23,cream,'left')
 text96('P L E R O M A    /    '+ranks[rank].toUpperCase(),306,64,9,accent,'left','monospace')
 line96(306,75,604,75,gold);line96(306,300,604,300,gold)
 let order=trail95(shore),pts=order.map(id=>{let z=id*2*pi/7-pi/2;return [152+102*cos(z),181+102*sin(z)]})
 for(let r of [74,99,105,117])orb(152,181,r,'#dfad6677')
 for(let i=0;i<84;i++){let z=i*pi/42;line96(152+109*cos(z),181+109*sin(z),152+115*cos(z),181+115*sin(z),i%3?'#dfad6655':gold)}
 for(let j=1;j<7;j++)line96(...pts[j-1],...pts[j],j===active?cream:accent+'99',j===active?2:1)
 ctx.save();ctx.translate(152,181);orb(0,0,47,'#100e22cf',true)
 for(let i=0;i<7;i++){
 ctx.rotate(2*pi/7);ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(-21,-23,0,-40);ctx.quadraticCurveTo(21,-23,0,0)
 ctx.fillStyle=accent+'44';ctx.fill();ctx.strokeStyle=accent;ctx.stroke()
 if(hero)line96(0,-12,0,-49,gold,1.4);else orb(0,-25,3,accent,true)
 }
 orb(0,0,11,'#110f27',true);orb(0,0,7,cream,true);ctx.restore()
 order.forEach((id,i)=>{
 let [x,y]=pts[i],col=colors[id],v=93+i*31
 orb(x,y,13,'#100e22',true);orb(x,y,12,col);orb(x,y,10,col,true)
 if(i===active)orb(x,y,17,cream)
 text96(i+1,x,y+4,11,ink)
 text96('0'+(i+1)+'   '+spheres[id].toUpperCase(),306,v,9,col,'left','monospace')
 text96(stages128[path128][id],306,v+13,11,i===active?accent:cream,'left')
 })
 text96(timeText()+'    •    '+flowers+'/7 LOTUSES    •    '+run.toString(16).toUpperCase(),306,323,10,gold,'left','monospace')
 return cv
}
function replay96(dt){
 let q=song96;q.age+=dt
 let i=floor(q.age/.91)
 if(i>=7||!complete96()){song96=null;return}
 if(i!==q.last){
 q.last=i;let hz=[261,294,330,392,440,523,588][trail95(shore)[i]]
 tone(hz,hz,.84);q.image=card96(i)
 }
 g.drawImage(q.image,0,0,640,360)
}
function export96(){
 let a=document.createElement('a');a.download='SevenSuns-'+(hero?'SolarExile':'MinHapi')+'-'+run.toString(16)+'.png'
 a.href=card96().toDataURL();a.click()
}
function shoreAction(){
 if(shore.lit===127&&hypot(shore.u-320,shore.v-177)<40){tone(392,784,1);mode='win'}
}
function shoreScene(dt){
 let q=shore,T=settings[4]?0:t
 let u=(K.KeyD||K.ArrowRight||0)-(K.KeyA||K.ArrowLeft||0),v=(K.KeyS||K.ArrowDown||0)-(K.KeyW||K.ArrowUp||0)
 if(u||v)delete q.to
 else if(q.to){u=q.to[0]-q.u;v=q.to[1]-q.v}
 let d=hypot(u,v),step=min(dt*165,q.to?d:100)
 if(d){q.u=max(18,min(622,q.u+step*u/d));q.v=max(45,min(301,q.v+step*v/d))}
 let bg=g.createRadialGradient(320,177,10,320,177,340)
 bg.addColorStop(0,'#88456d');bg.addColorStop(.42,'#362456');bg.addColorStop(1,'#080d24')
 rect(0,0,640,360,bg)
 for(let i=0;i<240;i++)rect(i*139%640,i*i*31%317,1+i%2,1+i%2,i%4?'#ffe5bd85':'#b4faff')
 for(let j=0;j<7;j++){
 g.beginPath();g.ellipse(320,177,221-j*8,112-j*4,0,0,2*pi);g.strokeStyle='#d2adf12e';g.stroke()
 }
 path95(q,T)
 for(let i=0;i<7;i++){
 let [x,y]=lightsOfHome[i],c=colors[i]
 if(!(q.lit>>i&1)&&hypot(x-q.u,y-q.v)<24){
 trail95(q).push(i);q.lit|=1<<i;q.last=i;let f=[261,294,330,392,440,523,588][i];tone(f,f,.8);save()
 }
 let on=q.lit>>i&1
 if(on){stroke(x,y,320,177,c+'99',1.5);let [a,b]=lightsOfHome[(i+3)%7];stroke(x,y,a,b,c+'66',1)}
 circle(x,y,23+sin(T*2+i)*2,c+'25');circle(x,y,17,ink);circle(x,y,16,c,false)
 if(on)circle(x,y,11,c)
 label(on?'✦':i+1,x,y+5,14,on?ink:white)
 label(spheres[i].toUpperCase(),x+(x<300?-46:x>340?46:0),y+(i?4:-23),10,c)
 }
 let full=q.lit===127
 seal95(q,T)
 label(hero?'SOLAR EXILE':'MIN-HAPI DEVOTEE',20,24,11,hero?gold:jade,'left')
 label(path128?'FULLNESS AS IMAGE':'FATHER-MOTHER',320,233,11,white)
 circle(q.u,q.v,12,'#aaffff50');circle(q.u,q.v,8,ink);circle(q.u,q.v,5,hero?gold:jade)
 label('THE PLEROMA',320,25,20,gold,'center','serif')
 label(q.lit.toString(2).split('1').length-1+' / 7',592,25,13,jade)
 rect(0,316,640,44,ink)
 label(full&&hypot(q.u-320,q.v-177)<40?(path128?'Even these seven names can fall silent.':'“I hear all seven voices in you.”'):q.last<0?'Follow the lights in any order.':lines128[path128][q.last],320,333,14,white)
 label(full?(hypot(q.u-320,q.v-177)<40?path128?'ENTER   /   Let the distinction fall':'ENTER   /   Answer the Father-Mother':'0   /   Return to the center'):'1–7   Seek a star     WASD or click   Move     Esc   Skip',320,351,11,gold)
}
function reading(){
 sky();rect(0,0,640,360,ink)
 if(mode=='threshold'){
 label('THE OGDOAD',320,82,36,gold,'center','serif')
 ;['Saturn’s last ring opens. The river keeps flowing.','Edem gives you breath. Elohim turns you toward recognition.',path128?'Through relations the pattern becomes intelligible.':'The Logos makes the pattern of your journey intelligible.','','Even this eighth threshold belongs to the map.',path128?'The Goddess is the raft. Release even the raft.':'Min-Hapi opens the seventh hand. Receive the Many.'].forEach((v,i)=>label(v,320,126+23*i,13))
 label(path128?'ENTER   /   RELEASE THE MAP':'ENTER   /   REMEMBER THE ONE',320,314,13,jade);return}
 label('0'+(n+1)+'   /   '+spheres[n].toUpperCase()+'    ✦    '+powers[n].toUpperCase(),320,36,13,colors[n])
 g.drawImage(I.courtfolk,160*floor(t*4%8),160*(8+n),160,160,282,48,76,76)
 label('“'+insights[n][0]+'”',320,150,18,white,'center','serif')
 label(stages128[path128][n]+'   /   Which answer loosens this claim?',320,181,12,c128())
 for(let i=1;i<=2;i++){rect(84,164+42*i,472,34,'#29203b');label(i+'    '+(i===answers[n]?responses128[path128][n]:insights[n][i]),100,186+42*i,13,white,'left')}
 label(wrong?'The same claim returns in another form. Try again.':'PRESS  1  OR  2',320,320,12,wrong?gold:jade)
}

