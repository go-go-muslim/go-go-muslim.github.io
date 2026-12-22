/* src/features/chapter-codes.js
   Chapter codes: a 12-digit code (three groups of four) that opens a chapter directly,
   for example on another device or after the browser's data was cleared.
   - Chapter 2 code, earned in Chapter 1: after the stars with Grandpa, after the dream of the
     idols, after Grandpa's battle at the darih.
   - Chapter 3 code, earned in Chapter 2: after learning wudu and the prayer, after the funeral
     prayer of Ammi Driss, after the eclipse prayer.
   - Each new game gets one of the 10 codes of each set at random (kept in the save). Hamza writes
     each group in his notebook; the codes are shown in the Journal and on the Five Pillars page.
   - The title screen has "Enter a code".
   Each group ends with a check digit, (3·a + 7·b + 9·c + group number + offset) mod 10, with
   offset 0 for the Chapter 2 codes and 3 for the Chapter 3 codes, so a typo is caught. The codes are stored scrambled (not secret: anyone
   reading the source could still work them out — it is a convenience, not protection).
   (All files share one scope and load in the order of src/manifest.json.) */

const CC_DATA='800634248415298563847128081789245544283336626347611072846217617645621171381867933885854573364718099248188620449557743681',CC_K='739204618357';
const CODESETS={
 2:{data:CC_DATA,off:0,ix:'codeIx',flag:'code',parts:()=>[!!G.f.stars,!!G.f.dream,has('nasiha')]},
 3:{data:'921743233646388438104687121192432520663600028414877135311448297335759198724616677514001098780377097993172832069089239109',off:3,ix:'code3Ix',flag:'c3code',parts:()=>[has('salat'),!!G.f.janazaPrayed,!!G.f.kusuf]}};
function chapterCodes(set=2){const D=CODESETS[set].data,out=[];for(let i=0;i<D.length;i+=12){const s=D.slice(i,i+12).split('').reverse();out.push(s.map((d,j)=>(+d-+CC_K[j]+10)%10).join(''))}return out}
const ccCheck=(grp,n,off=0)=>(3*+grp[0]+7*+grp[1]+9*+grp[2]+n+off)%10===+grp[3];
function myCode(set=2){const C=CODESETS[set];if(G[C.ix]==null)G[C.ix]=Math.floor(Math.random()*10);return chapterCodes(set)[G[C.ix]]}
/* which groups the player has earned so far */
function codeParts(set=2){return CODESETS[set].parts()}
function codeText(set=2){const c=myCode(set),p=codeParts(set);return [0,1,2].map(i=>p[i]?c.slice(i*4,i*4+4):'____').join(' · ')}
const ccTitle=set=>tr('Code for Chapter '+set);
const ccHint=set=>tr(`Write it down! With the full code you can open Chapter ${set} on any device: choose "Enter a code" on the title screen.`);
function codeLineHtml(){if(!G||G.ch<1)return '';return [2,3].filter(set=>G.ch>=set-1).map(set=>`<h3>${esc(ccTitle(set))}</h3><p style="direction:ltr;font-size:1.25em;letter-spacing:.08em">${codeText(set)}</p><p>${esc(ccHint(set))}</p>`).join('')}

/* ---------- Hamza writes a group in his notebook ---------- */
function codeNoteScene(st){return t=>{const k=Math.min(1,(clock-st.t0)/1600);
 g.fillStyle='#2a2036';g.fillRect(0,0,160,144);
 /* notebook */
 g.fillStyle='#5b3a26';g.fillRect(14,14,132,96);g.fillStyle='#fbf6e6';g.fillRect(18,16,124,92);
 g.fillStyle='#d9cfb6';g.fillRect(79.5,16,1,92);g.strokeStyle='#c9d7ee';g.lineWidth=.5;for(let y=30;y<106;y+=8){g.beginPath();g.moveTo(20,y);g.lineTo(140,y);g.stroke()}
 g.fillStyle='#b0284a';g.font='bold 7px sans-serif';g.textAlign='center';g.direction=LANG==='ar'?'rtl':'ltr';g.fillText(ccTitle(st.set||2),80,27);g.direction='ltr';
 const c=myCode(st.set||2),p=codeParts(st.set||2);
 for(let i=0;i<3;i++){const x=24+i*38,y=44;g.strokeStyle=i===st.n?'#e8b923':'#8a8270';g.lineWidth=i===st.n?1.4:.8;g.strokeRect(x,y,34,20);
  g.fillStyle='#8a8270';g.font='5px sans-serif';g.fillText(String(i+1),x+17,y+27);
  const show=i===st.n?Math.floor(k*4.99):p[i]?4:0;g.fillStyle='#2b2135';g.font='bold 11px monospace';
  for(let j=0;j<4;j++)g.fillText(j<show?c[i*4+j]:'_',x+5+j*8,y+14)}
 /* the pen, moving along the new group */
 const px=24+st.n*38+5+Math.min(3.6,k*4.6)*8,py=56;g.save();g.translate(px,py);g.rotate(-.7);g.fillStyle='#1f4f8a';g.fillRect(0,-1.2,16,2.4);g.fillStyle='#e8b923';g.fillRect(12,-1.2,4,2.4);g.fillStyle='#2b2135';g.beginPath();g.moveTo(0,-1.2);g.lineTo(-3,0);g.lineTo(0,1.2);g.fill();g.restore();
 g.textAlign='left'}}
async function codeReveal(n,set=2){const key=CODESETS[set].flag+(n+1);if(G.f[key])return;G.f[key]=1;myCode(set);
 const msg=[`Hamza opens his notebook and writes the first part of a code: {d}.`,`Hamza writes the second part of the code in his notebook: {d}.`,`Hamza writes the last part of the code: {d}. The code for Chapter ${set} is complete!`][n];
 const d=myCode(set).slice(n*4,n*4+4);
 if(window.__TEST){tr(msg);ccHint(set);ccTitle(set);return}
 const st={n,set,t0:clock};await fadeOut();setCut(codeNoteScene(st));await fadeIn();sfx('lvl');await sleep(1700);
 await say(RAW(fmt(tr(msg),{d})));
 await say(RAW(ccHint(set)));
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
  for(let gq=0;gq<3;gq++){const gr=digits.slice(gq*4,gq*4+4);if(!ccCheck(gr,gq+1,0)&&!ccCheck(gr,gq+1,3)){bad=gq;msg=fmt('Group {n} has a mistake — check it in your notebook.',{n:gq+1});return null}}
  for(const set of [2,3]){const ix=chapterCodes(set).indexOf(digits);if(ix>=0)return {set,ix}}msg=tr('This code does not open any chapter.');return null};
 try{for(;;){draw();const k=await waitKey();let key=null;
  if(k==='cancel')return null;
  if(k==='b'){if(digits){digits=digits.slice(0,-1);bad=-1;continue}return null}
  if(k==='left')sel=(sel+11)%12;else if(k==='right')sel=(sel+1)%12;else if(k==='up')sel=(sel+9)%12;else if(k==='down')sel=(sel+3)%12;
  else if(k==='a')key=KEYS[sel];else if(k==='start')key='OK';else if(k==='del')key='⌫';else if(k&&k[0]==='d'&&k.length===2)key=k[1];
  if(!key){sfx('blip');continue}
  if(key==='⌫'){digits=digits.slice(0,-1);bad=-1;sfx('blip')}
  else if(key==='OK'){const r=check();if(r){done=r.ix;msg=tr(`Code accepted! Chapter ${r.set} opens…`);sfx('ok');draw();await sleep(1100);return r}sfx('no')}
  else if(digits.length<12){digits+=key;bad=-1;sfx('blip');if(digits.length===12)sel=11}}}
 finally{document.removeEventListener('keydown',typed,true);pan.hidden=true;keyWait=null}}
/* the state a player has after playing Chapter 1 through (its main story, without the optional side deeds) */
function chapter1Done(ix){G=freshState();G.codeIx=ix;G.ch=2;G.day=5;G.iman=62;
 Object.assign(G.f,{introDone:1,wake:1,stars:1,creator:1,dream:1,dreamIntro:1,t2s:1,t3s:1,t4on:0,t4day:4,forestDusk:0,code1:1,code2:1,code3:1,byCode:1});
 G.cards=['tafakkur','yaqin','qasam','tamima','dua','nahr','nasiha','tawhid'];G.names=[...CH1N]}
/* ... and after Chapter 2: wudu and the prayer, Ammi Driss's funeral, the rain and the eclipse prayers */
function chapter2Done(ix3){const keep2=G.codeIx;chapter1Done(keep2);G.code3Ix=ix3;G.ch=3;G.day=14;G.iman=66;
 Object.assign(G.f,{qamis:1,salatDay:6,drissFell:1,drissHelp:1,drissHosp:1,drissDied:1,janazaDay:8,janazaPrayed:1,drought:1,istisqaDay:10,istisqa:1,rainDay:10,tvNews:1,kusufDay:12,kusuf:1,c3code1:1,c3code2:1,c3code3:1});
 G.cards.push('taharah','salat','khushu','janaza')}
async function startFromCode(r){if(r.set===3){G=freshState();chapter2Done(r.ix);loadMap('home',6,6,'up');await fadeIn();
  run(async()=>{await chapter(3,'الصيام','Siyam','The Fast of Ramadan');
   await say(`Your code opened Chapter 3. Chapters 1 and 2 count as completed: the Shahada, the prayer, the funeral, rain and eclipse prayers are with you.`);
   await say(`Hamza! Grandpa is on Lookout Hill. He wants you to help him look for the crescent!`,`Mom`);saveGame()});return}
 chapter1Done(r.ix);loadMap('mosque',6,6,'up');await fadeIn();
 run(async()=>{await chapter(2,'الصلاة','Salat','The Prayer');
  await say(`Your code opened Chapter 2. Chapter 1 counts as completed: the Shahada, Grandpa's lessons and the seven Names of Allah are with you.`);
  await say(`Now go see Uncle Bilal by the wudu fountain, on the left.`,`Imam Yusuf`);saveGame()})}
