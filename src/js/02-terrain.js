function randomFor(salt){
 let state=(run^Math.imul(n+1,0x9e3779b1)^salt)>>>0
 return limit=>{
 state=(state+0x6d2b79f5)>>>0
 let z=Math.imul(state^(state>>>15),state|1)
 z^=z+Math.imul(z^(z>>>7),z|61)
 return floor(((z^(z>>>14))>>>0)/4294967296*limit)
 }}
const lands=['Moonwood','Crystal Deeps','Ember Crags','Vaults of Night']
const landInk=['#225740','#34488b','#874833','#594269']
function landGrid(){
 let roll=randomFor(6561),types=[0,1,2,3],s=roll(80)
 for(let j=3;j;j--){let k=roll(j+1);[types[j],types[k]]=[types[k],types[j]]}
 let cut=39+roll(15),ridge=28+roll(11)
 return Array.from({length:H},(_,j)=>{
 let row=''
 for(let i=0;i<W;i++){
 let u=i+6*Math.sin(j*.16+s)+2*Math.sin(i*.36+j*.45+s)
 let v=j+5*Math.cos(i*.15+s)+2*Math.sin(j*.34-i*.31+s)
 row+=types[(u>cut?1:0)+(v>ridge?2:0)]
 }
 return row})
}
const places98=['Root Sanctuary','Willow Maze','Prism Choir','Echo Grotto','Sun Kiln','Basalt Steps','Night Cloister','Sevenfold Crypt']
const hues98=['#6dffbe','#96dcff','#ff9948','#efaaff']
function sanctums98(grid,rooms,entry,terrain,cx,cy){
 let roll=randomFor(98001),zones=[],walls={}
 for(let id=0;id<4;id++){
 let pool=rooms.map(([x,y],k)=>({x,y,k,score:roll(100)+(max(abs(x-cx),abs(y-cy))>13?500:0)}))
 .filter(o=>o.k!==entry&&+terrain[o.y][o.x]===id&&max(abs(o.x-cx),abs(o.y-cy))>6).sort((a,b)=>b.score-a.score)
 for(let [j,o] of pool.slice(0,2).entries()){
 let kind=id*2+j,turn=roll(4)
 zones.push({x:o.x,y:o.y,kind})
 for(let i=-5;i<=5;i++)for(let l=-5;l<=5;l++){
 let a=i,b=l
 for(let h=0;h<turn;h++)[a,b]=[-b,a]
 let u=abs(a),v=abs(b),r=u*u+v*v
 let block=[
 (r>=8&&r<=13&&u*v>=4),
 (a===-3&&b<3)||(a===3&&b>-3)||(v===2&&u<=1),
 (u===3&&v===2)||(u===2&&v===3)||u===4&&v===4,
 (u===2&&b<2)||(v===3&&a>-2&&a<4),
 max(u,v)===3&&u+v>4,
 u===3&&v!==2||u===1&&v===3,
 u===3&&v%2===1||v===3&&u%2===1,
 v===3&&u<=3||u===3&&v===1
 ][kind]
 let X=o.x+i,Y=o.y+l
 if(max(u,v)===5||u*v===0||r<=4)block=false
 grid[Y][X]=block?'#':'.'
 if(block)walls[Y*W+X]=id
 }
 }
 }
 return {zones,walls}
}
function district98(){
 return nav?.art98?.zones.find(o=>max(abs(x-o.x-.5),abs(y-o.y-.5))<=5.5)
}
const houseNames104=['Reed Hospice','Cedar Library','Glass Chapel','Star Scriptorium','Cinder Lodge','Brass Chapterhouse','Night Archive','Violet Basilica']
function houses104(grid,rooms,entry,terrain,cx,cy,art){
 let roll=randomFor(104),list=[],cells={},pool=rooms.filter(([i,j],k)=>k!==entry&&max(abs(i-cx),abs(j-cy))>14&&!art.zones.some(o=>o.x===i&&o.y===j))
 for(let k=0;k<8&&pool.length;k++){
 let id=k>>1,p=pool.filter(([i,j])=>+terrain[j][i]===id)
 if(!p.length)p=pool
 let room=p[roll(p.length)],[x,y]=room,turn=roll(2)
 pool.splice(pool.indexOf(room),1)
 list.push({x,y,k,id})
 for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){
 let u=abs(i),v=abs(j),r=max(u,v),a=turn?v:u,b=turn?u:v
 let block=r===4&&u*v!==0
 if(r<4&&a*b)block=[a===2&&b!==1,b===2&&a!==2,a===2&&b===2,a===1&&b!==2,a===2&&b===1,b===1&&a!==1,a===2&&b!==2,a===1&&b===2][k]
 if(r<=4)cells[(y+j)*W+x+i]=k+1
 grid[y+j][x+i]=block?'#':'.'
 }
 }
 let courts={}
 for(let o of list){
 let best=0
 for(let [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){
 for(let r=6;r<=9;r++){
 let i=o.x+r*u,j=o.y+r*v
 if(i<3||j<3||i>=W-3||j>=H-3||rooms.some(([a,b])=>abs(i-a)<=5+2*abs(v)&&abs(j-b)<=5+2*abs(u)))break
 if(r>best){best=r;o.front={u,v,r}}
 }
 }
 if(!best)continue
 let {u,v}=o.front
 for(let r=5;r<=best;r++)for(let w=-2;w<=2;w++){
 let i=o.x+r*u+w*v,j=o.y+r*v+w*u
 grid[j][i]='.'
 courts[j*W+i]={id:o.id,w,r}
 }
 }
 return {list,cells,courts}

}
