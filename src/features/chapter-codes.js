/* src/features/chapter-codes.js
   Chapter codes: a 12-digit code (three groups of four) that opens Chapter 2 directly,
   for example on another device or after the browser's data was cleared.
   - Each new game gets one of the 10 codes at random (G.codeIx, kept in the save).
   - The groups are earned in Chapter 1: after the stars with Grandpa, after the dream of
     the idols, after Grandpa's battle at the darih. Hamza writes each one in his notebook,
     and the code is shown in the Journal and on the Five Pillars page.
   - The title screen has "Enter a code".
   Each group ends with a check digit, (3·a + 7·b + 9·c + group number) mod 10, so a typo
   in a group is caught and reported. The codes are stored scrambled (not secret: anyone
   reading the source could still work them out — it is a convenience, not protection).
   (All files share one scope and load in the order of src/manifest.json.) */

const CC_DATA='800634248415298563847128081789245544283336626347611072846217617645621171381867933885854573364718099248188620449557743681',CC_K='739204618357';
function chapterCodes(){const out=[];for(let i=0;i<CC_DATA.length;i+=12){const s=CC_DATA.slice(i,i+12).split('').reverse();out.push(s.map((d,j)=>(+d-+CC_K[j]+10)%10).join(''))}return out}
const ccCheck=(grp,n)=>(3*+grp[0]+7*+grp[1]+9*+grp[2]+n)%10===+grp[3];
function myCode(){if(G.codeIx==null)G.codeIx=Math.floor(Math.random()*10);return chapterCodes()[G.codeIx]}
/* which groups the player has earned so far */
function codeParts(){return [!!G.f.stars,!!G.f.dream,has('nasiha')]}
function codeText(){const c=myCode(),p=codeParts();return [0,1,2].map(i=>p[i]?c.slice(i*4,i*4+4):'____').join(' · ')}
function codeLineHtml(){if(!G||G.ch<1)return '';return `<h3>${esc(tr('Code for Chapter 2'))}</h3><p style="direction:ltr;font-size:1.25em;letter-spacing:.08em">${codeText()}</p><p>${esc(tr('Write it down! With the full code you can open Chapter 2 on any device: choose "Enter a code" on the title screen.'))}</p>`}

/* ---------- Hamza writes a group in his notebook ---------- */
function codeNoteScene(st){return t=>{const k=Math.min(1,(clock-st.t0)/1600);
 g.fillStyle='#2a2036';g.fillRect(0,0,160,144);
 /* notebook */
 g.fillStyle='#5b3a26';g.fillRect(14,14,132,96);g.fillStyle='#fbf6e6';g.fillRect(18,16,124,92);
 g.fillStyle='#d9cfb6';g.fillRect(79.5,16,1,92);g.strokeStyle='#c9d7ee';g.lineWidth=.5;for(let y=30;y<106;y+=8){g.beginPath();g.moveTo(20,y);g.lineTo(140,y);g.stroke()}
 g.fillStyle='#b0284a';g.font='bold 7px sans-serif';g.textAlign='center';g.direction=LANG==='ar'?'rtl':'ltr';g.fillText(tr('Code for Chapter 2'),80,27);g.direction='ltr';
 const c=myCode(),p=codeParts();
 for(let i=0;i<3;i++){const x=24+i*38,y=44;g.strokeStyle=i===st.n?'#e8b923':'#8a8270';g.lineWidth=i===st.n?1.4:.8;g.strokeRect(x,y,34,20);
  g.fillStyle='#8a8270';g.font='5px sans-serif';g.fillText(String(i+1),x+17,y+27);
  const show=i===st.n?Math.floor(k*4.99):p[i]?4:0;g.fillStyle='#2b2135';g.font='bold 11px monospace';
  for(let j=0;j<4;j++)g.fillText(j<show?c[i*4+j]:'_',x+5+j*8,y+14)}
 /* the pen, moving along the new group */
 const px=24+st.n*38+5+Math.min(3.6,k*4.6)*8,py=56;g.save();g.translate(px,py);g.rotate(-.7);g.fillStyle='#1f4f8a';g.fillRect(0,-1.2,16,2.4);g.fillStyle='#e8b923';g.fillRect(12,-1.2,4,2.4);g.fillStyle='#2b2135';g.beginPath();g.moveTo(0,-1.2);g.lineTo(-3,0);g.lineTo(0,1.2);g.fill();g.restore();
 g.textAlign='left'}}
async function codeReveal(n){const key='code'+(n+1);if(G.f[key])return;G.f[key]=1;myCode();
 const msg=[`Hamza opens his notebook and writes the first part of a code: {d}.`,`Hamza writes the second part of the code in his notebook: {d}.`,`Hamza writes the last part of the code: {d}. The code for Chapter 2 is complete!`][n];
 const d=myCode().slice(n*4,n*4+4);
 if(window.__TEST){tr(msg);tr(`Write it down! With the full code you can open Chapter 2 on any device: choose "Enter a code" on the title screen.`);tr('Code for Chapter 2');return}
 const st={n,t0:clock};await fadeOut();setCut(codeNoteScene(st));await fadeIn();sfx('lvl');await sleep(1700);
 await say(RAW(fmt(msg,{d})));
 await say(`Write it down! With the full code you can open Chapter 2 on any device: choose "Enter a code" on the title screen.`);
 await fadeOut();setCut(null);await fadeIn();saveGame()}

/* ---------- title screen: enter a code ---------- */
async function codeEntry(){let digits='',sel=0,msg=tr('Enter the 12-digit code from Hamza\'s notebook.'),bad=-1,done=-1;
 const KEYS=['1','2','3','4','5','6','7','8','9','⌫','0','OK'];
 const box=(i)=>{const ch=digits[i]||'',grp=Math.floor(i/4),col=done>=0?'#2f8a4f':grp===bad?'#c03040':'#2b2135';return `<span style="display:inline-block;width:4.4cqw;border-bottom:.5cqw solid ${col};margin:0 .35cqw;color:${col};text-align:center">${ch||'&nbsp;'}</span>`};
 const draw=()=>{pan.innerHTML=closeBtn()+`<h2>${esc(tr('ENTER A CODE'))}</h2><p style="min-height:11cqw;margin:.4cqw 0">${esc(msg)}</p>
  <div style="direction:ltr;text-align:center;white-space:nowrap;font:7.4cqw/1.15 VT323,monospace;margin:.5cqw 0 1.6cqw">${[0,1,2].map(gq=>[0,1,2,3].map(j=>box(gq*4+j)).join('')).join('<span style="margin:0 .9cqw">·</span>')}</div>
  <div id="kp" style="direction:ltr;display:grid;grid-template-columns:repeat(3,1fr);gap:1.1cqw;width:62%;margin:0 auto">${KEYS.map((k,i)=>`<button data-k2="${i}" style="font:6.2cqw/1 VT323,monospace;padding:.7cqw 0;min-height:0;border-radius:1.2cqw;border:.5cqw solid #2b2135;background:${i===sel?'#e8b923':k==='OK'?'#cfe8d4':'#fff'};color:#2b2135">${k}</button>`).join('')}</div>`;
  pan.hidden=false;$('#px').onclick=()=>{if(keyWait){const w=keyWait;keyWait=null;w('cancel')}};
  pan.querySelector('#kp').onclick=e=>{const b=e.target.closest('[data-k2]');if(b&&keyWait){sel=+b.dataset.k2;const w=keyWait;keyWait=null;w('a')}}};
 const typed=e=>{if(/^[0-9]$/.test(e.key)){e.preventDefault();e.stopPropagation();if(keyWait){const w=keyWait;keyWait=null;w('d'+e.key)}}
  else if(e.key==='Backspace'){e.preventDefault();e.stopPropagation();if(keyWait){const w=keyWait;keyWait=null;w('del')}}};
 document.addEventListener('keydown',typed,true);
 const check=()=>{bad=-1;if(digits.length<12){msg=tr('Enter all 12 digits.');return -1}
  for(let gq=0;gq<3;gq++)if(!ccCheck(digits.slice(gq*4,gq*4+4),gq+1)){bad=gq;msg=fmt('Group {n} has a mistake — check it in your notebook.',{n:gq+1});return -1}
  const ix=chapterCodes().indexOf(digits);if(ix<0){msg=tr('This code does not open any chapter.');return -1}return ix};
 try{for(;;){draw();const k=await waitKey();let key=null;
  if(k==='cancel')return null;
  if(k==='b'){if(digits){digits=digits.slice(0,-1);bad=-1;continue}return null}
  if(k==='left')sel=(sel+11)%12;else if(k==='right')sel=(sel+1)%12;else if(k==='up')sel=(sel+9)%12;else if(k==='down')sel=(sel+3)%12;
  else if(k==='a')key=KEYS[sel];else if(k==='start')key='OK';else if(k==='del')key='⌫';else if(k&&k[0]==='d'&&k.length===2)key=k[1];
  if(!key){sfx('blip');continue}
  if(key==='⌫'){digits=digits.slice(0,-1);bad=-1;sfx('blip')}
  else if(key==='OK'){const ix=check();if(ix>=0){done=ix;msg=tr('Code accepted! Chapter 2 opens…');sfx('ok');draw();await sleep(1100);return ix}sfx('no')}
  else if(digits.length<12){digits+=key;bad=-1;sfx('blip');if(digits.length===12)sel=11}}}
 finally{document.removeEventListener('keydown',typed,true);pan.hidden=true;keyWait=null}}
/* the state a player has after playing Chapter 1 through (its main story, without the optional side deeds) */
function chapter1Done(ix){G=freshState();G.codeIx=ix;G.ch=2;G.day=5;G.iman=62;
 Object.assign(G.f,{introDone:1,wake:1,stars:1,creator:1,dream:1,dreamIntro:1,t2s:1,t3s:1,t4on:0,t4day:4,forestDusk:0,code1:1,code2:1,code3:1,byCode:1});
 G.cards=['tafakkur','yaqin','qasam','tamima','dua','nahr','nasiha','tawhid'];G.names=[...CH1N]}
async function startFromCode(ix){chapter1Done(ix);loadMap('mosque',6,6,'up');await fadeIn();
 run(async()=>{await chapter(2,'الصلاة','Salat','The Prayer');
  await say(`Your code opened Chapter 2. Chapter 1 counts as completed: the Shahada, Grandpa's lessons and the seven Names of Allah are with you.`);
  await say(`Now go see Uncle Bilal by the wudu fountain, on the left.`,`Imam Yusuf`);saveGame()})}
