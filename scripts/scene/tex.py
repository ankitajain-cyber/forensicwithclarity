import numpy as np
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter as G, map_coordinates
from PIL import Image, ImageDraw, ImageFont
rng=np.random.default_rng(14); N=1024
def noise(s,n=N): # tileable
    a=G(rng.standard_normal((n,n)),s,mode='wrap'); return (a-a.min())/(a.max()-a.min())
def fbm(s,o=4,sy=None):
    t=0;w=1;W=0
    for k in range(o):
        a=G(rng.standard_normal((N,N)),(( sy or s)/2**k,s/2**k),mode='wrap'); a/=a.std(); t=t+a*w; W+=w*w; w*=.55
    return t/np.sqrt(W)
def save(n,a,q=82): Image.fromarray(np.clip(a*255,0,255).astype('u1')).save(f'tex/{n}.webp',quality=q,method=6)
def hexc(h): return np.array([int(h[i:i+2],16)/255 for i in(1,3,5)])
def normal(h,s):
    gx=(np.roll(h,-1,1)-np.roll(h,1,1))*s; gy=(np.roll(h,-1,0)-np.roll(h,1,0))*s
    n=np.dstack([-gx,gy,np.ones_like(h)]); n/=np.linalg.norm(n,axis=2,keepdims=True); return n*.5+.5
yy,xx=np.mgrid[0:N,0:N]
# mosaic (terrazzo) tiles, 1 m = 4 x 4 tiles
img=np.zeros((N,N,3))+hexc('#cbbfa6'); 
for cnt,shrink in((900,.62),(5200,.60),(16000,.5)):
    p=rng.random((cnt,2))*N; q=np.concatenate([p+[i*N,j*N] for i in(-1,0,1) for j in(-1,0,1)]); t=cKDTree(q)
    wx=fbm(9,2)*1.6; wy=fbm(9,2)*1.6
    d,i=t.query(np.dstack([yy+wy,xx+wx]).reshape(-1,2),k=2); i=i%cnt; e=(d[:,0]/d[:,1]).reshape(N,N); i0=i[:,0].reshape(N,N)
    pal=np.array([hexc(h) for h in('#efe7d6','#8f7a62','#5d4a3d','#b89f80','#d9cdb8','#3f3732','#a4553c')]); w=[.3,.18,.12,.17,.13,.05,.05]
    col=pal[rng.choice(7,cnt,p=w)]+rng.normal(0,.03,(cnt,1)); use=rng.random(cnt)<(.62 if cnt<1000 else .75)
    m=((e<shrink)&use[i0]).astype(float); m=G(m,.6,mode='wrap')[...,None]; img=img*(1-m)+col[i0]*m
tint=1+ (rng.normal(0,.035,(4,4))).repeat(N//4,0).repeat(N//4,1); img*=tint[...,None]
jx=np.minimum(xx%256,256-xx%256); jy=np.minimum(yy%256,256-yy%256); j=np.clip(1-np.minimum(jx,jy)/1.6,0,1)[...,None]; img=img*(1-j*.62); img*=(1+fbm(90,3)[...,None]*.035)
save('floor',img*.86,80)
# painted plaster
def plaster(n,c,rough=.03):
    f=fbm(120,5)*rough+fbm(14,3)*rough*.35; stain=np.clip(fbm(160,2)-.9,0,1)*.07
    save(n,hexc(c)*(1+f-stain)[...,None],78)
plaster('wall','#dfd8c4'); plaster('dado','#6f9187',.045); plaster('ceil','#e6e3da',.02)
save('wall-n',normal(fbm(5,3)*.5+fbm(40,2)*.8,.35),70)
# teak
def wood(n,a,b,s=1):
    w=fbm(60,3,260)*26; g=np.sin((xx*2*np.pi/N*6)+w*.16)*.5+.5; fine=fbm(1.1,2,70); pores=np.clip(fbm(.8,1,16)-1.5,0,1)
    t=np.clip(.5+.32*(g-.5)+fine*.11*s+fbm(30,2,200)*.12,0,1)[...,None]; im=hexc(a)*(1-t)+hexc(b)*t; im*=(1-pores*.35)[...,None]; save(n,im,80)
wood('teak','#4a2716','#91592f'); wood('ply','#8a6a47','#b99668',.6)
# cloth weave
def weave(n,c,d=None,k=4):
    a=(np.sin(xx*2*np.pi/k)*.5+.5); b=(np.sin(yy*2*np.pi/k)*.5+.5); chk=((xx//k+yy//k)%2); h=np.where(chk,a,b); im=np.ones((N,N,3))*hexc(c)
    if d is not None:
        s=((xx%256)<26)|(((xx%256)>40)&((xx%256)<48)); im[s]=hexc(d)
    im*=(.72+.36*h+fbm(3,2)*.05+fbm(80,2)*.04)[...,None]; save(n,im,72)
weave('cushion','#8b3a2e','#d8b46a'); weave('curtain','#b7a274','#7c4a35'); weave('cloth','#33475f')
# enamel steel
f=fbm(140,4)*.03+fbm(2,2)*.012; im=hexc('#7d8a80')*(1+f)[...,None]; r=np.clip(fbm(5,2)-2.6,0,1)[...,None]; im=im*(1-r)+hexc('#6b3a22')*r; save('steel',im,78)
# documents: 4 x 2 atlas of A4-ish sheets
F='/usr/share/fonts/truetype/dejavu/'; import os
W=Image.new('RGB',(2048,1448),'#eee9dc'); d=ImageDraw.Draw(W)
ft=lambda s,b=0: ImageFont.truetype(F+('DejaVuSans-Bold.ttf' if b else 'DejaVuSans.ttf'),s) if os.path.exists(F+'DejaVuSans.ttf') else ImageFont.load_default(s)
for k in range(8):
    x0,y0=(k%4)*512,(k//4)*724; c=['#efeadd','#f3f0e6','#ece4cf','#f4f1e9'][k%4]; d.rectangle([x0,y0,x0+511,y0+723],fill=c)
    d.text((x0+40,y0+38),['STATEMENT OF ACCOUNT','RECEIPT BOOK','LEDGER 2026','RENT ACCOUNT','BALANCE SHEET','VOUCHER','CASH BOOK','INTEREST'][k],font=ft(20,1),fill='#33312c'); d.line([x0+40,y0+72,x0+470,y0+72],fill='#33312c',width=2)
    for r in range(22):
        y=y0+98+r*27; d.line([x0+40,y+19,x0+470,y+19],fill='#b9c3c9',width=1)
        if rng.random()<.85:
            x=x0+48
            while x<x0+300*rng.uniform(.6,1): w=rng.integers(14,48); d.rectangle([x,y+5,x+w,y+12],fill=tuple(int(v) for v in rng.integers(70,110,3))); x+=w+8
            d.text((x0+388,y+1),f'{rng.integers(100,99999):,}',font=ft(14),fill='#4a4a52')
    for x in(340,376): d.line([x0+x,y0+90,x0+x,y0+690],fill='#c99a92',width=1)
a=np.asarray(W)/255.*(1+np.resize(fbm(60,3),(1448,2048))*.012)[...,None]; save('papers',a,80)
# newspaper: grey blocks, no readable text
P=Image.new('RGB',(724,1024),'#d8d3c5'); d=ImageDraw.Draw(P); d.rectangle([30,30,694,96],fill='#2d2b28'); d.rectangle([30,120,400,360],fill='#8d8a82')
for col in range(4):
    for r in range(120):
        y=(380 if col<2 else 120)+r*7
        if y<990: d.rectangle([30+col*168,y,30+col*168+rng.integers(110,156),y+3],fill='#77746c')
P.save('tex/news.webp',quality=75)
# calendar page
P=Image.new('RGB',(512,724),'#f2eee2'); d=ImageDraw.Draw(P); d.rectangle([0,0,512,250],fill='#a8432f'); d.text((256,130),'DECEMBER',font=ft(52,1),fill='#f7ead0',anchor='mm')
for i in range(31):
    c=(i+1)%7; r=(i+1)//7; d.text((50+c*68,310+r*78),str(i+1),font=ft(32,1),fill='#a8432f' if c==6 else '#2a2a2a',anchor='mm')
P.save('tex/calendar.webp',quality=80)
# clock face stopped at 10:17
P=Image.new('RGB',(512,512),'#f4f1e8'); d=ImageDraw.Draw(P)
for i in range(60):
    a=np.radians(i*6); r1=(205 if i%5 else 190); d.line([256+r1*np.sin(a),256-r1*np.cos(a),256+222*np.sin(a),256-222*np.cos(a)],fill='#20201e',width=3 if i%5 else 8)
for i in range(1,13): a=np.radians(i*30); d.text((256+155*np.sin(a),256-155*np.cos(a)),str(i),font=ft(44,1),fill='#20201e',anchor='mm')
for ang,l,w in((10*30+17*.5,105,14),(17*6,165,9)): a=np.radians(ang); d.line([256-20*np.sin(a),256+20*np.cos(a),256+l*np.sin(a),256-l*np.cos(a)],fill='#15151a',width=w)
a=np.radians(222); d.line([256,256,256+180*np.sin(a),256-180*np.cos(a)],fill='#b3261e',width=4); d.ellipse([242,242,270,270],fill='#15151a'); P.save('tex/clock.webp',quality=85)
