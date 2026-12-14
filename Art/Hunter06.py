"""Original Bankstalker 0.6 sculpt, deformation skeleton, IK-baked locomotion and studio.
Blender 5.3, centimetres. Run with -- --no-render for exports only, -- --quick for a draft.
"""
import bpy, sys, math
from pathlib import Path
from math import pi, cos, sin, sqrt
from mathutils import Vector as V, Matrix as M, Quaternion as Q

HERE = Path(__file__).resolve().parent
EXPORT = HERE / 'Real'
EXPORT.mkdir(exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.filepaths.save_version = 0
scene = bpy.context.scene
scene.unit_settings.system = 'METRIC'
scene.unit_settings.scale_length = .01
scene.unit_settings.length_unit = 'CENTIMETERS'
scene.render.fps = 30
X,Y,Z = V((1,0,0)),V((0,1,0)),V((0,0,1))
colors = dict(Hide='884738', Belly='BA8462', Scute='392F2D', Horn='635244',
              Eye='EAB655', Black='150F11', Tooth='E1CE9F', Gum='753438')
def linear(s):
    def f(x): return x/12.92 if x < .04045 else ((x+.055)/1.055)**2.4
    return tuple(f(int(s[i:i+2],16)/255) for i in (0,2,4))

def paint(k,code):
    m = bpy.data.materials.new('Hunter'+k)
    m.diffuse_color = (*linear(code),1)
    p=m.node_tree.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value = m.diffuse_color
    p.inputs['Roughness'].default_value = dict(Eye=.16,Black=.22,Tooth=.36,Gum=.37,Horn=.46).get(k,.58)
    return m

mats = {k:paint(k,c) for k,c in colors.items()}

def smooth(x): return (3-2*x)*x*x
def clamp(x): return max(0,min(1,x))
def blend(stops,x):
    if x <= stops[0][0]: return {stops[0][1]:1}
    for (a,k),(b,l) in zip(stops,stops[1:]):
        if x<=b:
            t = smooth((x-a)/(b-a))
            if k==l:return {k:1}
            return {k:1-t,l:t}
    return {stops[-1][1]:1}

def cubic(points,steps=3):
    p=[points[0]]+points+[points[-1]]
    for a,b,c,d in zip(p,p[1:],p[2:],p[3:]):
        for j in range(steps):
            t=j/steps
            yield tuple(q+.5*((r-u)*t+(2*u-5*q+4*r-s)*t*t+(3*q-u-3*r+s)*t**3) for u,q,r,s in zip(a,b,c,d))
    yield points[-1]

verts,faces,uv,polys,weights = [],[],[],[],[]
# Smooth anatomical sections. Ring axes cross in the direction of the strip.
def loft(profile,color,skin,axes=(Y,Z),n=16,steps=3,sculpt=None):
    o=len(verts)
    rings=list(cubic(profile,steps))
    last=len(rings)-1
    for i,r in enumerate(rings):
        for j in range(n):
            a=2*pi*j/n
            pos=V(r[:3])+axes[0]*cos(a)*max(.012,r[3])+axes[1]*sin(a)*max(.012,r[4])
            if sculpt: pos = sculpt(pos,a,r)
            verts.append(pos)
            weights.append(skin(pos) if callable(skin) else {skin:1})
    def ix(i,j): return o+n*i+j%n
    def shade(v,a): return color(v,a) if callable(color) else color
    for i in range(last):
        for j in range(n):
            ids=(ix(i,j),ix(i,j+1),ix(i+1,j+1),ix(i+1,j))
            faces.append(ids)
            polys.append(shade((verts[ids[0]]+verts[ids[2]])*.5,2*pi*(j+.5)/n))
            uv.extend(((j/n,i/last),((j+1)/n,i/last),((j+1)/n,(i+1)/last),(j/n,(i+1)/last)))
    for i,js in ((0,range(n-1,-1,-1)),(last,range(n))):
        faces.append(tuple(ix(i,j) for j in js))
        polys.append(shade(verts[ix(i,0)],0))
        uv.extend((.5+.5*cos(2*pi*j/n),.5+.5*sin(2*pi*j/n)) for j in js)

def oval(c,d,col,w,normal=Z,n=14,k=7,roll=0):
    axis=V(normal).normalized()
    v=axis.cross(X if abs(axis.x)<.93 else Y).normalized()
    u=Q(axis,roll) @ v.cross(axis)
    v=axis.cross(u)
    rows=[]
    for i in range(k+1):
        a=(i/k-.5)*pi*.98
        rows.append((*(V(c)+axis*(d[2]*sin(a))),d[0]*cos(a),d[1]*cos(a)))
    loft(rows,col,w,(u,v),n,steps=1)

def tube(profile,col,w,n=12,steps=3):
    direction=(V(profile[-1][:3])-V(profile[0][:3])).normalized()
    v=direction.cross(Y if abs(direction.y)<.91 else Z).normalized()
    loft(profile,col,w,(v.cross(direction),v),n,steps)


# Fit thin strips of raised pigment and keratin to the original body polygons.
# Coordinates are fractional rings and polar angles. Interpolate the rig too,
# so partially flexed stripes follow exactly the same joint as their host.
def surface(start,rings,count):
    def sample(t,a,lift=0):
        t=max(.001,min(rings-1.001,t))
        i=int(t); j=math.floor(a*count/(2*pi))
        u=t-i; v=a*count/(2*pi)-j
        ids=[start+(i+di)*count+(j+dj)%count for di,dj in ((0,0),(0,1),(1,1),(1,0))]
        A,B,C,D=[verts[k] for k in ids]
        normal=((B-A).cross(D-A)+(D-C).cross(B-C)).normalized()
        w=[(1-u)*(1-v),(1-u)*v,u*v,u*(1-v)]
        pos=sum((verts[k]*f for k,f in zip(ids,w)),V())+lift*normal
        skin={}
        for k,f in zip(ids,w):
            for bone,amount in weights[k].items():skin[bone]=skin.get(bone,0)+f*amount
        return pos,normal,skin
    return sample

def ink(surf,path,shade,depth=.14,worn=False):
    # Each strip follows an organic tapered line. A low central ridge catches
    # light even in-game, without requiring an imported displacement texture.
    root=len(verts)
    for j,(t,a,dt,da) in enumerate(path):
        scale=.75+.25*sin(1.7*j) if worn else 1
        for k in (-1,0,1):
            v,n,w=surf(t+k*dt*scale,a+k*da*scale,depth*(.72 if k else 1))
            verts.append(v); weights.append(w)
        if j:
            for k in range(2):
                ix=root+3*j+k
                ids=(ix-3,ix-2,ix+1,ix)
                A,B,C,D=[verts[l] for l in ids]
                if (B-A).cross(D-A).dot(n)<0: ids=ids[::-1]
                faces.append(ids)
                polys.append(shade[k] if type(shade)==tuple else shade)
                uv.extend(((0,0),(1,0),(1,1),(0,1)))

def trunk(p):
    return blend([(-107,'Tail4'),(-88,'Tail3'),(-69,'Tail2'),(-49,'Tail1'),(-32,'Pelvis'),
                  (-18,'Pelvis'),(0,'Spine'),(26,'Chest'),(34,'Chest'),(43,'Neck'),(56,'Head')],p.x)
def markings(p,a):
    # Countershading follows the row of belly scales. Flank stains break the
    # dorsal boundary into irregular interrupted stripes wrapping onto the tail.
    h=sin(a)
    x=p.x
    if h<-.575 and x>-85:return 'Belly'
    if x < -65 and h>.61:return 'Horn'
    if h>.65:return 'Scute'
    return 'Hide'

def ribs(p,a,r):
    # The axial musculature divides along the spinal groove. Keep the body
    # smooth below the haunch and raise paired ridges along the tail.
    band = max(0,1-abs((p.x-13)/24))
    length = clamp((p.x+125)/55)
    h=sin(a)
    p.y+=cos(a)*(.27*cos(.91*p.x-.85*sin(a))*band+.26*cos(7*a)*length)
    p.z+=max(0,h)**8*(.94-.92*cos(11*a-pi*.5)) * max(0,1-abs(p.x)/93)
    p.y+=.28*cos(a)*sin(2.11*a+.12*p.x)*length
    return p

trunk_rows=[(-130,0,41,.025,.035),(-122,0,36,1.2,2.1),(-107,0,30,2.8,3.3),(-90,0,29,4,4.4),
      (-70,0,34,5.95,6.8),(-55,0,39,8.4,8.1),(-43,0,43,13.8,12.8),(-33,0,45,17.2,15.5),
      (-25,0,44.5,16.8,15.5),(-17,0,43,14.7,13.9),(-10,0,43,14.1,14.2),(1,0,44,16.9,17.5),
      (12,0,45,18.5,19.6),(26,0,45.5,18.7,20.2),(34,0,45,17.5,18.6),(40,0,45,15.3,15),
      (48,0,46,13.8,12.6),(56,0,47,10.4,8.7),(60,0,49,.18,.28)]
trunk_base=len(verts)
loft(trunk_rows,markings,trunk,n=56,steps=6,sculpt=ribs)
sections=list(cubic(trunk_rows,6))
def mantle(x,a,depth=0):
    for l,r in zip(sections,sections[1:]):
        if x<=r[0]:break
    t=clamp((x-l[0])/(r[0]-l[0]))
    row=[u+(v-u)*t for u,v in zip(l,r)]
    p=V((x,row[1]+row[3]*cos(a),row[2]+row[4]*sin(a)))
    norm=V((0,cos(a),sin(a)))
    return ribs(p,a,row)+depth*norm
def flank(side,x,angle,depth=0):
    return mantle(x,angle if side>0 else pi-angle,depth)

hide=surface(trunk_base,len(sections),56)
for side in (-1,1):
    # Lateral tiger bars break into paired tear marks towards the belly.
    for i in range(18):
        t=5.3+i*5.26+.54*sin(2.35*i)
        rows=[]
        for j in range(13):
            u=j/12
            a=.97-(1.28+.2*sin(i*5.2+side*.6))*u
            axis=t+1.44*sin(4*u+.32*i)+1.1*u
            width=(.8+.37*sin(i*1.7))*(1-u*u)+.025
            rows.append((axis,a if side==1 else pi-a,width,0))
        ink(hide,rows,('Scute','Horn'),.105,True)
        if t>27:
            t0,a0,_,_=rows[9]
            ink(hide,[(t0+1.8+.39*sin(u*pi),a0+side*(.24-.38*u),.04+.32*sin(pi*u),0)
                      for u in (0,.24,.56,.8,1)],'Belly',.1)
    # The tail flattens into a paired swimming keel behind the final spines.
    tube([(-129.4,side*.42,41,.08,.08),(-125,side*1.13,38,1.48,.63),
          (-120,side*2.4,35.7,2.3,.81),(-111,side*2.82,32.6,2.67,.89),
          (-102,side*3.08,30,2.33,.71),(-92,side*3.47,29,.2,.2)],
         lambda q,a:'Scute' if sin(a)<0 else 'Horn',trunk,12,3)
    for j in range(4):
        x=-121+j*5
        root=flank(side,x,.62,-.48)
        tube([(*(root-V((0,side*.58,.39))),1.39,.79),(*root,1.77,1.16),
              (*(root+V((-3.1,side*2,1))),1.06,.79),(*(root+V((-6,side*2.5,2))),.06,.08)],
             'Horn',trunk,8,2)
# Low interlocking vertebral plates fill the spinal groove.
for i in range(17):
    xx=-77+i*7.37
    amp=.5+.56*clamp((xx+77)/42)
    p=mantle(xx,pi*.5,-.6*amp)
    tube([(*(p+V((-6,0,.92))*amp),.24,.23),(*(p+V((-3,0,1.1))*amp),2.6*amp,1.4*amp),
          (*p,3.4*amp,2.07*amp),(*(p+V((3.98,0,-.77))*amp),.36,.47)],
         lambda q,a:'Horn' if sin(a)>.85 else 'Scute',trunk,10,2)
# Each shield has a fluted edge, broad attachment pad and its own swept tip.
# The fourth right shoulder spine has lost its point.
for i,(x,z,size) in enumerate([(-104,33,3),(-91,33,4),(-79,36,5),(-68,40,6),(-57,46,7),
    (-48,52,8),(-40,57,9),(-31,59,11),(-21,58,10),(-11,57,11),(0,60,13),(11,63,16),
    (22,64,18),(31,64,16),(39,60,15),(47,58,12)]):
    for side in (-1,1):
        j=i*5.07+side*.38
        s=size/12
        p=flank(side,x,.98+.09*cos(j),-.91*s)
        reach=size*(.86+.14*cos(j)+.24*clamp((x+1)/20))
        split=i==11 and side==1
        dx=V((-.83*reach,side*size*(.44+.1*sin(j)),reach*(.91+.14*cos(2*j))))
        def plate(t,span,depth):
            # Recurved keratin lamina, wider at the root where scutes overlap.
            c=p+t*dx+V((2.1,-side*.94,-1.7))*s*sin(pi*t)
            return (*c,s*span,s*depth)
        tip=plate(.69,1.22,1.04) if split else plate(1,.09,.09)
        tube([plate(-.2,1.9,1.7),plate(-.05,4.13,4.63),plate(.12,4,4.53),
              plate(.23,3.2,3.62),plate(.31,3.15,3.26),plate(.47,2.42,2.45),
              plate(.65,1.45,1.62),tip],
             lambda q,a:'Belly' if q.z>p.z+.82*reach else 'Horn' if q.z>p.z+.47*reach or cos(a)>.69 else 'Scute', trunk,n=12,steps=2)
        if size>7:
            oval(p+X*.56*s,(6.1*s,4.78*s,2.41*s),'Scute',trunk,(.24,side*.62,1),n=12,k=6)
            # Short secondary fin forms a narrow bevel and worn leading edge.
            tube([plate(.28,1.1,1.6),(*(p+.47*dx+V((3.1,side*.7,.7))*s),1.13*s,.8*s),
                  (*(p+.69*dx+V((2.15,side*.67,0))*s),.52*s,.37*s),
                  plate(.84 if not split else .64,.11,.09)],'Horn',trunk,8,2)

# Rhomboid keeled scutes wrap shingled rows down the ribs and tail. Each
# scute references the underlying loft and shares its interpolated weights.
for side in (-1,1):
    for row, start, length, count in [(0,-119,169,29),(1,-99,141,27),(2,-78,116,24)]:
        for i in range(count):
            x=start+length*i/count+.83*sin(i*.73+row*.31)
            phase=side*.4+i*7.31+row*.8
            rr=(1.05+.19*cos(phase))*(1-row*.21)*(.48+.52*clamp((x+116)/60))
            theta=.64-row*.256+.046*sin(phase)
            if row==2 and x>-65 and sin(i*2.4)<.3:continue
            p=flank(side,x,theta,-.23*rr)
            normal=V((-.08,side*cos(theta),sin(theta)))
            k=3.1*rr
            ridge=rr*(1.0 if row==0 else .66)
            shade='Scute' if row==0 else ('Belly' if row==1 and sin(phase)>.32 else 'Horn')
            tube([(*(flank(side,x-k*1.4,theta+.02,ridge*.28)),.08,.07),
                  (*(flank(side,x-k*.53,theta,ridge*.29)),k*.54,ridge*.58),
                  (*p,k*.61,ridge),
                  (*flank(side,x+k*.63,theta,-.32),k*.47,ridge*.71),
                  (*flank(side,x+k*.94,theta,-.2),.11,.07)],shade,trunk,n=8,steps=2)
            if row==0 and i>3:
                oval(p+normal*ridge*.97-X*.44*rr,(2.41*rr,.66*rr,.38*rr),'Horn',trunk,
                     normal,n=9,k=4,roll=side*.01)
            if row==1:
                for j in (-1,1):
                    b=flank(side,x+j*1.12,theta-.165,-.041)
                    radius=(.68+.16*cos(i*j*1.94))*rr
                    oval(b,(1.25*radius,radius,radius*.31),'Belly' if sin(phase)>-.1 else 'Scute',
                         trunk,normal,7,4)
# Taper the brow medially and flatten the upper crest along the nose.
def face(p,a):
    h=sin(a)
    if h<-.34 or (h>.81 and p.x<61):return 'Scute'
    if p.x<74 and h>.67:return 'Horn'
    return 'Hide'

def skull(p,a,r):
    h=sin(a)
    mask=clamp((p.x-62)/8)*clamp((90-p.x)/12)
    if h>.1:
        p.z+=mask*(1.14*sin(3.6*(a-pi*.5))**2-.42)*h
        p.y+=cos(a)*mask*(.24*sin(.94*p.x+1.2*h)-.44*sin(6.46*a))
    return p
head_base=len(verts)
loft([(42,0,46,3,3),(48,0,47,14,11.4),(54,0,47.2,16.5,13),(60,0,47,16.7,12),
      (66,0,46.5,15.4,10.5),(71,0,45,12.7,8.7),(76,0,44,10.7,6.8),
      (82,0,43.5,9.4,5.7),(88,0,42.8,7.9,4.8),(91,0,42.1,5.8,3.4),
      (92,0,41,.12,.12)],face,'Head',n=44,steps=5,sculpt=skull)
loft([(57,0,38.3,4.1,1.1),(64,0,38.6,14.2,3.3),(73,0,38.4,11.9,2.2),
      (81,0,38.4,9,1.9),(88,0,38.5,7.9,1.72),(91,0,39.4,.4,.3)],'Gum','Head',n=24)
loft([(48,0,39,7,4),(55,0,37.5,14.7,6.3),(62,0,34.7,14,5.3),(72,0,33.7,11.3,3.6),
      (81,0,34.1,8.6,3.3),(88,0,35.15,6.6,2.9),(90.5,0,36,2.1,1.5),(91,0,36.5,.1,.1)],
      lambda p,a:'Belly' if sin(a)<-.39 else 'Hide','Jaw',n=28)
loft([(57,0,38.4,3.1,.72),(64,0,37,13.75,1.9),(72,0,36.2,11.2,1.5),(81,0,36.5,8.8,1.6),
      (88,0,37.2,6.7,1.4),(90,0,37,.5,.17)],'Gum','Jaw',n=22)
loft([(60,0,37,1,.2),(65,0,37.3,8.7,1.9),(74,0,37.25,7.7,1.45),(83,0,37.3,5.4,1.35),
      (88,0,37.8,.18,.17)],'Gum','Jaw',n=16)
face_skin=surface(head_base,51,44)
for side in (-1,1):
    for dx,swatch in [(0,'Scute'),(2.7,'Belly')]:
        # A sweeping mask runs back from the eye to each lip corner.
        ink(face_skin,[(18+dx+3.9*sin(pi*u),.48-.89*u if side==1 else pi-.48+.89*u,
                      .09+(2.55 if not dx else .76)*sin(pi*u),0) for u in (i/15 for i in range(16))],swatch,.17)
    # Gular folds bridge the throat to the lower jaw. Asymmetric keratin
    # lappets trail from the cheek and spread with the opening mouth.
    def gill_skin(p):
        return blend([(27,'Jaw'),(33,'Jaw'),(46,'Head')],p.z)
    for j in range(4):
        base=V((54.9+j*2.4,side*(14.6-.33*j),38.3-j*.65))
        tip=V((42.2+j*4.44,side*(20.7-j*.82),31.3-1.47*j))
        def flap(q,r,s):
            c=base.lerp(tip,q)+V((-1.3,side*2.11,.36))*sin(q*pi)
            return (*c,r,s)
        tube([flap(-.16,.4,.56),flap(.07,1.51,2.1),flap(.32,1.57,2.26),
              flap(.58,1.09,1.6),flap(.86,.47,.69),flap(1,.1,.14)],
             lambda v,a:'Horn' if (cos(a)>.54 or v.z<tip.z+1.3 or j==2) else 'Scute',gill_skin,11,3)
    n=V((.47,side,.17)).normalized()
    p=V((66.4,side*13.92,49.7))
    # The cheek muscle flows from the zygoma into the jaw hinge.
    tube([(48,side*11.1,47,.75,.93),(52,side*14.41,45.13,3.91,5.42),
          (56.7,side*14.45,43.6,3.87,6.17),(61.3,side*14.24,42.1,2.8,4.32),
          (65,side*13.15,42,.86,1.76),(67,side*12.69,41.87,.18,.16)],
         'Hide','Head',16)
    # Folds at the rear of the lip stretch as the jaw opens.
    def hinge(q):
        return blend([(34,'Jaw'),(42,'Head')],q.z)
    for j in range(3):
        x=57.23+j*2.3
        y=15.3-.18*j
        tube([(x-1,side*(y-1.7),35,.31,.25),(x,side*y,37.14,1.36,.83),
              (x+1.8,side*(y+.34),39.86,1.13,.76),(x+3.3,side*(y-.94),41.29,.23,.29)],
             'Scute' if j==2 else 'Hide',hinge,9,2)
    for j in range(3):
        # cheek ridges
        x=56-j*2
        tube([(x,side*15.2,42.9-j,.65,.92),(x-2.2,side*17.9,45.8-j,2.9,2.65),
              (x-5.9,side*(19.4+.5*j),47.9-1.7*j,2.72,2.46),
              (x-10,side*(20.8+.22*j),51-1.9*j,1.48,1.53),(x-15,side*21,54-1.94*j,.05,.07)],
             lambda v,a:'Horn' if v.x<x-8 or cos(a)>.73 else 'Scute','Head',12,2)
    # periorbital plate, brow, eyelids, pupil
    oval(p,(5.8,3.9,1.5),'Scute','Head',n,22,11,roll=side*.20)
    oval(p+n*.8,(3.3,2.05,1.4),'Black','Head',n,20,10,roll=side*.22)
    oval(p+n*1.52,(2.58,1.72,.91),'Eye','Head',n,20,10,roll=side*.21)
    oval(p+n*2.25+X*.37,(.64,1.67,.32),'Black','Head',n,14,9)
    oval(p+n*2.4+X*.93+Z*.57,(.22,.23,.12),'Tooth','Head',n,10,5)
    # Eyelids with a thick outer ridge and an unbroken dark rim.
    tangent=V((1,-.47*side,0)).normalized()
    vertical=V((-.05,-.15*side,1)).normalized()
    for edge in (-1,1):
        row=[]
        for j in range(8):
            t=pi*j/7
            span=sin(t)
            c=p+tangent*3.6*cos(t)+vertical*(edge*span*1.73-.54*cos(t))+n*(1.1+.49*span)
            row.append((*c,.22+.41*span,.16+.28*span))
        tube(row,'Horn' if edge==1 else 'Hide','Head',9,2)
    # Fine radial pigment flecks along the iris, beneath a pinpoint catchlight.
    for j in range(14):
        t=pi*j/7
        if abs(cos(t))<.34: continue
        c=p+n*2.068+tangent*1.8*cos(t)+vertical*1.08*sin(t)
        oval(c,(.27,.092,.135),'Belly','Head',n,7,4,side*(t+.2))
    for j in range(5):
        c=p-tangent*(3.75+j*.68)+vertical*(1.37+.28*j)+n*.48
        oval(c,(.84,.49,.33),'Horn','Head',n,7,4,side*.27)
    # auxiliary light-sensing pit
    oval((60.9,side*16.1,49.2),(1.78,1.5,1.1),'Scute','Head',(0,side,.15))
    oval((61.1,side*16.98,49.1),(.91,.72,.52),'Eye','Head',(0,side,.16))
    # horned, trailing bony brow
    tube([(71,side*11.2,49.7,.09,.1),(69,side*12.1,51.3,1.35,1.77),
          (64,side*14.1,53.36,2.11,2.18),(58,side*15.2,56.6,3.1,2.1),
          (52,side*16.3,59.2,2.03,1.68),(44,side*19.1,64.2,.07,.17)],
          lambda p,a:'Scute' if p.x>53 and cos(a)>.0 else 'Horn','Head',16)
    # flared nostril and muzzle pits
    nose=V((87.6,side*6.8,44.3))
    normal=V((.55,side,.49)).normalized()
    oval(nose,(4.1,2.72,1.15),'Scute','Head',normal,20,8)
    oval(nose+normal*.83,(2.12,1.24,.49),'Black','Head',normal,14,7,side*.43)
    for j in range(6):
        oval((72+2.3*j,side*(12.1-.82*j),42.7+.34*sin(2.2*j)),(.49,.37,.42),'Scute','Head',
             (0,side,.35),8,5)
    # Muzzle scales and sensory pits, in irregular rows over a raised lip.
    lip=[(64,side*13.5,40.1,.43,.48),(67,side*14,40,1.17,1.31),
         (74,side*11.4,40.2,1.05,1.09),(81,side*9,40.4,.87,.91),
         (86,side*7.8,40,.99,1.24),(90,side*4.1,40.05,.76,.92),
         (91.4,0,40.1,.5,.71)]
    loft(lip,'Scute','Head',n=12,steps=3)
    for i,(xx,yy) in enumerate([(66,14.3),(68.7,13.74),(71.4,12.56),(74,11.19),
                                (76.2,10.48),(78.8,9.68),(81,9.26),(83.4,8.82),(85.36,8.2)]):
        norm=V((.36,side,-.13))
        oval((xx,side*yy,41.6+.2*sin(i)),(1.56,1.25,.53),'Horn','Head',norm,n=10,k=6)
        oval((xx+.21,side*(yy+.47),41.62+.2*sin(i)),(.36,.24,.21),'Black','Head',norm,n=8,k=4)
    # Small scales follow the eyebrow across the nose.
    for i in range(7):
        xx=65.1+2.73*i
        yy=6.7-1.24*cos(i*.8)-.34*i
        zz=[56.7,55.6,53.35,51.32,50.56,49.67,49.21][i]
        oval((xx,side*yy,zz),(2.43,1.62,.79),'Horn' if i<2 else 'Hide',
             'Head',(.36,.46*side,.93),10,6,roll=.36*side)
    # Small exposed bone bosses soften the junction between brow and muzzle.
    for j in range(6):
        c=V((59.8+j*1.7,side*(15.24-.31*j),55.05-j*.66))
        oval(c,(1.9,1.25,.94),'Horn','Head',(.32,side,.54),9,4,roll=-side*.49)
    # Elastic folds form the cheek pocket at the back of the mouth.
    for j in range(4):
        x=58.52+1.73*j
        y=side*(12.01-.51*j)
        tube([(x-1,y,33,.66,1.1),(x,y,35.6,1.6,1),
              (x+.42,y+.76*side,38.37,1.27,.86),(x+1.2,y,40,.8,.62)],
             'Gum',hinge,9,2)
    # teeth point back into the mouth
    for j,(x,y,z,length,r) in enumerate([(63,14.8,39.3,5,1.3),(66.6,13.75,39.4,4.8,1.4),
        (70,12.7,39.3,5.4,1.4),(73.4,11.8,39.7,6.8,1.55),(77.1,10.4,39.9,5.3,1.36),
        (80.1,9.45,39.7,5.6,1.3),(83.8,8.6,40.1,9.1,1.87),(87.5,6.9,39.8,4.8,1.3),
        (89.7,4.3,39.8,4,1.12),(90,1.5,39.4,3.4,1)]):
        r*=.85+.06*cos(j*3.91+side)
        length*=.82+.10*sin(j*4.56+side*.3)
        if j==6: length*=1.23
        if j==3 and side>0: length*=.48
        loft([(x-r*1.07,side*(y+.41),z-length,.05,.05),
              (x-r*.17,side*(y+.36),z-length*.62,r*.51,r*.45),
              (x,side*y,z-1.66,r*.86,r*.72),(x,side*(y-.37),z+.15,r,r*.95)],
              'Tooth','Head',(X,Y),n=10,steps=2)
        if j<7:
            y-=1.65;x+=1.66
            z=35.3 if x<78 else 36.1
            loft([(x,side*y,z,.94,.86),(x,side*(y+.75),z+1.4,.82,.73),
                  (x-.91,side*(y+.67),z+3.42+.63*sin(j+side*.33),.02,.04)],'Tooth','Jaw',(X,Y),n=9,steps=2)

# Anatomical rest skeleton. The root remains fixed for in-place playback.
bones={}
def bone(name,p,q,parent=None):
    bones[name]=(V(p),V(q),parent)
bone('Root',(0,0,0),(0,0,10))
bone('Pelvis',(-30,0,44),(-13,0,44),'Root')
bone('Spine',(-13,0,44),(14,0,45),'Pelvis')
bone('Chest',(14,0,45),(33,0,45),'Spine')
bone('Neck',(33,0,45),(49,0,46),'Chest')
bone('Head',(49,0,46),(85,0,44),'Neck')
bone('Jaw',(52,0,39),(86,0,34),'Head')
for i,(p,q) in enumerate(zip([(-30,44),(-57,39),(-77,33),(-97,29)],
                             [(-57,39),(-77,33),(-97,29),(-129,40)])):
    bone('Tail'+str(i+1),(p[0],0,p[1]),(q[0],0,q[1]),'Pelvis' if i==0 else 'Tail'+str(i))

limbs=[]
for side in (-1,1):
    for i,(x,h,parent) in enumerate([(-32,43,'Pelvis'),(0,42,'Spine'),(31,44,'Chest')]):
        name=('rear','mid','front')[i]+('_L' if side==-1 else '_R')
        bend=1 if i==0 else -1
        hip=V((x,side*14.6,h))
        knee=V((x+bend*10.7,side*(24.3 if i==1 else 21.7),28))
        ankle=V((x-bend*5.1,side*(24.8 if i==1 else 22.1),11.4))
        foot=V((x+(-4 if i==0 else 4.8 if i==2 else 1),side*(24.8 if i==1 else 22.1),3.4))
        names=[name+'_'+a for a in ('upper','lower','ankle','toes')]
        parts=[hip,knee,ankle,foot,foot+X*8]
        for b,a,c,par in zip(names,parts,parts[1:],[parent]+names):
            bone(b,a,c,par)
        limbs.append((side,i,bend,parts,names))
        up,low,paw,digit=names
        def skin(p):
            w=blend([(2.9,digit),(5.1,paw),(9,paw),(14,low),(23.4,low),
                     (32,up),(45,up),(54,parent)],p.z)
            influence=clamp((p.z-34)/12)*clamp((18-abs(p.y))/6)
            w={n:pct*(1-influence) for n,pct in w.items()}
            w[parent]=w.get(parent,0)+influence
            return w
        bulk=(1.04,.86,1.0)[i]
        def leg_relief(p,a,r):
            # Sculpt the femoral bundle, patella, and extensors on one surface.
            # The shape remains continuous as knees and elbows bend.
            z=p.z
            u=clamp((z-25)/6)*clamp((54-z)/7)
            v=clamp((z-12)/6)*clamp((30-z)/5)
            phase=cos(a)*bend+.023*(z-40)
            groove=.69*cos(7.2*phase+.82)-.51*cos(5.4*phase-1.74)
            strength=sin(a)*side
            p.y+=side*max(strength,0)**.92*(u*(1.2+groove)+v*(.38+.33*sin(9*phase)))
            p.x+=cos(a)*(.86*cos(.16*z)+.63*cos(5*a))*u
            # The hamstring narrows sharply into a tendon behind the hock.
            p.x+=bend*(.74*v*sin(a)**2-1.13*u*max(0,cos(a)*-bend))
            p.y+=sin(a)*v*(.62*cos(4*a+.12*z)-.35)
            p.y+=sin(a)*(1.45 if i!=1 else .65)*clamp((z-39)/9)*clamp((54-z)/5)
            # The pigment follows continuous, arched rows of scales.
            p.z+=u*(1.82*cos(a)*bend+.47*sin(4.81*a+.17*z))
            # Narrow the hide at the hock and pad the toes.
            p.y+=sin(a)*(.29*cos(.75*z)*v)
            return p
        def leg_tone(p,a):
            z=p.z
            if z<11.2+2.1*cos(a*2.3+.7):return 'Scute'
            if z<14.26+1.71*cos(a*2.3):return 'Horn'
            if sin(a)*side<-.63 and z>25 and z<38:return 'Belly'
            return 'Hide'
        def edge(p,xoff,yoff,zoff,a,b):
            return (p.x+xoff*bend,p.y+yoff*side,p.z+zoff,a*bulk,b*bulk)
        leg_base=len(verts)
        loft([edge(foot,0,0,-2,1.4,1.6),edge(foot,0,0,1.1,4.1,3.7),
              edge(ankle,2.7,0,-3.4,3.7,3.08), edge(ankle,0,0,0,3.9,3.07),
              edge(ankle,1.5,0,3.3,4.77,3.4),edge(knee,-6,0,-6.2,6.78,4.32),
              edge(knee,-1.9,0,-2.1,6.86,4.86),edge(knee,-.2,0,.5,6.62,5.48),
              edge(knee,-1.3,-.15,3.6,7.2,6.2),edge(hip,4.2,4.6,-6.3,8.91,7.4),
              edge(hip,.9,3.2,1.1,11.56,8.41),edge(hip,-1.3,1.2,6,10.57,7.28),
              edge(hip,-2.6,0,9.2,5.7,4.7),edge(hip,-3.6,-1.9,11.3,.32,.25)],
             leg_tone,skin,(X,Y),32,steps=4,sculpt=leg_relief)
        limb=surface(leg_base,53,32)
        # Stripes split into short asymmetric forks over each muscle belly.
        for j in range(3):
            base=27.1+j*6.14+i-.53*side
            ribbon=[]
            for k in range(25):
                u=k/24
                a=side*(.19+2.58*u)
                q=sin(pi*u)
                arch=base+q*2.91*cos(.53*j+2*u)+1.04*sin(8*u+i)
                ribbon.append((arch,a,.053+1.28*q*(1+.26*cos(3.83*u)),0))
            ink(limb,ribbon,('Horn','Scute'),.252)
            branch=[]
            for k in range(13):
                u=k/12
                t,a,_,_=ribbon[12+k]
                branch.append((t-.69-2.13*u,a,.07+.66*sin(pi*u),0))
            ink(limb,branch,'Scute',.233)
        # Keratin scales visibly trace the bicep, shading into the belly.
        for k in range(6):
            t=33+k*1.7
            a=side*(1.78+.071*k+.12*sin(i*1.4))
            c,normal,_=limb(t,a,-.04)
            oval(c,(1.2+.26*sin(k),.96,.32),'Horn' if k%3 else 'Belly',skin,normal,8,4,roll=.49*side*bend)
        for k in range(5):
            t=12+k*1.77
            a=side*(1.5+.08*k)
            c,normal,_=limb(t,a,-.11)
            oval(c,(2.23,.88,.49),'Horn' if k%3 else 'Scute',skin,normal,8,4,roll=-.58*side*bend)
        # Distal scales protect the heel, while the forearms have a pair
        # of small pointed osteoderms instead of rigid shoulder plates.
        for j in range(3):
            p=knee+V((bend*(-3.5+j*1.64),side*(5.2-.39*j),3.5-j*2.03))
            oval(p,(2.91,1.23,.69),'Scute',skin,(.17,side,.44),10,6,roll=.63*side*bend)
        for j in range(3):
            h=ankle+V((bend*(j*1.21-.2),side*3.01,j*1.52-.32))
            oval(h,(3.14,.83,.39),'Horn',skin,(0,side,.17),11,6,roll=-.56*side*bend)
        oval(foot+X*1.97-Z*.28,(6.32,5.72,3.16),'Scute',digit,n=16,k=8)
        # Three load-bearing toes and a lifted inner claw
        for j in (-1,0,1):
            t=foot+V((4.2-abs(j),3.6*j,-.75))
            oval(t+V((1.97,0,0)),(4.11,2.24,2.63),'Scute',digit,n=12,k=7,roll=.12*j)
            for j2 in (0,1):
                oval(t+X*(2.6*j2+1)+Z*(2.3-.49*j2),(1.27,1.61,.66),'Horn',
                     digit,(.11,.03,1),8,4)
            tube([(*(t+X*3.3),1.51,1.87),(*(t+X*5.2+Y*(.41*j)+Z*.28),1.27,1.37),
                  (*(t+X*7.31+Y*(.72*j)-Z*.61),.82,.9),
                  (*(t+X*8.7+Y*j-Z*2.54),.13,.12)],lambda p,a:'Horn' if cos(a)>.18 else 'Scute',digit,10,2)
        tube([(*(ankle+V((0,-side*2,1))),1.64,1.84),(*(ankle+V((2,-side*4,0))),1.21,1.57),
              (*(ankle+V((3.6,-side*4,-3))),.11,.14)],'Horn',paw,10)


mesh=bpy.data.meshes.new('Hunter')
mesh.from_pydata(verts,[],faces)
assert not mesh.validate(), 'Geometry needs repair'
mesh.update()
for m in mats.values(): mesh.materials.append(m)
for j,p in enumerate(mesh.polygons):
    p.use_smooth=True
    p.material_index=list(mats).index(polys[j])
mesh.uv_layers.new(name='Skin').data.foreach_set('uv',[a for pair in uv for a in pair])
animal=bpy.data.objects.new('Hunter',mesh)
scene.collection.objects.link(animal)
print('Bankstalker cm',list(animal.dimensions),len(verts),'verts',sum(len(p.vertices)-2 for p in mesh.polygons),'triangles')
rig=bpy.data.objects.new('Armature',bpy.data.armatures.new('HunterRig'))
scene.collection.objects.link(rig)
rig.select_set(True)
bpy.context.view_layer.objects.active=rig
bpy.ops.object.mode_set(mode='EDIT')
for name,(a,b,parent) in bones.items():
    eb=rig.data.edit_bones.new(name)
    eb.head=a;eb.tail=b
    if parent:
        eb.parent=rig.data.edit_bones[parent]
bpy.ops.object.mode_set(mode='OBJECT')
for name in bones:
    animal.vertex_groups.new(name=name)
for i,mask in enumerate(weights):
    assert abs(sum(mask.values())-1)<.001
    for k,t in mask.items():
        if t>.000001:animal.vertex_groups[k].add([i],t,'REPLACE')
animal.parent=rig
mod=animal.modifiers.new('Skin','ARMATURE')
mod.object=rig
rest={b.name:b.matrix_local.copy() for b in rig.data.bones}


# Analytic IK drives the joint chain with a heel contact and a forward toe roll.
# All controls are baked to the 35 deforming joints, so Unreal has no dependencies.
def offset(t): return M.Translation(t)
def rot(v,angle): return Q(v,angle).to_matrix().to_4x4()
def pulse(s, start, peak, hold, end):
    """Ease in, hold, ease out. Parameters in seconds for combat actions."""
    return smooth(clamp((s-start)/(peak-start))) * (1-smooth(clamp((s-hold)/(end-hold))))

def posed(t,clip):
    final={}
    idle=clip=='Idle'
    bite=clip=='Bite'
    hit=clip=='Hit'
    roar=clip=='Roar'
    signal=pulse(t,.07,.26,.5,.83) if roar else 0
    inhale=pulse(t,0,.096,.11,.25) if roar else 0
    opening_call=pulse(t,.115,.267,.46,.72) if roar else 0
    trill=signal*sin(2*pi*t*5)
    run=clip=='Run'
    g=0 if (idle or bite or hit or roar) else (1.42 if run else 1)
    a=t*2*pi
    # Compress the forequarters before springing. At 400 ms the jaw snaps
    # shut at full forward reach. The six feet brace through the attack.
    s=t*.85
    wind=pulse(s,0,.19,.22,.35) if bite else 0
    reach=pulse(s,.23,.4,.435,.77) if bite else 0
    gape=pulse(s,.06,.24,.31,.4) if bite else 0
    toss=pulse(s,.43,.55,.57,.78) if bite else 0
    # Flinch starts with impact, then an asymmetric shake and slow recovery.
    shock=pulse(t,0,.21,.25,.87) if hit else 0
    snap=pulse(t,.29,.54,.54,.96) if hit else 0
    twitch=shock-.65*snap
    brace=2.5*shock+5.5*wind+2.9*reach
    bounce=-1.34*g*cos(2*a-.56)+.45*sin(a)
    # Load both alternating tripods as the centre of mass moves over them.
    # In a burst, pitching the trunk sends the shoulders ahead of the pelvis.
    flex=.016*g*sin(a+.18)
    lope=.021*sin(2*a+.3) if run else 0
    load=pulse(s,.12,.21,.23,.35) if bite else 0
    # Occasional head turn and two nose lifts while scenting.
    sniff=0
    if idle: sniff=pulse(t,.12,.25,.26,.36)+.73*pulse(t,.33,.41,.42,.54)
    def delta(n):
        parent=bones[n][2]
        return final[parent] @ rest[parent].inverted() if parent else M.Identity(4)
    def impose(name,r,shift=(0,0,0)):
        center=bones[name][0]
        final[name]=delta(name) @ offset(center+V(shift)) @ r @ offset(-center) @ rest[name]
    impose('Root',M.Identity(4))
    impose('Pelvis',rot(Z,.041*g*sin(a)+.024*twitch) @ rot(X,.046*g*cos(a)+flex),
           (8.1*reach-5.6*wind-4.3*shock-.7*g*sin(2*a),.87*g*sin(a),bounce-brace-(3.7 if run else 0)-.65*inhale))
    impose('Spine',rot(Z,-.049*g*sin(a-.18)+.028*twitch) @
           rot(Y,.025*g*sin(2*a-.4)+.014*sin(a)+.046*wind+.022*reach+lope*.36))
    impose('Chest',rot(Z,-.049*g*sin(a+.46)+.038*twitch) @ rot(X,-.085*g*cos(a-.09)-.053*twitch) @
           rot(Y,-.032*g*sin(2*a-.8)-.021*sin(a)+.047*reach+.019*wind-.034*shock-.022*signal+lope*.42),
           (1.86*reach-1.05*wind,0,.28*sin(a)))
    turn=.15*sin(a)*sin(.5*a)**2 if idle else 0
    impose('Neck',rot(Z,.025*g*sin(a+.54)+turn+.139*twitch+.039*wind+.084*signal-.03*inhale) @
           rot(Y,.031*g*cos(2*a-.5)+.02*sin(a+.42)+.075*reach-.19*gape-.106*shock-.069*sniff-.229*signal+.097*inhale+.018*trill+.039*load),
           (reach*3.1-wind*2.5-1.59*shock-1.63*inhale,0,1.33*toss+2.31*signal))
    impose('Head',rot(X,.061*g*cos(a)-.28*twitch+.17*toss+.09*signal+.022*trill) @
           rot(Z,.026*g*sin(a+1)+.026*sin(a)+.11*twitch-.08*toss+turn*.33) @
           rot(Y,-.031*g*cos(2*a-.91)+.02*cos(a)-.11*gape-.15*shock+.063*snap-.08*toss-.06*sniff-.176*signal-.027*trill+.059*inhale-.51*lope),
           (1.75*reach,0,0))
    opening=.03+.018*(1+cos(a))+.61*gape+.09*toss+.23*shock+.6*opening_call+.052*trill+(.064 if run else 0)
    impose('Jaw',rot(Y,opening*(1-reach*.83)))
    # Oppose the mass of the head and let the wave continue to the tail tip.
    for j in range(4):
        lag=t-j*.047
        wave=pulse(lag,0,.195,.219,.42) if bite else 0
        slap=pulse(lag,.24,.40,.41,.69) if bite else 0
        sting=pulse(lag,0,.23,.26,.79) if hit else 0
        arch=pulse(lag,0,.19,.34,.76) if roar else 0
        impose('Tail'+str(j+1),rot(Z,(.072+.032*j)*sin(a-.81*j)+.12*wave-.12*slap-.14*sting+.089*arch) @
               rot(Y,(.032+.009*j)*cos(a-.78*j)+.032*g*sin(2*a-j)+.089*wave-.056*slap+.064*sting+.083*arch))
    for side,i,bend,parts,names in limbs:
        hip,knee,ankle,foot,_=parts
        up,low,paw,digit=names
        h=delta(up) @ hip
        stride=(90 if run else 58)
        stance=.445 if run else .601
        step=(t+(0 if side==1 else .5)+(.0,.467,.081)[i])%1
        lift=0
        if not g: shift=roll=0
        elif step<stance:
            shift=stride*(stance/2-step)
            roll=0
        else:
            q=(step-stance)/(1-stance)
            shift=stride*(stance/2-step+smooth(q))
            lift=(11.1 if run else 7.86)*sin(pi*q)**2*(1+.14*sin(2*pi*q))*(1.03,.94,1.07)[i]
            roll=.46*sin(2*pi*q)*sin(pi*q)**2
        # Retraction is faster at the front wrist. Toe splay happens only
        # after clearance, preserving the exact horizontal planted phase.
        yaw=(.115 if i==1 else -.056)*side*(lift/10)
        # Middle pair walks on a wider track to clear both neighboring feet.
        target=foot+V((shift,side*((7.4 if i==1 else -3.7)+(2.6 if i==1 else -1.3)*(lift/9)),lift))
        v=ankle-foot
        v.x-=shift*.21
        v.x+=.054*lift*bend
        end=target+v.normalized()*(ankle-foot).length
        line=(end-h)
        length=line.length
        u=line.normalized()
        b0=(knee-hip).length
        b1=(ankle-knee).length
        assert abs(b0-b1)<length<b0+b1, (clip,t,up,length,b0+b1)
        along=(length*length+b0*b0-b1*b1)/(2*length)
        perp=sqrt(max(.001,b0*b0-along*along))
        pole=V((bend,(1.85 if i==1 else .20)*side,0))
        mid=h+along*u+perp*(pole-u*pole.dot(u)).normalized()
        def point(n,p,q):
            head,tail,parent=bones[n]
            final[n]=offset(p) @ (tail-head).rotation_difference(q-p).to_matrix().to_4x4() @ offset(-head) @ rest[n]
        point(up,h,mid)
        point(low,mid,end)
        point(paw,end,target)
        final[digit]=offset(target) @ rot(Y,roll) @ rot(Z,yaw) @ offset(-foot) @ rest[digit]
    return final

def animate(clip,steps):
    scene.frame_start=1
    scene.frame_end=steps+1
    action=bpy.data.actions.new('Hunter06'+clip)
    rig.animation_data_create()
    rig.animation_data.action=action
    last={}
    for frame in range(1,steps+2):
        final=posed((frame-1)/steps,clip)
        for name in bones:
            p=rig.pose.bones[name]
            parent=bones[name][2]
            mat=rest[name].inverted() @ (rest[parent] @ final[parent].inverted() if parent else M.Identity(4)) @ final[name]
            loc,q,scale=mat.decompose()
            if name in last and last[name].dot(q)<0:q.negate()
            last[name]=q.copy()
            p.rotation_mode='QUATERNION'
            p.location=loc
            p.rotation_quaternion=q
            for path in ('location','rotation_quaternion'):
                p.keyframe_insert(data_path=path,frame=frame)
    scene.frame_set(1)
    action.use_fake_user=True
    return action

def export(clip):
    walk=clip=='Walk'
    bpy.ops.object.select_all(action='DESELECT')
    rig.select_set(True)
    animal.select_set(walk)
    bpy.context.view_layer.objects.active=rig
    file=EXPORT/('Hunter06'+('' if walk else clip)+'.fbx')
    bpy.ops.export_scene.fbx(filepath=str(file),object_types=({'ARMATURE','MESH'} if walk else {'ARMATURE'}),
        use_selection=True,axis_forward='Y',axis_up='Z',mesh_smooth_type='FACE',
        apply_unit_scale=True,apply_scale_options='FBX_SCALE_UNITS',
        primary_bone_axis='Y',secondary_bone_axis='X',add_leaf_bones=False,
        use_armature_deform_only=True,bake_anim=True,bake_anim_use_all_bones=True,
        bake_anim_use_nla_strips=False,bake_anim_use_all_actions=False,bake_anim_force_startend_keying=True,
        bake_anim_step=1,bake_anim_simplify_factor=0,use_triangles=True)
    print('wrote',file,'frames',scene.frame_end,'size',file.stat().st_size,flush=True)

for clip,steps in [('Walk',30),('Idle',90),('Run',20),('Bite',51),('Hit',12),('Roar',24)]:
    scene.render.fps=60 if clip=='Bite' else 30
    action=animate(clip,steps)
    if clip=='Walk':walk_action=action
    if '--render-only' not in sys.argv:export(clip)
scene.render.fps=30
rig.animation_data.action=walk_action
scene.frame_end=31
scene.frame_set(5)




# Studio materials use object-space cellular bump. FBXs retain named swatches.
for k in ('Hide','Belly','Scute','Horn'):
    mat=mats[k]
    mat.node_tree.nodes.get('Material Output').location=(600,320)
    graph=mat.node_tree
    shader=graph.nodes.get('Principled BSDF')
    shader.location=(210,300)
    base=linear(colors[k])
    def add(kind,x,y):
        node=graph.nodes.new('ShaderNode'+kind)
        node.location=(x,y)
        return node
    coord=add('TexCoord',-1000,260)
    # Generated coordinates stick to the skin during all skeletal motions.
    xyz=add('VectorMath',-815,220)
    xyz.operation='MULTIPLY'
    xyz.inputs[1].default_value=(222,62,77)
    graph.links.new(coord.outputs['Generated'],xyz.inputs[0])
    def grain(kind,y,size):
        n=add(kind,-612,y)
        graph.links.new(xyz.outputs['Vector'],n.inputs['Vector'])
        n.inputs['Scale'].default_value=size
        return n
    cloud=grain('TexNoise',440,.24)
    cloud.inputs['Detail'].default_value=6
    cloud.inputs['Roughness'].default_value=.65
    cloud.inputs['Distortion'].default_value=.21
    dust=add('ValToRGB',-290,450)
    dust.color_ramp.elements[0].position=.30
    dust.color_ramp.elements[0].color=(*(v*.27 for v in base),1)
    dust.color_ramp.elements[1].position=.69
    dust.color_ramp.elements[1].color=(*(v*1.67 for v in base),1)
    graph.links.new(cloud.outputs['Fac'],dust.inputs['Fac'])
    broad=grain('TexNoise',760,.083)
    broad.inputs['Detail'].default_value=4
    broad.inputs['Distortion'].default_value=.78
    stain=add('ValToRGB',-280,725)
    stain.color_ramp.elements[0].position=.34
    stain.color_ramp.elements[0].color=(.42,.36,.34,1)
    stain.color_ramp.elements[1].position=.59
    stain.color_ramp.elements[1].color=(1.19,1.09,1.03,1)
    graph.links.new(broad.outputs['Fac'],stain.inputs['Fac'])
    pigment=add('MixRGB',-25,480)
    pigment.blend_type='MULTIPLY'
    pigment.inputs[0].default_value=.82
    graph.links.new(dust.outputs['Color'],pigment.inputs[1])
    graph.links.new(stain.outputs['Color'],pigment.inputs[2])
    graph.links.new(pigment.outputs['Color'],shader.inputs['Base Color'])
    cells=grain('TexVoronoi',-60,1.5 if k=='Hide' else 2.8)
    cells.feature='DISTANCE_TO_EDGE'
    ramp=add('ValToRGB',-310,-80)
    ramp.color_ramp.elements[1].position=.19
    ramp.color_ramp.interpolation='EASE'
    graph.links.new(cells.outputs['Distance'],ramp.inputs['Fac'])
    bump=add('Bump',-34,0)
    bump.inputs['Distance'].default_value=.051
    bump.inputs['Strength'].default_value=.63
    graph.links.new(ramp.outputs['Color'],bump.inputs['Height'])
    graph.links.new(bump.outputs['Normal'],shader.inputs['Normal'])
scene.world=bpy.data.worlds.new('Neutral studio')
scene.world.color=(.12,.16,.21)
bpy.ops.mesh.primitive_plane_add(size=5000,location=(0,0,-.21))
floor=bpy.context.object
floor.data.materials.append(paint('Slate','303935'))
bpy.ops.object.camera_add()
cam=bpy.context.object
scene.camera=cam
cam.data.type='ORTHO'
cam.data.ortho_scale=236
cam.data.clip_end=3000
cam.location=(392,-650,210)
cam.rotation_euler=(V((-12,0,37))-cam.location).to_track_quat('-Z','Y').to_euler()
def light(name,P,hue,power,size):
    lamp=bpy.data.lights.new(name,'AREA')
    lamp.shape='DISK'
    lamp.size=size
    lamp.color=linear(hue)
    lamp.energy=power
    source=bpy.data.objects.new(name,lamp)
    scene.collection.objects.link(source)
    source.location=P
    source.rotation_euler=(V((0,0,28))-source.location).to_track_quat('-Z','Y').to_euler()
light('Sun',(15,-130,290),'FFE5BF',1750000,160)
light('Silver sky',(230,26,147),'C5DEFD',710000,115)
light('Separation',(-146,115,190),'B4ECFF',2100000,127)
light('Bounce',(43,-230,91),'FFD6BF',261000,142)
scene.render.engine='CYCLES'
scene.cycles.samples=4 if '--quick' in sys.argv else 22
scene.cycles.max_bounces=4
scene.cycles.use_denoising=True
scene.render.resolution_x,scene.render.resolution_y=2150,1100
scene.render.resolution_percentage=55 if '--quick' in sys.argv else 100
scene.render.image_settings.file_format='PNG'
scene.render.filepath='//Hunter06.png'
scene.view_settings.view_transform='AgX'
scene.view_settings.look='AgX - Medium High Contrast'
bpy.ops.object.select_all(action='DESELECT')
bpy.context.view_layer.objects.active=animal
rig.hide_set(True)
for screen in bpy.data.screens:
    for area in screen.areas:
        if area.type=='VIEW_3D':
            area.spaces.active.region_3d.view_perspective='CAMERA'
            area.spaces.active.shading.color_type='MATERIAL'
            area.spaces.active.overlay.show_overlays=False
bpy.ops.wm.save_as_mainfile(filepath=str(HERE/'Hunter06.blend'))
if '--no-render' not in sys.argv:
    bpy.ops.render.render(write_still=True)
