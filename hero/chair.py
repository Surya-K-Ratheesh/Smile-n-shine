# Dental chair film. Units: metres. The chair faces +x; the unit stands on the +y side.
from lib import *
from scipy.interpolate import CubicSpline, PchipInterpolator
from mathutils import Matrix, Euler
import os
R=math.radians
C=bpy.context
def link(o,p=None):
    if o.name not in C.collection.objects: C.collection.objects.link(o)
    if p: o.parent=p
    return o
def empty(loc=(0,0,0),p=None,rot=(0,0,0)): o=bpy.data.objects.new('e',None); o.location=loc; o.rotation_euler=rot; return link(o,p)
def mesh(v,f,m,p=None,sm=True):
    me=bpy.data.meshes.new('m'); me.from_pydata([tuple(map(float,q)) for q in v],[],f); me.validate(); me.update()
    if sm: me.shade_smooth()
    me.materials.append(m); return link(bpy.data.objects.new('m',me),p)
def gridfaces(n,k,closed=True):
    F=[]
    for i in range(n-1):
        for j in range(k if closed else k-1): a=i*k+j; b=i*k+(j+1)%k; F.append((a,b,b+k,a+k))
    return F
def spine(pts,n,dens=None):
    p=np.array(pts,float); d=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))]; cs=CubicSpline(d,p); s=np.linspace(0,d[-1],n)
    if dens is not None: g=np.linspace(0,d[-1],6000); w=np.cumsum(dens(g,d[-1])); w=(w-w[0])/(w[-1]-w[0]); s=np.interp(np.linspace(0,1,n),w,g)
    q=cs(s); t=cs(s,1); t/=np.linalg.norm(t,axis=1)[:,None]; return s,q,t
def prof(keys): k=np.array(keys,float); return PchipInterpolator(k[:,0],k[:,1])
def cap(s,L,a,b,p=2.4):
    f=lambda x,r: np.where(x>=r,1,(1-(1-np.clip(x/r,0,1))**p)**(1/p)); return np.maximum(f(s,a)*f(L-s,b),1e-4)
def loft(pts,hw,up,dn,m,p=None,n=2.8,capL=(.06,.06),bol=0,cross=(),longi=(),gd=.007,gw=.007,N=190,K=112,pipe=None,off=0,nk=0,st=None):
    """soft slab along a side profile; hw,up,dn are half width and thickness keyed 0..1"""
    s,q,t=spine(pts,N,(lambda g,L:1+5*sum(np.exp(-((g-c_*L-.008)/.022)**4) for c_ in cross)+7*np.exp(-g/(capL[0]*.35))+7*np.exp(-(L-g)/(capL[1]*.35))) if cross else (lambda g,L:1+4*np.exp(-g/(capL[0]*.4))+4*np.exp(-(L-g)/(capL[1]*.4)))); L=s[-1]; u=s/L; c=cap(s,L,*capL); c2=cap(s,L,capL[0]*.55,capL[1]*.55)
    W=prof(hw)(u)*c+off*c; U=prof(up)(u)*c2+off*c2; D=prof(dn)(u)*c2+off*c2
    ph=np.linspace(0,2*np.pi,K,endpoint=False); cp,sp=np.cos(ph),np.sin(ph); y=np.sign(cp)*np.abs(cp)**(2/n); h=np.sign(sp)*np.abs(sp)**(2/2.2)
    V_=[]
    for i in range(N):
        yy=W[i]*y; hh=np.where(h>0,U[i],D[i])*h
        top=np.clip(h,0,1)**.5
        z=hh+top*bol*c[i]*(np.abs(y)**3.2-.25)
        g=0
        for cu in cross: g=np.maximum(g,np.exp(-((s[i]-cu*L-.02*(np.abs(y)**2))/gw)**2))
        if cross:
            e=[0]+[c_*L+.02*0 for c_ in cross]+[L]; k_=max(0,min(len(e)-2,int(np.searchsorted(e,s[i])-1))); f_=(s[i]-e[k_])/(e[k_+1]-e[k_]); z=z+top*.0075*(4*np.clip(f_,0,1)*(1-np.clip(f_,0,1)))**.6*(1-np.abs(y)**4)*c[i]
        for ly in (): g=np.maximum(g,np.exp(-((np.abs(y)-ly)*W[i]/gw)**2))
        z=z-gd*g*top*(c[i]>.6)
        nx,nz=-t[i,1],t[i,0]
        for j in range(K): V_.append((q[i,0]+nx*z[j],yy[j],q[i,1]+nz*z[j]))
    F=gridfaces(N,K); F.append(tuple(range(K))[::-1]); F.append(tuple((N-1)*K+j for j in range(K)))
    o=mesh(V_,F,m,p)
    A_=np.array(V_).reshape(N,K,3); per=np.concatenate([np.zeros((N,1)),np.cumsum(np.linalg.norm(np.diff(np.concatenate([A_,A_[:,:1]],1),axis=1),axis=2),1)],1); per-=per[:,[K//4]]
    uv=o.data.uv_layers.new(name='uv')
    for po in o.data.polygons:
        ls=list(po.loop_indices); vs=[o.data.loops[l].vertex_index for l in ls]; jj=[v%K for v in vs]; wrap=max(jj)-min(jj)>K//2 and len(vs)==4
        for l,v,j in zip(ls,vs,jj): uv.data[l].uv=(s[v//K],per[v//K, K if wrap and j==0 else j])
    if st:
        for cu in cross:
            for dd in (-.0105,.0105): stitch(A_,s,cu*L+dd,K,W/ (np.maximum(W,1e-3)),st,p,cur=.02)
    if pipe:
        P=[]
        a=int(K*pipe[1]); b=(K//2-a)%K
        A=[V_[i*K+a] for i in range(1,N-1,2)]; B=[V_[i*K+b] for i in range(1,N-1,2)]
        tube(A+B[::-1],pipe[0],pipe[2],p,cyc=True)
    return o
def stitch(A,s,s0,K,_,m,p,cur=.02):
    # one row of thread across the pad, following its curve
    j=np.arange(int(K*.05),int(K*.45)+1); P=[]
    Y=A[:,:,1]
    for jj in j:
        w=np.abs(Y[len(s)//2]).max(); yy=min(abs(Y[np.argmin(abs(s-s0)),jj])/max(np.abs(Y[np.argmin(abs(s-s0))]).max(),1e-4),1)
        t=s0+cur*yy**2; k=np.clip(np.searchsorted(s,t)-1,0,len(s)-2); f=(t-s[k])/(s[k+1]-s[k]); P.append(A[k,jj]*(1-f)+A[k+1,jj]*f)
    P=np.array(P); d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))]; step=.0068
    V_=[];F=[]
    for a in np.arange(.004,d[-1]-.006,step):
        q=[np.array([np.interp(x,d,P[:,c]) for c in range(3)]) for x in (a,a+.0046)]; c=(q[0]+q[1])/2; t=q[1]-q[0]; l=np.linalg.norm(t); t/=l
        up=np.array([0,0,1.]); si=np.cross(up,t); si/=np.linalg.norm(si); up=np.cross(t,si); b=len(V_); R_=5; k=8
        for x,r_,h in [(-.5,.0002,.0000),(-.38,.0006,.0003),(0,.0007,.0006),(.38,.0006,.0003),(.5,.0002,.0000)]:
            for i in range(k): an=2*math.pi*i/k; V_.append(c+t*x*l+si*r_*math.cos(an)+up*(r_*math.sin(an)+h))
        for r0 in range(R_-1):
            for i in range(k): F.append((b+r0*k+i,b+r0*k+(i+1)%k,b+(r0+1)*k+(i+1)%k,b+(r0+1)*k+i))
    mesh(V_,F,m,p)
def tube(pts,r,m,p=None,cyc=False,res=4,taper=None):
    cu=bpy.data.curves.new('t','CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=res; cu.use_fill_caps=True; sp=cu.splines.new('NURBS'); sp.points.add(len(pts)-1)
    for a,b in zip(sp.points,pts): a.co=(*map(float,b),1)
    sp.use_endpoint_u=not cyc; sp.use_cyclic_u=cyc; sp.order_u=4; sp.resolution_u=4; cu.materials.append(m)
    return link(bpy.data.objects.new('t',cu),p)
def lathe(pr,m,p=None,loc=(0,0,0),rot=(0,0,0),K=96):
    V_=[(r*math.cos(a),r*math.sin(a),z) for r,z in pr for a in np.linspace(0,2*np.pi,K,endpoint=False)]
    F=gridfaces(len(pr),K); F.append(tuple(range(K))[::-1]); F.append(tuple((len(pr)-1)*K+j for j in range(K)))
    o=mesh(V_,F,m,p); o.location=loc; o.rotation_euler=rot; angle(o); return o
def angle(o,a=.7):
    C.view_layer.objects.active=o
    for q in C.selected_objects: q.select_set(False)
    o.select_set(True); bpy.ops.object.shade_smooth_by_angle(angle=a)
def rbox(size,m,p=None,loc=(0,0,0),rot=(0,0,0),bev=.02,n=4.5,taper=1,K=96,crown=0):
    """rounded block, superellipse plan, soft top and bottom edges"""
    a,b,h=[x/2 for x in size]; ph=np.linspace(0,2*np.pi,K,endpoint=False); x=np.sign(np.cos(ph))*np.abs(np.cos(ph))**(2/n); y=np.sign(np.sin(ph))*np.abs(np.sin(ph))**(2/n)
    st=[(bev*(1-math.sin(t)),-h+bev*(1-math.cos(t))) for t in np.linspace(0,math.pi/2,8)][:]
    st=[(bev*(1-math.cos(math.pi/2*(i/7)-0) ) if 0 else bev*(1-math.sin(math.pi/2*i/7)),-h+bev*(1-math.cos(math.pi/2*i/7))) for i in range(8)]
    st+= [(i,-z) for i,z in st[::-1]]
    V_=[]
    for ins,z in st:
        k=1+(taper-1)*(z+h)/(2*h)
        for i in range(K): V_.append(((a*k-ins)*x[i],(b*k-ins)*y[i],z))
    for r in (.8,.55,.3,.05):
        for i in range(K): V_.append(((a*taper-bev)*x[i]*r,(b*taper-bev)*y[i]*r,h+crown*(1-r*r)))
    F=gridfaces(len(st)+4,K); F.append(tuple(range(K))[::-1]); F.append(tuple((len(st)+3)*K+j for j in range(K)))
    o=mesh(V_,F,m,p); o.location=loc; o.rotation_euler=rot; return o
def rod(a,b,r,m,p=None,bev=.003):
    a,b=Vector(a),Vector(b); d=(b-a).length; n_=max(1,int(d/.02))
    o=lathe([(r-bev,0),(r-bev*.3,bev*.3),(r,bev),*[(r,bev+(d-2*bev)*i/n_) for i in range(1,n_)],(r,d-bev),(r-bev*.3,d-bev*.3),(r-bev,d)],m,p,K=40); o.location=a; o.rotation_euler=(b-a).to_track_quat('Z','Y').to_euler(); return o
def disc(r,h,m,p=None,loc=(0,0,0),rot=(0,0,0),bev=.004,K=96): return lathe([(r-bev,-h/2),(r-bev*.3,-h/2+bev*.3),(r,-h/2+bev),(r,h/2-bev),(r-bev*.3,h/2-bev*.3),(r-bev,h/2)],m,p,loc,rot,K)
def emit(col,st,name='em'):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); e=nt.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value=(*lin(col),1); e.inputs[1].default_value=st; o=nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(e.outputs[0],o.inputs[0]); m['e']=1; return m
def leather(name,col,rough=.42):
    m=principled(name,lin(col),rough=rough,coat=.12,ior=1.45); nt=m.node_tree; b=nt.nodes['Principled BSDF']; b.inputs['Coat Roughness'].default_value=.3; b.inputs['Sheen Weight'].default_value=.15
    tc=nt.nodes.new('ShaderNodeTexCoord'); v=nt.nodes.new('ShaderNodeTexVoronoi'); v.inputs['Scale'].default_value=420; v.feature='SMOOTH_F1'; nt.links.new(tc.outputs['Object'],v.inputs['Vector'])
    n=nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=9; n.inputs['Detail'].default_value=4; nt.links.new(tc.outputs['Object'],n.inputs['Vector'])
    b1=nt.nodes.new('ShaderNodeBump'); b1.inputs['Strength'].default_value=.22; b1.inputs['Distance'].default_value=.0012; nt.links.new(v.outputs[0],b1.inputs['Height'])
    b2=nt.nodes.new('ShaderNodeBump'); b2.inputs['Strength'].default_value=.25; b2.inputs['Distance'].default_value=.006; nt.links.new(n.outputs[0],b2.inputs['Height']); nt.links.new(b1.outputs[0],b2.inputs['Normal']); nt.links.new(b2.outputs[0],b.inputs['Normal']); return m

def build():
    G={}
    M=dict(lea=leather('lea','#dcdcdb',.46),lea2=leather('lea2','#16309f',.4),thr=principled('thr',(1,1,1)),shell=principled('shell',lin('#dfe3ea'),rough=.18,coat=.8),dark=principled('dark',lin('#0d1330'),rough=.35,coat=.4),
      brass=principled('brass',lin('#dba651'),rough=.2,metal=1),steel=principled('steel',lin('#cdd3db'),rough=.17,metal=1),satin=principled('satin',lin('#b9c0ca'),rough=.32,metal=1),
      hose=principled('hose',lin('#dfe3ea'),rough=.45),rub=principled('rub',lin('#12183a'),rough=.55),glass=principled('glass',(.95,.98,1),rough=.02,trans=1,ior=1.45),screen=emit('#4d76ff',2.2,'screen'),led=emit('#fff6e6',0,'led'),ring=emit('#ffd9a0',5,'ring'),dot=emit('#7ea2ff',6,'dot'))
    G['M']=M
    # --- floor and backdrop
    fl=principled('floor',lin('#0a1036'),rough=.2,coat=.6); nt=fl.node_tree; b=nt.nodes['Principled BSDF']; n=nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=2.2; n.inputs['Detail'].default_value=6; mr=nt.nodes.new('ShaderNodeMapRange'); mr.inputs[3].default_value=.13; mr.inputs[4].default_value=.3; tc=nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(tc.outputs['Object'],n.inputs['Vector']); nt.links.new(n.outputs[0],mr.inputs[0]); nt.links.new(mr.outputs[0],b.inputs['Roughness'])
    mesh([(-14,-14,0),(14,-14,0),(14,14,0),(-14,14,0)],[(0,1,2,3)],fl)
    K=128; H=[(9,0),(9,7),(8,9.5),(5,11),(.01,11.5)]; V_=[(r*math.cos(a),r*math.sin(a),z) for r,z in H for a in np.linspace(0,2*np.pi,K,endpoint=False)]
    mesh(V_,gridfaces(len(H),K),principled('wall',lin('#1a2a78'),rough=.95))
    # halo behind the chair
    bpy.ops.mesh.primitive_torus_add(major_radius=1.42,minor_radius=.011,major_segments=256,minor_segments=16); h=C.object; h.data.materials.append(M['ring']); h.data.shade_smooth(); G['halo']=h
    bpy.ops.mesh.primitive_torus_add(major_radius=1.42,minor_radius=.03,major_segments=256,minor_segments=24); h2=C.object; h2.data.materials.append(M['brass']); h2.data.shade_smooth(); h2.parent=h; h2.location=(0,0,-.03)
    # --- base
    rbox((1.02,.52,.05),M['shell'],loc=(.02,0,.03),bev=.022,n=3.4); rbox((1.06,.56,.014),M['rub'],loc=(.02,0,.009),bev=.005,n=3.4)
    tube([(.02+.5*math.copysign(abs(math.cos(a))**(2/3.4),math.cos(a)),.25*math.copysign(abs(math.sin(a))**(2/3.4),math.sin(a)),.046) for a in np.linspace(0,2*np.pi,72,endpoint=False)],.0035,M['brass'],cyc=True)
    lift=empty(); G['lift']=lift
    # swept lift arm: from the base rear up to under the seat
    G['arm']=loft([(-.34,.05),(-.33,.16),(-.2,.27),(0,.34),(.13,.42)],[(0,.17),(.4,.135),(1,.13)],[(0,.10),(.4,.075),(1,.07)],[(0,.10),(.4,.075),(1,.07)],M['shell'],None,n=4,capL=(.04,.05),N=80)
    G['arm2']=loft([(-.34,.05),(-.33,.16),(-.2,.27),(0,.34),(.13,.42)],[(0,.174),(1,.134)],[(0,.03),(1,.022)],[(0,.03),(1,.022)],M['brass'],None,n=5,capL=(.06,.08),N=80)
    rod((-.33,-.185,.15),(-.33,.185,.15),.042,M['satin']); rod((-.33,-.192,.15),(-.33,.192,.15),.02,M['brass'])
    rbox((.46,.36,.12),M['shell'],lift,loc=(.0,0,.44),bev=.045,n=3.6,taper=1.12); rbox((.5,.4,.018),M['dark'],lift,loc=(0,0,.5),bev=.007,n=3.6)
    # foot control
    f=empty((.72,-.62,0),rot=(0,0,R(24))); lathe([(.105,.0),(.11,.006),(.108,.022),(.085,.034),(.02,.04)],M['shell'],f); lathe([(.05,.036),(.052,.044),(.045,.052),(.01,.055)],M['brass'],f); tube([(-.1,.02,.012),(-.25,.06,.01),(-.38,.22,.01),(-.5,.42,.012)],.006,M['rub'],f)
    # --- seat and leg rest (one sweep)
    tilt=empty((-.2,0,.55),lift); G['tilt']=tilt
    S=[(-.1,.035),(.06,.0),(.24,-.004),(.42,.03),(.56,-.02),(.74,-.13),(.93,-.235),(1.04,-.262)]
    hw=[(0,.262),(.25,.272),(.5,.25),(.75,.215),(1,.19)]
    loft(S,hw,[(0,.055),(.3,.05),(1,.034)],[(0,.03),(1,.022)],M['lea'],tilt,bol=.017,cross=(.27,.5,.68,.83),longi=(.6,),pipe=(.0034,.03,M['lea2']),st=M['thr'])
    loft([(x,z-.043) for x,z in S],[(k,v-.012) for k,v in hw],[(0,.03),(1,.02)],[(0,.055),(.35,.06),(.6,.036),(1,.024)],M['shell'],tilt,n=3.2,N=120)
    loft([(x,z-.03) for x,z in S],[(k,v+.003) for k,v in hw],[(0,.006),(1,.006)],[(0,.006),(1,.006)],M['brass'],tilt,n=3.4,N=120)
    # --- back rest, laid flat along -x in its own frame
    back=empty((-.02,0,.02),tilt); G['back']=back
    B=[(.02,.0),(-.12,.018),(-.27,.034),(-.44,.02),(-.6,.0),(-.76,.004)]
    bw=[(0,.25),(.2,.262),(.5,.288),(.72,.27),(.9,.2),(1,.15)]
    loft(B[::-1],[(1-k,v) for k,v in bw[::-1]],[(0,.036),(.5,.05),(1,.055)],[(0,.024),(1,.03)],M['lea'],back,bol=.024,cross=(.2,.42,.64,.84),longi=(.56,),pipe=(.0034,.03,M['lea2']),st=M['thr'],capL=(.07,.05))
    B2=[(x,z-.045) for x,z in B[::-1]]
    loft(B2,[(1-k,v-.01) for k,v in bw[::-1]],[(0,.03),(1,.03)],[(0,.034),(.5,.05),(1,.062)],M['shell'],back,n=2.8,N=120,capL=(.08,.05))
    loft([(x,z-.032) for x,z in B[::-1]],[(1-k,v+.003) for k,v in bw[::-1]],[(0,.006),(1,.006)],[(0,.006),(1,.006)],M['brass'],back,n=2.8,N=120,capL=(.07,.05))
    for sy in (-1,1): disc(.062,.03,M['shell'],tilt,(-.02,sy*.272,-.02),(R(90),0,0),.01); disc(.04,.038,M['brass'],tilt,(-.02,sy*.272,-.02),(R(90),0,0),.004); disc(.026,.044,M['shell'],tilt,(-.02,sy*.272,-.02),(R(90),0,0),.006)
    # head rest
    head=empty((-.768,0,.006),back); G['head']=head
    for sy in (-.035,.035): rod((.12,sy,-.03),(-.12,sy,-.028),.007,M['steel'],head)
    rbox((.1,.13,.036),M['shell'],head,loc=(-.09,0,-.036),bev=.014)
    loft([(-.235,.028),(-.17,.01),(-.1,.004),(-.03,.014),(.018,.034)],[(0,.118),(.5,.142),(1,.12)],[(0,.036),(.5,.034),(1,.036)],[(0,.02),(1,.02)],M['lea'],head,bol=.03,cross=(.5,),longi=(.55,),pipe=(.0032,.03,M['lea2']),st=M['thr'],capL=(.05,.05),N=160)
    loft([(-.225,.012),(-.17,-.006),(-.1,-.012),(-.03,-.002),(.01,.016)],[(0,.105),(.5,.13),(1,.108)],[(0,.02),(1,.02)],[(0,.018),(1,.018)],M['shell'],head,N=80,capL=(.05,.05))
    # arm rests, on the seat
    for sy in (-1,1):
        a=empty((.0,sy*.0,0),tilt); a2=empty((0,sy*.335,0),tilt)
        tube([(.02,sy*.24,-.05),(.02,sy*.31,-.03),(.02,sy*.335,.06),(.03,sy*.335,.17),(.08,sy*.335,.205),(.2,sy*.335,.21)],.014,M['satin'],a)
        loft([(-.1,.225),(.02,.226),(.16,.23),(.27,.222)],[(0,.03),(.5,.036),(1,.03)],[(0,.02),(1,.02)],[(0,.013),(1,.013)],M['lea'],a2,N=90,K=72,capL=(.04,.04),pipe=(.0028,.03,M['lea2']))
    # --- side unit with glass bowl
    un=empty((-.02,.64,0)); G['unit']=un
    loft([(0,.0),(0,.3),(.0,.62),(0,.86)],[(0,.15),(.4,.125),(1,.15)],[(0,.19),(.4,.15),(1,.2)],[(0,.19),(.4,.15),(1,.2)],M['shell'],un,n=3.2,capL=(.02,.07),N=120)
    loft([(0,.40),(0,.415)],[(0,.1295),(1,.1295)],[(0,.155),(1,.155)],[(0,.155),(1,.155)],M['brass'],un,n=3.2,capL=(.003,.003),N=12)
    for zz,wa,da_ in ((.12,.1435,.1805),(.70,.1385,.1785)): loft([(0,zz),(0,zz+.0035)],[(0,wa),(1,wa)],[(0,da_),(1,da_)],[(0,da_),(1,da_)],M['dark'],un,n=3.2,capL=(.0004,.0004),N=8)
    lathe([(.03,0),(.05,.004),(.095,.022),(.118,.052),(.121,.056),(.117,.054),(.092,.027),(.048,.01),(.012,.007)],M['glass'],un,(.06,-.02,.865)); disc(.02,.012,M['brass'],un,(.06,-.02,.872))
    tube([(-.07,-.02,.84),(-.07,-.02,1.0),(-.06,-.02,1.05),(-.01,-.02,1.055),(.02,-.02,1.03)],.0075,M['brass'],un)
    lathe([(.026,0),(.03,.004),(.034,.07),(.032,.09),(.0335,.09),(.0355,.07),(.0315,.001),(.02,-.002)],M['glass'],un,(-.1,.08,.862))
    # --- post, arm and lamp
    px,py=-.16,.70; rod((px,py,.8),(px,py,1.98),.024,M['satin']); disc(.036,.05,M['shell'],None,(px,py,.9),bev=.01); disc(.034,.06,M['brass'],None,(px,py,1.95),bev=.006)
    la=empty((px,py,1.95)); G['la']=la; L1=.62
    loft([(0,0),(L1*.5,.02),(L1,.0)],[(0,.026),(1,.02)],[(0,.026),(1,.02)],[(0,.026),(1,.02)],M['shell'],la,n=2.4,N=60,K=48,capL=(.03,.03)); disc(.03,.07,M['brass'],la,(L1,0,0),bev=.006)
    lb=empty((L1,0,0),la); G['lb']=lb; L2=.5
    loft([(0,-.0),(L2*.6,-.06),(L2,-.2)],[(0,.02),(1,.015)],[(0,.02),(1,.015)],[(0,.02),(1,.015)],M['shell'],lb,n=2.4,N=60,K=48,capL=(.03,.03))
    lm=empty((L2,0,-.2),lb); G['lamp']=lm; bpy.context.view_layer.update()
    # lamp head: looks down its own -z
    hd=empty((0,0,0)); G['hd']=hd
    disc(.022,.07,M['brass'],hd,(0,0,.075),bev=.005)
    lathe([(.02,.062),(.07,.058),(.115,.04),(.14,.012),(.146,-.012),(.142,-.024),(.132,-.028),(.128,-.02),(.05,-.016),(.01,-.016)],M['shell'],hd)
    lathe([(.128,-.0265),(.131,-.031),(.1345,-.0265),(.131,-.022),(.128,-.0265)],M['brass'],hd)
    for i in range(6):
        a=i*math.pi/3+.26; c=(.082*math.cos(a),.082*math.sin(a),-.02); lathe([(.034,-.008),(.031,-.0075),(.022,.004),(.004,.008)],M['steel'],hd,c); disc(.027,.004,M['led'],hd,(c[0],c[1],-.0275),bev=.001,K=48); lathe([(.032,-.009),(.034,-.0115),(.036,-.009),(.034,-.0065),(.032,-.009)],M['dark'],hd,c)
    disc(.03,.01,M['dark'],hd,(0,0,-.02)); disc(.012,.004,M['dot'],hd,(0,0,-.0262),bev=.001)
    for sy in (-1,1): tube([(-.06,sy*.13,.0),(-.075,sy*.185,-.01),(-.03,sy*.215,-.015),(.03,sy*.215,-.015),(.075,sy*.185,-.01),(.06,sy*.13,.0)],.009,M['shell'],hd)
    sp=bpy.data.lights.new('sp','SPOT'); sp.energy=0; sp.color=lin('#fff1dc'); sp.spot_size=R(44); sp.spot_blend=.65; sp.shadow_soft_size=.09; so=link(bpy.data.objects.new('sp',sp),hd); so.location=(0,0,-.05); G['spot']=sp
    # --- delivery table
    da=empty((.12,.70,.0)); G['da']=da
    rod((0,0,.62),(0,0,.86),.022,M['satin'],da); disc(.034,.05,M['brass'],da,(0,0,.86),bev=.005)
    loft([(0,.86),(.24,.9),(.46,.93)],[(0,.03),(1,.024)],[(0,.03),(1,.022)],[(0,.03),(1,.022)],M['shell'],da,n=2.6,N=60,K=48,capL=(.03,.03))
    tb=empty((.46,0,.95),da); G['tb']=tb; disc(.032,.07,M['brass'],tb,(0,0,-.01),bev=.005)
    t=empty((.12,0,.05),tb); G['table']=t
    rbox((.36,.52,.05),M['shell'],t,bev=.022,n=5); rbox((.27,.36,.008),M['steel'],t,loc=(.03,.03,.029),bev=.0035,n=6); rbox((.25,.34,.006),M['satin'],t,loc=(.03,.03,.0305),bev=.002,n=6)
    # instruments on the tray
    for i in range(4):
        y=.03-.09+i*.058; ang=R(2-i*1.2); q=empty((.03,y,.041),t,(0,0,ang)); rod((-.085,0,0),(.05,0,0),.0042,M['steel'] if i%2 else M['brass'],q,.001)
        if i==0: rod((.05,0,0),(.085,0,.002),.0014,M['steel'],q,.0003); disc(.0125,.002,M['steel'],q,(.098,0,.006),(0,R(-18),0),.0006,48)
        else: tube([(.05,0,0),(.072,0,0),(.09,.0,.006*(1 if i%2 else .4)),(.097,.004*i,.013)],.0013,M['steel'],q)
    rbox((.05,.2,.012),M['dark'],t,loc=(-.145,.12,.027),bev=.004); rbox((.036,.12,.003),M['screen'],t,loc=(-.145,.145,.0335),bev=.001,n=8)
    for i in range(3): disc(.0045,.003,M['dot'],t,(-.145,.035+i*.017,.0335),bev=.0008,K=24)
    # handpieces standing in the front rack
    rbox((.06,.46,.03),M['shell'],t,loc=(-.21,0,.0),bev=.012,n=5)
    G['hp']=[]
    for i in range(5):
        y=-.17+i*.085; h=empty((-.215,y,.02),t,(0,R(-24),0)); G['hp'].append(h); mt=[M['steel'],M['brass'],M['steel'],M['satin'],M['shell']][i]
        lathe([(.0135,-.02),(.0165,-.016),(.0165,.0),(.013,.004)],M['dark'],h)
        L=.125
        lathe([(.0075,-.05),(.0085,-.045),(.0095,-.02),(.0088,.02),(.0096,.045),(.0082,.075),(.0066,L-.02),(.0062,L)],mt,h)
        for k in range(5): lathe([(.0093,-.001),(.0101,0),(.0093,.001)],M['dark'] if mt!=M['shell'] else M['brass'],h,(0,0,.026+k*.005),K=48)
        if i<4:
            e=empty((0,0,L),h,(0,R(-18),0)); lathe([(.0062,0),(.0055,.016),(.0058,.03)],mt,e,K=48); hh=empty((0,0,.034),e,(0,R(82),0)); lathe([(.006,-.009),(.0072,-.0075),(.0072,.006),(.005,.0085)],mt,hh,K=48); rod((0,0,-.022),(0,0,-.008),.0009,M['steel'],hh,.0002)
        else: tube([(0,0,L-.004),(-.004,0,L+.025),(-.022,0,L+.04)],.0028,M['steel'],h)
        # hose falls and loops back under the table
        tube([(-.215+.02,y,-.03),(-.2,y,-.1),(-.235,y,-.24-.012*i),(-.16,y,-.36-.02*i),(-.03,y*.8,-.3-.02*i),(.02,y*.5,-.12),(.03,y*.4,-.03)],.0052,M['hose'],t)
    tube([(.14,-.262,.0),(.1,-.3,.005),(0,-.31,.008),(-.08,-.3,.005),(-.12,-.262,.0)],.0085,M['satin'],t)
    # --- stool
    st=empty((-1.3,.55,0),rot=(0,0,R(30))); G['stool']=st
    lathe([(.17,-.03)]+[(.176+.024*math.cos(q),.0+.03*math.sin(q)) for q in np.linspace(-1.5,1.45,16)]+[(.17-.16*i/12,.031+.007*math.sin(math.pi/2*i/12)) for i in range(1,13)],M['lea'],st,(0,0,.52),K=160); tube([(.2*math.cos(q),.2*math.sin(q),.522) for q in np.linspace(0,2*np.pi,48,endpoint=False)],.0032,M['lea2'],st,cyc=True); lathe([(.15,0),(.165,.004),(.165,.014),(.15,.018)],M['brass'],st,(0,0,.478)); rod((0,0,.12),(0,0,.48),.02,M['steel'],st); rod((0,0,.1),(0,0,.3),.03,M['shell'],st)
    for i in range(5):
        a=i*2*math.pi/5; tube([(0,0,.115),(.12*math.cos(a),.12*math.sin(a),.105),(.26*math.cos(a),.26*math.sin(a),.07)],.014,M['shell'],st); disc(.027,.024,M['rub'],st,(.26*math.cos(a),.26*math.sin(a),.03),(R(90),0,a),.006,48)
    return G
def key(p,pts):
    """smooth keyed value: pts = [(p,value or tuple)]"""
    k=np.array([a for a,_ in pts],float); v=np.array([np.atleast_1d(b) for _,b in pts],float); f=PchipInterpolator(k,v); r=f(min(max(p,k[0]),k[-1])); return r if len(r)>1 else float(r[0])
