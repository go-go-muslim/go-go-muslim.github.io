/* src/core/dialogue.js
   Dialogue box: say(), ask(), quiz(), toast(), typing.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- DIALOGUE ---------- */
const dlg=$('#dlg'),dt=$('#dt'),dn=$('#dn'),more=$('#more'),cho=$('#cho');
function pages(t){const out=[];let s=t.trim();const max=112;while(s.length>max){let c=s.lastIndexOf('. ',max);if(c<55)c=s.lastIndexOf('? ',max);if(c<55)c=s.lastIndexOf(', ',max);if(c<55)c=s.lastIndexOf(' ',max);out.push(s.slice(0,c+1).trim());s=s.slice(c+1).trim()}if(s)out.push(s);return out}
async function typeOut(t,name){dlg.hidden=false;dn.textContent=name||'';dn.hidden=!name;more.hidden=true;dt.textContent='';typing=true;skipType=false;const spd={slow:34,normal:18,fast:6}[S.speed]||18;for(let i=0;i<t.length;i++){if(skipType){dt.textContent=t;break}dt.textContent=t.slice(0,i+1);if(i%3===0&&t[i]!==' ')sfx('blip');await sleep(spd)}typing=false;skipType=false}
async function say(text,name){name=tr(name);for(const pg of pages(tr(text))){await typeOut(pg,name);more.hidden=false;await waitAB();sfx('sel')}more.hidden=true}
async function ask(q,opts,name){q=tr(q);opts=opts.map(o=>tr(o));name=tr(name);if(q){const ps=pages(q);for(let i=0;i<ps.length-1;i++){await typeOut(ps[i],name);more.hidden=false;await waitAB()}await typeOut(ps[ps.length-1],name)}let sel=0;cho.hidden=false;
 const draw=()=>{cho.innerHTML=opts.map((o,i)=>`<div class="${i===sel?'on':''}" data-i="${i}">${esc(o)}</div>`).join('');const on=cho.querySelector('.on');on&&on.scrollIntoView({block:'nearest'})};draw();
 cho.onclick=e=>{const d=e.target.closest('[data-i]');if(d&&keyWait){sel=+d.dataset.i;const w=keyWait;keyWait=null;w('pick')}};
 for(;;){const k=await waitKey();if(k==='up'){sel=(sel+opts.length-1)%opts.length;sfx('blip');draw()}else if(k==='down'){sel=(sel+1)%opts.length;sfx('blip');draw()}else if(k==='a'||k==='pick'){cho.hidden=true;sfx('sel');return sel}}}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
async function quiz(q,opts,ok,right,wrong,name){for(;;){const i=await ask(q,opts,name);if(i===ok){sfx('ok');if(right)await say(right,name);return true}sfx('no');G.mistakes++;const w=Array.isArray(wrong)?wrong[i]:wrong;await say(w||'Not quite — think again.',name);await toast('A mistake — and a lesson learned')}}
let toastT;async function toast(t,ms=1600){const el=$('#toast');el.textContent=tr(t);el.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>el.hidden=true,ms)}
function hideDlg(){dlg.hidden=true;cho.hidden=true;dn.hidden=true}
async function story(lines){const el=$('#story'),st=$('#st');el.hidden=false;for(const l of lines){st.textContent=tr(l);await waitAB();sfx('sel')}el.hidden=true}
async function chapter(n,ar,title,sub){const el=$('#chap');el.innerHTML=`<small>${n?esc(fmt('CHAPTER {n}',{n})):esc(tr('THE END'))}</small><b>${ar}</b><span>${esc(tr(title))}</span><em>${esc(tr(sub))}</em>${n>=2&&n<=5?`<small>🔓 ${esc(tr('New pillar unlocked!'))}</small>`:''}`;el.hidden=false;sfx('lvl');await Promise.race([sleep(3500),waitAB()]);keyWait=null;el.hidden=true}
const fade=$('#fade');async function fadeOut(){fade.style.opacity=1;await sleep(300)}async function fadeIn(){fade.style.opacity=0;await sleep(300)}
