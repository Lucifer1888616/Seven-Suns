// SEVEN SUNS CXL • First Steps
// One short prompt at a time, at the moment it is useful. Each is shown once per browser.
const tips140=(()=>{
const store='sevenSuns.tips'
let off=false,seen=new Set(),now=null,age=0,rest=1,played=0
try{let a=JSON.parse(localStorage.getItem(store)||'{}');off=!!a.off;seen=new Set(a.seen)}catch{}
function remember(){try{localStorage.setItem(store,JSON.stringify({off,seen:[...seen]}))}catch{}}
const held=(...keys)=>keys.some(k=>K[k])
const firing=()=>held('Space')||down
const moving=()=>held('KeyW','KeyA','KeyS','KeyD')
const close=(r)=>mobs.filter(m=>dist(m)<r&&clear(m))
const charging=()=>close(7).some(m=>m.rushing>0||(m.b===0||m.b===9)&&m.lock!==undefined)
// id, key, text, when it applies, when the player has shown they know it. Urgent prompts go first.
const tip=(id,key,text,when,done=()=>false,urgent=false)=>({id,key,text,when,done,urgent})
const strain=[
 'Volatile: it bursts into shots when it dies. Do not stand close.',
 'Brood: it splits into two small ones when it dies.',
 'Rift: it steps away when struck. Look to either side.',
 'Frenzied: below half life it speeds up. Finish it quickly.',
 'Scatter: it fires three ways. Stand well off its line.',
 'Ironbound: a hit does at most 2 damage. Many quick hits work best.']
const world=[
 tip('charge','Z','An enemy is charging. Hold a direction and press Z to dash aside.',charging,()=>rush.left>0,true),
 tip('webbed','Z','Webbed. Press Z to break free.',()=>rush.silk>0,()=>!rush.silk,true),
 tip('seal','WASD','The ground is sealed beneath you. Step out of the marked shape.',()=>duel&&boss?.seal&&marked(boss.seal,x,y),()=>false,true),
 tip('start','WASD','Move. Turn with the mouse or ← →. Hold click or Space to cast.',()=>played<20,()=>moving()&&firing()),
 tip('shots','Z','Step sideways to dodge. Dashing through a shot with Z restores mana.',()=>shots.some(o=>dist(o)<3),()=>rush.left>0),
 tip('locked','MOVE','An Archon locks its aim before it casts. Move when you see LOCKED.',()=>duel&&!!boss?.weave),
 tip('ankh','R','Hurt? R spends an ankh to ward you for a few seconds.',()=>hp<60&&relics>0&&!ward,()=>ward>0),
 tip('sparks','Q','All seven sparks are lit. Press Q to use your power.',()=>sparks>=7,()=>sparks<7),
 tip('burst','E','Foes are close. E releases your area power, then recharges.',()=>!cd&&close(4).length>=2,()=>cd>0),
 tip('spells','2 3','2 Cinder bursts a group. 3 Eclipse hits hardest. Both cost mana.',()=>mana>=price(1)&&close(7).length>=2,()=>spell!==0),
 tip('triad','1 2 3','Hit with all three spells within 4 seconds to complete a Triad.',()=>triad&&!triad.done,()=>!!triad?.done),
 tip('ward','WAIT','A warded foe takes no damage. Strike when its glow fades.',()=>aimed?.shield>0),
 ...strain.map((text,i)=>tip('strain'+(i+1),'!',text,()=>aimed?.strain===i+1)),
 tip('key','X','This door is locked. X points the way to its key.',()=>!duel&&nav?.locks?.some(o=>!o.open&&o.doors.some(p=>hypot(p%W+.5-x,floor(p/W)+.5-y)<2.5)),()=>nav?.target?.key==='KeyX'),
 tip('map','TAB','Tab opens the map. The green sun opens once every Warden is down.',()=>!duel&&played>30,()=>atlas),
 tip('sight','SHIFT','Hold Shift to slow your foes and list your field actions.',()=>!duel&&played>60&&focus>.5,()=>held('ShiftLeft','ShiftRight')),
 tip('staves','8 9','8 pierces a line and 9 drains life. Enter compares all five staves.',()=>played>90&&mana>=price(3),()=>spell>2)]
const war=[
 tip('w-dash','Z','Z dashes through fire.',f=>f.bolts.some(o=>hypot(o.x-f.x,o.y-f.y)<60),f=>f.dash>0,true),
 tip('w-fly','WASD','Fly with WASD or the arrows. Hold Space or the mouse to fire.',()=>true,()=>(moving()||held('ArrowLeft','ArrowRight','ArrowUp','ArrowDown'))&&firing()),
 tip('w-light','1 2 3','1, 2 and 3 change your light.',f=>[0,3,6].includes(f.id),f=>f.light!==0),
 tip('w-arm','Q','The arm of Min-Hapi is ready. Press Q.',f=>f.arm>=1,f=>f.arm<1),
 tip('w-pause','P','P pauses. Esc twice leaves the battle.',f=>f.t>20)]
function finish(){seen.add(now.id);remember();now=null;rest=2.5}
function step(list,dt,f){
 if(off)return
 rest-=dt
 if(now&&!list.includes(now))now=null
 let urgent=list.find(o=>o.urgent&&!seen.has(o.id)&&o.when(f))
 if(urgent&&urgent!==now&&!now?.urgent){now=urgent;age=0}
 if(!now){
  if(rest>0)return
  now=list.find(o=>!seen.has(o.id)&&o.when(f))||null;age=0
  return
 }
 age+=dt
 // A prompt counts as read once it has been on screen long enough.
 if(age>1.5&&!seen.has(now.id)){seen.add(now.id);remember()}
 if(age>8||age>.8&&now.done(f))finish()
}
function box(y){
 if(off||!now||age<=0)return
 g.font='bold 12px monospace'
 let badge=g.measureText(now.key).width+14,width=badge+g.measureText(now.text).width+22,u=320-width/2
 rect(u,y,width,24,now.urgent?'#ff9a4e':jade)
 rect(u+1,y+1,width-2,22,'#08121aee')
 rect(u+4,y+4,badge,16,now.urgent?'#ff9a4e':gold)
 label(now.key,u+4+badge/2,y+16,12,ink)
 label(now.text,u+badge+13,y+16,12,white,'left')
}
return {
 update(dt){if(practice)return;played+=dt;step(world,dt)},
 draw(){if(mode==='play'&&!atlas&&!practice&&world.includes(now))box(222)},
 war(dt,f){step(war,dt,f)},
 drawWar(){if(war.includes(now))box(37)},
 toggle(){off=!off;now=null;remember()},
 replay(){off=false;seen.clear();now=null;rest=.5;played=0;remember()},
 on:()=>!off,
 state:()=>({off,now:now?.id||'',seen:[...seen]})}
})()

