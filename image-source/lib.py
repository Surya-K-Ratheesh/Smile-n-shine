import bpy, numpy as np, math, sys, time
from skimage.measure import marching_cubes
from mathutils import Vector
V=np
def smin(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b*(1-h)+a*h-k*h*(1-h)
def smax(a,b,k): return -smin(-a,-b,k)
def grid(lo,hi,res):
    ax=[np.arange(l,h+res,res,dtype=np.float32) for l,h in zip(lo,hi)]
    return ax,np.meshgrid(*ax,indexing='ij')
def interp(z,pts): zs,vs=zip(*pts); 
def curve(z,pts):
    from scipy.interpolate import PchipInterpolator
    zs,vs=zip(*pts); f=PchipInterpolator(zs,vs); return f(np.clip(z,zs[0],zs[-1])).astype(np.float32)
def sellipse(x,y,a,b,n): return ((np.abs(x/a)**n+np.abs(y/b)**n)**(1/n)-1)*np.minimum(a,b)
# ---- molar: crown z 0..7.5, roots to about -13 (mm)
def molar(x,y,z,roots=3,wx=5.3,wy=5.0,seed=0):
    rng=np.random.default_rng(seed)
    a=curve(z,[(-3,wx*.80),(0,wx*.89),(2.6,wx*1.0),(5,wx*.95),(8,wx*.78)]); b=curve(z,[(-3,wy*.78),(0,wy*.88),(2.2,wy*1.02),(5,wy*.93),(8,wy*.72)])
    side=sellipse(x,y,a,b,2.75)
    # buccal groove
    side=side+.42*np.exp(-((x-.25)/.55)**2)*np.clip((z-1.5)/4,0,1)*(y<0)+.3*np.exp(-((x+.3)/.5)**2)*np.clip((z-2.5)/4,0,1)*(y>0)
    h=np.full_like(x,4.55)
    for cx,cy,hh,s in [(-2.55,-2.5,2.3,1.95),(2.6,-2.4,2.15,1.9),(-2.5,2.6,2.45,1.95),(2.45,2.5,1.95,1.85)]:
        cx+=rng.normal(0,.12);cy+=rng.normal(0,.12)
        d=np.sqrt((x-cx)**2+(y-cy)**2+.18); h=np.maximum(h,4.55+hh*np.clip(1-d/(s*2.0),0,1)**1.05) if False else smax(h,4.3+hh*np.exp(-(d/s)**1.7),.35)
    wob=.35*np.sin(x*1.1+.4); d1=np.abs(y-wob*.8); d2=np.abs(x-.3-.35*np.sin(y*1.0))
    g=lambda d,w,s: s*np.exp(-(d/w)**1.25)
    inner=np.clip(1.25-np.sqrt((x/4.4)**2+(y/4.3)**2),0,1)
    h=h-inner*(g(d1,.42,1.15)+g(d2,.40,.95))
    for ang,px,py in [(.8,-2.4,-2.4),(2.3,2.5,-2.3),(2.4,-2.4,2.5),(.7,2.4,2.4)]:
        dd=np.abs((x-px)*math.sin(ang)-(y-py)*math.cos(ang)); h=h+.16*np.cos(dd*3.2)*np.exp(-((x-px)**2+(y-py)**2)/2.6)
    crown=smax(side,(z-h)*.72,1.15)
    crown=smax(crown,-(z+2.6),.8)
    # roots
    ends={3:[(-3.1,-2.4,-12.4),(3.2,-2.4,-11.6),(.2,3.3,-13.2)],2:[(-3.0,0,-12.8),(3.1,0,-12)]}[roots]
    r=None
    for ex,ey,ez in ends:
        t=np.clip(-z/(-ez),0,1); k=t**1.0
        sx,sy=(ex*.62,ey*.62)
        cx=sx+(ex-sx)*np.sin(k*2.2)*1.05; cy=sy+(ey-sy)*np.sin(k*2.2)*1.05
        rad=2.35*(1-.78*k**1.35)
        q=np.sqrt(((x-cx)/(1.0 if roots==3 else .82))**2+((y-cy)/(1.0 if roots==3 else 1.6))**2)-rad
        q=smax(q,ez-z,.9); q=smax(q,z-2.0,.5)
        r=q if r is None else smin(r,q,.7)
    trunk=smax(sellipse(x,y,a*.97,b*.97,2.4),np.maximum(z-1.5,-(z+3.6)),.8)
    return smin(crown,smin(r,trunk,1.2),.9)
def incisor(x,y,z,w=4.3,h=10.5,kind='c',root=12):
    a=curve(z,[(-root,.5),(-root*.5,w*.42),(0,w*.72),(h*.5,w*.95),(h*.85,w),(h+1,w*.98)])
    d=w*.86
    b=curve(z,[(-root,.5),(-root*.5,d*.62),(0,d*.92),(h*.35,d*.86),(h*.75,d*.42),(h+1,d*.2)])
    yc=curve(z,[(-root,.6),(0,0),(h*.5,-.25),(h+1,.25)])
    s=sellipse(x,y-yc,a,b,2.5)
    top=h+0*x
    if kind=='canine': top=h+1.1-.62*np.abs(x)**1.12
    elif kind=='p': top=h-.06*x*x
    else: top=h-.028*x*x-.06*np.exp(-((np.abs(x)-w*.33)/.3)**2)
    # labial developmental depressions
    s=s+.10*(np.exp(-((x-w*.34)/.55)**2)+np.exp(-((x+w*.34)/.55)**2))*np.clip((z-h*.35)/(h*.4),0,1)*(y<yc)
    f=smax(s*.9,z-top,.75); return smax(f,-(z+root),.8)
def tomesh(f,ax,name,mat,smooth=True):
    v,t,n,_=marching_cubes(f,0,spacing=(ax[0][1]-ax[0][0],)*3)
    v+=np.array([a[0] for a in ax]); me=bpy.data.meshes.new(name)
    t=t[:, ::-1]
    me.from_pydata(v.tolist(),[],t.tolist()); me.update()
    if smooth: me.shade_smooth()
    me.validate()
    o=bpy.data.objects.new(name,me); bpy.context.collection.objects.link(o)
    if mat: me.materials.append(mat)
    m=o.modifiers.new('s','SMOOTH'); m.factor=.5; m.iterations=4
    return o
# ---- materials
def principled(name,col,rough=.3,metal=0,coat=0,sss=0,sssr=(1,.6,.4),ior=1.5,trans=0,bump=0,bscale=30):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; i=b.inputs
    i['Base Color'].default_value=(*col,1); i['Roughness'].default_value=rough; i['Metallic'].default_value=metal; i['IOR'].default_value=ior
    i['Coat Weight'].default_value=coat; i['Coat Roughness'].default_value=.06; i['Subsurface Weight'].default_value=sss; i['Subsurface Radius'].default_value=sssr; i['Subsurface Scale'].default_value=1.0; i['Transmission Weight'].default_value=trans
    if bump:
        nt=m.node_tree; n=nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=bscale; n.inputs['Detail'].default_value=3; tc=nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(tc.outputs['Object'],n.inputs['Vector'])
        bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=.1; nt.links.new(n.outputs[0],bp.inputs['Height']); nt.links.new(bp.outputs[0],b.inputs['Normal'])
    return m
def lin(h): h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]; return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c)
def enamel(z0=-.4,z1=1.2,name='enamel',rootcol='#f0e4cd',top='#f7f6f2',rough=.2):
    m=principled(name,lin(top),rough=rough,coat=.6,sss=.35,sssr=(1.2,.8,.5),ior=1.6,bump=.05,bscale=1.6)
    nt=m.node_tree; b=nt.nodes['Principled BSDF']; tc=nt.nodes.new('ShaderNodeTexCoord'); sx=nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(tc.outputs['Object'],sx.inputs[0])
    nz=nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=.5; nt.links.new(tc.outputs['Object'],nz.inputs['Vector'])
    ad=nt.nodes.new('ShaderNodeMath'); ad.operation='MULTIPLY_ADD'; ad.inputs[1].default_value=1.2; nt.links.new(nz.outputs[0],ad.inputs[0]); nt.links.new(sx.outputs[2],ad.inputs[2])
    mr=nt.nodes.new('ShaderNodeMapRange'); mr.interpolation_type='SMOOTHSTEP'; mr.inputs[1].default_value=z0-1.2; mr.inputs[2].default_value=z1+1.4; nt.links.new(ad.outputs[0],mr.inputs[0])
    cr=nt.nodes.new('ShaderNodeMix'); cr.data_type='RGBA'; cr.inputs[6].default_value=(*lin(rootcol),1); cr.inputs[7].default_value=(*lin(top),1); nt.links.new(mr.outputs[0],cr.inputs[0]); nt.links.new(cr.outputs[2],b.inputs['Base Color'])
    r2=nt.nodes.new('ShaderNodeMapRange'); r2.inputs[3].default_value=.42; r2.inputs[4].default_value=rough; nt.links.new(mr.outputs[0],r2.inputs[0]); nt.links.new(r2.outputs[0],b.inputs['Roughness'])
    c2=nt.nodes.new('ShaderNodeMapRange'); c2.inputs[3].default_value=.05; c2.inputs[4].default_value=.6; nt.links.new(mr.outputs[0],c2.inputs[0]); nt.links.new(c2.outputs[0],b.inputs['Coat Weight'])
    return m
BRASS=lambda: principled('brass',lin('#d9a24a'),rough=.2,metal=1)
STEEL=lambda: principled('steel',lin('#c5cbd3'),rough=.24,metal=1)
GUM=lambda: principled('gum',lin('#d9706c'),rough=.26,coat=.55,sss=.35,sssr=(1.8,.6,.5),bump=.22,bscale=1.7)
def reset(w,h,spp=64):
    bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; s.render.engine='CYCLES'; c=s.cycles; c.device='CPU'; c.samples=spp; c.use_adaptive_sampling=True; c.adaptive_threshold=.03; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.max_bounces=8; c.sample_clamp_indirect=6; c.caustics_reflective=False; c.caustics_refractive=False
    import os; k=float(os.environ.get('K','1')); s.render.resolution_x=int(w*k); s.render.resolution_y=int(h*k);
    if os.environ.get('T'): s.render.threads_mode='FIXED'; s.render.threads=int(os.environ['T'])
    s.view_settings.view_transform='Khronos PBR Neutral'; s.render.image_settings.file_format='PNG'; s.render.use_persistent_data=True
    s.world=bpy.data.worlds.new('w'); s.world.use_nodes=True; return s
def world(col,st): b=bpy.context.scene.world.node_tree.nodes['Background']; b.inputs[0].default_value=(*lin(col),1); b.inputs[1].default_value=st
def area(loc,target,size,power,col='#ffffff',sy=None):
    l=bpy.data.lights.new('a','AREA'); l.energy=power; l.color=lin(col); l.size=size
    if sy: l.shape='RECTANGLE'; l.size_y=sy
    o=bpy.data.objects.new('a',l); o.location=loc; o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); bpy.context.collection.objects.link(o); return o
def cam(loc,target,lens=70,shift=(0,0),fstop=None,focus=None):
    c=bpy.data.cameras.new('c'); c.lens=lens; c.shift_x,c.shift_y=shift; c.clip_end=2000; o=bpy.data.objects.new('c',c); o.location=loc; o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); bpy.context.collection.objects.link(o); bpy.context.scene.camera=o
    if fstop: c.dof.use_dof=True; c.dof.aperture_fstop=fstop; c.dof.focus_distance=(Vector(focus or target)-Vector(loc)).length
    return o
def sweep(col,rough=.35,coat=0,y=60,z=0,r=30,metal=0):
    # floor curving up into a wall
    pts=[(-160,0)]+[(y-r+r*math.sin(a),r-r*math.cos(a)) for a in np.linspace(0,math.pi/2,24)]+[(y,220)]
    v=[];f=[]
    for i,(py,pz) in enumerate(pts): v+=[(-300,py,pz+z),(300,py,pz+z)]
    for i in range(len(pts)-1): f.append((2*i,2*i+1,2*i+3,2*i+2))
    me=bpy.data.meshes.new('sw'); me.from_pydata(v,[],f); me.shade_smooth(); o=bpy.data.objects.new('sw',me); bpy.context.collection.objects.link(o); me.materials.append(principled('sw',lin(col),rough=rough,coat=coat,metal=metal)); return o
def torus(R,r,loc,rot,mat): bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,location=loc,rotation=rot,major_segments=256,minor_segments=32); o=bpy.context.object; o.data.shade_smooth(); o.data.materials.append(mat); return o
def cyl(r,d,loc,rot,mat,bev=.1): 
    bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=d,location=loc,rotation=rot,vertices=96); o=bpy.context.object; bpy.ops.object.shade_smooth_by_angle(angle=.6); b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=4; o.data.materials.append(mat); return o
def dup(o,loc=(0,0,0),rot=(0,0,0),sc=1): n=o.copy(); n.location=loc; n.rotation_euler=rot; n.scale=(sc,)*3; n.hide_render=False; bpy.context.collection.objects.link(n); return n
_c={}
def molar_obj(mat,roots=3,res=.11,seed=0,cut=None):
    ax,(x,y,z)=grid((-7,-7,-14.5),(7,7,8.5),res); f=molar(x,y,z,roots,seed=seed)
    if cut: f=cut(f,x,y,z)
    return tomesh(f,ax,'molar',mat)
def inc_obj(mat,w,h,kind,root=11,res=.13): ax,(x,y,z)=grid((-6,-6,-root-1),(6,6,h+2.4),res); return tomesh(incisor(x,y,z,w,h,kind,root),ax,'inc',mat)
def render(path): t=time.time(); bpy.context.scene.render.filepath=path; bpy.ops.render.render(write_still=True); print(path,round(time.time()-t),'s',flush=True)
