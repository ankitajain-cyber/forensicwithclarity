import bpy,bmesh,math,random,sys,os
from mathutils import Vector as V, Matrix as M, Euler, noise as mn
random.seed(14); R=random
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
MATS={}
def mat(n,tex=None,scale=1,rough=.6,col=(1,1,1),metal=0,nrm=None,ns=1,emit=0,grain=0,two=0):
    m=bpy.data.materials.new(n); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    if tex: i=nt.nodes.new('ShaderNodeTexImage'); i.image=bpy.data.images.load(os.path.abspath(f'tex/{tex}.webp'),check_existing=True); nt.links.new(i.outputs[0],b.inputs['Base Color'])
    else: b.inputs['Base Color'].default_value=(*col,1)
    if emit: b.inputs['Emission Color'].default_value=(*col,1); b.inputs['Emission Strength'].default_value=emit
    m.use_backface_culling=not two; MATS[n]=(m,scale,grain); return m
def hx(h): 
    f=lambda c:(c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4); return tuple(f(int(h[i:i+2],16)/255) for i in(1,3,5))
mat('floor','floor',1,.22); mat('wall','wall',2.4,.85); mat('dado','dado',1.6,.38); mat('ceil','ceil',2.6,.95)
mat('teak','teak',.9,.42,grain=1); mat('ply','ply',.9,.6,grain=1); mat('steel','steel',1.3,.4); mat('cushion','cushion',.55,.95); mat('curtain','curtain',.7,.95,two=1); mat('cloth','cloth',.5,.95)
mat('papers','papers',0,.85,two=1); mat('news','news',0,.9,two=1); mat('calendar','calendar',0,.7)
mat('chrome',rough=.22,col=hx('#c9ccca'),metal=1); mat('white',rough=.35,col=hx('#e4e1d6')); mat('black',rough=.45,col=hx('#1d1e20')); mat('brown',rough=.7,col=hx('#6b4a33')); mat('red',rough=.7,col=hx('#8f2f28')); mat('blue',rough=.7,col=hx('#28445f')); mat('green',rough=.7,col=hx('#3d5a45')); mat('buff',rough=.85,col=hx('#c39a62')); mat('jute',rough=1,col=hx('#8a6f48')); mat('concrete','ceil',1.4,.95); mat('tin',rough=.5,col=hx('#54605f'),metal=.6)
OBJ=[]
def fin(me,name,m,loc=(0,0,0),rot=(0,0,0),bev=0,smooth=35,uv=None):
    o=bpy.data.objects.new(name,me); sc.collection.objects.link(o); o.rotation_euler=rot; o.location=loc; me.materials.append(MATS[m][0]); 
    if uv is None: boxuv(me,m)
    if bev:
        b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=2; b.limit_method='ANGLE'; b.harden_normals=True
    for p in me.polygons: p.use_smooth=True
    me.set_sharp_from_angle(angle=math.radians(smooth)); OBJ.append(o); return o
def boxuv(me,m):
    s=MATS[m][1] or 1; g=MATS[m][2]; uv=me.uv_layers.new(name='UVMap'); d=[max(v.co[i] for v in me.vertices)-min(v.co[i] for v in me.vertices) for i in range(3)]; L=d.index(max(d)); off=(R.random(),R.random()) if g else (0,0)
    for p in me.polygons:
        n=p.normal; k=max(range(3),key=lambda i:abs(n[i])); a,b=[i for i in range(3) if i!=k]
        if g and a==L: a,b=b,a
        for li in p.loop_indices:
            c=me.vertices[me.loops[li].vertex_index].co; uv.data[li].uv=(c[a]/s+off[0],c[b]/s+off[1])
def box(n,m,x0,y0,z0,x1,y1,z1,bev=.003,rot=(0,0,0),world=False):
    c=V(((x0+x1)/2,(y0+y1)/2,(z0+z1)/2)); h=V(((x1-x0)/2,(y1-y0)/2,(z1-z0)/2)); me=bpy.data.meshes.new(n); bm=bmesh.new(); bmesh.ops.create_cube(bm,size=2); 
    for v in bm.verts: v.co=V((v.co.x*h.x,v.co.y*h.y,v.co.z*h.z))+(c if world else V())
    bm.to_mesh(me); bm.free(); return fin(me,n,m,(0,0,0) if world else c,rot,bev)
def lathe(n,m,prof,loc,rot=(0,0,0),seg=40,smooth=40):
    vs=[];fs=[]
    for r,z in prof:
        for i in range(seg): a=2*math.pi*i/seg; vs.append((r*math.cos(a),r*math.sin(a),z))
    for j in range(len(prof)-1):
        for i in range(seg): k=(i+1)%seg; fs.append((j*seg+i,j*seg+k,(j+1)*seg+k,(j+1)*seg+i))
    me=bpy.data.meshes.new(n); me.from_pydata(vs,[],fs); bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); return fin(me,n,m,loc,rot,0,smooth)
def cyl(n,m,r,h,loc,rot=(0,0,0),seg=28): return lathe(n,m,[(0,0),(r,0),(r,h),(0,h)],loc,rot,seg)
def rod(n,m,a,b,r,seg=14):
    a,b=V(a),V(b); d=b-a; q=d.to_track_quat('Z','Y').to_euler(); return cyl(n,m,r,d.length,a,q,seg)
def grid(n,m,w,h,nx,ny,f,loc,rot=(0,0,0),uv=(0,0,1,1)):
    vs=[];fs=[];
    for j in range(ny+1):
        for i in range(nx+1): u,v=i/nx,j/ny; vs.append(f((u-.5)*w,(v-.5)*h,u,v))
    for j in range(ny):
        for i in range(nx): a=j*(nx+1)+i; fs.append((a,a+1,a+nx+2,a+nx+1))
    me=bpy.data.meshes.new(n); me.from_pydata(vs,[],fs); l=me.uv_layers.new(name='UVMap')
    for p in me.polygons:
        for li in p.loop_indices: vi=me.loops[li].vertex_index; i=vi%(nx+1); j=vi//(nx+1); l.data[li].uv=(uv[0]+(uv[2]-uv[0])*i/nx,uv[1]+(uv[3]-uv[1])*j/ny)
    return fin(me,n,m,loc,rot,0,60,uv=1)
W,D,H,T=4.6,4.0,2.9,.18; DADO=1.15
# floors, ceilings
def slab(n,m,x0,y0,x1,y1,z,up=True):
    me=bpy.data.meshes.new(n); vs=[(x0,y0,z),(x1,y0,z),(x1,y1,z),(x0,y1,z)]; me.from_pydata(vs,[],[(0,1,2,3) if up else (3,2,1,0)]); return fin(me,n,m)
slab('floor','floor',0,-T,W,D,0); slab('ceil','ceil',0,0,W,D,H,False)
# walls as quads facing inward: along axis, with holes, split at the dado
def wall(a,b,nrm,holes=(),dado=True,z1=H,ms=('dado','wall')):
    a,b=V((*a,0)),V((*b,0)); L=(b-a).length; d=(b-a)/L; xs=sorted({0,L,*[h[0] for h in holes],*[h[1] for h in holes]}); zs=sorted({0,z1,*([DADO] if dado else []),*[z for h in holes for z in h[2:4] if 0<z<z1]})
    for m in ms:
        vs=[];fs=[]
        for i in range(len(xs)-1):
            for j in range(len(zs)-1):
                x,z=(xs[i]+xs[i+1])/2,(zs[j]+zs[j+1])/2
                if any(h[0]<x<h[1] and h[2]<z<h[3] for h in holes) or (m=='dado')!=(dado and z<DADO): continue
                k=len(vs); q=[a+d*xs[i]+V((0,0,zs[j])),a+d*xs[i+1]+V((0,0,zs[j])),a+d*xs[i+1]+V((0,0,zs[j+1])),a+d*xs[i]+V((0,0,zs[j+1]))]; vs+=q
                n=(q[1]-q[0]).cross(q[3]-q[0]); fs.append((k,k+1,k+2,k+3) if n.dot(V((*nrm,0)))>0 else (k+3,k+2,k+1,k))
        if vs: me=bpy.data.meshes.new('w'); me.from_pydata(vs,[],fs); fin(me,'w',m)
wall((0,0),(0,D),(1,0)); wall((W,0),(W,D),(-1,0)); WX=(1.3,2.7,.95,2.2); DX=(3.3,4.2,0,2.1)
wall((0,D),(W,D),(0,-1),[WX]); wall((0,0),(W,0),(0,1),[DX])
box('band','teak',0,0,DADO-.008,.006,D,DADO+.008,0,world=True)
for x0,x1 in((0,DX[0]),(DX[1],W)): box('sk','black',x0,0,0,x1,.012,.1,.002)
for q in((0,0,.012,D),(W-.012,0,W,D),(0,D-.012,W,D)): box('sk','black',q[0],q[1],0,q[2],q[3],.1,.002)
# window reveal, sill, frame
x0,x1,z0,z1=WX
box('sill','concrete',x0-.04,D-.03,z0-.04,x1+.04,D+T+.02,z0,.004)
for a in((x0-.02,D,z0,x0,D+T,z1),(x1,D,z0,x1+.02,D+T,z1),(x0,D,z1,x1,D+T,z1+.02)): box('rev','wall',*a,0)
fy=D+.05
def frame(n,x0,z0,x1,z1,y,w=.05,t=.045,mid=None,m='teak'):
    box(n,m,x0,y,z0,x0+w,y+t,z1,.003); box(n,m,x1-w,y,z0,x1,y+t,z1,.003); box(n,m,x0+w,y,z0,x1-w,y+t,z0+w,.003); box(n,m,x0+w,y,z1-w,x1-w,y+t,z1,.003)
    if mid: box(n,m,x0+w,y+.008,mid-.014,x1-w,y+t-.008,mid+.014,.002)
frame('wf',x0,z0,x1,z1,fy,.05,.07); box('mull','teak',1.975,fy,z0+.05,2.025,fy+.07,z1-.05,.003)
frame('s1',x0+.052,z0+.052,1.973,z1-.052,fy+.012,.055,.036,1.62); frame('s2',2.027,z0+.052,x1-.052,z1-.052,fy+.012,.055,.036,1.62)
box('latch','chrome',1.985,fy-.012,1.5,2.0,fy,1.62,.002); box('latch','chrome',1.98,fy-.03,1.54,2.005,fy-.012,1.555,.002)
# curtain rod and curtains
rod('rod','chrome',(1.05,D-.09,2.36),(2.95,D-.09,2.36),.011); 
for s in(1.02,2.98): lathe('fin','chrome',[(0,-.025),(.018,-.015),(.022,0),(.018,.015),(0,.025)],(s,D-.09,2.36),(0,math.pi/2,0),16)
for x in(1.12,2.88): box('br','chrome',x-.008,D-.1,2.35,x+.008,D,2.37,.001)
def cur(cx,w): 
    def f(x,y,u,v):
        t=1-v; k=1+.10*math.sin(t*3); return (x*k+.012*math.sin(t*5+u*9),.032*math.sin(u*math.pi*2*6.5+t*.8)*(.55+.6*t)+.008*math.sin(u*31+t*4),y)
    grid('cur','curtain',w,1.62,90,16,f,(cx,D-.085,1.545),uv=(0,0,w*2.6,2.3))
cur(1.16,.36); cur(2.84,.36)
# ledge and outside
box('ledge','concrete',.6,D+T,.68,3.4,D+T+.62,.8,.008); box('lip','concrete',.6,D+T+.56,.8,3.4,D+T+.62,.86,.006)
# door frame, leaf open against the east side
box('df','teak',3.3,-T-.01,0,3.36,.02,2.1,.003); box('df','teak',4.14,-T-.01,0,4.2,.02,2.1,.003); box('df','teak',3.36,-T-.01,2.04,4.14,.02,2.1,.003)
hx0=4.135; box('leaf','teak',hx0-.018,.03,.012,hx0+.018,.8,2.03,.003)
for zz in((.18,.9),(1.05,1.88)): 
    for s in(-1,1): box('pan','teak',hx0+s*.02-.004,.13,zz[0],hx0+s*.02+.004,.70,zz[1],.006)
box('plate','chrome',hx0-.024,.7,.98,hx0-.018,.745,1.14,.002); rod('hdl','chrome',(hx0-.024,.725,1.08),(hx0-.065,.725,1.08),.008); rod('hdl','chrome',(hx0-.062,.73,1.08),(hx0-.062,.62,1.08),.008)
box('thr','concrete',3.3,-T,0,4.2,0,.012,.003); box('bolt','chrome',hx0-.03,.74,1.5,hx0-.018,.79,1.54,.002)
# switchboard
box('sb','white',2.9,0,1.24,3.14,.03,1.42,.005); 
for i in range(4): box('sw','white',2.925+i*.05,.03,1.33,2.955+i*.05,.036,1.385,.002)
cyl('reg','black',.02,.02,(2.96,.03,1.285),(-math.pi/2,0,0)); box('sock','black',3.03,.03,1.262,3.09,.032,1.31,.001); box('cond','white',3.0,0,1.42,3.022,.016,H,.002)
# tube light on the west wall
box('tub','white',0,1.75,2.46,.045,3.05,2.52,.004); 
# fan fixed parts
cyl('rose','white',.06,.03,(2.35,2.0,H-.03)); rod('frod','white',(2.35,2.0,2.52),(2.35,2.0,H),.012)
# desk on the west wall
dx0,dx1,dy0,dy1,dz=.03,.72,1.62,3.0,.76
box('dt','teak',dx0-.01,dy0-.02,dz-.03,dx1+.02,dy1+.02,dz,.004)
def ped(y0,y1,open_=None):
    box('side','teak',dx0,y0,.06,dx1,y0+.02,dz-.03,.002); box('side','teak',dx0,y1-.02,.06,dx1,y1,dz-.03,.002); box('bk','ply',dx0,y0+.02,.06,dx0+.01,y1-.02,dz-.03,0); box('bt','teak',dx0,y0+.02,.06,dx1-.01,y1-.02,.08,.001)
    for y in(y0,y1-.04):
        for x in(dx0,dx1-.04): box('lg','teak',x,y,0,x+.04,y+.04,.07,.003)
    hs=[.09,.30,.51,.725]
    for k in range(3):
        o=.0 if k!=open_ else .24; a,b=hs[k]+.004,hs[k+1]-.004
        box('dr','teak',dx1-.018+o,y0+.022,a,dx1+.002+o,y1-.022,b,.004); cyl('kn','chrome',.011,.022,(dx1+.002+o,(y0+y1)/2,(a+b)/2),(0,math.pi/2,0),16)
        if k==open_:
            for yy in(y0+.03,y1-.042): box('ds','ply',dx1-.34+o,yy,a+.01,dx1-.018+o,yy+.012,b-.03,.001)
            box('db','ply',dx1-.34+o,y0+.03,a+.01,dx1-.018+o,y1-.03,a+.018,0); box('sc','teak',dx0,y0+.02,hs[k]-.004,dx1-.02,y1-.02,hs[k]+.002,0)
            for q in range(3): paper((dx1-.12+o,(y0+y1)/2+R.uniform(-.03,.03),a+.03+q*.012),R.uniform(-.2,.2),.2,.28,.01,q)
def paper(loc,ang,w=.21,h=.297,curl=.012,cell=None,tilt=(0,0),m='papers'):
    c=R.randrange(8) if cell is None else cell%8; u,v=(c%4)/4,1-(c//4)/2; s=R.random()*9; k=R.uniform(.4,1.5)*curl; diag=R.uniform(-1,1)
    def f(x,y,a,b):
        t=(a-.5)+diag*(b-.5); return (x,y,k*(4*t*t)+.0025*mn.noise(V((x*9+s,y*9,s)))+.0012)
    uv=(u+.002,v-.498,u+.248,v-.002) if m=='papers' else (0,0,1,1); return grid('pap',m,w,h,8,10,f,loc,(tilt[0],tilt[1],ang),uv=uv)
ped(dy0,dy0+.42,1); ped(dy1-.42,dy1)
box('mod','teak',dx0,dy0+.42,.35,dx0+.015,dy1-.42,dz-.03,.001)
# desk top: lamp, ledgers, papers, pen stand
lathe('lb','black',[(0,0),(.075,0),(.078,.008),(.07,.018),(.02,.026),(0,.026)],(.2,2.82,dz)); rod('la','chrome',(.2,2.82,dz+.02),(.17,2.72,dz+.24),.006); rod('la','chrome',(.17,2.72,dz+.24),(.3,2.6,dz+.42),.006); cyl('lj','black',.011,.03,(.17,2.71,dz+.235),(math.pi/2,0,0),14)
lathe('ls','black',[(.018,.0),(.022,-.03),(.045,-.06),(.07,-.125),(.0685,-.125),(.043,-.061),(.0,-.045)],(.3,2.6,dz+.435),(.5,.25,0))
def book(x,y,z,w,d,h,a,m):
    o=[box('bk',m,-w/2,-d/2,0,w/2,d/2,.004,.001),box('bk',m,-w/2,-d/2,h-.004,w/2,d/2,h,.001),box('bk',m,-w/2,-d/2,0,-w/2+.005,d/2,h,.001),box('pg','white',-w/2+.004,-d/2+.004,.004,w/2-.006,d/2-.004,h-.004,.001)]
    for b in o: b.location=M.Rotation(a,3,'Z')@b.location+V((x,y,z)); b.rotation_euler=(0,0,a)
book(.22,1.86,dz,.2,.29,.035,.12,'red'); book(.23,1.87,dz+.035,.19,.27,.028,-.1,'green'); book(.24,1.85,dz+.063,.17,.25,.022,.3,'blue')
for i,(x,y,a) in enumerate([(.42,2.28,1.4),(.47,2.36,1.75),(.33,2.2,1.2),(.52,2.62,2.0),(.55,1.95,.4)]): paper((x,y,dz+i*.0022),a,cell=i)
lathe('ps','chrome',[(0,0),(.036,0),(.036,.1),(.034,.1),(.034,.004),(0,.004)],(.12,2.45,dz)); 
for i,(a,b) in enumerate([(.25,.1),(-.2,.2),(.05,-.28)]): o=rod('pn',['blue','red','black'][i],(.12+a*.03,2.45+b*.03,dz+.006),(.12+a*.14,2.45+b*.14,dz+.155),.0038,8)
# shelf with files on the west wall
box('sh','teak',0,1.72,1.58,.27,2.98,1.605,.003); box('sh','teak',0,1.72,1.98,.27,2.98,2.005,.003)
for y in(1.72,2.955): box('sh','teak',0,y,1.605,.27,y+.025,1.98,.003)
y=1.76
while y<2.86:
    t=R.choice([.03,.045,.06,.075]); h=R.uniform(.24,.33); m=R.choice(['red','blue','green','buff','brown','buff','black']); gap=R.random()
    if gap<.12: y+=.09; continue
    lean=0; o=box('fl',m,.02,y,1.606,.02+R.uniform(.2,.235),y+t-.002,1.606+h,.002); box('lb','white',.24,y+t*.2,1.7,.2385+.0,y+t*.8,1.76,0); y+=t
# pulled files on the floor and desk papers thrown about
def clr(x,y): return all((x-a)**2+(y-b)**2>r*r for a,b,r in KEEP)
KEEP=[(2.0,3.38,.36),(1.32,2.0,.34),(2.45,1.15,.2),(3.75,.4,.6),(2.55,2.75,.22),(3.1,1.6,.22),(.95,3.45,.24),(3.45,.95,.2),(2.0,3.75,.2)]
n=0
while n<26:
    x,y=R.gauss(1.6,.7),R.gauss(2.2,.9)
    if .85<x<3.3 and .35<y<3.75 and clr(x,y) and not(2.72<x<3.42 and 1.55<y<2.75): paper((x,y,.0015+n*.0009),R.uniform(0,6.28),curl=.022); n+=1
for i in range(6): paper((R.uniform(3.2,3.6),R.uniform(3.0,3.5),.002+i*.0015),R.uniform(0,6.28),curl=.02)
for x,y,a,m in((1.15,1.3,.5,'buff'),(1.62,1.05,2.1,'red'),(3.25,3.1,1.1,'blue')): book(x,y,.001,.24,.33,.03,a,m)
# chair, overturned
CH=[]
def cb(*a): o=box(*a); CH.append(o); return o
s=.42; 
for x in(-.19,.19):
    cb('c','teak',x-.018,-.19-.018,0,x+.018,-.19+.018,.44,.005); cb('c','teak',x-.018,.19-.018,0,x+.018,.19+.018,.92,.005)
    cb('c','teak',x-.01,-.18,.2,x+.01,.18,.23,.003)
cb('c','teak',-.22,-.22,.44,.22,.215,.465,.008); cb('c','teak',-.18,.178,.60,.18,.198,.66,.004); cb('c','teak',-.18,.178,.72,.18,.198,.78,.004); cb('c','teak',-.18,.178,.84,.18,.2,.92,.006); cb('c','teak',-.18,-.2,.2,.18,-.18,.23,.003)
X=M.Translation((1.33,2.62,.205))@M.Rotation(.75,4,'Z')@M.Rotation(math.pi/2-.02,4,'Y')
bpy.context.view_layer.update()
for o in CH: o.matrix_world=X@o.matrix_world
# steel almirah
ax0,ax1,ay0,ay1,ah=3.62,4.52,3.5,3.96,1.92
box('al','steel',ax0,ay0,.08,ax0+.012,ay1,ah,.002); box('al','steel',ax1-.012,ay0,.08,ax1,ay1,ah,.002); box('al','steel',ax0,ay1-.012,.08,ax1,ay1,ah,.002); box('al','steel',ax0,ay0,ah-.012,ax1,ay1,ah,.003); box('al','steel',ax0,ay0,.08,ax1,ay1,.1,.002); box('al','steel',4.064,ay0,.1,4.076,ay0+.02,ah,.001)
for x in(ax0+.02,ax1-.06):
    for y in(ay0+.02,ay1-.06): box('af','steel',x,y,0,x+.04,y+.04,.08,.002)
for z in(.5,.92,1.34): box('as','steel',ax0+.012,ay0+.03,z,ax1-.012,ay1-.012,z+.012,.001)
box('ad','steel',4.072,ay0-.02,.1,ax1,ay0,ah-.012,.004); box('ah','chrome',4.1,ay0-.05,1.0,4.115,ay0-.02,1.14,.004)
a=-1.75; o=box('ad','steel',-.0,-.02,.1,.45,0,ah-.012,.004); o.location=M.Rotation(a,3,'Z')@V((.225,-.01,(ah+.088)/2))+V((ax0,ay0,0)); o.rotation_euler=(0,0,a)
def fold(x,y,z,w,d,h,m):
    def f(a,b,u,v): return (a,b,0)
    me=bpy.data.meshes.new('fd'); bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); bmesh.ops.subdivide_edges(bm,edges=bm.edges,cuts=6,use_grid_fill=True)
    sd=R.random()*50
    for v in bm.verts:
        c=v.co; r=1-.10*(abs(c.x*2)**6)*(abs(c.y*2)**6); v.co=V((c.x*w*r,c.y*d*r,c.z*h*(1-.18*(abs(c.x*2)**4)))) + V([.006*mn.noise(V((c.x*3+sd,c.y*3,c.z*4+k*9))) for k in range(3)])
    bm.to_mesh(me); bm.free(); return fin(me,'fd',m,(x,y,z+h/2),(0,0,R.uniform(-.08,.08)),0,70)
for z,l in((.514,['blue','white','cloth']),(.934,['buff','cloth']),(1.354,['red','white'])):
    for i,m in enumerate(l): fold(3.86+R.uniform(-.02,.02),3.74,z+i*.062,.3,.3,.06,m)
    fold(4.28,3.74,z,.3,.3,.07,R.choice(['white','cloth','green'])) 
fold(3.52,3.28,.0,.42,.34,.055,'cloth'); fold(3.2,3.42,.0,.3,.4,.05,'white')
# settee on the east wall
bx0,bx1,by0,by1=3.86,4.54,1.28,2.86
for y in(by0,by1-.05): 
    box('se','teak',bx0,y,0,bx0+.05,y+.05,.6,.005); box('se','teak',bx1-.05,y,0,bx1,y+.05,.82,.005); box('se','teak',bx0-.02,y-.005,.6,bx1,y+.055,.63,.006)
    box('se','teak',bx0+.05,y+.012,.27,bx1-.05,y+.038,.34,.003)
box('se','teak',bx0,by0+.05,.26,bx0+.03,by1-.05,.34,.004); box('se','teak',bx1-.03,by0+.05,.26,bx1,by1-.05,.34,.004); box('se','teak',bx1-.04,by0+.05,.76,bx1-.01,by1-.05,.82,.005); box('sp','ply',bx0+.03,by0+.05,.3,bx1-.03,by1-.05,.32,0)
for i in range(9): yy=by0+.15+i*.16; box('sl','teak',bx1-.032,yy,.34,bx1-.018,yy+.05,.76,.002)
def cushion(cx,cy,cz,w,d,h,rot=(0,0,0),m='cushion'):
    me=bpy.data.meshes.new('cu'); bm=bmesh.new(); bmesh.ops.create_cube(bm,size=2); bmesh.ops.subdivide_edges(bm,edges=bm.edges,cuts=11,use_grid_fill=True); sd=R.random()*40
    for v in bm.verts:
        x,y,z=v.co; e=(1-abs(x)**4)*(1-abs(y)**4); k=1-.05*(abs(x)**8*abs(y)**8); v.co=V((x*w/2*k,y*d/2*k,z*h/2*(.42+.58*e**.5)+.006*mn.noise(V((x*2+sd,y*2,z)))))
    bm.to_mesh(me); bm.free(); return fin(me,'cu',m,(cx,cy,cz),rot,0,80)
for cy in(1.70,2.44): cushion(4.18,cy,.40,.62,.72,.15)
cushion(4.44,1.70,.66,.42,.66,.14,(0,math.radians(78),0)); cushion(4.42,2.42,.66,.42,.66,.14,(.12,math.radians(74),0))
# centre table
tx0,tx1,ty0,ty1,tz=2.86,3.32,1.68,2.58,.42
box('ct','teak',tx0,ty0,tz-.028,tx1,ty1,tz,.006); 
for x in(tx0+.03,tx1-.07):
    for y in(ty0+.03,ty1-.07): box('ct','teak',x,y,0,x+.04,y+.04,tz-.028,.004)
box('ct','ply',tx0+.04,ty0+.05,.14,tx1-.04,ty1-.05,.155,.002); box('ct','teak',tx0+.05,ty0+.04,tz-.08,tx1-.05,ty0+.058,tz-.028,.002); box('ct','teak',tx0+.05,ty1-.058,tz-.08,tx1-.05,ty1-.04,tz-.028,.002)
paper((3.12,2.34,tz),.18,.26,.36,.006,m='news'); 
def fpaper(z,a): paper((3.09,2.1,z),a,.27,.37,.004,m='news')
fpaper(.157,.1)
lathe('ash','tin',[(0,0),(.045,0),(.058,.022),(.055,.024),(.042,.006),(0,.006)],(3.1,1.80,tz))
# waste bin, calendar, frame, water bottle
lathe('bin','tin',[(0,0),(.1,0),(.13,.28),(.127,.28),(.098,.006),(0,.006)],(.22,1.36,0)); 
for i in range(4): 
    o=paper((.22+R.uniform(-.03,.03),1.36+R.uniform(-.03,.03),.12+i*.035),R.random()*6,.12,.13,.05,i,(R.uniform(-.5,.5),R.uniform(-.5,.5)))
grid('cal','calendar',.32,.45,6,10,lambda x,y,u,v:(x,.004+.012*(1-v)**2,y),(1.3,.004,1.72),(0,0,math.pi)); box('cb','chrome',1.13,.0,1.942,1.47,.014,1.955,.002)
rod('hook','black',(.035,3.45,2.02),(0,3.45,2.02),.004,8)
box('fr','teak',W-.022,1.85,1.45,W,2.35,1.83,.004); box('fp','buff',W-.025,1.89,1.49,W-.021,2.31,1.79,0)
lathe('wb','chrome',[(0,0),(.035,0),(.037,.01),(.037,.19),(.03,.215),(.018,.225),(.018,.232),(.021,.233),(.021,.255),(0,.257)],(.13,2.1,dz))
# door mat, shoes
box('mat','jute',3.42,.16,0,4.05,.56,.012,.004)
# landing
Y0,LX0,LX1=-2.5,2.0,5.1
slab('lf','floor',LX0,Y0,LX1,-T,0); slab('lc','ceil',LX0,Y0,LX1,-T,2.8,False)
wall((LX0,-T),(LX1,-T),(0,-1),[(DX[0]-LX0,DX[1]-LX0,0,2.1)],z1=2.8); wall((LX0,Y0),(LX1,Y0),(0,1),[(1.3,2.2,0,2.1)],z1=2.8); wall((LX0,Y0),(LX0,-T),(1,0),z1=2.8); wall((LX1,Y0),(LX1,-T),(-1,0),z1=2.8)
box('nd','brown',3.36,Y0-.04,.01,4.14,Y0-.002,2.04,.003); box('nf','teak',3.3,Y0-.05,0,3.36,Y0+.02,2.1,.003); box('nf','teak',4.14,Y0-.05,0,4.2,Y0+.02,2.1,.003); box('nf','teak',3.36,Y0-.05,2.04,4.14,Y0+.02,2.1,.003); box('nh','chrome',3.42,Y0,.98,3.46,Y0+.03,1.12,.003)
for zz in((.18,.9),(1.05,1.88)): box('np','brown',3.5,Y0-.004,zz[0],4.0,Y0+.006,zz[1],.005)
# packing table, folding type, clean sheet
px0,px1,py0,py1,pz=2.06,2.76,-2.15,-.65,.78
box('pt','white',px0,py0,pz-.03,px1,py1,pz,.006); 
for y in(py0+.1,py1-.1): rod('pl','chrome',(px0+.05,y,0),(px1-.05,y,pz-.03),.012); rod('pl','chrome',(px1-.05,y,0),(px0+.05,y,pz-.03),.012)
rod('pl','chrome',(px0+.4,py0+.1,.4),(px0+.4,py1-.1,.4),.009)
# stool with register, kit case on the floor
sx,sy=4.78,-.62
lathe('st','steel',[(0,.6),(.17,.6),(.175,.606),(.175,.622),(.17,.63),(0,.63)],(sx,sy,0)); 
for a in range(4): t=a*math.pi/2+.78; rod('sl','steel',(sx+.1*math.cos(t),sy+.1*math.sin(t),.6),(sx+.17*math.cos(t),sy+.17*math.sin(t),0),.011)
lathe('sr','steel',[(.143,.2),(.151,.2),(.151,.21),(.143,.21),(.143,.2)],(sx,sy,0))
box('lb','white',3.98,-T-.015,2.32,4.12,-T,2.4,.003)
# slippers by the door
def shoe(x,y,a):
    def f(px,py,u,v): w=.045*(1-.35*abs(v-.72)**1.3); return ((u-.5)*2*w,py,.018+.004*math.cos(v*6))
    grid('sp','brown',1,.26,6,14,f,(x,y,0),(0,0,a),uv=(0,0,1,1))
MATS['brown'][0].use_backface_culling=False; shoe(4.52,-1.55,1.45); shoe(4.55,-1.68,1.7)
bpy.context.view_layer.update()
