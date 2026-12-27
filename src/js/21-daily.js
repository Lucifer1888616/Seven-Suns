let pilgrimage='',calendarOpen=false
function utcDay(){return new Date().toISOString().slice(0,10)}
function dayCode(day){return Math.imul(Number(day.replaceAll('-','')),2654435761)>>>0}
let archiveView=false,archivePage=0,tabOnly=false
const dailyKey='SevenSuns.daily.results.1'
function readDaily(){
 try{let a=JSON.parse(localStorage.getItem(dailyKey)||'[]');return Array.isArray(a)?a:[]}
 catch{tabOnly=true;return []}
}
let daylight=readDaily()
function rememberDay(s){
 if(!s||!/^\d{4}-\d{2}-\d{2}$/.test(s.pilgrimage)||s.trial||s.run!==dayCode(s.pilgrimage))return
 let day=s.pilgrimage,level=s.rank,id=s.hero
 let row=daylight.find(r=>r.day===day&&r.level===level)
 if(!row){row={day,level,sides:[null,null]};daylight.push(row)}
 let done=['threshold','shore'].includes(s.mode)
 let progress=done?14:s.n*2+Number(s.duel)
 let old=row.sides[id]
 if(old&&(old.progress>progress||old.progress===progress&&(done?old.time<=s.elapsed:old.time>=s.elapsed)))return
 row.sides[id]={progress,time:s.elapsed,revivals:s.returns,evades:s.evades}
 daylight.sort((a,b)=>b.day.localeCompare(a.day)||a.level-b.level)
 try{localStorage.setItem(dailyKey,JSON.stringify(daylight))}catch{tabOnly=true}
}
for(let slot of slots.slice(4))rememberDay(slot)
function dailyTime(r){
 return floor(r.time/60)+':'+String(floor(r.time%60)).padStart(2,'0')
}
function dailyJournal(){
 sky();rect(12,10,616,340,'#10091bf5')
 label('Pilgrimage History',320,41,26,gold,'center','serif')
 label('Fastest finishes at the Ogdoad   /   '+(tabOnly?'Session only':'Local records'),320,62,11,jade)
 for(let [name,u] of [['UTC DATE',80],['RANK',182],['MIN-HAPI DEVOTEE',322],['SOLAR EXILE',513]])label(name,u,89,12,gold)
 let rows=daylight.slice(archivePage*5,archivePage*5+5)
 if(!rows.length)label('Start a daily pilgrimage to record your journey.',320,184,14,white)
 rows.forEach(({day,level,sides},j)=>{
 let y=97+j*38
 rect(26,y,588,35,j%2?'#291c37':'#20172e')
 label(day,80,y+22,12,white);label(ranks[level],182,y+22,12,colors[level])
 let both=sides.every(r=>r?.progress===14)
 sides.forEach((r,i)=>{
 let u=322+191*i
 if(!r){label('—',u,y+22,14,'#998ca6');return}
 let done=r.progress===14,fast=both&&r.time<sides[1-i].time
 label((fast?'✦ ':'')+(done?'Clear':spheres[floor(r.progress/2)]+(r.progress%2?' court':''))+'  '+dailyTime(r),u,y+15,12,fast?gold:done?jade:white)
 label(r.revivals+' revivals  '+r.evades+' dodges',u,y+29,10,'#bfb1cf')
 })
 })
 label('✦ Faster clear    •    '+(archivePage+1)+' / '+max(1,Math.ceil(daylight.length/5)),320,307,11,jade)
 label('←   Newer       X   Export CSV       Older   →       Esc   Back',320,334,11,gold)
}
function dailyExport(){
 let lines=['UTC date,Difficulty,Hero,Reached,Seconds,Revivals,Dodges']
 for(let row of daylight)row.sides.forEach((r,i)=>{
 if(r)lines.push([row.day,ranks[row.level],i?'Solar Exile':'Min-Hapi Devotee',r.progress===14?'Ogdoad':spheres[floor(r.progress/2)]+(r.progress%2?' court':''),r.time.toFixed(3),r.revivals,r.evades].join(','))
 })
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/csv'}));a.download='SevenSuns-History.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function dayChoice(k){
 if(k==='KeyR'){archiveView=!archiveView;archivePage=0;return}
 if(archiveView){
 if(k==='Escape')archiveView=false
 if(k==='ArrowLeft')archivePage=max(0,archivePage-1)
 if(k==='ArrowRight'&&(archivePage+1)*5<daylight.length)archivePage++
 if(k==='KeyX')dailyExport()
 return
 }
 if(k==='Escape'){calendarOpen=false;return}
 if(k==='Digit1'||k==='Digit2')hero=Number(k[5])-1
 if(k==='KeyC'&&slots[4+hero]){calendarOpen=false;loadSlot(4+hero)}
 if(k==='Enter'){
 calendarOpen=false
 let day=utcDay()
 begin(dayCode(day),false,day)
 }
}
function dayMenu(){
 if(archiveView)return dailyJournal()

 let day=utcDay(),s=slots[4+hero]
 sky();rect(18,14,604,332,'#11091dec')
 label('R   HISTORY',556,47,12,jade)
 label('Daily Pilgrimage',320,51,31,gold,'center','serif')
 label(day+' UTC    /    '+ranks[rank].toUpperCase()+'    /    '+dayCode(day).toString(16).toUpperCase().padStart(8,'0'),320,76,13,jade)
 for(let j=0;j<7;j++)g.drawImage(windowArt(j),48+79*j,91,70,70)
 label('One route for both heroes. New labyrinths at midnight UTC.',320,184,12,white)
 for(let j=0;j<2;j++){
 let X=50+j*274
 rect(X,198,266,30,j===hero?'#285047':'#322238')
 label(j?'2   Solar Exile':'1   Min-Hapi Devotee',X+133,218,13,j===hero?jade:white)
 }
 label(s?'C   Resume '+s.pilgrimage+'   /   '+spheres[s.n]+'   /   '+ranks[s.rank]+'   /   '+floor(s.elapsed/60)+' min':'No daily save for this hero',320,253,13,s?gold:white)
 label(s?'New run replaces this hero’s daily save only.':'Campaign and manual saves stay separate.',320,278,12,white)
 rect(50,292,344,35,'#205149');rect(404,292,186,35,'#432335')
 label('ENTER   Begin today’s run',222,315,14,white)
 label('ESC   Back',497,315,14,gold)
}
