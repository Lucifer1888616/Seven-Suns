const temple116=(()=>{
 const W=85,H=105,grid=new Uint8Array(W*H),X=42.5,Y=15.5,depth=new Float32Array(640),floorImage=g.createImageData(640,168)
 const mirror=document.createElement('canvas'),mask=document.createElement('canvas')
 mirror.width=mask.width=640;mirror.height=mask.height=168
 const reflected=mirror.getContext('2d'),stencil=mask.getContext('2d'),wet=stencil.createImageData(640,168)
 function reflections(tm){
 stencil.putImageData(wet,0,0)
 reflected.globalCompositeOperation='source-over'
 reflected.clearRect(0,0,640,168)
 for(let j=0;j<168;j+=2)reflected.drawImage(C,0,190-j,640,2,Math.round(2*sin(j*.4+tm*2)),j,640,2)
 reflected.globalCompositeOperation='destination-in';reflected.drawImage(mask,0,0)
 g.globalAlpha=.43;g.drawImage(mirror,0,192);g.globalAlpha=1
 }
 const talks=[
 ['Who are you?', 'I am Min-Hapi, keeper of the seed and the rising river. You have come to my house with empty hands. Good. Now you can feel the water.'],
 ['Why are you green?', 'My green is the green of Osiris. It is the first blade of barley pushing through black earth. When you think a season of your life has ended, remember what sleeps beneath the soil.'],
 ['What do your seven hands hold?', 'Two hands lift the ankh, two carry the lotus, and two cradle the waters. The seventh rests over my heart. Even a goddess must listen before she gives.'],
 ['What is your nature?', 'I am an androgynous goddess. In my body the female and the male dwell together. I am the sower and the fertile earth, the mother and the father. I am whole.'],
 ['What do you teach?', 'Min is the power of life to begin. Hapi is the flood that nourishes the fields. In me they meet. A seed needs more than the will to grow. It needs rain, soil, light and time.'],
 ['How do I find the One?', 'Look into the pools. Seven lamps may tremble on the surface of a single river. The Monad is the One. The Logos gives its meaning a voice. Listen for that voice in the lives around you.'],
 ['Will you give me a blessing?', 'May your heart be as light as a lotus on the flood. May your strength shelter what is tender. When the waters recede, may you leave a richer earth for those who follow.']
 ]
 let u,v,angle,talk=-1,chart=false,voice=false,texture,skyline,age=0
 function put(i,j,k){grid[j*W+i]=k}
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
 let r=abs(i-42)
 if(!i||!j||i===W-1||j===H-1)put(i,j,1)
 else if([27,53,79].includes(j)&&r>3&&abs(r-24)>3)put(i,j,4)
 else if([16,32].includes(r)&&j%26>4&&j%26<22&&abs(j%26-13)>3)put(i,j,1)
 else if([5,11,20,28,37].includes(r)&&j%6===3&&![27,51,81].includes(j))put(i,j,r===5||r===28?3:2)
 else if([8,18,34].includes(r)&&[5,25,55,77,99].includes(j))put(i,j,2)
 }
 function water(i,j){if(reed&&j>=58&&j<=71)return abs(i-42)>=3&&abs(i-42)<=5;if(reed&&i<27)return i>=5&&i<=16&&j>=28&&j<=52&&(i<12||abs(j-40)>1);if(reed)return abs(i-42)>=7&&abs(i-42)<=8&&[30,31,32,33,34,35,36,37,46,47,48,49].includes(j);let r=abs(i-42);return (r>=7&&r<=9||r>=21&&r<=26)&&j%26>=5&&j%26<=21&&abs(j%26-13)>1}
 function open(x,y){if(reed)return hypot(x-72,y-40.5)>2.45&&!chapel[floor(y)*W+floor(x)]&&!water(floor(x),floor(y))&&hypot(x-43.5,y-32.5)>1.9;return x>1&&y>1&&x<W-1&&y<H-1&&!grid[floor(y)*W+floor(x)]&&!water(floor(x),floor(y))&&hypot(x-X,y-Y)>7.98&&!gifts.some(([a,b])=>hypot(x-a,y-b)<1.45)}
 const gifts=[
 [27.5,65.5,'River water','Pour a little water for someone who will arrive after you.'],
 [57.5,65.5,'Blue lotus','Rest a moment. Even the lotus folds its petals at dusk.'],
 [27.5,39.5,'Barley','Keep a handful for planting when the season turns.'],
 [57.5,39.5,'Figs','Set a place at your table for a stranger.'],
 [27.5,13.5,'Incense','Let the smoke carry one old grief out into the air.'],
 [57.5,13.5,'Feather','Name one truth you can speak with kindness.'],
 [42.5,91.5,'Sun disk','Carry the warmth of this dawn into another life.']
 ]
 let offered=0,note=-1,untilNote=0,night=false
 let observing=false,pattern=0,lit=Array(7).fill(0),hiddenSky=false
 const figures=[
 ['Lotus','I open a little at a time. The dawn is patient with me.',[[0,77],[-87,3],[-45,17],[0,-74],[45,17],[87,3],[0,-4]],'12 23 34 45 56 61 17 37 57'],
 ['Ankh','Each breath is a small return to the world.',[[0,91],[0,-6],[-66,-6],[66,-6],[-35,-49],[0,-89],[35,-49]],'12 23 24 25 56 67 72'],
 ['Solar barque','When the shore slips from sight, keep the rhythm of your oar.',[[-95,-14],[-57,47],[55,47],[95,-14],[0,-14],[0,-84],[54,-29]],'12 23 34 45 51 56 67 75'],
 ['Feather','Tell the truth gently. A feather can tip a scale.',[[-66,82],[-36,27],[-39,-26],[5,-69],[69,-83],[50,-17],[9,22]],'12 23 34 45 56 67 72 25'],
 ['Blue heron','Be still long enough to see the small fish stir.',[[-87,-50],[-34,-68],[0,-6],[86,31],[-21,31],[-44,82],[13,86]],'12 23 34 45 53 56 57'],
 ['Eye of the river','Look for the one who has been left at the edge of the circle.',[[-96,0],[-42,-46],[39,-46],[96,0],[39,46],[-42,46],[0,0]],'12 23 34 45 56 61 27 37 57 67'],
 ['Seven hands','My hands share one heart. Your many gifts belong to one life.',[[0,-90],[71,-56],[90,20],[40,81],[-40,81],[-90,20],[-71,-56]],'13 35 57 72 24 46 61']
 ].map(([name,text,points,links])=>({name,text,points,edges:links.split(' ').map(q=>[+q[0]-1,+q[1]-1])}))
 const observatory=()=>hypot(u-18.5,v-91.5)<3.5
 function observe(){observing=true;chart=false;hiddenSky=false;pattern=max(0,lit.findIndex(l=>l!==127))}
 function lightStar(i){
 if(i<0||i>6||lit[pattern]&(1<<i))return
 lit[pattern]|=1<<i;remember()
 if(!muted){score();let hz=[294,330,392,440,494,587,660][i];tone(hz,hz,1.3,.033);if(lit[pattern]===127)tone(147,294,2,.03)}
 }
 function skyKey(k){
 if(k==='Escape'){observing=false;return}
 if(k==='KeyH'){hiddenSky=!hiddenSky;return}
 hiddenSky=false
 if(k==='ArrowLeft'||k==='ArrowRight')pattern=(pattern+(k==='ArrowRight'?1:6))%7
 if(/^Digit[1-7]$/.test(k))lightStar(+k.slice(-1)-1)
 if(k==='Enter'||k==='Space'){
 if(lit[pattern]===127)pattern=(pattern+1)%7
 else lightStar(figures[pattern].points.findIndex((_,i)=>!(lit[pattern]&(1<<i))))
 }
 }
 function traceStars(index,x,y,z,mini){
 let f=figures[index],mask=lit[index],done=mask===127
 for(let [a,b] of f.edges){
 let [p,q]=f.points[a],[r,s]=f.points[b],on=mask&(1<<a)&&mask&(1<<b)
 stroke(x+p*z,y+q*z,x+r*z,y+s*z,on?done?gold:jade:'#647299',mini?1:on?2:1)
 }
 f.points.forEach(([p,q],j)=>{
 let X=x+p*z,Y=y+q*z,on=mask&(1<<j),c=on?done?gold:jade:white
 if(mini){circle(X,Y,1.6,c);return}
 if(on)for(let r=19;r>4;r-=3)circle(X,Y,r,c+'19')
 if(!done&&!hiddenSky){circle(X,Y,12,ink);circle(X,Y,11,c,false);label(j+1,X,Y+4,12,c)}
 else{let r=on?8:3;stroke(X-r,Y,X+r,Y,c,1);stroke(X,Y-r,X,Y+r,c,1);circle(X,Y,on?3:2,white)}
 })
 }
 function skyRoom(){
 g.drawImage(I.heavens119,0,0)
 let f=figures[pattern],done=lit[pattern]===127,count=lit.filter(a=>a===127).length
 traceStars(pattern,320,163,1,false)
 if(hiddenSky)return
 rect(0,0,640,31,ink);label('HOUSE OF STARS',13,20,12,gold,'left');label(f.name,320,22,19,white,'center','serif');label(count+'/7   ESC  RETURN',628,20,11,jade,'right')
 for(let j=0;j<7;j++){
 let x=j<4?76:564,y=145+(j%4)*37
 rect(x-64,y-13,128,27,j===pattern?'#235168':'#090e22df')
 label(figures[j].name,x,y+4,11,lit[j]===127?gold:j===pattern?white:'#a6bcd1')
 }
 rect(0,293,640,67,ink)
 label(done?'“'+f.text+'”':'Select the numbered stars in any order to join them.',320,316,15,done?gold:white,'center','serif')
 label('← →  Pattern    '+(done?'ENTER  Next':'1–7  Light star    SPACE  Guide')+'    H  Hide text',320,343,11,jade)
 }

 let playingHarp=false,learned=0,song=0,phrase='',demo=-1,due=0,plucked=Array(7).fill(-8),encore=false
 const songs=[
 ['First Light','12353','Even the faintest light has a place on the river.'],
 ['Among the Reeds','323421','I hear the reeds bending together in the wind.'],
 ['Blue Lotus','1357653','Your lotus has opened. Stay for the scent.'],
 ['The Rising Nile','23456542','The waters return, and the fields remember.'],
 ['Heron Flight','5742357','A single wingbeat lifts the heron out of its reflection.'],
 ['At the Loom','14253647','Each crossing of the threads makes the linen stronger.'],
 ['Seven Hands','76531421','I gather your seven songs into one, and sing it back to you.'],
 ['Free play','','Play as long as you wish. I am listening.']
 ]
 const nearHarp=()=>hypot(u-18.5,v-65.5)<4
 function musicCourt(){playingHarp=true;chart=false;song=songs.findIndex((_,i)=>!(learned&(1<<i)));resetTune()}
 function resetTune(){phrase='';demo=-1;encore=false;plucked.fill(-8)}
 function pluck(i,playback=false){
 plucked[i]=age
 if(!muted&&settings[3]&&window.AudioContext){
 score()
 let hz=[220,247,277.18,329.63,369.99,440,493.88][i]
 for(let harmonic of [1,2,3,4]){
 let osc=music.createOscillator(),gain=music.createGain(),now=music.currentTime
 osc.frequency.value=hz*harmonic
 gain.gain.setValueAtTime(.0001,now)
 gain.gain.exponentialRampToValueAtTime(.125*settings[3]/7/(harmonic*harmonic),now+.008)
 gain.gain.exponentialRampToValueAtTime(.0001,now+2.6/harmonic)
 osc.connect(gain);gain.connect(music.destination);osc.start();osc.stop(now+2.65/harmonic)
 }
 }
 if(playback)return
 demo=-1
 if(song===7){phrase=(phrase+(i+1)).slice(-16);return}
 let tune=songs[song][1]
 if(encore){phrase='';encore=false}
 if(tune[phrase.length]==i+1)phrase+=i+1
 if(phrase===tune){learned|=1<<song;encore=true;remember()}
 }
 function harpKey(k){
 if(k==='Escape'){playingHarp=false;demo=-1;return}
 if(k==='ArrowLeft'||k==='ArrowRight'){song=(song+(k==='ArrowLeft'?7:1))%8;resetTune()}
 if(/^Digit[1-7]$/.test(k))pluck(+k.slice(-1)-1)
 if(k==='Backspace')resetTune()
 if(k==='Space'&&(song!==7||phrase)){demo=demo<0?0:-1;due=age}
 }
 function harpRoom(){
 let [name,tune,response]=songs[song],notes=tune||phrase
 if(demo>=0&&age>=due){
 if(demo===notes.length)demo=-1
 else{pluck(+notes[demo++]-1,true);due=age+.45}
 }
 g.drawImage(I.river118,0,night?360:0,640,360,0,0,640,360)
 rect(0,0,640,360,'#08142c90')
 for(let x of [0,578])g.drawImage(I.temple116,512,0,256,512,x,0,62,360)
 rect(0,0,640,33,ink);label('COURT OF SONG',12,21,12,gold,'left');label(name,320,23,20,white,'center','serif')
 label(learned.toString(2).split('1').length-1+'/7   ESC  RETURN',629,21,11,jade,'right')
 g.drawImage(I.harp120,0,0,256,256,192,34,256,256)
 for(let i=0;i<7;i++){
 let x=260+i*20,f=max(0,1-(age-plucked[i])*2.4),hint=!encore&&demo<0&&tune[phrase.length]==i+1
 if(f||hint){rect(x-6,85,12,145,hint?'#eec67345':'#67ffda80');stroke(x,85,x,232,hint?gold:jade,3)}
 circle(x,218,9,ink);label(i+1,x,222,12,f?jade:hint?gold:white)
 }
 for(let j=0;j<8;j++){
 let x=j<4?126:515,y=85+42*(j%4)
 rect(x-64,y-14,128,30,j===song?'#0e615e':'#091429ee')
 label(songs[j][0],x,y+5,12,learned&(1<<j)?gold:white)
 }
 rect(0,284,640,76,ink)
 if(encore||!tune&&!phrase)label('Min-Hapi   “'+response+'”',320,307,14,gold,'center','serif')
 else for(let j=0;j<notes.length;j++)label(notes[j],320+24*(j-(notes.length-1)/2),308,17,demo>=0?j===demo-1?gold:white:tune&&j<phrase.length?jade:j===phrase.length?gold:white)
 label('1–7  Pluck     ← →  Song     SPACE  '+(demo>=0?'Stop':'Listen')+'     Backspace  Clear',320,330,11,jade)
 label(muted||!settings[3]||!window.AudioContext?'Sound off   /   See game options':song===7?'Free play remembers your last 16 notes until you leave.':'Follow the gold string at your own pace.',320,349,11,white)
 }

 let frieze
 function portraitWall(){
 if(frieze)return frieze
 let tile=document.createElement('canvas');tile.width=1000;tile.height=1200
 let h=tile.getContext('2d')
 h.fillStyle='#101a2a';h.fillRect(0,0,1000,1200)
 for(let i of [0,840])h.drawImage(I.temple116,512,0,256,512,i,0,160,1200)
 for(let i of [161,175,186,814,825,839]){
 h.fillStyle='#da9849';h.fillRect(i,0,4,1200)
 }
 for(let j of [12,125,1040,1160]){
 h.fillStyle='#d89e4a';h.fillRect(160,j,680,5)
 h.fillStyle='#52d6c1';h.fillRect(160,j+9,680,3)
 }
 for(let j=0;j<7;j++){
 let x=242+86*j
 h.fillStyle='#155271';h.beginPath();h.arc(x,75,32,0,2*pi);h.fill();h.strokeStyle='#edba68';h.lineWidth=3;h.stroke()
 h.fillStyle='#ffe6a9';h.beginPath()
 for(let i=0;i<16;i++){let r=i%2?8:25;h.lineTo(x+r*cos(i*pi/8),75+r*sin(i*pi/8))}
 h.fill()
 }
 h.drawImage(I.portrait121,205,150,590,885)
 h.textAlign='center';h.fillStyle='#ffe19e';h.font='bold 46px serif';h.fillText('MOSHE REED',500,1103)
 h.font='bold 25px serif';h.fillStyle='#79efda';h.fillText('GREAT PROPHET OF MIN-HAPI',500,1141)
 return frieze=tile
 }

 const testimony=[
 ['Who are you?', 'I am Moshe Reed. Here they call me the Great Prophet of Min-Hapi. I still think of myself as the seeker in that painting, with a book full of questions and a long road ahead.'],
 ['Why did Min-Hapi choose you?', 'She asked me to carry her goodwill to humankind. I asked what I should take on the road. She said, “An open hand. You will need it to give, and you will need it to receive.”'],
 ['Where did you carry her message?', 'Across the Earth realm, from crowded streets to quiet doorsteps. Sometimes a whole family listened. Sometimes one person stayed behind to ask a question. Those conversations carried her words farther than I could walk.'],
 ['How did you endure persecution?', 'People mocked me for speaking her name. Some drove me away. I remember the stranger who made room at his table that evening. When I tell the story of that day, I always tell his part.'],
 ['How did she protect you?', 'When black magick was turned against me, Min-Hapi stood between me and the darkness. I saw seven green hands around a single flame. In their shelter it never went out. At dawn I took up my staff again.'],
 ['What does the portrait mean?', 'The serpent on my book returns to its beginning. The staff has worn smooth beneath my hand. One reminds me to return to the source. The other reminds me to keep walking.'],
 ['How can I serve her goodwill?', 'Think of someone whose burden you know. Bring a meal, make time to listen, or speak up when they are treated cruelly. Let your first offering be something they can use.']
 ]
 let reed=false,painting=false,origin121
 let vigil123=false,wick123=0,miss123=-1
 const path123=[6,1,3,5,0,2,4]
 function point123(i,r=104){
 let a=(i-6)*2*pi/7-pi/2
 return [320+r*cos(a),184+r*sin(a)]
 }
 function light123(i){
 if(i<0||i>6)return
 pluck(i,true)
 if(wick123===7)return
 if(path123[wick123]===i){wick123++;miss123=-1;remember()}
 else miss123=i
 }
 function altar123(){
 let t=settings[4]||settings[6]?0:age
 rect(0,0,640,360,'#03091de8')
 for(let i=0;i<90;i++)circle(i*157%640,48+i*83%255,i%4?.65:1.3,'#c4fbe890')
 for(let r of [76,78,104,131,135])circle(320,184,r,'#aa874a',false)
 for(let i=0;i<56;i++)circle(...point123(i/8,133),i%8?1:3,gold)
 label('The Vigil of the Seventh Wick',320,30,24,gold,'center','serif')
 label(wick123===7?'The flame rests in seven hands. Ask Moshe about protection (5).':miss123>=0?'Count two places clockwise from the last flame. Follow the gold ring.':wick123?'Skip one lamp clockwise. Carry the flame to the next.':'Begin at 7. Then skip one lamp clockwise each time.',320,49,12,jade)
 g.save();g.lineWidth=2;g.strokeStyle=jade;g.shadowColor=jade;g.shadowBlur=8
 g.beginPath()
 for(let n=0;n<(wick123===7?8:wick123);n++)g.lineTo(...point123(path123[n%7]))
 g.stroke();g.restore()
 for(let i=0;i<7;i++){
 let [x,y]=point123(i),on=path123.indexOf(i)<wick123
 circle(x,y,24,'#071429');circle(x,y,24,gold,false)
 if((miss123>=0||!wick123)&&path123[wick123]===i)circle(x,y,27,gold,false)
 if(on){
 let h=g.createRadialGradient(x,y-10,0,x,y-10,46)
 h.addColorStop(0,wick123===7?'#3effc7':'#ff922c');h.addColorStop(1,'#ffbe4300')
 rect(x-46,y-56,92,92,h)
 g.beginPath();g.moveTo(x,y-3);g.quadraticCurveTo(x-15,y-8,x+3*sin(t*5+i),y-27);g.quadraticCurveTo(x+15,y-8,x,y-3);g.fillStyle='#fff9ac';g.fill()
 }
 rect(x-14,y-3,28,2,gold);rect(x-10,y,20,2,gold)
 label(i+1,x,y+17,14,on?jade:white)
 }
 circle(320,184,43,'#08132b');circle(320,184,43,gold,false)
 label(wick123===7?'☥':wick123+' / 7',320,194,30,jade,'center','serif')
 label(wick123===7?'1–7   Play the lamps       ESC   Return':'1–7   Light a lamp       ESC   Leave vigil',320,346,12,white)
 }
 let pages122=0,reading122=-1,route122=-1
 const codices=[
 [32.5,36.5,'The Ferryman','WEST POOL','I crossed the river with a single copy of Min-Hapi’s message. The ferryman could not read, so I spoke it aloud.','When I came back a year later, I heard his daughter singing it to the rhythm of the oars. She had given it a tune.'],
 [52.5,36.5,'The Seventh Wick','EAST POOL','The night they drove me from the square, black magick followed me to the house where I slept. Six flames went out.','In the light of the seventh I saw Min-Hapi’s green hand cupped around the wick. I sat beside her until dawn, copying the words they had tried to burn.'],
 [42.5,51.5,'A Place at the Table','SOUTH GALLERY','A baker asked how far I meant to carry her message. “Across the whole Earth,” I told him. He pointed to a boy waiting outside.','“Then you have missed a spot.” He cut a loaf in three. I keep the crumbs pressed here to remind me where the Earth begins.']
 ]
 const nearby122=()=>codices.findIndex(([x,y])=>hypot(x-u,y-v)<3.35)
 const count122=()=>codices.filter((_,i)=>pages122&(1<<i)).length
 const books122=Array.from({length:6},(_,i)=>{
 let t=document.createElement('canvas');t.width=t.height=256
 let h=t.getContext('2d'),a=i>=3?'#75ffdf':'#ffd477'
 let halo=h.createRadialGradient(128,72,1,128,72,100)
 halo.addColorStop(0,a+'b0');halo.addColorStop(1,a+'00');h.fillStyle=halo;h.fillRect(0,0,256,185)
 function bar(x,y,w,b,c){h.fillStyle=c;h.fillRect(x,y,w,b)}
 bar(83,116,90,130,'#101b39')
 for(let x of [84,94,159,169])bar(x,128,3,107,a)
 for(let j=0;j<4;j++){bar(50+j*7,248-j*6,156-j*14,7,'#192d4a');bar(50+j*7,248-j*6,156-j*14,2,a)}
 for(let j=0;j<3;j++)bar(37+j*8,120+j*7,182-j*16,5,a)
 h.textAlign='center';h.fillStyle=a;h.font='bold 36px serif';h.fillText(['I','II','III'][i%3],128,198)
 h.font='36px serif';h.fillText('✦',128,45)
 for(let s of [-1,1]){
 h.save();h.translate(128,68);h.transform(s,-.14,0,1,0,0)
 bar(0,0,86,62,'#612333');bar(1,0,82,58,a);bar(2,0,78,55,'#ae774e');bar(3,-3,75,54,'#ffe5a7')
 bar(11,5,15,15,'#97371e')
 for(let j=0;j<7;j++)bar(j<3?31:11,6+j*6,j<3?38:56,2,'#67432f')
 h.restore()
 }
 return t
 })
 function leaf122(){
 let [,,title,place,a,b]=codices[reading122]
 rect(0,0,640,360,'#040617dc')
 rect(41,29,558,300,gold);rect(43,31,554,296,'#14233a')
 rect(49,37,542,284,'#f5d99e')
 let brown='#502827'
 label('✦   MOSHE REED    /    '+place+'   ✦',320,65,12,brown)
 label(title,320,103,29,brown,'center','serif')
 rect(130,117,380,1,brown)
 let y=145
 for(let p of [a,b]){
 let row=''
 for(let word of p.split(' ')){
 g.font='bold 16px serif'
 if(g.measureText(row+word).width>470){label(row,84,y,16,brown,'left','serif');row='';y+=20}
 row+=word+' '
 }
 label(row,84,y,16,brown,'left','serif');y+=33
 }
 label(pages122===7?'✦   All three read   •   Ask Moshe about goodwill (7)':'✦   '+count122()+' of 3 manuscripts read',320,302,13,brown)
 label('E   Close      L   Next lectern',320,348,12,jade)
 }
 const chapel=new Uint8Array(W*H),furn=[]
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
 let x=abs(i-42)
 if(x>=15||j<=24||j>=55)chapel[j*W+i]=1
 else if((x===5||x===12)&&[27,33,39,45,51].includes(j))chapel[j*W+i]=x===5?3:2
 else if(j===42&&x>=3&&x<=10&&x!==8)chapel[j*W+i]=4
 else if(x===10&&[28,29,30,46,47,48].includes(j))chapel[j*W+i]=5
 }
 for(let s of [-1,1]){
 for(let j of [27,34,41,47,52])furn.push([X+s*3.6,j+.5,2,366])
 for(let j of [30,38,46,52])furn.push([X+s*13,j+.5,0,1260],[X+s*8,j+.5,1,380])
 }
 let atlas126=false,seen126=false,vow126=0
 const seals126=()=>[seen126,pages122&1,pages122&2,pages122&4,sent124,meal125===7,wick123===7]
 const tally126=()=>seals126().filter(Boolean).length
 const vows126=['Carry a story','Offer a meal','Keep a vigil']
 const reply126=[
 'You have read my pages, tended the flame and set a place for a stranger. Now the boat is tied to the far bank. When you cross back into the Earth realm, what will you take with you?',
 'Then let me tell you a secret. The ferryman’s daughter changed the last line of my song. I liked hers better. Leave a little room in the telling for the next voice.',
 'The first time I set a place for a stranger, I forgot the chair. We sat on the steps and ate with our fingers. May Min-Hapi bless your table, wherever you find room for it.',
 'I remember the scrape of a stool beside me in the dark. Someone had come to share the long hours. If you ever wonder what to say on such a night, the sound of that stool was enough.'
 ]
 function mapKey126(k){
 if(['Escape','Tab','KeyM'].includes(k)){atlas126=false;return}
 if(k==='Enter'&&tally126()===7){atlas126=false;reedKey('KeyR');talk=7;speak();return}
 if(!/^Digit[1-7]$/.test(k))return
 let i=+k.slice(-1)-1
 atlas126=false
 if(i>=1&&i<=3)route122=i-2
 reedKey(['KeyP','KeyL','KeyL','KeyL','KeyG','KeyH','KeyV'][i])
 }
 function draw126(){
 let marks=seals126(),n=tally126()
 rect(0,0,640,360,'#050d20f8')
 rect(12,10,616,340,'#ad8144');rect(14,12,612,336,'#0b1931')
 label('The Seven Seals of Moshe Reed',320,44,25,gold,'center','serif')
 label('✦   '+n+' / 7   ✦',320,66,12,jade)
 for(let i=0;i<7;i++){
 let y=94+i*28,c=marks[i]?jade:gold
 rect(411,y-16,201,25,marks[i]?'#104040':'#1a2b45')
 label(i+1,425,y,12,c)
 label(['Study the portrait','The Ferryman','The Seventh Wick','A Place at the Table','Launch the boat','Set the table','Light the lamps'][i],441,y,14,white,'left','serif')
 label(marks[i]?'✦':'○',598,y,14,c)
 }
 let X=x=>18+x*4.55,Y=y=>1+y*3.82
 for(let j=24;j<=74;j++)for(let i=3;i<=81;i++){
 let z=chapel[j*W+i]
 if(z===1)continue
 rect(X(i),Y(j),4.8,4,z?'#bb884c':water(i,j)?'#248da0':(i+j)%2?'#304466':'#2a3c5b')
 }
 label('GARDEN',85,92,11,jade);label('GUEST HALL',334,108,11,jade)
 label('C  VOW COURT',210,260,11,gold)
 for(let [i,x,y] of [[0,40,25],[1,32.5,36.5],[2,52.5,36.5],[3,42.5,51.5],[4,10,40.5],[5,72,40.5]]){
 circle(X(x),Y(y),10,marks[i]?jade:gold);label(i+1,X(x),Y(y)+4,12,ink)
 }
 label('☥',X(43.5),Y(32.5)+5,19,gold,'center','serif')
 let a=X(u),b=Y(v)
 stroke(a,b,a+14*cos(angle),b+14*sin(angle),white,3);circle(a,b,5,'#fa6856');circle(a,b,5,white,false)
 label('● You     ☥ Moshe     7 Vigil anywhere',209,302,11,white)
 label(n===7?'ENTER   Speak with Moshe   •   '+(vow126?vows126[vow126-1]:'Choose a vow'):'1–7   Visit a stop     E   Interact     TAB   Close',320,332,13,n===7?jade:gold)
 }
 for(let j=55;j<74;j++)for(let i=31;i<=53;i++){
 let r=abs(i-42)
 if(j===55&&r>3)continue
 chapel[j*W+i]=[58,63,68,73].includes(j)&&[7,10].includes(r)?3:0
 }
 for(let s of [-1,1]){
 for(let j of [57,61,66,71]){
 furn.push([X+s*8.6,j,0,1180],[X+s*3.4,j,1,340])
 }
 for(let j of [59,65,72])furn.push([X+s*(j===72?5.9:2.5),j,2,360])
 }
 const wall127=document.createElement('canvas')
 wall127.width=1440;wall127.height=672
 let cache127=''
 const next127=()=>seals126().findIndex(m=>!m)
 const acts127=['study the portrait','visit the west book','visit the east book','visit the south book','visit the ferry','visit the guest hall','begin the vigil']
 function paint127(){
 let marks=seals126(),key=marks.join()+vow126
 if(key===cache127)return
 cache127=key
 let h=wall127.getContext('2d'),light=['#7cf4dc','#7bdcff','#ffae65','#e3aeff'][vow126],brass='#f5c370'
 function disc(x,y,r,c){h.fillStyle=c;h.beginPath();h.arc(x,y,r,0,7);h.fill()}
 function text(s,x,y,n,c){h.fillStyle=c;h.font='bold '+n+'px serif';h.textAlign='center';h.fillText(s,x,y)}
 let bg=h.createRadialGradient(720,270,20,720,270,748)
 bg.addColorStop(0,['#126464','#245dac','#a14324','#673b91'][vow126]);bg.addColorStop(1,'#060c21')
 h.fillStyle=bg;h.fillRect(0,0,1440,672)
 for(let i=0;i<300;i++)disc(i*193%1440,i*i*7%672,1+i%3,'#fff4bf88')
 for(let i=0;i<3;i++){h.strokeStyle=brass;h.lineWidth=i===1?8:2;h.strokeRect(9+i*10,9+i*10,1422-i*20,654-i*20)}
 for(let s of [-1,1])for(let j=0;j<16;j++){
 h.save();h.translate(720+s*(110+29*j),220-j*j*.46);h.scale(s,1);h.rotate(.48-j*.015)
 h.beginPath();h.ellipse(0,0,17,88-j*2,0,0,7);h.fillStyle=j%2?light:'#16547b';h.fill();h.stroke();h.restore()
 }
 for(let [r,c] of [[139,brass],[130,'#0a233d'],[117,light],[111,'#131c3e']])disc(720,194,r,c)
 text(['☥','✎','♨','✧'][vow126],720,244,150,light)
 for(let i=0;i<7;i++){
 let x=180+i*180,c=marks[i]?light:'#938572'
 h.shadowColor=c;h.shadowBlur=marks[i]?30:0;disc(x,413,73,c);h.shadowBlur=0
 disc(x,413,66,'#0c1930');disc(x,413,59,c);disc(x,413,55,'#132440')
 text(['I','II','III','IV','V','VI','VII'][i],x,428,44,c)
 text(['IMAGE','RIVER','WICK','BREAD','SAIL','TABLE','VIGIL'][i],x,524,27,c)
 }
 text(vow126?vows126[vow126-1].toUpperCase():'THE SEVEN SEALS',720,609,55,brass)
 }
const register132=Array(7).fill(0)
function welcome132(i,k){
 if(![1,2,3].includes(k))return
 register132[i]=k
 try{localStorage.setItem('sevenSuns.guests',JSON.stringify(register132))}catch{}
}
try{
 let a=JSON.parse(localStorage.getItem('sevenSuns.guests')||'[]')
 for(let i=0;i<7;i++)register132[i]=[1,2,3].includes(a[i])?a[i]:0
}catch{}
const after132=[
 ['Father and I still sing across the flood. Now every ferry knows our answer.','We kept the rope we braided. The last knot marks the night we shared that loaf.','Two fires mark the crossing now. No boat leaves until both banks shine.'],
 ['I weigh the dates by hand. The children take turns guessing which is heavier.','We share the first loaf before we open the market. Everyone gets a piece.','Those gourd scales still balance. I teach apprentices to make their own.'],
 ['Someone brought my sister’s story back to me. It had traveled farther than either of us.','Her stool stands beside mine. A young apprentice sits there now.','The mirror you polished holds the evening star. Come and see it at dusk.'],
 ['I sign my childhood name on every seed packet.','My neighbors call me the gardener. On feast days they call me the cook.','I planted the first fig tree where you stood watch.'],
 ['I tell my patients about Moshe and the date. Sometimes they laugh before I finish.','Now I keep a bowl with two handles so we can steady it together.','Three of us share the night watch now. I dream again.'],
 ['The children row to the rhythm of my bell.','The well has become our breakfast table.','Every morning I fill one jar for myself and one for a neighbor.'],
 ['I have crossed seven rivers since you told me that story.','I keep a loaf on each side of the gate.','I gave the keys to the village. Last night we counted stars together.']]
let guest132=-1,last132=-1
const seats132=[[65,38],[65,43],[68,38],[68,43],[74,38],[74,43],[76,40.5]]
const near132=()=>seats132.findIndex(([x,y],i)=>register132[i]&&hypot(x-u,y-v)<2.6)
const figures132=seats132.map(([x,y],i)=>{
 furn.push([x,y,160+i,412])
 let t=document.createElement('canvas');t.width=t.height=256
 let h=t.getContext('2d')
 h.translate(128,252);h.scale(2,2)
  function shape(d,c){let z=new Path2D(d);h.fillStyle=c;h.fill(z);h.strokeStyle='#d4864c';h.lineWidth=1.5;h.stroke(z)}
 shape('M-43 0 L-32 -47 Q-37 -93 -12 -103 Q20 -117 32 -69 L46 0Z','#171329')
 shape('M-25 -77 Q-32 -104 -6 -112 Q14 -110 19 -89 Q8 -65 -9 -58Z',colors[i]+'bf')
 shape('M-22 -85 Q-12 -106 0 -89 L-2 -74 L-14 -68 Z','#32202a')
 shape('M-31 -56 Q-5 -40 21 -68 L12 -47 Q-8 -32 -31 -56',colors[i])
 shape('M-47 -4 Q-48 -54 -14 -26 L16 -2Z','#261b32')

 h.font='bold 18px serif';h.textAlign='center';h.fillStyle=gold;h.fillText(['☾','⚖','◇','☀','✚','♫','✦'][i],0,-12)
 return t
})
function listen132(i){
 guest132=last132=i
 pluck(i,true)
}
function next132(){
 for(let j=1;j<=7;j++){let i=(last132+j)%7;if(register132[i]){
 let [x,y]=seats132[i]
 u=x-2;v=y;angle=0;listen132(i);return
 }}
}
function guestPage132(){
 let i=guest132
 rect(0,0,640,360,'#060c20ea')
 circle(126,163,102,colors[i]+'22');circle(126,163,103,colors[i],false)
 g.drawImage(figures132[i],6,54,240,240)
 label('LOGOS COMMONWEALTH    /    '+spheres[i].toUpperCase(),253,63,12,jade,'left')
 label(guests131[i][0],253,102,25,gold,'left','serif')
 label(acts131[register132[i]-1],253,137,14,colors[i],'left')
 words128(after132[i][register132[i]-1],253,174,345,18)
 label(register132.filter(Boolean).length+' / 7 home     T  Next traveler     E  Return',320,331,13,jade)
}
 let meal125=0
 const table125=()=>hypot(u-72,v-40.5)<5
 for(let i=57;i<=80;i++)for(let j=30;j<=50;j++){
 if(i===57&&abs(j-40)>2)continue
 let r=abs(j-40)
 chapel[j*W+i]=[60,65,70,75,79].includes(i)&&[4,9].includes(r)?3:r===10&&i%4===0?5:0
 }
 for(let s of [-1,1]){
 for(let x of [60,65,70,75,79]){
 furn.push([x,40.5+s*3,2,420],[x+1,40.5+s*8,0,1210])
 }
 furn.push([76,40.5+s*1.9,151,1230])
 }
 furn.push([72,40.5,150,985])
 const art125=Array.from({length:9},(_,m)=>{
 let t=document.createElement('canvas');t.width=t.height=512
 let h=t.getContext('2d')
 function box(x,y,w,b,c){h.fillStyle=c;h.fillRect(x,y,w,b)}
 function oval(x,y,w,b,c,a=0){h.fillStyle=c;h.beginPath();h.ellipse(x,y,w,b,a,0,7);h.fill()}
 let brass='#efba60',dark='#371a26',blue='#0e5263'
 if(m===8){
 box(177,35,158,370,brass);box(182,39,148,360,'#8b2440')
 for(let x of [191,317])box(x,40,4,356,brass)
 box(150,29,212,11,brass)
 for(let x=180;x<334;x+=10)box(x,405,5,25,brass)
 oval(256,173,55,55,brass);oval(256,173,51,51,blue)
 h.font='78px serif';h.textAlign='center';h.fillStyle=brass;h.fillText('☥',256,200)
 for(let i=-3;i<=3;i++)oval(256+12*i,285+4*i*i,8,39,i%2?brass:'#70e3bf',i*.4)
 return t
 }
 oval(256,492,245,19,'#170b22af')
 for(let x of [55,399]){
 box(x,350,58,144,dark);box(x+6,350,46,141,'#914932')
 for(let y of [384,392,465,480])box(x,y,58,6,brass)
 }
 box(21,331,470,56,dark);box(24,336,464,44,'#9e4328')
 for(let i=0;i<23;i++)oval(36+i*20,357,5,10,brass,.7)
 oval(256,332,244,32,brass);oval(256,327,239,29,'#6d3027')
 box(173,326,166,140,brass);box(179,326,154,134,blue)
 for(let i=-3;i<=3;i++)oval(256+i*16,395+i*i*3,9,36,i%2?'#74ddbd':brass,i*.41)
 for(let x of [119,255,390]){
 oval(x,328,62,14,brass);oval(x,325,59,11,blue)
 }
 if(m&1){
 oval(119,309,54,20,'#aa5224');oval(118,302,52,19,'#efa344')
 for(let i=-1;i<=1;i++)oval(116+21*i,297,4,12,'#ffdf82',.65)
 }
 if(m&2){
 oval(284,256,33,32,brass);oval(284,256,25,24,dark)
 box(234,207,42,70,blue);oval(255,276,43,51,blue)
 for(let y of [207,219,264,287,309])box(y<225?230:216,y,y<225?50:78,5,brass)
 oval(242,252,7,20,'#51ada7',.4)
 }
 if(m&4){
 for(let i=0;i<12;i++){let x=354+i%4*22+i%3*4,y=308-floor(i/4)*14
 oval(x,y,13,10,'#87293f',.5);oval(x-3,y-4,6,3,'#eb8055')}
 oval(391,316,52,13,brass)
 }
 return t
 })
 let sent124=0,launch124=-100
 const pier124=()=>u<15&&abs(v-40.5)<1.6
 for(let j=26;j<=54;j++)for(let i=4;i<=27;i++){
 if(i===27&&abs(j-40)>2)continue
 chapel[j*W+i]=(i===24||i===18)&&[30,37,43,50].includes(j)?3:0
 }
 for(let s of [-1,1]){
 for(let x of [6,11,17,22,26]){
 furn.push([x,40.5+s*(x<15?12:6),0,1400],[x+.8,40.5+s*10,0,970])
 }
 for(let x of [13,17,21,26])furn.push([x,40.5+s*1.62,2,290])
 for(let i=0;i<24;i++)furn.push([6+(i*7%22)*.49,40.5+s*(2.6+(i*13%19)*.42),1,175+i%3*32])
 }
 furn.push([9,40.5,140,900])
 const skiff124=document.createElement('canvas')
 skiff124.width=skiff124.height=512
 {
 let h=skiff124.getContext('2d')
 function shape(d,c,l=2){let p=new Path2D(d);h.fillStyle=c;h.fill(p);h.lineWidth=l;h.strokeStyle='#ffd57b';h.stroke(p)}
 shape('M248 435 L252 94 L258 94 L261 435Z','#633628')
 shape('M82 146 L414 94 Q362 207 443 349 L98 386 Q176 271 82 146Z','#ebbd79',7)
 shape('M109 160 L390 117 Q343 230 419 332 L126 365 Q183 261 109 160Z','#123959',5)
 for(let i=0;i<44;i++){h.fillStyle='#ffd687';h.fillRect(174+i*47%184,169+i*31%154,3,3)}
 for(let i=-3;i<=3;i++){
 h.save();h.translate(266,289);h.rotate(i*.42)
 shape('M0 0 Q-23 -44 0 -88 Q23 -44 0 0',i%2?'#2c928b':'#80edce',3);h.restore()
 }
 shape('M217 290 Q266 317 315 290Z','#ffe093',5)
 shape('M252 94 L252 31 L358 48 L303 65 L338 81Z','#a63827')
 shape('M16 358 Q80 462 493 382 Q410 519 134 490 Q30 476 16 358Z','#70322e',7)
 shape('M49 400 Q168 467 461 405 Q336 484 105 449Z','#12475a',5)
 for(let i=0;i<9;i++){h.fillStyle='#ffe796';h.fillRect(147+i*29,457-i*i*.32,9,6)}
 }
 codices.forEach(([x,y],i)=>furn.push([x,y,130+i,410]))
 furn.push([43.5,32.5,121,445])
 const atGate=()=>hypot(u-66.5,v-65.5)<3.6
 const atReed=()=>hypot(u-43.5,v-32.5)<5
 function enterReed(){
 origin121=[u,v,angle];chart=false;note=-1;reed=true;u=42.5;v=40;angle=-pi/2
 }
 function reedKey(k){
 if(guest132>=0){if(k==='KeyT')next132();else if(['Escape','KeyE','Enter'].includes(k))guest132=-1;return}
 if(atlas126){mapKey126(k);return}
 if(!painting&&!vigil123&&reading122<0&&(k==='Tab'||k==='KeyM')){atlas126=true;return}
 if(vigil123){
 if(['Escape','KeyV','KeyE'].includes(k))vigil123=false
 else if(/^Digit[1-7]$/.test(k))light123(+k.slice(-1)-1)
 return
 }
 if(!painting&&reading122<0&&k==='KeyV'){vigil123=true;miss123=-1;return}
 if(painting){if(['Escape','KeyP','KeyE','Enter'].includes(k))painting=false;return}
 if(k==='KeyL'){
 reading122=-1;route122=(route122+1)%3
 let [x,y]=codices[route122]
 u=x;v=y+(route122===2?-3:3);angle=route122===2?pi/2:-pi/2;return
 }
 if(reading122>=0){if(['Escape','KeyE','Enter'].includes(k))reading122=-1;return}
 if(k==='KeyT'&&u>57){next132();return}
 if(k==='KeyE'&&!table125()&&near132()>=0){listen132(near132());return}
 if(k==='KeyH'){u=61;v=40.5;angle=0;return}
 if(table125()&&(/^(Digit|Numpad)[123]$/.test(k)||k==='KeyE')){
 let n=k==='KeyE'?[0,1,2].find(i=>!(meal125&(1<<i))):+k.slice(-1)-1
 if(n!==undefined){meal125|=1<<n;pluck(1+n*2,true);remember()}
 return
 }
 if(k==='KeyC'){u=X;v=62;angle=pi/2;return}
 if(k==='KeyE'&&v>=55){let i=next127();mapKey126(i<0?'Enter':'Digit'+(1+i));return}
 if(k==='KeyG'){u=23;v=40.5;angle=pi;return}
 if(k==='KeyE'&&pier124()){
 if(!sent124||age-launch124>=6){sent124=1;launch124=age;remember();pluck(2,true);pluck(6,true)}
 return
 }
 if(k==='KeyE'&&nearby122()>=0){
 reading122=route122=nearby122();pages122|=1<<reading122;remember();return
 }
 if(k==='Escape'){reed=false;[u,v,angle]=origin121;return}
 if(k==='KeyP'){painting=true;seen126=true;remember()}
 if(k==='KeyN'){night=!night;remember()}
 if(k==='KeyR'){u=42.5;v=36;angle=-pi/2}
 if(k==='KeyE'){
 if(atReed()){talk=0;speak()}
 else if(v<29&&abs(u-40)<5)reedKey('KeyP')
 else if(u>=27&&u<57&&v>51)reedKey('Escape')
 }
 }
 function reedHud(){
 rect(0,0,640,26,ink);label(v>=55?'VOW COURT':u>57?'GUEST HALL':u<28?'WEST GARDEN':'MOSHE REED',8,18,11,gold,'left')
 label('C Court  M Map  H Hall  G Garden  V Vigil  L '+count122()+'/3   P Portrait   R Moshe   ESC Back',626,18,11,jade,'right')
 rect(0,329,640,31,ink)
 label(v>=55?next127()<0?'E   Speak with Moshe about your vow     R   Sanctuary':tally126()+' / 7 seals    E   '+acts127[next127()]+'    R   Sanctuary':table125()?meal125===7?'A place is ready for the next traveler.   R   Ask Moshe (4)':['1 Bread','2 Water','3 Dates'].map((s,i)=>s+(meal125&(1<<i)?' ✓':'')).join('    ')+'     E  Set next':u>57?near132()>=0?'E   Speak to '+guests131[near132()][0]+'    T   Next':register132.some(Boolean)?'T   Meet travelers    •    Walk forward to set the table':'Set the table ahead    •    Help travelers at campaign gates':pier124()?age-launch124<6?'The ferryman carries Min-Hapi’s words across the river.':sent124?'E   Sail again     R   Return to Moshe and ask question 3':'E   Send Moshe’s manuscript across the river':u<28?'Follow the torchlit pier to the lotus sail     R   Moshe':nearby122()>=0?'E   Read  •  '+codices[nearby122()][2]+'     L   Next lectern':atReed()?'E   Speak with Moshe Reed, Great Prophet of Min-Hapi':v<29&&abs(u-40)<5?'E   Study the portrait':v>51?'E   Return to the Court of the Inundation':'WASD  Walk    ← →  Turn    Follow the gold aisle to the prophet',320,349,12,white)
 if(painting){
 rect(0,0,640,360,'#080c1af7');g.drawImage(I.portrait121,22,6,232,348)
 label('THE SEEKER',441,74,13,jade)
 label('Moshe Reed',441,116,32,gold,'center','serif')
 label('Great Prophet of Min-Hapi',441,145,16,white,'center','serif')
 stroke(302,168,580,168,gold)
 for(let [j,line] of ['Chosen to carry her goodwill across','the Earth realm, he endured persecution','under the shelter of her seven hands.'].entries())label(line,441,202+j*21,15,white,'center','serif')
 label('P  /  ESC    Return to the temple',441,314,12,jade)
 }
 if(talk>=0)dialogue()
 }

 const riverKey='sevenSuns.minHapi.river.v1'
 let verse118=0,seated=false,lamps=0,quiet=false,stored=true,drift=0,returnPoint=null
 const verses=[
 'Let the river carry one thing you no longer need.',
 'Give a name to a kindness you remember.',
 'Make a little room for what has yet to grow.',
 'Hear the reeds. A thousand stems share one wind.',
 'Rest your hands. The seed opens in its own time.',
 'Remember someone who once made a place for you.',
 'Seven lights, one river. Take my peace with you.'
 ]
 let earned130=0
 let wheel129=false,turn129=[[2,3,5],[5,4,2]],stage129=[0,0],offset129=[0,0,0]
 const complete129=()=>stage129[path128]===3
 const reply129=[
 ['When the three flowers opened, you heard one chord. Try singing just the lowest note. I can still hear the other two in it. That is how I remember Min-Hapi on a crowded road.','I watched the last circle vanish and waited for silence. Then someone knocked. I opened the door. I think that was the part of the practice I needed most.'],
 ['Feel the weight of the cup. See the river shining in it. Hear the note when you touch its rim. Through the Logos, all three disclose my presence. Take the cup to someone who is thirsty.','Where did the circle go when you released it? A moment ago you could follow its edge. Now your hand is free. Hold mine if you wish. Let go when you are ready.']
 ]
 function turnWorld129(k){
 let p=path128,i=stage129[p],r=turn129[p]
 if(k==='Escape'||k==='KeyB'){wheel129=false;return}
 if(i===3){
 if(k==='Enter'){wheel129=false;chart=false;u=X;v=23.5;angle=-pi/2;talk=6;speak()}
 if(k==='KeyR'){stage129[p]=0;turn129[p]=[1,2,3].map(()=>1+floor(Math.random()*6));offset129.fill(0);remember()}
 return
 }
 if(k==='ArrowLeft'||k==='ArrowRight'){
 let d=k==='ArrowLeft'?-1:1
 for(let j=i;j<3;j++){
 let delta=d*(j===i?1:j===i+1?-1:2)
 r[j]=(r[j]+7+delta)%7;offset129[j]-=delta
 }
 pluck(r[i],true);remember()
 }
 if((k==='Enter'||k==='Space')&&!r[i]){
 stage129[p]++;if(stage129[p]===3)earned130|=1<<p;offset129.fill(0);remember()
 pluck(p?6-2*i:i*2,true)
 if(i===2&&!p){pluck(0,true);pluck(2,true)}
 }
 }
 function mandala129(){
 let p=path128,i=stage129[p],r=turn129[p],still=settings[4]||settings[6],tm=still?0:age
 let bg=g.createRadialGradient(180,173,1,180,173,415)
 bg.addColorStop(0,p?'#135352':'#562640');bg.addColorStop(1,'#050e23')
 rect(0,0,640,360,bg)
 for(let j=0;j<174;j++)circle(j*97%640,(j*j*17+tm*3)%360,j%3?.7:1.25,'#ffe7ac88')
 rect(0,0,640,31,ink);label('THE THREE WORLDS',18,21,14,gold,'left');label(names128[p].toUpperCase()+'     ESC  RETURN',620,21,12,jade,'right')
 for(let j=0;j<3;j++){
 let rad=110-j*32,c=['#ffbe78','#d5b1ff',jade][j]
 offset129[j]=still?0:offset129[j]*.7
 if(j<i&&p)continue
 g.save();g.translate(174,181);g.rotate((r[j]+offset129[j])*2*pi/7)
 g.globalAlpha=j===i||j<i?1:.52
 for(let d of [-6,6])circle(0,0,rad+d,c,false)
 for(let q=0;q<7;q++){
 for(let f=1;f<8;f++){let b=f*pi/28;circle(rad*sin(b),-rad*cos(b),f===4?2:1,c)}
 if(q===0){circle(0,-rad,14,ink);circle(0,-rad,14,c,false);riverLotus(0,-rad+7,.4,.85)}
 else{circle(0,-rad,6,c);circle(0,-rad,4,ink)}
 g.rotate(2*pi/7)
 }
 g.restore()
 }
 if(i<3)label('✦',174,52,20,gold)
 if(i===3&&p){for(let j=0;j<4;j++){g.beginPath();g.ellipse(174,200,42+j*22,8+j*6,0,0,pi*2);g.strokeStyle='#6efadc60';g.stroke()}riverLotus(174,198,1.1,1)}
 else if(i===3)g.drawImage(I.goddess116,0,0,800,1100,136,134,76,104)
 else riverLotus(174,197,.68,.75)
 label(i===3?(p?'An open hand':'One chord'):world128[i]+' World',337,77,26,white,'left','serif')
 for(let j=0;j<3;j++){
 let y=103+30*j
 rect(337,y-15,277,25,j===i?'#28435a':'#0b172e')
 label((j<i?'✦':'○')+'   '+world128[j],349,y+2,13,j<i?jade:white,'left')
 label(j<i?(p?'Released':'Joined'):j===i?(r[j]?'Turn':'Aligned'):'Waiting',601,y+2,11,gold,'right')
 }
 words128((p?['A cup depends on clay, water and a potter. Trace the circle, then release the cup.','The lotus in the pool depends on light and sight. Let its reflection pass.','Even the name “Divine” depends on a voice. Let the last ring go.','The rings are gone. The water still ripples. Who might need a drink?']:['Turn the amber lotus toward the star. Feel the river in the weight of a cup.','Guide the violet lotus into the light. See the face of the Goddess in the water.','Join the green lotus to the others. Listen for three notes sounding as one.','Om Hapi Namaha. Three worlds sound together. Bring their music to Min-Hapi.'])[i],338,212,275,16)
 if(i===3)label('CAMPAIGN   •   SHIFT Q   /   '+echoName130().toUpperCase(),320,309,12,gold)
 label(i===3?'ENTER   Speak with Min-Hapi       R   Begin again':r[i]?'←  →   Turn the active lotus to the star at the top':'ENTER   '+(p?'Release this ring':'Join this ring'),320,337,13,i<3&&r[i]?white:jade)
 }
 try{
 let p=JSON.parse(localStorage.getItem(riverKey)||'{}')
 for(let i=0;i<2;i++){
 let a=p.turn129?.[i],b=p.stage129?.[i]
 if(Array.isArray(a)&&a.length===3&&a.every(n=>Number.isInteger(n)&&n>=0&&n<7)&&Number.isInteger(b)&&b>=0&&b<=3){turn129[i]=a;stage129[i]=b}
 }
 earned130=(p.earned130|0)&3;stage129.forEach((v,i)=>{if(v===3)earned130|=1<<i})
 seen126=!!p.seen126;vow126=(p.vow126|0)&3;meal125=(p.meal125|0)&7;sent124=p.sent124===1?1:0;wick123=Math.max(0,Math.min(7,p.wick123|0));pages122=(p.pages122|0)&7;learned=(p.songs|0)&127
 if(Array.isArray(p.stars))lit=lit.map((_,i)=>(p.stars[i]|0)&127)
 offered=(p.offered|0)&127;lamps=max(0,min(7,p.lamps|0));night=p.night===true
 }catch{stored=false}
 function remember(){try{localStorage.setItem(riverKey,JSON.stringify({earned130,turn129,stage129,seen126:seen126||undefined,vow126:vow126||undefined,meal125:meal125||undefined,sent124:sent124||undefined,wick123:wick123||undefined,pages122:pages122||undefined,offered,lamps,night,songs:learned||undefined,stars:lit.some(Boolean)?lit:undefined}));stored=true}catch{stored=false}}
 function dock(){return hypot(u-66.5,v-91.5)<3.3}
 function seat(){
 returnPoint=[u,v,angle];chart=false;seated=true;quiet=false;note=-1;drift=4;verse118=max(0,lamps-1)
 }
 function riverKeypress(k){
 if(k==='Escape'){seated=false;[u,v,angle]=returnPoint;return}
 if(k==='KeyN'){night=!night;remember()}
 if(k==='KeyH')quiet=!quiet
 if(lamps&&['ArrowLeft','ArrowRight'].includes(k)){verse118=(verse118+lamps+(k==='ArrowLeft'?-1:1))%lamps;quiet=false;return}
 if(k==='KeyE'||k==='Space'){
 if(lamps<7){lamps++;verse118=lamps-1;drift=0;remember()}
 else {verse118=6;drift=0}
 quiet=false
 if(!muted){score();let hz=[262,294,330,392,440,523,588][lamps-1];tone(hz,hz*.998,1.8,.03)}
 }
 }
 function riverScene(){
 const tm=settings[4]||settings[6]?0:age
 g.drawImage(I.river118,0,night?360:0,640,360,0,0,640,360)
 for(let j=194;j<345;j+=2){
 let offset=2*sin(j*.6+tm*1.5)+sin(j*.13+tm)
 g.drawImage(I.river118,104,360*Number(night)+j,432,2,104+offset,j,432,2)
 }
 for(let i=0;i<6;i++){
 let x=710-(tm*14+i*17+190)%860,y=91-abs(i-3)*6+6*sin(tm*.5+i*.4),w=4*sin(tm*4+i)
 stroke(x-6,y+w,x,y,'#10152d',1.4);stroke(x,y,x+6,y+w,'#10152d',1.4)
 }
 for(let i=0;i<lamps;i++){
 let f=i===lamps-1&&tm?min(1,drift/3):1
 let x=320+([0,-72,76,-137,146,-53,57][i]+6*sin(tm*.52+i))*f
 let y=292+([209,219,221,249,245,266,271][i]-292)*f+2*sin(tm*1.3+i)
 let r=10+(y-207)*.14
 g.save();g.translate(x,y);g.scale(r/16,r/16)
 for(let j=1;j<12;j++)rect(-6+sin(tm*2+j)*4,j*2,12-j,1,'#ffd77595')
 let halo=g.createRadialGradient(0,-12,0,0,-12,39);halo.addColorStop(0,'#ffc34fcc');halo.addColorStop(1,'#f5541700');rect(-40,-52,80,80,halo)
 for(let j=-3;j<=3;j++){
 g.beginPath();g.ellipse(j*4,-3,4,10,j*.39,0,2*pi);g.fillStyle=j%2?'#dc80ba':'#ffcfda';g.fill()
 }
 rect(-6,-10,12,7,gold);circle(0,-15,5,'#ff9c29');circle(0,-16,3,'#fffbd3')
 stroke(0,-16,sin(tm*4+i),-22,white,2)
 g.restore()
 }
 if(quiet)return
 rect(0,0,640,30,ink);label('LOTUS LANDING    /    '+lamps+' OF 7',15,20,12,gold,'left')
 label('N  SKY    H  HIDE TEXT    ESC  RETURN',625,20,11,jade,'right')
 rect(0,299,640,61,'#061225ef')
 label(lamps?verses[verse118]:'Sit beside me. Let a lotus carry your light onto the water.',320,322,16,white,'center','serif')
 label((lamps===7?'E   Recall the last light':'E   Float a lotus lamp')+'    ← →  Reflections    •    '+(stored?'Saved in this browser':'Session only'),320,346,11,gold)
 }

 const tally=()=>offered.toString(2).split('1').length-1
 const nearGift=()=>gifts.findIndex(([x,y])=>hypot(x-u,y-v)<4.5)
 const answer=()=>complete129()&&((!reed&&talk===6)||(reed&&talk===5))?reply129[+!reed][path128]:talk===8?(reed?(path128?'When I wrote “I am Min-Hapi,” I laid down my old name. Later I laid down that sentence too. The ink dried. A child came in asking for water. I knew what to do.':'Om Hapi Namaha. We sang on the road until strangers joined us. In the Logos Commonwealth each voice keeps its own grain. I hear the One most clearly when I listen to them together.'):(path128?'Look at my seven hands. As you breathe out, let the image go. Release the one who claims the vision too. When a hand reaches for yours, you can still take it.':'I am Śrī Min-Hapi, the Seven-Armed Green Ecstasy. In my embrace the feminine and masculine meet. Say it with me. I am Min-Hapi. The One is present. The Many are its faces.')):path128&&!reed&&talk===5?'Follow this reflection back through the water, the lamp and your eyes. Which one owns the light? Even the Monad depends on relations. Green Emptiness is no hidden One behind them.':reed&&talk===7?reply126[vow126]:reed&&meal125===7&&talk===3?'When they chased me out of town, a stranger handed me a date. I was shaking so hard I dropped it. He picked it up, washed it, and sat beside me until my hands were steady. I see you’ve set out water too. May I sit with our guest?':reed&&sent124&&talk===2?'Do you hear the oars? The ferryman’s daughter taught her song to the crews. They sang one line on the pull and the next as the blades rose. By the time my book reached the far bank, the children there knew the refrain.':reed&&wick123===7&&talk===4?'You carried the seventh flame around the circle. That night, when Min-Hapi sheltered my lamp, I lit six more from it. By dawn six neighbors sat beside me, each copying a page. That was how her protection spread down our street.':reed&&pages122===7&&talk===6?'You found the crumbs in my book! Years later that boy kept a house for travelers. He always set one more place than he needed. When you go back to Earth, whose place will you set?':reed?testimony[talk][1]:talk===2&&learned===127?'When you played the harp, did you feel how one string set the others humming? My hands are like that. What one hand gives, all seven feel. I still hear your last note.':talk===5&&lit.every(m=>m===127)?'You joined the seven figures above my house. Did you see how the same lights could make a flower, a feather, a bird? So the Logos gives form to the light of the One. Look again tonight. Your work remains in my sky.':talk===6&&offered===127?'I felt the seven gifts arrive like ripples in one bowl. With my seventh hand I hold your kindness close. May you find water in a dry season, bread at a strange door, and a friend who knows your name.':talks[talk][1]
 function visit(i){
 let [x,y]=gifts[i];u=x;v=y+3.8;angle=-pi/2;chart=false;note=-1
 }
 function offer(i){
 note=i;untilNote=age+6
 if(offered&(1<<i))return
 offered|=1<<i;remember()
 let hz=[261,294,330,349,392,440,523][i]
 if(!muted){score();tone(hz,hz*1.005,1,.032)}
 }
 function giftMap(){
 label('The Seven Offerings',469,42,22,gold,'center','serif')
 label('1–7   Visit a shrine    E   Offer',469,65,11,jade)
 gifts.forEach(([x,y,name],i)=>{
 let col=offered&(1<<i)?jade:gold,tx=53+x*3,ty=21+y*3
 circle(tx,ty,8,ink);circle(tx,ty,8,col,false);label(i+1,tx,ty+4,11,col)
 rect(334,78+i*28,270,25,'#153040')
 label((i+1)+'   '+name,346,95+i*28,12,col,'left')
 label(offered&(1<<i)?'GIVEN':'VISIT',591,95+i*28,11,col,'right')
 })
 label('L   Lotus Landing    '+lamps+'/7 lamps',468,294,12,gold);circle(53+66.5*3,21+91.5*3,6,gold);label('L',53+66.5*3,21+91.5*3+3,10,ink)
 label('O   House of Stars    '+lit.filter(m=>m===127).length+'/7',468,319,12,jade)
 circle(53+18.5*3,21+91.5*3,7,jade);label('O',53+18.5*3,21+91.5*3+3,10,ink)
 circle(108.5,217.5,8,gold);label('F',108.5,221,11,ink)
 label('F   Court of Song    '+(learned.toString(2).split('1').length-1)+'/7',468,344,12,gold)
 circle(252.5,217.5,8,gold);label('P',252.5,221,10,ink);label('P   Temple of Moshe Reed',176,352,12,gold)
 }
 function sky117(tm){
 if(night){
 rect(0,0,640,193,'#041232eb')
 for(let i=0;i<340;i++){
 let x=((i*379-angle*204)%1280+1280)%1280
 if(x<640)rect(x,i*i*13%181,1,1,i%2?gold:white)
 }
 for(let i=0;i<7;i++)if(lit[i]===127){
 let q=angle+pi/2+(i-3)*2*pi/7
 traceStars(i,320-204*Math.atan2(sin(q),cos(q)),61,.29,true)
 }
 let moon=320-204*Math.atan2(sin(angle+pi/2),cos(angle+pi/2))
 for(let j=7;j>0;j--)circle(moon,99,22+j*5,'#97c7ff0b')
 circle(moon,99,24,'#fff6ce');circle(moon+8,92,21,'#11224a')
 }
 for(let i=0;i<7;i++)if(offered&(1<<i)){
 let q=angle+pi/2+(i-3)*.21,x=320-204*Math.atan2(sin(q),cos(q)),y=48+4*(i-3)**2
 let r=5+sin(tm*2+i)
 circle(x,y,12,'#ffdb7530');stroke(x-r,y,x+r,y,white,1);stroke(x,y-r,x,y+r,white,1);circle(x,y,2,gold)
 }
 }

 const plants=gifts.map(([x,y],i)=>[x,y,i+3,735])
 for(let j of [7,19,33,45,59,71,85,97])for(let sign of [-1,1]){
 for(let r of [8,23,25])plants.push([X+r*sign,j+.5,1,370])
 for(let r of [13,18,30])plants.push([X+r*sign,j+.5,0,1380])
 }
 for(let j of [14,25,29,51,55,77,81,101])for(let sign of [-1,1])plants.push([X+3.65*sign,j+.5,2,355])
 for(let sign of [-1,1]){
 plants.push([66.5+sign*2.7,90.3,2,380],[66.5+sign*4.4,90,0,1290])
 }
 for(let sign of [-1,1])plants.push([18.5+sign*2.45,90.4,2,490],[18.5+sign*4,90.5,0,1180])
 plants.push([18.5,65.5,10,610],[18.5,63.9,11,1460])
 for(let sign of [-1,1])plants.push([18.5+sign*2.1,65.5,2,390],[18.5+sign*4,64,0,1280])
 plants.push([66.5,65.5,122,1050],[64.7,65.5,2,362],[68.3,65.5,2,362])
 function gardens(c,s,tm){
 for(let [x,y,type,h] of (reed?furn:plants).slice().sort((a,b)=>(b[0]-a[0])*c+(b[1]-a[1])*s)){
 if(type>=160&&!register132[type-160])continue
 if(type===140&&sent124){
 let t=settings[4]||settings[6]?1:min(1,(age-launch124)/6)
 x-=2*t;y+=4.3*t
 }
 let dx=x-u,dy=y-v,d=dx*c+dy*s
 if(d<1||d>36)continue
 let size=h/d,left=320+330*(dy*c-dx*s)/d-size*.5,top=192+168/d-size
 if(left>=640||left+size<0)continue
 if(type===1)top+=sin(tm+x)*2
 g.globalAlpha=min(1,(d-1)*2,(36-d)*.15)
 if(reed&&type===121&&wick123){
 for(let q=0;q<wick123;q++){
 let a=(path123[q]-6)*2*pi/7-pi/2,x=left+size*(.5+.22*cos(a)),y=top+size*(.19+.17*sin(a)),r=size*.085
 if(x<0||x>=640||depth[floor(x)]<=d)continue
 let h=g.createRadialGradient(x,y,0,x,y,r)
 h.addColorStop(0,wick123===7?'#53ffca':'#ffab33');h.addColorStop(1,'#44ffbf00')
 rect(x-r,y-r,2*r,2*r,h);circle(x,y,r*.19,'#fffbb4')
 }
 }
 if(type===2&&depth[floor(left+size*.5)]>d){
 let l=left+size*.5,b=top+size*.23,r=size*(.52+.04*sin(tm*8+x))
 let glow=g.createRadialGradient(l,b,0,l,b,r)
 glow.addColorStop(0,'#ffd379bd');glow.addColorStop(1,'#ff5c1500')
 rect(l-r,b-r,2*r,2*r,glow)
 }
 for(let i=max(0,Math.ceil(left));i<min(640,left+size);){
 if(depth[i]<=d){i++;continue}
 let j=i;while(i<min(640,left+size)&&depth[i]>d)i++
 let w=min(i-j,left+size-j)
 if(type>=160)g.drawImage(figures132[type-160],(j-left)*256/size,0,w*256/size,256,j,top,w,size)
 else if(type>=150)g.drawImage(art125[type===151?8:meal125],(j-left)*512/size,0,w*512/size,512,j,top,w,size)
 else if(type===140)g.drawImage(skiff124,(j-left)*512/size,0,w*512/size,512,j,top+sin(tm*2)*2,w,size)
 else if(type>=130){
 let n=type-130
 g.drawImage(books122[n+((pages122&(1<<n))?3:0)],(j-left)*256/size,0,w*256/size,256,j,top,w,size)
 }else if(type>=121){
 let a=(j-left)*1536/size,b=w*1536/size
 g.drawImage(type===121?I.reed121:I.portrait121,a-256,0,b,1536,j,top,w,size)
 }
 else if(type>=10)g.drawImage(I.harp120,(type-10)*256+(j-left)*256/size,0,w*256/size,256,j,top,w,size)
 else g.drawImage(type>=3?I.gifts117:I.garden116,(type>=3?type-3:type)*256+(j-left)*256/size,type>=3&&(offered&(1<<(type-3)))?256:0,w*256/size,256,j,top,w,size)
 }
 }
 g.globalAlpha=1
 }
 function init(){
 let b=document.createElement('canvas');b.width=1280;b.height=512
 let h=b.getContext('2d');h.drawImage(I.temple116,0,0);texture=h.getImageData(0,0,1280,512).data
 skyline=document.createElement('canvas');skyline.width=1280;skyline.height=200
 h=skyline.getContext('2d');let grad=h.createLinearGradient(0,0,0,190)
 for(let [f,col] of [[0,'#080d2d'],[.36,'#243672'],[.68,'#c77574'],[.92,'#ffc578'],[1,'#ffd98d']])grad.addColorStop(f,col)
 h.fillStyle=grad;h.fillRect(0,0,1280,200)
 for(let i=0;i<710;i++){h.fillStyle=i%3?'#ffe4bb':'#adcaff';h.fillRect(i*383%1280,i*i*13%127,1,1)}
 for(let j=0;j<4;j++){h.beginPath();h.arc(320,112,27+j*7,0,2*pi);h.strokeStyle='#ffdd9877';h.stroke();if(!j){h.fillStyle='#fff5bf';h.fill()}}
 }
 function enter(){if(!texture)init();mode='temple';u=X;v=68.5;angle=-pi/2;age=0;note=-1;chart=false;talk=-1;down=false;for(let k in K)K[k]=0}
 function stop(){if(window.speechSynthesis&&voice)speechSynthesis.cancel()}
 function speak(){stop();if(voice&&talk>=0){let q=new SpeechSynthesisUtterance(answer());q.lang='en-US';q.rate=.87;q.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))voice=false};speechSynthesis.speak(q)}}
 function key(k){
 if(wheel129){turnWorld129(k);return}
 if(k==='KeyB'&&!reed&&!playingHarp&&!observing&&!seated&&talk<0&&!chart){wheel129=true;return}
 if(reed&&talk<0){reedKey(k);return}
 if(!reed&&!playingHarp&&!observing&&!seated&&talk<0&&(k==='KeyP'||(!chart&&k==='KeyE'&&atGate()))){enterReed();return}
 if(playingHarp){harpKey(k);return}
 if(!observing&&!seated&&talk<0&&(k==='KeyF'||(!chart&&k==='KeyE'&&nearHarp()))){musicCourt();return}
 if(observing){skyKey(k);return}
 if(seated){riverKeypress(k);return}
 if(talk<0&&(k==='KeyO'||(!chart&&k==='KeyE'&&observatory()))){observe();return}
 if(talk<0&&(k==='KeyL'||(!chart&&k==='KeyE'&&dock()))){seat();return}
 if(k==='Escape'){stop();if(talk>=0)talk=-1;else if(chart)chart=false;else mode='menu';return}
 if(talk>=0){
 if(k==='KeyV'&&window.speechSynthesis){if(voice){stop();voice=false}else{voice=true;speak()}return}
 if(reed&&talk===7){if(/^Digit[1-3]$/.test(k)){vow126=+k.slice(-1);remember();speak()}return}
 if(k==='Digit8'){talk=8;speak();return}
 if(/^Digit[1-7]$/.test(k))talk=+k.slice(-1)-1
 else if(['ArrowDown','ArrowRight','Enter','Space'].includes(k))talk=talk===6?8:talk===8?0:talk+1
 else if(['ArrowUp','ArrowLeft'].includes(k))talk=talk===0?8:talk===8?6:talk-1
 else return
 speak();return
 }
 if(k==='Tab'){chart=!chart;return}
 if(k==='KeyN'){night=!night;remember();return}
 if(chart&&/^Digit[1-7]$/.test(k)){visit(+k.slice(-1)-1);return}
 if(chart&&k!=='KeyR')return
 if(k==='KeyE'&&nearGift()>=0){offer(nearGift());return}
 if(k==='KeyR'){chart=false;note=-1}
 if(k==='KeyR'){u=X;v=23.5;angle=-pi/2}
 if(k==='KeyE'&&hypot(u-X,v-Y)<11&&abs(u-X)<5){talk=0;speak()}
 }
 function click(x,y){
 if(wheel129){turnWorld129(y<32?'Escape':complete129()?(x>420?'KeyR':'Enter'):y>305?'Enter':x<174?'ArrowLeft':'ArrowRight');return}
 if(!reed&&talk<0&&y<26&&x>=150&&x<222){key('KeyB');return}
 if(talk>=0&&talk!==7&&x>=251&&y>=40&&y<208){key('Digit'+(1+floor((y-40)/21)));return}
 if(reed&&atlas126){mapKey126(x>410&&y>=78&&y<274?'Digit'+(1+floor((y-78)/28)):y>310&&tally126()===7?'Enter':'Escape');return}
 if(reed&&talk===7){key(x>250&&y>=60&&y<198?'Digit'+(1+floor((y-60)/46)):'Escape');return}
 if(reed&&vigil123&&talk<0){
 if(y>320)reedKey('Escape')
 else for(let i=0;i<7;i++){let [a,b]=point123(i);if(hypot(a-x,b-y)<30)light123(i)}
 return
 }
 if(reed&&talk<0){reedKey(painting?'Escape':y<28?(x>561?'Escape':x>492?'KeyR':x>409?'KeyP':x>363?'KeyL':x>305?'KeyV':x>244?'KeyG':x>189?'KeyH':x>133?'KeyM':'KeyC'):'KeyE');return}
 if(chart&&((y>332&&x<316)||hypot(x-252.5,y-217.5)<12)){enterReed();return}
 if(playingHarp){
 if(y<33&&x>480)harpKey('Escape')
 else if(x>=250&&x<390&&y>=65&&y<=249)pluck(floor((x-250)/20))
 else if(y>284)harpKey('Space')
 else for(let i=0;i<8;i++)if(abs(x-(i<4?126:515))<64&&abs(y-85-i%4*42)<16){song=i;resetTune()}
 return
 }
 if(chart&&((x>330&&y>=331)||hypot(x-108.5,y-217.5)<12)){musicCourt();return}
 if(observing){
 if(y<32&&x>480){skyKey('Escape');return}
 if(hiddenSky){hiddenSky=false;return}
 figures[pattern].points.forEach(([p,q],j)=>{if(hypot(x-p-320,y-q-163)<17)lightStar(j)})
 for(let i=0;i<7;i++)if(abs(x-(i<4?76:564))<64&&abs(y-145-i%4*37)<14)pattern=i
 return
 }
 if(chart&&x>320&&y>=306&&y<331){observe();return}
 if(seated){riverKeypress(y<32?'Escape':'KeyE');return}
 if(chart&&x>320&&y>273&&y<306){seat();return}
 if(chart&&x>=334&&x<=604&&y>=78&&y<274){visit(floor((y-78)/28));return}
 if(talk>=0){if(y>333)key(x<330?'KeyV':'Escape');else if(y>=42&&y<210&&x>=247)key('Digit'+(1+floor((y-42)/24)))}
 else if(!chart)key('KeyE')
 }
 function dialogue(){
 rect(0,0,640,360,'#050b1aeb')
 if(reed){
 g.drawImage(I.portrait121,30,6,184,276)
 label('Moshe Reed',122,306,23,gold,'center','serif');label('GREAT PROPHET OF MIN-HAPI',122,323,11,jade)
 if(talk===7){
 label('WHAT WILL YOU CARRY HOME?',262,36,15,gold,'left')
 vows126.forEach((q,i)=>{rect(252,60+46*i,370,39,vow126===i+1?'#136055':'#1b304a');label((i+1)+'   '+q,270,85+46*i,18,white,'left','serif')})
 }else label('ASK MOSHE REED',263,28,13,gold,'left')
 }else{
 g.drawImage(I.goddess116,0,0,800,1100,30,10,184,253)
 label('Min-Hapi',122,293,27,gold,'center','serif');label('LADY OF THE FLOOD',122,313,11,jade)
 label('ASK MIN-HAPI',263,28,13,gold,'left')}
 if(talk!==7)for(let i=0;i<8;i++){if(talk===i)rect(251,40+21*i,376,21,'#16444a');label((i+1)+'   '+(complete129()&&((!reed&&i===6)||(reed&&i===5))?'What did the three rings reveal?':!reed&&path128&&i===5?'What is Green Emptiness?':i===7?names128[path128]:(reed?testimony:talks)[i][0]),262,55+i*21,12,i===talk?gold:white,'left')}
 rect(252,217,374,1,gold)
 g.font='bold 14px serif'
 let y=239,row=''
 for(let word of answer().split(' ')){
 if(g.measureText(row+word).width>357){label(row,258,y,14,white,'left','serif');row='';y+=17}
 row+=word+' '
 }
 label(row,258,y,14,white,'left','serif')
 label((window.speechSynthesis?'V  VOICE '+(voice?'ON':'OFF'):'TEXT')+(talk===7?'     1–3  CHOOSE     ESC  LEAVE':'      1–8  ASK      ESC  LEAVE CONVERSATION'),320,350,11,jade)
 }
 function frame(dt){
 age+=dt
 if(wheel129){mandala129();return}
 if(playingHarp){harpRoom();return}
 if(observing){skyRoom();return}
 if(seated){drift+=dt;riverScene();return}
 if(reed)paint127()
 if(guest132<0&&!atlas126&&!chart&&talk<0&&!vigil123&&!painting&&reading122<0){
 let speed=dt*(K.ShiftLeft||K.ShiftRight?9:5)
 angle+=dt*1.95*((K.ArrowRight||0)-(K.ArrowLeft||0))
 let f=(K.KeyW||K.ArrowUp||0)-(K.KeyS||K.ArrowDown||0),b=(K.KeyD||0)-(K.KeyA||0)
 let dx=(f*cos(angle)-b*sin(angle))*speed,dy=(f*sin(angle)+b*cos(angle))*speed
 if(open(u+dx+Math.sign(dx)*.13,v))u+=dx
 if(open(u,v+dy+Math.sign(dy)*.13))v+=dy
 }
 let c=cos(angle),s=sin(angle),tm=settings[4]||settings[6]?0:age
 for(let j=-1;j<=1;j++)g.drawImage(skyline,Math.round((-(angle+pi/2)*640/pi)%1280)+j*1280,0)
 sky117(tm)
 let buf=floorImage.data;wet.data.fill(0)
 for(let j=1;j<=168;j++){
 let z=168/j,dim=.22+.78/(1+z*.09)
 for(let i=0;i<640;i++){
 let q=(i-320)*z/330,x=u+c*z-s*q,y=v+s*z+c*q,r=abs(x-X),a=floor(x),b=floor(y),k=((j-1)*640+i)*4
 if(water(a,b)){
 wet.data[k+3]=255
 let glow=sin(y*26+tm*2+sin(x*7+tm)*2)+sin(y*11+x*6-tm)
 buf[k]=15+10*glow;buf[k+1]=92+25*glow;buf[k+2]=120+29*glow
 }else{
 let p=((floor(y*85)&255)*1280+1024+(floor(x*85)&255))*4
 if(reed?x<28||x>57?abs(y-40.5)<1.5:r<1.55||hypot(x-X,y-32.5)<4:r<1.55||hypot(x-X,y-Y)<6||hypot(x-66.5,y-91.5)<2.8||hypot(x-18.5,y-91.5)<3.4||hypot(x-18.5,y-65.5)<3.4){
 for(let l=0;l<3;l++)buf[k+l]=texture[p+l]*dim+8
 }else{
 let edge=abs(r-1.65)<.06||abs(r-1.87)<.04
 let value=dim*((x-a<.025||y-b<.025)?.44:.93+.07*sin(18*x+7*y))
 buf[k]=(edge?247:166)*value;buf[k+1]=(edge?184:118)*value;buf[k+2]=(edge?66:83)*value
 }
 }
 buf[k+3]=255
 }}
 g.putImageData(floorImage,0,192)
 for(let i=0;i<640;i++){
 let q=(i-320)/330,dx=c-s*q,dy=s+c*q,a=floor(u),b=floor(v),sx=Math.sign(dx),sy=Math.sign(dy),U=abs(1/dx),V=abs(1/dy),A=(dx>0?a+1-u:u-a)*U,B=(dy>0?b+1-v:v-b)*V,d,side,k
 do{side=A>B;if(side){b+=sy;d=B;B+=V}else{a+=sx;d=A;A+=U}}while(!(k=(reed?chapel:grid)[b*W+a]))
 depth[i]=d
 let w=side?u+d*dx:v+d*dy,h=(reed&&a===3?265:k===1?900:k===4?1310:1650)/d,base=192+168/d
 if(reed&&b===74&&side&&w>=36.5&&w<48.5){
 h=1848/d
 g.drawImage(wall127,1439-floor((w-36.5)*120),0,1,672,i,base-h,1,h+1)
 }else if(reed&&b===24&&w>=37.5&&w<42.5){
 h=1980/d
 g.drawImage(portraitWall(),floor((w-37.5)*200),0,1,1200,i,base-h,1,h+1)
 }else if(reed&&k===5)g.drawImage(I.halls104,256+(floor(w*128)&127),0,1,128,i,base-h,1,h+1)
 else g.drawImage(I.temple116,(k-1)*256+(floor(w*(k===1||k===4?64:256))&255),0,1,512,i,base-h,1,h+1)
 g.globalAlpha=min(.78,d*.019+(side?.12:0));rect(i,base-h,1,h+1,'#211535');g.globalAlpha=1
 }
 let dx=X-u,dy=Y-v,d=dx*c+dy*s
 if(!reed&&d>1){
 let height=1460/d,width=height*8/11,left=320+330*(dy*c-dx*s)/d-width/2,top=192+168/d-height+2*sin(tm)
 for(let i=max(0,floor(left));i<min(640,left+width);){
 if(depth[i]<d){i++;continue}
 let j=i;while(i<min(640,left+width)&&depth[i]>=d)i++
 g.drawImage(I.goddess116,max(0,(j-left)*800/width),0,(i-j)*800/width,1100,j,top,i-j,height)
 }}
 if(night)rect(0,0,640,360,"#08134145")
 gardens(c,s,tm)
 if(!reed){
 let dx=18.5-u,dy=91.5-v,d=dx*c+dy*s,q=320+330*(dy*c-dx*s)/d
 if(d>2.1&&d<26&&depth[floor(q)]>d){
 let r=166/d,y=192-70/d+2*sin(tm)
 g.save();g.globalAlpha=min(1,(d-2.1)*2,(26-d)/5)
 circle(q,y,r,'#080d2bd9');circle(q,y,r,gold,false);circle(q,y,r*.88,jade,false)
 traceStars(6,q,y,r/123,true)
 for(let i=0;i<7;i++)circle(q+r*cos(i*2*pi/7),y+r*sin(i*2*pi/7),max(1,r*.06),lit[i]===127?gold:jade)
 g.restore()
 }
 }
 reflections(tm)
 if(!settings[4]&&!settings[6])for(let i=0;i<48;i++)rect((i*137+5*sin(tm+i))%640,326-(i*73+tm*9)%300,1.5,1.5,'#ffdc93aa')
 if(reed){if(guest132>=0)guestPage132();else if(atlas126)draw126();else if(vigil123)altar123();else if(reading122>=0)leaf122();else reedHud();return}
 rect(0,0,640,25,ink);label((nearHarp()?'Court of Song':v<27?'Inner Sanctuary':v<53?'Hall of Lotus Columns':v<79?'Court of the Inundation':'Garden of Dawn'),14,17,12,gold,'left')
 label('B WORLDS  P REED  F HARP  O STARS  L RIVER  N '+(night?'DAWN':'NIGHT')+'   TAB  '+tally()+'/7   ESC  MENU',631,17,10,jade,'right')
 rect(0,333,640,27,ink)
 let near=hypot(dx,dy)<11&&abs(dx)<5
 let shrine=nearGift()
 if(note>=0&&age<untilNote){
 rect(38,275,564,49,'#061325f2')
 label(offered===127?'Seven gifts given  •  Ask Min-Hapi for her blessing':gifts[note][2]+'   ✦   '+tally()+' of 7',320,293,13,gold)
 label(path128?'Offer without keeping the title of giver.':gifts[note][3],320,313,13,white,'center','serif')
 }
 if(atGate())label('E   Enter the Temple of Moshe Reed',320,351,13,gold)
 else if(nearHarp())label('E   Play the seven-string harp',320,351,13,gold)
 else if(observatory())label("E   Enter the House of Stars",320,351,13,jade)
 else if(dock())label("E    Sit at Lotus Landing",320,351,13,gold)
 else if(shrine>=0)label('E   '+(offered&(1<<shrine)?'Reflect on ':'Offer ')+gifts[shrine][2]+'    /    TAB   Shrine map',320,351,13,gold)
 else label(near?'E   /   Speak with Min-Hapi':'WASD   Walk     ← →   Turn     Shift   Run     P  Moshe Reed   R  Min-Hapi',320,351,12,near?gold:white)
 if(chart){
 rect(0,0,640,360,'#071124f5')
 for(let j=0;j<H;j++)for(let i=0;i<W;i++)rect(53+i*3,21+j*3,3,3,grid[j*W+i]?gold:water(i,j)?'#258b99':'#28203c')
 circle(53+X*3,21+Y*3,6,jade);circle(53+u*3,21+v*3,4,white);stroke(53+u*3,21+v*3,53+u*3+10*c,21+v*3+10*s,white,2)
 giftMap()
 }
 if(talk>=0)dialogue()
 }
 return {enter,key,click,frame,welcome132,guests:()=>register132.slice(),figure:i=>figures132[i],vow:()=>vow126,earned:()=>!!(earned130&(1<<path128))}
})()

