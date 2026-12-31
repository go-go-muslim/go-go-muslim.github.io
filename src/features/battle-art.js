/* src/features/battle-art.js
   Battle art from the creator's sheets (Dec 31, tools/cut-battle.py):
   - Hamza seen from behind, whole, standing just above the text box, in the pose of what he is doing
     (battle.pose, set by battle.js and battle-dangers.js; "hit" while he is being hit);
   - the vices as ghosts: idle, attacking (battle.foeAtk), hit, and fading away in the hit pose.
   The old drawings stay as the fallback while the picture loads.
   (All files share one scope and load in the order of src/manifest.json.) */
const BART={};
ARTP.then(()=>loadImg('battleArt','art/battle.png')).then(()=>{const im=IMG.battleArt;if(!im)return;
 for(const k in BATTLEDATA){const [x,y,w,h]=BATTLEDATA[k];const c=mkc(w,h);c.getContext('2d').drawImage(im,x,y,w,h,0,0,w,h);BART[k]=c}});
function bartDraw(k,x,y,alpha){const c=BART[k],d=BATTLEDATA[k];if(!c)return false;const a=g.globalAlpha;if(alpha!=null)g.globalAlpha=a*alpha;
 g.imageSmoothingEnabled=true;g.drawImage(c,x-d[4]/2,y-d[5]/2,d[2]/2,d[3]/2);g.imageSmoothingEnabled=false;g.globalAlpha=a;return true}
function battleHeroPose(b){if(b.meHitT>clock)return 'hit';if(b.pose)return b.pose;
 const D=b.danger&&DANGER[b.danger];return D&&D.acts.includes('staff')&&G.bag&&G.bag.staff?'staffReady':'ready'}
function drawBattleHero(b,sh,ent){return bartDraw('h_'+battleHeroPose(b),42+sh-ent*80,95)}
{const _dv=drawVice;drawVice=function(id,x,y,t,hit){if(!BART['g_'+id+'0'])return _dv(id,x,y,t,hit);
 const f=hit||(battle&&battle.faint)?2:battle&&battle.foeAtk>clock?1:0,bob=f===2?Math.round(Math.sin(t/45)*1.5):Math.sin(t/300)*2;
 bartDraw('g_'+id+f,x+24+(f===2?bob:0),y+47+(f===2?0:bob))}}
/* long vice names (the 22 new vices, and French) stay on one line in the foe's box */
{const _bars=bars;bars=function(){_bars();const el=$('#fn');if(el){const n=el.textContent.length;el.style.fontSize=n>20?'.52em':n>14?'.72em':'';el.style.whiteSpace=n>14?'nowrap':''}}}
