// Break up the lattice of rooms: winding caves, ragged edges and rock in the open ground.
// Landmarks and the starting room are left exactly as they were built.
function wilds(grid,landmarks,courts){
 let roll=randomFor(13801),keep=new Set(Object.keys(courts).map(Number))
 for(let [list,r] of landmarks)for(let o of list)
 for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++)keep.add((o.y+j)*W+o.x+i)
 const inside=(i,j)=>i>1&&j>1&&i<W-2&&j<H-2
 const dig=(i,j)=>{if(inside(i,j)&&!keep.has(j*W+i))grid[j][i]='.'}
 const ground=()=>{for(let t=0;t<400;t++){let i=2+roll(W-4),j=2+roll(H-4);if(grid[j][i]==='.'&&!keep.has(j*W+i))return [i,j]}}
 const dirs=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]]
 for(let k=0;k<30;k++){
 let start=ground();if(!start)break
 let [i,j]=start,d=roll(8),length=7+roll(20),wide=roll(7)===0
 for(let step=0;step<length;step++){
 if(roll(3)===0)d=(d+(roll(2)?1:7))%8
 let [u,v]=dirs[d]
 i+=u;j+=v
 if(!inside(i,j))break
 dig(i,j);dig(i-u,j)
 if(wide){dig(i+1,j);dig(i,j+1)}
 }
 }
 // One smoothing pass rounds off rock that is mostly surrounded by open ground.
 let soften=[]
 for(let j=2;j<H-2;j++)for(let i=2;i<W-2;i++)
 if(grid[j][i]==='#'&&dirs.filter(([u,v])=>grid[j+v][i+u]==='.').length>=6)soften.push([i,j])
 for(let [i,j] of soften)dig(i,j)
 // Rock clusters stand only where every surrounding tile is open, so no route can be closed.
 const block=(a,b)=>Array.from({length:a*b},(_,i)=>[i%a,floor(i/a)])
 const shapes=[block(1,1),block(2,2),block(3,2),block(2,3),block(3,3),block(4,1),block(1,4),[[0,0],[1,0],[2,0],[0,1],[0,2]],[[1,0],[0,1],[1,1],[2,1],[1,2]]]
 for(let k=0,made=0;k<1500&&made<60;k++){
 let spot=ground();if(!spot)break
 let cells=shapes[roll(shapes.length)].map(([u,v])=>[spot[0]+u,spot[1]+v])
 let clearAround=cells.every(([i,j])=>inside(i,j)&&!keep.has(j*W+i)&&[[0,0],...dirs].every(([u,v])=>grid[j+v]?.[i+u]==='.'))
 if(!clearAround)continue
 for(let [i,j] of cells)grid[j][i]='#'
 made++
 }
}
