import bpy,bmesh,math,os
from mathutils import Vector as V
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
def caps(bm,a,b,ra,rb,n=7):
    a,b=V(a),V(b)
    for i in range(n+1):
        t=i/n; bmesh.ops.create_icosphere(bm,subdivisions=2,radius=ra+(rb-ra)*t,matrix=__import__('mathutils').Matrix.Translation(a.lerp(b,t)))
def chain(bm,p,r):
    for i in range(len(p)-1): caps(bm,p[i],p[i+1],r[i],r[i+1])
def pol(a,r,y): return (r*math.cos(math.radians(a)),y,r*math.sin(math.radians(a)))
def grip(bm):
    for i,(dy,k) in enumerate([(.031,1),(.0105,1.05),(-.0105,1),(-.03,.86)]):
        chain(bm,[pol(28,.040,dy*.98-.004),pol(66,.0365*k,dy),pol(128,.0275*k,dy+.001),pol(186,.0235*k,dy),pol(236,.0215*k,dy-.001)],[.0108*k,.0100*k,.0091*k,.0084*k,.0074*k])
        caps(bm,pol(28,.040,dy*.98-.004),(.041,dy*.7-.022,-.012),.0112*k,.0135)
    chain(bm,[(.040,-.022,-.018),(.020,.012,-.031),(-.004,.040,-.026),(-.017,.058,-.012)],[.0135,.0115,.0098,.0082]); chain(bm,[(.041,.0,-.006),(.043,-.03,-.014),(.052,-.07,-.026)],[.0165,.019,.0215]); return [(.052,-.07,-.026),(.082,-.17,-.075)]
def pinch(bm):
    F=[([(.034,-.052,.034),(.026,-.012,.044),(.010,.006,.026),(.0055,.010,.006)],1),([(.041,-.056,.020),(.034,-.014,.026),(.014,.004,.010),(.007,.004,-.008)],1.04),([(.043,-.060,.003),(.040,-.022,.004),(.022,-.014,-.012),(.016,-.028,-.020)],.98),([(.041,-.066,-.013),(.040,-.036,-.014),(.026,-.028,-.026),(.021,-.041,-.031)],.86)]
    for p,k in F: chain(bm,p,[.0108*k,.0096*k,.0085*k,.0074*k]); caps(bm,p[0],(.040,-.095,.004),.0112*k,.0145)
    chain(bm,[(.030,-.092,-.008),(.006,-.060,-.010),(-.008,-.026,.000),(-.0058,.006,.004)],[.014,.0118,.0098,.008]); chain(bm,[(.040,-.080,.004),(.044,-.115,-.004),(.052,-.145,-.016)],[.0185,.0205,.021]); return [(.052,-.145,-.016),(.085,-.24,-.065)]
for name,f in(('grip',grip),('pinch',pinch)):
    bm=bmesh.new(); w=f(bm); me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o=bpy.data.objects.new(name,me); sc.collection.objects.link(o); bpy.context.view_layer.objects.active=o; o.select_set(True)
    r=o.modifiers.new('r','REMESH'); r.mode='VOXEL'; r.voxel_size=.0019; s=o.modifiers.new('s','SMOOTH'); s.factor=.5; s.iterations=9
    tx=bpy.data.textures.new('w'+name,'CLOUDS'); tx.noise_scale=.013; d=o.modifiers.new('d','DISPLACE'); d.texture=tx; d.strength=.0012; d.mid_level=.5
    c=o.modifiers.new('c','DECIMATE'); c.ratio=.16; bpy.ops.object.convert(target='MESH'); 
    for p in o.data.polygons: p.use_smooth=True
    m=bpy.data.materials.new('glove'); o.data.materials.append(m)
    # sleeve
    a,b=V(w[0]),V(w[1]); dr=(b-a); L=dr.length; q=dr.to_track_quat('Z','Y'); vs=[];fs=[]; N=32; R=22
    for j in range(R+1):
        t=j/R
        for i in range(N): th=i/N*6.2832; rad=.0245+.016*t+.0016*math.sin(j*2.1+math.sin(th*2)*1.6)+.001*math.sin(th*5+j); 
        for i in range(N): th=i/N*6.2832; rad=.0245+.018*t+.0017*math.sin(j*2.1+math.sin(th*2)*1.6)+.0012*math.sin(th*5+j); vs.append(tuple(a+q@V((rad*math.cos(th),rad*math.sin(th),-.012+t*L*1.5))))
    for j in range(R):
        for i in range(N): k=(i+1)%N; fs.append((j*N+i,j*N+k,(j+1)*N+k,(j+1)*N+i))
    sm=bpy.data.meshes.new('sl'); sm.from_pydata(vs,[],fs); so=bpy.data.objects.new(name+'-sleeve',sm); sc.collection.objects.link(so); so.parent=o
    for p in sm.polygons: p.use_smooth=True
    m2=bpy.data.materials.new('sleeve'); m2.use_backface_culling=False; sm.materials.append(m2); o.select_set(False); print(name,len(o.data.polygons))
bpy.ops.export_scene.gltf(filepath=os.path.abspath('hands.glb'),export_format='GLB')
