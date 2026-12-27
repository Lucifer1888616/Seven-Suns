let road131=[],pledge131=0
const guests131=[
 ['The ferryman’s daughter','The river took our ferry rope. My father is still on the other bank. I can hear him calling between the gusts.'],
 ['The keeper of weights','I sold my brass scales to buy grain for the crossing. Now I am afraid to go back to the market empty-handed.'],
 ['The mirror cutter','Every morning my sister and I polished opposite sides of the glass. Today I reached across and found her stool empty.'],
 ['The unrobed herald','At sunrise I laid my title at the city gates. Nobody here knows what to call me. Could I stay a little while?'],
 ['The field surgeon','I have wrapped the last wound in the camp. My hands still shake when I try to thread this needle.'],
 ['The bell keeper','For years I rang the bell that sent them into battle. Tomorrow I want to call everyone to the well instead.'],
 ['The last gatekeeper','I can open this gate from either side. After all these years I have forgotten what it feels like to walk through it.']]
const acts131=['Carry a story','Offer a meal','Keep a vigil']
const gifts131=['mana','sparks','seconds of ward']
function gain131(i){return [8,2,4][i]+(pledge131===i+1?[4,1,2][i]:0)}
function fireKey131(k){
 if(k==='Escape'||k==='KeyF'||k==='Enter'){screen128='';return}
 if(road131[n]||!/^Digit[123]$/.test(k))return
 road131[n]=+k.slice(-1);temple116.welcome132(n,road131[n])
 tone(294,588,.6)
 mode='play';save();mode='provision'
}
function camp131(){
 let tm=settings[4]||settings[6]?0:age128,j=(road131[n]||0)-1
 rect(0,0,640,360,ink);g.drawImage(I.vistas,125,n*180,640,180,0,0,640,230)
 rect(0,0,640,230,'#070d21a5')
 for(let i=0;i<88;i++)circle(i*71%640,i*i*19%156,1,'#ffeaaeaa')
 circle(71,65,28,'#ffe2a4');circle(81,57,25,'#22203f')
 for(let i=0;i<10;i++)rect(i*27,203+sin(i)*7,27,37,'#23162a')
 let h=g.createRadialGradient(97,205,2,97,205,113)
 h.addColorStop(0,'#ff983ecf');h.addColorStop(1,'#fc7a2900')
 rect(0,90,215,230,h)
 g.save();g.translate(163,217)
 function shape(d,c){let z=new Path2D(d);g.fillStyle=c;g.fill(z);g.strokeStyle='#d4864c';g.lineWidth=1.5;g.stroke(z)}
 shape('M-43 0 L-32 -47 Q-37 -93 -12 -103 Q20 -117 32 -69 L46 0Z','#171329')
 shape('M-25 -77 Q-32 -104 -6 -112 Q14 -110 19 -89 Q8 -65 -9 -58Z',colors[n]+'bf')
 shape('M-22 -85 Q-12 -106 0 -89 L-2 -74 L-14 -68 Z','#32202a')
 shape('M-31 -56 Q-5 -40 21 -68 L12 -47 Q-8 -32 -31 -56',colors[n])
 shape('M-47 -4 Q-48 -54 -14 -26 L16 -2Z','#261b32')
 g.restore()
 for(let i=0;i<11;i++){
 let x=94+16*sin(i*12),y=209
 stroke(x,y,x+sin(i*9+tm*6)*7,y-12-(i*7%25)-8*sin(tm*5+i),i%2?'#ff9036':'#ffdf76',5)
 circle(x+sin(i+tm)*12,196-(tm*24+i*13)%76,1.4,gold)
 }
 for(let i=0;i<6;i++)circle(71+i*10,215+3*sin(i),6,'#6c3d32')
 rect(214,13,412,215,'#090e22ef');rect(214,13,412,2,gold)
 label('LOGOS COMMONWEALTH    /    '+spheres[n].toUpperCase(),232,39,11,jade,'left')
 label(guests131[n][0],232,71,24,gold,'left','serif')
 words128(guests131[n][1],232,98,376,16)
 if(j>=0)words128([
 ['You sing the rowing song Moshe taught you. From the far bank her father answers with the next verse.','You split a loaf and save half for her father. By sunrise the two of you have braided a rope from reeds.','You tend a signal fire until dawn. A second flame appears across the river.'],
 ['You tell him how a baker divided a loaf by eye. He laughs and weighs the last date in his palm.','He divides the bread into equal pieces by hand. “I suppose I still have my trade.”','By morning he has carved two pans from a gourd. You help him balance the beam.'],
 ['You listen as she tells you about her sister. She asks you to carry that story to the next town.','You leave a little bread beside the empty stool. She draws it closer to the fire.','You polish the other side until the stars appear in the glass.'],
 ['You tell the tale of a man who put down his crown. The herald leans in and whispers his childhood name.','You pull up a stool. Nobody asks his rank when he reaches for the soup.','You guard the doorway while he sleeps. At dawn he introduces himself as a gardener.'],
 ['You tell her how Moshe once shook too hard to hold a date. She lets you thread the needle.','You hold the bowl steady for her. When the soup is gone she threads the needle herself.','You take the next watch. She curls up against the medicine chest and sleeps.'],
 ['You teach him the rhythm of the ferryman’s oars. He taps it softly on the bell.','You carry breakfast to the well. The bell rings once and the children come running.','You sit beneath the bell until dawn. His first gentle stroke brings a woman carrying two jars.'],
 ['You tell him about the first ferry crossing. He steps through the gate before you reach the last line.','You spread a cloth on the far side. He crosses the threshold to join you.','You take the keys for an hour. He walks out under the stars.']
 ][n][j],232,168,373,14,jade)
 else label('How will you spend the evening?',232,207,16,white,'left','serif')
 for(let i=0;i<3;i++){
 let x=15+i*205,c=i===j?jade:pledge131===i+1?gold:'#766381'
 rect(x,242,198,65,c);rect(x+2,244,194,61,i===j?'#15403e':ink)
 label((i+1)+'   '+acts131[i],x+99,264,13,white)
 label('+'+gain131(i)+' '+gifts131[i],x+99,283,12,c===jade?jade:gold)
 if(pledge131===i+1)label('MOSHE’S VOW',x+99,298,10,jade)
 }
 label(j>=0?'Gift ready for the Archon    •    ENTER   Return to gate':'1–3   Choose once this heaven     ESC   Leave',320,338,12,jade)
}

function gateReview(){
 sky();rect(0,0,640,360,'#060616bc')
 let col=colors[n]
 label('HEAVEN 0'+(n+1)+'    /    '+spheres[n].toUpperCase()+'    /    THE GREEN GATE',320,27,12,col)
 label(rulers[n],320,60,26,white,'center','serif')
 label('Choose a trail. Y takes a shrine shortcut. V brings you back.',320,83,12,gold)
 gateList().forEach(([name,status,tip,key],i)=>{
 let v=93+29*i,c=key?gold:status==='MISSED'?'#ad9cad':jade
 rect(29,v,582,27,i%2?'#201932ed':'#101428ed');rect(29,v,3,27,c)
 label(name,44,v+19,13,white,'left')
 label(status,204,v+19,12,c)
 label(tip,263,v+19,12,'#e1d7e9','left')
 if(key){rect(521,v+4,81,21,'#453227');label(key+'  TRAIL',561,v+19,11,gold)}
 })
 rect(29,300,279,36,'#27233b');rect(318,300,293,36,'#17554d')
 label('R   KEEP EXPLORING',168,323,13,white);label('ENTER   FACE THE ARCHON',464,323,13,jade)
 label(allowed130()?'F   Campfire   •   '+(road131[n]?acts131[road131[n]-1]+'  ✓':'Meet a traveler'):world128[realm128(n)]+' World   •   '+stages128[path128][n]+'   /   Leave the labyrinth',320,352,11,c128())
}
function gateChoice(k){
 if(k==='F'&&allowed130()){open128('fire');return}
 if(k==='Enter'){court();save();return}
 if(k!=='R'&&k!=='Escape'&&!gateList().some(row=>row[3]&&row[3]===k))return
 mode='play';nav.gateKnown=true;nav.standBack=true;nav.target=null;seek=false;timer=0
 if(k==='C')huntChest()
 if(k==='U')scout('KeyU')
 if(k==='9')scout('Digit9')
 if(k==='G'||k==='I')seek=k==='G'?true:'ibis'
 if(k==='B'){
 let open=nav.sites.slice(1).filter(o=>!o.blessed)
 let goal=route(open)[0]
 selectSite(nav.sites.findIndex(o=>floor(o.y)*W+floor(o.x)===goal))
 notifyPlayer('Press B at the shrine to light its lamps')
 }
 save()
}
