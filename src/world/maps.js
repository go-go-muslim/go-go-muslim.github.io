/* src/world/maps.js
   Map building helpers (mk, rect, set, warp, border) and the composed maps.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- MAPS ---------- */
const MAPS={};
function mk(id,w,h,fill,o){const m=Object.assign({id,w,h,t:Array.from({length:h},()=>Array(w).fill(fill)),warps:[],signs:{},out:'T',outdoor:true},o||{});MAPS[id]=m;return m}
function rect(m,x,y,w,h,c){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(j>=0&&j<m.h&&i>=0&&i<m.w)m.t[j][i]=c}
function set(m,x,y,c){if(y>=0&&y<m.h&&x>=0&&x<m.w)m.t[y][x]=c}
function border(m,c){rect(m,0,0,m.w,1,c);rect(m,0,m.h-1,m.w,1,c);rect(m,0,0,1,m.h,c);rect(m,m.w-1,0,1,m.h,c)}
function house(m,x,y,w,dx,r='R',e='E'){rect(m,x,y,w,1,r);rect(m,x,y+1,w,1,e);rect(m,x,y+2,w,1,'H');if(dx!==1)set(m,x+1,y+2,'W');if(dx!==w-2)set(m,x+w-2,y+2,'W');set(m,x+dx,y+2,'D')}
function warp(m,x,y,to,tx,ty,dir,cond){m.warps.push({x,y,to,tx,ty,dir,cond})}
function room(id,w,h,ex,to,tx,ty,o){const m=mk(id,w,h,'f',Object.assign({out:'0',outdoor:false},o||{}));rect(m,0,0,w,2,'w');for(const x of ex){set(m,x,h-1,'x');warp(m,x,h-1,to,tx,ty,'down')}return m}

// Village
{const m=mk('village',28,24,'.',{name:'Nour Village',enc:true});border(m,'T');
 rect(m,13,0,2,22,':');rect(m,2,8,25,1,':');rect(m,2,14,26,1,':');rect(m,13,15,15,1,':');
 house(m,2,4,5,2);set(m,4,7,':');house(m,8,4,4,1);set(m,9,7,':');
 rect(m,18,2,5,1,'O');rect(m,17,3,7,3,'M');set(m,20,5,'G');rect(m,20,6,1,2,':');set(m,24,1,'i');rect(m,24,2,1,4,'I');
 house(m,2,10,6,2,'B','Q');set(m,4,13,':');house(m,9,10,4,1);set(m,10,13,':');house(m,17,10,4,1);set(m,18,13,':');
 set(m,23,13,'b');rect(m,22,9,4,3,',');rect(m,8,20,4,2,',');rect(m,2,17,5,3,'~');set(m,10,17,'U');
 rect(m,16,18,9,4,'z');set(m,12,19,'T');
 for(const [x,y] of [[7,2],[16,3],[25,6],[8,15],[11,16],[5,21],[26,17],[15,11],[1,1]])set(m,x,y,'F');
 for(const [x,y] of [[16,6],[26,9],[1,12],[25,20],[7,17]])set(m,x,y,'T');
 set(m,15,7,'P');set(m,26,13,'P');set(m,15,17,'P');set(m,8,13,'P');set(m,12,1,'P');
 m.signs={'15,7':'NOUR VILLAGE — "Allah is the Light of the heavens and the earth." (Qur\'an 24:35)','26,13':'EAST → Fields Road: Yassine\'s flock and Ilyas\'s cornfield.','15,17':'MUSALLA — open-air prayer ground for the two Eids.','8,13':'NOUR SCHOOL — "Read! In the name of your Lord who created." (96:1)','12,1':'NORTH → Lookout Hill. Best place to watch the sky.'};
 warp(m,13,0,'hill',6,10,'up');warp(m,14,0,'hill',7,10,'up');
 warp(m,27,14,'fields',1,6,'right');warp(m,27,15,'fields',1,7,'right');
 warp(m,4,6,'home',4,6,'up');warp(m,9,6,'joseph',3,5,'up');warp(m,20,5,'mosque',6,8,'up');warp(m,4,12,'school',5,7,'up');warp(m,10,12,'adam',3,5,'up','adamDoor');warp(m,18,12,'driss',3,5,'up');
}
{const m=mk('hill',14,12,'.',{name:'Lookout Hill',night:true,enc:true});border(m,'T');rect(m,0,0,14,2,'*');rect(m,6,4,2,8,':');set(m,4,3,'b');rect(m,1,6,3,3,',');rect(m,10,7,3,3,',');set(m,2,2,'F');set(m,11,3,'F');rect(m,5,2,4,2,':');
 warp(m,6,11,'village',13,1,'down');warp(m,7,11,'village',14,1,'down')}
{const m=mk('fields',36,14,'.',{name:'Fields Road',enc:true});border(m,'T');rect(m,0,6,35,2,':');
 rect(m,4,2,5,3,',');rect(m,12,9,6,3,',');rect(m,17,2,4,3,',');set(m,10,3,'U');
 rect(m,24,1,9,1,'#');rect(m,24,5,9,1,'#');rect(m,24,1,1,5,'#');rect(m,32,1,1,5,'#');
 rect(m,24,9,10,4,'C');set(m,22,8,'P');set(m,3,5,'P');
 for(const [x,y] of [[2,10],[8,12],[20,11],[33,7]])set(m,x,y,'F');
 m.signs={'22,8':'ILYAS\'S CORNFIELD (south) · YASSINE\'S FLOCK (north)','3,5':'FIELDS ROAD — watch out for tall grass: whispers hide there.'};
 warp(m,0,6,'village',26,14,'left');warp(m,0,7,'village',26,15,'left')}
{const m=room('home',10,8,[4,5],'village',4,7);set(m,1,1,'L');set(m,2,1,'L');set(m,4,1,'o');rect(m,6,1,3,1,'n');set(m,8,3,'e');set(m,8,4,'l');rect(m,3,4,2,1,'t');m.name='Hamza\'s home'}
{const m=room('joseph',8,7,[3,4],'village',9,7);set(m,1,1,'L');set(m,3,1,'o');set(m,6,1,'n');set(m,5,4,'t');m.name='Mr. Joseph\'s house'}
{const m=room('adam',8,7,[3,4],'village',10,13);set(m,1,1,'o');set(m,5,1,'L');set(m,6,1,'L');rect(m,2,3,2,1,'t');m.name='Adam\'s house'}
{const m=room('driss',8,7,[3,4],'village',18,13);set(m,2,1,'o');set(m,5,1,'L');set(m,6,3,'t');m.name='House of Ammi Driss'}
{const m=room('school',12,9,[5,6],'village',4,13);rect(m,4,1,4,1,'a');for(const [x,y] of [[2,4],[4,4],[7,4],[9,4],[2,6],[4,6],[7,6],[9,6]])set(m,x,y,'d');set(m,10,1,'L');m.name='Nour School'}
{const m=room('mosque',14,10,[6,7],'village',20,6);rect(m,0,2,14,6,'k');set(m,6,1,'h');set(m,7,1,'j');set(m,1,6,'u');set(m,1,7,'u');set(m,12,8,'L');set(m,3,1,'o');set(m,10,1,'o');m.name='Masjid an-Nour'}
{const m=mk('dream',14,12,'z',{name:'A dream of long ago',out:'r',outdoor:false,dream:true});border(m,'r');rect(m,1,1,12,1,'r')}
{const m=mk('haram',20,18,'y',{name:'Al-Masjid al-Haram',out:'q',outdoor:true});border(m,'q');rect(m,9,7,3,3,'K');rect(m,12,9,7,1,'g');set(m,19,4,'x');warp(m,19,4,'masa',3,3,'down','sai')}
{const m=mk('masa',7,26,'y',{name:'Safa & Marwa',out:'q',outdoor:false});border(m,'q');rect(m,1,1,5,2,'Y');rect(m,1,23,5,2,'Y');rect(m,1,11,5,1,'g');rect(m,1,14,5,1,'g')}
{const m=mk('arafah',18,12,'z',{name:'Plain of Arafah',out:'X'});border(m,'X');rect(m,7,1,4,2,'X');for(const [x,y] of [[2,3],[3,3],[14,3],[15,3],[2,8],[15,8],[4,6],[13,6]])set(m,x,y,'N');set(m,6,3,'P');m.signs={'6,3':'JABAL AR-RAHMA — the Mount of Mercy. Du\'a may be made anywhere on Arafah.'}}
{const m=mk('mina',18,12,'z',{name:'Mina',out:'N'});border(m,'N');for(let x=2;x<16;x+=3){set(m,x,1,'N')}for(let x=2;x<16;x+=4)set(m,x,10,'N')}
