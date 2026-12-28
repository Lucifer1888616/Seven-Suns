function frame(now){if(screen128){age128+=min(.05,(now-prev)/1000);prev=now;draw128();requestAnimationFrame(frame);return}if(mode==='war'){war133.frame(min(.05,(now-prev)/1000));prev=now;requestAnimationFrame(frame);return}if(mode==='temple'){temple116.frame(min(.05,(now-prev)/1000));prev=now;requestAnimationFrame(frame);return}if(pick86>=0){prev=now;altar86();requestAnimationFrame(frame);return}let dt=min(.05,(now-prev)/1000);prev=now;if(panel>=0){optionsPage();requestAnimationFrame(frame);return}t+=dt
 if(['song','freed'].includes(mode)){hymn(dt);if(document.pointerLockElement)document.exitPointerLock();requestAnimationFrame(frame);return}
 if(ledger){progress();requestAnimationFrame(frame);return}
 if(guide){journal();requestAnimationFrame(frame);return}
 if(mode=='play'&&!atlas){
 let before=n,count=mobs.length,inventory=items.length
 elapsed+=dt;autos+=dt;tick(dt)
 if(mode==='play')tips140.update(dt)
 if(practice&&(mode==='dead'||!mobs.length)){
 if(repeatHall)endRepeat()
 else if(gauntlet)relayAdvance()
 else{result=finishCourt()
 mode='study';down=false;practice=false;until=0;atlas=false}
 }
 else if(autos>=5||before!=n||count!=mobs.length||inventory!=items.length||mode!='play')save()
 }
 if(song96)replay96(dt);else if(fall94&&mode==='reflect')ending94(dt);else if(mode==='wheel')wheelPage();else if(mode==='escort')escortPage();else if(mode==='routes')routePage();else if(mode==='verse')versePage();else if(mode==='relayEnd')relayReport();else if(mode==='provision')gateReview();else if(mode==='shore')shoreScene(dt);else if(mode=='lamps')sanctuary();else if(mode=='study')study();else if(mode=='gift')shrine();else if(mode=='reflect'||mode=='threshold')reading();else if(mode=='menu')menu();else if(mode=='intro')intro()
 else if(mode=='win'){sky()
 for(let j=0;j<7;j++)if(flock[j])bird(j,48+j*43,45+6*sin(t*2+j),43)
 if(vows[6]===2){
 for(let j=0;j<45;j++){
 let u=320+(j*137)%320,v=(5000+j*61-t*12)%336
 circle(u,v,1.5+sin(j+t*2),j%2?gold:white)
 }
 }else{
 for(let i=0;i<16;i++){
 let u=315+i*20
 rect(u,300+sin(i+t*2)*4,21,36,jade+'55')
 rect(u,310+sin(i*2+t*2)*5,16,2,jade)
 rect(u,325+sin(i*3+t)*4,12,1,white)
 }
 for(let j=0;j<3;j++)g.drawImage(I.lotus,350+j*92,280+4*sin(j+t*2),38,38)
 }
 label('PLEROMA',165,110,42,gold,'center','serif')
 ;(path128&&!trial?['The river, the stars, the hand.','Each arose through conditions.','Each passes.','','No one owns the crossing.','A stranger still needs a boat.']:[...(hero?(vows[6]===2?['My cloak fills with the light of dawn.','I scatter its embers across the dark.','A thousand new suns answer.']:['I bring my ember to the river.','A child cups it in both hands.','At last I know the road home.']):vows[6]===2?['The last ring turns to starlight.','New worlds rise between the stars.','Each sky opens into another.']:['The river still runs through your hands.','Min-Hapi kneels beside you.','Together you lift the water.']),'','The Father-Mother speaks in your voice.','“Fullness was never far away.”']).forEach((s,i)=>label(s,165,150+i*20,12));label(flowers+'/7 LOTUSES    •    '+timeText(),165,277,12,gold);label(trial?'H Progress   Enter Return':'K Chronicle • L Pages • Enter Finale',165,305,12,jade)
 if(complete96()){rect(16,315,302,22,ink);label('R  Replay song    X  Save star chart',167,330,12,gold)}}
 else {scene();if(mode!='play'){rect(0,0,640,360,'#090717cf');label(ranks[rank]+'    /    '+flowers+' LOTUSES    /    '+timeText(),320,90,13,gold)
 label('Z / Right click   Dash through an attack for +3 mana',320,66,12,gold)
 label('J   Book of Watchers    /    H   Progress',320,116,12,white)
 if(mode=='pause'&&allowed130())label(temple116.earned()?'Shift Q   '+echoName130()+'   •   Recharge with a Triad':'J then B in the temple menu to unlock Shift Q',320,22,12,c128())
 if(mode=='pause'){label('SHIFT T   /   '+names128[path128],320,43,12,c128());label('O  OPTIONS',191,335,12,jade);label('/  HOW TO PLAY',448,335,12,gold)}
 if(mode=='pause')label('Finish with 1 for +12 life, 2 for +3 damage, 3 for +4 mana',320,296,10,white)
 if(mode=='pause')label(repeatHall?'REPLAY   /   Q  Return to report':practice?'PRACTICE   /   Q  Choose opponent':pilgrimage?'F  Daily save   •   X  Download playable checkpoint':'F  Manual save   •   X  Download playable checkpoint',320,310,12,jade)
 label(mode=='dead'?'THE SUN SETS':'PAUSED',320,152,32,gold,'center','serif');label(mode=='dead'?'ENTER  /  RETURN TO BATTLE':'P  /  RESUME',320,195,14);label(hero?'Q during play  •   Solar Swarm  •  Q again to switch Spread and Focus':'Q during play  •   Seven Hands  •  Heal, gain mana and catch bolts for shelter',320,260,12,jade);label('Triad • Hit with all three spells within 4 seconds',320,282,12,gold);label('M  Audio '+(muted?'off':'on')+(practice?'    •    Q  Choose archon':'    •    Q  Main menu'),320,228,12)}}
 if(until>t){let z=mode==='menu'?84:duel?30:0;rect(153,6+z,334,23,ink);label(notice,320,22+z,12,jade)}
 if(mode!='play'&&mode!='intro'&&mode!='wheel'&&document.pointerLockElement)document.exitPointerLock()
 requestAnimationFrame(frame)}
let music,beat=0
function score(){
 if(!window.AudioContext)return
 if(music){music.resume();return}
 music=new AudioContext()
 setInterval(()=>{
 let war=mode==='war'&&war133.playing()
 if(screen128||muted||!settings[2]||panel>=0||mode!='play'&&!war||music.state!='running')return
 let j=beat++%16,root=war||[110,98,82.41,110,123.47,92.5,73.42][n]
 function note(freq,duration,level,type){
 let osc=music.createOscillator(),gain=music.createGain(),now=music.currentTime
 osc.type=type;osc.frequency.value=freq;osc.connect(gain);gain.connect(music.destination)
 gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(level*settings[2]/7,now+.055);gain.gain.exponentialRampToValueAtTime(.0001,now+duration)
 osc.start(now);osc.stop(now+duration)}
 if(j%4==0){note(root,3,.065,'triangle');note(root*1.498,3,.043,'sine')}
 if(j%2==0||duel||war)note(root*2*2**([0,0,7,3,12,10,7,5,3,0,7,5,1,0,-2,-5][j]/12),1.6,.041,'sine')
 },340)
}

function replayRun(){
 let input=prompt('Enter the eight-digit hexadecimal code shown on the Tab map.')
 if(input&&/^[0-9a-f]{8}$/i.test(input.trim()))begin(parseInt(input.trim(),16))
 else if(input!==null)alert('Use eight digits or letters A–F.')
}
function begin(code,short=false,day=''){
 road131=[];pledge131=temple116.vow();done128=0;bonds77=[0,0,0,0];pilgrimage=day
 flock=[];guard=false;evades=0;vows=[];folio=false;leaves=0;shore=null;visits=[];chronicle=false;ledger=false;trial=short;returns=0;
 let previous=run
 if(code!==undefined)run=code
 else do{run=crypto.getRandomValues(new Uint32Array(1))[0]}while(run===previous)
 book=Array(27).fill(-1);guide=false;leaf=0;flowers=elapsed=until=0;score();start(practice?pick:0);if(trial)court();save();C.requestPointerLock?.()?.catch(()=>{})}
onkeydown=e=>{
 if(screen128){e.preventDefault();if(!e.repeat)key128(e.code);return}
 if(panel<0&&!transfer&&!calendarOpen&&!guide&&!ledger&&((mode==='menu'&&e.code==='KeyN')||(e.shiftKey&&e.code==='KeyT'&&['menu','temple','play','pause','intro','gift','reflect'].includes(mode)))){e.preventDefault();if(!e.repeat)open128('book');return}
 if(mode==='war'){e.preventDefault();K[e.code]=1;if(!e.repeat)war133.key(e.code);return}
 if(mode==='menu'&&e.code==='KeyW'&&!e.repeat&&panel<0&&!calendarOpen&&!transfer&&!guide&&!ledger&&!retrace){war133.enter();return}
 if(mode==='temple'){e.preventDefault();K[e.code]=1;if(!e.repeat)temple116.key(e.code);return}
 if(mode==='menu'&&e.code==='KeyJ'&&panel<0&&!calendarOpen&&!transfer&&!guide&&!ledger&&!retrace){temple116.enter();return}
 if(fall94){if(!e.repeat&&['Enter','Escape'].includes(e.code))fall94=null;return}if(e.code=='Tab')e.preventDefault();K[e.code]=1;if(retrace){e.preventDefault();if(!e.repeat||e.code!=='KeyH')traceStep(e.code);return}if(e.repeat)return
 let k=e.code
 if(song96){if(k==='KeyX')export96();else song96=null;return}
 if(complete96()&&panel<0&&!guide&&!ledger&&!folio&&!chronicle){
 if(k==='KeyX'){export96();return}
 if(k==='KeyR'){song96={age:0,last:-1};return}
 }
 if(pick86>=0){
 e.preventDefault()
 let i=keys86.indexOf(Number(k.slice(5)))
 if(k==='Escape')close86(false)
 else if(k==='Enter')close86(true)
 else if(k==='ArrowLeft')cycle86(-1)
 else if(k==='ArrowRight')cycle86(1)
 else if(k.startsWith('Digit')&&i>=0){pick86=i;close86(true)}
 return
 }
 if(k==='Enter'&&ready86()){pick86=spell;down=false;return}
 if(mode==='wheel'){
 e.preventDefault()
 if(k==='Escape')close78(true)
 else if(['KeyW','KeyD','KeyS','KeyA'].includes(k)){
 let i=['KeyW','KeyD','KeyS','KeyA'].indexOf(k)
 point78(53*sin(i*pi/2),-53*cos(i*pi/2))
 }
 return}
 if(canWheel()&&['Backquote','BracketLeft','BracketRight'].includes(k)){
 e.preventDefault()
 if(k==='Backquote')open78('key')
 else cycle78(k==='BracketLeft'?-1:1)
 return}
 if(mode==='escort'){e.preventDefault();escortKey(k);return}
 if(mode==='routes'){e.preventDefault();routeChoice(k);return}
 if(mode==='verse'){e.preventDefault();verseKey(k);return}
 if(mode==='relayEnd'){if(/^Digit[1-7]$/.test(k))retryHall(+k[5]-1);else if(k==='Enter')startRelay();else if(k==='Escape')mode='study';return}
 if(mode==='provision'){gateChoice(k.replace(/^Key|^Digit/,''));return}
 if(mode==='intro'&&boss.gift&&/^Digit[123]$/.test(k)){chooseShard(+k[5]);return}
 if(calendarOpen){dayChoice(k);return}
 if(mode==='menu'&&!transfer&&panel<0&&k==='KeyG'){calendarOpen=true;return}
 if(transfer){if(k==='Escape')transfer=null;else if(k==='Enter')acceptJourney();return}
 if(mode==='menu'&&panel<0&&k==='KeyI'){ferry();return}
 if(panel>=0){e.preventDefault();panelKey(k);return}
 if((k==='KeyO'||k==='Slash')&&!guide&&!ledger&&['menu','pause','play'].includes(mode)){
 e.preventDefault();panelSwitch(k==='Slash'?1:0);return}
 if(mode==='lamps'){
 if(k==='Escape')mode='play'
 if(k==='KeyH')hint=lampHint()
 if(k==='KeyR'){lights=initialLights(altar);hint=-1}
 if(/^Digit[1-7]$/.test(k))touchLamp(+k[5]-1)
 return}
 if(mode==='play'&&!guide&&!ledger&&!atlas&&!duel&&k==='KeyB'){petition();return}
 if(mode==='freed'){if(k=='Enter')leaveSong();return}
 if(mode==='song'){
 if(k=='Escape')leaveSong()
 else if(k=='KeyR')listen()
 else if(k=='KeyM'){muted=!muted;storePrefs()}
 else if(/^Digit[1-4]$/.test(k))answerSong(Number(k[5])-1)
 return}
 if(chronicle){
 if(['KeyK','Escape','KeyH'].includes(k)){ledger=chronicle=false;return}
 if(k==='KeyX')printCard()
 if(/^Digit[1-7]$/.test(k))selectedSky=+k[5]-1
 if(k==='ArrowDown'||k==='ArrowUp')selectedSky=(selectedSky+(k==='ArrowDown'?1:6))%7
 if(k==='Enter'){chronicle=false;folio=true;folioPage=selectedSky;if(canReturn(folioPage))revisit()}
 return}
 if(k==='KeyK'&&!trial&&!guide&&!folio&&['play','pause','win'].includes(mode)){
 ledger=chronicle=true;selectedSky=n;down=false;return}
 if(folio){
 if(k==='Enter'){revisit();return}
 if(['KeyL','Escape','KeyH'].includes(k)){folio=ledger=false;return}
 if(k==='ArrowRight')folioPage=(folioPage+1)%8
 if(k==='ArrowLeft')folioPage=(folioPage+7)%8
 if(/^Digit[1-8]$/.test(k))folioPage=+k[5]-1
 return}
 if(k==='KeyL'&&!trial&&!guide&&['play','pause','win'].includes(mode)){
 folio=ledger=true;folioPage=leaves===127?7:n;down=false;return}
 if(k=='KeyH'&&!guide&&['play','pause','win'].includes(mode)){ledger=!ledger;inspect=max(0,vows.length-1);down=false;return}
 if(ledger){if(k=='ArrowDown')inspect=(inspect+1)%7;if(k=='ArrowUp')inspect=(inspect+6)%7;return}
 if(mode=='gift'){if(k=='Digit1'||k=='Digit2')choose(+k.slice(-1));return}
 if(mode==='menu'&&k==='KeyU'){mode='study';result='';return}
 if(mode==='study'){
 if(k==='KeyF'&&keeperDrill&&!board){startRelay();return}
 if(k==='KeyG'){keeperDrill=!keeperDrill;result='';return}
 if(k==='KeyR'||(board&&k==='Escape')){board=!board;return}
 if(k==='Escape')mode='menu'
 if(k==='Enter'){rehearse();return}
 if(k==='Space')late=!late
 if(/^Digit[1-7]$/.test(k))pick=+k[5]-1
 if(k==='ArrowUp'||k==='ArrowDown')pick=(pick+(k==='ArrowUp'?6:1))%7
 result='';return
 }
 if(practice&&mode==='pause'&&k==='KeyQ'&&!ledger&&!guide){if(repeatHall){endRepeat(true);return}gauntlet=false;practice=false;mode='study';until=0;return}
 if(mode=='menu'&&k=='KeyT'){begin(undefined,true);return}
 if(mode=='menu'&&k=='KeyY'&&slots[3]){loadSlot(3);return}
 if(k=='KeyJ'&&['play','pause'].includes(mode)){
 guide=!guide;inspect82=0;down=false
 if(guide){if(aimed&&book[pageOf(aimed)]>=0)leaf=pageOf(aimed);save()}
 return}
 if(guide){if(k==='ArrowUp'||k==='ArrowDown'){e.preventDefault();inspect82=(inspect82+(k==='ArrowUp'?1:7))%8;return}if(k=='ArrowLeft'||k=='KeyA')turn(-1);if(k=='ArrowRight'||k=='KeyD')turn(1);if(k=='Escape')guide=false;return}
 if(k=='KeyX'&&mode=='pause'){carry();return}
 if(k=='KeyF'&&['pause','play'].includes(mode)){save(1);return}
 if(mode=='menu'){
 if(k=='KeyB'&&slots[2]){loadSlot(2);return}
 if(k=='KeyD'){rank=(rank+1)%3;return}
 if(k=='KeyC'||k=='KeyV'){loadSlot(+(k=='KeyV'));return}}
 if(!atlas&&canRecall()&&(k==='KeyV'||k==='KeyY')){returnTravel(k);return}
 if(mode==='play'&&!atlas&&nav?.hidden?.length===3&&k==='KeyN'){
 mode='verse';down=false;until=0;document.exitPointerLock?.();return}
 if(mode==='play'&&!atlas&&nav?.hidden&&k==='KeyG'){listenVeil();return}
 if(mode==='play'&&!atlas&&nav?.chests&&!duel&&!trial&&!practice&&k==='Digit0'){
 mode='escort';down=false;until=0;document.exitPointerLock?.();return}
 if(mode==='play'&&!atlas&&nav?.chests&&k==='KeyC'){huntChest();return}
 if(mode==='play'&&nav?.locks&&!duel&&k==='KeyX'){seekLock();return}
 if(mode==='play'&&nav&&!duel&&k==='KeyT'){trackPair();return}
 if(mode=='play'&&atlas&&nav&&!duel){
 if(k==='KeyR'&&nav.hidden){showRoutes();return}
 if(k==='KeyC'){huntCrown();return}
 nav.notice='';if(paths[k]){scout(k);return}
 if(k=='KeyG'||k=='KeyI'||k=='Digit0')nav.target=null
 if(k=='Digit0'){seek=false;return}
 if(/^Digit[1-5]$/.test(k)){selectSite(Number(k[5])-1);return}
 if(k=='Enter'){jump();return}
 }
 if(mode=='play'&&atlas&&k=='KeyG'){seek=seek!==true&&items.some(o=>o.k=='lotus');return}
 if(mode=='play'&&atlas&&k=='KeyI'){seek=seek!=='ibis'&&items.some(o=>o.k==='cage')?'ibis':false;return}
 if(mode=='play'&&!atlas&&k=='KeyI'){if(nearby())listen();else notifyPlayer('Tab then I to find the ibis');return}
  if(mode=='reflect'){if(k=='Digit1'||k=='Digit2')discern(+k.slice(-1));return}
 if(mode==='shore'){
 if(/^Digit[0-7]$/.test(k)){let id=+k[5];shore.to=id?lightsOfHome[id-1].slice():[320,177];return}
 if(k==='Escape')mode='win';if(k==='Enter')shoreAction();return}
 if(mode=='threshold'){if(k=='Enter')crossRiver();return}
 if(mode=='play'){
 if(k==='KeyU'&&!atlas&&nav&&!duel){
 if(nav.target?.key==='KeyU'){nav.target=null;nav.notice='';notifyPlayer('Feather trail off')}
 else if(items.some(o=>o.k==='quill'))scout('KeyU')
 else notifyPlayer('No feathers left on this floor')
 return
 }
 if(k=='Tab'){atlas=!atlas;down=false;if(atlas&&document.pointerLockElement)document.exitPointerLock();return}if(atlas&&k!='KeyP')return
 if(['Digit1','Digit2','Digit3'].includes(k))spell=Number(k.slice(-1))-1
 if(k==='Digit8'||k==='Digit9'){spell=k==='Digit8'?3:4;notifyPlayer(spell===3?'Prism   /   Pierce up to four':'Siphon   /   Drain life within 3.5 steps')}
 if(/^Digit[4-7]$/.test(k)){riverGift(+k[5]-3);return}
 if(k=="KeyZ"){dash();return}
 if(k==='KeyC'&&duel){callChorus();return}
 if(k=='KeyQ'){if(e.shiftKey){if(!e.repeat)cast130()}else invoke();return}
 if(k=='KeyR'&&relics&&!ward){relics--;ward=vows[4]===1?8:5;shots=[];sound('dsfirxpl')}
 }
 if(k=='KeyM'){muted=!muted;storePrefs()}
 if(mode=='menu'){if(k=='KeyL'){
 replayRun()
 return}
 if(k=='Digit1'||k=='ArrowUp')hero=0;if(k=='Digit2'||k=='ArrowDown')hero=1;if(k=='Enter')begin()}
 else if(mode=='win'){if(k=='Enter'){if(trial)mode='menu';else open128('end')}}
 else if(mode=='intro'&&k=='Enter')mode='play'
 else if(mode=='dead'&&k=='Enter'){returns++;ritual=null;if(duel){court();mode='play'}else {mode='play';hp=lifeLimit();shots=[];x=home.x;y=home.y;a=-pi/2;ward=4;rush.silk=0;mana=max(mana,reserve());cd=0;down=false}}
 else if(k=='KeyQ'&&mode!='play'){save();mode='menu';until=0}
 else if(k=='KeyP'&&['play','pause'].includes(mode)){mode=mode=='play'?'pause':'play';save()}}
onkeyup=e=>{K[e.code]=0;if(e.code==='Backquote'&&wheel78?.button==='key')close78()}
C.oncontextmenu=e=>e.preventDefault()
C.onmousedown=e=>{
 if(screen128){let u=e.offsetX*640/C.clientWidth,v=e.offsetY*360/C.clientHeight
 key128(screen128==='fire'?(v>=242&&v<=307?'Digit'+(1+min(2,floor(u/215))):'Escape'):screen128==='book'?(v<78?(u<320?'Digit1':'Digit2'):v>304?'Escape':u<320?'ArrowLeft':'ArrowRight'):v>320&&screen128==='rite'?'Escape':'Enter');return}
 if(mode==='war'){war133.click(e.offsetX*640/C.clientWidth,e.offsetY*360/C.clientHeight,e.button);return}
 if(mode==='temple'){temple116.click(e.offsetX*640/C.clientWidth,e.offsetY*360/C.clientHeight);return}
 if(song96){song96=null;return}if(fall94){fall94=null;return}
 if(pick86>=0){if(e.button===0)close86(true);else if(e.button===2)close86(false);return}
 if(wheel78)return
 if(e.button===1&&canWheel()){e.preventDefault();open78('mouse');return}
 if(folio||chronicle)return
 let px=e.offsetX*640/C.clientWidth,py=e.offsetY*360/C.clientHeight
 if(mode==='escort'){
 if(py>=94&&py<=317)for(let i=0;i<4;i++)if(abs(px-92-152*i)<=72)escortKey('Digit'+(i+1))
 if(py>337)escortKey('Escape')
 return}
 if(mode==='routes'){
 if(preview72){
 if(px>=404&&py>=258&&py<285)routeChoice('KeyS')
 else if(py>=321)routeChoice(px<195?'ArrowLeft':px>440?'ArrowRight':'Escape')
 else if(px>=404&&py>=287&&py<318)routeChoice('Enter')
 return}
 if(py>=311&&py<=334){routeChoice('KeyP');return}
 if(px>=24&&px<616&&py>=86&&py<311)routeChoice('Digit'+(1+floor((py-86)/25)))
 if(py>334)routeChoice(px<180?'KeyR':'Tab')
 return}
 if(mode==='verse'){
 if(py>=260&&py<=302)for(let i=0;i<4;i++)if(abs(px-161-106*i)<49)verseKey('Digit'+(i+1))
 if(py>=330)verseKey(px<260?'Backspace':px<360?'KeyR':'Escape')
 return}
 if(calendarOpen){
 if(archiveView){if(py>314)dayChoice(px<160?'ArrowLeft':px<350?'KeyX':px<500?'ArrowRight':'Escape');return}
 if(py<65&&px>490){dayChoice('KeyR');return}
 if(py>=198&&py<=228)dayChoice(px<320?'Digit1':'Digit2')
 if(py>=236&&py<=263)dayChoice('KeyC')
 if(py>=292&&py<=327)dayChoice(px<400?'Enter':'Escape')
 return}
 if(mode==='menu'&&!transfer&&panel<0&&px>=330&&px<=610&&py>=5&&py<=29){war133.enter();return}
 if(mode==='menu'&&!transfer&&panel<0&&px>=30&&px<=322&&py<=29){open128('book');return}
 if(mode==='menu'&&!transfer&&panel<0&&px>=320&&px<=620&&py>=155&&py<=195){temple116.enter();return}
 if(mode==='menu'&&!transfer&&panel<0&&px>=320&&py>=198&&py<=223){calendarOpen=true;return}
 if(transfer){if(py>=284&&py<=317){if(px>=55&&px<=300)acceptJourney();if(px>=340&&px<=585)transfer=null}return}
 if(mode==='menu'&&panel<0&&px>=320&&py>=226&&py<=251){ferry();return}
 if(mode==='shore'){
 if(shore.lit===127&&hypot(px-320,py-177)<40&&hypot(shore.u-320,shore.v-177)<40)shoreAction()
 else shore.to=[px,py]
 return}
 if(mode==='lamps'){
 for(let i=0;i<7;i++){let [u,v]=lampPos(i);if(hypot(px-u,py-v)<24){touchLamp(i);break}}
 return}
 if(panel<0&&mode==='menu'&&px<320&&py<61){mode='study';result='';return}
 if(mode==='relayEnd'){if(py>=99&&py<274)retryHall(floor((py-99)/25));else if(py>317){if(px<235)startRelay();else if(px>418)mode='study'}return}
 if(mode==='study'){
 if(keeperDrill&&!board&&py>=300&&py<318){startRelay();return}
 if(board){
 if(py>=101&&py<283){pick=floor((py-101)/26);result=''}
 if(py>310){if(px<260)board=false;else if(px<430){late=!late;result=''}else rehearse()}
 return}
 if(py<78){if(px<290){keeperDrill=!keeperDrill;result=''}else board=true;return}
 if(px<214&&py>=83&&py<300){pick=floor((py-83)/31);result=''}
 if(py>308){if(px<255){late=!late;result=''}else if(px<406)rehearse();else mode='menu'}
 return}
 if(mode==='provision'){
 if(py>336)gateChoice('F')
 if(py>=300&&py<=336)gateChoice(px<313?'R':'Enter')
 if(py>=93&&py<93+29*gateList().length&&px>=29&&px<=611)gateChoice(gateList()[floor((py-93)/29)][3])
 return}
 if(panel>=0){panelClick(px,py);return}
 if(mode=='menu'&&py>=335){panelSwitch(px<320?0:1);return}
 if(mode=='pause'&&!ledger&&!guide&&py>315){panelSwitch(px<320?0:1);return}

 if(mode==="play"&&atlas&&!ledger&&!guide){mapClick(e);return}
 if(mode==='freed'){leaveSong();return}
 if(mode==='song'){let u=e.offsetX*640/C.clientWidth,v=e.offsetY*360/C.clientHeight
 for(let j=0;j<4;j++)if(hypot(u-170-100*j,v-250)<32)answerSong(j)
 return}
if(e.button===2){dash();return}if(ledger)return
 if(mode=='gift'){let u=e.offsetX*640/C.clientWidth,v=e.offsetY*360/C.clientHeight;if(v>=122&&v<=303){if(u>=25&&u<=315)choose(1);if(u>=325&&u<=615)choose(2)}return}
 if(guide){turn(e.offsetX<C.clientWidth/2?-1:1);return}if(mode=='reflect'){let v=e.offsetY*360/C.clientHeight;if(v>=206&&v<282)discern(v<244?1:2);return}
 if(mode=='threshold'){crossRiver();return}
 if(mode=='intro'){if(boss.gift&&e.offsetY*360/C.clientHeight<65){chooseShard(2+Math.round((e.offsetX*640/C.clientWidth-320)/205));return}mode='play';return}if(mode=='menu'){let v=e.offsetY*360/C.clientHeight,u=e.offsetX*640/C.clientWidth;if(u>=320&&v>=278){loadSlot(+(v>=305));return}
 if(u>=320&&v>=252&&slots[2]){loadSlot(2);return}
 if(u>=320)return
 if(v>=196&&v<217){if(slots[3]&&u>=176)loadSlot(3);else begin(undefined,true);return}if(v>168&&v<199&&u<320){rank=(rank+1)%3;return}if(v>=220&&v<302)hero=+(v>=261);else if(v>=302){if(u<176)begin();else replayRun()}}else if(mode=='play'&&!atlas){down=true;if(!document.pointerLockElement)C.requestPointerLock?.()?.catch(()=>{})}}
onmouseup=e=>{if(e.button===1&&wheel78?.button==='mouse')close78();if(!e.button)down=false}
onmousemove=e=>{if(screen128)return;if(mode==='war'){war133.move(e.offsetX*640/C.clientWidth,e.offsetY*360/C.clientHeight);return}if(pick86>=0)return;if(wheel78){
 if(document.pointerLockElement)point78(wheel78.u+e.movementX,wheel78.v+e.movementY)
 else{let b=C.getBoundingClientRect();point78((e.clientX-b.left)*640/b.width-320,(e.clientY-b.top)*360/b.height-177)}
 return}if(panel<0&&!ledger&&!guide&&!atlas&&document.pointerLockElement&&mode=='play')a+=e.movementX*.003*settings[0]/5}
onblur=()=>{if(mode==='war')war133.pause();close86(false);if(wheel78)close78(true);if(mode=='play')mode='pause';save();down=false;for(let k in K)K[k]=0}
Promise.all(Object.values(I).filter(i=>i.decode).map(i=>i.decode())).then(()=>requestAnimationFrame(frame))
