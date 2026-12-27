const prefKey='sevenSuns.controls.1',factory=[5,5,7,7,+matchMedia('(prefers-reduced-motion: reduce)').matches,0,0]
const settingNames=['Mouse sensitivity','Keyboard turn speed','Music volume','Effects volume','Reduced motion','High contrast aim','Fewer flashes']
let settings=factory.slice(),panel=-1,row=0,persistent=true,wasLocked=false
try{
 let old=JSON.parse(localStorage.getItem(prefKey))
 if(old?.values?.length===7&&old.values.every((v,i)=>Number.isInteger(v)&&v>=(i<2?1:0)&&v<=(i<4?10:1))){
 settings=old.values;muted=!!old.muted}
}catch{persistent=false}
function storePrefs(){
 try{localStorage.setItem(prefKey,JSON.stringify({values:settings,muted}))}catch{persistent=false}
}
function setOption(i,d,amount){
 row=i
 settings[i]=i<4?max(i<2?1:0,min(10,amount??(settings[i]+d))):1-settings[i]
 storePrefs()
}
function panelSwitch(v){
 if(panel<0){wasLocked=!!document.pointerLockElement;down=false;for(let k in K)K[k]=0
 if(wasLocked)document.exitPointerLock()}
 panel=v
 if(v<0){for(let k in K)K[k]=0
 if(wasLocked&&mode==='play'&&!atlas)C.requestPointerLock?.()?.catch(()=>{})}
}
const pages=[
 ['Options'],
 ['Combat',['WASD','Move. Use the mouse or ← → to turn.'],['Click / Space','Hold to cast. Scroll to switch. Enter opens staves.'],['Triad • 4 sec','Hit with 1–3. Finish 1 heal, 2 damage, 3 mana.'],['Z / Right click','Dash. Evading an attack gives 3 mana.'],['Shift','Hold for Logos sight and field details.'],['E / R','Use your blessing or spend an ankh for protection.'],['Q in combat','Invoke at seven lights. Defeats and dodges charge it.']],
 ['Explore',['Tab • map','N tours unseen rooms. 6 life, 7 mana, 8 ankh.'],['Tab then G','Find the pink lotus to shorten blessing recovery.'],['Tab then I','Find the ibis. Close the map and press I nearby.'],['1–4 in song','Repeat the lights. R replays. Esc leaves.'],['Map click','Place or select a pin. Right-click removes it.'],['Map 1–5','Choose a shrine. Walk near it to activate it.'],['Map Enter','Travel between active shrines. 0 resets the trail.']],
 ['Journey',['Enter / L','New campaign or replay a code. Replaces autosave.'],['T / Y','Start or resume the separate boss trial.'],['C / V','Load autosave or manual save on the title screen.'],['J / H','Open the field guide or review gifts and progress.'],['F','Write the shared manual save during play or pause.'],['P then X','Download a checkpoint. Open it and press B.'],['P then Q','Save and return to the title screen.']]
]
function panelKey(k){
 if(['Escape','KeyO','Slash'].includes(k)){panelSwitch(-1);return}
 if(k==='Tab')panel=(panel+1)%4
 if(/^Digit[1-4]$/.test(k))panel=Number(k[5])-1
 if(k==='KeyM'){muted=!muted;storePrefs()}
 if(panel!==0)return
 if(k==='ArrowUp')row=(row+6)%7
 if(k==='ArrowDown')row=(row+1)%7
 if(k==='ArrowLeft'||k==='ArrowRight'||k==='Enter')setOption(row,k==='ArrowLeft'?-1:1)
 if(k==='KeyD'){settings=factory.slice();muted=false;storePrefs()}
 if(k==='KeyT')tips140.toggle()
 if(k==='KeyR')tips140.replay()
}
function panelClick(u,v){
 if(v<46&&u>527){panelSwitch(-1);return}
 if(v>50&&v<84&&u>=32&&u<608){panel=floor((u-32)/144);return}
 if(v>310&&u>520){panelSwitch(-1);return}
 if(panel!==0)return
 if(v>=300&&v<320&&u>172&&u<468){panelKey(u<320?'KeyT':'KeyR');return}
 if(v>=310&&u<172){panelKey('KeyD');return}
 if(v<46&&u<130){panelKey('KeyM');return}
 let i=floor((v-90)/30)
 if(i<0||i>6)return
 row=i
 if(i>3||u>=300)setOption(i,u<350?-1:1,u>=350&&u<525?Math.ceil((u-350)/17.5):undefined)
}
function optionsPage(){
 rect(0,0,640,360,ink)
 g.drawImage(I.vistas,0,(mode==='menu'?0:n)*180,640,180,0,0,640,180)
 rect(0,0,640,180,'#100b22bf')
 label('PILGRIM’S MANUAL',320,34,22,white,'center','serif')
 label('M  '+(muted?'MUTED':'AUDIO ON'),38,31,11,jade,'left')
 label('ESC  CLOSE',602,31,11,gold,'right')
 pages.forEach(([title],i)=>{
 rect(34+144*i,53,140,27,i===panel?gold:'#251935')
 label((i+1)+'  '+title.toUpperCase(),104+144*i,71,12,i===panel?ink:white)})
 for(let i=0;i<7;i++){
 let y=91+i*30,sel=panel===0&&i===row
 rect(34,y,572,28,sel?'#49233c':i%2?'#1c152d':'#130e24')
 if(sel)rect(34,y,3,28,gold)
 if(panel){
 let [key,info]=pages[panel][i+1]
 label(key,47,y+19,12,gold,'left');label(info,184,y+19,12,white,'left')
 }else{
 label(settingNames[i],52,y+19,13,sel?gold:white,'left')
 label('‹',322,y+20,19,gold)
 if(i<4)for(let j=0;j<10;j++)rect(350+17.5*j,y+10,15,8,j<settings[i]?jade:'#493b52')
 else label(settings[i]?'ON':'OFF',437,y+19,13,settings[i]?jade:white)
 label('›',543,y+20,19,gold)
 if(i<4)label(settings[i],593,y+19,13,white,'right')
 }}
 if(!panel){label('T   PLAY TIPS  '+(tips140.on()?'ON':'OFF'),245,314,11,tips140.on()?jade:white);label('R   SHOW TIPS AGAIN',398,314,11,gold)}
 label(panel?'TAB   NEXT PAGE':'D   DEFAULTS',40,328,11,gold,'left')
 label(panel?'1–4   CHANGE PAGE':'↑ ↓  SELECT     ← →  ADJUST',320,328,11,white)
 label('O   RETURN',598,328,11,jade,'right')
 if(!panel)label(persistent?'Preferences save automatically in this browser.':'Storage unavailable. Preferences last in this tab.',320,348,10,'#cfbace')
}

