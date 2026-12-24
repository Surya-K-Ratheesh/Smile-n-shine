import film; from film import *
G['stool'].location=(-1.5,.5,0)
def shot(name,w,h,p,loc,tg,lens,fst,spp=28,foc=None):
    s.render.resolution_x,s.render.resolution_y=w,h; s.cycles.samples=spp; pose(p); CAM.location=loc; d=Vector(tg)-Vector(loc); CAM.rotation_quaternion=d.to_track_quat('-Z','Y'); CAM.data.lens=lens; CAM.data.dof.aperture_fstop=fst; CAM.data.dof.focus_distance=(Vector(foc or tg)-Vector(loc)).length; render(f'st/{name}.png')
sel=os.environ.get('S','tray,trayp,seat,seatp').split(',')
if 'tray' in sel: shot('tray',1920,1080,.64,(-.34,-.95,1.26),(.10,.02,1.205),40,2.4)
if 'trayp' in sel: shot('tray-p',900,1080,.64,(-.42,-1.05,1.34),(.2,-.1,1.12),50,2.4)
if 'seat' in sel:
    pp=film.pose
    def pose(p): pp(p); G['halo'].location=(1.0,1.5,1.3); G['halo'].rotation_euler=(R(90),0,R(-24))
    G['stool'].location=(9,9,0)
    shot('seat',int(os.environ.get('SW',1920)),int(os.environ.get('SW',1920))*9//16,.02,(-2.5,-2.9,1.45),(-.96,.57,1.17),35,5.6,foc=(-.3,0,.9))
    pose=pp
if 'seatp' in sel: shot('seat-p',900,1080,.02,(-2.4,-3.1,1.4),(-.15,0,1.12),36,5.6,foc=(-.3,0,.9))
