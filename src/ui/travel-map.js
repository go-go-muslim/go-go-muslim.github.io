/* src/ui/travel-map.js
   Region map: see where tasks wait (!) and fast-travel.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- MAP: see the regions, where tasks wait (!), and travel ---------- */
const REGIONS=[['Hamza\'s home',['home','bedroom'],['home',6,6,'up']],['Nour Village',['village','joseph'],['village',5,8,'down']],['The Mosque',['mosque'],['mosque',6,8,'up']],['Lookout Hill',['hill'],['hill',6,9,'up']],['Fields Road',['fields'],['fields',2,6,'right']],['The Quarter',['quarter','adam','driss'],['quarter',19,2,'down']],['Nour School',['school'],['school',4,7,'up']]];
function regionTasks(maps){let n=0;for(const d of NPCDEFS){if(!d.bang)continue;let a;try{a=d.at()}catch(e){a=null}if(a&&maps.includes(a[0])&&d.bang())n++}return n}
async function mapPanel(){
 if(G.ch>=5||['dream','haram','masa','arafah','mina'].includes(G.map)){await simplePanel(`<h2>${esc(tr('MAP'))}</h2><p>${esc(tr('You are far from home — the map is not available here.'))}</p>`);return null}
 const seen=G.seenMaps||{};let sel=0;const R2=REGIONS.map(r=>({r,open:r[1].some(m=>seen[m])||r[1].includes(G.map),here:r[1].includes(G.map),n:regionTasks(r[1])}));
 const draw=()=>{pan.innerHTML=closeBtn()+`<h2>${esc(tr('MAP'))}</h2><p>${esc(tr('Choose a place you have already visited to travel there. ! = someone is waiting for you.'))}</p><div class="maplist">`+R2.map((o,i)=>`<div class="${i===sel?'on':''}" data-i="${i}" style="padding:4px 6px;${i===sel?'background:#ffd84a;':''}">${o.open?esc(tr(o.r[0])):'???'}${o.here?' · '+esc(tr('you are here')):''}${o.n?' <b style="color:#d03030">!</b>':''}</div>`).join('')+`</div>`;pan.hidden=false};
 draw();pan.onclick=e=>{const dd=e.target.closest('[data-i]');if(dd&&keyWait){sel=+dd.dataset.i;draw();const w=keyWait;keyWait=null;w('a')}};
 try{for(;;){const k=await waitKey();if(k==='up'){sel=(sel+R2.length-1)%R2.length;sfx('blip')}else if(k==='down'){sel=(sel+1)%R2.length;sfx('blip')}else if(k==='b'||k==='start')return null;else if(k==='a'){const o=R2[sel];if(!o.open||o.here){sfx('no');continue}sfx('ok');return o.r[2]}draw()}}
 finally{pan.onclick=null;pan.hidden=true}}
