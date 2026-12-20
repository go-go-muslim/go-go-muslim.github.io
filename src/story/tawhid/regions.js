/* src/story/tawhid/regions.js
   Shrine (darih) and cedar forest maps.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- new regions ---------- */
{const f=MAPS.fields;set(f,35,6,':');set(f,35,7,':');warp(f,35,6,'shrine',1,6,'right');warp(f,35,7,'shrine',1,7,'right');
 const m=mk('shrine',26,16,'.',{name:'Shrine of Sidi Lahcen',enc:false});border(m,'T');rect(m,0,6,13,2,':');set(m,0,6,':');set(m,0,7,':');
 rect(m,8,5,10,4,':');rect(m,11,2,4,3,'H');
 for(const [gx,gy] of [[19,4],[21,4],[23,4],[19,7],[21,7],[23,7],[19,10],[21,10],[23,10]]){set(m,gx,gy,'H');(m.extra=m.extra||[]).push({sp:'grave',x:gx*16+8,y:gy*16+14,w:18,h:12})}
 for(const [tx,ty] of [[4,3],[7,12],[15,12],[3,11]])set(m,tx,ty,'T');
 m.extra.push({sp:'qubba',x:13*16,y:5*16+2,w:66,h:75});
 warp(m,0,6,'fields',34,6,'left');warp(m,0,7,'fields',34,7,'left');m.signs={};}
{const h=MAPS.hill;rect(h,0,9,6,1,':');warp(h,0,9,'forest',22,8,'left');
 const m=mk('forest',24,16,'.',{name:'Cedar Forest',enc:false});border(m,'T');
 const keep=new Set();const K=(x,y)=>keep.add(x+','+y);
 for(let x=3;x<24;x++){K(x,8);K(x,7)}for(let y=3;y<9;y++){K(14,y);K(13,y)}for(let x=13;x<22;x++)for(let y=2;y<7;y++)K(x,y);for(let x=1;x<9;x++)for(let y=6;y<12;y++)K(x,y);
 const rr=rnd(91);for(let y=1;y<15;y++)for(let x=1;x<23;x++){if(keep.has(x+','+y))continue;let near=false;for(const [dx,dy] of [[0,1],[0,-1],[1,0],[-1,0]])if(keep.has((x+dx)+','+(y+dy)))near=true;if(rr()<(near?.25:.55))set(m,x,y,'T')}
 rect(m,3,7,21,2,':');rect(m,13,3,2,5,':');set(m,23,8,':');
 rect(m,17,1,4,2,'H');set(m,16,4,'H');
 m.extra=[{sp:'hutD',x:19*16,y:3*16+2,w:40,h:40}];m.dim=()=>G.f.forestDusk&&!has('tamima')?.5:.24;
 warp(m,23,8,'hill',1,9,'right');m.signs={}}
