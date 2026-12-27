const C=document.querySelector('canvas'),g=C.getContext('2d'),data=ASSETS,I={},K={},pi=Math.PI,{cos,sin,hypot,abs,floor,min,max}=Math
g.imageSmoothingEnabled=false
for(let k in data){I[k]=k.startsWith('ds')?new Audio:new Image;I[k].src=data[k]}
let mode='menu',hero=0,n=0,x,y,a,hp,cd,fire,flash,hurt,t=0,mobs,shots,map,gate,down=false,muted=false,prev=0,msg='',timer=0
const gold='#ffce70',white='#fff0c8',jade='#61ffca',ink='#0b0919',
walls='stonew1 mwall1_1 brbrick mossrock brick2 redrock marble1'.split(' ')
let W=39,H=31,atlas=false,total=0
let run=1,home,links
