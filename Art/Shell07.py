"""Build the Shellback grazer, its four clips and shared game material slots.
Blender 5.3 in background mode. Use --no-render for export only or --quick for the studio draft.
Coordinates are in cm and positive X is forward. FBX frame 1 and final frame match.
"""
from math import sqrt, atan2, radians, asin
from mathutils import Matrix as M, Quaternion as Q
from random import Random
from pathlib import Path
from math import pi, sin, cos
import sys
import bpy
from mathutils import Vector as V

HERE = Path(__file__).resolve().parent
OUTPUT = HERE / 'Real'
OUTPUT.mkdir(exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.unit_settings.system = 'METRIC'
scene.unit_settings.scale_length = .01
scene.unit_settings.length_unit = 'CENTIMETERS'
bpy.context.preferences.filepaths.save_version = 0
COLORS = dict(ReedHide='4B6454', ReedBelly='B29F77', ReedSaddle='293D35', ReedCopper='B96940',
              ReedScale='75806A', ReedHorn='53483B', ReedEye='C98B33', ReedBlack='111917', ReedIvory='DAC69A')
def rgb(code):
    def linear(x):
        return x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4
    return tuple(linear(int(code[i:i+2],16)/255) for i in (0,2,4))


def material(name, code):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    m.diffuse_color = (*rgb(code), 1)
    p = m.node_tree.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value = m.diffuse_color
    p.inputs['Roughness'].default_value = .21 if name in ('ReedBlack','ReedEye') else .56
    if name == 'ReedEye':
        p.inputs['Emission Color'].default_value = m.diffuse_color
        p.inputs['Emission Strength'].default_value = .04
    return m


materials = {key: material(key, code) for key, code in COLORS.items()}
X, Y, Z = V((1,0,0)), V((0,1,0)), V((0,0,1))


def spline(points, steps):
    """Interpolate a row of (x, y, z, radius1, radius2) control sections."""
    ext = [points[0]] + list(points) + [points[-1]]
    result = []
    for a,b,c,d in zip(ext,ext[1:],ext[2:],ext[3:]):
        for j in range(steps):
            t = j / steps
            row = tuple(.5*(2*q+(r-p)*t+(2*p-5*q+4*r-s)*t*t+(3*q-p-3*r+s)*t**3)
                        for p,q,r,s in zip(a,b,c,d))
            result.append(row)
    return result+[points[-1]]


class Surface:
    """Join smooth closed volumes into one material-indexed mesh."""
    def __init__(self, base):
        self.base = base
        self.vertices, self.faces, self.paint, self.corners = [],[],[],[]

    def strip(self, profile, paint, axes=(Y,Z), n=16):
        start = len(self.vertices)
        u,v = axes or (X,Y)
        for i, row in enumerate(profile):
            if axes is None:
                # Sweep leg sections normal to the local center line. Blend
                # toward horizontal sections around the flexion extrema.
                a,b=profile[max(0,i-2)],profile[min(len(profile)-1,i+2)]
                tilt=.68*atan2(b[0]-a[0],max(.1,b[2]-a[2]))
                u,v=V((cos(tilt),0,-sin(tilt))),Y
            center = V(row[:3])
            for j in range(n):
                a = 2*pi*j/n
                self.vertices.append(center + u*max(.025,row[3])*cos(a) + v*max(.025,row[4])*sin(a))
        end = len(profile)-1
        def label(t,a):
            return paint(t,a) if callable(paint) else paint
        def ix(i,j):
            return start + i*n + j%n
        for i in range(end):
            for j in range(n):
                self.faces.append((ix(i,j),ix(i,j+1),ix(i+1,j+1),ix(i+1,j)))
                self.paint.append(label((i+.5)/end, 2*pi*(j+.5)/n))
                self.corners.extend(((j/n,i/end),((j+1)/n,i/end),((j+1)/n,(i+1)/end),(j/n,(i+1)/end)))
        for i, order in ((0, range(n-1,-1,-1)), (end, range(n))):
            self.faces.append(tuple(ix(i,j) for j in order))
            self.paint.append(label(i/end,0))
            self.corners.extend((.5+.5*cos(2*pi*j/n), .5+.5*sin(2*pi*j/n)) for j in order)

    def loft(self, points, paint, axes=(Y,Z), n=16, steps=3):
        self.strip(spline(points, steps), paint, axes, n)

    def oval(self, center, radii, paint, normal=Z, n=12, rings=7):
        w = V(normal).normalized()
        v = w.cross(X if abs(w.x)<.9 else Y).normalized()
        u = v.cross(w)
        profile = []
        for i in range(rings+1):
            a = pi*(i/rings - .5)*.98
            profile.append((*(V(center) + w*radii[2]*sin(a)), radii[0]*cos(a), radii[1]*cos(a)))
        self.strip(profile, paint, (u,v), n)

    def finish(self,name):
        mesh = bpy.data.meshes.new(name)
        mesh.from_pydata(self.vertices,[],self.faces)
        assert not mesh.validate(), 'Geometry needs repair'
        mesh.update()
        slots = [self.base] + [k for k in COLORS if k != self.base and k in self.paint]
        for key in slots:
            mesh.materials.append(materials[key])
        for i, poly in enumerate(mesh.polygons):
            poly.use_smooth = True
            poly.material_index = slots.index(self.paint[i])
        uv = mesh.uv_layers.new(name='Surface')
        uv.data.foreach_set('uv', [f for pair in self.corners for f in pair])
        obj = bpy.data.objects.new(name,mesh)
        scene.collection.objects.link(obj)
        print(name, 'dimensions cm', tuple(round(s,1) for s in obj.dimensions),
              'triangles', sum(len(p.vertices)-2 for p in mesh.polygons), slots, flush=True)
        return obj




hide, light, dark, red, scale, horn, eye, black, ivory = COLORS
m = Surface(hide)
rnd = Random(266)
weights = []
def smooth(t):
    t=max(0,min(1,t))
    return t*t*(3-2*t)

def bind(rule):
    for v in m.vertices[len(weights):]:
        weights.append(rule(v) if callable(rule) else ((rule,1),))

def curve_weights(value, knots):
    if value<=knots[0][0]: return [(knots[0][1],1)]
    for (a,n),(b,k) in zip(knots,knots[1:]):
        if value<=b:
            t=smooth((value-a)/(b-a))
            if k==n: return [(n,1)]
            return [(n,1-t),(k,t)]
    return [(knots[-1][1],1)]

def back(v):
    return curve_weights(v.x,[(-103,"Tip"),(-89,"Tip"),(-73,"Tail3"),(-57,"Tail2"),
        (-41,"Tail1"),(-27,"Pelvis"),(-17,"Pelvis"),(-4,"Spine"),(7,"Spine"),
        (19,"Chest"),(23,"Chest"),(37,"Neck"),(43,"Neck"),(51,"Head")])

def pad(center,size,normal,color,n=10):
    m.oval(center,size,color,normal,n,4)


# A grazing trunk, clubbed tail and heavy shoulders, with a low muzzle.
m.loft([(-77,0,37,.8,.6),(-74,0,36,5,4),(-67,0,34.2,7.8,5.7),(-61,0,36,6,5),
        (-55,0,39,4,4),(-48,0,42,6,6),(-39,0,44,13,13),(-29,0,43,19.5,17),
        (-13,0,42,22,20.5),(4,0,41,23.5,22),(18,0,42,22,21),(28,0,45,18,19),
        (37,0,47,14,14),(48,0,46,11,11),(55,0,45,2,3)],
       lambda t,a: horn if t<.27 else light if sin(a)<-.54 else dark if sin(a)>.45 else hide,n=22,steps=2)
# Interlocking keratin plates cap the club at the end of the tail.
for j in range(4):
    pad((-69+j*4.1,0,39.6+j*.58),(3.8,3.7,1.36),(-.11,0,1),red if j==1 else horn,8)
for side in (-1,1):
    pad((-67,side*6.35,34.9),(5.5,3.41,1.8),(0,side,.1),scale,8)
# Each transverse scute is a solid riding over its neighbor at the rim.
# A varying superellipse profile forms a high broad shell and shelf lip.
for i,(x,w,h,z) in enumerate([(-41,14,11,48),(-33,21,18,48),(-23,25,25,48),
        (-12,27,30,48),(0,28,33,48),(12,26.7,32,48),(22,24,26,48),(31,20,20,48),(38,15,12,48)]):
    def plate(s,y,r):
        return (x+s,0,z+y,r*w,r*h)
    def shellpaint(t,a):
        apex=sin(a)
        if t<.16 or apex<-.19: return dark
        if t<.29: return light if apex>.32 else horn
        if apex<.16: return horn
        # A fawn band breaks up the shell contour around a dark median keel.
        seam=.56+.14*cos(i*.93)
        if abs(apex-seam)<.10: return light if i%3 else red
        if apex>.908: return horn if i in (0,1,6,7,8) else dark
        return red if apex>.3 or i%2 else scale
    begin=len(m.vertices)
    m.loft([plate(-9,2,.48),plate(-7.7,4,.88),plate(-5,5,1.025),
            plate(-1,4.8,1),plate(3,4.6,.94),plate(7,3,.8),plate(8.5,1,.45)],
           shellpaint,n=26,steps=2)
    # The rim curls under at the shoulder. Shorten the underside of each
    # plate so the legs can swing below the shell instead of through it.
    for v in m.vertices[begin:]:
        if v.z<48: v.z=48-(48-v.z)*.24
        if v.z>56: v.x+=.48*sin((v.z-56)*.31+i*.6)
    # Raised cap and plate ribs sit on the convex face of each ring.
    pad((x-4,0,z+4.6+h),(5.4,8.8,2.24),Z,horn,8)
    m.loft([(x-10,0,z+h+8,.2,.2),(x-7,0,z+h+8.6,1.41,1.24),
            (x-4.5,0,z+h+6.2,2.9,2.77),(x,0,z+h+4.4,1.9,.96),
            (x+2,0,z+h+2,.16,.2)],lambda t,a: light if t<.39 else horn,n=7,steps=2)
    for side in (-1,1):
        pad((x-4,side*w*.92,z+5+h*.448),(4.3,5.91,1.5),(0,side,.38),light,8)
        pad((x-4,side*w*.93,z+5+h*.46),(2.6,3.62,1.9),(0,side,.38),red,7)
        # Twin eye spots and engraved scales give each scute a visible edge.
        pad((x-4,side*w*.934,z+5+h*.46),(1.67,2.13,2.12),(0,side,.38),dark,7)
        pad((x-3.8,side*w*.943,z+5+h*.462),(.73,.88,2.06),(0,side,.38),ivory,6)
        pad((x-3.9,side*w*.63,z+5+h*.792),(2.27,3.9,1.49),(0,side*.69,.83),scale if i%3 else horn,7)
        pad((x-3,side*w*1.007,z+5),(3.54,4.81,1.42),(0,side,0),scale,8)
bind(back)

# Low brow and a soft, blunt snout. A split lower lip moves with the jaw.
m.loft([(38,0,48,2,.6),(44,0,50,11,11),(50,0,50,14.8,14.4),(56,0,48,15.7,13.4),
        (62,0,44,14.2,11.3),(67,0,41,12.1,9.3),(73,0,38.8,10.7,6.3),
        (76,0,37.1,4.7,3.8),(77,0,36,.4,.2)],
       lambda t,a: dark if sin(a)<-.42 else horn if t>.71 else scale if t>.35 else hide,n=22,steps=2)
m.loft([(50,0,57,3,1),(57,0,58,9.61,4.8),(61,0,54,8.6,4.7),(66,0,48,5.5,3.1),
        (71,0,44.6,1.65,.75)],lambda t,a: dark if t>.62 else red,n=14,steps=2)
m.loft([(64,0,37.4,2,1),(70,0,36.8,11.6,4.5),(75,0,36,11,4.5),
        (78,0,35,7,3.1),(79,0,35,2,1)],dark,n=16,steps=2)
for s in (-1,1):
    def at(x,y,z):
        return (x,y*s,z)
    pad(at(74.7,6.41,39.1),(2.62,1.52,1.16),(.3,s*.24,1),horn,8)
    pad(at(75,6.62,39.85),(1.9,.92,.72),(.3,s*.24,1),black,8)
    n=V((.45,s,.22)).normalized()
    c=V(at(60.6,13.47,48.95))
    for off,sizes,col in [(.3,(4.4,3.26,1.62),dark),(.94,(2.96,2.49,1.89),black),
                          (1.5,(2.44,1.99,1.62),eye),(2.5,(1.79,.69,.96),black)]:
        pad(c+n*off,sizes,n,col,10)
    pad(c+n*3.16+Z*.62+X*.26,(.38,.33,.31),n,ivory,6)
    m.loft([(*at(53,13.6,54.8),2.5,1.53),(*at(57,15.2,53.7),2.74,1.85),
            (*at(62,14.25,52),1.89,1.25),(*at(65,11.85,49),1.21,.82)],horn,n=8,steps=2)
    # Tear duct, cheek scales, raised lip line and short tactile papillae.
    pad(at(62.9,14.4,47.7),(1.48,1.02,.81),(.56,s,.09),red,8)
    for j in range(4):
        pad(at(53+j*2.4,15.18-j*.26,44.3-.9*j),(2.61,1.76,.87),
            (0,s,.06),light if j%2 else scale,8)
    for j in range(3):
        pad(at(71.3+j*1.56,11.09-j*.32,36.5+.63*(j%2)),(.63,.55,.51),(.21,s,0),black,6)
    m.loft([(*at(59,11.4,39.5),1.36,1.7),(*at(63,12.8,38.1),1.01,1.02),
            (*at(68,10.7,36.2),.84,.72),(*at(72,10.3,34.1),.2,.25)],dark,n=7,steps=2)
    # Swept ram-like horns curve outwards and forward, with a fluted base.
    arc=[(*at(51,9,55),7.3,6.8),(*at(49,15,62),7.6,7),
         (*at(45,20.5,67),6.4,6.9),(*at(39,25,69),5.9,5.7),
         (*at(32,28.4,65),5,4.99),(*at(30,30.8,57),4.04,4.57),
         (*at(33,32,49),3.32,3.46),(*at(39,31.28,45),2.6,2.8),
         (*at(47,30.2,45.1),1.36,1.49),(*at(52,29,47),.17,.21)]
    profile=spline(arc,4)
    m.strip(profile,lambda t,a: ivory if t>.42 else light if int(t*28)%3 else horn,n=12)
    offset=len(m.vertices)-12*len(profile)
    for k,row in enumerate(profile):
        tangent=V(profile[min(k+1,len(profile)-1)][:3])-V(profile[max(k-1,0)][:3])
        v=tangent.normalized().cross(Y).normalized()
        u=v.cross(tangent.normalized())
        r=1.072 if k<24 and k%2==0 else 1
        for j in range(12):
            angle=j*2*pi/12
            m.vertices[offset+12*k+j]=V(row[:3])+r*(u*cos(angle)*row[3]+v*sin(angle)*row[4])
bind("Head")
m.loft([(48,0,40,2,2),(53,0,39.2,12,5.4),(60,0,36,13.4,5.5),
        (68,0,33,11,4.43),(75,0,32,8.81,2.7),(77,0,32,.6,.6)],
        lambda t,a: light if t<.72 else horn,n=14,steps=2)
bind("Jaw")
for s in (-1,1):
    m.loft([(37,s*21,38,.2,.3),(41,s*20,40,2,4.65),(47,s*16,43,3.2,4.38),
            (52,s*10,46,.3,.3)],lambda t,a: red if sin(a)<0 else dark,n=9,steps=2)
    bind('FanL' if s<0 else 'FanR')
# Rest skeleton. Every leg shares the same analytic solution in bind pose and
# in the four actions. Hind knees point forward, fore elbows point back.
bone = {}
def segment(name, a, b, parent=None):
    bone[name]=(V(a),V(b),parent)

segment("Root",(0,0,0),(0,0,11))
segment("Pelvis",(-25,0,43),(-12,0,46),"Root")
segment("Spine",(-12,0,46),(11,0,46),"Pelvis")
segment("Chest",(11,0,46),(27,0,49),"Spine")
segment("Neck",(27,0,49),(45,0,48),"Chest")
segment("Head",(45,0,48),(76,0,37),"Neck")
segment("Jaw",(52,0,40),(76,0,32),"Head")
segment("FanL",(49,-10,46),(38,-20,40),"Head")
segment("FanR",(49,10,46),(38,20,40),"Head")
segment("Tail1",(-31,0,47),(-50,0,42),"Pelvis")
segment("Tail2",(-50,0,42),(-66,0,36),"Tail1")
segment("Tail3",(-66,0,36),(-81,0,31),"Tail2")
segment("Tip",(-81,0,31),(-113,0,34),"Tail3")

def leg_points(shoulder,paw,fore,race=0):
    # Solve constrained three-segment legs by directing the hinge across
    # the body. The hind limbs pass outside the forearms in a fast bound.
    dx=paw.x-shoulder.x
    bend=-1 if fore else 1
    swing=min(1,max(0,(paw.z-3.15)/10))
    outward=1 if shoulder.y>0 else -1
    hx=min(12.8,max(-12.8, -dx*.32-bend*(2.9+8.5*swing)))
    hy=outward*race*(-1.15 if fore else 1.55)
    hock=paw+V((hx,hy,sqrt(14**2-hx**2-hy**2)))
    d=hock-shoulder
    dlen=d.length
    l1,l2=(19.7,21.6) if fore else (21.6,22.45)
    proj=(l1**2-l2**2+dlen**2)/(2*dlen)
    up=sqrt(max(.0,l1**2-proj**2))
    normal=V((-d.z,0,d.x)).normalized()*bend
    splay=Y-d.normalized()*Y.dot(d.normalized())
    spread=.31+race*(.49 if not fore else -.016)
    target=shoulder+d.normalized()*proj+(normal+spread*outward*splay).normalized()*up
    return [shoulder,target,hock,paw,paw+V((10,0,-1))]

limbs={}
for fore in (False,True):
    for side in (-1,1):
        name=('F' if fore else 'H')+('l' if side<0 else 'r')
        parent="Chest" if fore else "Pelvis"
        x=25 if fore else -25
        y=side*(17.1 if fore else 17.45)
        pts=leg_points(V((x,y,43)),V((x+1,y,3.15)),fore)
        nick=['Upper','Lower','Hock','Foot']
        for j,suffix in enumerate(nick):
            segment(name+suffix,pts[j],pts[j+1],parent if not j else name+nick[j-1])
        limbs[name]=(fore,side,parent,pts)
        a,b,c,d,e=pts

        def legpaint(t,ang):
            if t<.30: return dark
            if t<.48: return scale if cos(ang)<-.38 else dark
            if cos(ang)<-.56: return scale
            if t>.94: return dark
            return hide
        def span(first,last,t,w,h):
            p=first.lerp(last,t)
            return (*p,w,h)
        bulk=1.11 if fore else 1.22
        limb_section=spline([(*d,2,2.8),span(d,c,.18,3.6,2.74),span(d,c,.53,2.19,1.95),
                span(d,c,.8,2.56,2.29),(*c,4,3.2),span(c,b,.21,4.82,3.4),
                span(c,b,.45,5.1,3.7),span(c,b,.81,5.4,4.2),(*b,6.34,4.8),
                span(b,a,.26,8.1*bulk,5.61),span(b,a,.56,9.47*bulk,6.12),
                (*a,9.9*bulk,6.23),(x-.8,y*.94,48,8.7*bulk,6.31),
                (x-1.6,y*.88,54,6.25,4.31),(x-1.9,y*.79,58.1,1.12,.81)],
                2)
        m.strip(limb_section,legpaint,axes=None,n=10)
        # Deform an entire cross section as one ring to keep volume at bends.
        def limb_weights(z):
            return curve_weights(z,[(3,name+"Foot"),(7,name+"Hock"),(c.z-3,name+"Hock"),
                    (c.z+4,name+"Lower"),(b.z-3.4,name+"Lower"),(b.z+4,name+"Upper"),
                    (43,name+"Upper"),(57,parent)])
        for section in limb_section:
            weights.extend([limb_weights(section[2])]*10)
        # Bony prominences at ankle and knee.
        pad(c,(3.12,3.06,3.4),Z,dark if fore else scale,8)
        pad(b,(5.1,4.65,4.7),Z,hide,8)

        pad(b+V((0,side*4.34,0)),(3.3,3.77,1.19),(0,side,.07),scale,8)
        for i in range(3):
            pad(c.lerp(b,.22+.16*i)+V((0,side*3.35,0)),(2.48,1.52,.83),
                (.06,side,.04),horn if i%2 else light,7)
        bind(lambda v: limb_weights(v.z))
        pad(d+V((1,0,.11)),(6,5.61,3.2),Z,dark,10)
        for i in (-1,1):
            dy=y+i*2.7
            m.loft([(d.x-1,dy,3,1.35,1.53),(d.x+3,dy,3.21,3,3.16),
                    (d.x+8,dy+i*.3,2.89,2.8,2.81),(d.x+10.1,dy+i*.5,2,1.8,1.95),
                    (d.x+11,dy+i*.48,1.41,.33,.41)],
                    lambda t,a: ivory if t>.6 else horn,n=9,steps=2)
        bind(name+"Foot")

body=m.finish("Shell07")
armdata=bpy.data.armatures.new("Shell07Skeleton")
arm=bpy.data.objects.new("Armature",armdata)
scene.collection.objects.link(arm)
arm.show_in_front=False
armdata.display_type='STICK'
bpy.context.view_layer.objects.active=arm
arm.select_set(True)
bpy.ops.object.mode_set(mode='EDIT')
for name,(a,b,parent) in bone.items():
    eb=armdata.edit_bones.new(name)
    eb.head,eb.tail=a,b
    if parent: eb.parent=armdata.edit_bones[parent]
bpy.ops.object.mode_set(mode='OBJECT')
body.parent=arm
skin=body.modifiers.new(name='Skin',type='ARMATURE')
skin.object=arm
groups={name:body.vertex_groups.new(name=name) for name in bone}
assert len(weights)==len(m.vertices)
for i,row in enumerate(weights):
    for key,value in row:
        if value>.00001: groups[key].add([i],value,'REPLACE')
scene.render.fps=30
scene.frame_start=1
scene.frame_end=31

def place(origin,rotation):
    return M.Translation(origin) @ rotation.to_matrix().to_4x4() @ M.Translation(-origin)

def deform(t,clip):
    walk,run,idle,feed=[clip==s for s in ('Walk','Run','Idle','Feed')]
    pace=walk or run
    a=2*pi*t
    bob=sin(2*a-.73) if walk else sin(a-1.3) if run else 0
    reach=sin(pi*t)**2 if feed else 0
    transforms={}
    def turn(name, pitch=0, yaw=0, roll=0, offset=V((0,0,0))):
        p,_,parent=bone[name]
        rot=Q(Z,radians(yaw))@Q(Y,radians(pitch))@Q(X,radians(roll))
        transforms[name]=transforms.get(parent,M.Identity(4))@M.Translation(offset)@place(p,rot)
    turn("Root")
    # A heavy shell rolls with the loaded foreleg. The head counterbalances
    # the trunk and performs a pair of lateral nips during each grazing sweep.
    heave=.38*sin(a+.32) if idle else 0.
    toss=sin(a*2+.25)*reach
    sway=(1.14*sin(a+.9) if walk else 1.4*sin(a-.4) if run else heave)
    turn("Pelvis",pitch=(3.1*cos(a) if run else 0),yaw=.4*sway,roll=sway,
         offset=V((0,0, (1.12 if walk else 2.35)*bob-4.5*reach+heave)))
    turn("Spine",pitch=(.61*sin(a) if idle else -.73*cos(2*a) if walk else 1.35*reach),yaw=.74*sin(a))
    turn("Chest",pitch=.54*sin(a)+3*reach)
    turn("Neck",pitch=1.9*cos(a)+19*reach+1.8*toss,yaw=6*sin(a) if idle else -1.4*sin(a)+7.2*toss,roll=-.66*sway)
    turn("Head",pitch=(1.9 if run else 1.14)*sin(a)+4.6*reach+1.1*cos(a*5)*reach,yaw=5.5*sin(a+.3) if idle else -1.7*cos(a)+3.7*toss,roll=1.8*toss)
    turn("Jaw",pitch=1.3+reach*(5.7-4.4*cos(4*a))+.68*sin(a)+(1.85-1.4*cos(5*a) if idle else 0))
    for side in (-1,1):
        turn("FanL" if side<0 else "FanR",pitch=3*sin(a-.7)+1.5*sin(2*a)+12*max(0,cos(a+.94*side))**16,
             yaw=side*(3*cos(a+.21)-8*reach),roll=side*2*sin(2*a))
    for i,name in enumerate(("Tail1","Tail2","Tail3","Tip")):
        turn(name,pitch=-.7-1.7*sin(a-.56*i)+((1.2 if i==0 else 0)*reach),
             yaw=(4.6+i*2.2)*cos(a-.62*i)+(4.1*sin(a*3-.34*i) if idle else 0))
    for key,(fore,side,parent,rest) in limbs.items():
        hip=transforms[parent]@rest[0]
        foot=rest[3].copy()
        toe=0
        if pace:
            # Four-beat walk and asymmetrical gallop. Contact speed is
            # constant in world space when stride speed matches playback.
            ph=(t+((.54 if side<0 else .75)+(.40 if fore else 0) if run else
                    (.50 if side<0 else 0)+(.23 if fore else 0)))%1
            foot.y+=side*((-3.4 if fore else 6.5) if run else (-.93 if fore else 1.9))
            duty=.52 if walk else .287
            length=116 if walk else 226
            # Scapulae slide along the thorax at extension. The toe stays
            # anchored as the heel comes up just before the paw leaves.
            if fore:
                hip.x+=3.51*cos(2*pi*(ph+.046))
                hip.z+=1.16*sin(2*pi*(ph-.21))
            else:
                hip.x+=1.28*cos(2*pi*(ph+.06))
            rolloff=radians(15 if walk else 21)
            if ph<=duty:
                foot.x+=length*(.5*duty-ph)
                toe=rolloff*smooth((ph/duty-.79)/.21)
            else:
                u=(ph-duty)/(1-duty)
                # Contact and swing share the same rearward derivative at
                # both ends. Each planted paw follows a straight level track.
                foot.x+=length*(smooth(u)-.5*duty-u*(1-duty))
                height=sin(pi*u)**2
                foot.z+=(7.36 if walk else 12.42)*height
                foot.y+=side*((.24 if fore else 5.8) if run else (1.5 if fore else 5.1))*height
                toe=rolloff*(1-smooth(u/.48))+radians(24 if walk else 35)*height*cos(pi*u)
            pivot=V((10.11 if toe>0 else -3.5,0,-3.03))
            foot+=pivot-Q(Y,toe)@pivot
        pts=leg_points(hip,foot,fore,1. if run else .24 if walk else 0)
        for j,suffix in enumerate(('Upper','Lower','Hock','Foot')):
            r=rest[j+1]-rest[j]
            new=pts[j+1]-pts[j]
            rot=r.rotation_difference(new) if j<3 else Q(Y,toe)
            transforms[key+suffix]=M.Translation(pts[j]) @ rot.to_matrix().to_4x4() @ M.Translation(-rest[j])
    return transforms

def bake(clip,frames):
    action=bpy.data.actions.new('Shell07'+clip)
    action.use_fake_user=True
    arm.animation_data_create()
    arm.animation_data.action=action
    last={}
    for i in range(frames+1):
        transforms=deform(i/frames,clip)
        for name in bone:
            pb=arm.pose.bones[name]
            rest=pb.bone.matrix_local
            parent=transforms.get(bone[name][2],M.Identity(4))
            basis=rest.inverted() @ parent.inverted() @ transforms[name] @ rest
            pb.location=basis.translation
            q=basis.to_quaternion()
            if name in last and q.dot(last[name])<0: q.negate()
            last[name]=q
            pb.rotation_quaternion=q
            pb.keyframe_insert(data_path='location',frame=i+1,group=name)
            pb.keyframe_insert(data_path='rotation_quaternion',frame=i+1,group=name)
    scene.frame_end=frames+1
    scene.frame_set(1)
    fname='Shell07'+('' if clip=='Walk' else clip)+'.fbx'
    body.select_set(True)
    arm.select_set(True)
    bpy.context.view_layer.objects.active=arm
    bpy.ops.export_scene.fbx(filepath=str(OUTPUT/fname),use_selection=True,
        object_types={'MESH','ARMATURE'},axis_forward='Y',axis_up='Z',
        apply_unit_scale=True,apply_scale_options='FBX_SCALE_UNITS',
        mesh_smooth_type='FACE',bake_anim=True,add_leaf_bones=False,
        bake_anim_use_all_actions=False,bake_anim_use_nla_strips=False,bake_anim_step=1,
        bake_anim_simplify_factor=0,use_triangles=True)
    print('EXPORTED',fname,len(bone),'bones',frames+1,'frames',flush=True)
    return action

for action,frames in (('Walk',30),('Idle',90),('Run',30),('Feed',45)):
    bake(action,frames)


arm.animation_data.action=bpy.data.actions['Shell07Walk']
scene.frame_end=31
scene.frame_set(8)

def skin_detail(mat, code):
    graph = mat.node_tree
    principled = graph.nodes.get('Principled BSDF')
    principled.location = (170, 260)
    graph.nodes.get('Material Output').location = (470, 260)
    def node(node_type, x, y):
        n = graph.nodes.new('ShaderNode' + node_type)
        n.location = (x, y)
        return n
    coords = node('TexCoord', -850, 260)
    def noise(scale, y, kind='TexNoise'):
        tex = node(kind, -600, y)
        tex.inputs['Scale'].default_value = scale*120.
        graph.links.new(coords.outputs['Generated'],tex.inputs['Vector'])
        return tex
    broad = noise(.165, 450)
    broad.inputs['Detail'].default_value = 5
    broad.inputs['Roughness'].default_value = .7
    broad.inputs['Distortion'].default_value = .28
    dye = node('ValToRGB', -320, 450)
    dye.color_ramp.elements[0].position = .32
    dye.color_ramp.elements[0].color = (*(c*.55 for c in rgb(code)),1)
    dye.color_ramp.elements[1].position = .68
    dye.color_ramp.elements[1].color = (*(c*1.28 for c in rgb(code)),1)
    graph.links.new(broad.outputs['Fac'], dye.inputs['Fac'])
    graph.links.new(dye.outputs['Color'], principled.inputs['Base Color'])
    grain = noise(1.31, 40, 'TexVoronoi')
    grain.feature = 'DISTANCE_TO_EDGE'
    pores = node('ValToRGB', -320, 30)
    pores.color_ramp.elements[0].position = .0
    pores.color_ramp.elements[1].position = .18
    pores.color_ramp.interpolation = 'EASE'
    graph.links.new(grain.outputs['Distance'], pores.inputs['Fac'])
    bump = node('Bump', -40, 20)
    bump.inputs['Distance'].default_value = .046
    bump.inputs['Strength'].default_value = .59
    graph.links.new(pores.outputs['Color'], bump.inputs['Height'])
    graph.links.new(bump.outputs['Normal'], principled.inputs['Normal'])



for slot in (hide,light,red,dark,scale,horn):
    skin_detail(materials[slot],COLORS[slot])
scene.world = bpy.data.worlds.new('Studio')
scene.world.color = (.105,.14,.19)
bpy.ops.mesh.primitive_plane_add(size=8000,location=(0,0,0))
floor = bpy.context.object
floor.name = 'Slate'
floor.data.materials.append(material('Slate','384951'))
bpy.ops.object.camera_add()
camera = bpy.context.object
scene.camera = camera
camera.data.type = 'ORTHO'
camera.data.ortho_scale = 209
camera.data.clip_end = 5000
camera.location = (397,-713,196)
camera.rotation_euler = (V((0,0,43))-camera.location).to_track_quat('-Z','Y').to_euler()


def softbox(name, loc, color, power, size):
    light = bpy.data.lights.new(name, 'AREA')
    light.shape = 'DISK'
    light.size = size
    light.color = rgb(color)
    light.energy = power
    obj = bpy.data.objects.new(name,light)
    scene.collection.objects.link(obj)
    obj.location = loc
    obj.rotation_euler = (V((0,0,20))-obj.location).to_track_quat('-Z','Y').to_euler()


softbox('Key',(30,-205,310),'FFECCE',2050000,189)
softbox('Fill',(230,0,130),'B2D8FF',800000,215)
softbox('Rim',(-160,160,205),'BAF5FF',3000000,185)
softbox('Catchlight',(60,-250,105),'FFE2C2',380000,135)
scene.render.engine = 'CYCLES'
scene.cycles.samples  = 4 if '--quick' in sys.argv else 10
scene.cycles.max_bounces = 3
scene.cycles.use_denoising = True
scene.render.resolution_x, scene.render.resolution_y = 2176, 1196
scene.render.resolution_percentage = 50 if '--quick' in sys.argv else 100
scene.render.image_settings.file_format = 'PNG'
scene.render.filepath = '//Shell07.png'
scene.view_settings.view_transform = 'AgX'
scene.view_settings.look = 'AgX - Medium High Contrast'
bpy.ops.object.select_all(action='DESELECT')
bpy.context.view_layer.objects.active = body
for screen in bpy.data.screens:
    for area in screen.areas:
        if area.type == 'VIEW_3D':
            area.spaces.active.region_3d.view_perspective = 'CAMERA'
            area.spaces.active.shading.color_type = 'MATERIAL'
            area.spaces.active.overlay.show_overlays = False
if '--review' in sys.argv:
    scene.render.filepath=str(OUTPUT/'Shell07Review.png')
else:
    bpy.ops.wm.save_as_mainfile(filepath=str(OUTPUT/'Shell07.blend'))
if '--no-render' not in sys.argv:
    bpy.ops.render.render(write_still=True)






