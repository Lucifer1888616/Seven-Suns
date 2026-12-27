function belt(){
 g.drawImage(I.slab,0,0,640,40,0,320,640,40)
 rect(0,320,640,2,gold)
 for(let [u,w] of [[7,127],[142,249],[399,83],[490,142]]){
 rect(u,325,w,32,'#ab7344');rect(u+1,326,w-2,30,'#190f1c')
 for(let X of [u,u+w])circle(X,341,3,gold)}
 label('LIFE '+max(0,hp),71,340,14,white);rect(20,345,max(0,hp)*100/lifeLimit(),5,'#ef4147')
 for(let i=0;i<5;i++){let X=172+47*i;label([1,2,3,8,9][i],X,337,12,i===spell?hues[i]:'#b99681');if(i===spell)rect(X-17,326,34,2,hues[i])}
 label(spells[spell]+'  '+mana+' MP  /  '+price(spell)+'   •   ENTER Staves',266,352,10,hues[spell])
 g.drawImage(I.relic,403,327,28,28);label(ward>0?Math.ceil(ward)+'s':'R ×'+relics,454,346,13,ward?jade:gold)
 label(hero?(!cd?'SUNBURST  '+sunTargets().filter(m=>!(m.shield>0)).length:'SUNBURST'):'INUNDATION',561,339,12,gold);label('E   '+(cd?Math.ceil(cd)+'s':'READY'),561,352,10,jade)
}

const ranks=['Pilgrim','Adept','Ascetic'],saveKey='SevenSunsVII.'
let rank=1,flowers=0,seek=false,elapsed=0,autos=0,notice='',until=0,volatile=false
function readSlot(slot){
 try{let s=JSON.parse(localStorage.getItem(saveKey+slot));return s?.version===7?s:null}
 catch{volatile=true;return null}
}
const slots=[readSlot(0),readSlot(1),null,readSlot(3),readSlot(4),readSlot(5)]
function notifyPlayer(text){notice=text;until=t+2.5}
function save(slot=0){if(mode==='temple')return
 if(practice)return
 if(pilgrimage){
 if(slot===1)notifyPlayer('Saved to your daily slot')
 slot=4+hero
 }
 if(trial&&slot===0)slot=3
 if(!['play','pause','intro','reflect','threshold','gift','freed','shore'].includes(mode)||hp<=0)return
 const data=JSON.stringify({version:7,road131,pledge131,echo130,path128,done128,bonds77,mode,hero,n,x,y,a,hp,cd,fire,flash,hurt,mobs,shots,map,gate,W,H,total,run,home,links,focus,duel,spell,mana,items,relics,ward,stash,clock,rank,flowers,elapsed,seek,book,leaf,vows,trial,returns,rush,evades,flock,guard,nav,sparks,ritual,leaves,shore,visits,triad,pilgrimage})
 slots[slot]=JSON.parse(data);autos=0;if(pilgrimage)rememberDay(slots[slot])
 try{localStorage.setItem(saveKey+slot,data);volatile=false}
 catch{volatile=true}
 if(slot===1)notifyPlayer(volatile?'Saved for this tab only':'Manual save complete')
}
function loadSlot(slot){
 fall94=null
 let s=slots[slot]
 if(!s){notifyPlayer('That slot is empty');return}
 ;({hero,n,x,y,a,hp,cd,fire,flash,hurt,mobs,shots,map,gate,W,H,total,run,home,links,focus,duel,spell,mana,items,relics,ward,stash,clock,rank,flowers,elapsed,seek}=JSON.parse(JSON.stringify(s)))
 road131=Array.from({length:7},(_,i)=>(s.road131?.[i]|0)&3);pledge131=(s.pledge131|0)&3
 road131.forEach((k,i)=>temple116.welcome132(i,k))
 let q130=s.echo130
 echo130={ready:q130?.ready!==false,time:max(0,min(3,+q130?.time||0)),count:max(0,min(3,q130?.count|0)),caught:max(0,q130?.caught|0)}
 if(echo130.time&&!echo130.count)echo130.time=0
 path128=+(s.path128===1);done128=(s.done128|0)&127; bonds77=[0,1,2,3].map(i=>Number.isInteger(s.bonds77?.[i])?max(0,min(18,s.bonds77[i])):0)
 sparks=s.sparks??3;ritual=s.ritual?{...s.ritual}:null;nav=s.nav||null;shore=s.shore||null;visits=s.visits||[];chronicle=false;folio=false;leaves=s.leaves??(nav?.hall?.claimed?1<<n:0);flock=s.flock||[];guard=!!s.guard;resetFlow();triad=s.triad?{...s.triad}:null;rush=s.rush||rush;evades=s.evades||0;vows=s.vows||[];trial=!!s.trial;pilgrimage=s.pilgrimage||'';returns=s.returns||0;ledger=false;book=Array.from({length:27},(_,i)=>s.book?.[i]??-1);leaf=book[s.leaf]>=0?s.leaf:0;guide=false;aimed=null;boss=duel?mobs[0]||null:null
 mode=['play','pause'].includes(s.mode)?'pause':s.mode
 wrong=false;ashes=[];seeing=atlas=down=false;timer=autos=until=0
 score()
}
const carried=document.getElementById('checkpoint')
if(carried.textContent.trim())slots[2]=JSON.parse(decodeURIComponent(atob(carried.textContent.trim())))
let transfer=null
function unpack(text){
 const match=text.match(/<script id="checkpoint" type="application\/json">([A-Za-z0-9+/=]+)</)
 if(!match)throw Error()
 let s=JSON.parse(decodeURIComponent(atob(match[1])))
 let ok=s?.version===7&&['pause','play'].includes(s.mode)&&[0,1].includes(s.hero)&&[0,1,2].includes(s.rank)&&Number.isInteger(s.n)&&s.n>=0&&s.n<7
 let inside=o=>Number.isFinite(o.x)&&Number.isFinite(o.y)&&o.x>0&&o.x<s.W-1&&o.y>0&&o.y<s.H-1
 if(!ok||![s.hp,s.mana,s.a,s.elapsed,s.run,s.clock,s.focus,s.relics,s.flowers].every(Number.isFinite)||s.hp<=0||![0,1,2,3,4].includes(s.spell))throw Error()
 if((s.duel?s.W!==19||s.H!==15:!(s.W===79&&s.H===57||s.W===93&&s.H===67))||!Array.isArray(s.map)||s.map.length!==s.H||
 !s.map.every((r,i)=>typeof r==='string'&&r.length===s.W&&/^#[.#]+#$/.test(r)&&(i&&i<s.H-1||!r.includes('.'))))throw Error()
 if((s.W===93||s.nav?.terrain)&&(!Array.isArray(s.nav?.terrain)||s.nav.terrain.length!==s.H||!s.nav.terrain.every(r=>typeof r==="string"&&r.length===s.W&&/^[0123]+$/.test(r))))throw Error()
 if(!inside(s)||s.map[floor(s.y)][floor(s.x)]!=='.'||!inside(s.gate)||!['mobs','items','shots','book','vows','flock'].every(k=>Array.isArray(s[k])))throw Error()
 if(!s.mobs.every(o=>inside(o)&&Number.isInteger(o.b)&&o.b>=0&&o.b<=13&&o.h>0)||!s.items.every(o=>inside(o)&&(o.k==='quill'||Object.hasOwn(I,o.k)))||!s.shots.every(o=>inside(o)&&Number.isFinite(o.u)&&Number.isFinite(o.v)))throw Error()
 if(s.duel?(!Array.isArray(s.stash)||s.mobs.some(o=>o.b!==3)):(!s.nav||s.nav.rooms?.length!==35||s.nav.sites?.length!==5||!s.nav.sites.every(inside)||!inside(s.home)))throw Error()
 return s
}
function ferry(){
 let picker=document.getElementById("journey");picker.value=""
 picker.onchange=async()=>{
 let f=picker.files[0];if(!f)return
 try{
 // An exported checkpoint is a whole copy of the game, about 21 MB.
 if(f.size>64000000)throw Error()
 let s=unpack(await f.text())
 if(mode==='menu'&&panel<0){transfer=s;until=0}
 }catch{notifyPlayer('Use a playable P then X checkpoint')}
 }
 picker.click()
}
function landing(){
 let s=transfer
 sky();rect(20,24,600,310,'#0e091bee')
 label('Carry a Journey',320,67,29,gold,'center','serif')
 g.drawImage(windowArt(s.n),55,96,140,140)
 label(spheres[s.n].toUpperCase()+'   /   '+(s.duel?'COURT':greatHalls[s.n].toUpperCase()),398,117,16,colors[s.n])
 label((s.hero?'Solar Exile':'Min-Hapi Devotee')+'   •   '+ranks[s.rank],398,150,14,white)
 label(floor(s.elapsed/60)+' min    '+s.hp+' life    '+s.mana+' mana',398,177,13,jade)
 label('Run '+s.run.toString(16).toUpperCase().padStart(8,'0'),398,205,12,white)
 label('Replaces the '+(s.pilgrimage?'daily':s.trial?'trial':'campaign')+' autosave. Manual save stays intact.',320,267,13,gold)
 rect(55,284,245,33,'#224443');rect(340,284,245,33,'#422638')
 label('ENTER   Import',178,306,14,jade);label('ESC   Cancel',463,306,14,white)
}
function acceptJourney(){
 let old=slots[2];slots[2]=transfer;transfer=null
 loadSlot(2);slots[2]=old;save()
 notifyPlayer(volatile?'Imported for this tab only':'Imported   /   P to resume')
}
function carry(){
 if(practice)return
 save()
 const copy=document.documentElement.cloneNode(true)
 copy.querySelector('#checkpoint').textContent=btoa(encodeURIComponent(JSON.stringify(slots[pilgrimage?4+hero:trial?3:0])))
 copy.querySelector('details').open=false
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob(['<!doctype html>',copy.outerHTML],{type:'text/html;charset=utf-8'}))
 link.download='SevenSuns-'+spheres[n]+'-'+run.toString(16)+'.html'
 link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),30000)
 notifyPlayer('Open the copy and press B to resume')
}

function slotText(i){
 let v=slots[i]
 return (i?'V  MANUAL':'C  AUTO')+'   '+(v?(v.mode==='shore'?'Pleroma':v.mode=='threshold'?'Ogdoad':spheres[v.n]+(v.duel?' • Court':''))+'   '+ranks[v.rank]:'Empty')
}
function timeText(){return floor(elapsed/60)+'m '+String(floor(elapsed%60)).padStart(2,'0')+'s'}
addEventListener('pagehide',()=>save())

