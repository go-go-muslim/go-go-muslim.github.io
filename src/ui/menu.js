/* src/ui/menu.js
   START menu and panels: album, journal, prayer times, settings.
   (All files share one scope and load in the order of src/manifest.json.) */

/* ---------- MENU & PANELS ---------- */
const menuEl=$('#menu'),pan=$('#pan');
async function openMenu(){menuOpen=true;busy++;sfx('sel');const items=['Map','Five Pillars','Iman Album','Names of Allah','Journal','Prayer times','Settings','Save','Close'];let sel=0;
 const draw=()=>{menuEl.innerHTML=items.map((t,i)=>`<div class="${i===sel?'on':''}" data-i="${i}">${esc(tr(t))}</div>`).join('');menuEl.hidden=false};
 menuEl.onclick=e=>{const d=e.target.closest('[data-i]');if(d&&keyWait){sel=+d.dataset.i;draw();const w=keyWait;keyWait=null;w('a')}};
 try{for(;;){draw();const k=await waitKey();if(k==='up'){sel=(sel+items.length-1)%items.length;sfx('blip')}else if(k==='down'){sel=(sel+1)%items.length;sfx('blip')}else if(k==='b'||k==='start')break;else if(k==='a'){sfx('sel');const it=items[sel];if(it==='Close')break;menuEl.hidden=true;
   if(it==='Map'){const r=await mapPanel();if(r){menuEl.hidden=true;pan.hidden=true;await go(...r);break}}else if(it==='Five Pillars')await pillarsPanel();else if(it==='Iman Album')await albumPanel();else if(it==='Names of Allah')await namesPanel();else if(it==='Journal')await journalPanel();else if(it==='Prayer times')await prayerPanel();else if(it==='Settings')await settingsPanel();else if(it==='Save'){menuEl.hidden=true;await toast(saveGame()?'Game saved':'Could not save in this browser')}}}}
 finally{menuEl.hidden=true;pan.hidden=true;menuOpen=false;busy--;keyWait=null}}
function closeBtn(){return `<button class="x" id="px">${esc(tr('Close (B)'))}</button>`}
/* D-pad control for a panel of form controls (Settings): ▲▼ move the highlight, ◀▶ change a list's
   value or a number (or move along a row of buttons), A presses a button / opens a file chooser /
   takes a list's next value, B closes. Clicking and tapping keep working as before. */
async function panNav(){
 const items=()=>[...pan.querySelectorAll('select,input,button')].filter(e=>e.offsetParent!==null&&!e.disabled);
 let i=items()[0]&&items()[0].id==='px'?1:0;   /* start on the first setting, not on Close */
 const mark=()=>{const L=items();pan.querySelectorAll('.navsel').forEach(e=>e.classList.remove('navsel'));if(!L.length)return;i=Math.max(0,Math.min(L.length-1,i));const el=L[i];el.classList.add('navsel');
  const r=el.getBoundingClientRect(),pr=pan.getBoundingClientRect();if(r.top<pr.top+8)pan.scrollTop-=pr.top+8-r.top;else if(r.bottom>pr.bottom-8)pan.scrollTop+=r.bottom-(pr.bottom-8)};
 const change=(el,d)=>{if(el.tagName==='SELECT'){const n=el.options.length;el.selectedIndex=(el.selectedIndex+d+n)%n;el.dispatchEvent(new Event('change'))}
  else if(el.type==='number'){const st=parseFloat(el.step)||1;el.value=String(+((parseFloat(el.value)||0)+d*Math.max(st,.1)).toFixed(4));el.dispatchEvent(new Event('change'))}};
 try{for(;;){mark();const k=await waitKey();if(k==='b')return;const L=items(),el=L[i];if(!el)continue;
  if(k==='up'){i--;sfx('blip')}else if(k==='down'){i++;sfx('blip')}
  else if(k==='left'||k==='right'){const d=k==='left'?-1:1;if(el.tagName==='BUTTON'){i+=d;sfx('blip')}else{change(el,LANG==='ar'&&el.tagName!=='SELECT'?-d:d);sfx('blip')}}
  else if(k==='a'||k==='start'){if(el.tagName==='SELECT'){change(el,1);sfx('sel')}else if(el.tagName==='BUTTON'||el.type==='file'){sfx('sel');el.click()}}}}
 finally{pan.querySelectorAll('.navsel').forEach(e=>e.classList.remove('navsel'))}}
async function simplePanel(html){pan.innerHTML=closeBtn()+html;pan.hidden=false;pan.scrollTop=0;let closed=false;$('#px').onclick=()=>{closed=true;if(keyWait){const w=keyWait;keyWait=null;w('b')}};
 for(;;){const k=await waitKey();if(k==='b'||k==='a'||k==='start'||closed)break;if(k==='down')pan.scrollTop+=40;if(k==='up')pan.scrollTop-=40}pan.hidden=true}
async function albumPanel(){let sel=0;const N=CARD_ORDER.length;
 const draw=()=>{pan.innerHTML=closeBtn()+`<h2>${esc(tr('IMAN ALBUM'))}</h2><p>${esc(fmt('{n}/{t} cards. "Faith has seventy-some branches…" (Muslim 35). A: view card.',{n:G.cards.length,t:N}))}</p><div class="grid">${CARD_ORDER.map((id,i)=>{const c=CARDS[id],h=has(id);return `<div class="${h?'has':''} ${i===sel?'on':''}" data-i="${i}" style="${h?'background:'+TYPES[c.type]:''}"><span>#${String(i+1).padStart(2,'0')}</span><b>${h?c.ar:'?'}</b><span>${h?esc(tr(c.n)):'???'}</span></div>`}).join('')}</div>`;pan.hidden=false;const on=pan.querySelector('.grid .on');on&&on.scrollIntoView({block:'nearest'});$('#px').onclick=()=>{if(keyWait){const w=keyWait;keyWait=null;w('b')}};pan.querySelector('.grid').onclick=e=>{const d=e.target.closest('[data-i]');if(d&&keyWait){sel=+d.dataset.i;const w=keyWait;keyWait=null;w('a')}}};
 const L=LANG==='ar'?-1:1;
 for(;;){draw();const k=await waitKey();if(k==='b'||k==='start')break;if(k==='left')sel=(sel+N-L)%N;if(k==='right')sel=(sel+N+L)%N;if(k==='up')sel=(sel+N-4)%N;if(k==='down')sel=(sel+4)%N;if(k==='a'){const id=CARD_ORDER[sel];if(has(id)){pan.hidden=true;await showCard(id,false)}else{sfx('no')}}else sfx('blip')}pan.hidden=true}
/* The five pillars, in the order the game teaches them. Each one opens only when the one before it is
   complete (the chapter's whole story has been played): G.ch is the chapter being played (6 = all done). */
const PILLARS=[[1,'التوحيد','Tawhid','The Oneness of Allah'],[2,'الصلاة','Salat','The Prayer'],[3,'الصيام','Siyam','The Fast of Ramadan'],[4,'الزكاة','Zakat','The Purifying Charity'],[5,'الحج','Hajj','The Pilgrimage']];
async function pillarsPanel(){const o=objectives();
 const row=([n,ar,t,sub],i)=>{const done=G.ch>n,cur=G.ch===n,col=done?'#2f8a4f':cur?'#b0284a':'#8a8270';
  const st=done?'✓ '+tr('Completed'):cur?'▶ '+tr('In progress'):'🔒 '+tr('Locked');
  const more=cur&&o.length?`<p>${esc(tr('Next:'))} ${esc(tr(o[0]))}</p>`:!done&&!cur?`<p>${esc(i?fmt('Complete the pillar "{p}" to unlock it.',{p:tr(PILLARS[i-1][2])}):tr('Unlocks after the prologue at home.'))}</p>`:'';
  return `<div style="border:.6cqw solid ${col};border-radius:1.6cqw;padding:1cqw 2.4cqw;margin:1.6cqw 0;${!done&&!cur?'opacity:.6;':''}"><h3 style="margin:0;color:${col}">${n} · ${LANG==='ar'?'':`<span class="ar">${ar}</span> `}${esc(tr(t))} — ${esc(st)}</h3><p style="margin:0">${esc(tr(sub))}</p>${more}</div>`};
 await simplePanel(`<h2>${esc(tr('THE FIVE PILLARS'))}</h2><p>${esc(tr('Each pillar opens only when the one before it is complete.'))}</p>${PILLARS.map(row).join('')}${G.ch>=6?`<p>${esc(tr('You completed the five pillars!'))}</p>`:''}${codeLineHtml()}`)}
async function namesPanel(){await simplePanel(`<h2>${esc(tr('NAMES OF ALLAH'))}</h2><p>${esc(tr('"To Allah belong the most beautiful Names, so call upon Him by them." (7:180)'))}</p>${NAME_ORDER.map(id=>{const n=NAMES[id];return knows(id)?`<h3><span class="ar">${n.ar}</span> · ${esc(LANG==='ar'?tr(n.m):n.t+' — '+tr(n.m))}</h3><p>${esc(tr(n.d))}</p>`:`<h3>✦ ${esc(tr('??? — not yet discovered'))}</h3>`}).join('')}`)}
async function journalPanel(){const o=objectives(),sd=sideQuests();const chT=['Prologue','1 · Tawhid','2 · Salat','3 · Siyam','4 · Zakat','5 · Hajj','Epilogue'][G.ch]||'';const B=G.bag||{};
 await simplePanel(`<h2>${esc(tr('JOURNAL'))}</h2><h3>${esc(fmt('Chapter {c}',{c:tr(chT)}))}</h3><ul>${o.map(x=>`<li>${esc(tr(x))}</li>`).join('')||`<li>${esc(tr('Explore freely.'))}</li>`}</ul>${sd.length?`<h3>${esc(tr('Side deeds you could do'))}</h3><ul>${sd.map(x=>`<li>${esc(tr(x))}</li>`).join('')}</ul>`:''}<h3>Hamza</h3><p>${esc(fmt('Iman level {l} · Nur {n}/{m} · Cards {c}/{ct} · Names {a}/{at}',{l:G.lvl,n:G.nur,m:maxNur(),c:G.cards.length,ct:CARD_ORDER.length,a:G.names.length,at:NAME_ORDER.length}))}<br>${esc(fmt('Lessons learned from mistakes: {m} · Whispers overcome: {w}',{m:G.mistakes,w:G.wins}))}</p><p>${esc(fmt('Bag: dates ×{d} · water ×{w}{s}',{d:B.dates||0,w:B.water||0,s:B.staff?' · '+tr("shepherd's staff"):''}))}</p><p>${esc(tr('Pillars:'))} ${['tawhid','salat','zakat','sawm','hajj'].map(p=>(has(p)?'■ ':'□ ')+esc(tr(CARDS[p].n))).join(' · ')}</p>${codeLineHtml()}`)}
async function prayerPanel(){const ci=cityInfo(),now=new Date(),pt=prayerTimes(now);let nx=['fajr','dhuhr','asr','maghrib','isha'].find(k=>pt[k]>now);
 await simplePanel(`<h2>${esc(tr('PRAYER TIMES'))}</h2><p>${esc(ci.n)}${ci.auto?' '+esc(tr('(from your time zone)')):''} · ${now.toLocaleDateString(LANG==='ar'?'ar-MA':LANG)}<br>${esc(tr((METHODS[S.method]||METHODS.morocco).n))}, ${esc(tr(S.asr==='hanafi'?'Asr: Hanafi':'Asr: standard'))}</p><div class="tm">${Object.keys(PN).map(k=>`<span class="${k===nx?'nx':''}">${esc(pName(k))}${LANG==='ar'?'':` <span class="ar">${PN[k][1]}</span>`}</span><span class="${k===nx?'nx':''}">${hm(pt[k])}</span>`).join('')}</div><p>${esc(tr(has('salat')?(S.adhan?'The adhan will play and the game will pause at each prayer time while it is open.':'Adhan pauses are off in Settings.'):'The adhan pause unlocks in Chapter 2 (Salat).'))}</p><p>${esc(tr("Times are calculated, so they can differ by a few minutes from your local mosque — always follow your mosque's timetable."))}</p>${G&&G.gm!=null?`<h3>${esc(tr('IN THE GAME'))}</h3><p>${esc(fmt(tr('Game time {t} · day {d}'),{t:HM(G.gm),d:G.day||1}))}</p><div class="tm">${['fajr','sunrise','dhuhr','asr','maghrib','isha'].map(k=>`<span>${esc(pName(k))}</span><span>${HM(GPT()[k])}</span>`).join('')}</div><p>${esc(tr('The game clock can be changed in Settings.'))}</p>`:''}`)}
async function settingsPanel(){
 const opt=(v,t,cur)=>`<option value="${esc(v)}"${v===cur?' selected':''}>${esc(t)}</option>`,T=s=>esc(tr(s));
 pan.innerHTML=closeBtn()+`<h2>${T('SETTINGS')}</h2><p class="navhint">${T('▲▼ choose · ◀▶ change · A: OK · B: close')}</p>
 <label>Language · Langue · اللغة<select id="s_lang">${['en','fr','ar'].map(l=>opt(l,LNAME[l],LANG)).join('')}</select></label>
 <label>${T('City for prayer times')}<select id="s_city">${opt('auto',tr('Automatic (from your time zone)'),S.city)}${CITIES.map(c=>opt(c[0],c[0],S.city)).join('')}${opt('custom',tr('Custom latitude / longitude'),S.city)}</select></label>
 <div id="s_cus" ${S.city==='custom'?'':'hidden'}><label>${T('Latitude')}<input id="s_lat" type="number" step="0.0001" value="${+S.lat}"></label><label>${T('Longitude')}<input id="s_lon" type="number" step="0.0001" value="${+S.lon}"></label></div>
 <label>${T('Calculation method')}<select id="s_m">${Object.entries(METHODS).map(([k,v])=>opt(k,tr(v.n),S.method)).join('')}</select></label>
 <label>${T('Asr time')}<select id="s_asr">${opt('standard',tr("Standard (Maliki, Shafi'i, Hanbali)"),S.asr)}${opt('hanafi',tr('Hanafi'),S.asr)}</select></label>
 <label>${T('Adhan pause at prayer times')}<select id="s_ad">${opt('on',tr('On'),S.adhan?'on':'off')}${opt('off',tr('Off'),S.adhan?'on':'off')}</select></label>
 <label>${T('Pause length')}<select id="s_p">${[5,10,15,20,30].map(n=>opt(String(n),fmt('{n} minutes',{n}),String(S.pause))).join('')}</select></label>
 <label>${T('"I have prayed" button appears after')}<select id="s_e">${[0,2,5,10].map(n=>opt(String(n),n?fmt('{n} minutes',{n}):tr('right away'),String(S.early))).join('')}</select></label>
 <label>${T('Your own adhan recording (MP3 / WAV, stays in this browser)')}<input id="s_f" type="file" accept="audio/*"></label><p id="s_fs">${T(adhanBlob?'A custom adhan is saved.':'No recording: a soft chime plays with each phrase.')}</p>
 <div class="row"><button id="s_t">${T('Preview adhan')}</button><button id="s_rm">${T('Remove recording')}</button></div>
 <label>${T('Sound effects')}<select id="s_snd">${opt('on',tr('On'),S.sound?'on':'off')}${opt('off',tr('Off'),S.sound?'on':'off')}</select></label>
 <label>${T('Game view')}<select id="s_zm">${[[.6,'Very wide'],[.8,'Wide'],[1,'Normal'],[1.2,'Close'],[1.4,'Closer'],[1.6,'Very close']].map(([v,t])=>opt(String(v),tr(t),String(S.zoom||1))).join('')}</select></label>
 <label>${T('Text speed')}<select id="s_sp">${[['slow','Slow'],['normal','Normal'],['fast','Fast']].map(([v,t])=>opt(v,tr(t),S.speed)).join('')}</select></label>
 <h3>${T('GAME CLOCK')}</h3><p id="s_gt"></p>
 <div class="row"><button id="s_gm1">${T('− 1 hour')}</button><button id="s_gp1">${T('+ 1 hour')}</button><button id="s_gnx">${T('Next prayer time ⏭')}</button></div>
 <label>${T('Length of a full game day')}<select id="s_dl">${[30,45,60,90,120,180].map(n=>opt(String(n),fmt(`{n} minutes`,{n}),String(S.daylen||60))).join('')}</select></label>
 <label>${T('Adhan in the game: Bilal on the minaret')}<select id="s_ga">${opt('on',tr('On'),S.gadhan===false?'off':'on')}${opt('off',tr('Off'),S.gadhan===false?'off':'on')}</select></label>
 <label>${T('Your own voice for the two takbirs in the game')}</label><div class="row"><button id="s_rec">${T('● Record')}</button><button id="s_rp">${T('▶ Listen')}</button><button id="s_rx">${T('Remove')}</button></div><label>${T('…or choose a sound file')}<input id="s_tf" type="file" accept="audio/*"></label><p id="s_ts">${T(takbirBlob?'Your takbirs are saved.':'Not recorded yet: the game uses your adhan recording, an Arabic voice or a melody.')}</p>
 <label>${T('Length of the two takbirs in your adhan recording')}<select id="s_tk">${[8,10,12,14,16,20].map(n=>opt(String(n),fmt('{n} seconds',{n}),String(S.tkSec||14))).join('')}</select></label>
 <label>${T('Day and night light (game clock)')}<select id="s_tn">${opt('on',tr('On'),S.tint?'on':'off')}${opt('off',tr('Off'),S.tint?'on':'off')}</select></label>
 <p>${T('The village, the sky and the telescopes follow the game clock. The adhan pause follows your real clock.')}</p>
 <div class="row"><button id="s_new">${T('Start a new game')}</button></div>`;
 pan.hidden=false;pan.scrollTop=0;const v=id=>$(id).value;let relang=false;
 const apply=()=>{S.city=v('#s_city');$('#s_cus').hidden=S.city!=='custom';S.lat=parseFloat(v('#s_lat'))||0;S.lon=parseFloat(v('#s_lon'))||0;S.method=v('#s_m');S.asr=v('#s_asr');S.adhan=v('#s_ad')==='on';S.pause=+v('#s_p');S.early=+v('#s_e');S.sound=v('#s_snd')==='on';S.speed=v('#s_sp');S.zoom=+v('#s_zm')||1;S.tint=v('#s_tn')==='on';S.daylen=+v('#s_dl')||60;S.gadhan=v('#s_ga')==='on';S.tkSec=+v('#s_tk')||14;store(SET_KEY,S);showGT()};
 pan.querySelectorAll('select,input:not([type=file])').forEach(e=>e.addEventListener('change',apply));
 const showGT=()=>{const el=$('#s_gt');if(!el||!G)return;initClock();const [k,t]=nextPrayer();el.textContent=fmt(tr('Game time {t} · day {d} · next: {p} {h}'),{t:HM(G.gm),d:G.day||1,p:pName(k),h:HM(t)})};showGT();
 $('#s_gm1').onclick=()=>{if(!G)return;initClock();G.gm=Math.max(0,G.gm-60);showGT()};
 $('#s_gp1').onclick=()=>{if(!G)return;initClock();advanceBy(60);showGT()};
 $('#s_gnx').onclick=()=>{if(!G)return;initClock();const [k,t]=nextPrayer();advanceBy(((t-G.gm)%1440+1440)%1440+.5);if(k!=='sunrise')GC.pend=k;showGT()};
 $('#s_lang').addEventListener('change',()=>{setLang(v('#s_lang'));relang=true;if(keyWait){const w=keyWait;keyWait=null;w('b')}});
 $('#s_f').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;adhanBlob=f;adhanBuf=null;try{await IDB.put('adhan',f);$('#s_fs').textContent=tr('Saved:')+' '+f.name}catch(err){$('#s_fs').textContent=tr('Loaded for this session (could not store it in this browser):')+' '+f.name}});
 $('#s_rec').onclick=()=>takbirRecord($('#s_rec'),$('#s_ts'));
 $('#s_rp').onclick=async()=>{if(!takbirBlob){$('#s_ts').textContent=tr('Not recorded yet: the game uses your adhan recording, an Arabic voice or a melody.');return}await playMyTakbir()};
 $('#s_rx').onclick=async()=>{takbirBlob=null;takbirBuf=null;try{await IDB.del('takbir')}catch(e){}$('#s_ts').textContent=tr('Recording removed.')};
 $('#s_tf').addEventListener('change',async e=>{const f=e.target.files[0];if(f)await saveTakbir(f,$('#s_ts'))});
 $('#s_rm').onclick=async()=>{adhanBlob=null;adhanBuf=null;try{await IDB.del('adhan')}catch(e){}$('#s_fs').textContent=tr('Recording removed.')};
 let prev=false;$('#s_t').onclick=async()=>{if(prev)return;prev=true;audioInit();pan.hidden=true;const src=await adhanPhrases('dhuhr',false);try{src&&src.stop()}catch(e){}$('#adh').hidden=true;pan.hidden=false;prev=false};
 let wantNew=false;$('#s_new').onclick=()=>{wantNew=true;if(keyWait){const w=keyWait;keyWait=null;w('b')}};
 $('#px').onclick=()=>{if(keyWait){const w=keyWait;keyWait=null;w('b')}};
 await panNav();apply();pan.hidden=true;
 if(relang){await settingsPanel();return}
 if(wantNew){menuEl.hidden=true;const i=await ask('Start a new game? Your current progress will be erased.',['No, keep playing','Yes, start over']);hideDlg();if(i===1){try{localStorage.removeItem(SAVE_KEY)}catch(e){}onTitle=true;location.reload()}}}
