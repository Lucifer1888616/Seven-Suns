const rulers=['Astaphaios','Oraios','Elaios','Adonaios','Throne of Sabaoth','Yao','Yaldaboath'],
powers=['Wisdom','Wealth','Jealousy','Kingship','Deity','Lordship','Forethought'],
names=['Library of Ash','The Gilded Scales','Gallery of Eyes','Court of the Crown','The Abandoned Throne','Choir of Seven Mouths','The First Shadow'],
colors=['#80efff','#ffe776','#a5fb66','#ff7042','#63ffd8','#d182ff','#ffac3c'],
lies=['“All wisdom ends on my last page.”','“I have bought the river.”','“Your light belongs to me.”','“Even the sun must kneel.”','“My master has gone. Obey me still.”','“Every voice is mine.”','“I alone made the heavens.”'],
tips=['Step between the widening fans.','Dodge the fast coins behind the slow ones.','The eyes blink to a new perch. Track the map.','Cast when the gold shield fades.','Pass through gaps in the turning wheels.','Strafe across the seven voices.','Watch for the final change at half life.']

const spheres=['Moon','Mercury','Venus','Sun','Mars','Jupiter','Saturn'],
insights=[
['My map contains everything real.','My Personal Planet is one lived perspective.','The map must grow until it captures all.'],
['If I lose what I own, I disappear.','I can end loss by owning the river.','A gift can nourish us both.'],
['Another’s light diminishes mine.','I must erase the other light.','Our lives arise through relationships.'],
['My crown makes me who I am.','A role changes. Experience continues.','I need a crown that lasts forever.'],
['The body itself is the prison.','I must silence every bodily need.','Edem gives form. I can care for this body.'],
['Habit has spoken. It must be fate.','I can change the conditions of the next act.','Only a stronger command can set me free.'],
['Nothing exists beyond my domain.','This order has limits. Fullness exceeds it.','I will take his place and rule all worlds.']],
answers=[1,2,2,1,2,1,1],
reflections=[
['Your view is a center of experience.','Your Personal Planet takes its shape','from memory, perception and habit.'],
['Oraios weighs a life against gold.','The scales tip with every desire.','What would you give without a price?'],
['Elaios sees a stranger in each mirror.','Jealousy teaches every eye to count','what the others have.'],
['Adonaios casts a shadow over the city.','Everyone in its path must wear a title.','Who are you when the crown falls?'],
['Sabaoth turns away from his father.','Zoe walks beside him. His empty throne','still demands that you despise the body.'],
['Seven mouths repeat a single command.','A past action ripens into a habit.','Can you hear the space before you obey?'],
['Saturn marks the boundary of time.','The lion sees his own kingdom and calls','its borders the edge of all reality.']]
let focus=1,seeing=false,wrong=false
let inspect=0,vows=[],ledger=false,trial=false,returns=0
const gifts=[
 [['River Heart','relic','Raise maximum life from 100 to 125.'],['Swift Current','wand0','Move 20% faster in every direction.']],
 [['Overflow','gem','Start each heaven with 42 mana.'],['Sanctuary','relic','Start each heaven with one ankh.']],
 [['Long Sight','lotus','Double the duration of Logos sight.'],['Returning Tide','wand0','Tide casts 25% faster.']],
 [['Wildfire','wand1','Cinder reaches 50% farther on impact.'],['Black Sun','wand2','Eclipse hits for 10 instead of 7.']],
 [['Shelter','relic','Ankh protection lasts 8 seconds.'],['Second Breath','flask','Resist damage longer after a hit.']],
 [['Seven Voices','wand2','All mana spells cost 1 less.'],['Still Water','lotus','Your blessing recharges 30% sooner.']],
 [['The Open Hand','lotus','Return to the river with Min-Hapi.'],['The Open Sky','gem','Watch new worlds rise in the fullness.']]
]
const lifeLimit=()=>vows[0]===1?125:100
const reserve=()=>vows[1]===1?42:24
const price=i=>max(0,cost[i]-(vows[5]===1?1:0))
function choose(k){
 if(mode!='gift'||![1,2].includes(k))return
 vows[n]=k;down=false;mode='play';timer=6
 msg=n===6?'Cross the green sun into the Ogdoad.':'Gift received. Enter the green sun.'
 save()
}
function shrine(){
 g.drawImage(I.vistas,120,n*180,640,180,0,0,640,180)
 rect(0,0,640,180,'#0f0a1ac9');rect(0,180,640,180,ink)
 let c=colors[n]
 label(spheres[n].toUpperCase()+'    ✦    SEAL '+(n+1)+' OF 7',320,33,13,c)
 label(n===6?'Choose a final vision':'A gift from Min-Hapi',320,75,30,white,'center','serif')
 label((done128&(1<<n)?(path128?'Ward renewed':'Life renewed')+'   •   ':'')+(path128?'Use the gift. Let go of ownership.':'Receive a blessing in communion.'),320,100,12,white)
 gifts[n].forEach(([name,sprite,line],i)=>{
 let u=25+300*i,v=u+145,col=i?gold:jade
 rect(u,122,290,181,col);rect(u+1,123,288,179,'#1d1326')
 for(let j=0;j<3;j++)circle(v,178,34+6*j,col+'55',false)
 g.drawImage(I[sprite],v-35,143+2*sin(t*2+i),70,70)
 label((i+1)+'   '+name,v,245,20,col,'center','serif')
 label(line,v,278,11,white)
 })
 label((done128&(1<<n))&&n<6?(path128?'Next heaven • 5 seconds of protection':'Next heaven • 7 extra mana')+'    /    1 or 2':'1 or 2    /    Choose a card',320,338,12,gold)
}
let folio=false,leaves=0,folioPage=0
const passages=[
 ['The last scribe had burned the index.','I brushed the ash from a blank page.','Under my thumb a pulse began.','','The first mark was a point.','I knew it from inside.'],
 ['One vault held a cup of water.','The other held its weight in gold.','A child tipped the scales and drank.','','I followed the wet footprints','until they became a river.'],
 ['An eye opened in the riverbed.','It watched the stars through my face.','','For one breath I felt what it was','to stand on the opposite bank','and see myself arrive.'],
 ['The ruler asked me for my name.','I spoke it into the hollow crown.','','Seven voices answered.','Each gave my name a different sound.','The crown could hold none of them.'],
 ['On the empty throne lay a reed.','Min-Hapi took it in one green hand.','Six more hands steadied mine.','','We cut a flute and gave the wind','a way through the stone.'],
 ['The seven aisles carried one note','to seven distant doors.','','At each threshold someone sang back.','I heard the Logos in the interval','between my breath and theirs.'],
 ['Yaldaboath had drawn a circle','around the first light he saw.','He called its edge the end of things.','','I dipped the reed into the river','and drew a door across the line.'],
 ['Beyond the door, the Father-Mother','lifted the page from the water.','','Every point was a Monad.','Every voice still sounded.','I stepped into the Pleroma.']
]
let retrace=null
function canReturn(i){
 return i<7&&!(leaves&(1<<i))&&(i<n||i===n&&(duel||mode==='win'))
}
function revisit(){
 if(!canReturn(folioPage))return
 let live=[n,W,H,map,x,y,home,nav,items,mobs,gate,links,total]
 try{
 n=folioPage;province()
 let goal=floor(nav.hall.x)+W*floor(nav.hall.y),pos=floor(x)+W*floor(y)
 let cost=new Map([[goal,0]])
 for(let [p,d] of cost)for(let v of [p-1,p+1,p-W,p+W])
 if(!cost.has(v)&&map[floor(v/W)]?.[v%W]==='.')cost.set(v,d+1)
 retrace={goal,pos,cost,trail:new Set([pos]),steps:0,hint:false}
 }finally{[n,W,H,map,x,y,home,nav,items,mobs,gate,links,total]=live}
}
function traceStep(k){
 let r=retrace
 if(k==='Escape'){retrace=null;return}
 if(k==='KeyH'){r.hint=!r.hint;return}
 let step={KeyW:-93,KeyS:93,KeyA:-1,KeyD:1,ArrowUp:-93,ArrowDown:93,ArrowLeft:-1,ArrowRight:1}[k]
 if(!step||!r.cost.has(r.pos+step))return
 r.pos+=step;r.trail.add(r.pos);r.steps++
 if(r.pos===r.goal){
 leaves|=1<<folioPage;retrace=null;tone(330,990,.7)
 let before=mode
 if(mode==='win')mode='threshold'
 save();mode=before
 }
}
function traceMap(){
 let r=retrace,c=colors[folioPage],U=p=>37+4*(p%93),V=p=>48+4*floor(p/93)
 rect(0,0,640,360,ink)
 label('RETRACE   /   '+greatHalls[folioPage].toUpperCase(),224,25,15,c)
 rect(24,38,399,289,c);rect(25,39,397,287,'#362b46')
 for(let p of r.cost.keys())rect(U(p),V(p),4,4,r.trail.has(p)?'#297574':'#100c21')
 if(r.hint)for(let p=r.pos;p!==r.goal;){
 p=[p+1,p-1,p+93,p-93].find(v=>r.cost.get(v)===r.cost.get(p)-1)
 rect(U(p)+1,V(p)+1,3,3,gold)
 }
 circle(U(r.goal)+2,V(r.goal)+2,8,gold,false)
 circle(U(r.goal)+2,V(r.goal)+2,4,gold)
 circle(U(r.pos)+2,V(r.pos)+2,5,jade);circle(U(r.pos)+2,V(r.pos)+2,2,white)
 g.drawImage(windowArt(folioPage),467,39,128,128)
 label(spheres[folioPage],531,193,21,c,'center','serif')
 label('Reach the gold ring',531,220,13,gold)
 label('to recover the page.',531,238,13,white)
 label(r.cost.get(r.pos)+' tiles away',531,270,14,jade)
 label(r.steps+' steps taken',531,291,11,white)
 label('WASD / Arrows   Move      H   Toggle trail      Esc   Leave',320,348,12,gold)
}
function readLeaves(){
 if(retrace)return traceMap()
 let i=folioPage,final=i===7,count=leaves.toString(2).split('1').length-1
 let known=final?count===7:!!(leaves&(1<<i)),c=final?gold:colors[i]
 rect(0,0,640,360,ink)
 g.drawImage(I.vistas,0,min(6,i)*180,1280,180,0,0,640,180)
 rect(0,0,640,180,'#10091dbb')
 label('THE RIVER MANUSCRIPT   •   '+names128[path128],320,37,24,white,'center','serif')
 label(count+' / 7   FRAGMENTS     •     '+(final?'CODA':spheres[i].toUpperCase()),320,60,11,c)
 rect(23,78,594,199,'#181127ed');rect(23,78,594,1,c);rect(23,276,594,1,c)
 g.save();if(!known)g.globalAlpha=.26
 if(final)g.drawImage(I.min,27,87,180,180)
 else g.drawImage(windowArt(i),39,98,158,158)
 g.restore()
 label(final?'The Eighth Shore':greatHalls[i],406,115,23,c,'center','serif')
 let lines=known&&final&&path128?['The seven voices fell quiet.','I put the last leaf on the water.','','A hand reached from the bank.','I helped a stranger cross.']:known?passages[i]:final?['Gather all seven fragments','to read the closing page.']:canReturn(i)?['The river remembers this hall.','Walk its paths without the wardens.','','ENTER   Retrace your steps','','Only the page returns with you.']:['The ink is still hidden.','Reach the ankh in this Great Hall.','','Tab then 9 marks the route','on its heaven’s map.']
 lines.forEach((s,j)=>label(s,406,145+j*21,14,white))
 for(let j=0;j<8;j++){
 let u=180+j*40
 rect(u-16,289,32,25,i===j?gold:'#342640')
 label(j===7?'✦':j+1,u,307,14,i===j?ink:(j===7?count===7:leaves&(1<<j))?jade:'#ae94b3')
 }
 label('← →   Turn page     1–8   Select     L / ESC   Close',320,341,12,gold)
}
let chronicle=false,visits=[],selectedSky=0
function survey(){
 return {rooms:Object.keys(nav.seen).length,lamps:nav.sites.filter(s=>s.blessed).length,lotus:!items.some(o=>o.k==='lotus')}
}
function runCard(print=false){
 rect(0,0,640,360,ink)
 g.drawImage(I.vistas,0,n*180,1280,180,0,0,640,150)
 rect(0,0,640,150,'#10091cbf')
 label(pilgrimage?'Daily Pilgrimage   /   '+pilgrimage:'Chronicle of the Seven Suns',320,33,25,white,'center','serif')
 label((hero?'Solar Exile':'Min-Hapi Devotee')+'   /   '+ranks[rank]+'   /   '+timeText()+'   /   '+run.toString(16).toUpperCase().padStart(8,'0'),320,55,12,gold)
 let cols=[212,300,384,466,558]
 label('HEAVEN',39,81,11,gold,'left')
 ;['ROOMS','SHRINES','LOTUS','IBIS','PAGE'].forEach((name,j)=>label(name,cols[j],81,11,gold))
 for(let i=0;i<7;i++){
 let Y=89+i*30,r=i===n&&!duel&&nav?survey():visits[i],known=i<=n
 rect(25,Y,590,28,!print&&i===selectedSky?'#523146':i%2?'#251b34':'#191327')
 g.drawImage(windowArt(i),30,Y+1,26,26)
 label((i+1)+' '+spheres[i],66,Y+19,13,colors[i],'left')
 let row=[r?r.rooms+'/35':'—',r?r.lamps+'/4':'—',r?r.lotus?'Yes':'No':'—',flock[i]?'Free':'Caged',leaves>>i&1?'Found':canReturn(i)?'Recover':'Missing']
 row.forEach((v,j)=>label(known?v:'—',cols[j],Y+19,12,!known?'#857c94':v==='Recover'?gold:['Yes','Free','Found','35/35','4/4'].includes(v)?jade:white))
 }
 label(flowers+' lotuses    •    '+flock.filter(Boolean).length+' ibises    •    '+(leaves.toString(2).split('1').length-1)+' pages    •    '+evades+' dodges',320,318,12,white)
 label(print?'S E V E N   S U N S     /     '+(mode==='win'?'THE PLEROMA':names[n].toUpperCase()):'1–7 Select    Enter Page    X Save PNG    K Close',320,344,12,gold)
}
function printCard(){
 runCard(true)
 let link=document.createElement('a')
 link.download='SevenSuns-'+run.toString(16)+'.png';link.href=C.toDataURL();link.click()
}
function progress(){
 if(chronicle)return runCard()
 if(folio)return readLeaves()
 rect(0,0,640,360,ink)
 g.drawImage(I.vistas,80,n*180,640,180,0,0,640,180)
 rect(0,0,640,180,'#0e081bcd')
 label(trial?'Trial of Seven':'The Ascent',320,35,26,white,'center','serif')
 label((hero?'SOLAR EXILE':'MIN-HAPI DEVOTEE')+'   /   '+ranks[rank].toUpperCase()+'   /   '+timeText()+'   /   '+returns+' REVIVALS   /   '+evades+' DODGES',320,57,10,gold)
 for(let i=0;i<7;i++){
 let v=73+i*32,c=colors[i],gift=gifts[i][vows[i]-1]
 rect(21,v,598,30,i===n?'#41243a':'#1b1427')
 circle(39,v+15,7,c,!!gift)
 label(spheres[i],57,v+20,13,c,'left')
 label(rulers[i],150,v+20,12,i<=n?white:'#988ca5','left')
 if(gift){g.drawImage(I[gift[1]],301,v+2,26,26);label(gift[0],331,v+19,12,jade,'left')}
 else label(i==n?(duel?'IN COURT':mobs.length+' LEFT'):'SEALED',330,v+19,11,i==n?gold:'#988ca5','left')
 if(flock[i])bird(i,481,v+15,32)
 label(i<n||gift?'CLEARED':i===n?'CURRENT':'—',601,v+19,11,gift?jade:gold,'right')
 }
 label('SEALS '+vows.filter(Boolean).length+'/7    •    '+(trial?'BOSS TRIAL':'LOTUSES '+flowers+'/7    •    IBISES '+flock.filter(Boolean).length+'/7')+'    •    WATCHERS '+book.filter(v=>v>=0).length+'/27',320,317,12,white)
 label('↑ ↓  '+spheres[inspect]+'   /   '+(gifts[inspect][vows[inspect]-1]?.[2]||'Gift still sealed')+(trial?'   H close':'   K Chronicle   H close'),320,343,10,gold)
}

