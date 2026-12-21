/* src/graphics/hands.js
   The pointing hand, used wherever a character points (tashahhud, tawhid, a teacher's "no").
   Drawn like the reference sketches: a round closed fist with the curled fingers showing,
   the thumb folded over them, and only the index finger straight out.
   (All files share one scope and load in the order of src/manifest.json.) */
/* pointHand(x, y, o)
   x, y   centre of the fist
   o.a    direction of the index finger, in radians: 0 = right, -Math.PI/2 = up, Math.PI = left
   o.r    radius of the fist (the finger is about 2.3 × r long)
   o.skin, o.out (outline), o.shade (folds)
   o.side 1 or -1: which side of the finger the folded fingers are on (mirror the hand) */
function pointHand(x,y,o={}){const a=o.a||0,r=o.r||3,skin=o.skin||'#e6b088',out=o.out||'#3d2b25',shade=o.shade||'rgba(120,70,45,.75)',sd=o.side||1;
 const dx=Math.cos(a),dy=Math.sin(a),px=-dy*sd,py=dx*sd;          /* along the finger / across it */
 const P=(u,v)=>[x+dx*u+px*v,y+dy*u+py*v];
 const lw=Math.max(.45,r*.2),cap=(p1,p2,w,col)=>{g.lineCap='round';g.strokeStyle=out;g.lineWidth=w+lw*2;g.beginPath();g.moveTo(...p1);g.lineTo(...p2);g.stroke();g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(...p1);g.lineTo(...p2);g.stroke()};
 /* the fist (palm) */
 g.fillStyle=out;g.beginPath();g.arc(x,y,r+lw,0,7);g.fill();g.fillStyle=skin;g.beginPath();g.arc(x,y,r,0,7);g.fill();
 /* three curled fingers, lined up under the index: small rounded knuckles bulging out of the fist */
 for(const v of [.72,.28,-.14])cap(P(r*.05,v*r),P(r*.82,v*r),r*.36,skin);
 g.strokeStyle=shade;g.lineWidth=Math.max(.3,r*.1);for(const v of [.72,.28,-.14]){g.beginPath();g.moveTo(...P(r*.5,v*r));g.lineTo(...P(r*.8,v*r));g.stroke()}
 /* the index finger, straight out from the top of the fist */
 cap(P(r*.05,-r*.58),P(r*2.3,-r*.64),r*.46,skin);
 g.fillStyle=skin;g.beginPath();g.arc(...P(r*.05,-r*.45),r*.42,0,7);g.fill();
 g.strokeStyle=shade;g.lineWidth=Math.max(.3,r*.1);g.beginPath();g.moveTo(...P(r*1.35,-r*.85));g.lineTo(...P(r*1.35,-r*.4));g.stroke()}
