"""Build the Reedrunner mesh, rig, six baked actions, studio scene and review render.
Blender 5.3 in background mode, --quick for a draft image or --no-render.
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
    m.oval(center,size,color,normal,n,5)

# The torso, head, shoulders and limbs share a single watertight dermis.
# Individual plates, cheek fans, jaw and hard claws remain independently
# deformable. Fuse only the marked surfaces so the lips can still separate.
join_regions = []
def mark_skin():
    join_regions.append([len(m.vertices),None])
def end_skin():
    join_regions[-1][1] = len(m.vertices)

def sculpt_skin():
    import bmesh
    from mathutils.bvhtree import BVHTree
    from mathutils.geometry import barycentric_transform

    source = bpy.data.meshes.new("Tissue")
    body_indices = [i for a,b in join_regions for i in range(a,b)]
    remap = {old:new for new,old in enumerate(body_indices)}
    old = [m.vertices[i] for i in body_indices]
    triangles,colors = [],[]
    pieces=Surface(hide)
    piece_weights=[]
    move={}
    for i,point in enumerate(m.vertices):
        if i not in remap:
            move[i]=len(pieces.vertices)
            pieces.vertices.append(point)
            piece_weights.append(weights[i])
    corner=0
    for f,color in zip(m.faces,m.paint):
        if f[0] in remap:
            for k in range(1,len(f)-1):
                triangles.append((remap[f[0]],remap[f[k]],remap[f[k+1]]))
                colors.append(color)
        else:
            pieces.faces.append(tuple(move[i] for i in f))
            pieces.paint.append(color)
            pieces.corners.extend(m.corners[corner:corner+len(f)])
        corner+=len(f)
    source.from_pydata(old,[],triangles)
    source.update()
    obj=bpy.data.objects.new("Tissue",source)
    scene.collection.objects.link(obj)
    bpy.context.view_layer.objects.active=obj
    obj.select_set(True)
    source.remesh_voxel_size=.66
    source.remesh_voxel_adaptivity=0.0
    bpy.ops.object.voxel_remesh()
    soften=obj.modifiers.new(name="Subcutaneous tissue", type='SMOOTH')
    soften.factor=.67
    soften.iterations=4
    bpy.ops.object.modifier_apply(modifier=soften.name)
    reduce=obj.modifiers.new(name="Tissue density",type='DECIMATE')
    reduce.ratio=min(1,34000/(len(obj.data.polygons)*2))
    bpy.ops.object.modifier_apply(modifier=reduce.name)
    tree=BVHTree.FromPolygons(old,triangles,all_triangles=True)
    # Project original surface attachment weights barycentrically, then
    # diffuse them over the new topology through the fused joint areas.
    joints=[]
    verts=obj.data.vertices
    neighbors=[[] for _ in verts]
    for edge in obj.data.edges:
        a,b=edge.vertices
        neighbors[a].append(b)
        neighbors[b].append(a)
    for vertex in verts:
        nearest,normal,idx,dist=tree.find_nearest(vertex.co)
        a,b,c=triangles[idx]
        abc=barycentric_transform(nearest,old[a],old[b],old[c],X,Y,Z)
        blend={}
        for j,t in zip((a,b,c),abc):
            for name,strength in weights[body_indices[j]]:
                blend[name]=blend.get(name,0)+max(0,t)*strength
        if not sum(blend.values()): blend=dict(weights[body_indices[a]])
        joints.append(blend)
    for iteration in range(8):
        new=[]
        for i,j in enumerate(joints):
            alpha=.48 if 29<verts[i].co.z<56 else .13
            out={key:amount*(1-alpha) for key,amount in j.items()}
            for other in neighbors[i]:
                for key,amount in joints[other].items():
                    out[key]=out.get(key,0)+amount*alpha/len(neighbors[i])
            new.append(out)
        joints=new
    base=len(pieces.vertices)
    for vertex,d in zip(verts,joints):
        v=vertex.co.copy()
        pieces.vertices.append(v)
        primary=sorted(d.items(),key=lambda item:-item[1])[:4]
        total=sum(a for k,a in primary)
        piece_weights.append([(k,a/total) for k,a in primary])
    for poly in obj.data.polygons:
        nearest,normal,idx,dist=tree.find_nearest(poly.center)
        pieces.faces.append(tuple(base+j for j in poly.vertices))
        pieces.paint.append(colors[idx])
        # Skin detail is triplanar in the game. Provide local box-projected
        # coordinates for material previews and nondegenerate FBX tangents.
        n=poly.normal
        axis=max(range(3),key=lambda i:abs(n[i]))
        for j in poly.vertices:
            p=verts[j].co
            pieces.corners.append((p[(axis+1)%3]/256+.50,p[(axis+2)%3]/256+.50))
    print("Connected skin",len(verts),"vertices",len(obj.data.polygons),"faces",flush=True)
    bpy.data.objects.remove(obj,do_unlink=True)
    return pieces,piece_weights

def leaf_scute(origin, normal, length, width, rise, color, rim=dark):
    # Low overlapping keels taper towards the tail. The asymmetric edge
    # scoops water off the shelf of the next scute.
    up=V(normal).normalized()
    across=up.cross(X).normalized()
    along=across.cross(up)
    def ring(t,w,h,c):
        return (*(V(origin)+along*(t*length)+up*c*rise),width*w,rise*h)
    m.loft([ring(-.75,.11,.05,.66),ring(-.48,.66,.16,.54),
            ring(-.12,1,.39,.35),ring(.24,.82,.31,.14),ring(.49,.14,.09,-.09)],
           lambda t,a: rim if sin(a)<.18 else color,(across,up),n=8,steps=1)

# Unbroken tail, hips, waist, scapular ridge and throat. A compressed paddle
# supports steering in water, while the ventral surface is countershaded.
sections=[(-115,0,35,.15,.15),(-111,0,34,.72,1.6),(-104,0,32,1.4,2.6),
    (-96,0,30,1.9,2.45),(-86,0,30.5,2.5,2.65),(-78,0,32.5,2.9,3.7),
    (-65,0,37,3.9,4.8),(-56,0,40,5.2,6.1),(-44,0,44.4,8.2,8.4),
    (-36,0,46.8,11.7,11.6),(-28,0,47.8,14.5,14.5),(-22,0,47.8,15,15.1),
    (-14,0,47,14.7,14.3),(-6,0,46.1,14.5,14.05),(4,0,45.1,15.7,16),
    (13,0,45.6,16.6,17.7),(21,0,46.3,15.9,17.6),(28,0,48.1,13.5,15.3),
    (32,0,51,10.9,13),(36,0,55.4,9.25,11.45),(41,0,59,8.6,10.35),
    (45,0,61.7,8.7,9.3),(49,0,63,7,7.4),(54,0,64,1.2,2.4)]
profile = spline(sections,5)
def trunk_color(t,a):
    p=sin(a)
    if p<-.58: return light
    if p<-.43: return scale
    if p>.62: return dark
    return hide
mark_skin()
m.strip(profile,trunk_color,n=48)
bind(back)
end_skin()

# Flattened caudal paddle with recessed webbing between tapered rays.
m.loft([(-115,0,35,.18,.34),(-107,0,35,.63,3.57),(-100,0,34.3,.83,4.6),
        (-94,0,33.3,.91,4.46),(-82,0,33,.76,2.62),(-71,0,34.4,.85,1.4)],
        lambda t,a: red if sin(a)>.64 else dark,n=12)
for x in range(-109,-83,3):
    z=min(profile,key=lambda p:abs(p[0]-x))[2]
    h=3.3+3.8*sin(pi*(x+110)/29)
    m.loft([(x-3,0,z+h,.10,.10),(x-1.8,0,z+h*.81,.73,.51),(x,0,z+1.84,1.37,.87)],
           lambda t,a: horn if t<.5 else scale,n=7,steps=2)
bind(back)

def armor(x):
    if x< -36 or x>29: return back
    return 'PlateHip' if x< -13 else 'PlateBack' if x<9 else 'PlateChest'
for j,x in enumerate(range(-72,35,4)):
    px,_,cz,w,h=min(profile,key=lambda p:abs(p[0]-x))
    z=cz+h
    r=.55+min(w/14,1.24)
    height=2.47 + (6.8+.84*cos(.86*j))*max(0,1-abs(21-x)/31) + .62*sin(j*1.28)
    # Thick keratinized roots carry a thin contrasting crest at the tip.
    m.loft([(x-3-height*.53,0,z+height,.12,.12),(x-2.25,0,z+height*.62,.55*r,height*.28),
            (x-1,0,z+height*.42,.89*r,height*.34),(x+.5,0,z+1,1.19*r,height*.48),
            (x+1.92,0,z-1.1,.42,.72)],
            lambda t,a: red if t<.18 else horn if t<.24 or (t>.54 and sin(a)<0) else dark,n=10,steps=2)
    for s in (-1,1):
        origin=V((px,s*w*.24,cz+.965*h-.18))
        leaf_scute(origin,(0,s*.29,1),4.38,1.94,1.34,scale if j%4 else horn)
    bind(armor(x))

# A lateral sensory stripe fades down the tail. Alternating scutes break
# its upper silhouette. Smaller pebble scales nest between adjacent rows.
for side in (-1,1):
    for i,x in enumerate(range(-82,37,3)):
        px,_,z,w,h=min(profile,key=lambda p:abs(p[0]-x))
        for j in range(3):
            a=.40+j*.308+.097*sin(.29*x+.32*j)
            n=V((0,side*cos(a),sin(a)))
            c=V((px+.66*(j%2),side*w*cos(a),z+h*sin(a)))
            length=rnd.uniform(2.76,3.62)
            width=rnd.uniform(1.3,2)*min(1,w/8)
            color=scale if (i+j)%5==0 else dark if j>0 or i%2 else hide
            leaf_scute(c-n*.33,n,length,width,1.36 if j>0 else 1.01,color)
            bind(back)
        if i%2==0:
            a=.12+.09*sin(x*.23)
            n=V((0,side*cos(a),sin(a)))
            c=V((px,side*w*cos(a),z+h*sin(a)))
            pad(c-n*.13,(2.57+.56*sin(x),1.19+.16*sin(.85*x),.65),n,dark)
            pad(c+n*.34+X*.34,(1.15+.35*cos(x),.57+.1*cos(x),.36),n,light,8)
            pad(c+n*.66+X*.79,(.48,.28,.16),n,horn,7)
    for i in range(68):
        px,_,z,w,h=rnd.choice(profile[37:98])
        a=rnd.uniform(-.39,.52)
        size=rnd.uniform(.23,.76)
        pad((px,side*w*cos(a),z+h*sin(a)),(size*1.22,size*.76,.19),(0,side*cos(a),sin(a)),
            rnd.choice([scale,dark,light]),6)
bind(back)


# Upper cranium, tear ducts, brow bones, rimmed nares and keratin cutting edge.
mark_skin()
m.loft([(38,0,61,.4,.5),(43,0,63.6,8,8.6),(49,0,64.8,11.5,10.25),
        (54,0,65.25,12.35,10.55),(58,0,65.4,11.6,9.3),(63,0,64,9,6.45),
        (68,0,63.2,8.25,4.8),(74,0,62.3,6.46,3.46),(77,0,62,2.55,2.4),
        (77.3,0,61.3,.2,.1)],lambda t,a: scale if sin(a)>.66 else
            light if sin(a)<-.52 else hide,n=36,steps=4)
end_skin()
m.loft([(57,0,59.4,4,.5),(61,0,59.4,9.65,1.06),(67,0,59.4,8.53,.63),
        (72,0,59.6,7.75,.47),(76,0,59.56,5.84,.6),(78,0,59.4,.3,.2)],black,n=20)
m.loft([(65,0,61.3,4,.3),(69,0,61.85,8.33,2.15),(73,0,61.9,7.86,2.47),
        (76,0,61.3,6.55,1.87),(78,0,60.7,3.67,1.28),(78.8,0,59.45,.1,.2)],
        lambda t,a: horn if t>.38 else dark,n=24)
for s in (-1,1):
    c=V((72,s*5.2,63.95))
    n=V((.12,s*.44,.91)).normalized()
    pad(c,(2.45,1.1,.67),n,scale,15)
    pad(c+n*.53,(1.62,.66,.34),n,black,15)
    for i in range(5):
        x=68.5+i*1.65
        pad((x,s*(8.3-.16*i*i),61.8),(0.32,.26,.2),(.2,s,.15),black)
    # The eyeball is framed by a dark limbus and a folding upper lid.
    n=V((.37,s,.18)).normalized()
    u=(X-X.dot(n)*n).normalized()
    v=Z-u*Z.dot(u)-n*Z.dot(n)
    v.normalize()
    c=V((57.5,s*10.64,68.17))
    pad(c,(4.27,3.58,1.21),n,dark,20)
    pad(c+n*.46,(3.43,2.87,1.31),n,horn,20)
    pad(c+n*.81,(2.85,2.43,1.91),n,black,22)
    pad(c+n*1.31,(2.14,2.01,1.63),n,eye,24)
    # Small radial tines break the otherwise circular iris.
    for j in range(18):
        angle=2*pi*j/18
        radial=u*cos(angle)+v*sin(angle)
        spot=c+n*2.37+radial*(1.53+.076*cos(j*1.8))
        pad(spot,(.087,.096,.16),n+radial*.67,horn if j%3 else light,6)
    pad(c+n*2.31,(.92,1.51,.92),n,black,22)
    pad(c+n*3.04+v*.59+u*.33,(.23,.21,.17),n,ivory,9)
    pad(c+n*2.93+v*.72-u*.12,(.12,.12,.12),n,ivory,7)
    # A broad lid sweeps over the eyeball during blinks. Bind separately
    # so this cap can rotate around the optical center.
    bind("Head")
    def lid(a,d):
        return c+n*.61 + (n*cos(a)+v*sin(a))*(2.88*cos(d))+u*(3.13*sin(d))
    for j in range(5):
        a=radians(44+17*j)
        m.loft([(*lid(a,k*.26),.41 if j==0 else .56,.39 if j==0 else .64) for k in range(-5,6)],
               dark if j==0 else hide,(Y,Z),n=7,steps=1)
    bind("LidL" if s<0 else "LidR")
    m.loft([(48,s*9.85,69.72,1.24,1.21),(52,s*10.8,71.14,2.41,1.51),
            (55.78,s*11.56,71.72,2.06,1.24),(59.5,s*11.27,70.83,1.74,.89),
            (62.3,s*8.62,68.8,.52,.26)],hide,n=14)
    m.loft([(48,s*10.26,66,1,1),(54,s*11.72,65.3,1.44,.81),
            (59,s*10.45,65.62,1.13,.58),(64,s*8.55,64,.66,.26)],dark,n=10)
    for j in range(2):
        for i in range(9):
            x=49+i*1.58
            y=11.6-.043*(52-x)**2
            leaf_scute((x,s*y,61.67+j*1.67+rnd.uniform(-.28,.28)),(.16,s,-.3),1.64,.9,1.26,
                rnd.choice([light,scale,hide]))
    for i in range(4):
        y=10.8-.28*i
        m.loft([(43-1.1*i,s*(y-1),67-1.66*i,.35,.35),(45.6-i*.96,s*y,66.5-i*1.7,1,.47),
                (50-i*.44,s*(y+.5),66-i*1.7,.24,.26)],dark,n=8)
    # Interlocking keratin ridges grip fruit and flash in an open display.
    for i in range(6):
        x=61.5+i*2.46
        y=8.58-.17*i-.083*i*i
        z=59.41
        ht=1.05+.84*cos(i*1.2)**2
        m.loft([(x-.41,s*y,z-ht,.1,.09),(x,s*y,z-.64,.68,.41),
                (x+.05,s*(y-.29),z+.38,.8,.63)],ivory,(X,Y),n=8,steps=2)
bind("Head")
# Mobile mandible, tongue and lips.
m.loft([(48,0,57,2,2),(52,0,57.2,10.3,4.3),(57,0,57,10.8,3.95),
        (63,0,56.8,9.75,2.76),(71,0,57.44,7.41,2.05),(76,0,57.75,4.65,1.7),
        (77.3,0,58,.24,.3)],lambda t,a: light if t<.72 else horn,n=28)
m.loft([(54,0,59.3,2,.19),(60,0,59.91,10.65,.51),(67,0,59.47,8.55,.59),
        (73,0,59.26,6.67,.39),(76,0,59.18,.36,.19)],horn,n=18)
m.loft([(56,0,59.9,.5,.27),(63,0,60,6.42,.68),(69,0,59.8,5.16,.58),
        (74,0,59.63,.29,.11)],red,n=16)
bind("Jaw")


# Cheek fans wave independently. Paired laminae flank each rachis, with
# overlapping, shorter coverts protecting the root.
for s in (-1,1):
    for j in range(6):
        x,y,z=49.1,10.2,70.8-1.96*j
        length=18+10*sin(.65*j)+1.7*cos(j*.81)
        spread=6.7+1.86*j
        rise=14.6-4.77*j
        def frond(t,depth=0):
            return (x-length*t,s*(y+spread*t+1.95*sin(t*pi)+depth),
                    z+rise*t+2.46*sin(t*pi)-.67*sin(t*pi*2))
        m.loft([(*frond(1),.059,.066),(*frond(.83),.41,.89),(*frond(.55),.72,2.07),
                (*frond(.31),1.11,2.24),(*frond(.14),1.32,1.08),(*frond(0),1.54,1.21)],
                lambda t,a: light if t<.07 else horn if t<.14 or t>.78 else red,n=12)
        # Both sides have a visible shaft when viewed from behind.
        m.loft([(*frond(.93),.29,.09),(*frond(.58),.86,.18),(*frond(.32),1.28,.27),
                (*frond(0),1.59,.71)],dark,n=8,steps=2)
        for i in range(8):
            t=.18+.078*i
            a,b=frond(t+.105),frond(t)
            rise_here=1.73*sin(pi*t)
            for up in (-1,1):
                m.loft([(a[0],a[1]+s*.29,a[2]+up*rise_here,.095,.12),
                    ((a[0]+b[0])*.5,(a[1]+b[1])*.5+s*.74,(a[2]+b[2])*.5+up*rise_here*.52,.14,.115),
                    (b[0],b[1]+s*.93,b[2],.11,.076)],light if i%5==0 else horn,n=5,steps=1)
        m.loft([(*frond(.49,1),.09,.12),(*frond(.26,1.47),.78,1.42),
                (*frond(.14,1.38),1.12,1.62),(*frond(.01,1),1.28,.76)],
                lambda t,a: red if t<.25 else dark if t<.51 else hide,n=8,steps=2)
    bind('FanL' if s<0 else 'FanR')

# Rest skeleton. Every leg shares the same analytic solution in bind pose and
# in the six actions. Hind knees point forward, fore elbows point back.
bone = {}
def segment(name, a, b, parent=None):
    bone[name]=(V(a),V(b),parent)

segment("Root",(0,0,0),(0,0,11))
segment("Pelvis",(-25,0,43),(-12,0,46),"Root")
segment("Spine",(-12,0,46),(11,0,46),"Pelvis")
segment("Chest",(11,0,46),(27,0,49),"Spine")
segment("Neck",(27,0,49),(45,0,62),"Chest")
segment("Head",(45,0,62),(76,0,62),"Neck")
segment("Jaw",(52,0,58),(76,0,58),"Head")
segment("FanL",(49,-10,66),(25,-24,67),"Head")
segment("FanR",(49,10,66),(25,24,67),"Head")
segment("Tail1",(-31,0,47),(-50,0,42),"Pelvis")
segment("Tail2",(-50,0,42),(-66,0,36),"Tail1")
segment("Tail3",(-66,0,36),(-81,0,31),"Tail2")
segment("Tip",(-81,0,31),(-113,0,34),"Tail3")
for sign in (-1,1):
    normal=V((.37,sign,.18)).normalized()
    center=V((57.5,sign*10.64,68.17))+normal*.61
    segment('LidL' if sign<0 else 'LidR',center,center+(X-X.dot(normal)*normal).normalized()*2.5,'Head')
for name,x,parent in [('PlateHip',-24,'Pelvis'),('PlateBack',-1,'Spine'),('PlateChest',19,'Chest')]:
    _,_,z,_,h=min(profile,key=lambda p:abs(p[0]-x))
    segment(name,(x,0,z+h-1.35),(x,0,z+h+5),parent)

def leg_points(shoulder,paw,fore):
    # Solve the first two links as an elbow. The short hock follows the
    # direction of the lower limb to reduce the wrist torque at extension.
    dx=paw.x-shoulder.x
    bend=-1 if fore else 1
    swing=min(1,max(0,(paw.z-3.15)/10))
    hx=min(12.8,max(-12.8, -dx*.32-bend*(2.9+8.5*swing)))
    hock=paw+V((hx,0,sqrt(14**2-hx**2)))
    d=hock-shoulder
    dlen=d.length
    l1,l2=(19.7,21.6) if fore else (21.6,22.45)
    proj=(l1**2-l2**2+dlen**2)/(2*dlen)
    up=sqrt(max(.0,l1**2-proj**2))
    outward=1 if shoulder.y>0 else -1
    normal=V((-d.z,0,d.x)).normalized()*bend
    splay=Y-d.normalized()*Y.dot(d.normalized())
    target=shoulder+d.normalized()*proj+(normal+.31*outward*splay).normalized()*up
    return [shoulder,target,hock,paw,paw+V((10,0,-1))]

limbs={}
for fore in (False,True):
    for side in (-1,1):
        name=('F' if fore else 'H')+('l' if side<0 else 'r')
        parent="Chest" if fore else "Pelvis"
        x=25 if fore else -25
        y=side*(12.8 if fore else 13.1)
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
        bulk=.96 if fore else 1.13
        limb_section=spline([(*d,2,2.8),span(d,c,.18,3.6,2.74),span(d,c,.53,2.19,1.95),
                span(d,c,.8,2.56,2.29),(*c,4,3.2),span(c,b,.21,4.82,3.4),
                span(c,b,.45,5.1,3.7),span(c,b,.81,5.4,4.2),(*b,6.34,4.8),
                span(b,a,.26,8.1*bulk,5.61),span(b,a,.56,9.47*bulk,6.12),
                (*a,9.9*bulk,6.23),(x-.8,y*.94,48,8.7*bulk,6.31),
                (x-1.6,y*.88,54,6.25,4.31),(x-1.9,y*.79,58.1,1.12,.81)],
                4)
        mark_skin()
        m.strip(limb_section,legpaint,axes=None,n=20)
        # Deform an entire cross section as one ring to keep volume at bends.
        def limb_weights(z):
            return curve_weights(z,[(3,name+"Foot"),(7,name+"Hock"),(c.z-3,name+"Hock"),
                    (c.z+4,name+"Lower"),(b.z-3.4,name+"Lower"),(b.z+4,name+"Upper"),
                    (43,name+"Upper"),(57,parent)])
        for section in limb_section:
            weights.extend([limb_weights(section[2])]*20)
        # Bony prominences at ankle and knee.
        pad(c,(3.12,3.06,3.4),Z,dark if fore else scale,16)
        pad(b,(5.1,4.65,4.7),Z,hide,16)
        end_skin()
        # A line of flattened protective plates covers the ankle and thigh.
        for i in range(4):
            t=.2+i*.16
            p=d.lerp(c,t)
            pad(p+V((0,side*2.11,0)),(2.02,1.21,.57),(0,side,0),horn if i%2 else scale,8)
        for i in range(4):
            p=b.lerp(a,.27+i*.2)
            pad(p+V((0,side*5.95,0)),(2.81,1.06,.57),(0,side,0),dark)
            pad(p+V((.79,side*6.36,.02)),(.71,.46,.22),(0,side,0),light)
        def weight_leg(v):
            return curve_weights(v.z,[(3,name+"Foot"),(7,name+"Hock"),(c.z-2,name+"Hock"),
                    (c.z+3,name+"Lower"),(b.z-2,name+"Lower"),(b.z+3,name+"Upper"),
                    (42,name+"Upper"),(56,parent)])
        bind(weight_leg)
        pad(d+V((1,0,.238)),(5.22,4.55,3.32),Z,dark,18)
        for i in (-1,0,1):
            dx=d.x+11.6-abs(i)*2.46
            dy=y+i*4.9
            m.loft([(d.x-.5,y+i*2.2,3,1.85,1.87),(d.x+3,y+i*3.5,2.43,2.45,2.31),
                    (dx-3,dy-i*.37,2.045,2.02,1.91),(dx-1.37,dy,2.045,1.84,1.99),
                    (dx,dy,1.75,.86,.75)],lambda t,a: horn if sin(a)<-.31 else dark,n=12,steps=3)
            m.loft([(dx-2.28,dy,2.55,1.16,1.13),(dx,dy,2.41,1.21,1.14),
                    (dx+1.82,dy+i*.24,1.7,.81,.78),(dx+2.75,dy+i*.45,.36,.1,.17)],
                    lambda t,a: horn if t<.23 else ivory,n=10)
            for j in range(3):
                pad((dx-2.3-j*1.46,dy-.18*i*j,3.67),(1,1.74,.42),Z,horn)
        bind(name+"Foot")

m,weights=sculpt_skin()
body=m.finish("Reed")
armdata=bpy.data.armatures.new("ReedSkeleton")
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
    walk,run,idle,feed,bite,brace=[clip==s for s in ('Walk','Run','Idle','Feed','Bite','Brace')]
    pace=walk or run
    a=2*pi*t
    def ramp(x0,x1):
        return smooth((t-x0)/(x1-x0))
    def pulse(x0,x1,x2,x3):
        return ramp(x0,x1)*(1-ramp(x2,x3))
    reach=pulse(.02,.36,.66,.99) if feed else 0
    coil=pulse(.02,.16,.16,.36) if bite else 0
    strike=pulse(.17,.405,.46,.90) if bite else 0
    gape=pulse(.02,.23,.27,.43) if bite else 0
    flare=1 if brace else pulse(.035,.24,.58,.92) if bite else 0
    bob=sin(2*a-1.08) if walk else sin(a-.84) if run else 0
    breath=.65*sin(a)+.21*sin(2*a-.12) if idle or brace else 0
    gaze=(pulse(.12,.26,.43,.62)-.57*pulse(.64,.78,.81,.99)) if idle else 0
    blink=pulse(.30,.325,.34,.38) if idle else pulse(.61,.66,.68,.75) if feed else .56*strike
    transforms={}
    def turn(name, pitch=0, yaw=0, roll=0, offset=V((0,0,0))):
        p,_,parent=bone[name]
        rot=Q(Z,radians(yaw))@Q(Y,radians(pitch))@Q(X,radians(roll))
        transforms[name]=transforms.get(parent,M.Identity(4))@M.Translation(offset)@place(p,rot)
    turn("Root")
    pelvis_z=(1.14 if walk else 2.17)*bob-6.8*reach+.51*breath-2*coil-2.6*strike-6.4*brace
    # Shift weight into the planted forefoot and counterbalance with the tail.
    roll=1.5*sin(a-.14) if walk else .72*sin(a+.6) if run else .37*breath
    sway=.7*cos(a+.17) if walk else .53*sin(a-.24) if run else .2*sin(a)
    turn("Pelvis",pitch=2.41*cos(a) if run else 0,yaw=sway,roll=roll,
         offset=V((8.21*strike-4.5*coil,sway,pelvis_z)))
    turn("Spine",pitch=-.75*breath-.53*bob+3.1*reach+.82*strike,yaw=-1.1*sway)
    turn("Chest",pitch=.72*breath+4.1*reach+2.3*strike+1.6*brace,
         roll=-1.42*roll,offset=V((1.1*strike,0,.76*breath)))
    turn("Neck",pitch=1.1*cos(a)+33*reach+16*strike-8.1*coil+14*brace+2.71*gaze,
         yaw=6.9*gaze-1.6*sin(a),offset=V((3.73*strike-1.64*coil,0,-1.9*strike)))
    turn("Head",pitch=(1.18 if run else .69)*sin(a)+17*reach-14*gape-7*strike-6.71*brace-2.4*gaze,
         yaw=9.02*gaze-2*cos(a),roll=2.1*gaze)
    turn("Jaw",pitch=-.66+reach*(8-7*cos(4*a))+.31*sin(a)+29.1*gape+2.1*brace)
    for i,name in enumerate(('PlateHip','PlateBack','PlateChest')):
        turn(name,pitch=-(3+1.3*i)*flare+.42*sin(a-.43*i))
    for side in (-1,1):
        lid="LidL" if side<0 else "LidR"
        p,_,parent=bone[lid]
        n=V((.37,side,.18)).normalized()
        tangent=(X-X.dot(n)*n).normalized()
        transforms[lid]=transforms['Head']@place(p,Q(tangent,radians(-side*(92*blink+3.1*flare))))
        flutter=1.43*sin(3*a+.35*side) if pace else .65*sin(2*a+side)
        turn("FanL" if side<0 else "FanR",pitch=2.11*sin(a-.7)+flutter+4*flare,
             yaw=side*(2.8*cos(a+.21)-9*reach-23*flare+4*gaze*side),
             roll=side*(2.4*sin(2*a)+6*flare))
    for i,name in enumerate(("Tail1","Tail2","Tail3","Tip")):
        # Wave lag increases distally. The tip lifts as the head drops.
        lag=a-.51*i
        swing=(3.2+i*1.25) if walk else (2+i*.67) if run else (3.1+i*1.11)
        turn(name,pitch=.24+(1.25 if pace else .72)*sin(lag)+1.4*reach+1.21*strike
             +1.31*brace+2.6*run*cos(lag-.2),yaw=swing*cos(lag+.26)+2.1*sin(2*lag)*idle-3.51*gaze)
    for key,(fore,side,parent,rest) in limbs.items():
        hip=transforms[parent]@rest[0]
        foot=rest[3].copy()
        toe=0
        if brace:
            foot.y+=side*(5.8 if fore else 4.1)
            foot.x+=3.4 if fore else -5.8
        if pace:
            ph=(t+((.04 if side<0 else .20)+(.46 if fore else 0) if run else
                    (.50 if side<0 else 0)+(.23 if fore else 0)))%1
            duty=.52 if walk else .287
            length=116 if walk else 226
            if ph<=duty:
                foot.x+=length*(.5*duty-ph)
            else:
                u=(ph-duty)/(1-duty)
                # Contact and swing share the same rearward derivative at
                # both ends. Each planted paw follows a straight level track.
                foot.x+=length*(smooth(u)-.5*duty-u*(1-duty))
                height=sin(pi*u)**2
                foot.z+=(8.85 if walk else 13.26)*height
                foot.y+=side*(3 if fore else 5)*height
                toe=radians(17)*height*cos(pi*u)
        pts=leg_points(hip,foot,fore)
        for j,suffix in enumerate(('Upper','Lower','Hock','Foot')):
            r=rest[j+1]-rest[j]
            new=pts[j+1]-pts[j]
            rot=r.rotation_difference(new) if j<3 else Q(Y,toe)
            transforms[key+suffix]=M.Translation(pts[j]) @ rot.to_matrix().to_4x4() @ M.Translation(-rest[j])
    return transforms

def bake(clip,frames):
    action=bpy.data.actions.new('Reed'+clip)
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
    fname='Reed'+('' if clip=='Walk' else clip)+'.fbx'
    if '--review' in sys.argv: return action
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

for action,frames in (('Walk',30),('Idle',90),('Run',30),('Feed',45),('Bite',18),('Brace',36)):
    bake(action,frames)
arm.animation_data.action=bpy.data.actions['ReedWalk']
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
camera.data.ortho_scale = 216
camera.data.clip_end = 5000
camera.location = (397,-713,196)
camera.rotation_euler = (V((-12,0,39))-camera.location).to_track_quat('-Z','Y').to_euler()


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
scene.cycles.samples  = 4 if '--quick' in sys.argv else 28
scene.cycles.max_bounces = 3
scene.cycles.use_denoising = True
scene.render.resolution_x, scene.render.resolution_y = 2176, 1196
scene.render.resolution_percentage = 50 if '--quick' in sys.argv else 100
scene.render.image_settings.file_format = 'PNG'
scene.render.filepath = '//Reed.png'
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
    scene.render.filepath=str(OUTPUT/'ReedReview.png')
else:
    bpy.ops.wm.save_as_mainfile(filepath=str(OUTPUT/'Reed.blend'))
if '--no-render' not in sys.argv:
    bpy.ops.render.render(write_still=True)





