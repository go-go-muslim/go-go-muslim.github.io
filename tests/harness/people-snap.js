/* ---- debug: every character's usual spots on each map, and how they look there (for the map editor) ---- */
window.__peopleSnap=function(){PEOPLE_OFF=true;const G0={ch:G.ch,gm:G.gm,map:G.map,f:G.f},now0=window.__NOW,spots={},pics=[],picIx={};
 const HOURS=[6.5,8,9.5,10.5,12,13.5,15,16.5,18,19.5,21,22.5],DAYS=[['mon','2027-01-04'],['fri','2027-01-08']];
 const hh=h=>String(Math.floor(h)).padStart(2,'0')+':'+(h%1?'30':'00'),add=(L,v)=>{if(!L.includes(v))L.push(v)};
 for(let ch=0;ch<=6;ch++)for(const [dn,ds] of DAYS)for(const h of HOURS){G.ch=ch;G.gm=h*60;window.__NOW=ds+'T'+hh(h)+':00';
  for(const d of NPCDEFS){let a;try{a=d.at()}catch(e){continue}if(!a||!MAPS[a[0]])continue;const k=d.id+'@'+a[0]+':'+a[1]+','+a[2];
   const s=spots[k]||(spots[k]={key:k,id:d.id,map:a[0],x:a[1],y:a[2],dir:a[3]||'down',ch:[],h:[],d:[]});add(s.ch,ch);add(s.h,h);add(s.d,dn)}}
 /* walkers that wander through many squares of one map are left out */
 const per={};for(const s of Object.values(spots)){const k=s.id+'@'+s.map;per[k]=(per[k]||0)+1}
 const out=Object.values(spots).filter(s=>per[s.id+'@'+s.map]<=6);
 const c=g.canvas;
 for(const s of out){const d=NPCDEFS.find(n=>n.id===s.id);G.map=s.map;G.ch=s.ch[0];G.gm=s.h[0]*60;window.__NOW=(s.d[0]==='fri'?'2027-01-08':'2027-01-04')+'T'+hh(s.h[0])+':00';
  let sit=0;try{sit=typeof d.sit==='function'?d.sit():d.sit}catch(e){}s.sit=sit?1:0;
  g.save();g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,160,140);g.restore();
  try{drawNpc({id:d.id,def:d,x:s.x,y:s.y,hx:s.x,hy:s.y,fx:s.x,fy:s.y,dir:s.dir,hd:s.dir,t:1,moving:false},24,40,0)}catch(e){continue}
  const im=g.getImageData(0,0,160,140),D=im.data;let x0=160,y0=140,x1=-1,y1=-1;
  for(let y=0;y<140;y++)for(let x=0;x<160;x++)if(D[(y*160+x)*4+3]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1<0)continue;const w=x1-x0+1,h=y1-y0+1,t=document.createElement('canvas');t.width=w;t.height=h;t.getContext('2d').putImageData(g.getImageData(x0,y0,w,h),0,0);
  const src=t.toDataURL(),pk=src+'|'+x0+','+y0;if(picIx[pk]==null){picIx[pk]=pics.length;pics.push({src,ox:x0/2-24,oy:y0/2-40,w:w/2,h:h/2})}s.pic=picIx[pk]}
 Object.assign(G,G0);window.__NOW=now0;PEOPLE_OFF=false;return {spots:out.filter(s=>s.pic!=null),pics}};
