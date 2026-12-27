let practice=false,pick=0,late=true,result=''
const advice=['Leave the circle in any direction.','Move above or below both circles.','Step across the diagonal stripe.','Find a corner between the arms.','Stay between the core and the rim.','Slip into the gap between bands.','Move along a cardinal axis past the core.']
let board=false,scars=0,temporary=false
const archiveKey='seven-suns.court.3'
function readCourt(){
 try{return JSON.parse(localStorage.getItem(archiveKey))||{}}catch{temporary=true;return {}}
}
let marks=readCourt()
let gauntlet=false,splits=[],personalBest=null,newTime=false
let raceBest=null
const centis=value=>Math.round(value*100)
function paceDelta(i,segment=false){
 if(!raceBest||!splits[i])return null
 let gap=centis(splits[i].time)-centis(raceBest.splits[i].time)
 return segment&&i?gap-paceDelta(i-1):gap
}
function paceColor(delta){return delta==null||!delta?white:delta<0?jade:'#ff9781'}
function paceText(delta){
 if(delta==null)return '—'
 return (delta<0?'−':delta>0?'+':'')+(abs(delta)/100).toFixed(2)+'s'
}
function pacePanel(){
 let last=paceDelta(pick-1),goal=raceBest?.splits[pick].time
 rect(10,39,143,goal?62:39,ink)
 rect(10,39,3,goal?62:39,colors[pick])
 label('HALL '+(pick+1)+'   /   '+(elapsed-(splits[pick-1]?.time||0)).toFixed(2)+'s',81,55,12,white)
 if(goal){
 let left=centis(goal)-centis(elapsed)
 label((left>=0?'TO BEAT ':'OVER BY ')+(abs(left)/100).toFixed(2)+'s',81,74,11,left>=0?gold:'#ff9781')
 label(last==null?'BEST '+goal.toFixed(2)+'s':'PACE '+paceText(last),81,92,11,paceColor(last))
 }else label('SET A BEST',81,71,11,gold)
}
function relayKey(){return 'seven-suns.gauntlet3.'+hero+'.'+rank+'.'+Number(late)}
let entrances=[],repeatHall=null,repeatNote=''
function keepEntrance(){
 entrances[pick]={hp,mana,cd,sparks,spell,clock,focus,ability:relics}
}
function retryHall(i){
 if(!entrances[i]||mode!=='relayEnd')return
 repeatHall={pick,elapsed,evades,scars}
 pick=i;rehearse()
 let entry=entrances[i]
 ;({hp,mana,cd,sparks,spell,clock,focus}=entry)
 relics=entry.ability
}
function endRepeat(abandoned=false){
 let entry=entrances[pick],won=!abandoned&&mode!=='dead'&&hp>0
 if(won)entry.best=min(entry.best??Infinity,elapsed)
 let original=splits[pick]?centis(splits[pick].time)-centis(splits[pick-1]?.time||0):null
 repeatNote=sentinels[pick]+'  /  '+(abandoned?'Stopped':won?elapsed.toFixed(2)+'s'+(original===null?'  •  Cleared':'  •  '+paceText(centis(elapsed)-original)+' vs run'):'Fallen')+(entry.best?'  /  Drill best '+entry.best.toFixed(2)+'s':'')
 ;({pick,elapsed,evades,scars}=repeatHall)
 repeatHall=null;practice=down=atlas=false;mode='relayEnd';until=0
 document.exitPointerLock?.()
}
function startRelay(){
 entrances=[];repeatNote=''
 keeperDrill=true;gauntlet=true;pick=0;splits=[];newTime=false
 try{personalBest=JSON.parse(localStorage.getItem(relayKey()))||null}catch{personalBest=null}
 if(!Number.isFinite(personalBest?.time)||!Array.isArray(personalBest.splits)||personalBest.splits.length!==7||personalBest.splits.some(o=>!Number.isFinite(o?.time)))personalBest=null
 raceBest=personalBest
 rehearse();keepEntrance()
}
function relayAdvance(){
 if(hp>0&&mode!=='dead')splits.push({time:elapsed,life:hp})
 if(splits.length===pick+1&&pick<6){
 let life=hp,energy=mana,ability=cd
 pick++;run=17000+pick;start(pick);prepareHall()
 hp=min(lifeLimit(),life+12);mana=max(energy,min(reserve(),energy+8));cd=ability;keepEntrance()
 tone(390,780,.36);notifyPlayer(sentinels[pick]+'   /   '+(pick+1)+' of 7')
 return
 }
 newTime=splits.length===7&&(!personalBest||elapsed<personalBest.time)
 if(newTime){
 personalBest={time:elapsed,splits}
 try{localStorage.setItem(relayKey(),JSON.stringify(personalBest))}catch{temporary=true}
 }
 practice=gauntlet=down=atlas=false;mode='relayEnd';until=0
 document.exitPointerLock?.()
}
function relayReport(){
 sky();rect(12,10,616,340,'#0b0719f5')
 label(splits.length===7?'Seven Halls Cleared':'The Gauntlet Ends',320,43,27,gold,'center','serif')
 label((hero?'Solar Exile':'Min-Hapi Devotee')+'   /   '+ranks[rank]+'   /   '+(late?'Half life':'Full life'),320,65,12,jade)
 ;['KEEPER','SPLIT','VS BEST','TOTAL','PACE','LIFE'].forEach((v,j)=>label(v,[116,239,317,398,481,563][j],91,11,gold))
 sentinels.forEach((name,j)=>{
 let v=99+j*25,r=splits[j]
 rect(32,v,576,23,j%2?'#241933':'#171528');rect(32,v,4,23,colors[j])
 if(entrances[j]){rect(42,v+3,17,17,'#49364b');label(j+1,50,v+16,11,gold)}
 label(name,65,v+16,12,r?white:entrances[j]?gold:'#95859c','left')
 if(r){
 let diff=paceDelta(j,true),pace=paceDelta(j)
 label(((centis(r.time)-centis(splits[j-1]?.time||0))/100).toFixed(2)+'s',239,v+16,12,white)
 label(paceText(diff),317,v+16,12,paceColor(diff))
 label((centis(r.time)/100).toFixed(2)+'s',398,v+16,12,gold)
 label(paceText(pace),481,v+16,12,paceColor(pace))
 label(r.life,563,v+16,12,jade)
 }else if(j===pick)label('FALLEN',398,v+16,12,'#ff8872')
 })
 label(splits.length+'/7   •   '+elapsed.toFixed(2)+'s   •   '+(newTime?'NEW BEST':'ATTEMPT')+(raceBest?'   •   Prior best '+raceBest.time.toFixed(2)+'s':'')+(temporary?'   •   Session only':''),320,294,12,jade)
 label(repeatNote||'Choose a numbered hall to practice with your original life and mana.',320,311,11,white)
 label('ENTER   New run       1–7   Replay hall       ESC   Practice',320,330,13,gold)
}
let keeperDrill=false
function prepareHall(){
 let h=nav.hall,m=mobs.find(o=>o.sentry),left=floor(h.x)-9,top=floor(h.y)-9
 map=map.slice(top,top+19).map((r,j)=>j===0||j===18?'#'.repeat(19):'#'+r.slice(left+1,left+18)+'#')
 W=H=19;nav=null;items=[];mobs=[m];total=1;timer=0
 m.x=m.y=9.5;x=9.5;y=15.5;a=-pi/2
 home={x,y};gate={x:9.5,y:1.5,k:'gate'};sparks=7
 if(late)m.h=m.cap/2
 record(m)
}
function drillPortrait(){
 let col=colors[pick]
 label(greatHalls[pick].toUpperCase(),418,100,16,col)
 g.drawImage(vestment(pick,settings[4]?0:floor(t*4)%2*4,settings[4]?0:floor(t*7)%8),222,110,146,146)
 let U=493,V=181,round=settings[4]?0:floor(t/2)
 rect(394,114,198,136,ink)
 for(let r of [20,39,58])circle(U,V,r,col+'44',false)
 let rays=volley({x:0,y:0,round,weave:{angle:pi/2,low:late}},pick)
 for(let o of rays){
 let d=55/hypot(o.u,o.v),u=U+o.x*20,f=settings[4]?.85:t%2/2
 stroke(u,V,u+o.u*d,V+o.v*d,col+'99',1.4)
 circle(u+o.u*34*f,V+o.v*34*f,2.6,gold)
 }
 circle(U,V,4,white)
 label(keeperNotes[pick][1],418,272,12,white)
 label(result||keeperNotes[pick][0],418,294,11,jade)
}
function markKey(i){return (keeperDrill?'hall-':'')+[hero,rank,+late,i].join('-')}
function tally(i){return marks[markKey(i)]||{tries:0,wins:0,clean:0,parries:0,best:null}}
function finishCourt(){
 let r=tally(pick),time=Math.round(elapsed*100),won=hp>0,record=false
 r.tries++
 if(won){
 r.wins++
 if(!scars)r.clean++
 r.parries=max(r.parries,evades)
 record=r.best===null||time<r.best
 if(record)r.best=time
 }
 marks[markKey(pick)]=r
 try{localStorage.setItem(archiveKey,JSON.stringify(marks))}catch{temporary=true}
 return (won?(record?'NEW BEST':'Victory'):'Fallen')+'  /  '+(time/100).toFixed(2)+'s  /  '+(won&&!scars?'FLAWLESS':max(0,hp)+' life')+'  /  '+evades+' parries'
}
function courtBoard(){
 sky();rect(12,10,616,340,'#0b0719f5')
 label('Records of the Court',320,44,28,gold,'center','serif')
 label((hero?'Solar Exile':'Min-Hapi Devotee')+'    /    '+ranks[rank]+'    /    '+(late?(keeperDrill?'Half life':'Phase II'):'Full duel'),320,66,13,jade)
 let xs=[249,318,402,486,571]
 label(keeperDrill?'GUARDIAN':'ARCHON',43,94,11,gold,'left')
 ;['TRIES','WINS','NO HIT','PARRIES','BEST'].forEach((v,i)=>label(v,xs[i],94,11,gold))
 let victories=0,perfect=0
 ;(keeperDrill?sentinels:rulers).forEach((name,i)=>{
 let r=tally(i),Y=101+i*26
 if(r.wins)victories++
 if(r.clean)perfect++
 rect(30,Y,580,24,i===pick?'#503044':i%2?'#241a31':'#181327')
 rect(30,Y,3,24,colors[i])
 label((i+1)+'  '+name,42,Y+17,13,i===pick?gold:white,'left')
 ;[r.tries,r.wins,r.clean,r.wins?r.parries:'–',r.best===null?'–':(r.best/100).toFixed(2)+'s'].forEach((v,j)=>label(String(v),xs[j],Y+17,12,j===4?gold:j===2&&r.clean?jade:white))
 })
 label(victories+'/7 defeated    •    '+perfect+'/7 flawless    •    '+(temporary?'Session only':'Local records'),320,302,12,jade)
 label('R  Back     1–7  Select     SPACE  Phase     ENTER  Fight',320,331,12,gold)
}
function rehearse(){
 board=false;scars=0
 practice=true;result='';begin(17000+pick,!keeperDrill)
 if(keeperDrill)prepareHall()
 else
 if(late)boss.h=boss.max/2
 mode='play'
}
function study(){
 if(board)return courtBoard()
 sky();rect(12,10,616,340,'#0b0719ef')
 label(keeperDrill?'Echoes of the Halls':'Court of Echoes',320,44,29,gold,'center','serif')
 label((keeperDrill?'G  ARCHONS':'G  GUARDIANS')+'      /      '+ranks[rank].toUpperCase()+'      /      R  RECORDS',320,65,11,jade)
 ;(keeperDrill?sentinels:rulers).forEach((name,i)=>{
 let Y=83+i*31
 rect(28,Y,185,27,i===pick?'#533046':'#231931')
 if(i===pick)rect(28,Y,3,27,gold)
 label(i+1+'   '+name,40,Y+18,13,i===pick?gold:white,'left')
 })
 let col=colors[pick]
 if(keeperDrill)drillPortrait()
 else{
 label(edicts[pick],418,100,18,col)
 g.drawImage(I.courtfolk,160*floor(t*6%8),160*(8+pick),160,160,216,106,162,162)
 rect(400,114,198,134,col);rect(401,115,196,132,ink)
 for(let i=-32;i<=32;i++)for(let j=-21;j<=21;j++)
 rect(498+i*3,180+j*3,3,3,marked({x:0,y:0},i/5,j/5,pick)?'#c34351':'#164645')
 circle(499,181,5,white)
 label(advice[pick],418,274,13,white)
 label(result||'White marks your starting point. Leave red in 2.6s.',418,294,11,jade)
 }
 if(keeperDrill)label('F   SEVENFOLD GAUNTLET    •    +12 life and +8 mana between halls',320,312,11,jade)
 label('SPACE   '+(late?(keeperDrill?'Half life':'Phase II'):'Full duel')+'     ENTER   Fight     ESC   Title',320,332,13,gold)
}
