# PNG renders -> webp, with a soft glow around the bright parts and a fine dither to stop banding
import sys,glob,os,numpy as np
from PIL import Image,ImageFilter
D='./site3/site/assets/img/'; rng=np.random.default_rng(1)
def grade(p,g=.42):
    a=Image.open(p).convert('RGB'); w,h=a.size; f=np.asarray(a,np.uint8); l=f.max(2); m=np.clip((f.min(2).astype(np.int16)-205)*5,0,255).astype(np.uint8)
    hi=Image.composite(a,Image.new('RGB',a.size),Image.fromarray(m)).resize((w//4,h//4)); gl=np.zeros((h//4,w//4,3),np.float32)
    for r,k in ((w/260,.5),(w/80,.4),(w/26,.35)): gl+=np.asarray(hi.filter(ImageFilter.GaussianBlur(r)),np.float32)*k
    gl=np.asarray(Image.fromarray(np.clip(gl*g,0,255).astype(np.uint8)).resize((w,h),Image.BICUBIC),np.float32)
    x=f.astype(np.float32); x=255-(255-x)*(255-gl)/255; x+=rng.normal(0,1.1,(h,w,1)); return Image.fromarray(np.clip(x,0,255).astype(np.uint8))
def out(p,n,q=66): 
    t=D+n+'.webp'
    if os.path.exists(t) and os.path.getmtime(t)>os.path.getmtime(p): return
    grade(p).save(t,quality=q,method=5)
C='./ch/'
for n in ('first','first-p','tray','tray-p','seat','seat-p'):
    if os.path.exists(C+f'st/{n}.png'): out(C+f'st/{n}.png',n,78)
for d,k in (('d','w'),('m','p')):
    for p in sorted(glob.glob(C+d+'/*.png')):
        try: out(p,f'film/{k}{int(os.path.basename(p)[:3]):02d}')
        except Exception as e: print(p,e)
