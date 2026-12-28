// SEVEN SUNS CXXXIII • The War of the Six Faces   /   CXXXIV • The Obsidian High Priest   /   CXXXVI • The Six Guardians   /   CXXXVII • Visitors from the Seven Stars
// The Six Faces of Dominion, their catechism and the choice over the splinter are adapted from
// The Pleiadian Wars by The Logos / Moshe Reed and its game Kingdoms of Min-Hapi (CC BY-SA 4.0).
// The High Priest, his ward and the splinter are adapted from the same source.
// The Six Guardians and the Seal of the Unruled follow the same game. How they fight here is new.
// Talia, the Commonwealth’s offer and her three replies follow the same game. The travelers’ counsel is new.
// The battles above the seven suns are new to this game.
const war133=(()=>{
const key='sevenSuns.war133'
const lights=[['Tide','#61ffca'],['Cinder','#ff9948'],['Eclipse','#c9a2ff']]
const faces=[
 {name:'Authority',arm:'Discernment',ask:'Who has Authority?',claim:'He who was first.',life:155,x:92,y:116,
  tell:'It decrees which light may be raised against it. Match the decree with 1, 2 or 3.',
  fell:'No one was first. The decree falls silent.'},
 {name:'Hierarchy',arm:'Sovereignty',ask:'What is Hierarchy?',claim:'That each kneels to the one above.',life:135,x:206,y:92,
  tell:'It never fights without ranks beneath it. It cannot be touched while a rank still stands.',
  fell:'With no one kneeling, it has no height.'},
 {name:'Conquest',arm:'Courage',ask:'What is Conquest?',claim:'That what is outside be brought inside.',life:180,x:320,y:78,
  tell:'It charges whatever stands before it. Leave the red line. Strike while it recovers.',
  fell:'You held your ground and took none of its.'},
 {name:'Assimilation',arm:'Compassion',ask:'What is Assimilation?',claim:'That there be no outside.',life:165,x:434,y:92,
  tell:'It takes into itself whatever is used on it. Keep changing your light.',
  fell:'Many lights, and none of them swallowed.'},
 {name:'Sacrifice',arm:'Regeneration',ask:'What is Sacrifice?',claim:'That you be spent.',life:130,x:548,y:116,
  tell:'It lives on what it takes. Shoot its red motes before they return to it.',
  fell:'Nothing more is spent. What was taken goes home.'},
 {name:'Perpetuity',arm:'Wisdom',ask:'What is Perpetuity?',claim:'That this never end.',life:150,x:320,y:196,
  tell:'It turns like a wheel: close in, or far off. It does not accept that it has ended.',
  fell:'You stopped striking, and it was able to end.'},
 {name:'The High Priest',title:'The Obsidian High Priest',arm:'Liberation',life:260,x:320,y:285,
  quote:'“With the Faces down, the temple doors have no oath to hold them.”',
  tell:'He wards against the light you are using. Change your light, or wait for the ward to turn.',
  fell:'He is down, and the splinter is in your hand.'}]
// The Guardians: each still fights as its Face ruled, and presses the rule further.
const guardians=[
 'Its decrees change quickly, and it encircles you more often.',
 'It stands alone at first, then calls a larger rank each time it weakens.',
 'It charges twice before it has to recover.',
 'It forgets what it has taken into itself far more slowly.',
 'It drains you: every wound it gives you returns its strength.',
 'Even fallen, its wheel turns. Hold your fire and keep clear of it.']
// The seven travelers, in the order the temple knows them.
const counsel=[
 ['The ferryman’s daughter','I want the crossing to stay ours. If they bring boats, let them ask who already rows.'],
 ['The keeper of weights','I will trade with anyone. But we check the scales together, theirs and mine.'],
 ['The mirror cutter','I would like to see their side of the glass. I would also like to come home.'],
 ['The unrobed herald','No titles, please. If they can call me by my name, I could be their neighbor.'],
 ['The field surgeon','Ask what happens when we say no. Ask it before anyone says yes.'],
 ['The bell keeper','If they come, let the bell call people to the well, not to an army.'],
 ['The last gatekeeper','Join nothing we cannot walk out of. I know what a gate is for.']]
const replies=[
 ['Join, with the right to leave','“It is the only kind of joining we offer that is worth having. Done.”','Member'],
 ['Friendship, not membership','“Then we will visit, and bring nothing you did not ask for.”','Friend'],
 ['Not yet','“‘Not yet’ is a fine answer. It has a door in it.”','Neighbour']]
// Bits 0–5 of felled are the Faces and bit 6 is the High Priest.
const title=c=>c.title||'Face of '+c.name
const faced=()=>(felled&63)===63
// A splinter already decided under v133 is not guarded again.
const guarded=()=>faced()&&!(felled&64)&&!choice
const endings=[
 ['Break it','It breaks more easily than it had led anyone to expect.'],
 ['Seal it in plain sight','A thing watched by many may hold. Nothing holds for ever.'],
 ['Keep it','No one takes it from you by force. That would be its way. You will be asked again.']]
let felled=0,choice=0,risen=0,rubble=false,asked=0,league=0,home=[],heard=-1
try{let a=JSON.parse(localStorage.getItem(key)||'{}');felled=a.felled&127;choice=[1,2,3].includes(a.choice)?a.choice:0;risen=a.risen&63;asked=a.asked&127;league=[1,2,3].includes(a.league)?a.league:0}catch{}
function remember(){try{localStorage.setItem(key,JSON.stringify({felled,choice,risen,asked,league}))}catch{}}
let view='map',pick=0,age=0,paused=false,f=null,gift={story:0,meal:0,vigil:0},wipe=0,mouse=null,keyed=false
const still=()=>settings[4]
function enter(){
 score();mode='war';view='map';rubble=false;paused=false;down=false;wipe=age=0;mouse=null
 for(let k in K)K[k]=0
 if(document.pointerLockElement)document.exitPointerLock()
 home=temple116.guests()
 gift={story:home.filter(k=>k===1).length,meal:home.filter(k=>k===2).length,vigil:home.filter(k=>k===3).length}
 pick=faced()?6:nextFace()
}
function leave(){mode='menu';f=null;down=false;until=0}
function nextFace(bits=felled){for(let i=0;i<6;i++)if(!(bits&(1<<i)))return i;return 0}
// The Guardians stand up only after the splinter has been decided.
function turnOver(){
 if(!choice)return
 rubble=!rubble;pick=rubble?nextFace(risen):faced()?6:nextFace();tone(196,392,.3)
}
function brief(i){pick=i;view='brief';age=0}
function fight(){
 let hull=[10,8,6][rank]+min(4,gift.meal)
 view='fight';age=0;paused=false;down=false;mouse=null
 let life=Math.round(faces[pick].life*(pick===4?1:1.25)*(rubble?1.3:1))
 for(let k in K)K[k]=0
 f={id:pick,t:0,x:320,y:310,hp:hull,max:hull,safe:1.5,dash:0,rest:0,cool:0,light:0,arm:0,
  heading:-pi/2,boss:{x:320,y:92,h:life,max:life},ward:0,phase:1,risen:rubble,again:false,
  shots:[],bolts:[],ranks:[],motes:[],wave:0,clock:2,turn:0,decree:0,change:7,adapt:[0,0,0],
  charge:null,slam:null,quiet:null,fallen:0,note:'',noteTime:0}
 say(rubble?guardians[pick]:faces[pick].tell,5)
}
function say(s,time=2){f.note=s;f.noteTime=time}
function bolt(x,y,a,speed,col='#ff5468',r=4){
 if(f.bolts.length<220){
  let s=speed*[.85,1,1.15][rank]*(1-.04*gift.story)
  f.bolts.push({x,y,u:cos(a)*s,v:sin(a)*s,col,r})
 }
}
const toward=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x)
const gap=(a,b)=>hypot(a.x-b.x,a.y-b.y)
function ring(n,speed,col,offset=0){for(let i=0;i<n;i++)bolt(f.boss.x,f.boss.y,offset+i*2*pi/n,speed,col)}
function fan(n,spread,speed,col){let a=toward(f.boss,f);for(let i=0;i<n;i++)bolt(f.boss.x,f.boss.y,a+(i-(n-1)/2)*spread,speed,col)}
function hurtShip(){
 if(f.safe>0)return
 f.hp--;f.safe=1.1;tone(150,70,.25)
 if(f.risen&&f.id===4){f.boss.h=min(f.boss.max,f.boss.h+12);say('It drank from the wound.',1.5)}
 if(f.hp<=0){view='lost';age=0;down=false}
}
function muster(){
 f.wave++
 let rank7=f.risen?[[-186,18,3],[186,18,3]]:[]
 for(let [u,v,h] of [[0,70,5],[-62,52,4],[62,52,4],[-124,34,3],[124,34,3],...rank7])
  f.ranks.push({x:320+u,y:92+v,u:320+u,v:92+v,h,clock:1.5+Math.random()*2})
 say('A rank stands. Break it to reach the Face.',2.5)
}
function arm(){
 if(view!=='fight'||paused)return
 if(f.arm<1){say('The arm of Min-Hapi is not ready. Strike true to raise it.');return}
 f.arm=0;f.bolts=[];f.motes=[]
 if(path128){f.safe=4;say('Open Hand. Nothing can hold you for a moment.')}
 else{f.hp=min(f.max,f.hp+2);f.safe=max(f.safe,1.5);say('One Chord. Life returns.')}
 tone(392,784,.6)
}
function dashShip(){
 if(view!=='fight'||paused||f.rest>0)return
 f.dash=.18;f.rest=1;f.safe=max(f.safe,.35);tone(440,880,.15)
}
function fire(target){
 let a=Math.atan2(target.y-f.y,target.x-f.x),twin=hero?[-6,6]:[0]
 f.heading=a
 for(let w of twin)f.shots.push({x:f.x-sin(a)*w,y:f.y+cos(a)*w,u:cos(a)*430,v:sin(a)*430,light:f.light,power:1/twin.length})
 f.cool=.16
}
function strike(s){
 let b=f.boss,power=s.power
 if(f.id===6&&s.light===f.ward){say('WARDED against '+lights[f.ward][0]+'. Change your light.',1);return}
 if(f.id===0&&s.light!==f.decree){say('DECREE: only '+lights[f.decree][0]+' may be raised. Press '+(f.decree+1)+'.',1);return}
 if(f.id===1&&f.ranks.length)return
 if(f.id===2&&f.charge?.stage==='rest')power*=2
 if(f.id===3){
  power*=1-f.adapt[s.light]
  for(let i=0;i<3;i++)f.adapt[i]=i===s.light?min(.9,f.adapt[i]+.05*s.power):max(0,f.adapt[i]-(f.risen?.025:.07)*s.power)
 }
 b.h=max(0,b.h-power)
 f.arm=min(1,f.arm+power*(1+.1*gift.vigil)/40)
 if(f.id===1&&f.wave<3&&b.h<=b.max*(f.risen?[.85,.55,.25][f.wave]:(3-f.wave)/3)&&b.h>0)muster()
 if(b.h<=0){
  if(f.id===5){
   f.fallen++;f.quiet=f.risen?6:3.5;f.clock=.6;f.bolts=[];f.shots=[];f.slam=null
   say(f.fallen>1?'It will rise for as long as you strike. Hold your fire.':'Fallen. Is it? Hold your fire and watch.',4)
   tone(220,110,.8)
  }else win()
 }else if(f.id===6){
  let phase=b.h<=b.max/3?3:b.h<=b.max*2/3?2:1
  if(phase>f.phase){
   f.phase=phase;f.clock=1.4;tone(147,73,.7)
   say(phase===2?'The splinter wakes and turns about him.':'He calls the wheel. Close in, or far off.',2.5)
  }
 }
}
function win(){
 if(f.risen)risen|=1<<f.id;else felled|=1<<f.id
 view='won';age=0;down=false;remember()
 sound('dsfirxpl')
}
function behave(dt){
 let b=f.boss
 f.clock-=dt*[.85,1,1.2][rank]
 if(f.id===0){
  f.change-=dt
  if(f.change<=0){f.decree=(f.decree+1+floor(Math.random()*2))%3;f.change=f.risen?4.5:7;say('New decree: '+lights[f.decree][0]+'   ('+(f.decree+1)+')',2);tone(294,294,.3)}
  b.x=320+sin(f.t*.6)*150
  if(f.clock<=0){f.turn++;f.turn%(f.risen?2:3)?fan(3,.22,150,lights[f.decree][1]):ring(16,105,lights[f.decree][1],f.turn*.2);f.clock=1.25}
 }
 if(f.id===1){
  if(!f.wave&&!f.risen)muster()
  b.x=320+sin(f.t*.4)*70
  for(let r of f.ranks){
   r.x=r.u+sin(f.t*1.3+r.v)*24;r.clock-=dt
   if(r.clock<=0){bolt(r.x,r.y,toward(r,f),125,'#b9a6ff');r.clock=2.6+Math.random()*1.6}
  }
  if(f.clock<=0){fan(f.ranks.length?3:7,f.ranks.length?.3:.24,135,'#ff5468');f.clock=f.ranks.length?2.6:1.5}
 }
 if(f.id===2){
  let q=f.charge
  if(!q){
   b.x+=(320+sin(f.t)*190-b.x)*min(1,dt*2);b.y+=(92-b.y)*min(1,dt*2)
   if(f.clock<=0){
    let a=toward(b,f)
    f.charge={stage:'warn',left:[1.25,1,.8][rank],u:cos(a),v:sin(a)}
   }
  }else{
   q.left-=dt
   if(q.stage==='run'){
    b.x+=q.u*560*dt;b.y+=q.v*560*dt
    if(b.x<34||b.x>606||b.y<62||b.y>322){
     b.x=max(34,min(606,b.x));b.y=max(62,min(322,b.y))
     f.charge={stage:'rest',left:1.6,u:0,v:0};ring(14,110,'#ff5468',Math.random());say('It recovers. Strike now.',1.4)
    }
   }else if(q.left<=0){
    if(q.stage==='warn'){q.stage='run';tone(110,55,.4)}
    else if(f.risen&&!f.again){f.again=true;let a=toward(b,f);f.charge={stage:'warn',left:[.9,.75,.6][rank],u:cos(a),v:sin(a)}}
    else{f.again=false;f.charge=null;f.clock=1.6}
   }
  }
 }
 if(f.id===3){
  b.x=320+sin(f.t*.7)*130;b.y=104+sin(f.t*1.4)*24
  if(f.clock<=0){f.turn++;for(let i=0;i<3;i++)bolt(b.x,b.y,f.turn*.37+i*2*pi/3,115,'#4fe0b0');if(f.turn%10===0)fan(3,.2,150,'#d8fff0');f.clock=.22}
 }
 if(f.id===4){
  b.x=320+sin(f.t*.5)*120
  if(f.clock<=0){
   f.turn++
   if(f.turn%2){for(let i=0;i<3;i++){let a=.4+i*1.15+Math.random()*.4;f.motes.push({x:b.x,y:b.y,u:cos(a)*120,v:sin(a)*120,age:0})}}
   else fan(5,.2,145,'#f2e6d4')
   f.clock=1.8
  }
  for(let m of f.motes){
   m.age+=dt
   if(m.age<1.3){m.x+=m.u*dt;m.y+=m.v*dt;m.u*=1-dt*.7;m.v*=1-dt*.7}
   else{let a=toward(m,b);m.x+=cos(a)*70*dt;m.y+=sin(a)*70*dt}
   m.x=max(12,min(628,m.x));m.y=max(44,min(344,m.y))
   if(gap(m,f)<12){m.gone=true;hurtShip()}
   else if(m.age>1.3&&gap(m,b)<24){m.gone=true;b.h=min(b.max,b.h+2);say('It drank what returned. Stop the motes.',1.5)}
  }
  f.motes=f.motes.filter(m=>!m.gone)
 }
 if(f.id===6){
  let was=f.change;f.change-=dt
  if(was>1.2&&f.change<=1.2)say('He is turning his ward toward the light in your hand.',1.2)
  if(f.change<=0){f.ward=f.light;f.change=6;tone(220,165,.3);say('Ward raised against '+lights[f.ward][0]+'.',2)}
  b.x=320+sin(f.t*.55)*170;b.y=100+sin(f.t*1.1)*18
  if(f.slam){
   f.slam.left-=dt
   if(f.slam.left<=0){let d=gap(f,b);if(d>72&&d<170)hurtShip();f.slam=null;tone(98,49,.5)}
  }
  if(f.clock<=0){
   f.turn++
   if(f.phase===3&&f.turn%4===0){f.slam={left:1.7};f.clock=2.2}
   else{f.turn%2?fan(5,.2,145,'#d8283a'):ring(14,100,'#c8a838',f.turn*.23);f.clock=1.3}
  }
  if(f.phase>1&&floor(f.t/.3)!==floor((f.t-dt)/.3))bolt(b.x,b.y,f.t*1.9,95,'#f2e6d4',3)
 }
 if(f.id===5){
  b.x=320+sin(f.t*.35)*60;b.y=150
  if(f.slam){
   f.slam.left-=dt
   if(f.slam.left<=0){
    let d=gap(f,b)
    if(d>72&&d<170)hurtShip()
    f.slam=null;ring(20,95,'#8aa2ff',f.t);tone(98,49,.5)
   }
  }
  if(f.clock<=0){
   f.turn++
   if(f.turn%3===0){f.slam={left:1.7};say('It turns like a wheel. Close in, or far off.',1.7);f.clock=2.6}
   else{fan(f.fallen?5:3,.26,140,'#8aa2ff');f.clock=1.1}
  }
 }
}
function step(dt){
 f.t+=dt;f.noteTime-=dt;f.safe-=dt;f.rest-=dt;f.cool-=dt
 let u=(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0),v=(K.KeyS||K.ArrowDown?1:0)-(K.KeyW||K.ArrowUp?1:0),l=hypot(u,v)||1
 let speed=f.dash>0?620:185
 if(f.dash>0&&!u&&!v)v=-1
 f.dash-=dt
 f.x=max(12,min(628,f.x+u/l*speed*dt));f.y=max(44,min(344,f.y+v/l*speed*dt))
 let firing=K.Space||down
 if(f.quiet!==null){
  if(firing){
   f.quiet=null;f.boss.h=f.boss.max*.4;f.clock=1;say('Struck again, it rose again.',2.5);tone(110,440,.6)
  }else{
   if((f.quiet-=dt)<=0)return win()
   if(f.risen){
    if(f.slam){
     f.slam.left-=dt
     if(f.slam.left<=0){let d=gap(f,f.boss);if(d>72&&d<170)hurtShip();f.slam=null;tone(98,49,.5)}
    }else if((f.clock-=dt)<=0){f.slam={left:1.5};f.clock=.5}
    if(view!=='fight')return
   }
  }
 }else{
  if(firing&&f.cool<=0){
   let aim=mouse&&!keyed?mouse:f.ranks[0]||f.motes.slice().sort((a,b)=>gap(a,f)-gap(b,f))[0]||f.boss
   // Keyboard fire leads a moving Face so that shots can reach it.
   if(aim===f.boss){let lead=gap(f,aim)/430,v=aim.speed||{x:0,y:0};aim={x:aim.x+v.x*lead,y:aim.y+v.y*lead}}
   fire(aim)
  }
  let {x,y}=f.boss
  behave(dt)
  if(dt>0)f.boss.speed={x:(f.boss.x-x)/dt,y:(f.boss.y-y)/dt}
  if(gap(f,f.boss)<32)hurtShip()
 }
 if(view!=='fight')return
 for(let s of f.shots){
  s.x+=s.u*dt;s.y+=s.v*dt
  let r=f.ranks.find(o=>gap(o,s)<14),m=f.motes.find(o=>gap(o,s)<11)
  if(r){r.h-=s.power;s.gone=true}
  else if(m){m.gone=true;s.gone=true;f.arm=min(1,f.arm+.02)}
  else if(gap(f.boss,s)<30&&f.quiet===null){s.gone=true;strike(s);if(view!=='fight')return}
  if(f.quiet!==null)break
 }
 f.ranks=f.ranks.filter(o=>o.h>0);f.motes=f.motes.filter(o=>!o.gone)
 f.shots=f.shots.filter(s=>!s.gone&&s.x>0&&s.x<640&&s.y>0&&s.y<360)
 for(let s of f.bolts){
  s.x+=s.u*dt;s.y+=s.v*dt
  if(hypot(s.x-f.x,s.y-f.y)<s.r+4){s.gone=true;hurtShip()}
 }
 f.bolts=f.bolts.filter(s=>!s.gone&&s.x>-9&&s.x<649&&s.y>-9&&s.y<369)
}
function heavens(){
 rect(0,0,640,360,'#060616')
 for(let i=0;i<110;i++)circle(i*167%640,(i*83+(still()?0:age*(3+i%5)))%360,i%9?0.7:1.3,'#ffeaae88')
}
function sunAt(x,y,r,lit){
 if(lit){circle(x,y,r*1.7,'#ffce7030');circle(x,y,r,'#ffce70');circle(x,y,r*.55,'#fff0c8')}
 else{circle(x,y,r,'#241a2e');circle(x,y,r,'#6b4a62',false)}
}
function cube(x,y,r,col,turn){
 let p=Array.from({length:6},(_,i)=>[x+cos(turn+i*pi/3)*r,y+sin(turn+i*pi/3)*r*.92])
 function quad(a,b,c,d,fill){g.beginPath();g.moveTo(a[0],a[1]);for(let q of [b,c,d])g.lineTo(q[0],q[1]);g.closePath();g.fillStyle=fill;g.fill();g.strokeStyle=col;g.lineWidth=1.5;g.stroke()}
 quad([x,y],p[0],p[1],p[2],'#1b0d16');quad([x,y],p[2],p[3],p[4],'#0d070d');quad([x,y],p[4],p[5],p[0],'#261019')
}
function visage(x,y,id,dim){
 cube(x,y,32,dim?'#5c4a55':'#d8283a',still()?.5:age*.25)
 let c=dim?'#806f78':'#ffd8b0'
 rect(x-12,y-6,7,3,c);rect(x+5,y-6,7,3,c)
 if(id===0){rect(x-10,y-24,20,4,'#c8a838');for(let i=0;i<3;i++)rect(x-10+i*8,y-31,4,8,'#c8a838')}
 if(id===1)for(let i=0;i<3;i++)rect(x-4-i*4,y+4+i*6,8+i*8,3,'#8a7ac8')
 if(id===2)stroke(x,y-30,x,y+26,'#b84838',4)
 if(id===3){circle(x,y+10,8,'#3a9a78');circle(x,y+10,4,'#0d070d')}
 if(id===4){circle(x,y+11,4,'#d8d0c0');stroke(x-12,y+4,x,y+11,'#d8d0c0',2);stroke(x+12,y+4,x,y+11,'#d8d0c0',2)}
 if(id===6){
  g.beginPath();g.moveTo(x-13,y-24);g.lineTo(x,y-48);g.lineTo(x+13,y-24);g.closePath();g.fillStyle='#1c0a14';g.fill();g.strokeStyle='#c8a838';g.lineWidth=2;g.stroke()
  let a=still()?0:age*2;cube(x+cos(a)*46,y+sin(a)*20,7,'#ff5468',a)
 }
 if(id===5){g.lineWidth=2;circle(x,y,20,'#6f86d8',false);for(let i=0;i<6;i++){let a=i*pi/3+(still()?0:age);stroke(x,y,x+cos(a)*20,y+sin(a)*20,'#6f86d8',1)}}
}
function seal(x,y,r){g.lineWidth=2;circle(x,y,r,'#f2e8c0',false);circle(x,y,r*.45,'#f2e8c0',false)}
// Talia asks that your people be heard first: every traveler who has come home.
const unheard=()=>home.filter((k,i)=>k&&!(asked&(1<<i))).length
function visit(){if(choice){view='envoy';heard=-1;age=0;tone(330,660,.4)}}
function hear(i){
 if(!home[i])return
 heard=i;asked|=1<<i;remember();tone(392,440,.2)
}
function envoyView(){
 heavens()
 label('VISITORS FROM THE SEVEN STARS',320,28,20,'#8fc4ff','center','serif')
 label('Talia, envoy of the Seven Stars',320,48,11,jade)
 label('“The Impermanent Commonwealth would have you as a member, a friend,',320,70,12,white)
 label('or a neighbour who says no. No answer closes the others for ever. Ask your people.”',320,86,12,white)
 if(choice===3)label('“I see you still carry the splinter. The offer is the same.”',320,104,11,'#ff9aa4')
 counsel.forEach(([name],i)=>{
  let y=114+i*27,here=home[i],done=asked&(1<<i)
  rect(20,y,230,24,heard===i?'#8fc4ff':'#2a2140');rect(21,y+1,228,22,'#100c20')
  label((i+1)+'  '+(here?name:'Not yet home'),30,y+16,11,here?done?gold:white:'#6d5f7a','left')
  if(here&&done)label('✓',240,y+16,12,jade,'right')
 })
 if(heard>=0){
  g.drawImage(temple116.figure(heard),270,126,110,110)
  words128(counsel[heard][1],388,152,230,15)
 }else words128(home.some(k=>k)?'Press 1–7 to ask a traveler who has come home.':'None of your travelers is home yet. You may answer for yourself, and ask them later.',290,160,310,15)
 if(league){
  label('Your answer: '+replies[league-1][0],445,270,11,gold)
  words128(replies[league-1][1],280,290,340,12,jade)
 }
 label(unheard()?unheard()+' still to hear before you answer':'ENTER   Give Talia an answer',320,339,12,unheard()?'#8d7a90':jade)
 label('ESC   Return to the suns',320,354,10,white)
}
function answerView(){
 heavens()
 label('“What shall I carry home?”',320,110,22,'#8fc4ff','center','serif')
 label('You may change your answer whenever you return.',320,140,11,white)
 replies.forEach(([name],i)=>{let y=168+i*44;rect(170,y,300,36,league===i+1?jade:gold);rect(171,y+1,298,34,'#140d22');label((i+1)+'   '+name,320,y+23,12,white)})
 label('1–3  Answer        ESC  Ask again',320,330,12,jade)
}
function mapView(){
 heavens()
 label(rubble?'THE SIX GUARDIANS':'THE WAR OF THE SIX FACES',320,26,22,gold,'center','serif')
 label(rubble?'What each Face stood for has got up and is standing beside the rubble.':'The black stone stands over the seven suns. Each Face holds one dark.',320,44,11,white)
 if(choice){rect(8,8,116,22,'#8fc4ff');rect(9,9,114,20,'#140d22');label('V  The envoy',66,23,11,white);if(league)label(replies[league-1][2],66,44,10,'#8fc4ff')}
 if(choice){rect(516,8,116,22,'#d8283a');rect(517,9,114,20,'#140d22');label(rubble?'G  The Faces':'G  Guardians',574,23,11,white)}
 faces.slice(0,6).forEach((c,i)=>{
  let won=(rubble?risen:felled)&(1<<i),on=pick===i
  sunAt(c.x,c.y,19,rubble||won)
  if(!won)cube(c.x,c.y,11,'#d8283a',still()?.5:age*.4+i)
  if(on){g.lineWidth=2;circle(c.x,c.y,30,white,false)}
  label((i+1)+'  '+c.name,c.x,c.y+44,12,on?white:won?gold:'#c59aa4')
  label(rubble?won?'stood down':'risen':won?c.arm+' returns':'sun darkened',c.x,c.y+57,9,won?jade:'#8d7a90')
 })
 let all=faced(),lit=choice===1||choice===2
 if(rubble){
  if(risen===63){seal(320,285,17);label('Seal of the Unruled   •   it has no authority whatever',320,317,11,white)}
  else label([0,1,2,3,4,5].filter(i=>risen&(1<<i)).length+' / 6 Guardians overcome, in any order',320,300,12,white)
 }else{
 sunAt(320,285,17,lit)
 if(all&&!lit)cube(320,285,13,'#d8283a',still()?.5:age*.4)
 if(all&&pick===6){g.lineWidth=2;circle(320,285,26,white,false)}
 label(all?lit?'Liberation   •   '+endings[choice-1][0]:guarded()?'7   The Obsidian High Priest':'7   The splinter of the Cube':'The seventh sun waits on six',320,317,12,all?white:'#8d7a90')
 }
 let n=gift.story+gift.meal+gift.vigil
 label(n?'Travelers at your side:  '+[gift.story&&gift.story+' story (slower fire)',gift.meal&&gift.meal+' meal (+'+min(4,gift.meal)+' hull)',gift.vigil&&gift.vigil+' vigil (quicker arm)'].filter(Boolean).join('   '):'Travelers who return home from the Green Gate fires will fly with you.',320,334,10,jade)
 label(wipe>0?'Press R again to darken all seven suns':'← → choose    ENTER  approach    R  begin anew    ESC  menu',320,351,11,wipe>0?'#ff7080':gold)
}
function briefView(){
 heavens();let c=faces[pick]
 visage(320,92,pick,false)
 label((rubble?'The Guardian of '+c.name:pick<6?'The '+title(c):title(c)).toUpperCase(),320,160,22,'#ff7080','center','serif')
 label(c.quote||'Catechism:  “'+c.ask+'”   “'+c.claim+'”',320,186,12,white)
 words128(rubble?guardians[pick]:c.tell,80,218,480,15,gold)
 label('WASD / arrows move    SPACE or mouse fire    1 2 3 light    Z dash    Q arm    P pause',320,305,10,jade)
 label('ENTER   Fly        ESC   Return',320,338,13,white)
}
function fightView(){
 heavens();let c=faces[f.id],b=f.boss
 if(f.charge?.stage==='warn'){g.globalAlpha=.55;stroke(b.x,b.y,b.x+f.charge.u*800,b.y+f.charge.v*800,'#ff3048',34);g.globalAlpha=1}
 if(f.slam){g.globalAlpha=.3;g.beginPath();g.arc(b.x,b.y,170,0,2*pi);g.arc(b.x,b.y,72,0,2*pi,true);g.fillStyle='#8aa2ff';g.fill();g.globalAlpha=1}
 if(f.quiet===null){
  visage(b.x,b.y,f.id,false)
  if(f.id===1&&f.ranks.length){g.lineWidth=2;circle(b.x,b.y,40,'#8a7ac8',false)}
  if(f.id===0){g.lineWidth=3;circle(b.x,b.y,40,lights[f.decree][1],false)}
  if(f.id===6){g.lineWidth=3;g.setLineDash([9,7]);circle(b.x,b.y,40,lights[f.ward][1],false);g.setLineDash([]);label('WARD  '+lights[f.ward][0],b.x,b.y+56,10,lights[f.ward][1])}
 }else{
  g.globalAlpha=max(.12,f.quiet/3.5);visage(b.x,b.y,f.id,true);g.globalAlpha=1
  label('HOLD YOUR FIRE   '+f.quiet.toFixed(1),320,250,16,white)
 }
 for(let r of f.ranks){cube(r.x,r.y,12,'#8a7ac8',.5);label(Math.ceil(r.h),r.x,r.y+4,9,white)}
 for(let m of f.motes){circle(m.x,m.y,8,'#ff304055');circle(m.x,m.y,4,'#ff5468')}
 for(let s of f.shots)circle(s.x,s.y,hero?2:3,lights[s.light][1])
 for(let s of f.bolts){circle(s.x,s.y,s.r+1.5,'#000000aa');circle(s.x,s.y,s.r,s.col)}
 if(f.safe<=0||floor(f.t*10)%2){
  g.save();g.translate(f.x,f.y);g.rotate(f.heading+pi/2)
  g.beginPath();g.moveTo(0,-13);g.lineTo(10,9);g.lineTo(0,4);g.lineTo(-10,9);g.closePath()
  g.fillStyle=lights[f.light][1];g.fill()
  g.restore()
 }
 circle(f.x,f.y,3,white)
 if(risen===63)seal(f.x,f.y+1,17)
 rect(0,0,640,36,'#060616d0')
 label((f.risen?'Guardian of '+c.name:f.id<6?title(c):c.name).toUpperCase(),10,15,12,'#ff7080','left')
 rect(170,7,300,9,'#35222f');rect(170,7,300*b.h/b.max,9,'#d8283a')
 label('HULL '+f.hp+'/'+f.max,630,15,12,white,'right')
 lights.forEach(([name,col],i)=>{
  let s=(i+1)+' '+name+(f.id===3?' '+Math.round(100*(1-f.adapt[i]))+'%':'')
  label(s,170+i*105,31,11,f.light===i?col:'#8d7a90','left')
 })
 label(f.arm>=1?'Q  ARM READY':'Arm '+floor(f.arm*100)+'%',630,31,11,f.arm>=1?jade:'#8d7a90','right')
 if(f.noteTime>0){rect(20,336,600,20,'#060616d8');label(f.note,320,350,10,white)}
 if(paused){rect(0,0,640,360,'#060616c8');label('PAUSED',320,170,28,gold,'center','serif');label('P  Resume      ESC  Withdraw',320,205,13,white)}
}
function resultView(){
 heavens();let c=faces[f.id],won=view==='won'
 if(won&&f.risen){
  let all=risen===63
  if(all)seal(320,110,36);else sunAt(320,110,36,true)
  label(all?'ALL SIX':'IT STANDS DOWN',320,185,24,gold,'center','serif')
  label(all?'“I notice you did not come back ruling anything.”':'The Guardian of '+c.name+' has nothing left to guard.',320,215,12,white)
  label(all?'“Keep this; it has no authority whatever.”':[0,1,2,3,4,5].filter(i=>risen&(1<<i)).length+' / 6 Guardians',320,240,12,jade)
  label('ENTER   Continue',320,320,13,white);return
 }
 sunAt(320,110,36,won)
 if(!won)visage(320,110,f.id,false)
 label(won?'A SUN RETURNS':'THE SUN STAYS DARK',320,185,24,won?gold:'#ff7080','center','serif')
 label(won?c.fell:'Withdrawing is not surrender. Watch what it does, and return.',320,215,12,white)
 if(won)label('The arm of '+c.arm+' is free.   '+(f.id<6?[0,1,2,3,4,5].filter(i=>felled&(1<<i)).length+' / 6 Faces':'The temple is open'),320,240,12,jade)
 label(won?'ENTER   Continue':'ENTER   Fly again        ESC   Return',320,320,13,white)
}
function cubeView(){
 heavens()
 cube(320,100,52,'#d8283a',still()?.5:age*.15)
 label('“If it is eternal, why must it be defended so?”',320,180,13,gold,'center','serif')
 label('The splinter of the Cube would answer to you. What will you do with it?',320,204,12,white)
 endings.forEach(([name],i)=>{let x=30+i*200;rect(x,235,180,46,gold);rect(x+1,236,178,44,'#140d22');label((i+1)+'   '+name,x+90,263,11,white)})
 label('1–3  Decide        ESC  Not yet',320,330,12,jade)
}
function endView(){
 heavens();let lit=choice<3
 for(let i=0;i<7;i++){let a=-pi/2+i*2*pi/7;sunAt(320+cos(a)*76,122+sin(a)*76,13,lit||i>0)}
 if(!lit)cube(320,122,24,'#d8283a',still()?.5:age*.3)
 else g.drawImage(I.goddess116,0,0,800,1100,285,73,70,96)
 label(lit?'THE SEVEN SUNS':'THE SPLINTER STAYS',320,236,24,gold,'center','serif')
 label(endings[choice-1][1],320,266,11,white)
 if(lit)label('This will not end the habit of dominion in anyone. It lets them begin.',320,288,11,jade)
 label('ENTER   Return to the suns',320,330,13,white)
}
function frame(dt){
 age+=dt;wipe-=dt
 if(view==='fight'&&!paused){step(dt);if(view==='fight')tips140.war(dt,f)}
 ;({map:mapView,brief:briefView,fight:fightView,won:resultView,lost:resultView,cube:cubeView,end:endView,envoy:envoyView,answer:answerView})[view]()
 if(view==='fight'&&!paused)tips140.drawWar()
}
function approach(i){
 if(i<6||guarded())brief(i)
 else if(faced()){view=choice===1||choice===2?'end':'cube';age=0}
}
function press(k){
 let digit=/^(Digit|Numpad)[1-9]$/.test(k)?+k.slice(-1):0
 if(view==='map'){
  if(k==='Escape')leave()
  else if(k==='KeyG')turnOver()
  else if(k==='KeyV')visit()
  else if(k==='ArrowRight'||k==='ArrowDown'){let n=faced()&&!rubble?7:6;pick=(pick+1)%n}
  else if(k==='ArrowLeft'||k==='ArrowUp'){let n=faced()&&!rubble?7:6;pick=(pick+n-1)%n}
  else if(digit&&digit<=6){approach(digit-1)}
  else if(digit===7&&faced()&&!rubble){pick=6;approach(6)}
  else if(k==='Enter')approach(pick)
  else if(k==='KeyR'){if(wipe>0){felled=choice=risen=asked=league=0;rubble=false;pick=0;wipe=0;remember()}else wipe=3}
 }else if(view==='brief'){
  if(k==='Enter')fight();else if(k==='Escape')view='map'
 }else if(view==='fight'){
  if(k==='KeyP')paused=!paused
  else if(k==='Escape'){if(paused){view='map';paused=false}else paused=true}
  else if(paused)return
  else if(digit&&digit<=3)f.light=digit-1
  else if(k==='KeyZ'||k==='ShiftLeft'||k==='ShiftRight')dashShip()
  else if(k==='KeyQ')arm()
  else if(k==='Space')keyed=true
  else if(k==='KeyM'){muted=!muted;storePrefs()}
 }else if(view==='won'){
  if((k==='Enter'||k==='Escape')&&age>.6){
   pick=f.risen?nextFace(risen):faced()?6:nextFace();view=f.id===6&&k==='Enter'?'cube':'map';age=0
  }
 }else if(view==='lost'){
  if(k==='Enter'&&age>.6)fight();else if(k==='Escape')view='map'
 }else if(view==='cube'){
  if(digit&&digit<=3){choice=digit;view='end';age=0;remember();tone(392,784,.8)}else if(k==='Escape')view='map'
 }else if(view==='envoy'){
  if(k==='Escape')view='map'
  else if(digit&&digit<=7)hear(digit-1)
  else if(k==='Enter'&&!unheard()){view='answer';age=0}
 }else if(view==='answer'){
  if(digit&&digit<=3){league=digit;remember();view='envoy';heard=-1;tone(392,784,.8)}else if(k==='Escape')view='envoy'
 }else if(view==='end'){
  if(k==='Enter'||k==='Escape')view='map'
 }
}
function click(x,y,button){
 if(button===2){dashShip();return}
 if(view==='map'){
  let i=faces.findIndex(c=>hypot(x-c.x,y-c.y)<34)
  if(choice&&x>=516&&y<=30)turnOver()
  else if(choice&&x<=124&&y<=30)visit()
  else if(i>=0&&(i<6||!rubble))approach(i);else if(!rubble&&faced()&&hypot(x-320,y-285)<34)approach(6);else if(y>340&&x>430)leave()
 }else if(view==='envoy'){
  if(x<=250&&y>=114&&y<303)hear(floor((y-114)/27));else if(y>345)view='map';else if(y>322)press('Enter')
 }else if(view==='answer'){
  if(x>=170&&x<=470&&y>=168&&y<292)press('Digit'+(1+min(2,floor((y-168)/44))));else if(y>310)view='envoy'
 }else if(view==='brief')press(y>318&&x>330?'Escape':'Enter')
 else if(view==='fight'){if(paused)paused=false;else{keyed=false;mouse={x,y};down=true}}
 else if(view==='cube'){if(y>=235&&y<=281)press('Digit'+(1+min(2,floor(max(0,x-30)/200))));else if(y>310)view='map'}
 else press('Enter')
}
function move(x,y){mouse={x,y};keyed=false}
function pause(){if(view==='fight')paused=true}
// The campaign music clock asks for a root note while a battle is being flown.
const playing=()=>view==='fight'&&!paused?[110,123.47,98,92.5,82.41,87.31,73.42][f.id]:0
return {enter,key:press,click,move,pause,playing,frame,
 state:()=>({view,pick,felled,choice,risen,rubble,asked,league,paused,gift,fight:f})}
})()

