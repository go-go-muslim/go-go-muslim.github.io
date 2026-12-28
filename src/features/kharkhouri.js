/* src/features/kharkhouri.js
   Ssi Kharkhouri, the keeper of the shrine, in his patchwork djellaba (the creator's walking sheet), and the big
   figures of the Tawhid vs Shirk battle (assets/art/darih-battle.png, cut by tools/cut-darih-battle.py):
   - Grandpa, facing right: calm while he listens; hand on his heart for his first words; glowing hands while he
     recites the verse; then his finger raised to the sky or pointing at the keeper as he explains; relief at the end;
   - Ssi Kharkhouri, facing left: smug with his arms crossed; arguing, then angry as he loses ground; staggering
     back when a verse hits him; worried, clutching his jar, when he has no answer left; running away in a puff of
     dust when he gives up.
   Both stand on the courtyard ground of the darih backdrop, feet on the same spot whatever their arms do.
   (All files share one scope and load in the order of src/manifest.json.) */
const DB={};
C2LOOK[117]='kharkhouri';
ARTP.then(()=>loadImg('darihBattle','art/darih-battle.png')).then(()=>{const im=IMG.darihBattle;if(!im)return;
 for(const [k,[x,y,w,h]] of Object.entries(DBDATA)){const c=mkc(w,h);c.getContext('2d').drawImage(im,x,y,w,h,0,0,w,h);DB[k]=c;if(k.startsWith('kharkhouri'))C2[k]=c}
 for(const i of [6,7,8])C2['kharkhouriL'+i]=mirror(C2['kharkhouri'+i]);
 const st=C2.kharkhouri0,bk=C2.kharkhouri3,w=st.width,h=st.height,top=Math.round(h*.64),ft=Math.round(h*.16),c=mkc(w,top+ft),x=c.getContext('2d');
 x.drawImage(st,0,0,w,top,0,0,w,top);x.drawImage(st,0,h-ft,w,ft,0,top,w,ft);C2.kharkhouriSitF=c;
 const b=mkc(bk.width,Math.round(bk.height*.72));b.getContext('2d').drawImage(bk,0,0,bk.width,b.height,0,0,bk.width,b.height);C2.kharkhouriSitB=b});
{const d=NPCDEFS.find(n=>n.id==='hmad');if(d)Object.defineProperty(d,'look',{get:()=>({f:117}),set:()=>{},configurable:true});if(LK.hmad)LK.hmad.f=117}
function dbBlit(k,X,Y,a=1){const c=DB[k];if(!c)return;const fx=DBDATA[k][4]/2,w=c.width/2,h=c.height/2;
 g.fillStyle=`rgba(40,30,20,${.25*a})`;g.beginPath();g.ellipse(X,Y,13,2.6,0,0,7);g.fill();
 g.save();g.globalAlpha=a;g.drawImage(c,Math.round(X-fx),Math.round(Y-h),w,h);g.restore()}
function drawBattleFigures(t,st){if(!DB.gp0||!DB.kh0)return false;
 const beams=st.fx.filter(f=>f.k==='beam').length,breathe=Math.round(Math.sin(t/420)*.6);
 /* Grandpa, left of the door */
 const gp=st.vanish?5:st.glow>t?3:st.who==='gp'?(beams===0?4:beams%2?1:2):0;dbBlit('gp'+gp,47,112+breathe);
 /* Ssi Kharkhouri, under the fig tree */
 const van=st.vanish?Math.min(1,(t-st.vanish)/1600):0;if(van>=1)return true;
 let kh,x=115,a=1;
 if(st.vanish){kh=5;x+=van*55;a=1-van*.85;if(R()<.5)st.fx.push({k:'dust',t0:t,d:500,x:x+6,y:113})}
 else if(st.hitFoe>t){kh=3;x+=Math.sin(t/25)*2.4}
 else if(st.who==='foe')kh=st.foeHP>=67?1:st.foeHP>0?2:4;
 else kh=st.foeHP>=50?0:4;
 dbBlit('kh'+kh,x,113,a);
 for(const f of st.fx){if(f.k!=='dust')continue;const k=(t-f.t0)/f.d;if(k<0||k>1)continue;g.fillStyle=`rgba(225,210,180,${.6*(1-k)})`;g.beginPath();g.arc(f.x+k*6,f.y-2-k*5,2+k*4,0,7);g.fill()}
 return true}
