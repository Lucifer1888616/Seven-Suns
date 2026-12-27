function province(){
 W=93;H=67
 let terrain=landGrid(),wild=randomFor(856)
 let R=randomFor(123),grid=Array.from({length:H},()=>Array(W).fill('#'))
 function carve(i,j){if(i>0&&i<W-1&&j>0&&j<H-1)grid[j][i]='.'}
 function mix(list){for(let i=list.length-1;i>0;i--){let j=R(i+1);[list[j],list[i]]=[list[i],list[j]]}return list}
 let entry=28+R(7),rooms=[],edges=[]
 for(let k=0;k<35;k++){
 let u=max(6,min(W-7,7+k%7*13+R(7)-3)),v=max(6,min(H-7,7+floor(k/7)*13+R(7)-3))
 rooms.push([u,v])
 let rx=3+R(2),ry=3+R(2),twist=R(2),theme=R(4)?n:R(7),size=wild(4)*4
 for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){
 let p=abs(twist?i:j),q=abs(twist?j:i)
 let open=[
 p<=4&&q<=ry&&!(q==2&&p>0&&p<4),
 (p<=rx&&q<=ry)&&(p>1||q<=1||q==ry),
 p+q<=5+rx-3,
 p*p+q*q<=rx*rx+3&&!(p==2&&q==2),
 p<=rx&&q<=ry&&!(p==2&&q==2),
 (p<=1||p==4||q<=1||q==4),
 (p<=4&&q<=4)&&(max(p,q)!=3||p*q==0)
 ][theme]
 let zone=+terrain[v][u]
 if(zone===0)open=p*p+q*q<27+wild(12)-size&&wild(12)>0
 if(zone===1)open=p*p+q*q<16+wild(17)-size&&!(p===3&&q===2)
 if(zone===2)open=p+q<7+wild(3)-(size>>3)&&!(p===3&&q!==1&&q<5)
 if(zone===3)open=open&&p<=4&&q<=4
 if(k===entry||open||p+q<3)carve(u+i,v+j)}
 if(k%7)edges.push([k,k-1])
 if(k>=7)edges.push([k,k-7])
 }
 // Random spanning tree followed by bypasses between branches.
 let root=rooms.map((_,i)=>i),extra=[],paths=[]
 function find(i){while(i!=root[i])i=root[i];return i}
 for(let pair of mix(edges)){
 let [u,v]=pair,a=find(u),b=find(v)
 if(a==b)extra.push(pair)
 else{root[a]=b;paths.push(pair)}}
 paths.push(...mix(extra).slice(0,8+R(8)));links=paths.length
 for(let [a,b] of paths){
 let [i,j]=rooms[a],[u,v]=rooms[b],horizontal=a-b==1,width=R(5)?2:3
 function line(X,Y){
 while(i!=X||j!=Y){
 for(let dx=0;dx<width;dx++)for(let dy=0;dy<width;dy++)carve(i+dx-1,j+dy-1)
 if(i!=X)i+=Math.sign(X-i);else j+=Math.sign(Y-j)}
 carve(X,Y)}
 let offset=R(7)-3
 if(horizontal){line(i-3,j);line(i,j+offset);line(u+3,j);line(i,v)}
 else{line(i,j-3);line(i+offset,j);line(i,v+3);line(u,j)}
 line(u,v)
 }
 // Carve meandering side paths and loops off the main passages.
 for(let [a,b] of paths){
 let [i,j]=rooms[a],[u,v]=rooms[b],zone=+terrain[j][i]
 if(zone===3||wild(5)===0)continue
 let sign=wild(2)?1:-1,arc=sign*(3+wild(4))
 for(let q=0;q<=24;q++){
 let f=q/24,bend=Math.sin(f*Math.PI)*arc
 let X=Math.round(i+(u-i)*f+(a-b===1?0:bend)),Y=Math.round(j+(v-j)*f+(a-b===1?bend:0))
 let radius=zone===0?2:zone===1?1+wild(2):1
 for(let dx=-radius;dx<=radius;dx++)for(let dy=-radius;dy<=radius;dy++)
 if(dx*dx+dy*dy<=radius*radius)carve(X+dx,Y+dy)
 }
 }
 // Connect four neighboring chambers through a distinct central landmark.
 let draw=randomFor(765),cx=13+13*draw(6)+draw(2),cy=13+13*draw(3)+draw(2)
 let hall={x:cx+.5,y:cy+.5,k:'hall',claimed:false}
 let rotate=draw(2)
 for(let i=-9;i<=9;i++)for(let j=-9;j<=9;j++){
 let u=abs(rotate?j:i),v=abs(rotate?i:j),r=u*u+v*v
 let floorTile=[
 u<=8&&v<=8&&(v%3!==0||u<2||u>6),
 u<=1||v<=1||(u-5)**2+v*v<=15,
 u+2*v<=12&&(r<8||r>15),
 r<=77&&(r<20||r>34||u===v),
 u<=7&&v<=8&&!(u===4&&v%3===1),
 u<=8&&v<=8&&(u%3===0||v===4),
 r<=81&&(r<10||r>=36)
 ][n]
 if(floorTile||u<=1||v<=1||u===6||v===6)carve(cx+i,cy+j)
 }
 let art98=sanctums98(grid,rooms,entry,terrain,cx,cy)
 let houses=houses104(grid,rooms,entry,terrain,cx,cy,art98)
 wilds(grid,[[houses.list,5],[art98.zones,5],[[{x:cx,y:cy}],9],[[{x:rooms[entry][0],y:rooms[entry][1]}],6]],houses.courts)
 let [sx,sy]=rooms[entry]
 home={x:sx+.5,y:sy+2.5};x=home.x;y=home.y
 // A neighbouring building may overlap the starting room, so keep the way out of it clear.
 for(let i=-2;i<=2;i++)for(let j=-4;j<=3;j++)carve(sx+i,sy+j)
 // Check the entire floor from the entrance. Seal any stray decorative pockets.
 let q=[sy*W+sx],seen=new Set(q)
 for(let p of q)for(let next of [p+W,p-W,p+1,p-1])if(grid[floor(next/W)][next%W]=='.'&&!seen.has(next)){seen.add(next);q.push(next)}
 map=grid.map((r,j)=>r.map((b,i)=>seen.has(j*W+i)?b:'#').join(''))
 let exit=q[q.length-1-R(12)]
 gate={x:exit%W+.5,y:floor(exit/W)+.5,k:'gate'}
 let occupied=new Set([cy*W+cx,exit,(sy+2)*W+sx])
 items=[];mobs=[]
 function allocate(i,j){
 let z=j*W+i
 if(!seen.has(z)||occupied.has(z))return
 occupied.add(z);return {x:i+.5,y:j+.5}}
 for(let [dx,dy,k] of [[-2,2,'relic'],[2,2,'gem'],[-2,-1,'torch'],[2,-1,'torch']])
 items.push({...allocate(sx+dx,sy+dy),k,item:true})
 let order=mix(rooms.map((_,i)=>i).filter(i=>i!=entry))
 function slot(index){
 let [i,j]=rooms[index]
 for(let r=0;r<7;r++)for(let [dx,dy] of mix([[r,0],[0,r],[-r,0],[0,-r],[r,r],[-r,r],[r,-r],[-r,-r]])){
 let p=allocate(i+dx,j+dy);if(p)return p}
 throw Error('Chamber unavailable')}
 total=35+n*3
 for(let i=0;i<total;i++){
 let o=i?slot(order[(i-1)%34]):allocate(sx,sy-3)
 let b=[0,1,2,4,5,6,7,8][i<8?(i+n)%8:R(8)]
 mobs.push({...o,b,k:'a'+b,h:[3,4,5,0,3,4,4,5,7][b],delay:.9+R(100)/100,hit:0,side:R(2)?1:-1,shield:0})}
 for(let [i,id] of order.entries()){
 let k=i%7==0?'relic':i%2?'gem':'flask'
 items.push({...slot(id),k,item:true})
 let [u,v]=rooms[id]
 for(let [dx,dy] of mix([[3,2],[-3,2],[3,-2],[-3,-2],[2,0],[0,2]])){
 let p=allocate(u+dx,v+dy);if(p){items.push({...p,k:'torch',item:true});break}}
 }
 let degree=id=>paths.filter(pair=>pair.includes(id)).length
 let shrine=order.reduce((a,b)=>degree(b)<degree(a)?b:a)
 items.push({...slot(shrine),k:'lotus',item:true})
 let roost=order.filter(i=>i!=shrine).sort((a,b)=>degree(a)-degree(b))[0]
 items.push({...slot(roost),k:'cage',item:true})
 buildNetwork(rooms,order,slot,entry,allocate)
 nav.hall=hall;nav.terrain=terrain;nav.art98=art98;nav.houses=houses
 nav.quills=0
 let pickQuill=randomFor(552)
 for(let i=0;i<3;i++)items.push({...slot(order[i*11+pickQuill(11)]),item:true,k:'quill'})
 let candidates=mobs.slice(1,35),roll=randomFor(941)
 for(let i=1;i<=3;i++){
 let eligible=candidates.filter(o=>i===1?o.b!==7:i===3?![4,8].includes(o.b):true)
 let m=eligible[roll(eligible.length)];candidates.splice(candidates.indexOf(m),1)
 m.crown=i;m.h+=3;m.cap=m.h
 }
 nav.cuts=0
 let oath=0
 while(candidates.length&&oath<3){
 let m=candidates.splice(roll(candidates.length),1)[0],point
 for(let r of [2,1])for(let [dx,dy] of [[r,0],[0,r],[-r,0],[0,-r]]){
 let i=floor(m.x),j=floor(m.y)
 if(!point&&seen.has((j+dy/r)*W+i+dx/r))point=allocate(i+dx,j+dy)
 }
 if(!point)continue
 m.anchor=true;m.oath=++oath
 let b=[1,2,5][(n+oath)%3]
 mobs.push({...point,b,k:'a'+b,h:b===2?5:4,delay:1.6,hit:0,side:-m.side,shield:0,oath})
 }
 let sentinel
 for(let r of [1,2,3,4])for(let [dx,dy] of [[0,-r],[r,0],[0,r],[-r,0]])sentinel??=allocate(cx+dx,cy+dy)
 if(sentinel)mobs.push({...sentinel,sentry:true,b:2,k:'a2',h:9+n,cap:9+n,delay:1.6,round:0,hit:0,side:1,shield:0})
 total=mobs.length
 terraces(occupied)
 regionalKeepers()
 summon81(occupied)
 temper()
}
function summon81(occupied){
 let r=randomFor(8101)
 for(let b of [9,10,11,9,10,11,12,12,13,13]){
 let zone=[[2,3],[1,3],[0,0],[2,1],[3,1]][b-9][mobs.some(m=>m.b===b)?1:0]
 let best=-1,score=-1
 for(let j=2;j<H-2;j++)for(let i=2;i<W-2;i++){
 let p=j*W+i
 if(map[j][i]!=='.'||occupied.has(p)||nav.bars[p]||+nav.rise[p]||hypot(x-i-.5,y-j-.5)<10||+nav.terrain[j][i]!==zone)continue
 if(nav.chests.concat(nav.locks,nav.hidden).some(o=>floor(o.x)+floor(o.y)*W===p))continue
 let s=r(100)
 if(s+120<score)continue
 let near=mobs.some(m=>hypot(m.x-i-.5,m.y-j-.5)<3.5)
 if(!near)s+=80
 if([1,-1,W,-W].every(k=>map[floor((p+k)/W)][(p+k)%W]==='.'))s+=40
 if(s>score){score=s;best=p}
 }
 if(best<0)continue
 occupied.add(best)
 let h=[10,6,8,7,8][b-9]
 mobs.push({x:best%W+.5,y:floor(best/W)+.5,b,k:'a'+b,h,cap:h,delay:1.5,hit:0,side:r(2)?1:-1,shield:0})
 }
 total=mobs.length
}

function regionalKeepers(){
 let roll=randomFor(790)
 for(let id=0;id<4;id++){
 let pool=mobs.filter(m=>!m.sentry&&!m.oath&&!m.crown&&m!==mobs[0]&&+nav.terrain[floor(m.y)][floor(m.x)]===id)
 let preferred=pool.filter(m=>![4,6,7].includes(m.b))
 if(preferred.length)pool=preferred
 if(!pool.length)continue
 let m=pool[roll(pool.length)]
 m.region=id;m.h+=3;m.cap=m.h;m.charge=.55
 }
}

function hiddenRooms(q,occupied){
 let roll=randomFor(690),reserved=new Set(),list=[],spots=q.slice()
 for(let i=spots.length-1;i>0;i--){let j=roll(i+1);[spots[i],spots[j]]=[spots[j],spots[i]]}
 for(let p of spots.concat(spots.map(p=>-p))){
 let compact=p<0;p=abs(p)
 if(occupied.has(p)||+nav.rise[p]||nav.bars[p]||nav.chests.concat(nav.locks).some(o=>floor(o.x)+floor(o.y)*W===p))continue
 let u=p%W,v=floor(p/W)
 if(list.some(o=>hypot(u+.5-o.x,v+.5-o.y)<(compact?6:13)))continue
 for(let d of [1,-1,W,-W]){
 let cross=abs(d)===1?W:1,door=p+d,center=p+d*3
 if(map[floor(door/W)]?.[door%W]!=='#'||u<5||u>=W-5||v<5||v>=H-5)continue
 let cells=[door]
 for(let a=-1;a<=(compact?0:1);a++)for(let b=-1;b<=1;b++)cells.push(center+a*d+b*cross)
 if(cells.some(i=>[i,i-1,i+1,i-W,i+W].some(j=>j!==p&&(reserved.has(j)||map[floor(j/W)][j%W]!== '#'))))continue
 for(let i of cells)reserved.add(i)
 list.push({x:u+.5,y:v+.5,door,center,cross,cells,open:false})
 break
 }
 if(list.length===3)break
 }
 nav.hidden=list
}
function carveSecret(o){
 for(let i of o.cells){
 let v=floor(i/W),u=i%W
 map[v]=map[v].slice(0,u)+'.'+map[v].slice(u+1)
 }
 o.open=true
}
function terraces(occupied){
 let start=floor(y)*W+floor(x),q=[start],D=new Int16Array(W*H).fill(-1),roll=randomFor(901)
 D[start]=0
 for(let p of q)for(let v of [p-1,p+1,p-W,p+W])if(D[v]<0&&map[floor(v/W)][v%W]==='.'){D[v]=D[p]+1;q.push(v)}
 let end=D[floor(gate.y)*W+floor(gate.x)],cuts=[],rise=new Uint8Array(W*H)
 nav.locks=[];nav.bars={}
 for(let i=0;i<2;i++){
 let best=Infinity,bound,doors
 for(let j=floor(end*(.27+i*.35));j<=floor(end*(.44+i*.35));j++){
 let line=new Set(q.filter(p=>D[p]===j))
 for(let p of line)if(occupied.has(p))for(let v of [p-1,p+1,p-W,p+W])if(D[v]>D[p])line.add(v)
 let cells=[...line].filter(p=>!occupied.has(p))
 let score=cells.length+roll(4)+[...line].filter(p=>occupied.has(p)).length*5
 if(score<best){best=score;bound=j;doors=cells}
 }
 let choices=q.filter(p=>D[p]>= (i?cuts[0]+5:9)&&D[p]<bound-5&&!occupied.has(p))
 let pos=choices[roll(choices.length)]
 nav.locks.push({x:pos%W+.5,y:floor(pos/W)+.5,k:'sunkey',item:true,id:i,open:false,doors})
 for(let p of doors)nav.bars[p]=i+1
 cuts.push(bound)
 for(let p of q)rise[p]=max(rise[p],min(6,max(0,D[p]-bound+8),max(0,bound+9-D[p])))
 }
 let choose=randomFor(6614)
 nav.chests=lands.map((_,id)=>{
 let pool=q.filter(p=>!occupied.has(p)&&!nav.bars[p]&&!rise[p]&&D[p]>5&&+nav.terrain[floor(p/W)][p%W]===id&&!nav.locks.some(k=>floor(k.x)+W*floor(k.y)===p))
 let early=pool.filter(p=>D[p]<cuts[0]-2)
 if(early.length)pool=early
 let p=pool[choose(pool.length)]
 return {x:p%W+.5,y:floor(p/W)+.5,k:'coffer',item:true,id,open:false}
 })
 for(let o of nav.art98?.zones||[]){
 for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
 let p=(o.y+j)*W+o.x+i
 let height=4-(o.kind%2?max(abs(i),abs(j)):abs(i)+abs(j))
 if(D[p]>=0)rise[p]=max(rise[p],height)
 }
 }
 nav.rise=Array.from(rise).join('')
 hiddenRooms(q,occupied)
}
