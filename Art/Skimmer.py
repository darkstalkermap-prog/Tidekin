"""Original Sunskimmer sculpt, articulated flight rig, baked motion and studio.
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
scene.render.fps = 60
X,Y,Z = V((1,0,0)),V((0,1,0)),V((0,0,1))
colors = dict(Ink='182734', Sea='307C80', Ivory='E8DBB1', Sun='E49536', Rust='A64529')
def linear(s):
    def f(x): return x/12.92 if x < .04045 else ((x+.055)/1.055)**2.4
    return tuple(f(int(s[i:i+2],16)/255) for i in (0,2,4))

def paint(k,code):
    m = bpy.data.materials.new('Skimmer'+k)
    if not m.node_tree: m.use_nodes = True
    m.diffuse_color = (*linear(code),1)
    p=m.node_tree.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value = m.diffuse_color
    p.inputs['Roughness'].default_value = dict(Ink=.33,Sea=.41,Sun=.40).get(k,.58)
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

# Reference proportions model a streamlined coastal animal with an airfoil,
# a ridged filter beak and a pair of long steering vanes.
bones={}
def bone(name,head,tail,parent=None):
    bones[name]=(V(head),V(tail),parent)

bone('Root',(0,0,0),(0,0,5))
bone('Keel',(-9,0,0),(5,0,0),'Root')
bone('Neck',(5,0,0),(15,0,.8),'Keel')
bone('Skull',(15,0,.8),(27,0,1.2),'Neck')
bone('Rudder',(-10,0,.2),(-21,0,.85),'Keel')
for side,suffix in [(-1,'L'),(1,'R')]:
    bone('Sail'+suffix,(-18,side,1),(-34,side*5,1.5),'Rudder')
    bone('Streamer'+suffix,(-34,side*5,1.5),(-54,side*11,3.2),'Sail'+suffix)
    bone('Shoulder'+suffix,(5,side*5,.64),(-2,side*23,1.3),'Keel')
    bone('Forewing'+suffix,(-2,side*23,1.3),(8,side*46,2.9),'Shoulder'+suffix)
    bone('Carpal'+suffix,(8,side*46,2.9),(-.5,side*64,3.2),'Forewing'+suffix)
    bone('Wingtip'+suffix,(-.5,side*64,3.2),(-17,side*77,4.8),'Carpal'+suffix)

def axis_skin(p):
    return blend([(-18,'Rudder'),(-8,'Keel'),(3,'Keel'),(10,'Neck'),(16,'Skull')],p.x)

def hide(p,a):
    if sin(a)<-.27:return 'Ivory'
    if sin(a)>.84 or p.x<-16:return 'Ink'
    return 'Sea'

loft([(-21.4,0,.93,.1,.12),(-19,0,.81,3.29,2.5),(-14,0,.12,4.37,3.81),
      (-10,0,-.34,5.08,4.82),(-3,0,-.57,6.8,6.9),(3,0,-.67,7.16,7.42),
      (7.6,0,-.39,6.51,6.32),(10.4,0,-.1,5.33,4.92),(14.2,0,.91,4.71,4.08),
      (17.5,0,1.61,3.13,2.67),(19.7,0,1.72,.2,.05)],hide,axis_skin,n=22,steps=3)

# A compressed crown and a split rostrum for skimming the surface.
loft([(9.8,0,1,.12,.27),(12.8,0,1.3,4.1,3.64),(16.9,0,1.5,5.43,4.7),
      (20.42,0,1.36,5.11,4.52),(23.4,0,.58,3.87,3.56),(25,0,.05,2.44,2.66),
      (26,0,0,.42,.1)],lambda p,a:'Ivory' if sin(a)<-.37 else 'Ink' if sin(a)<.54 else 'Sea','Skull',n=22,steps=3)
loft([(21.4,0,.16,1.81,.31),(23.5,0,.19,3.86,2.33),(25.7,0,.14,3.2,1.88),
      (29.5,0,-.45,2.52,1.2),(33.4,0,-.97,1.84,.91),(35.37,0,-2.01,1.06,.69),
      (35.55,0,-2.68,.07,.17)],lambda p,a:'Ink' if p.x>33.68 or sin(a)<-.72 else 'Sun',
     'Skull',n=16,steps=2)
loft([(21.4,0,-1.52,.74,.61),(23.2,0,-1.89,3.62,1.43),(26.1,0,-1.95,3.07,.84),
      (31,0,-2.18,2.03,.54),(34,0,-2.48,1.18,.42),(37.8,0,-3.83,.08,.12)],
     lambda p,a:'Ink' if sin(a)>.48 or p.x>34 else 'Rust','Skull',n=14,steps=2)
for side,suffix in [(-1,'L'),(1,'R')]:
    n=V((.37,side,.18)).normalized()
    eye=V((20.68,side*4.61,2.29))
    oval(eye,(1.94,1.46,.43),'Ink','Skull',n,14,7)
    oval(eye+.36*n,(1.16,1.04,.44),'Sun','Skull',n,14,7)
    oval(eye+.61*n+.12*X,(.68,.83,.31),'Ink','Skull',n,12,6)
    oval(eye+.94*n+Z*.32+X*.29,(.15,.15,.054),'Ivory','Skull',n,8,4)
    # Dark orbital mask, white eyebrow, recessed nasal slit.
    tube([(12.3,side*4.1,2.6,.08,.12),(15,side*4.42,3.49,.38,.53),
          (18.7,side*4.51,3.72,.48,.64),(21.21,side*4.21,3.26,.32,.41),
          (22.49,side*3.82,2.84,.04,.11)],'Ivory','Skull',8,2)
    oval((25.65,side*2.84,.84),(1.19,.26,.18),'Ink','Skull',(.28,side,.44),10,5,roll=.16*side)
    for k in range(3):
        x=14.7+k*1.21
        oval((x,side*(4.93+.236*k),1.17-.18*k),(.53,.27,.22),
             'Sun','Skull',(0,side,0),8,4,roll=side*.4)
    # Copper ears function as movable lateral wind vanes.
    loft([(2.17,side*6.4,9.22,.03,.04),(5.6,side*5.84,7.03,.46,.93),
          (10.7,side*4.86,5.88,.71,1.33),(15.1,side*3.81,5.13,1.23,1.36),
          (18.7,side*2.81,4.41,.72,.66)], lambda p,a:'Ink' if p.x<5 else 'Sun' if sin(a)>.28 else 'Rust',
         'Skull',n=10,steps=2)
    # Feet and fluted toes carried flat in the slipstream.
    tube([(-12.35,side*3.24,-4.28,.49,.52),(-8.4,side*3.74,-4.46,.94,.88),
          (-5,side*4.07,-4.49,1.36,1.3),(-3,side*3.6,-4.7,1.15,1.11)],'Ink','Keel',9,2)
    for toe in (-1,0,1):
        tube([(-17+abs(toe),side*(3.47+.93*toe),-3.46,.06,.07),
              (-15.2,side*(3.22+.92*toe),-3.62,.32,.31),
              (-12.01,side*3.3,-4.23,.48,.48),(-10,side*3.3,-4.44,.31,.38)],
             'Rust','Keel',7,2)
    # Forked caudal fins spring from a short central spreader.
    def tail_skin(p):
        return blend([(-41,'Streamer'+suffix),(-30,'Sail'+suffix),(-23,'Sail'+suffix),
                      (-16,'Rudder'),(-10,'Keel')],p.x)
    def tail_color(p,a):
        if p.x<-50:return 'Ink'
        if p.x<-44:return 'Sun'
        if cos(a)*side<-.46:return 'Ivory'
        if sin(a)<-.28:return 'Sea'
        return 'Ink'
    loft([(-55,side*13.5,3.15,.06,.06),(-51,side*12.68,2.83,1.18,.36),
          (-46,side*10.45,2.16,2.45,.51),(-41,side*8.68,1.74,2.72,.67),
          (-34.3,side*6.76,1.51,3.27,.85),(-26.5,side*4.33,1.09,4.31,.97),
          (-20.2,side*2.45,.79,3.81,1.46),(-16,side*1.42,.72,2.1,1.65)],
         tail_color,tail_skin,n=12,steps=3)
    loft([(-44,side*10.1,2.8,.09,.03),(-39,side*8.37,2.35,.29,.23),
          (-28.2,side*5.11,2.18,.58,.26),(-22,side*2.25,1.89,.74,.39),
          (-18,side*1.92,1.93,.41,.21)],'Sea',tail_skin,n=7,steps=2)
    # Body coverts hide the root of the fin and part during turns.
    for i in range(3):
        tip=28.5+i*3.07
        loft([(-tip,side*(.8+i*3.44),1.24,.02,.03),
              (-25,side*(.84+i*2.43),1.76,1.44,.38),
              (-18,side*(.67+i*1.92),2.26,1.79,.66),(-13.44,side*(.43+i*1.63),2.13,1.07,.42)],
             'Sea' if i%2 else 'Ink',tail_skin,n=8,steps=2)


    # Deform one wing per side over four overlapping skeletal segments.
    def wing_skin(p):
        return blend([(3.1,'Keel'),(9,'Shoulder'+suffix),(17,'Shoulder'+suffix),
            (29,'Forewing'+suffix),(40,'Forewing'+suffix),(52,'Carpal'+suffix),
            (59,'Carpal'+suffix),(70,'Wingtip'+suffix)],abs(p.y))
    # Cross-sections run down the span. Use +X as the leading edge on both
    # sides, changing the Z basis for correct face winding.
    axes=(X,-side*Z)
    def section(x,y,z,w,h):
        return (x,side*y,z,w,h)
    def camber(p,a,r):
        # Thin the trailing edge and cup the wing underneath its main spar.
        u=cos(a)
        p.z=r[2]+(p.z-r[2])*(.67+.33*u)+.52*r[4]*(1-u*u)
        p.z+=.72*max(0,-u)**2*sin(r[1]*1.04*side)
        return p
    def wing_color(p,a):
        outer=abs(p.y)
        top=-side*sin(a)>0
        if cos(a)>.83:return 'Ink'
        if outer>52:return 'Ink'
        if 37<outer<46:return 'Sun' if top else 'Rust'
        if 33<outer<=37:return 'Rust'
        if cos(a)<-.67:return 'Ink' if top else 'Sea'
        return 'Sea' if top else 'Ivory'
    loft([section(-1,3,.31,9.16,3.54),section(-2,7,.7,12.47,3.28),
          section(-4.51,15,1.34,12.47,2.65),section(-4.08,23,1.79,12.39,2.11),
          section(-1.45,31,2.2,11.28,1.92),section(1.94,37,2.96,10.94,1.76),
          section(3.27,45,3.48,10.66,1.52),section(2.53,51,3.68,9.13,1.34),
          section(.28,58,3.59,7.69,1.09),section(-4.45,65,3.81,6.4,.87),
          section(-10.22,71,4.33,4.38,.64),section(-17.46,77.57,5.75,.05,.081)],
         wing_color,wing_skin,axes,n=16,steps=3,sculpt=camber)
    # Each finger carries a separate blade beyond the membrane, fanning
    # into a scalloped trailing edge. Tips turn upward at full extension.
    for j,(x,y,z,u,v,w) in enumerate([
        (-4,6,1.03,-23.0,11,3.91),(-4.3,10,1.47,-24.59,16.7,4.12),
        (-5.2,15,1.47,-24.42,22,4.2),(-5.1,20,1.94,-23.31,27.43,4.38),
        (-3.5,25,2.11,-21.2,32.92,4.4),(-1,30,2.46,-18.32,37.87,4.76),
        (.5,35,3.1,-15.91,42.7,4.69),(1.51,40,3.62,-14.43,47.83,4.47),
        (2.03,45,3.94,-14.72,53.1,4.5),(2.11,49.56,4.02,-15.65,58.8,4.58),
        (1.93,54.5,3.76,-17.9,64.68,4.86),(-.5,58.91,3.96,-18.84,69.65,5.24),
        (-3.27,63.5,4.05,-19.16,73.7,5.69),(-6.41,67.49,4.11,-18.78,75.9,5.87)]):
        def fan(t,radius,depth):
            return (x+(u-x)*t,side*(y+(v-y)*t-1.08*sin(pi*t)),z+(w-z)*t*t+.53*sin(pi*t),radius,depth)
        def stripe(p,a):
            frac=(p.x-x)/(u-x)
            if frac>.88 and j in (4,5,6,7,8,9,10):return 'Ivory'
            if .54<frac<.75 and 4<=j<=9:return 'Sun' if j>5 else 'Rust'
            return 'Ink' if j>4 or frac>.65 else 'Sea'
        loft([fan(1,.05,.031),fan(.84,1.92,.26),fan(.62,2.96,.46),
              fan(.34,3.38,.66),fan(.05,2.36,.81)],stripe,wing_skin,n=10,steps=2)
        # Narrow iridescent rib picks up a glint on the downstroke.
        if j%2==0 or j>8:
            shaft=[]
            for t,c in ((.87,.06),(.61,.23),(.29,.24),(.11,.09)):
                xx,yy,zz,_,_=fan(t,0,0)
                shaft.append((xx,yy,zz+.28+.55*(1-t),c,c*.78))
            loft(shaft,'Sea' if j>7 else 'Ink',wing_skin,n=6,steps=2)
    # A raised strip of stiffened leading scales and a solar eye-spot.
    loft([section(5.4,5,2.1,1.11,1.29),section(8.61,11,2.14,1.82,1.74),
          section(7.8,21,2.57,1.58,1.38),section(9.91,30,3.15,1.18,1.23),
          section(13.35,42,3.81,1.19,1.08),section(13.94,46,3.63,.42,.57)],
         'Ink',wing_skin,axes,n=10,steps=3)
    for sign in (-1,1):
        spot=V((1.91,side*43,5.11 if sign>0 else 3.04))
        tilt=V((-.06,side*-.05,sign)).normalized()
        oval(spot,(5.11,5.71,.54),'Rust',wing_skin,tilt,16,5)
        oval(spot+.33*tilt,(4.81,4.17,.41),'Ink',wing_skin,tilt,16,5)
        oval(spot+.58*tilt,(2.94,2.73,.37),'Sun',wing_skin,tilt,14,5)
        oval(spot+.84*tilt+X*.93,(1.38,1.42,.27),'Ivory',wing_skin,tilt,12,5)
    for j in range(6):
        # Leaf-shaped shoulder coverts embedded in the cambered surface.
        y=side*(9.52+3.88*j)
        z=[4.35,4.31,4.20,4.25,4.23,4.28][j]
        x=.65+.43*sin(.91*j)
        tube([(x-4.04,y+side*2.28,z-.12,.07,.03),
              (x-1.5,y+side*.97,z+.15,1.28,.42),
              (x+.63,y,z,1.35,.42),(x+2.69,y-side*.85,z-.49,.28,.19)],
             'Ink',wing_skin,8,2)
        oval((x-1.47,y+side*.95,z+.49),(.95,.48,.2),'Sun' if j<3 else 'Ivory',
             wing_skin,(.03,0,1),8,4,roll=side*-.5)
        # Seen from below, a second line of turquoise chevrons outlines the keel.
        yy=side*(11.1+j*3.84)
        zz=[.31,.61,1.06,1.28,1.46,1.7][j]
        oval((-2.1,yy,zz),(3.15,.91,.49),'Sea',wing_skin,(.03,.1*side,-1),8,4,roll=side*.41)


mesh=bpy.data.meshes.new('Skimmer')
mesh.from_pydata(verts,[],faces)
assert not mesh.validate(), 'Geometry needs repair'
mesh.update()
for m in mats.values(): mesh.materials.append(m)
for j,p in enumerate(mesh.polygons):
    p.use_smooth=True
    p.material_index=list(mats).index(polys[j])
mesh.uv_layers.new(name='Skin').data.foreach_set('uv',[a for pair in uv for a in pair])
animal=bpy.data.objects.new('Skimmer',mesh)
scene.collection.objects.link(animal)
print('Sunskimmer cm',list(animal.dimensions),len(verts),'verts',sum(len(p.vertices)-2 for p in mesh.polygons),'triangles')
rig=bpy.data.objects.new('Armature',bpy.data.armatures.new('SkimmerRig'))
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



# Fold the elbow on recovery while the hand is still following the last beat.
# All controls are authored in rest space and baked to the deformation rig.
def offset(t): return M.Translation(t)
def rot(v,angle): return Q(v,angle).to_matrix().to_4x4()
def posed(t,clip):
    final={}
    a=t*2*pi
    glide=clip=='Glide'
    def impose(n,r,shift=(0,0,0),scale=(1,1,1)):
        head,_,parent=bones[n]
        parent_m=final[parent]@rest[parent].inverted() if parent else M.Identity(4)
        final[n]=parent_m @ offset(head+V(shift)) @ r @ offset(-head) @ rest[n] @ M.Diagonal((*scale,1))
    # The root stays invariant for flock steering. The keel rises against the
    # downstroke. Slow breathing follows the wind during a glide.
    impose('Root',M.Identity(4))
    heave=1.03*sin(a) if glide else -1.71*cos(a-1.02)
    pitch=.037*sin(a) if glide else .068*cos(a-.61)
    bank=.083*sin(a)+.025*sin(2*a) if glide else .017*sin(a)
    inhale=.014*sin(a) if glide else .004*sin(a)
    impose('Keel',rot(X,bank) @ rot(Y,pitch), (0,0,heave), (1+inhale,1,1+inhale))
    scan=.147*sin(a-.8) if glide else .022*sin(a)
    impose('Neck',rot(Y,-pitch*.69) @ rot(Z,scan))
    impose('Skull',rot(Y,-pitch*.38+.049*sin(2*a)*int(glide)) @ rot(X,-bank*.47) @ rot(Z,scan*.49))
    impose('Rudder',rot(Y,.092*sin(a-.43) if glide else -.131*cos(a-.71)) @ rot(Z,.051*sin(a)))
    for side,name in [(-1,'L'),(1,'R')]:
        spread=.105*sin(a-.4)+.033*sin(3*a) if glide else .067*sin(a+.5)
        impose('Sail'+name,rot(Y,-.11*sin(a+.62)) @ rot(Z,-side*spread))
        impose('Streamer'+name,rot(Z,-side*.081*cos(a-.82)) @ rot(Y,-.113*sin(a-1.02)))
        if glide:
            shoulder=.137+.066*sin(a)+side*.038*sin(2*a-.71)
            elbow=-.139+.046*sin(a-.3)
            hand=.088+.059*sin(2*a-.91)
            tips=.135+.109*sin(2*a-1.42)
            fold=.032*(1+cos(a))
            roll=.045*sin(a-.84)
        else:
            # Stroke starts raised. Maximum camber precedes the bottom turn.
            shoulder=.053+.74*cos(a)+.046*cos(2*a)
            elbow=.15*cos(a-.97)-.03
            hand=.354*cos(a-1.71)
            tips=.259*cos(a-2.12)
            fold=max(0,-sin(a+.22))**2
            roll=.188*sin(a-.87)
        impose('Shoulder'+name,rot(X,side*shoulder) @ rot(Z,side*(.209*fold-.061)) @ rot(Y,roll*.4))
        impose('Forewing'+name,rot(Z,-side*.411*fold) @ rot(X,side*(elbow-.175*fold)) @ rot(Y,roll*.48))
        impose('Carpal'+name,rot(Z,side*(.517*fold+.042)) @ rot(X,side*hand) @ rot(Y,roll*.73))
        impose('Wingtip'+name,rot(Z,side*.139*fold) @ rot(X,side*tips) @ rot(Y,roll*.56))
    return final

def animate(clip,steps):
    scene.frame_start=1
    scene.frame_end=steps+1
    action=bpy.data.actions.new('Skimmer'+clip)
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
            p.scale=scale
            for path in ('location','rotation_quaternion','scale'):
                p.keyframe_insert(data_path=path,frame=frame)
    scene.frame_set(1)
    action.use_fake_user=True
    return action

def export(clip):
    walk=clip=='Beat'
    bpy.ops.object.select_all(action='DESELECT')
    rig.select_set(True)
    animal.select_set(walk)
    bpy.context.view_layer.objects.active=rig
    file=EXPORT/('Skimmer'+('' if walk else clip)+'.fbx')
    bpy.ops.export_scene.fbx(filepath=str(file),object_types=({'ARMATURE','MESH'} if walk else {'ARMATURE'}),
        use_selection=True,axis_forward='Y',axis_up='Z',mesh_smooth_type='FACE',
        apply_unit_scale=True,apply_scale_options='FBX_SCALE_UNITS',
        primary_bone_axis='Y',secondary_bone_axis='X',add_leaf_bones=False,
        use_armature_deform_only=True,bake_anim=True,bake_anim_use_all_bones=True,
        bake_anim_use_nla_strips=False,bake_anim_use_all_actions=False,bake_anim_force_startend_keying=True,
        bake_anim_step=1,bake_anim_simplify_factor=0,use_triangles=True)
    print('wrote',file,'frames',scene.frame_end,'size',file.stat().st_size,flush=True)


for clip,steps in [('Beat',30),('Glide',180)]:
    action=animate(clip,steps)
    if clip=='Beat':beat=action
    if '--render-only' not in sys.argv: export(clip)
rig.animation_data.action=beat
scene.frame_end=31
scene.frame_set(10)

# Studio-only surface sheen. Generated coordinates stay attached to the wing
# membrane, including the folded tips. The game supplies its own skin shader.
for name in ('Ink','Sea','Ivory','Sun','Rust'):
    graph=mats[name].node_tree
    shader=graph.nodes.get('Principled BSDF')
    shader.location=(160,30)
    graph.nodes.get('Material Output').location=(476,20)
    def node(which,x,y):
        a=graph.nodes.new('ShaderNode'+which)
        a.location=(x,y)
        return a
    tc=node('TexCoord',-1040,140)
    xy=node('VectorMath',-861,142)
    xy.operation='MULTIPLY'
    xy.inputs[1].default_value=(92.8,155.1,17.3)
    graph.links.new(tc.outputs['Generated'],xy.inputs[0])
    def texture(scale,y):
        tex=node('TexNoise',-633,y)
        tex.inputs['Scale'].default_value=scale
        tex.inputs['Roughness'].default_value=.62
        tex.inputs['Detail'].default_value=4
        graph.links.new(xy.outputs['Vector'],tex.inputs['Vector'])
        return tex
    tint=texture(.39,260)
    pigment=node('ValToRGB',-347,261)
    base=linear(colors[name])
    pigment.color_ramp.elements[0].position=.32
    pigment.color_ramp.elements[0].color=(*(f*.56 for f in base),1)
    pigment.color_ramp.elements[1].position=.68
    pigment.color_ramp.elements[1].color=(*(f*1.32 for f in base),1)
    graph.links.new(tint.outputs['Fac'],pigment.inputs['Fac'])
    graph.links.new(pigment.outputs['Color'],shader.inputs['Base Color'])
    grain=texture(3.27,-61)
    bump=node('Bump',-299,-124)
    bump.inputs['Strength'].default_value=.48
    bump.inputs['Distance'].default_value=.033
    graph.links.new(grain.outputs['Fac'],bump.inputs['Height'])
    graph.links.new(bump.outputs['Normal'],shader.inputs['Normal'])

# A neutral studio, distinct from the five reusable game materials.
scene.world=bpy.data.worlds.new('Overcast coast')
scene.world.color=(.14,.228,.282)
bpy.ops.mesh.primitive_plane_add(size=5000,location=(0,0,-80))
floor=bpy.context.object
floor.data.materials.append(paint('Slate','416474'))
bpy.ops.object.camera_add()
cam=bpy.context.object
scene.camera=cam
cam.data.type='ORTHO'
cam.data.ortho_scale=182
cam.data.clip_end=3000
cam.location=(386,-180,368)
cam.rotation_euler=(V((-7,0,0))-cam.location).to_track_quat('-Z','Y').to_euler()
def light(name,P,hue,power,size):
    lamp=bpy.data.lights.new(name,'AREA')
    lamp.shape='DISK'
    lamp.size=size
    lamp.color=linear(hue)
    lamp.energy=power
    source=bpy.data.objects.new(name,lamp)
    scene.collection.objects.link(source)
    source.location=P
    source.rotation_euler=(V((0,0,0))-source.location).to_track_quat('-Z','Y').to_euler()
light('Sun',(22,-88,171),'FFF4D8',830000,114)
light('Sky',(103,66,32),'D7E5FF',167000,141)
light('Water bounce',(31,-74,-75),'D6ECD9',112000,97)
light('Edge',(-172,47,83),'B8F1FF',970000,118)
scene.render.engine='CYCLES'
scene.cycles.samples=4 if '--quick' in sys.argv else 24
scene.cycles.max_bounces=4
scene.cycles.use_denoising=True
scene.render.resolution_x,scene.render.resolution_y=1750,1090
scene.render.resolution_percentage=55 if '--quick' in sys.argv else 100
scene.render.image_settings.file_format='PNG'
scene.render.filepath='//Skimmer.png'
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
bpy.ops.wm.save_as_mainfile(filepath=str(HERE/'Skimmer.blend'))
if '--no-render' not in sys.argv:
    bpy.ops.render.render(write_still=True)
