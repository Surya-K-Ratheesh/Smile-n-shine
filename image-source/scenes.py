from lib import *
import os
OUT=os.environ.get('OUT','/root/w/r3/prev')+'/'; SPP=int(os.environ.get('SPP','24'))
R=math.radians
def lights(k=1,side=1):
    k*=.66
    area((-28*side,-26,34),(0,0,0),20,26000*k,'#fff3e2'); area((32*side,-4,16),(0,0,0),7,15000*k,'#e6eeff',30); area((0,-40,2),(0,0,0),26,5200*k,'#f3f6ff'); 
def glow(p,x=0,y=20,z=30,col='#5f7cf0'):
    p*=.6; area((x,y,z),(x+4,46,8),16,p,col)
def arch(en,mats=None,n=7,zoff=0,scale=1):
    # half arch: widths; returns objects
    T=[('c',4.4,9.0),('l',3.5,8.0),('canine',3.9,8.6),('p',3.5,7.4),('p',3.5,7.0)]
    pos=[(4.5,-24.5,8),(12.2,-22.4,24),(18.6,-17.6,48),(23.0,-10.7,66),(25.6,-3.2,76),(27.6,6.3,82),(29.2,17.2,84)]
    out=[]; mol=molar_obj(en,3,.14); 
    objs=[inc_obj(en,w,h,k) for k,w,h in T]
    for i,(px,py,a) in enumerate(pos[:n]):
        base=objs[i] if i<5 else mol
        for sgn in (1,-1):
            o=dup(base,(px*sgn*scale,py*scale,zoff-(0 if i<5 else -.6)),(0,0,R(a*sgn)),scale*(1 if i<5 else 1.02)); out.append(o)
    for o in objs+[mol]: o.hide_render=True
    return out
def gumrow(xs,ws,mat,ztop=0,y0=0,depth=5.2,zb=-14,L=30,front=None,res=.2,pap=2.0):
    ax,(x,y,z)=grid((-L,-depth-4,zb),(L,depth+4,4),res)
    h=np.full_like(x,ztop+pap)
    for cx,w in zip(xs,ws): h=np.minimum(h,ztop+pap*np.clip(np.abs(x-cx)/(w*1.0),0,1)**2.2)
    th=depth+.7*np.exp(-((z+3)/3)**2)
    # root eminences
    em=np.zeros_like(x)
    for cx,w in zip(xs,ws): em+=.75*np.exp(-((x-cx)/(w*.55))**2)
    f=smax(np.abs(y-y0)-(th+em*np.clip(-(z-1)/3,0,1)-np.clip(z+1.0,0,5)**1.5*.28),z-h,1.1)
    if front is not None: f=smax(f,front-y,.15)
    return tomesh(f,ax,'gum',mat)
def home(port=False):
    s=reset(*((1000,1300) if port else (2000,1160)),SPP); world('#5068e8',.5)
    sweep('#182d98',.55,0,y=46,z=-17.5)
    a=float(os.environ.get('ANG','28'))
    t=molar_obj(enamel(),3,.09); t.rotation_euler=(R(-12),R(6),R(a)); t.location=(0,0,1.2)
    torus(17,.5,(0,9,1.5),(R(90),0,0),BRASS())
    lights(1.0); glow(30000,6)
    if port: cam((0,-84,12),(0,0,6.6),66); t.scale=(1.3,)*3; t.location=(0,0,2.4)
    else: cam((-3,-82,13),(-12.5,0,.4),62)
    return 'home-p' if port else 'home'
def homep(): return home(True)
def arches():
    s=reset(2000,1100,SPP); world('#5068e8',.5); sweep('#182d98',.65,0,y=90,z=0)
    arch(enamel(-3,-1)); lights(1.7); glow(60000,0,40,40)
    cam((0,-78,52),(0,3,-6),50); return 'arch'
def archp():
    arches(); s=bpy.context.scene; s.render.resolution_x,s.render.resolution_y=int(1000*float(os.environ.get('K',1))),int(1200*float(os.environ.get('K',1)))
    cam((0,-104,86),(0,-2,8),50); return 'arch-p'
def smilerow(name='smile',w=2000,h=1000,brk=False,tgt=(0,0,3.6),dist=62,lens=70):
    s=reset(w,h,SPP); world('#cfdcff' if brk else '#5068e8',.6); sweep('#bfe3f0' if brk else '#182d98',.5,0,y=50,z=-15)
    en=enamel(-1,.6); xs=[-22.5,-14.4,-6.9,1.9-6.5+0,0,0]; 
    seq=[('p',3.5,7.6),('canine',3.95,9.4),('l',3.5,8.9),('c',4.35,10.2),('c',4.35,10.2),('l',3.5,8.9),('canine',3.95,9.4),('p',3.5,7.6),('p',3.5,7.2)]
    seq=[('p',3.5,7.2)]+seq; ws=[q[1] for q in seq]; x=0; xs=[]
    for i,wd in enumerate(ws): x+=wd if i else 0; xs.append(x); x+=wd*.985
    mid=(xs[4]+xs[5])/2; xs=[v-mid for v in xs]; cache={}
    yc=lambda v:.0075*v*v
    for v,q in zip(xs,seq):
        if q not in cache: cache[q]=inc_obj(en,*q[1:],q[0]) if 0 else inc_obj(en,q[1],q[2],q[0]); cache[q].hide_render=True
        o=dup(cache[q],(v,yc(v),0),(0,0,math.atan(.015*v))); o.hide_render=False
    ax,(X,Y,Z)=grid((-40,-9,-14),(40,24,4),.24); hh=np.full_like(X,2.3)
    for v,wd in zip(xs,ws): hh=np.minimum(hh,.2+2.1*np.clip(np.abs(X-v)/wd,0,1)**2.3)
    em=sum(.7*np.exp(-((X-v)/(wd*.5))**2) for v,wd in zip(xs,ws)); yy=Y-.0075*X*X
    f=smax(np.abs(yy)-(4.9+em*np.clip(-(Z-1)/3,0,1)-np.clip(Z+1,0,5)**1.5*.3),Z-hh,1.0); tomesh(f,ax,'gum',GUM())
    if brk:
        br=BRASS(); wz=5.2; pts=[]
        for v,q in zip(xs,seq):
            fy=yc(v)-q[1]*.82; r=(0,0,math.atan(.015*v))
            for dz in (-.62,.62):
                bpy.ops.mesh.primitive_cube_add(size=1,location=(v,fy-.35,wz+dz),rotation=r); o=bpy.context.object; o.scale=(2.5,1.1,.62); o.data.materials.append(br); m=o.modifiers.new('b','BEVEL'); m.width=.14; m.segments=3
            bpy.ops.mesh.primitive_cube_add(size=1,location=(v,fy+.2,wz),rotation=r); o=bpy.context.object; o.scale=(3.0,.6,2.5); o.data.materials.append(br); m=o.modifiers.new('b','BEVEL'); m.width=.2; m.segments=3
            pts.append((v,fy-.55,wz))
        cu=bpy.data.curves.new('w','CURVE'); cu.dimensions='3D'; cu.bevel_depth=.24; cu.bevel_resolution=6; sp=cu.splines.new('NURBS'); pts=[(-40,yc(-40)-3,wz)]+pts+[(40,yc(40)-3,wz)]; sp.points.add(len(pts)-1)
        for p,c in zip(sp.points,pts): p.co=(*c,1)
        sp.use_endpoint_u=True; sp.order_u=4; o=bpy.data.objects.new('w',cu); bpy.context.collection.objects.link(o); cu.materials.append(STEEL())
    lights(1.25); glow(22000)
    cam((tgt[0]-10,-dist,tgt[2]+9),tgt,lens); return name
def smile(): return smilerow(tgt=(0,0,5.6),dist=66,lens=62)
def ortho(): return smilerow('ortho',1000,1000,True,(-3,0,3.8),60,95)
def sq(bg,**k): s=reset(1000,1000,SPP); world(k.get('w','#5068e8'),k.get('ws',.5)); sweep(bg,k.get('r',.5),k.get('c',0),y=50,z=k.get('z',-14)); return s
def endo():
    sq('#182d98'); res=.085; ax,(x,y,z)=grid((-7,-1,-14.5),(7,7,8.5),res); f=molar(x,y,z,2)
    inner=smax(f+1.45,-(z+30),.2); inner=np.where(z<-1,f+.02,f+.02+1.4*np.clip((z+1)/2.2,0,1))
    ch=np.sqrt(((x)/3.0)**2+(y/1.6)**2+((z-1.2)/1.25)**2)-1; ch=ch*1.3
    can=None
    for ex,ez in [(-3.0,-12.8),(3.1,-12)]:
        k=np.clip(-z/(-ez),0,1); cx=ex*.62+(ex-ex*.62)*np.sin(k*2.2)*1.05; q=np.sqrt((x-cx)**2+(y*.9)**2)-(.85-.55*k); q=smax(q,z-1.2,.3); q=smax(q,ez+.7-z,.2); can=q if can is None else np.minimum(can,q)
    horns=np.minimum(np.sqrt((x+2)**2+y**2)-.5*np.clip(3.4-z,0,2)*.9,np.sqrt((x-2)**2+y**2)-.5*np.clip(3.2-z,0,2)*.9); horns=smax(horns,1.0-z,.3)
    pulp=smin(smin(ch,can,.8),horns,.5)
    cut=.0-y
    dent=smax(smax(inner,-pulp,.12),cut,.06); en=smax(smax(f,-inner,.08),cut,.06); en=smax(en,-1.0-z,.1)
    tomesh(dent,ax,'d',principled('dentin',lin('#eed6a6'),rough=.45,sss=.2,coat=.1)); tomesh(en,ax,'e',enamel(-3,-2,'e2'))
    tomesh(smax(smax(pulp+.08,.35-y,.1),z-.2,.15),ax,'gp',principled('gp',lin('#d9a24a'),rough=.25,metal=1)); tomesh(smax(smax(pulp+.08,.45-y,.1),.3-z,.15),ax,'pl',principled('pl',lin('#d8504c'),rough=.25,coat=.6,sss=.3))
    for o in list(bpy.data.objects):
        if o.name in('d','e','gp','pl'): o.rotation_euler=(0,R(5),R(-14)); o.location=(0,0,1.8)
    lights(1.0); glow(22000,4); cam((0,-76,6),(0,0,-1),100); return 'endo'
def perio():
    sq('#bfe3f0',w='#dfe8ff'); en=enamel(-1,.6); a=molar_obj(en,3,.12); xs=[-21.6,-10.8,0,10.8,21.6]
    for i,v in enumerate(xs): dup(a,(v,0,.3),(0,0,R([4,-3,2,-4,3][i])))
    a.hide_render=True; gumrow(xs,[5.4]*5,GUM(),0,L=34,pap=2.2); lights(1.2); cam((-14,-62,20),(-1,0,-.5),88); return 'perio'
def omfs():
    sq('#182d98'); en=enamel(); a=molar_obj(en,2,.11); a.location=(-7.2,-.6,.4); a.rotation_euler=(0,R(2),0)
    dup(a,(-19,-.4,.3),(0,0,R(4))); b=dup(a,(7.2,-1.0,-4.6),(0,R(-64),0)); 
    ax,(x,y,z)=grid((-32,-1,-16),(32,9,3),.17); n=.25*np.sin(x*.35)+.2*np.sin(x*.8+1)
    top=1.0+n*.4+.6*np.exp(-((x-6)/5)**2)
    bone=principled('bone',lin('#ecd6ac'),rough=.6,sss=.15,bump=1.0,bscale=1.5)
    tomesh(smax(smax(.0-y,z-(top-2.2),.3),y-7,.5),ax,'b',bone); tomesh(smax(smax(smax(-.25-y,z-top,.6),(top-2.25)-z,.12),y-7,.5),ax,'g',GUM())
    lights(1.0); glow(20000); cam((4,-72,12),(.5,0,-3.6),84); return 'omfs'
def pros():
    sq('#182d98'); en=enamel(-6,-5); res=.13; ax,(x,y,z)=grid((-18,-7,-2),(18,7,8.5),res); f=None
    for i,v in enumerate((-10.3,0,10.3)):
        q=molar(x-v,y,z,3,seed=i); q=smax(q,(0-z)+.25*np.cos((x-v)*.6),.5)
        if i!=1: q=smax(q,-(sellipse(x-v,y,3.6,3.4,2.4)+np.clip(z,0,9)*.13),.2) if 0 else q
        f=q if f is None else smin(f,q,.9)
    b=tomesh(f,ax,'br',en); b.location=(0,0,5.2); b.rotation_euler=(R(6),R(-5),R(10))
    xs=[-10.6,10.6]; ax,(x,y,z)=grid((-5,-5,-6),(5,5,6),.12); k=curve(z,[(-6,4.6),(0,4.2),(.6,3.7),(4.6,3.0),(6,2.7)]); st=smax(sellipse(x,y,k,k*.95,2.5),z-3.6+.25*np.cos(x)*np.cos(y),.7); m=tomesh(st,ax,'st',principled('st',lin('#efdcb4'),rough=.4,sss=.25,coat=.2)); m.location=(xs[0],0,-5.2); dup(m,(xs[1],0,-5.2))
    g=gumrow([-10.6,10.6],[4.8,4.8],GUM(),-.2,L=32,pap=.9); g.location=(0,0,-5.4)
    lights(1.0); glow(22000); cam((-12,-70,20),(0,0,1),80); return 'pros'
def pedo():
    sq('#0a7f9f',w='#d8f1f8',ws=.5,z=-11.4); en=enamel(); a=molar_obj(en,3,.1); a.rotation_euler=(R(-6),R(4),R(24)); a.location=(-4.2,3,1.8)
    b=dup(a,(8.4,-6,-4.3),(R(-6),R(-9),R(-20)),.53); lights(.95); cam((0,-76,12),(1.2,0,-1.2),84); return 'pedo'
def phd():
    s=reset(1000,1000,SPP); world('#5068e8',.5); sweep('#182d98',.4,.1,y=260,z=-2.2); en=enamel(-6,-5); a=molar_obj(en,3,.17); a.hide_render=True; rng=np.random.default_rng(3)
    for i in range(-7,8):
        for j in range(0,15): dup(a,(i*15+(j%2)*7.5+rng.normal(0,.7),j*14-20+rng.normal(0,.7),0),(R(rng.normal(0,3)),R(rng.normal(0,3)),R(rng.uniform(0,360))),1+rng.normal(0,.05))
    area((-90,-60,110),(0,40,0),50,230000,'#fff3e2'); area((90,60,60),(0,50,0),20,130000,'#dfe8ff',90)
    cam((-18,-88,58),(0,24,0),58,fstop=.35,focus=(0,6,4)); return 'phd'
def path():
    s=reset(1000,1000,SPP); world('#ffffff',.8); sweep('#bfe3f0',.35,.2,y=90,z=-1.2)
    m=bpy.data.materials.new('cells'); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; tc=nt.nodes.new('ShaderNodeTexCoord'); ns=nt.nodes.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value=.35; mx=nt.nodes.new('ShaderNodeVectorMath'); mx.operation='MULTIPLY_ADD'; mx.inputs[1].default_value=(1.6,1.6,0); nt.links.new(tc.outputs['Object'],ns.inputs['Vector']); nt.links.new(ns.outputs[1],mx.inputs[0]); nt.links.new(tc.outputs['Object'],mx.inputs[2])
    v=nt.nodes.new('ShaderNodeTexVoronoi'); v.voronoi_dimensions='2D'; v.inputs['Scale'].default_value=.62; v2=nt.nodes.new('ShaderNodeTexVoronoi'); v2.voronoi_dimensions='2D'; v2.feature='DISTANCE_TO_EDGE'; v2.inputs['Scale'].default_value=.62
    for q in (v,v2): nt.links.new(mx.outputs[0],q.inputs['Vector'])
    r=nt.nodes.new('ShaderNodeValToRGB'); e=r.color_ramp.elements; e[0].position=.0; e[0].color=(*lin('#4a2a86'),1); e[1].position=.30; e[1].color=(*lin('#eb9dbb'),1); q=e.new(.20); q.color=(*lin('#5d379b'),1); q=e.new(.7); q.color=(*lin('#f3bccd'),1); nt.links.new(v.outputs['Distance'],r.inputs[0])
    r2=nt.nodes.new('ShaderNodeValToRGB'); e=r2.color_ramp.elements; e[0].position=.02; e[0].color=(*lin('#c25a8d'),1); e[1].position=.09; e[1].color=(1,1,1,1); nt.links.new(v2.outputs['Distance'],r2.inputs[0]); mm=nt.nodes.new('ShaderNodeMix'); mm.data_type='RGBA'; mm.blend_type='MULTIPLY'; mm.inputs[0].default_value=1; nt.links.new(r.outputs[0],mm.inputs[6]); nt.links.new(r2.outputs[0],mm.inputs[7]); nt.links.new(mm.outputs[2],b.inputs['Base Color']); b.inputs['Roughness'].default_value=.12; b.inputs['Coat Weight'].default_value=1
    g=principled('glass',lin('#e9f6fb'),rough=.05,coat=1)
    def box(sc,loc,rot,mat,bv):
        bpy.ops.mesh.primitive_cube_add(size=1,location=loc,rotation=rot); o=bpy.context.object; o.scale=sc; bpy.ops.object.transform_apply(scale=True,location=False,rotation=False); w=o.modifiers.new('b','BEVEL'); w.width=bv; w.segments=4; o.data.materials.append(mat); return o
    rot=(0,0,R(32)); box((75,26,1.3),(6,2,0),rot,g,.3); frost=principled('fr',lin('#2038b0'),rough=.4); 
    c=cyl(11.2,.16,(0,-1.4,.75),rot,m,.05); c2=box((25,25,.25),(0,-1.4,1.0),rot,g,.05) if 0 else None
    ex=Vector((math.cos(R(32)),math.sin(R(32)),0)); box((17,26,.12),tuple(Vector((6,2,.72))+ex*28.9),rot,frost,.04)
    torus(15.5,.8,(0,-1.4,9),(R(8),R(-6),0),BRASS()); o=cyl(.95,60,(0,0,0),(0,0,0),BRASS(),.3); d=Vector((.72,-.66,.1)).normalized(); o.rotation_euler=d.to_track_quat('Z','Y').to_euler(); o.location=Vector((0,-1.4,9))+d*46
    lights(1.3); cam((-8,-70,66),(2,0,0),68); return 'path'
def omr():
    from scipy.ndimage import gaussian_filter as gf
    from PIL import Image
    N=1000; res=.05; xs=np.arange(-7.5,7.5,res,dtype=np.float32); ys=np.arange(-6.5,6.5,.2,dtype=np.float32); zs=np.arange(-14.6,8.6,res,dtype=np.float32); x,y,z=np.meshgrid(xs,ys,zs,indexing='ij')
    f=molar(x,y,z,2); ch=(np.sqrt((x/2.6)**2+(y/2.2)**2+((z-1.0)/1.1)**2)-1)*1.2
    for ex,ez in [(-3.0,-12.8),(3.1,-12)]:
        k=np.clip(-z/(-ez),0,1); cx=ex*.62+(ex-ex*.62)*np.sin(k*2.2)*1.05; q=np.sqrt((x-cx)**2+(y*.5)**2)-(.75-.45*k); q=smax(q,z-1,.3); ch=smin(ch,q,.6)
    ins=lambda g:np.clip(.5-g/.12,0,1); dent=(ins(f)*(1-ins(ch))).sum(1)*.2; en=(ins(f)*(1-ins(f+1.35))*np.clip((z+.6)/1.0,0,1)).sum(1)*.2
    im=dent*.036+en*.075; H=Image.fromarray(im[:,::-1].T)
    S=29; W=np.zeros((N,N),np.float32); cx0=lambda v:int(N/2+v*S)
    for v,rot,sc in [(-22.4,-7,1),(-11.1,-4,1.0),(0,0,1.03),(11.3,5,1.0),(22.2,9,1)]:
        w=int(15*S*sc); h=int(23.2*S*sc); t=H.resize((w,h),Image.BICUBIC).rotate(rot,expand=True,resample=Image.BICUBIC); L=Image.new('F',(N,N)); L.paste(t,(cx0(v)-t.width//2,int(N*.44-8.6*S*sc*.95+abs(v)*-.5)-(t.height-h)//2)); W=np.maximum(W,np.array(L))
    rng=np.random.default_rng(4); yy,xx=np.mgrid[0:N,0:N]; crest=N*.545+14*np.cos((xx-N/2)/S*2*np.pi/11.2)
    trab=np.abs(gf(rng.normal(size=(N,N)),3.0)); trab=1-trab/trab.max()*2.2; tr2=gf(rng.normal(size=(N,N)),16); tr2/=np.abs(tr2).max()
    bone=1/(1+np.exp(-(yy-crest)/5))*(.17+.10*np.clip(trab,0,1)+.05*tr2)
    img=W+bone*(1-.35*np.clip(W*2,0,1)); img=gf(img,1.1)+gf(img,22)*.10+rng.normal(size=(N,N))*.008; img=np.clip(img,0,1)**.9
    A,B,C=[np.array([int(h[i:i+2],16) for i in (1,3,5)]) for h in ('#060d3c','#6f94dc','#f4faff')]
    t=img[...,None]; out=np.where(t<.5,A+(B-A)*t*2,B+(C-B)*(t-.5)*2); Image.fromarray(np.clip(out,0,255).astype('uint8')).save(OUT+'omr.png'); return None
def implant():
    sq('#bfe3f0',w='#e6eeff',z=-19); en=enamel(-6,-5); ax,(x,y,z)=grid((-7,-7,-2),(7,7,8.5),.1); c=tomesh(smax(molar(x,y,z,3),-z,.6),ax,'c',en); c.location=(0,0,8.2); c.rotation_euler=(R(-10),R(5),R(25))
    ax,(x,y,z)=grid((-4,-4,-15),(4,4,8),.055); th=np.arctan2(y,x); rr=np.sqrt(x*x+y*y); ph=(z/1.15-th/(2*np.pi))%1; tri=np.abs(ph-.5)*2; core=curve(z,[(-14.5,1.15),(-10,1.75),(-1,2.15),(0,2.2)]); f=rr-(core+.55*np.clip(1-tri*1.35,0,1)*np.clip((-1.2-z)/1,0,1)); f=smax(f*.75,z,.15); f=smax(f,-14.4-z,.9)
    ab=curve(z,[(0,1.7),(.8,2.7),(1.3,2.75),(2.0,2.2),(6.2,1.75)]); g=smax(smax(rr-ab,z-6,.4),.25-z,.1); g=smax(g,x*0+(2.0-z)*.0+ (y-1.35)*np.where(z>2.2,1,0)-np.where(z>2.2,0,9),.1)
    o=tomesh(f,ax,'s',STEEL()); o.location=(0,0,-1.2); a=tomesh(g,ax,'ab',BRASS()); a.location=(0,0,.1)
    lights(1.0); cam((-8,-80,10),(0,0,-.6),82); return 'implant'
def habit():
    sq('#182d98',z=0); arch(enamel(-3,-1)); cu=bpy.data.curves.new('w','CURVE'); cu.dimensions='3D'; cu.bevel_depth=.55; cu.bevel_resolution=8; sp=cu.splines.new('NURBS')
    pts=[(23,6,3),(19,2,4.5),(16,-8,5.5),(10,-15,6)]+[(4,-16,6),(4,-9,5),(0,-6.5,4.6),(-4,-9,5),(-4,-16,6)]+[(-10,-15,6),(-16,-8,5.5),(-19,2,4.5),(-23,6,3)]; sp.points.add(len(pts)-1)
    for p,c in zip(sp.points,pts): p.co=(*c,1)
    sp.use_endpoint_u=True; sp.order_u=4; o=bpy.data.objects.new('w',cu); bpy.context.collection.objects.link(o); cu.materials.append(BRASS())
    for sg in (1,-1): torus(5.9,.75,(27.6*sg,6.3,3.4),(0,0,0),BRASS())
    lights(2.0); cam((0,-66,84),(0,-3,0),56); return 'habit'
def mirror(port=False):
    s=reset(*((1000,1200) if port else (2000,1000)),SPP); world('#5068e8',.5); sweep('#182d98',.55,0,y=60,z=-13.6)
    t=molar_obj(enamel(),3,.1); t.location=(2,0,1); t.rotation_euler=(R(-4),0,R(20))
    c=Vector((19,10,6)) if port else Vector((20,10,3.2)); cp=Vector((0,-88,14)) if port else Vector((-2,-84,13)); n=((cp-c).normalized()+(Vector((2,0,3))-c).normalized()).normalized(); e=n.to_track_quat('Z','Y').to_euler()
    cyl(9.4,.5,tuple(c),e,principled('mir',(.93,.95,.97),rough=.01,metal=1),.05); r=torus(9.5,.62,tuple(c),e,BRASS())
    d=(Vector((.93,.1,-.36))); d=(d-n*d.dot(n)*.75).normalized(); h=cyl(.75,70,(0,0,0),(0,0,0),BRASS(),.2); h.rotation_euler=d.to_track_quat('Z','Y').to_euler(); h.location=c+d*(9.6+35)
    lights(1.0); glow(26000,8)
    if port: cam((0,-88,14),(10,0,7),74)
    else: cam((-2,-84,13),(-2,0,1.2),52)
    return 'mirror-p' if port else 'mirror'
def mirrorp(): return mirror(True)
def turn():
    home(); t=[o for o in bpy.data.objects if o.name.startswith('molar')][0]; os.makedirs(OUT+'turn',exist_ok=True)
    for i in range(int(os.environ.get('A','0')),36,2):
        t.rotation_euler=(R(-12),R(6),R(28+(i-18)*5)); render(OUT+'turn/%02d.png'%i)
if __name__=='__main__':
    os.makedirs(OUT,exist_ok=True)
    for n in sys.argv[1:]: 
        try: r=globals()[n](); r and render(OUT+r+'.png')
        except Exception as ex: import traceback; traceback.print_exc()
