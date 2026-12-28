"""The prayer lessons in the creator's art (Dec 28): Hamza praying in the white qamis (pray-moves.jpg 4 x 4, mostly
front view, ruku/going down/sujud from the side facing right; row 4 = wrong ways for the quizzes), from behind
(pray-back.jpg 4 x 2), in his everyday clothes (pray-casual.jpg 4 x 2: standing, pointing, hand on heart, holding the
qamis; from behind squatting at the mat x 3, standing), the mat / clothes (pray-objects.jpg), Uncle Bilal bringing the
qamis (pray-bilal.jpg), the mosque seen from the side (pray-bg.jpg) and its panorama (pray-pano.jpg)
-> assets/art/prayer.png, pray-bg.png, pray-pano.png and src/graphics/prayer-data.js.
Figure entries carry a 5th number: the x of the feet (for drawing them on the spot)."""
import json, os
import numpy as np
from PIL import Image, ImageOps
from scipy import ndimage as nd
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def load(n):return ImageOps.exif_transpose(Image.open(os.path.join(ROOT,'tools/src-art',n))).convert('RGB')
load('pray-bg.jpg').resize((384,288),Image.LANCZOS).save(os.path.join(ROOT,'assets/art/pray-bg.png'))
load('pray-pano.jpg').resize((672,168),Image.LANCZOS).save(os.path.join(ROOT,'assets/art/pray-pano.png'))
def fgmask(a):
  r,g,b=a[...,0],a[...,1],a[...,2];mag=(r>140)&(b>140)&(g<130)&(r-g>60)&(b-g>60);return nd.binary_opening(~mag,iterations=1),mag
def clean(a,m,mag):
  m=nd.binary_fill_holes(m)&~mag;ys,xs=np.where(m);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
  o=np.zeros((y1-y0,x1-x0,4),np.uint8);o[...,:3]=a[y0:y1,x0:x1];o[...,3]=m[y0:y1,x0:x1]*255
  e=m[y0:y1,x0:x1]&~nd.binary_erosion(m[y0:y1,x0:x1],iterations=2);px=o[e].astype(int);px[:,0]=np.minimum(px[:,0],px[:,1]+60);px[:,2]=np.minimum(px[:,2],px[:,1]+60);o[e]=px.astype(np.uint8)
  return Image.fromarray(o)
def grid(n,cols,rows):
  a=np.array(load(n)).astype(int);fg,mag=fgmask(a);H,W=fg.shape;out=[]
  for r in range(rows):
    for c in range(cols):
      x0,y0,x1,y1=int(c*W/cols),int(r*H/rows),int((c+1)*W/cols),int((r+1)*H/rows)
      sub=fg[y0:y1,x0:x1];lab,k=nd.label(sub);sz=nd.sum(sub,lab,range(1,k+1))
      keep=np.isin(lab,[i+1 for i,s in enumerate(sz) if s>sz.max()*.02]);m=np.zeros_like(fg);m[y0:y1,x0:x1]=keep;out.append(clean(a,m,mag))
  return out
def objects(n):
  a=np.array(load(n)).astype(int);fg,mag=fgmask(a);lab,k=nd.label(nd.binary_dilation(fg,iterations=8));objs=[]
  for i,sl in enumerate(nd.find_objects(lab)):
    m=(lab==i+1)&fg
    if m.sum()>800:objs.append(((sl[0].start+sl[0].stop)/2,(sl[1].start+sl[1].stop)/2,m))
  H=a.shape[0];objs.sort(key=lambda o:(int(o[0]>H/2),o[1]));return [clean(a,o[2],mag) for o in objs]
def sc(im,s):return im.resize((max(1,round(im.width*s)),max(1,round(im.height*s))),Image.LANCZOS)
OUT={};FEET={}
def figs(prefix,ims,cols,ref):
  s=104/ims[ref].height
  for i,im in enumerate(ims):
    k=f'{prefix}{i//cols+1}{i%cols+1}';im=sc(im,s);al=np.array(im)[...,3]>110;h=al.shape[0]
    ys,xs=np.where(al[int(h*.92):]);FEET[k]=round(float(xs.mean()),1) if len(xs) else im.width/2;OUT[k]=im
figs('m',grid('pray-moves.jpg',4,4),4,0)
figs('k',grid('pray-back.jpg',4,2),4,0)
figs('c',grid('pray-casual.jpg',4,2),4,0)
figs('r',grid('pray-fix.jpg',4,2),4,3)        # fixes (Dec 28 evening): r11-12 ruku', r13 half-way, r14 standing side; r21-24 sitting, r22-23 tashahhud pointing
# single frames drawn by the creator (Dec 28, late): the salam to the RIGHT and to the LEFT, and the tashahhud hand
def single(n):
  a=np.array(load(n)).astype(int);fg,mag=fgmask(a);lab,k=nd.label(fg);sz=nd.sum(fg,lab,range(1,k+1))
  m=np.isin(lab,[i+1 for i,v in enumerate(sz) if v>sz.max()*.02]);return clean(a,m,mag)
for k,n in (('s1','pray-salam-right.png'),('s2','pray-salam-left.png'),('t1','pray-tashahhud.png')):
  im=single(n);im=sc(im,OUT['r24'].height/im.height);OUT[k]=im;FEET[k]=im.width/2
def flatten_back(im,th=30,py=48,px=14):
  """Gemini keeps drawing a half bow: turn the upper body forward around the back of the hips so the back is level."""
  import math
  c=np.array(im);h,w=c.shape[:2];W,H=w+40,h+10;out=np.zeros((H,W,4),np.uint8);t=math.radians(th)
  for Y in range(H):
    for X in range(W):
      sx,sy=X,Y-10;dx,dy=sx-px,sy-py
      ux=dx*math.cos(t)+dy*math.sin(t)+px;uy=-dx*math.sin(t)+dy*math.cos(t)+py
      if uy<py:
        X0,Y0=int(round(ux)),int(round(uy))
        if 0<=X0<w and 0<=Y0<h and c[Y0,X0,3]>0:out[Y,X]=c[Y0,X0];continue
      if 0<=sx<w and py-9<=sy<h and c[sy,sx,3]>0:out[Y,X]=c[sy,sx]
  ys,xs=np.where(out[...,3]>0);return Image.fromarray(out[ys.min():,:xs.max()+1])
for k in ('r11','r12'):OUT[k]=flatten_back(OUT[k])
for i,im in enumerate(grid('pray-cards.jpg',3,3)):  # the A/B/C quiz cards: q1x hands on the chest, q2x the right hand, q3x ruku'
  OUT[f'q{i//3+1}{i%3+1}']=sc(im,110/max(im.width,im.height))
ob=objects('pray-objects.jpg')
for k,w,im in zip(['rugTop','rugSide','rugRoll','qamis','cap'],[128,112,60,52,26],ob):OUT[k]=sc(im,w/im.width)
for k,im in zip(['bq0','bq1'],objects('pray-bilal.jpg')):OUT[k]=sc(im,170/im.height)
for k,im in OUT.items():
  al=np.array(im);al[...,3]=np.where(al[...,3]>110,255,0);OUT[k]=Image.fromarray(al)
W=1400;x=y=rh=0;rects={};pl=[]
for k,im in sorted(OUT.items(),key=lambda kv:-kv[1].height):
  if x+im.width>W:x=0;y+=rh+2;rh=0
  rects[k]=[x,y,im.width,im.height]+([FEET[k]] if k in FEET else []);pl.append((im,x,y));x+=im.width+2;rh=max(rh,im.height)
S=Image.new('RGBA',(W,y+rh),(0,0,0,0))
for im,xx,yy in pl:S.paste(im,(xx,yy))
S.save(os.path.join(ROOT,'assets/art/prayer.png'))
open(os.path.join(ROOT,'src/graphics/prayer-data.js'),'w').write("/* src/graphics/prayer-data.js — generated by tools/cut-prayer.py. Do not edit by hand.\n   m11-m44 praying in the qamis, r11-r24 fixed ruku'/tashahhud, s1/s2 salam right/left, t1 tashahhud, q11-q33 quiz cards, k11-k24 from behind, c11-c24 everyday clothes, rugTop/rugSide/rugRoll, qamis, cap, bq0-1 Uncle Bilal.\n   (All files share one scope and load in the order of src/manifest.json.) */\nconst PRAYDATA="+json.dumps(rects,separators=(',',':'))+";\n")
print(S.size,len(rects))
