/* src/world/souk2.js
   A livelier souk. Hajj Mbarek the butcher (in his apron) and his neighbours — Si Brik's poultry and
   Lalla Zineb's vegetables — keep their stalls open every day, with two new merchants beside them:
   Ba Hmed the carpet seller and Ammi Bouchaib's msemen cart. On Sunday (Souk al-Had) the whole market
   opens as before. The stalls use the creator's new pictures from assets/art/atlas2.png.
   (All files share one scope and load in the order of src/manifest.json.) */
const SOUK_DAILY=new Set(['meat','poultry','veg2']);
const stallIsOpen=s=>soukOpen()||SOUK_DAILY.has(s.who);
Object.assign(A2,{stVeg:[2,445,62,70],stFruit:[69,445,62,70],stRed:[137,445,83,71],stSpice:[222,444,75,72],stRugs:[305,439,81,76],stCart:[1037,648,58,51]});
const STALL_PIC={veg:'stVeg',fruit:'stFruit',bread:'stRed',spice:'stSpice',meat:'stRed',poultry:'stVeg',veg2:'stFruit'};
function a2Stall(key,x,y){const c=SP[key];if(!c)return false;const w=32,h=w*c.height/c.width;g.drawImage(c,x,y+16-h,w,h);return true}
SOUK.stalls.forEach((s,i)=>{const st=NPCDEFS.find(n=>n.id==='stall'+i),se=NPCDEFS.find(n=>n.id==='seller_'+s.who);
 if(st){const d0=st.draw;st.draw=(x,y)=>{if(!(stallIsOpen(s)&&a2Stall(STALL_PIC[s.kind],x,y)))d0(x,y)};
  st.talk=async()=>stallIsOpen(s)?sellerTalk(s.who):say(`The stall is covered with a tarp. Souk al-Had is on Sunday — come back then!`)}
 if(se)se.at=()=>stallIsOpen(s)?['souk',s.x+2,s.y,'down']:null});
/* the sellers' new faces */
for(const [who,f] of [['poultry',31],['veg2',14],['fruit',12],['spice',26]]){SELLERS[who][1]={f};const d=NPCDEFS.find(n=>n.id==='seller_'+who);if(d)d.look={f}}
/* two new merchants on the daily row */
set(MAPS.souk,18,13,'H');set(MAPS.souk,19,13,'H');set(MAPS.souk,23,13,'H');set(MAPS.souk,24,13,'H');
N('stall_rugs',{still:1,at:()=>['souk',18,13,'down'],draw:(x,y)=>a2Stall('stRugs',x,y),talk:()=>carpetTalk()});
N('seller_rugs',{look:{f:30},still:1,at:()=>['souk',20,13,'down'],talk:()=>carpetTalk()});
N('stall_cart',{still:1,at:()=>['souk',23,13,'down'],draw:(x,y)=>a2Stall('stCart',x,y),talk:()=>cartTalk()});
N('seller_cart',{look:{f:7},still:1,at:()=>['souk',25,13,'down'],talk:()=>cartTalk()});
async function carpetTalk(){await say(pick([`Carpets from the Middle Atlas, knotted by hand — one knot at a time, for months!`,`A prayer rug? Here is a beautiful one. Remember: Allah looks at your heart, not at your rug.`,`My grandfather sold carpets in this souk, and his grandfather before him.`]),`Ba Hmed`)}
async function cartTalk(){await heal(pick([`Msemen with honey, hot from the pan! Take one, my son — bismillah. (Nur restored.)`,`Harira on Fridays, msemen every day! (Nur restored.)`]))}
ARTP.then(()=>loadImg('atlas2','art/atlas2.png')).then(()=>{if(!IMG.atlas2)return;for(const k of ['stVeg','stFruit','stRed','stSpice','stRugs','stCart'])SP[k]=cutA2(k)});
