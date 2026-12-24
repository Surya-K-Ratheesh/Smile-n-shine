from chair import *
import bmesh
s=reset(64,64,24); world('#ffffff',1); G=build(); C.view_layer.update()
sc=C.collection
# rest pose used for shading: seated
p=.0
G['back'].rotation_euler=(0,R(58),0); G['head'].rotation_euler=(0,R(-8),0); G['da'].rotation_euler=(0,0,R(10)); G['tb'].rotation_euler=(0,0,R(-12)); G['la'].rotation_euler=(0,0,R(-96)); G['lb'].rotation_euler=(0,0,R(-14))
C.view_layer.update(); lp=G['lamp'].matrix_world.translation.copy(); G['hd'].location=lp-Vector((0,0,.09)); G['stool'].location=(-1.25,-.55,0)
anim=['lift','tilt','back','head','da','tb','la','lb','lamp','hd','stool']
for n in anim: G[n].name=n
C.view_layer.update()
drop=[G['halo']]+list(G['halo'].children)
for o in list(sc.objects):
    if o.type=='MESH' and (o in drop or (o.data.materials and o.data.materials[0].name in('floor','wall'))): bpy.data.objects.remove(o)
    elif o.type=='LIGHT': bpy.data.objects.remove(o)
dg=C.evaluated_depsgraph_get(); groups={}
names=set(anim)
for o in list(sc.objects):
    if o.type not in('MESH','CURVE'): continue
    a=o.parent
    while a and a.name not in names: a=a.parent
    me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); me.materials.clear(); me.materials.append(o.active_material or o.data.materials[0])
    M_=(a.matrix_world.inverted() if a else Matrix())@o.matrix_world; me.transform(M_)
    bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free()
    while len(me.uv_layers)>1: me.uv_layers.remove(me.uv_layers[-1])
    if me.uv_layers: me.uv_layers[0].name='uv'
    groups.setdefault((a.name if a else 'root',me.materials[0].name),[]).append(me)
for o in list(sc.objects):
    if o.name not in names: bpy.data.objects.remove(o)
objs=[]
for (a,m),ms in groups.items():
    os_=[bpy.data.objects.new(f'{a}_{m}',x) for x in ms]
    for o in os_: sc.objects.link(o)
    for q in C.selected_objects: q.select_set(False)
    for o in os_: o.select_set(True)
    C.view_layer.objects.active=os_[0]
    if len(os_)>1: bpy.ops.object.join()
    o=C.object; o.name=f'{a}_{m}'; o.parent=bpy.data.objects.get(a) if a!='root' else None
    if m=='thr' or m not in('lea',):
        while o.data.uv_layers: o.data.uv_layers.remove(o.data.uv_layers[0])
    objs.append(o)
C.view_layer.update()
print('tris',sum(sum(len(p.vertices)-2 for p in o.data.polygons) for o in objs))
# floor catches contact shade
bpy.ops.mesh.primitive_plane_add(size=5,location=(0,0,-.001)); fl=C.object; fl.name='floorplane'; fm=bpy.data.materials.new('fm'); fm.use_nodes=True; fl.data.materials.append(fm)
im=bpy.data.images.new('ao',1024,1024,float_buffer=True); n=fm.node_tree.nodes.new('ShaderNodeTexImage'); n.image=im; fm.node_tree.nodes.active=n
s.cycles.use_denoising=False; s.world.light_settings.distance=1.1
def bake(o,tgt,spp):
    for q in C.selected_objects: q.select_set(False)
    o.select_set(True); C.view_layer.objects.active=o; s.cycles.samples=spp; s.render.bake.target=tgt; bpy.ops.object.bake(type='AO')
for o in objs: o.hide_render=o.name.startswith('stool')
t=time.time(); bake(fl,'IMAGE_TEXTURES',200); print('floor',time.time()-t,flush=True)
a=np.array(im.pixels[:],dtype=np.float32).reshape(1024,1024,4)[::-1,:,0]; np.save('floor.npy',a)
for o in objs: o.hide_render=False
s.world.light_settings.distance=.45
for o in objs:
    c=o.data.color_attributes.new('ao','BYTE_COLOR','POINT'); o.data.color_attributes.active_color=c; o.data.attributes.active_color=c
    if o.active_material.name in('thr','led','dot','screen') or o.name.startswith('hd'): 
        c.data.foreach_set('color',[1.0]*len(c.data)*4); continue
    bake(o,'VERTEX_COLORS',220)
    n=len(o.data.vertices); a=np.empty(n*4,np.float32); c.data.foreach_get('color',a); a=a.reshape(-1,4); e=np.empty(len(o.data.edges)*2,np.int32); o.data.edges.foreach_get('vertices',e); e=e.reshape(-1,2); dg_=np.bincount(e.ravel(),minlength=n)[:,None]+1e-6; x=a[:,:1].astype(float)
    for _ in range(14): x=.35*x+.65*(np.stack([np.bincount(e[:,0],x[e[:,1],0],n)+np.bincount(e[:,1],x[e[:,0],0],n)],1)/dg_)
    a[:,:3]=x; c.data.foreach_set('color',a.ravel())
print('baked',time.time()-t,flush=True)
bpy.data.objects.remove(fl)
bpy.ops.export_scene.gltf(filepath='chair_raw.glb',export_format='GLB',export_vertex_color='ACTIVE',export_apply=False,export_yup=True,export_animations=False,export_tangents=False)
