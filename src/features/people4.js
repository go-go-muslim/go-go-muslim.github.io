/* src/features/people4.js
   The creator's new people sheet (assets/art/people4.png, cut by tools/cut-people4.py: 15 people, each standing,
   lying, sitting on the floor and on a chair). These people have a front view only, used for every direction
   (they stand still); sitting is made from the standing figure like the other sheets.
   Given to the people of the fields and of the darih of Sidi Lahcen:
   - Fields Road: Ilyas the farmer (man in the brown waistcoat), Yassine the shepherd (the boy with brown hair while
     Hamza is a child, the bearded man in blue with a keffiyeh when they are grown up);
   - the darih: Ssi Kharkhouri the keeper (the man with the moustache and the apron, so he never looks like Grandpa), Si Kaddour (bearded man in green), Lalla Fatna
     (navy hijab), Lalla Zohra (pink hijab), Lalla Shama the candle seller (old woman in the white hijab), and the
     two visitors (the old man in the white turban, who comes once Grandpa has gone home, and the man in blue).
   - Nour School: Ms. Salma (navy hijab), Sara (girl in the lilac hijab), Lina (the same girl in green), Youssef (boy in the white cap).
   (All files share one scope and load in the order of src/manifest.json.) */
const P4={};
for(let i=0;i<15;i++)C2LOOK[130+i]='p4n'+i;
ARTP.then(()=>loadImg('people4','art/people4.png')).then(()=>{const im=IMG.people4;if(!im)return;
 for(const [k,[x,y,w,h]] of Object.entries(P4DATA)){const c=mkc(w,h);c.getContext('2d').drawImage(im,x,y,w,h,0,0,w,h);P4[k]=c}
 for(let i=0;i<15;i++){const st=P4['p'+i+'_0'];if(st)p4look('p4n'+i,st)}
 /* two recoloured variants: Lalla Fatna (maroon instead of navy) and Lina (green instead of lilac and pink) */
 if(P4.p3_0)p4look('p4n3b',p4recolor(P4.p3_0,(h,s)=>h>.55&&h<.76&&s>.18?(h+.33)%1:null));
 if(P4.p7_0)p4look('p4n7b',p4recolor(P4.p7_0,(h,s)=>h>.72&&h<.965&&s>.2?h-.45:null))});
function p4look(n,st){for(let k=0;k<9;k++)C2[n+k]=st;for(const k of [6,7,8])C2[n+'L'+k]=st;
 const w=st.width,h=st.height,top=Math.round(h*.64),ft=Math.round(h*.16),c=mkc(w,top+ft),x=c.getContext('2d');
 x.drawImage(st,0,0,w,top,0,0,w,top);x.drawImage(st,0,h-ft,w,ft,0,top,w,ft);C2[n+'sitF']=c;
 const b=mkc(w,Math.round(h*.72));b.getContext('2d').drawImage(st,0,0,w,b.height,0,0,w,b.height);C2[n+'sitB']=b}
function p4recolor(c,fn){const o=mkc(c.width,c.height),x=o.getContext('2d');x.drawImage(c,0,0);const d=x.getImageData(0,0,c.width,c.height),a=d.data;
 for(let i=0;i<a.length;i+=4){if(!a[i+3])continue;const r=a[i]/255,g2=a[i+1]/255,b=a[i+2]/255,mx=Math.max(r,g2,b),mn=Math.min(r,g2,b),dl=mx-mn;if(dl<.08)continue;
  let h=mx===r?((g2-b)/dl)%6:mx===g2?(b-r)/dl+2:(r-g2)/dl+4;h=((h/6)%1+1)%1;const nh=fn(h,dl/mx,mx);if(nh==null)continue;
  const H=((nh%1)+1)%1*6,C=dl,X=C*(1-Math.abs(H%2-1)),m=mx-C;let [R,G2,B]=H<1?[C,X,0]:H<2?[X,C,0]:H<3?[0,C,X]:H<4?[0,X,C]:H<5?[X,0,C]:[C,0,X];
  a[i]=(R+m)*255;a[i+1]=(G2+m)*255;a[i+2]=(B+m)*255}
 x.putImageData(d,0,0);return o}
C2LOOK[145]='p4n3b';C2LOOK[146]='p4n7b';
{const set=(id,get)=>{const d=NPCDEFS.find(n=>n.id===id);if(d)Object.defineProperty(d,'look',{get,set:()=>{},configurable:true})};
 const yassineLook=()=>({f:kid()?138:132});
 set('ilyas',()=>({f:140}));set('yassine',yassineLook);LK.ilyas=()=>({f:140});LK.yassine=yassineLook;
 for(const [id,f] of [['hmad',144],['kaddour',131],['vis2',132],['fatna',145],['zohra',134],['shama',135],['vis1',130],['teacher',133],['stuA',146],['stuB',137],['stuC',136]]){set(id,()=>({f}));if(LK[id])LK[id].f=f}}
