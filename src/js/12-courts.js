let duel=false,boss=null
const miracles=['','+25 life','+12 mana','Clear bolts','Break edict']
function riverGift(i){
 if(!duel||!boss?.boons?.[i]||!mobs.length)return
 if(i===1&&hp>=lifeLimit())return notifyPlayer('Life already full')
 if(i===3&&!shots.length)return notifyPlayer('Wait for incoming bolts')
 if(i===4&&!boss.seal)return notifyPlayer('Wait for a phase II edict')
 if(i===1)hp=min(lifeLimit(),hp+25)
 if(i===2)mana+=12
 if(i===3)shots=[]
 if(i===4){boss.seal=null;boss.rest=5}
 boss.boons[i]=false
 tone(350,1100,.55);notifyPlayer(shrineNames[i]+'   /   '+miracles[i]);save()
}
function callChorus(){
 if(!duel||!boss?.chorus||!mobs.length||mode!=='play'||atlas)return
 let mask=boss.chorus,benefits=[]
 if(mask&1&&hp<lifeLimit()){hp=min(lifeLimit(),hp+20);benefits.push('Life')}
 if(mask&2){mana+=16;benefits.push('Mana')}
 if(mask&4){ward+=4;benefits.push('Ward')}
 if(mask&8&&(cd>0||rush.wait>0)){cd=rush.wait=0;benefits.push('Recharge')}
 if(mask===15){shots=[];benefits.push('Bolts cleared')}
 if(!benefits.length)return notifyPlayer('Wait until you need '+(mask===1?'healing':mask===8?'a recharge':'healing or a recharge'))
 boss.chorus=0;boss.sang=clock
 for(let j=0;j<4;j++)if(mask&(1<<j))tone(260+j*65,520+j*130,.65,.022)
 notifyPlayer(benefits.join('  •  '));save()
}
function chorusPanel(intro){
 let mask=stash?.[9]
 if(!mask||!duel||practice||trial)return
 let ready=boss.chorus
 if(intro){
 for(let i=0;i<4;i++)if(mask&(1<<i))visitSpirit(i,49+i*64,242,55,i+1)
 rect(16,264,258,39,'#120e21')
 label('C   /   '+(mask===15?'FULL CHORUS  +  CLEAR BOLTS':'CHORUS   •   ONCE PER DUEL'),145,278,11,gold)
 let names=['20 LIFE','16 MANA','4s WARD','E+Z READY']
 names.forEach((s,i)=>label(mask&(1<<i)?s:'—',49+i*64,295,11,mask&(1<<i)?jewelTones[i]:'#705972'))
 return
 }
 let age=clock-boss.sang
 if(age>=0&&age<.82&&!settings[4]&&!settings[6]){
 for(let i=0;i<4;i++)if(mask&(1<<i)){
 g.save();g.globalAlpha=1-age/.82
 visitSpirit(i,320+(i-1.5)*(110+age*135),248-age*215,65,i)
 g.restore()
 }
 g.save();g.globalAlpha=1-age/.82
 for(let j=0;j<48;j++)if(mask&(1<<(j%4))){
 let a=j*pi/24+age*.4,r=54+age*219
 stroke(320+r*cos(a),180+r*sin(a),320+(r+13)*cos(a),180+(r+13)*sin(a),jewelTones[j%4],2)
 }
 g.restore()
 }
 rect(9,242,132,42,ink)
 label(ready?'C   CHORUS':'CHORUS SPENT',75,256,11,ready?gold:'#a999b2')
 for(let i=0;i<4;i++){
 let c=ready&(1<<i)?jewelTones[i]:'#50425e',u=28+31*i
 for(let j=-7;j<=7;j++)rect(u-7+abs(j),271+j,15-2*abs(j),1,c)
 if(ready&(1<<i))circle(u-1,269,2,white)
 }
}
function boonPanel(intro){
 chorusPanel(intro)
 if(!boss?.boons?.some(Boolean))return
 let u=intro?320:584,v=intro?321:189
 if(!intro)rect(532,178,106,82,ink)
 for(let i=1;i<=4;i++){
 let enabled=boss.boons[i],X=intro?u+(i-2.5)*151:u,Y=intro?v:v+(i-1)*19
 if(intro){rect(X-73,Y-14,146,22,enabled?'#224443':ink)}
 label((i+3)+' '+miracles[i],X,Y,intro?12:10,enabled?jade:'#90849b')
 }
}
const courts=['Crescent Cloister','Scales of Brass','Hall of Glass','Iron Transept','Broken Wheel','Seven Belfries','Crown of Night']
const footwork=['Slip behind either crescent between volleys.','Cross the middle after the faster pair passes.','Keep the three northern mirrors in sight.','Circle the crosses while the shield holds.','Duck behind a spoke as the wheel turns.','Weave between the bells to split the volley.','Retreat through the open arch when the sun flares.']
function courtPlan(){
 let dice=randomFor(900),d=dice(2),e=dice(2),f=dice(2)
 // West half, reflected across the central aisle.
 let west=[
 [[6+d,3],[5+d,4],[4+d,5],[4+d,6],[4+d,8],[4+d,9],[5+d,10],[6+d,11]],
 [[4,4+e],[5,4+e],[6,4+e],[5,3+e],[4+d,9],[5+d,9],[6+d,9],[5+d,10]],
 [[4,3],[5,3],[6,3],[4,7+d],[5,7+d],[6,7+d],[5,10+e],[6,10+e]],
 [[5+d,6],[5+d,7],[5+d,8],[4+d,7],[6+d,7],[5,2+e],[5,11]],
 [[7,3],[6,4],[4+d,7],[5+d,7],[6,10],[7,11],[2,5],[2,9]],
 [[4,4],[6,4],[4+d,7],[6+d,7],[4,10],[6,10],[7,2]],
 [[4,4],[4,5],[5,5],[6,6],[6,7],[4,9],[5,9],[6,9],[6,10],[7,11+d]]
 ][n]
 for(let j of [2+f,11+e])west.push([1,j],[2,j])
 let blocks=new Set()
 for(let [i,j] of west)for(let u of [i,18-i])blocks.add(j*W+u)
 if(n===5)blocks.add(2*W+9)
 map=Array.from({length:H},(_,j)=>Array.from({length:W},(_,i)=>!i||!j||i===18||j===14||blocks.has(j*W+i)?'#':'.').join(''))
 items=[3.5,15.5].flatMap(x=>[3.5,11.5].map(y=>({x,y,item:true,k:'torch'})))
 if(!trial&&!practice)items.push({x:d?16.5:2.5,y:7.5,k:'flask',item:true},{x:d?2.5:16.5,y:7.5,k:'gem',item:true})
}
function gateList(){
 let left=k=>items.some(o=>o.k===k),lamps=nav.sites.slice(1).filter(o=>o.blessed).length
 return [
 ['Feathers', (nav.quills||0)+'/3','Opening hits gain damage',left('quill')?'U':''],
 ['Sacred ibis',flock[n]?'FREE':'CAGED','Shelters you from one hit',left('cage')?'I':''],
 ['Lotus',left('lotus')?'MISSING':'FOUND','Faster ability recharge',left('lotus')?'G':''],
 ['Lamp blessings',lamps+'/4','Gifts for this duel',lamps<4?'B':''],
 ['Great hall',nav.hall?.claimed?'FOUND':'MISSING','Mana, ankh and a reading',nav.hall&&!nav.hall.claimed?'9':''],
 ...(nav.chests?[['Chorus',nav.chests.filter(o=>o.open).length+'/4','C in battle invokes all treasures',nav.chests.some(o=>!o.open)?'C':'']]:[]),
 ['Seal guard',nav.cuts===3?'READY':'MISSED','Three dash cuts required','']
 ]
}
