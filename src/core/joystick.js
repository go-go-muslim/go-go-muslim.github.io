/* src/core/joystick.js
   The on-screen joystick (phones, tablets, mouse). The knob turns freely through 360°; Hamza walks in the nearest
   of 8 directions and slides along walls. In menus it works like the arrows: up, down, left, right.
   The keyboard arrows are in core/input.js.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- JOYSTICK ---------- */
const stick={id:null,on:false,x:0,y:0,sec:null,walked:false,nav:null,next:0};
const STICK_DEAD=.24,STICK_KEEP=.6;   /* share of the radius that does nothing; how far (in eighths of a turn) an angle may pass before the direction changes */
const SECTORS=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]];
const xDir=v=>v>0?'right':'left',yDir=v=>v>0?'down':'up';
/* the main direction of the push: the way Hamza looks, and the arrow used in menus */
function stickMain(){const [sx,sy]=SECTORS[stick.sec];if(!sy)return xDir(sx);if(!sx)return yDir(sy);
 const ax=Math.abs(stick.x),ay=Math.abs(stick.y);if(Math.abs(ax-ay)<.12&&(G.dir===xDir(sx)||G.dir===yDir(sy)))return G.dir;return ax>ay?xDir(sx):yDir(sy)}
function stickMove(px,py){const r=joyEl.getBoundingClientRect(),R0=r.width/2,max=R0*.62;let dx=px-r.left-R0,dy=py-r.top-R0;const L=Math.hypot(dx,dy);
 if(L>max){dx*=max/L;dy*=max/L}joyKnob.style.transform=`translate(${dx}px,${dy}px)`;stick.x=dx/max;stick.y=dy/max;
 if(Math.hypot(stick.x,stick.y)<STICK_DEAD){stick.on=false;stick.sec=null;stick.walked=false;stick.nav=null;return}
 const a=Math.atan2(dy,dx)/(Math.PI/4);if(stick.sec!==null){const d=Math.abs(((a-stick.sec)%8+12)%8-4);if(d<STICK_KEEP){stick.on=true;return}}
 stick.sec=(Math.round(a)+8)%8;stick.on=true}
function stickOff(){stick.id=null;stick.on=false;stick.x=stick.y=0;stick.sec=null;stick.walked=false;stick.nav=null;joyKnob.style.transform='';joyEl.classList.remove('on')}
const joyEl=$('#joy'),joyKnob=$('#joyk');
joyEl.addEventListener('pointerdown',e=>{e.preventDefault();if(stick.id!==null)return;audioInit();stick.id=e.pointerId;joyEl.classList.add('on');joyEl.setPointerCapture&&joyEl.setPointerCapture(e.pointerId);stickMove(e.clientX,e.clientY)});
joyEl.addEventListener('pointermove',e=>{if(e.pointerId===stick.id)stickMove(e.clientX,e.clientY)});
for(const ev of ['pointerup','pointercancel','lostpointercapture'])joyEl.addEventListener(ev,e=>{if(e.pointerId===stick.id)stickOff()});
joyEl.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('blur',stickOff);
/* Menus, lists and the title: one press per push, then repeats while held. A push that was already making Hamza walk
   when a dialogue opened does nothing until the knob comes back to the centre. */
function stickMenus(){if(!stick.on||stick.walked||!keyWait||typing)return;const d=stickMain();
 if(d!==stick.nav){stick.next=clock+420;stick.nav=d;press(d)}else if(clock>=stick.next){stick.next=clock+150;press(d)}}
/* One step in the joystick's direction. Diagonal steps never cut a corner; when the way is blocked Hamza goes
   along the wall, and pushing towards a door enters it. */
function stickStep(){stick.walked=true;const d=stickMain();
 if(d!==G.dir&&clock-(P.lastEnd||0)>140&&!P.turning&&!P.bed){G.dir=d;P.turning=clock;return}
 if(P.turning&&clock-P.turning<=90)return;P.turning=0;
 const [sx,sy]=SECTORS[stick.sec];if(!sx||!sy||P.bed){tryStep(d);return}
 const fx=isFree(G.x+sx,G.y,true),fy=isFree(G.x,G.y+sy,true);
 if(fx&&fy&&isFree(G.x+sx,G.y+sy,true)){G.dir=d;startStep(G.x+sx,G.y+sy);return}
 const horiz=d==='left'||d==='right',[dx,dy]=DIRS[d];
 if((horiz?fx:fy)||DOORS.has(tileAt(G.x+dx,G.y+dy)))tryStep(d);
 else if(horiz?fy:fx)tryStep(horiz?yDir(sy):xDir(sx));
 else tryStep(d)}
