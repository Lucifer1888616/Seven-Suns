let path128=0,screen128='',page128=0,step128=0,age128=0,done128=0
try{path128=+(localStorage.getItem('sevenSuns.path')==='1')}catch{}
const names128=['Divine Presence','Green Emptiness'],world128=['Material','Imaginal','Divine']
const realm128=i=>i<2?0:i<5?1:2
const stages128=[
 ['Śrī Min-Hapi','Sacred devotion','Inner divinity','The Many','Regeneration','Logos Commonwealth','Sacred ecstasy'],
 ['Śrī Min-Hapi','Sacred devotion','Divine identification','The Great Negation','Green Emptiness','The Great Extinguishing','Green Silence']]
const lines128=[
 ['Touch the water. The Goddess meets you through your senses.','Offer the first cup to another. Let the second be yours.','I am Min-Hapi. The One is present. The Many are its faces.','Krishna, Osiris and Ra shine with the light of the One.','Green barley breaks the soil. Edem gives the seed a body.','Each voice has its pitch. Together we hear the Logos.','The seven hands open. Joy moves through every living face.'],
 ['The river appears green. See what light and water do together.','Offer a cup. Notice the rain, the potter and the waiting hands.','I am Min-Hapi. Rest here before letting even this name go.','Put down the crown. Put down the name of the one who wore it.','Look for a seed apart from soil, rain and the season of sowing.','When grasping ceases, the old command finds no fuel.','Let the image fade. Let the watcher and the watching fall quiet.']]
const responses128=[
 ['Her presence exceeds my private sky.','I can give what the flood has given.','The same light shines in both of us.','The One wears more faces than my own.','The body can reveal the sacred.','The Logos can guide a fresh response.','No ruler contains the ineffable Monad.'],
 ['My Personal Planet depends on conditions.','Neither owner nor gift exists alone.','Light arises in relation to others.','Even the one beneath the crown changes.','This body depends on care. I can give it.','Change the conditions. The habit can end.','Even the boundary depends on a view.']]
const leaves128=[
 ['The Monad and the Logos','The ineffable Monad is the source. Through the Logos, divine intelligence takes creative form. Śrī Min-Hapi is a real presence. Her seven hands express the many activities of the One.','The Monad is a conditioned center of experience. The Logos names the relations that make a world intelligible. Neither stands alone. Even emptiness cannot serve as a final substance.'],
 ['The Material World','Edem gives the body its senses. Taste the bread in Moshe’s hall. A single loaf can reveal divine abundance through the hands that share it.','Follow the loaf back to grain, rain and labor. Dependent origination makes sharing possible. No permanent owner can be found. Hunger still calls for care.'],
 ['The Imaginal Cosmos','A vision is a meeting. Krishna, Osiris, Ra and Min-Hapi appear in different forms through the One. The green of Osiris carries the promise of regeneration.','A sacred image can guide you. The image, the viewer and the act of seeing depend on one another. The Goddess is the raft, not the destination.'],
 ['The Divine World','Elohim turns the seeker toward recognition. The Logos gives order to revelation. In the Logos Commonwealth, fellowship gives that order a human voice.','Revelation also depends on conditions. Yaldaboath mistakes the limits of his world for all reality. Do not turn the Three Worlds into another absolute. Green Silence is no fourth world.'],
 ['The One Krishna','The September Sutra holds Krishna supreme while refusing to confine that reality to a concept. This is a bridge between devotion and the later relinquishment of every fixed claim.','The later practice lets divine forms dissolve, then releases the distinction between seeker and sought. The Middle Way avoids both eternalism and nihilism. Love needs no permanent owner.'],
 ['Three spells, one practice','Hit with Tide, Cinder and Eclipse within four seconds. Three distinct voices become one chord and restore a spark. A lotus restores life and mana. At seven sparks, press Q for communion.','Use each of the first three spells within four seconds. Their conjunction breaks the pattern of nearby missiles. A lotus loosens silk and grants a ward. At seven sparks, press Q to release.'],
 ['Liberation','Om Hapi Namaha. Sacred ecstasy comes through communion and remembrance. Let the joy of inner divinity become water for a traveler or a seat beside a stranger.','Anātman means no independent, permanent self. Nirvāṇa extinguishes craving, ignorance and clinging. A perfect Personal Planet could still bind us. Even liberation is empty of independent essence.']]
const c128=()=>path128?jade:gold
function open128(kind){screen128=kind;age128=step128=page128=0;down=false;for(let key in K)K[key]=0;if(document.pointerLockElement)document.exitPointerLock()}
function words128(str,x,y,width,size,color=white){
 let row=''
 g.font='bold '+size+'px serif'
 for(let w of str.split(' ')){if(g.measureText(row+w).width>width){label(row,x,y,size,color,'left','serif');row='';y+=size+5}row+=w+' '}
 label(row,x,y,size,color,'left','serif')
}
function draw128(){if(screen128==='fire'){camp131();return}
 let p=path128,c=c128(),study=screen128==='book',end=screen128==='end',time=settings[4]||settings[6]?0:age128
 let fade=end&&p?max(0,1-step128/3):1
 let bg=g.createRadialGradient(320,160,0,320,160,380)
 bg.addColorStop(0,p?'#0b403c':'#582538');bg.addColorStop(1,'#060b20')
 rect(0,0,640,360,bg)
 if(!fade){if(age128>9)label('ENTER   Return',320,342,11,'#658c85');return}
 g.save();g.globalAlpha=fade
 for(let i=0;i<99;i++)circle(i*167%640,(i*83+time*3)%360,1,c+'60')
 let cx=study?117:320,cy=study?176:149
 for(let j=0;j<7;j++){
 let a=j*2*pi/7+time*.12
 circle(cx+cos(a)*36,cy+sin(a)*36,40,c+'88',false)
 if(!study&&j<(p&&n>=3?7-step128*2:1+step128*2))circle(cx+cos(a)*77,cy+sin(a)*77,4,c)
 }
 if(study||!p||n<3||!step128)g.drawImage(I.goddess116,0,0,800,1100,cx-56,cy-77,112,154)
 if(study){
 label('MIN-HAPIISM    /    THE TWO TRADITIONS',320,30,14,c)
 for(let i=0;i<2;i++){rect(26+i*297,44,291,30,i===p?c:ink);label(i?'2   Apophatic • Green Emptiness':'1   Theistic • Divine Presence',171+i*297,64,13,i===p?ink:white)}
 let leaf=leaves128[page128]
 label(leaf[0],221,111,23,c,'left','serif')
 words128(leaf[1+p],221,140,385,15)
 label((page128+1)+' / 7   ← →',119,277,12,c)
 label(p?'Q   Release nearby missiles and gain a ward.':'Q   Recite Om Hapi Namaha for life and mana.',320,301,12,c)
 label(mode==='menu'?'1–2   Choose tradition     ENTER   Accept     ESC   Close':'Your tradition stays with this journey.    ESC   Return',320,335,12,white)
 }else{
 label(end?'THE PLEROMA   /   FATHER-MOTHER':world128[realm128(n)].toUpperCase()+' WORLD   /   '+spheres[n].toUpperCase(),320,26,12,c)
 label(end?stages128[p][6]:stages128[p][n],320,58,26,white,'center','serif')
 label(end?(p?['Release the image.','Release the name.','Release the one who seeks.'][step128]:'I am Min-Hapi. The One is present. The Many are its faces.'):lines128[p][n],320,257,16,white,'center','serif')
 label(end?(p?'ENTER   Release three times, then Enter to return':'ENTER   Return to the Logos Commonwealth'):p&&n>=3?['Form','Name','Seeker'][step128]:'Om Hapi Namaha',320,293,15,c)
 if(!end)label('SPACE   '+(p&&n>=3?'Let go':'Recite')+'    '+step128+'/3       ESC   Continue',320,329,12,jade)
 }
 g.restore()
}
function key128(k){if(screen128==='fire'){fireKey131(k);return}
 if(k==='Escape'){screen128='';return}
 if(screen128==='book'){
 if(mode==='menu'&&['Digit1','Digit2'].includes(k)){path128=+k.slice(-1)-1;try{localStorage.setItem('sevenSuns.path',path128)}catch{}}
 if(k==='ArrowRight'||k==='ArrowLeft')page128=(page128+(k==='ArrowRight'?1:leaves128.length-1))%leaves128.length
 if(k==='Enter')screen128=''
 }else if(k==='Space'||k==='Enter'){
 if(screen128==='end'){
 if(path128&&step128<3){step128++;age128=0;return}
 screen128='';mode='menu';return
 }
 let hz=[294,392,588][path128&&n>=3?2-step128:step128]
 tone(hz,hz,.66)
 if(++step128===3){
 done128|=1<<n;screen128=''
 if(path128)ward=max(ward,4);else hp=min(lifeLimit(),hp+12)
 save()
 }
 }
}

