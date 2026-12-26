/* src/ui/title.js
   Title screen.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- TITLE ---------- */
async function startTitle(){onTitle=true;const tl=$('#title'),to=$('#topts');tl.hidden=false;applyLang();const sv=load(SAVE_KEY);const opts=sv?['Continue','New game','Enter a code','Language']:['New game','Enter a code','Language'];let sel=0;
 const draw=()=>{to.innerHTML=opts.map((o,i)=>`<div class="${i===sel?'on':''}" data-i="${i}">${o==='Language'?'◀ '+esc(LNAME[LANG])+' ▶':esc(tr(o))}</div>`).join('')+`<div class="blink" style="padding:0;font-size:.8em">${esc(tr('press A'))}</div>`};draw();
 to.onclick=e=>{const d=e.target.closest('[data-i]');if(d&&keyWait){sel=+d.dataset.i;const w=keyWait;keyWait=null;w('a')}};
 for(;;){const k=await waitKey();if(k==='up'){sel=(sel+opts.length-1)%opts.length;sfx('blip')}if(k==='down'){sel=(sel+1)%opts.length;sfx('blip')}
  if(opts[sel]==='Language'&&(k==='a'||k==='left'||k==='right')){const ls=['en','fr','ar'];setLang(ls[(ls.indexOf(LANG)+(k==='left'?2:1))%3]);sfx('sel')}
  else if((k==='a'||k==='start')&&opts[sel]!=='Language')break;draw()}
 sfx('ok');tl.hidden=true;onTitle=false;
 if(opts[sel]==='Enter a code'){onTitle=true;const r=await codeEntry();onTitle=false;if(r==null)return startTitle();return startFromCode(r)}
 if(opts[sel]==='Continue'){G=Object.assign(freshState(),sv);if(!G.bag)G.bag={dates:3,water:2,staff:0};if(!MAPS[G.map])G.map='home';LM_RAW=!!(G.f&&G.f.v3);loadMap(G.map,G.x,G.y,G.dir);await fadeIn()}
 else{G=freshState();loadMap('bedroom',2,3,'down');P.bed=1;run(intro)}}
