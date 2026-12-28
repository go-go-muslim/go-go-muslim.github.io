"""The wudu lesson art: the bathroom (tools/src-art/wudu-bathroom.jpg -> assets/art/wudu-bg.png), Hamza's 12
seated poses (wudu-hamza.jpg, 4x3 cells on magenta; the small stool Gemini drew under him is erased, so he sits
on the bathroom's stool) and Uncle Bilal's 4 waist-up poses (wudu-bilal.jpg, 2x2) -> assets/art/wudu-people.png
and src/graphics/wudu-data.js."""
import json, os, colorsys
import numpy as np
from PIL import Image, ImageOps
from scipy import ndimage as nd
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def load(n):return ImageOps.exif_transpose(Image.open(os.path.join(ROOT,'tools/src-art',n))).convert('RGB')
load('wudu-bathroom.jpg').resize((768,576),Image.LANCZOS).save(os.path.join(ROOT,'assets/art/wudu-bg.png'))
def cells(img,cols,rows):
  a=np.array(img).astype(int);r,g,b=a[...,0],a[...,1],a[...,2];fg=nd.binary_opening(~((r>150)&(b>150)&(g<120)&(abs(r-b)<90)),iterations=1)
  H,W=fg.shape;cw,ch=W/cols,H/rows;out=[]
  for rw in range(rows):
    for c in range(cols):
      x0,y0,x1,y1=int(c*cw),int(rw*ch),int((c+1)*cw),int((rw+1)*ch)
      m=fg[y0:y1,x0:x1];lab,n=nd.label(m);sz=nd.sum(m,lab,range(1,n+1));k=int(np.argmax(sz))+1;mm=lab==k
      for j in range(1,n+1):
        if sz[j-1]>sz[k-1]*.02: mm|=lab==j
      mm=nd.binary_fill_holes(mm)&~((r[y0:y1,x0:x1]>120)&(b[y0:y1,x0:x1]>120)&(g[y0:y1,x0:x1]<110)&(r[y0:y1,x0:x1]-g[y0:y1,x0:x1]>70)&(b[y0:y1,x0:x1]-g[y0:y1,x0:x1]>70))
      rgba=np.zeros((y1-y0,x1-x0,4),np.uint8);rgba[...,:3]=a[y0:y1,x0:x1];rgba[...,3]=mm*255
      e=mm&~nd.binary_erosion(mm,iterations=2);px=rgba[e].astype(int);px[:,0]=np.minimum(px[:,0],px[:,1]+45);px[:,2]=np.minimum(px[:,2],px[:,1]+45);rgba[e]=px.astype(np.uint8)
      out.append(rgba)
  return out
def erase_stool(rgba):
  """remove the wooden stool (brown wood + its dark outline) from the lower part of the figure"""
  h,w=rgba.shape[:2];al=rgba[...,3]>0;ys,xs=np.where(al);top,bot=ys.min(),ys.max()
  f=rgba[...,:3].astype(float)/255;mx=f.max(2);mn=f.min(2);V=mx;S=np.where(mx>0,(mx-mn)/np.maximum(mx,1e-6),0)
  r,g,b=f[...,0],f[...,1],f[...,2];d=np.maximum(mx-mn,1e-6)
  H=np.where(mx==r,((g-b)/d)%6,np.where(mx==g,(b-r)/d+2,(r-g)/d+4))/6
  zone=np.zeros((h,w),bool);zone[int(top+(bot-top)*.6):,:]=True
  wood=zone&al&(H>.03)&(H<.13)&(S>.4)&(V>.3)&(V<.7)
  lab,n=nd.label(wood);sz=nd.sum(wood,lab,range(1,n+1));wood=np.isin(lab,[i+1 for i,v in enumerate(sz) if v>40])
  ys2,xs2=np.where(wood);box=np.zeros((h,w),bool);box[max(0,ys2.min()-6):ys2.max()+7,max(0,xs2.min()-6):xs2.max()+7]=True
  skin=al&(V>.74)&((H<.13)|(H>.95))&(S>.2);blue=al&(H>.5)&(H<.72)&(S>.3)&(V>.3)
  keep=nd.binary_dilation(skin|blue,iterations=2)
  dark=box&al&(V<.45)&~((H>.5)&(H<.72)&(V>.25))
  rem=(wood|(dark&~keep))&box
  rgba=rgba.copy();rgba[rem,3]=0
  m=rgba[...,3]>0;m2=nd.binary_opening(m,iterations=2)|~box;m&=m2;rgba[...,3]=m*255
  lab,n=nd.label(m)
  if n>1:
    sz=nd.sum(m,lab,range(1,n+1));rgba[~np.isin(lab,[i+1 for i,v in enumerate(sz) if v>sz.max()*.01]),3]=0
  return rgba
out={}
hz=cells(load('wudu-hamza.jpg'),4,3)
for i,c in enumerate(hz):
  c=erase_stool(c);ys,xs=np.where(c[...,3]>0);im=Image.fromarray(c).crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1))
  s=.56;out[f'h{i}']=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
for i,c in enumerate(cells(load('wudu-bilal.jpg'),2,2)):
  ys,xs=np.where(c[...,3]>0);im=Image.fromarray(c).crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1));s=170/im.height
  out[f'b{i}']=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
# the animation frames (Dec 28): 3 sheets of 4 x 4 (wudu2-a: water, hands, mouth, nose; wudu2-b: face, right arm,
# left arm, head, with a stool to erase; wudu2-c: ears, right foot, left foot, ending), all at one scale so that the
# seated Hamza (c, row 4, cell 1) is 168 px tall. Keys f<sheet><row><col>; extra numbers: x of the feet, and the
# leftmost point (where the hands reach towards the tap)
EXTRA={}
frames={}
for sh in 'abc':
  cs=cells(load(f'wudu2-{sh}.jpg'),4,4)
  for i,c in enumerate(cs):
    if sh=='b':c=erase_stool(c)
    ys,xs=np.where(c[...,3]>0);frames[f'f{sh.upper()}{i//4+1}{i%4+1}']=Image.fromarray(c).crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1))
s2=168/frames['fC41'].height
for k,im in frames.items():
  im=im.resize((round(im.width*s2),round(im.height*s2)),Image.LANCZOS);al=np.array(im)[...,3]>110;h=al.shape[0]
  ys,xs=np.where(al[int(h*.93):]);fx=float(xs.mean()) if len(xs) else im.width/2
  ys2,xs2=np.where(al);j=int(np.argmin(xs2));EXTRA[k]=[round(fx,1),int(xs2[j]),int(ys2[j])];out[k]=im
for k,im in out.items():
  al=np.array(im);al[...,3]=np.where(al[...,3]>110,255,0);out[k]=Image.fromarray(al)
x=0;y=0;rh=0;rects={};W=1024;pl=[]
for k,im in out.items():
  if x+im.width>W:x=0;y+=rh+2;rh=0
  rects[k]=[x,y,im.width,im.height]+EXTRA.get(k,[]);pl.append((im,x,y));x+=im.width+2;rh=max(rh,im.height)
S=Image.new('RGBA',(W,y+rh),(0,0,0,0))
for im,xx,yy in pl:S.paste(im,(xx,yy))
S.save(os.path.join(ROOT,'assets/art/wudu-people.png'))
open(os.path.join(ROOT,'src/graphics/wudu-data.js'),'w').write("/* src/graphics/wudu-data.js — generated by tools/cut-wudu.py. Do not edit by hand.\n   h0..h11: Hamza's wudu poses; b0..b3: Uncle Bilal (explaining, \"No, no!\", thumbs-up, pointing).\n   (All files share one scope and load in the order of src/manifest.json.) */\nconst WUDUDATA="+json.dumps(rects,separators=(',',':'))+";\n")
print(S.size,{k:v[2:] for k,v in rects.items()})
