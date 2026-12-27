let fabric104
const roof104=document.createElement('canvas')
roof104.width=640;roof104.height=180
const rafters104=roof104.getContext('2d'),panel104=rafters104.createImageData(640,180)
function ceiling104(c,s,o){
 if(!fabric104){
 let t=document.createElement('canvas');t.width=640;t.height=512
 let h=t.getContext('2d');h.drawImage(I.halls104,0,0);fabric104=h.getImageData(0,0,640,512).data
 }
 if(!o)return
 let buf=panel104.data;buf.fill(0)
 for(let j=30;j<180;j++){
 let d=(180-eyeLift)/(180-j)
 if(d>14)break
 let f=.93/(1+d*.135),u=x+c*d,v=y+s*d
 for(let i=0;i<640;i++){
 let h=(i-320)*d/330,U=u-h*s,V=v+h*c
 if(o.crypt&&habitat.crypts[floor(V)*W+floor(U)]!==o)continue
 if(abs(U-o.x-.5)>4.5||abs(V-o.y-.5)>4.5)continue
 let p=((o.id*128+(floor(V*64)&127))*640+384+(floor(U*64)&127))*4,q=(j*640+i)*4
 buf[q]=fabric104[p]*f;buf[q+1]=fabric104[p+1]*f;buf[q+2]=fabric104[p+2]*f;buf[q+3]=255
 }
 }
 rafters104.putImageData(panel104,0,0);g.drawImage(roof104,0,0)
}

