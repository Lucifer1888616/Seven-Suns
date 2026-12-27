const lockNames=['Amber','Azure'],lockColors=['#ffbc42','#59eaff']
function nextLock(){return nav?.locks?.find(o=>!o.open)}
function seekLock(){
 let key=nextLock()
 if(!key)return notifyPlayer('All seals open')
 nav.target={x:key.x,y:key.y,key:'KeyX',title:lockNames[key.id]+' key'};seek=false
}
function keyStep(){
 let key=nextLock()
 if(!key)return
 if(dist(key)<.69&&clear(key)){
 key.open=true
 for(let p of key.doors)delete nav.bars[p]
 if(nav.target?.key==='KeyX'||nav.target?.key==='RouteKey'&&nav.target.x===key.x&&nav.target.y===key.y)nav.target=null
 directionCache={};tone(480,1270,.65);notifyPlayer(lockNames[key.id]+' key   ✦   Doors opened');save()
 }else if(key.doors.some(p=>hypot(p%W+.5-x,floor(p/W)+.5-y)<1.45)&&timer<=0){
 notifyPlayer(lockNames[key.id]+' door locked   /   X  Find key')
 }
}
let nav
const greatHalls=['Ash Archive','Twin Vaults','The Iris','Solar Rotunda','Pillar Court','Seven Aisles','Outer Ring']
const shrineNames=['Source','Reed','Horizon','Flood','Dawn']
function buildNetwork(rooms,order,slot,entry,allocate){
 nav={rooms,seen:{[entry]:true},trail:{},pins:[],target:null,sites:[]}
 function add(i){
 let point=i===entry?allocate(rooms[i][0]+2,rooms[i][1]+1):slot(i)
 nav.sites.push({...point,active:!nav.sites.length,k:'obelisk',item:true})
 }
 add(entry)
 let choices=order.slice()
 while(nav.sites.length<5){
 let score=i=>min(...nav.sites.map(o=>hypot(rooms[i][0]+.5-o.x,rooms[i][1]+.5-o.y)))
 choices.sort((a,b)=>score(b)-score(a));add(choices.shift())
 }
}
function nearbySite(){
 return nav?.sites.findIndex(o=>dist(o)<2.3&&clear(o))??-1
}
function discover(){
 if(duel||!nav)return
 if(nav.standBack&&dist(gate)>.85)nav.standBack=false
 let h=nav.hall
 if(h&&!h.claimed&&dist(h)<1.15&&clear(h)&&!mobs.some(o=>o.sentry)){
 leaves|=1<<n;h.claimed=true;mana+=12;relics++;tone(350,900,.6)
 if(nav.target?.key==='Digit9')nav.target=null
 notifyPlayer(greatHalls[n]+'   /   +12 mana • Ankh • L Read');save()
 }
 nav.trail[floor(y)*W+floor(x)]=true
 nav.rooms.forEach(([i,j],id)=>{
 if(!nav.seen[id]&&hypot(x-i-.5,y-j-.5)<3.6&&clear({x:i+.5,y:j+.5}))nav.seen[id]=true})
 let id=nearbySite()
 if(id>=0&&!nav.sites[id].active){
 nav.sites[id].active=true;tone(330,990,.6)
 notifyPlayer(shrineNames[id]+' shrine awakened');save()
 }
 let target=nav.target
 if(target?.pair){
 let o=mobs.find(m=>m.anchor&&m.oath===target.pair)
 if(!o)nav.target=null
 else if(floor(o.x)!==floor(target.x)||floor(o.y)!==floor(target.y))nav.target={...target,x:o.x,y:o.y}
 return
 }
 if(target?.crown){
 let m=mobs.find(o=>o.crown===target.crown)
 if(!m)nav.target=null
 else if(floor(m.x)!==floor(target.x)||floor(m.y)!==floor(target.y))nav.target={...target,x:m.x,y:m.y}
 return
 }
 if(target?.key==='KeyN'&&nav.seen[target.id]){scout('KeyN');return}
 if(target?.key==='KeyU'||target?.key==='Eye')return
 if(target&&dist(target)<(target.key?.46:target.site===undefined?.52:1.3)&&clear(target)){
 nav.target=null;notifyPlayer('Destination reached')
 }
}
function selectSite(id){
 if(!nav||duel||!nav.sites[id])return
 let {x,y}=nav.sites[id]
 nav.target={x,y,site:id};seek=false
}
function jump(){
 if(!nav||duel||!atlas||mode!='play')return
 let id=nav.target?.site,site=nav.sites[id],from=nearbySite()
 if(!site)return notifyPlayer('Choose a shrine with 1–5')
 if(nav.locks&&!route([site]).length)return notifyPlayer("Find the key first   /   X")
 if(!site.active)return notifyPlayer('Walk there first to awaken the shrine')
 if(from<0||!nav.sites[from].active)return notifyPlayer('Stand beside an awakened shrine')
 if(from===id)return notifyPlayer('Already here')
 if(wall(site.x,site.y)||mobs.some(m=>hypot(m.x-site.x,m.y-site.y)<1.4))
 return notifyPlayer('Destination blocked')
 x=site.x;y=site.y;ward=max(ward,1.5);rush.left=0;nav.target=null
 atlas=false;down=false;discover();tone(190,1050,.6);save()
 notifyPlayer('Arrived at '+shrineNames[id])
}
function mapClick(e){
 if(duel||!nav)return
 let u=e.offsetX*640/C.clientWidth,v=e.offsetY*360/C.clientHeight
 let {z,U,V}=mapBox()
 if(nav.hidden&&u>520&&v>=314&&v<=339){showRoutes();return}
 if(u>=524&&v>=64&&v<204){selectSite(floor((v-64)/28));return}
 if(u>=524&&v>=210&&v<240){jump();return}
 let i=floor((u-U)/z),j=floor((v-V)/z)
 if(i<0||i>=W||j<0||j>=H)return
 let site=nav.sites.findIndex(o=>hypot(u-U-z*o.x,v-V-z*o.y)<7)
 if(site>=0){selectSite(site);return}
 let pin=nav.pins.findIndex(o=>hypot(u-U-z*o.x,v-V-z*o.y)<6)
 if(pin>=0){
 if(e.button===2){let [removed]=nav.pins.splice(pin,1);if(nav.target?.x===removed.x&&nav.target?.y===removed.y)nav.target=null}
 else {nav.target=nav.pins[pin];seek=false}
 return}
 if(e.button===2||wall(i,j))return
 if(nav.pins.length>=6)return notifyPlayer('Right-click a pin to remove it')
 nav.target={x:i+.5,y:j+.5};nav.pins.push(nav.target);seek=false
}
function mapBox(){let z=min(15,floor(285/H));return {z,U:floor((640-W*z)/2),V:41}}
function mapTools(z,U,V){
 let active=nearbySite(),to=nav.target?.site
 label('CHAMBERS',61,56,12,gold)
 label(Object.keys(nav.seen).length+' / 35',61,80,17,jade)
 const symbols=[['You',white],['Visited','#58aaa3'],['Warden','#ff5b4a'],['Gate',jade],['Lotus','#ff65db'],['Ibis','#52f6ff'],['Supplies',gold],['Mana','#78ccff'],['Pin','#ddadff']]
 symbols.forEach(([name,c],i)=>{circle(23,104+i*19,3,c);label(name,34,108+i*19,11,white,'left')})
 if(nav.quills!==undefined){
 label('U Feather '+nav.quills+'/3',61,273,11,jade)
 for(let o of items)if(o.k==='quill')lostFeather(U+z*o.x,V+z*o.y,17)
 }
 label('CLICK  pin',61,290,11,gold);label('RMB  remove',61,307,11,white)
 label('SHRINES',578,55,12,gold)
 nav.sites.forEach((o,i)=>{
 let col=o.active?jade:'#c5b9d0',px=U+o.x*z,py=V+o.y*z
 circle(px,py,7,ink);circle(px,py,7,to===i?gold:col,false);label(i+1,px,py+4,10,col)
 rect(526,64+i*28,104,24,to===i?'#6f4026':'#241931')
 label((i+1)+' '+shrineNames[i],533,80+i*28,11,col,'left')
 if(i&&o.blessed)label("✓",610,80+i*28,12,gold);if(i===active)circle(622,76+i*28,3,gold)
 })
 rect(526,211,104,25,'#224443');label('ENTER travel',578,228,11,jade)
 label('B at shrines',578,258,11,white);label('2–5 • Lamps',578,273,11,gold)
 if(nav.cuts!==undefined)label('T Chains '+nav.cuts+'/3',578,290,11,jade)
 label('0 reset trail',578,308,11,gold)
}

