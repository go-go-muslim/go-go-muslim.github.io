/* src/core/input.js
   Keyboard and on-screen buttons (the joystick is in core/joystick.js).
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- INPUT ---------- */
const held={};let dirOrder=[];let typing=false,skipType=false,keyWait=null;
const KM={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',w:'up',s:'down',a:'left',d:'right',W:'up',S:'down',A:'left',D:'right',z:'a',Z:'a',' ':'a',j:'a',J:'a',x:'b',X:'b',k:'b',K:'b',Escape:'b',Backspace:'b',Enter:'start',Shift:'select'};
function press(k){audioInit();if(typing&&(k==='a'||k==='b')){skipType=true;return}if(keyWait){const w=keyWait;keyWait=null;w(k);return}if(onTitle||busy)return;if(k==='a')interact();else if(k==='start')openMenu()}
function down(k){if(DIRS[k]){dirOrder=dirOrder.filter(d=>d!==k);dirOrder.push(k)}if(!held[k]){held[k]=true;press(k)}}
function up(k){held[k]=false;dirOrder=dirOrder.filter(d=>d!==k)}
addEventListener('keydown',e=>{const tg=e.target;if(tg&&(tg.tagName==='SELECT'||tg.tagName==='INPUT'||tg.tagName==='TEXTAREA')&&e.key!=='Escape')return;if(tg&&tg.tagName==='BUTTON'&&(e.key===' '||e.key==='Enter')&&tg.closest('#pan,#adh'))return;const k=KM[e.key];if(!k)return;e.preventDefault();if(e.repeat&&DIRS[k]&&keyWait){press(k);return}down(k)});
addEventListener('keyup',e=>{const k=KM[e.key];if(k)up(k)});
addEventListener('blur',()=>{for(const k in held)held[k]=false;dirOrder=[]});
for(const b of document.querySelectorAll('[data-k]')){const k=b.dataset.k;b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture&&b.setPointerCapture(e.pointerId);down(k)});for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,()=>up(k));b.addEventListener('contextmenu',e=>e.preventDefault())}
function waitKey(){return new Promise(r=>{keyWait=r})}
async function waitAB(){for(;;){const k=await waitKey();if(k==='a'||k==='b'||k==='click')return k}}
$('#dlg').addEventListener('click',()=>press('a'));
$('#story').addEventListener('click',()=>press('a'));
$('#card').addEventListener('click',()=>press('a'));
