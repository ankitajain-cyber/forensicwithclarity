import numpy as np,cv2,json,sys,OpenEXR,os
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../public/scene/'); os.makedirs(D,exist_ok=True); info=json.load(open('light.json')) if os.path.exists('light.json') else {}
def enc(a,scale): a=np.clip(a/scale,0,1); return np.where(a<=.0031308,a*12.92,1.055*a**(1/2.4)-.055)
def den(a):
    m=(a.sum(2)>1e-6).astype('u1'); l=np.log1p(a*20).astype('f4'); s=l.max(); u=(l/s*255).clip(0,255).astype('u1'); u2=cv2.fastNlMeansDenoisingColored(cv2.cvtColor(u,cv2.COLOR_RGB2BGR),None,3,6,5,13); g=cv2.bilateralFilter(l,7,.12,3); b=cv2.cvtColor(u2,cv2.COLOR_BGR2RGB).astype('f4')/255*s
    r=(g*.6+b*.4); return np.expm1(r)/20*m[...,None]
for k in sys.argv[1:]:
    a=np.load(f'dn-{k}.npy').astype('f4'); s=float(np.percentile(a[a>0],99.4)); info[k]=s; print(k,'scale',s,'mean',a.mean())
    u=(enc(a,s)*255+.5).astype('u1')[...,::-1]; cv2.imwrite(D+f'{k}.webp',u,[cv2.IMWRITE_WEBP_QUALITY,88]); cv2.imwrite(D+f'{k}-s.webp',cv2.resize(u,(1024,1024),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,88])
    e=OpenEXR.File(f'env-{k}.exr').channels(); c=e.get('RGB') or e.get('RGBA') ; e=c.pixels[...,:3].astype('f4'); s=float(np.percentile(e,99.7)); s=max(s,.05); n='envOn' if k=='on' else 'envOff'; info[n]=s; cv2.imwrite(D+f'env-{k}.webp',(enc(e,s)*255).astype('u1')[...,::-1],[cv2.IMWRITE_WEBP_QUALITY,86])
json.dump(info,open('light.json','w')); json.dump(info,open(D+'light.json','w'))
