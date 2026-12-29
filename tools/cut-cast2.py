"""Cut the creator's character sheets (tools/src-art/*.jpg: rows of 9 cells on flat magenta:
front stand / walk L / walk R, back x3, right side x3) into assets/art/cast2.png and
src/graphics/cast2-data.js. Each character is scaled to its game height (adults 54 px, elders a
little less, children about 46), because the sheets do not always keep heights consistent."""
import json, os
import numpy as np
from PIL import Image, ImageOps
from scipy import ndimage as nd
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHEETS=[('main-characters.jpg',[('hamza',46),('dad',54),('mom',53),('grandpa',52),('imam',53),('bilal',54)]),
 ('other-characters.jpg',[('joseph',54),('fatima',51),('driss',52),('adam',46),('adamdad',55),('karim',47),('abololy',58)]),
 ('medical-staff.jpg',[('docm',54),('docf',53),('nursef',53),('nursem',54),('param',54),('paraf',53)]),
 ('merchants.jpg',[('butcher',54),('vegf',53),('spice',52),('bread',53),('carpet',54),('msemen',53)])]
# the same people BAREFOOT (Dec 28): worn inside the mosque. Names end in B.
SHEETS+=[(f,[(n+'B',h) for n,h in rows]) for f,rows in (('barefoot-main.jpg',SHEETS[0][1]),('barefoot-other.jpg',SHEETS[1][1]),('barefoot-merchants.jpg',SHEETS[3][1]))]
# the village children (Dec 28) and one old man in a beanie, to replace the last old-style figures
SHEETS+=[('kids1.jpg',[('kidCurly',45),('kidPigtails',44),('kidCap',46),('kidHijab',44),('kidGlasses',46),('kidTurban',46),('kidSpiky',46)]),
 ('kids2.jpg',[('kidQamis',45),('kidScarf',45),('kidKufi',46),('kidMint',45),('oldBeanie',50),('kidApron',46),('kidHat',45)])]
# colour variants for the crowds: (new name, from, hue shift, pick(h,s,v) -> recolour this pixel?)
import colorsys
VARIANTS=[('spice2','spice',.30,lambda h,s,v:abs(h-.075)<.085 and v<.82 and s>.28),
 ('spice3','spice',.55,lambda h,s,v:abs(h-.075)<.085 and v<.82 and s>.28),
 ('carpet2','carpet',.58,lambda h,s,v:(h>.9 or h<.03) and s>.35),
 ('nursem2','nursem',.20,lambda h,s,v:abs(h-.42)<.09 and s>.15),
 ('brahim','adamdad',-.17,lambda h,s,v:abs(h-.25)<.1 and s>.2)]
# more villagers for the crowds (Dec 28): recoloured clothes
VARIANTS+=[('vegf2','vegf',.55,lambda h,s,v:.3<h<.52 and s>.2),('msemen2','msemen',.25,lambda h,s,v:.55<h<.74 and s>.2),
 ('fatima2','fatima',-.35,lambda h,s,v:.78<h<.97 and s>.18),('carpet3','carpet',.3,lambda h,s,v:(h>.9 or h<.03) and s>.35),
 ('adamdad2','adamdad',.35,lambda h,s,v:abs(h-.25)<.1 and s>.2),('adamdad3','adamdad',.6,lambda h,s,v:abs(h-.25)<.1 and s>.2)]
# Anas's family (Dec 29): his father Si Hamza, his mother Lalla Salima, his sister Khadija
VARIANTS+=[('anasDad','adamdad',.72,lambda h,s,v:abs(h-.25)<.1 and s>.2),('anasMom','msemen',-.42,lambda h,s,v:.55<h<.74 and s>.2),
 ('kidPigtails3','kidPigtails',.25,lambda h,s,v:.1<h<.2 and s>.45)]
# the pupils of Nour School (Dec 29): kids of the first kid sheet with other colours
VARIANTS+=[('kidCurly2','kidCurly',-.25,lambda h,s,v:.5<h<.64 and s>.18),          # light-blue shirt -> green
 ('kidPigtails2','kidPigtails',.8,lambda h,s,v:.1<h<.2 and s>.45),                  # yellow dress -> pink
 ('kidSpiky2','kidSpiky',.55,lambda h,s,v:.02<h<.11 and s>.68 and v>.55),           # orange t-shirt -> blue
 ('kidHijab2','kidHijab',.5,lambda h,s,v:.4<h<.56 and s>.25),                       # teal hijab -> rose
 ('kidHijab3a','kidHijab',.14,lambda h,s,v:.4<h<.56 and s>.25),('kidHijab3','kidHijab3a',.32,lambda h,s,v:.68<h<.84 and s>.12)]   # navy hijab, peach dress
VARIANTS+=[(n+'B',f+'B',d,p) for n,f,d,p in VARIANTS if f!='nursem' and not f.startswith('kid')]
frames={};ORDER=[]
for fname,rows in SHEETS:
  im=ImageOps.exif_transpose(Image.open(os.path.join(ROOT,'tools/src-art',fname))).convert('RGB')
  a=np.array(im).astype(int);H,W=a.shape[:2];r,g,b=a[...,0],a[...,1],a[...,2]
  bg=(r>150)&(b>150)&(g<120)&(abs(r-b)<90)
  fg=nd.binary_opening(~bg,iterations=1)
  cw,ch=W/9,H/len(rows)
  for row,(name,target) in enumerate(rows):
    ORDER.append(name);cells=[]
    for col in range(9):
      x0,y0,x1,y1=int(col*cw),int(row*ch),int((col+1)*cw),int((row+1)*ch)
      m=fg[y0:y1,x0:x1];lab,n=nd.label(m);sz=nd.sum(m,lab,range(1,n+1));k=int(np.argmax(sz))+1
      mm=lab==k
      for j in range(1,n+1):
        if sz[j-1]>sz[k-1]*.03: mm|=lab==j
      mm=nd.binary_fill_holes(mm)
      rgba=np.zeros((y1-y0,x1-x0,4),np.uint8);rgba[...,:3]=a[y0:y1,x0:x1];rgba[...,3]=mm*255
      e=mm&~nd.binary_erosion(mm,iterations=2);px=rgba[e].astype(int);px[:,0]=np.minimum(px[:,0],px[:,1]+45);px[:,2]=np.minimum(px[:,2],px[:,1]+45);rgba[e]=px.astype(np.uint8)
      cells.append(rgba)
    yy,_=np.where(cells[0][...,3]>0);F=target/(yy.max()-yy.min()+1)
    for gi,grp in enumerate([(0,1,2),(3,4,5),(6,7,8)]):
      ys=[];xs=[]
      for c in grp:
        yy,xx=np.where(cells[c][...,3]>0);ys+=[yy.min(),yy.max()];xs+=[xx.min(),xx.max()]
      bx0,bx1,by0,by1=min(xs),max(xs)+1,min(ys),max(ys)+1
      for c in grp:
        cr=Image.fromarray(cells[c]).crop((bx0,by0,bx1,by1))
        sm=cr.resize((max(1,round(cr.width*F)),max(1,round(cr.height*F))),Image.LANCZOS)
        al=np.array(sm);al[...,3]=np.where(al[...,3]>110,255,0);frames[(name,c)]=Image.fromarray(al)
for nn,src,dh,pick in VARIANTS:
  ORDER.append(nn)
  for c in range(9):
    arr=np.array(frames[(src,c)]).copy();h0,w0=arr.shape[:2]
    for yy in range(h0):
      for xx in range(w0):
        r_,g_,b_,a_=arr[yy,xx]
        if not a_ or yy<h0*(.40 if src.startswith('spice') else 0 if src.rstrip('B') in ('vegf','msemen','fatima') or src.startswith('kid') else .28): continue
        h,s,v=colorsys.rgb_to_hsv(r_/255,g_/255,b_/255)
        if pick(h,s,v):
          rr,gg,bb=colorsys.hsv_to_rgb((h+dh)%1,s,v);arr[yy,xx,:3]=[int(rr*255),int(gg*255),int(bb*255)]
    frames[(nn,c)]=Image.fromarray(arr)
# Anas (Dec 28): Karim's figure with a white knitted cap (the top of his black hair) and a beige qamis to the ankles
def anas_from(src,dst):
  ORDER.append(dst)
  for c in range(9):
    arr=np.array(frames[(src,c)]).copy();h0,w0=arr.shape[:2]
    for yy in range(h0):
      for xx in range(w0):
        r_,g_,b_,a_=arr[yy,xx]
        if not a_:continue
        h,s,v=colorsys.rgb_to_hsv(r_/255,g_/255,b_/255)
        if yy<h0*.215 and v<.45 and v>.08:            # the crown of the hair -> white cap
          t=.80+.2*min(1,v/.4);arr[yy,xx,:3]=[int(244*t),int(244*t),int(236*t)]
        elif yy>h0*.55 and .52<h<.75 and s>.2:      # navy trousers -> the qamis goes down to the ankles
          rr,gg,bb=colorsys.hsv_to_rgb(.1,.3,min(1,.45+v*1.3));arr[yy,xx,:3]=[int(rr*255),int(gg*255),int(bb*255)]
    frames[(dst,c)]=Image.fromarray(arr)
# Anas is the boy with glasses (kid sheet 1, row 5), Hamza's best friend (Dec 29); his bare feet for the mosque
def barefoot_from(src,dst):
  ORDER.append(dst)
  for c in range(9):
    arr=np.array(frames[(src,c)]).copy();h0,w0=arr.shape[:2]
    for yy in range(int(h0*.86),h0):
      for xx in range(w0):
        r_,g_,b_,a_=arr[yy,xx]
        if not a_:continue
        h,s,v=colorsys.rgb_to_hsv(r_/255,g_/255,b_/255)
        if s<.32 and v>.42:arr[yy,xx,:3]=[int(232*min(1,v+.1)),int(176*min(1,v+.1)),int(140*min(1,v+.1))]
    frames[(dst,c)]=Image.fromarray(arr)
barefoot_from('kidGlasses','kidGlassesB')
# Anas's little sisters, Khadija (6) and Aicha (4): smaller girls from the kid sheets
def smaller(src,dst,k):
  ORDER.append(dst)
  for c in range(9):
    im=frames[(src,c)];sm=im.resize((max(1,round(im.width*k)),max(1,round(im.height*k))),Image.LANCZOS)
    al=np.array(sm);al[...,3]=np.where(al[...,3]>110,255,0);frames[(dst,c)]=Image.fromarray(al)
smaller('kidPigtails3','khadija',.88);smaller('kidScarf','aicha',.8)
# pack
x=0;y=0;rowh=0;rects={};out=[]
for name in ORDER:
  x=0
  for c in range(9):
    f=frames[(name,c)];rects[f'{name}{c}']=[x,y,f.width,f.height];out.append((f,x,y));x+=f.width+2
  y+=max(frames[(name,c)].height for c in range(9))+2
SW=max(rc[0]+rc[2] for rc in rects.values());S=Image.new('RGBA',(SW,y),(0,0,0,0))
for f,xx,yy in out:S.paste(f,(xx,yy))
S.save(os.path.join(ROOT,'assets/art/cast2.png'))
open(os.path.join(ROOT,'src/graphics/cast2-data.js'),'w').write(
 "/* src/graphics/cast2-data.js — generated by tools/cut-cast2.py from the creator's main-character sheet.\n   Do not edit by hand. Frames per character: 0-2 front (stand, walk L, walk R), 3-5 back, 6-8 right side.\n   (All files share one scope and load in the order of src/manifest.json.) */\nconst CAST2DATA="+json.dumps(rects,separators=(',',':'))+";\n")
print(S.size,len(rects))
