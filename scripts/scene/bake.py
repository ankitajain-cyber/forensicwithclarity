exec(open('room.py').read()); import time,numpy as np
MODE=sys.argv[1]; RES=int(sys.argv[2]); SPP=int(sys.argv[3])
dg=bpy.context.evaluated_depsgraph_get()
bpy.ops.object.select_all(action='DESELECT')
for o in OBJ: o.select_set(True)
bpy.context.view_layer.objects.active=OBJ[0]; bpy.ops.object.convert(target='MESH'); OBJ=[o for o in sc.objects if o.type=='MESH']
bpy.ops.object.join(); room=bpy.context.view_layer.objects.active; bpy.ops.object.transform_apply(location=True,rotation=True,scale=True); room.name='room'
print('tris',sum(len(p.vertices)-2 for p in room.data.polygons))
uv=room.data.uv_layers; uv.new(name='LM'); uv.active=uv['LM']; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(66),island_margin=.0012,area_weight=0,correct_aspect=True,scale_to_bounds=False); bpy.ops.object.mode_set(mode='OBJECT')
# lights
def area(n,loc,rot,sx,sy,p,c): l=bpy.data.lights.new(n,'AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.energy=p; l.color=c; o=bpy.data.objects.new(n,l); sc.collection.objects.link(o); o.location=loc; o.rotation_euler=rot; return o
def point(n,loc,p,c,r=.04): l=bpy.data.lights.new(n,'POINT'); l.energy=p; l.color=c; l.shadow_soft_size=r; o=bpy.data.objects.new(n,l); sc.collection.objects.link(o); o.location=loc; return o
if MODE!='off': 
    l=bpy.data.lights.new('tube','POINT')
    for i in range(8): point('t%d'%i,(.09,1.83+i*.163,2.44),5.2,(.93,1.0,.96),.03)
area('street',(1.6,6.5,2.4),(math.radians(96),0,math.radians(180)) if 0 else (math.radians(-94),0,0),3,1.5,26 if MODE!='off' else 26,(1,.62,.3)); area('sky',(2,5.4,4.5),(math.radians(-55),0,0),4,2,14,(.45,.6,1))
point('bulb',(4.05,-.32,2.27),26,(1,.78,.52),.05)
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.02,.03,.06,1); w.node_tree.nodes['Background'].inputs[1].default_value=.35
sc.render.engine='CYCLES'; cy=sc.cycles; cy.samples=SPP; cy.device='CPU'; cy.max_bounces=8; cy.diffuse_bounces=6; cy.use_denoising=True; cy.sample_clamp_indirect=4; sc.view_settings.view_transform='AgX'
sc.render.threads_mode='FIXED'; sc.render.threads=4
if MODE=='look':
    cam=bpy.data.cameras.new('c'); cam.lens=20; co=bpy.data.objects.new('c',cam); sc.collection.objects.link(co); sc.camera=co; sc.render.resolution_x=960; sc.render.resolution_y=600; sc.view_settings.exposure=.6
    for i,(p,t) in enumerate([((3.75,.15,1.6),(1.6,2.8,.8)),((.5,.5,1.6),(3.6,2.9,.7)),((4.7,-2.2,1.6),(3.2,-.4,.9))]):
        co.location=p; co.rotation_euler=(V(t)-V(p)).to_track_quat('-Z','Y').to_euler(); sc.render.filepath=os.path.abspath(f'look{i}.png'); bpy.ops.render.render(write_still=True)
else:
    img=bpy.data.images.new('lm',RES,RES,float_buffer=True,is_data=True)
    for m in room.data.materials: n=m.node_tree.nodes.new('ShaderNodeTexImage'); n.image=img; m.node_tree.nodes.active=n; u=m.node_tree.nodes.new('ShaderNodeUVMap'); u.uv_map='LM'; m.node_tree.links.new(u.outputs[0],n.inputs[0])
    for m in room.data.materials:
        for n in m.node_tree.nodes:
            if n.type=='TEX_IMAGE' and n.image!=img: u=m.node_tree.nodes.new('ShaderNodeUVMap'); u.uv_map='UVMap'; m.node_tree.links.new(u.outputs[0],n.inputs[0])
    room.select_set(True); t=time.time(); bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'},margin=6,use_clear=True); print('bake',time.time()-t)
    a=np.empty(RES*RES*4,'f4'); img.pixels.foreach_get(a); np.save(f'lm-{MODE}.npy',a.reshape(RES,RES,4)[::-1,:,:3].astype('f2'))
    if MODE=='on':
        for m in room.data.materials:
            for n in [n for n in m.node_tree.nodes if n.type=='TEX_IMAGE' and n.image==img]: m.node_tree.nodes.remove(n)
        bpy.ops.object.select_all(action='DESELECT'); room.select_set(True)
        bpy.ops.export_scene.gltf(filepath=os.path.abspath('room.glb'),export_format='GLB',use_selection=True,export_image_format='WEBP',export_tangents=False,export_lights=False)
    # surroundings for reflections
    cam=bpy.data.cameras.new('p'); cam.type='PANO'; 
    try: cam.panorama_type='EQUIRECTANGULAR'
    except Exception: cam.cycles.panorama_type='EQUIRECTANGULAR'
    co=bpy.data.objects.new('p',cam); sc.collection.objects.link(co); sc.camera=co; co.location=(2.2,1.7,1.35); co.rotation_euler=(math.pi/2,0,0); sc.render.resolution_x=1024; sc.render.resolution_y=512; cy.samples=48; sc.render.image_settings.file_format='OPEN_EXR'; sc.render.filepath=os.path.abspath(f'env-{MODE}.exr'); bpy.ops.render.render(write_still=True)
