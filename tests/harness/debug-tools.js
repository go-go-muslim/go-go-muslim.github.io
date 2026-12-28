
/* ---- debug: reachability + overlays ---- */
window.__D={G:()=>G,MAPS,loadMap,refreshNpcs,npcs:()=>npcs,
 entries(id){const E=[];const T={arafah:[[9,10]],bedroom:[[4,5]],dream:[[7,9]],haram:[[10,16]],home:[[6,6]],mina:[[9,10]]};if(T[id])E.push(...T[id]);for(const k in MAPS){for(const w of MAPS[k].warps)if(w.to===id)E.push(w.tx<0?[-w.tx,-w.ty]:REMAP[id]?REMAP[id](w.tx,w.ty):[w.tx,w.ty])}return E},
 reach(id,extra){const save=G.map,sx=G.x,sy=G.y;G.map=id;G.x=-99;G.y=-99;refreshNpcs();const m=MAPS[id];
  const block=(x,y)=>{if(x<0||y<0||x>=m.w||y>=m.h)return true;if(!WALK.has(m.t[y][x]))return true;const n=npcs.find(n=>n.x===x&&n.y===y);return !!(n&&!n.def.wander)};
  const E=this.entries(id).concat(extra||[]);const seen=new Set(),q=[];for(const [x,y] of E){if(!block(x,y)){seen.add(x+','+y);q.push([x,y])}}
  while(q.length){const [x,y]=q.shift();for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,k=nx+','+ny;if(seen.has(k)||block(nx,ny))continue;seen.add(k);q.push([nx,ny])}}
  const near=(x,y)=>[[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>seen.has((x+dx)+','+(y+dy)));
  const bad=[];
  for(const n of npcs){if(!n.def.talk)continue;if(!near(n.x,n.y))bad.push('NPC '+n.id+'@'+n.x+','+n.y)}
  const vis=new Set();for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){const t=m.t[y][x];if(!TILE_TALK[t]||'~#X'.includes(t)||vis.has(x+','+y))continue;const comp=[],st=[[x,y]];vis.add(x+','+y);while(st.length){const [a,b]=st.pop();comp.push([a,b]);for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const k=(a+dx)+','+(b+dy);if(!vis.has(k)&&m.t[b+dy]&&m.t[b+dy][a+dx]===t){vis.add(k);st.push([a+dx,b+dy])}}}if(!comp.some(([a,b])=>near(a,b)))bad.push('tile '+t+'@'+x+','+y+'('+comp.length+')')}
  for(const k in m.signs){const [x,y]=k.split(',').map(Number);if(!near(x,y))bad.push('sign@'+k)}
  for(const w of m.warps){const ok=DOORS.has(m.t[w.y][w.x])?near(w.x,w.y):seen.has(w.x+','+w.y);if(!ok)bad.push('warp->'+w.to+'@'+w.x+','+w.y)}
  const res={id,entries:E.length,reach:seen.size,bad,seen:[...seen]};G.map=save;G.x=sx;G.y=sy;refreshNpcs();return res},
 split(id){const save=G.map,sx=G.x,sy=G.y;G.map=id;G.x=-99;G.y=-99;refreshNpcs();const m=MAPS[id];
  const block=(x,y)=>{if(x<0||y<0||x>=m.w||y>=m.h)return true;if(!WALK.has(m.t[y][x]))return true;const n=npcs.find(n=>n.x===x&&n.y===y);return !!(n&&!n.def.wander)};
  const E=this.entries(id).filter(([x,y])=>!block(x,y));const targets=E.concat(m.warps.map(w=>[w.x,w.y]));const out=[];
  for(const [sx0,sy0] of E){const seen=new Set([sx0+','+sy0]),q=[[sx0,sy0]];while(q.length){const [x,y]=q.shift();for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,k=nx+','+ny;if(seen.has(k)||block(nx,ny))continue;seen.add(k);q.push([nx,ny])}}
   const miss=targets.filter(([x,y])=>DOORS.has(m.t[y][x])?![[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>seen.has((x+dx)+','+(y+dy))):!seen.has(x+','+y));if(miss.length)out.push('from '+sx0+','+sy0+' cannot reach '+miss.map(p=>p.join(',')).join(' '))}
  G.map=save;G.x=sx;G.y=sy;refreshNpcs();return out},
 all(){const out=[];for(const id in MAPS){const r=this.reach(id);const s=this.split(id);if(r.bad.length||s.length)out.push(id+': '+r.bad.concat(s).join(' | '))}return out},
 full(id){const save=[G.map,G.x,G.y];const look=playerLook;playerLook=()=>({f:null});G.map=id;refreshNpcs();const m=MAPS[id];P.moving=false;
  const big=document.createElement('canvas');big.width=m.w*32;big.height=m.h*32;const bx=big.getContext('2d');
  for(let y=0;y<m.h;y+=3)for(let x=0;x<m.w;x+=4){G.x=x;G.y=y;render();const [ppx,ppy]=mePix();const mw=m.w*16,mh=m.h*16;let cx=mw<=160?(mw-160)/2:clamp(ppx-72,0,mw-160),cy=mh<=144?(mh-144)/2:clamp(ppy-64,0,mh-144);bx.drawImage(cv,Math.round(cx*2),Math.round(cy*2))}
  const r=this.reach(id);const S=new Set(r.seen);G.map=id;refreshNpcs();
  for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){const t=m.t[y][x];if(!WALK.has(t)){bx.fillStyle='rgba(255,0,0,.45)';bx.fillRect(x*32+4,y*32+4,24,24)}else if(S.has(x+','+y)){bx.strokeStyle='#0f0';bx.lineWidth=2;bx.strokeRect(x*32+3,y*32+3,26,26);bx.lineWidth=1}else if(!S.has(x+','+y)){bx.fillStyle='rgba(255,0,255,.35)';bx.fillRect(x*32,y*32,32,32)}
   bx.strokeStyle='rgba(0,0,0,.25)';bx.strokeRect(x*32+.5,y*32+.5,32,32);bx.fillStyle='#000';bx.font='9px monospace';bx.fillText(t,x*32+2,y*32+10)}
  for(const w of m.warps){bx.strokeStyle='#00f';bx.lineWidth=3;bx.strokeRect(w.x*32+3,w.y*32+3,26,26);bx.lineWidth=1}
  for(const n of npcs){bx.strokeStyle='#ff0';bx.lineWidth=3;bx.strokeRect(n.x*32+2,n.y*32+2,28,28);bx.lineWidth=1;bx.fillStyle='#ff0';bx.fillText(n.id,n.x*32+2,n.y*32+30)}
  for(let x=0;x<m.w;x+=5){bx.fillStyle='#fff';bx.fillText(x,x*32+2,20)}for(let y=0;y<m.h;y+=5){bx.fillStyle='#fff';bx.fillText(y,2,y*32+20)}
  playerLook=look;[G.map,G.x,G.y]=save;refreshNpcs();return big.toDataURL()}
};

window.__AS={antScene,setCut};
window.__PT={PR,setCut,prScene,toPose,picks,chestHands,kneeHand,miniFig,compassScene,skyTime,hl,POSE};
window.__SP=SP;window.__LF=legFrame;
window.__PT2={prayerTimes,mosqueTime};

/* map audit: the whole map, with blocked tiles in red and doors in yellow (used by tests/map_audit.py) */
window.__mapShot=function(id){const m=MAPS[id];if(!m)return null;
 if(!m.paint&&!m.pre&&IMG.atlas)buildPre(m);if(m.paint&&IMG.atlas)paintedObjs(m);
 const c=document.createElement('canvas');c.width=m.w*32;c.height=m.h*32;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
 if(m.paint){const im=IMG[m.paint.img];if(im)x.drawImage(im,m.paint.sx,m.paint.sy,m.w*32,m.h*32,0,0,m.w*32,m.h*32)}else if(m.pre)x.drawImage(m.pre,0,0,m.w*32,m.h*32);
 for(const o of (m.objs||[])){x.drawImage(o.c,(o.x-o.w/2)*2,(o.y-o.h)*2,o.w*2,o.h*2)}
 for(let ty=0;ty<m.h;ty++)for(let tx=0;tx<m.w;tx++){const t=m.t[ty][tx];
  if(DOORS.has(t)){x.fillStyle='rgba(255,220,0,.45)';x.fillRect(tx*32,ty*32,32,32)}
  else if(!WALK.has(t)){x.fillStyle='rgba(255,0,0,.33)';x.fillRect(tx*32,ty*32,32,32);x.fillStyle='rgba(255,255,255,.9)';x.font='10px monospace';x.fillText(t,tx*32+2,ty*32+11)}}
 x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=1;for(let i=0;i<=m.w;i++){x.beginPath();x.moveTo(i*32,0);x.lineTo(i*32,m.h*32);x.stroke()}for(let i=0;i<=m.h;i++){x.beginPath();x.moveTo(0,i*32);x.lineTo(m.w*32,i*32);x.stroke()}
 x.fillStyle='#000';x.font='bold 9px monospace';for(let i=0;i<m.w;i++)x.fillText(i,i*32+2,m.h*32-2);for(let j=0;j<m.h;j++)x.fillText(j,m.w*32-14,j*32+20);
 return c.toDataURL('image/png')};
window.__maps=()=>Object.keys(MAPS).map(k=>[k,MAPS[k].w,MAPS[k].h,!!MAPS[k].paint]);
window.__D.ev=(s,a)=>eval(s)(a);   /* tests: run code inside the game's scope (tests/joystick.py) */
