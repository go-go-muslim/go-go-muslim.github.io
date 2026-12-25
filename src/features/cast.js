/* src/features/cast.js
   The new cast: every look number ({f: n}, see story/looks.js) gets the creator's new figure
   (assets/art/cast.png, cut by tools/cut-cast.py), in place of the old picture — front view,
   back view and leg measurements — so every scene, in every file, shows the new figure.
   Hamza keeps his original sprite and walking animation.
   Until the picture has loaded, the old figures stay, so nobody is ever invisible.
   (All files share one scope and load in the order of src/manifest.json.) */
ARTP.then(()=>loadImg('cast','art/cast.png')).then(()=>{const im=IMG.cast;if(!im)return;
 for(const [k,[x,y,w,h]] of Object.entries(CASTDATA.rects)){const c=mkc(w,h);c.getContext('2d').drawImage(im,x,y,w,h,0,0,w,h);SP[k]=c}
 for(const [k,m] of Object.entries(CASTDATA.legs))ARTM.legs[k]=m;
 stepC.clear&&stepC.clear()});
