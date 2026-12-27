// ---- enemies
const strains=['','Volatile','Brood','Rift','Frenzied','Scatter','Ironbound','Spawnling']
// Every foe is sturdier than before, and about half carry a strain. Later heavens show more kinds.
function temper(){
 let roll=randomFor(13802),toughness=[1.6,2.3,3][rank]
 for(let [i,m] of mobs.entries()){
 if(i&&!m.sentry&&!m.oath&&!m.crown&&m.region===undefined&&roll(100)<50){
 let kinds=m.b>=6?[1,2,3,6]:m.b===0||m.b===4?[1,2,3,4,6]:[1,2,3,4,5,6]
 kinds=kinds.slice(0,min(kinds.length,3+n))
 m.strain=kinds[roll(kinds.length)]
 }
 m.h=Math.round(m.h*toughness*(m.strain===6?1.4:1));m.cap=m.h
 }
}
function strainDeath(m){
 if(duel)return
 if(m.strain===1){
 for(let k=0;k<8;k++)shots.push({x:m.x,y:m.y,u:cos(k*pi/4)*.8,v:sin(k*pi/4)*.8,col:'#ff8a3a'})
 tone(90,45,.4,.12)
 }
 if(m.strain===2){
 for(let side of [-1,1]){
 let spot=[[side*.45,0],[0,side*.45],[0,0]].find(([u,v])=>roomForStep(m.x+u,m.y+v))||[0,0]
 let h=max(2,Math.round(m.cap/4))
 mobs.push({x:m.x+spot[0],y:m.y+spot[1],b:4,k:'a4',strain:7,h,cap:h,delay:1.1,hit:0,side,shield:0})
 total++
 }
 tone(300,700,.3)
 }
}
// A Rift foe steps through space when struck, to a tile it can still see you from.
function blink(m){
 if(m.blinked>clock)return
 let roll=randomFor(13803+floor(clock*60)+floor(m.x*7))
 for(let k=0;k<16;k++){
 let turn=roll(360)*pi/180,far=1.5+roll(20)/10,u=m.x+cos(turn)*far,v=m.y+sin(turn)*far
 if(!roomForStep(u,v)||hypot(u-x,v-y)<1.6||!clear({x:u,y:v}))continue
 m.x=u;m.y=v;m.blinked=clock+2.5;delete m.lock;tone(900,300,.18);return
 }
}
