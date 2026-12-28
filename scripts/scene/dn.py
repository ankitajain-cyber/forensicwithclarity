import bpy,numpy as np,sys,os,OpenEXR,cv2
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
for k in ('on','off'):
    a=np.load(f'lm-{k}.npy').astype('f4'); m=(a.sum(2)>1e-6)
    med=np.dstack([cv2.medianBlur(a[...,i].copy(),5) for i in range(3)]); L=a.sum(2); Lm=med.sum(2); hot=(L>Lm*1.6+.01)&m; a[hot]=med[hot]; print(k,'hot',hot.mean())
    f=~m; # fill gaps so that edges are not darkened
    fill=a.copy(); w=m.astype('f4')
    for r in (3,9,31,101): b=cv2.blur(fill*w[...,None],(r,r)); c=cv2.blur(w,(r,r)); s=(w==0)&(c>1e-4); fill[s]=(b/np.maximum(c,1e-6)[...,None])[s]; w[s]=1
    fill=np.nan_to_num(fill); OpenEXR.File({'compression':OpenEXR.ZIP_COMPRESSION,'type':OpenEXR.scanlineimage},{'RGB':fill.astype('f4')}).write(f'in-{k}.exr')
    img=bpy.data.images.load(os.path.abspath(f'in-{k}.exr')); img.colorspace_settings.name='Non-Color' if 'Non-Color' in [x.identifier for x in img.colorspace_settings.bl_rna.properties['name'].enum_items] else img.colorspace_settings.name
    for o in list(bpy.data.objects): bpy.data.objects.remove(o)
    me=bpy.data.meshes.new('p'); me.from_pydata([(-1,-1,0),(1,-1,0),(1,1,0),(-1,1,0)],[],[(0,1,2,3)]); uv=me.uv_layers.new(name='u'); [setattr(uv.data[i],'uv',q) for i,q in enumerate([(0,0),(1,0),(1,1),(0,1)])]
    mt=bpy.data.materials.new('m'); nt=mt.node_tree if mt.node_tree else (setattr(mt,'use_nodes',True) or mt.node_tree); nt.nodes.clear(); i=nt.nodes.new('ShaderNodeTexImage'); i.image=img; i.interpolation='Closest'; e=nt.nodes.new('ShaderNodeEmission'); q=nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(i.outputs[0],e.inputs[0]); nt.links.new(e.outputs[0],q.inputs[0]); me.materials.append(mt)
    ob=bpy.data.objects.new('p',me); sc.collection.objects.link(ob); cd=bpy.data.cameras.new('c'); cd.type='ORTHO'; cd.ortho_scale=2; c=bpy.data.objects.new('c',cd); c.location=(0,0,1); sc.collection.objects.link(c); sc.camera=c
    sc.render.engine='CYCLES'; cy=sc.cycles; cy.samples=1; cy.use_adaptive_sampling=False; cy.use_denoising=True; cy.denoiser='OPENIMAGEDENOISE'; cy.denoising_input_passes='RGB'; cy.pixel_filter_type='BOX'; sc.render.resolution_x=sc.render.resolution_y=2048; sc.render.resolution_percentage=100; sc.render.image_settings.file_format='OPEN_EXR'; sc.render.image_settings.color_depth='16'; sc.render.use_compositing=False; sc.render.filepath=os.path.abspath(f'dn-{k}.exr'); bpy.ops.render.render(write_still=True)
    ch=OpenEXR.File(f'dn-{k}.exr').channels(); r=(ch.get('RGB') or ch.get('RGBA')).pixels[...,:3].astype('f4'); print(k,'before',fill.mean(),'after',r.mean(), 'diff',np.abs(r-fill).mean()); np.save(f'dn-{k}.npy',r)
