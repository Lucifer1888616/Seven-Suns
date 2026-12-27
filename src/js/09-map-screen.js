function chart(big){
 let z=big?min(15,floor(285/H)):duel?5:3,U=big?floor((640-W*z)/2):floor(584-W*z/2),V=big?41:38
 if(!big&&!duel){g.save();g.beginPath();g.rect(534,37,101,81);g.clip();rect(534,37,101,81,ink);U=584-x*z;V=77-y*z}
 if(big){rect(0,0,640,360,'#090612ed');label(names[n].toUpperCase()+'    /    '+mobs.length+' LEFT    /    '+run.toString(16).toUpperCase().padStart(8,'0'),320,25,13,colors[n])}
 rect(U-2,V-2,W*z+4,H*z+4,gold);rect(U,V,W*z,H*z,ink)
 map.forEach((r,j)=>[...r].forEach((v,i)=>{if(v=='#'||nav?.terrain)rect(U+i*z,V+j*z,Math.ceil(z),Math.ceil(z),v=='#'?(nav?.terrain?'#161223':'#524761'):nav.houses?.cells[j*W+i]?"#b28a52":landInk[+nav.terrain[j][i]])}))
 if(nav&&!duel){
 nav.rooms.forEach(([i,j],id)=>{if(nav.seen[id])rect(U+(i-3)*z,V+(j-3)*z,7*z,7*z,'#27797266')})
 if(big&&nav.rise)for(let o of grow().fords){
 let X=U+(o.cx+.5)*z,Y=V+(o.cy+.5)*z,u=o.flip?0:z*1.8,v=o.flip?z*1.8:0
 stroke(X-u,Y-v,X+u,Y+v,hues98[o.id],2)
 stroke(X-v,Y-u,X+v,Y+u,gold,1)
 }
 if(big)for(let o of nav.art98?.zones||[]){
 let c=hues98[floor(o.kind/2)]
 let px=U+(o.x-5)*z,py=V+(o.y-5)*z
 circle(px,py,10,ink);circle(px,py,10,c,false)
 g.drawImage(I.crowns107,o.kind*192,0,192,192,px-10,py-10,20,20)
 g.strokeStyle=c;g.lineWidth=1;g.strokeRect(U+(o.x-5)*z,V+(o.y-5)*z,z*11,z*11)
 }
 for(let p in nav.trail)rect(U+p%W*z,V+floor(p/W)*z,z,z,'#45958c')
 }
 for(let m of mobs)if(m.region!==undefined){
 let o=m.rite,c=jewelTones[m.region]
 circle(U+z*m.x,V+z*m.y,big?6:4,c,false)
 if(o)for(let j=o.y-3.5;j<o.y+3.5;j+=.25)for(let i=o.x-3.5;i<o.x+3.5;i+=.25)if(!wall(i,j)&&edge79(o,i,j)<=0)rect(U+i*z,V+j*z,1,1,c)
 }
 if(duel&&mobs.length&&boss?.seal){
 for(let j=1;j<H-1;j+=.25)for(let i=1;i<W-1;i+=.25)
 if(map[floor(j)][floor(i)]!='#'&&marked(boss.seal,i+.125,j+.125))rect(U+i*z,V+j*z,Math.ceil(z/4),Math.ceil(z/4),'#a63445')
 }
 threads((u,v,b)=>circle(U+z*u,V+z*v,big?1.45:.72,b?white:"#ff794e"))
 if(big||seeing||nav?.target||seek)for(let i of route())circle(U+(i%W+.5)*z,V+(floor(i/W)+.5)*z,big?1.6:.8,gold)
 for(let o of items)if(o.k!='torch')circle(U+z*o.x,V+z*o.y,o.k=='cage'?big?4:2:o.k=='lotus'?big?4:2:big?2:1,o.k=='cage'?'#52f6ff':o.k=='lotus'?'#ff65db':o.k=='gem'?'#78ccff':duel&&o.k=='flask'?'#ff7781':gold)
 for(let o of (practice&&keeperDrill?mobs:[gate,...mobs]))circle(U+z*o.x,V+z*o.y,big?3:1.65,o===gate?jade:'#ff5b4a')
 if(nav&&!duel){
 for(let o of nav.hidden||[])if(o.open||dist(o)<4&&clear(o)){
 let u=U+(o.door%W+.5)*z,v=V+(floor(o.door/W)+.5)*z
 circle(u,v,big?6:3,jade,false);circle(u,v,big?2:1,gold)
 }
 for(let o of nav.chests||[])if(!o.open){
 let u=U+o.x*z,v=V+o.y*z,r=big?5:3
 rect(u-r,v-r,2*r,2*r,ink);rect(u-r+1,v-r+1,2*r-2,2*r-2,jewelTones[o.id]);rect(u-1,v-1,2,3,ink)
 }
 for(let key of nav.locks||[])if(!key.open){
 let c=lockColors[key.id]
 for(let p of key.doors)rect(U+p%W*z,V+floor(p/W)*z,z,z,c)
 drawKey(U+key.x*z,V+key.y*z,big?18:10,key.id)
 }
 for(let p of nav.pins){let u=U+p.x*z,v=V+p.y*z;circle(u,v,big?5:3,'#ddadff');circle(u,v,big?2:1,ink)}
 for(let m of mobs)if(m.crown){
 let u=U+z*m.x,v=V+z*m.y
 circle(u,v,big?7:3,gems[m.crown],false)
 if(big)label(m.crown,u,v-8,10,gems[m.crown])
 }
 if(nav.hall){
 let h=nav.hall,u=U+h.x*z,v=V+h.y*z
 circle(u,v,big?10:5,h.claimed?jade:gold,false)
 if(big)label(h.claimed?'✓':'9',u,v+4,12,h.claimed?jade:gold)
 }
 if(big){
 mapTools(z,U,V)
 if(nav.target?.key){let t=nav.target,u=U+t.x*z,v=V+t.y*z;circle(u,v,10,gold,false);circle(u,v,8,white,false)}
 label((nav.target?.pair||nav.target?.crown||!nav.target)&&nav.notice||'C Crowns   N Rooms   6 Life   7 Mana   8 Ankh'+(nav.hall?'   9 '+greatHalls[n]:''),320,338,11,jade)
 }
 else for(let p of nav.sites)circle(U+p.x*z,V+p.y*z,3,p.active?jade:white,false)
 }
 if(seeing)for(let o of shots)for(let i=0;i<12;i++){
 let u=o.x+o.u*i*.23,v=o.y+o.v*i*.23;if(wall(u,v))break
 circle(U+z*u,V+z*v,i?1:2,jade)}
 for(let m of mobs)if(m.omen){
 let o=m.omen,c=dist(o)<omenRadius?'#ee8cff':jade
 circle(U+z*o.x,V+z*o.y,z*omenRadius,c+'55')
 circle(U+z*o.x,V+z*o.y,z*omenRadius,c,false)
 }
 circle(U+z*x,V+z*y,big?4:2,white);circle(U+z*x+cos(a)*(big?7:4),V+z*y+sin(a)*(big?7:4),1.5,white)
 if(big){
 if(duel&&boss?.courtName){
 label(courts[n].toUpperCase(),320,288,15,colors[n])
 label(footwork[n],320,308,12,white)
 for(let o of items)if(o.k==='flask'||o.k==='gem'){
 let left=o.x<9,c=o.k==='gem'?'#78ccff':'#ff7781',v=V+o.y*z
 circle(U+o.x*z,v,6,c,false)
 label(o.k==='gem'?'+15 MANA':'+40 LIFE',left?107:533,v+4,13,c)
 }
 }
 if(nav?.hidden){rect(524,315,108,22,'#234542');label('R   ROUTES',578,330,12,jade)}
 if(nav?.terrain)lands.forEach((name,i)=>label(name.toUpperCase(),134+i*124,323,11,['#62dd93','#91adff','#ff9664','#dc98ff'][i]))
 let flower=items.some(o=>o.k=='lotus')
 label('TAB close   '+(flower?'G Lotus   ':'')+(items.some(o=>o.k=='cage')?'I Ibis   ':'')+' /   Trail to '+(nav?.target?(nav.target.title?.toUpperCase()||(nav.target.site===undefined?'PIN':shrineNames[nav.target.site])):seek==='ibis'?'IBIS':seek&&flower?'LOTUS':mobs.length?'ENEMY':'GATE')+'   /   '+timeText(),320,354,11,seek==='ibis'?jade:gold)
 }
 else{if(!duel)g.restore();rect(534,120,101,22,ink);rect(537,136,95*focus,3,jade);label('TAB MAP   SHIFT',584,132,10,jade)}
}

