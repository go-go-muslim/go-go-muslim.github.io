"""The Fields Road art (Dec 27): the creator's farmland painting (tools/src-art/fields.jpg -> assets/art/fields3.png,
48 x 27 squares at 32 px), the vehicles and rocks sheet (farm-vehicles.jpg), the two animal sheets (farm-animals.jpg:
cow, calf, goat, donkey, ram, wolf; farm-animals2.jpg: hen, stork, sheepdog, scorpion, snake; 6 cells per row: front,
back, right side, walk 1, walk 2, special) and Hamza pushing (hamza-push.jpg, 3 x 3: right side, back, front)
-> assets/art/farm.png and src/graphics/farm-data.js. Sizes follow the game: 32 px per square, an adult 54 px tall."""
import json, os
import numpy as np
from PIL import Image, ImageOps
from scipy import ndimage as nd
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def load(n):return ImageOps.exif_transpose(Image.open(os.path.join(ROOT,'tools/src-art',n))).convert('RGB')
load('fields.jpg').resize((1536,864),Image.LANCZOS).save(os.path.join(ROOT,'assets/art/fields3.png'))

def fgmask(a):
  r,g,b=a[...,0],a[...,1],a[...,2]
  mag=(r>140)&(b>140)&(g<130)&(r-g>60)&(b-g>60)
  return nd.binary_opening(~mag,iterations=1),mag
def clean(a,m,mag):
  """rgba crop from a boolean mask; despill the magenta fringe"""
  m=nd.binary_fill_holes(m)&~mag
  ys,xs=np.where(m);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
  rgba=np.zeros((y1-y0,x1-x0,4),np.uint8);rgba[...,:3]=a[y0:y1,x0:x1];rgba[...,3]=m[y0:y1,x0:x1]*255
  mm=m[y0:y1,x0:x1];e=mm&~nd.binary_erosion(mm,iterations=2);px=rgba[e].astype(int)
  px[:,0]=np.minimum(px[:,0],px[:,1]+50);px[:,2]=np.minimum(px[:,2],px[:,1]+50);rgba[e]=px.astype(np.uint8)
  return Image.fromarray(rgba)
def biggest(m,keep=.03):
  lab,n=nd.label(m)
  if n==0:return m
  sz=nd.sum(m,lab,range(1,n+1));return np.isin(lab,[i+1 for i,s in enumerate(sz) if s>=sz.max()*keep])
def grid(name,cols,rows):
  a=np.array(load(name)).astype(int);fg,mag=fgmask(a);H,W=fg.shape;cw,ch=W/cols,H/rows;out=[]
  for r in range(rows):
    row=[]
    for c in range(cols):
      x0,y0,x1,y1=int(c*cw),int(r*ch),int((c+1)*cw),int((r+1)*ch)
      m=np.zeros_like(fg);m[y0:y1,x0:x1]=biggest(fg[y0:y1,x0:x1]);row.append(clean(a,m,mag))
    out.append(row)
  return out
def scaled(im,s):return im.resize((max(1,round(im.width*s)),max(1,round(im.height*s))),Image.LANCZOS)
OUT={}
# ---- animals (Dec 28, in the people's style): one row per animal, scaled from the front view height ----
A1=grid('farm-animals.jpg',6,6)            # cow, calf, goat, donkey, ram, (wolf, unused)
for row,(nm,h) in zip(A1,[('cow',42),('calf',29),('goat',29),('donkey',42),('ram',32)]):
  s=h/row[0].height
  for i,im in enumerate(row):OUT[f'{nm}{i}']=scaled(im,s)
A2=grid('farm-animals2.jpg',6,5)           # hen, stork, (sheepdog), scorpion, snake
for row,(nm,h) in [(r,x) for r,x in zip(A2,[("hen",17),("stork",38),None,("scorp",14),("snake",15)]) if x]:
  s=h/row[0].height
  for i,im in enumerate(row):OUT[f'{nm}{i}']=scaled(im,s)
A3=grid('farm-animals3.jpg',6,5)           # sheepdog, cat, sheep, wolf, rooster
for row,(nm,h) in zip(A3,[('sdog',29),('cat',22),('sheep',29),('wolf',32),('rooster',23)]):
  s=h/row[0].height
  for i,im in enumerate(row):OUT[f'{nm}{i}']=scaled(im,s)
# the thirsty dog: one row of 8 (front, back, side, walk, walk, lying thirsty, drinking, happy wagging)
a=np.array(load('thirsty-dog.jpg')).astype(int);fg,mag=fgmask(a)
lab,n=nd.label(fg);big=[];small=[]
for i,sl in enumerate(nd.find_objects(lab)):
  m=(lab==i+1)&fg;(big if m.sum()>1500 else small).append([sl,m])
for sl,m in small:   # wag lines and drops join the nearest dog
  cx=(sl[1].start+sl[1].stop)/2;b=min(big,key=lambda b:abs((b[0][1].start+b[0][1].stop)/2-cx));b[1]=b[1]|m
parts=[(b[0][1].start,b[1]) for b in big]
parts.sort(key=lambda p:p[0]);assert len(parts)==8,len(parts)
T=[clean(a,m,mag) for _,m in parts];s=30/T[0].height
for i,im in enumerate(T):OUT[f'tdog{i}']=scaled(im,s)
# battle pictures (the danger battles draw their foe in a 48 x 48 box, i.e. 96 art px)
OUT['wolfB']=scaled(A3[3][5],92/A3[3][5].width);OUT['scorpB']=scaled(A2[3][5],80/A2[3][5].width)
# ---- vehicles and rocks: separate objects, matched by position ----
a=np.array(load('farm-vehicles.jpg')).astype(int);fg,mag=fgmask(a)
lab,n=nd.label(nd.binary_dilation(fg,iterations=14))
objs=[]
for i,sl in enumerate(nd.find_objects(lab)):
  m=(lab==i+1)&fg
  if m.sum()>300:objs.append(((sl[1].start+sl[1].stop)/2,(sl[0].start+sl[0].stop)/2,m))
def at(x,y):return min(objs,key=lambda o:(o[0]-x)**2+(o[1]-y)**2)[2]
V={}
for k,(x,y) in {'tractorF':(120,140),'tractorB':(366,140),'tractorS':(657,140),'tractorD':(989,140),'trailer':(185,370),
  'pickupF':(467,370),'pickupB':(683,370),'pickupS':(969,370),'truckF':(119,585),'truckS':(433,592),'cart':(835,597),
  'boulder':(96,787),'boulderD':(293,787),'rockFlat':(480,797),'rockBig':(672,780),'stones':(866,794),'hole':(1052,801)}.items():
  V[k]=clean(a,at(x,y),mag)
# sizes: tractor 2.15 squares tall in side view; pickup 4.9 long; farm truck 5.2 long; trailer 4.3 long; cart 3 wide
SC={'tractor':68/V['tractorS'].height,'pickup':157/V['pickupS'].width,'truck':166/V['truckS'].width,'trailer':138/V['trailer'].width,
    'cart':96/V['cart'].width,'boulder':30/V['boulder'].width,'rockFlat':31/V['rockFlat'].width,'rockBig':62/V['rockBig'].width,
    'stones':34/V['stones'].width,'hole':36/V['hole'].width}
for k,im in V.items():
  grp=next(g for g in ['tractor','pickup','truck','trailer','cart','boulder','rockFlat','rockBig','stones','hole'] if k.startswith(g))
  OUT[k]=scaled(im,SC[grp])
# ---- Hamza pushing: 3 x 3 (right side, back = pushing up, front = pushing down) ----
P=grid('hamza-push.jpg',3,3);s=45/P[2][0].height
for r,d in enumerate(['R','U','D']):
  for i in range(3):OUT[f'push{d}{i}']=scaled(P[r][i],s)
# ---- pack ----
for k,im in OUT.items():
  al=np.array(im);al[...,3]=np.where(al[...,3]>110,255,0);OUT[k]=Image.fromarray(al)
W=1024;x=y=rh=0;rects={};pl=[]
for k,im in sorted(OUT.items(),key=lambda kv:-kv[1].height):
  if x+im.width>W:x=0;y+=rh+2;rh=0
  rects[k]=[x,y,im.width,im.height];pl.append((im,x,y));x+=im.width+2;rh=max(rh,im.height)
S=Image.new('RGBA',(W,y+rh),(0,0,0,0))
for im,xx,yy in pl:S.paste(im,(xx,yy))
S.save(os.path.join(ROOT,'assets/art/farm.png'))
open(os.path.join(ROOT,'src/graphics/farm-data.js'),'w').write("/* src/graphics/farm-data.js — generated by tools/cut-farm.py. Do not edit by hand.\n   Animals (cow, calf, goat, donkey, ram, wolf, hen, stork, sdog = sheepdog, scorp = scorpion, snake): 0 front, 1 back,\n   2 right side, 3-4 walking right, 5 special. Vehicles, rocks, Hamza pushing (pushR/U/D 0-2), battle pictures wolfB, scorpB.\n   (All files share one scope and load in the order of src/manifest.json.) */\nconst FARMDATA="+json.dumps(rects,separators=(',',':'))+";\n")
print(S.size,len(rects))
