from chair import *
import json
W,H=[int(v) for v in os.environ.get('SIZE','1600x900').split('x')]; PORT=H>W
s=reset(W,H,int(os.environ.get('SPP','40'))); s.cycles.adaptive_threshold=.05; s.cycles.use_light_tree=True; s.cycles.denoising_prefilter='FAST'; s.cycles.max_bounces=5; s.cycles.transmission_bounces=6; s.cycles.glossy_bounces=4; s.cycles.diffuse_bounces=3
world('#5a6cc0',.07); G=build(); M=G['M']
# studio lights
def ar(*a,**k): return area(*a,**k)
KEY=ar((2.2,-2.8,3.2),(-.1,0,.7),1.3,98,'#fff0e2'); RIM=ar((-2.6,1.7,2.3),(-.2,0,.8),.6,150,'#a9bdff',2.2); RIM2=ar((1.9,2.4,1.6),(.1,0,.7),.4,70,'#ffcf96',1.8); FILL=ar((-1.2,-3.6,1.3),(0,0,.7),2.4,9,'#8aa2ff'); TOP=ar((0,0,3.7),(0,0,0),1.1,42,'#dfe7ff')
WL=ar((-2.4,5.2,.3),(-3.4,8.6,2.4),2.5,300,'#4a67e0'); WL2=ar((-6,1.0,.3),(-8.6,.5,2.6),2.5,190,'#4a67e0')
CAM=cam((3,-3,1.3),(0,0,.8),45); CAM.data.sensor_width=36
HEAD=Vector((-1.02,0,.80))
def pose(p):
    up=key(p,[(0,64),(.12,63),(.42,11),(1,9)]); G['back'].rotation_euler=(0,R(up),0)
    G['head'].rotation_euler=(0,R(key(p,[(0,-10),(.42,4),(1,4)])),0)
    G['tilt'].rotation_euler=(0,R(key(p,[(0,0),(.12,0),(.45,-9),(1,-9)])),0)
    G['lift'].location=(0,0,key(p,[(0,0),(.15,0),(.45,.06),(1,.06)]))
    G['da'].rotation_euler=(0,0,R(key(p,[(0,12),(.35,8),(.6,-62),(.74,-62),(.9,0),(1,0)]))); G['tb'].rotation_euler=(0,0,R(key(p,[(0,-14),(.35,-10),(.6,152),(.74,152),(.9,60),(1,60)])))
    G['la'].rotation_euler=(0,0,R(key(p,[(0,-96),(.2,-100),(.5,-118),(1,-124)]))); G['lb'].rotation_euler=(0,0,R(key(p,[(0,-14),(.2,-16),(.5,-20),(1,-26)])))
    C.view_layer.update(); lp=G['lamp'].matrix_world.translation.copy(); G['hd'].location=lp-Vector((0,0,.09))
    tgt=Vector(key(p,[(0,(-.35,-.05,.9)),(.3,(-.7,0,.8)),(.5,tuple(HEAD)),(1,tuple(HEAD))])); G['hd'].rotation_euler=(G['hd'].location-tgt).to_track_quat('Z','Y').to_euler()
    on=key(p,[(0,.10),(.3,.16),(.44,1),(.78,1),(.9,1.2),(1,9)]); M['led'].node_tree.nodes['Emission'].inputs[1].default_value=14*on
    G['spot'].energy=key(p,[(0,7),(.3,10),(.44,70),(.8,70),(1,160)])
    C.view_layer.update()
    a=G['hd'].matrix_world.translation
    if not PORT:
        loc=key(p,[(0,(2.95,-3.25,1.28)),(.2,(1.75,-3.7,1.16)),(.42,(-.2,-3.15,1.22)),(.56,(-.5,-1.6,1.42)),(.70,(-.40,-1.02,1.40)),(.82,(-1.25,-.75,1.05)),(.92,(-1.10,-.05,.98)),(1,(-1.0,0,1.02))])
        tg=key(p,[(0,(-.86,-.80,.93)),(.2,(-.86,-.36,.88)),(.42,(-.62,0,.82)),(.56,(.16,-.13,1.0)),(.70,(.30,-.27,1.07)),(.82,(a.x-.1,a.y+.05,a.z-.1)),(.92,(a.x,a.y,a.z)),(1,(a.x,a.y,a.z))])
        ln=key(p,[(0,36),(.2,38),(.42,38),(.56,44),(.70,52),(.82,30),(.92,30),(1,60)])
    else:
        loc=key(p,[(0,(3.0,-3.35,1.3)),(.2,(1.7,-3.9,1.25)),(.42,(-.35,-3.7,1.3)),(.56,(-.5,-2.0,1.5)),(.70,(-.4,-1.2,1.46)),(.82,(-1.25,-.8,1.05)),(.92,(-1.10,-.05,.98)),(1,(-1.0,0,1.02))])
        tg=key(p,[(0,(-.12,.02,2.0)),(.2,(-.2,0,1.86)),(.42,(-.4,0,1.55)),(.56,(-.1,.04,1.3)),(.70,(.12,-.16,1.18)),(.82,(a.x-.05,a.y+.03,a.z-.06)),(.92,(a.x,a.y,a.z)),(1,(a.x,a.y,a.z))])
        ln=key(p,[(0,34),(.2,34),(.42,32),(.56,34),(.70,40),(.82,26),(.92,28),(1,60)])
        CAM.data.shift_y=key(p,[(0,0),(.70,0),(.80,.11),(.92,.11),(1,0)])
    CAM.location=loc; d=Vector(tg)-Vector(loc); up=Vector((0,0,1)); q=d.to_track_quat('-Z','Y')
    if p>.8:  # looking straight up: roll so the lamp arm stays steady
        q=CAM.rotation_quaternion_last.slerp(q,1) if False else q
    CAM.rotation_mode='QUATERNION'; CAM.rotation_quaternion=q; CAM.data.lens=ln
    CAM.data.dof.use_dof=True; CAM.data.dof.aperture_fstop=key(p,[(0,5.6),(.42,4),(.6,2.4),(.75,2.4),(1,5.6)]); CAM.data.dof.focus_distance=key(p,[(0,(Vector((-.2,0,.8))-Vector(loc)).length),(1,(Vector((-.2,0,.8))-Vector(loc)).length)]) if p<.46 else (Vector(tg)-Vector(loc)).length
    # halo stands behind the chair as seen from the opening camera
    G['halo'].location=(-1.05,1.15,1.38) if not PORT else (-.95,1.25,1.45); G['halo'].rotation_euler=(R(90),0,R(42)); M['ring'].node_tree.nodes['Emission'].inputs[1].default_value=key(p,[(0,7),(.5,5),(.8,2),(1,1)])
if __name__=='__main__':
    N=int(os.environ.get('N','120')); OUT=os.environ['OUT']; fr=os.environ.get('F'); fr=[int(v) for v in fr.split(',')] if fr else range(int(os.environ.get('A','0')),N,int(os.environ.get('STEP','1')))
    for i in fr:
        f=f'{OUT}/{i:03d}.png'
        if os.path.exists(f) and not os.environ.get('F'): continue
        pose(i/(N-1)); render(f)
