"""Build the Reedrunner mesh, rig, eight baked actions, studio scene and review render.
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
        assert not mesh.validate(verbose=True), 'Geometry needs repair'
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
# Track attachments while drawing them. Their footings are refitted to
# the fused skin before export so joint movement carries their roots.
ridges = []
def attach(begin, center, axis, inset):
    ridges.append((begin,len(m.vertices),V(center),V(axis).normalized(),inset))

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
    source.remesh_voxel_size=.52
    source.remesh_voxel_adaptivity=0.0
    bpy.ops.object.voxel_remesh()
    soften=obj.modifiers.new(name="Subcutaneous tissue", type='SMOOTH')
    soften.factor=.67
    soften.iterations=6
    bpy.ops.object.modifier_apply(modifier=soften.name)
    reduce=obj.modifiers.new(name="Tissue density",type='DECIMATE')
    reduce.ratio=min(1,55600/(len(obj.data.polygons)*2))
    bpy.ops.object.modifier_apply(modifier=reduce.name)
    # Shallow transverse flexion folds taper along either side of the
    # throat, armpits and haunches. Their pigment remains in the surface.
    from math import exp
    normals=[v.normal.copy() for v in obj.data.vertices]
    for vertex in obj.data.vertices:
        v=vertex.co
        x,y,z=v.x,abs(v.y),v.z
        relief=0.
        if x>26 and z<62:
            fold=sin(1.94*x+1.31*z+.22*y)-.4*cos(3.88*x+2.62*z+.44*y)
            relief+=.22*fold*exp(-((x-38)/9)**2-((z-48)/8.5)**2)
        if 3<y<21 and z>27:
            bend=sin(2.27*x+.33*z+.23*y+.75*sin(.39*z))
            relief+=.19*bend*exp(-((x+8)/5.1)**2-((z-39)/8.6)**2)
            muscle=sin(1.51*x-.48*z-.78*cos(.26*z))
            relief+=.15*muscle*exp(-((x-14)/4.7)**2-((z-41)/9.5)**2)
        if relief: vertex.co+=normals[vertex.index]*relief
    obj.data.update()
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
    for iteration in range(11):
        new=[]
        for i,j in enumerate(joints):
            alpha=.48 if 29<verts[i].co.z<56 else .13
            out={key:amount*(1-alpha) for key,amount in j.items()}
            for other in neighbors[i]:
                for key,amount in joints[other].items():
                    out[key]=out.get(key,0)+amount*alpha/len(neighbors[i])
            new.append(out)
        joints=new
    # Use the actual surface at the attachment, including the shoulder and
    # hip volumes which can hide the narrow original body loft. Sample bind
    # weights on this same surface for each small rigid scale.
    shell=BVHTree.FromPolygons([v.co for v in verts], [tuple(p.vertices) for p in obj.data.polygons])
    fitted=0
    for start,end,c,n,burial in ridges:
        nearest,normal,idx,distance=shell.ray_cast(c+n*8,-n,12)
        if idx is None or normal.dot(n)<.37:
            continue
        delta=nearest-c-n*burial
        if delta.length>7.8: continue
        names={}
        for j in obj.data.polygons[idx].vertices:
            rate=1./(.13+(verts[j].co-nearest).length)
            for name,w in joints[j].items():
                names[name]=names.get(name,0)+rate*w
        best=sorted(names.items(),key=lambda elem:-elem[1])[:4]
        total=sum(amount for name,amount in best)
        if total<.01: continue
        blend=[(name,w/total) for name,w in best]
        for k in range(start,end):
            pieces.vertices[move[k]]+=delta
            piece_weights[move[k]]=blend
        fitted+=1
    print("Fitted",fitted,"of",len(ridges),"dermal elements",flush=True)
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
sections=[(-118,0,38,.18,.21),(-113,0,35,.84,1.8),(-104,0,31,1.61,2.4),
    (-96,0,29.8,2.23,2.7),(-86,0,30.5,2.71,3.22),(-78,0,32.5,3.7,4.39),
    (-65,0,37,5.08,5.6),(-56,0,40,6.77,7.28),(-44,0,44.2,9.65,9.76),
    (-36,0,46.5,12.82,12.91),(-28,0,47.25,14.8,15.22),(-22,0,47.4,14.5,15.78),
    (-14,0,47,13.26,14.63),(-6,0,46.1,13.8,14.5),(4,0,44.95,15.7,17),
    (13,0,45.6,16.45,18.81),(21,0,47.1,15.82,18.53),(28,0,49,13.28,16.93),
    (32,0,51.51,11.25,14.63),(36,0,55.3,9.72,12.36),(41,0,59,8.76,10.56),
    (45,0,61.7,8.8,9.5),(49,0,63,7,7.4),(54,0,64,1.2,2.4)]
profile = spline(sections,5)
def trunk_color(t,a):
    x=profile[round(t*(len(profile)-1))][0]
    p=sin(a)
    # Fragmented bands are broad at the rump and narrow across the flanks.
    edge=.074*sin(.24*x)+.042*sin(.85*x+p*4)
    if p<-.54+edge: return light
    if p<-.39+edge: return scale
    band=cos(.46*x+2.46*p+.65*sin(.113*x)+.36*sin(8*p+x*.19))
    if p>.59+edge or band>.54-.41*p: return dark
    if band<-.72 and p>.23: return scale
    return hide
mark_skin()
m.strip(profile,trunk_color,n=64)
bind(back)
end_skin()

# The flattened, upturned rudder is continuous with the tail. Stiff spines
# bow aft along the edge and disappear inside the dense tail root.
m.loft([(-119,0,38.9,.1,.12),(-111,0,38.2,.76,3.71),(-103,0,35.5,1.35,5.73),
        (-94,0,33.7,1.21,6.21),(-84,0,34.57,1,4.0),(-73,0,36.2,1.4,1.1)],
        lambda t,a: light if sin(a)>.97 else red if sin(a)>.65 else dark,n=20)
for i,x in enumerate(range(-111,-78,3)):
    _,_,z,w,h=min(profile,key=lambda p:abs(p[0]-x))
    peak=41.6-.083*(x+111)-.0036*(x+97)**2
    m.loft([(x-4.35,0,peak,.10,.10),(x-2.13,0,peak-2,1.14,.56),(x,0,z+h*.67,w*.95,1.16)],
           lambda t,a: horn if t<.5 else scale,n=8,steps=2)
bind(back)

def armor(x):
    if x< -36 or x>29: return back
    return 'PlateHip' if x< -13 else 'PlateBack' if x<9 else 'PlateChest'
for j,x in enumerate(range(-72,35,4)):
    px,_,cz,w,h=min(profile,key=lambda p:abs(p[0]-x))
    z=cz+h
    r=.55+min(w/14,1.24)
    height=2.75 + (8.1+1.18*cos(.86*j))*max(0,1-abs(21-x)/27) + 1.85*max(0,1-abs(-25-x)/17) + .74*sin(j*1.28)
    # Thick keratinized roots carry a thin contrasting crest at the tip.
    m.loft([(x-3-height*.66,0,z+height,.12,.12),(x-2.25,0,z+height*.62,.55*r,height*.28),
            (x-1,0,z+height*.42,.89*r,height*.34),(x+.5,0,z+1,1.19*r,height*.48),
            (x+1.92,0,z-1.1,.42,.72)],
            lambda t,a: light if t<.07 else red if t<.24 else horn if t<.34 or (t>.54 and sin(a)<0) else dark,n=10,steps=2)
    for s in (-1,1):
        origin=V((px,s*w*.24,cz+.965*h-.18))
        leaf_scute(origin,(0,s*.29,1),4.38,1.94,1.34,scale if j%4 else horn)
    plate=armor(x)
    if callable(plate):
        bind(plate)
    else:
        def rooted_scute(v):
            high=smooth((v.z-z+1.1)/max(2.55,.56*height))
            return [(name,strength*(1-high)) for name,strength in back(v)]+[(plate,high)]
        bind(rooted_scute)

# A lateral sensory stripe fades down the tail. Alternating scutes break
# its upper silhouette. Smaller pebble scales nest between adjacent rows.
for side in (-1,1):
    for i,x in enumerate(range(-82,37,3)):
        px,_,z,w,h=min(profile,key=lambda p:abs(p[0]-x))
        for j in range(3):
            a=.40+j*.308+.097*sin(.29*x+.32*j)
            n=V((0,side*cos(a),sin(a)))
            c=V((px+.66*(j%2),side*w*cos(a),z+h*sin(a)))
            length=rnd.uniform(3.25,4.21)
            width=rnd.uniform(1.59,2.32)*min(1,w/8)
            color=scale if (i+j)%6==0 else dark if sin(.46*x+2*j)>.15 else hide
            begin=len(m.vertices)
            leaf_scute(c,n,length,width,1.26 if j>0 else .98,color)
            attach(begin,c,n,.31)
            bind(back)
        # A broken pale stripe threads through the dark transverse bands.
        if w>3:
            a=.157+.11*sin(x*.185)+.015*rnd.random()
            n=V((0,side*cos(a),sin(a)))
            c=V((px,side*w*cos(a),z+h*sin(a)))
            size=.75+.2*sin(x*.43)
            begin=len(m.vertices)
            pad(c-n*.22,(2.31,1.22*size,.52),n,dark,8)
            pad(c+n*.07-X*.18,(1.69,.79*size,.34),n,light if i%7 else scale,8)
            attach(begin,c,n,.04)
            if i%3:
                begin=len(m.vertices)
                low=V((px+.61,side*w*cos(a-.121),z+h*sin(a-.121)))
                pad(low,(.48,.34,.24),n,light,6)
                attach(begin,low,n,.05)
    for i in range(89):
        px,_,z,w,h=rnd.choice(profile[37:98])
        a=rnd.uniform(-.39,.52)
        size=rnd.uniform(.23,.76)
        begin=len(m.vertices)
        c=V((px,side*w*cos(a),z+h*sin(a)))
        n=V((0,side*cos(a),sin(a)))
        pad(c,(size*1.22,size*.76,.19),n,rnd.choice([scale,dark,light]),6)
        attach(begin,c,n,.07)
bind(back)


# Upper cranium, tear ducts, brow bones, rimmed nares and keratin cutting edge.
mark_skin()
m.loft([(38,0,61,.4,.5),(43,0,63.6,8,8.6),(49,0,64.8,11.5,10.25),
        (54,0,65.25,12.35,11.09),(58,0,65.4,11.4,9.22),(63,0,64,9.11,6.98),
        (68,0,63.2,8.27,5.54),(74,0,62.3,6.48,3.91),(77,0,62,2.55,2.4),
        (77.3,0,61.3,.2,.1)],lambda t,a: dark if .37<sin(a)<.58 else
            light if sin(a)<-.59 else hide if sin(a)<.74 else scale,n=36,steps=4)
end_skin()
m.loft([(57,0,59.4,4,.5),(61,0,59.4,9.65,1.06),(67,0,59.4,8.53,.63),
        (72,0,59.6,7.75,.47),(76,0,59.56,5.84,.6),(78,0,59.4,.3,.2)],black,n=20)
m.loft([(65,0,61.3,4,.3),(69,0,61.85,8.33,2.15),(73,0,61.9,7.86,2.47),
        (76,0,61.3,6.55,1.87),(78,0,60.7,3.67,1.28),(78.8,0,59.45,.1,.2)],
        lambda t,a: horn if t>.38 else dark,n=24)
for s in (-1,1):
    # The nares sit high enough to breathe while the chin is submerged.
    c=V((71.3,s*6.11,64.98))
    n=V((.27,s*.72,.67)).normalized()
    u=(X-X.dot(n)*n).normalized()
    v=(n.cross(u)*(-s)).normalized()
    pad(c-n*.27,(2.53,1.42,.86),n,dark,18)
    pad(c+n*.18,(2.14,1.02,.74),n,scale,18)
    pad(c+n*.68+u*.13,(1.52,.63,.38),n,black,20)
    # A crescent of horn shades the recessed aperture.
    m.loft([(*(c+n*.44-u*2.21+v*.08),.17,.2),(*(c+n*.75-u*1.12+v*.56),.35,.34),
            (*(c+n*.81+u*.26+v*.65),.41,.3),(*(c+n*.56+u*1.59+v*.41),.27,.19),
            (*(c+n*.4+u*1.99+v*.08),.06,.09)],hide,n=8)
    for i in range(5):
        x=67.8+i*1.7
        c=V((x,s*(8.43-.067*i*i),61.39+.12*sin(i)))
        n=V((.18,s,.1)).normalized()
        pad(c-n*.16,(.64,.39,.32),n,horn,8)
        pad(c+n*.05,(.42,.26,.2),n,black,8)
    for i in range(4):
        x=62.15+1.88*i
        c=V((x,s*(9.36-.33*i),64.72+.12*sin(1.37*i)))
        n=V((.26,s,.34)).normalized()
        begin=len(m.vertices)
        leaf_scute(c,n,2.39,1.11,.91,scale,rim=hide)
        attach(begin,c,n,.18)
    # The eyeball is framed by a dark limbus and a folding upper lid.
    n=V((.37,s,.18)).normalized()
    u=(X-X.dot(n)*n).normalized()
    v=Z-u*Z.dot(u)-n*Z.dot(n)
    v.normalize()
    c=V((57.5,s*10.64,68.17))
    pad(c,(4.54,3.28,1.16),n,dark,20)
    pad(c+n*.46,(3.45,2.69,1.26),n,horn,20)
    m.oval(c+n*.79,(2.87,2.27,1.82),black,n,28,12)
    # A convex iris, with a warm inner band and radial streaks that stay
    # attached when the game changes eye size and head angle.
    def iris(t,a):
        if t<.34: return black
        if t<.49: return horn
        k=round(51*a/(2*pi))
        if t<.62 and k%4==0: return horn
        if t<.7 and k%7==2: return light
        if t>.81 and k%5==0: return light
        return eye
    m.oval(c+n*1.18,(2.25,2.09,1.71),iris,n,51,14)
    m.oval(c+n*2.22,(.62,1.51,.89),black,n,23,10)
    pad(c+n*3.05+v*.52+u*.30,(.245,.22,.15),n,ivory,12)
    pad(c+n*2.94+v*.77-u*.13,(.11,.09,.10),n,ivory,8)
    # A dark, reflective waterline rounds the lower corner of the eye.
    m.loft([(*(c+n*1.2-u*2.88-v*.24),.14,.13),(*(c+n*1.95-u*1.63-v*1.47),.22,.18),
            (*(c+n*1.91-v*1.89),.25,.21),(*(c+n*1.78+u*1.78-v*1.29),.17,.16),
            (*(c+n*1.12+u*2.96-v*.15),.09,.12)],black,n=8)
    m.loft([(*(c+n*.46-u*3.81-v*.96),.14,.13),(*(c+n*1.35-u*2.1-v*1.84),.48,.37),
            (*(c+n*1.34-v*2.28),.55,.48),(*(c+n*1.26+u*2.16-v*1.69),.47,.39),
            (*(c+n*.84+u*3.57-v*.44),.11,.12)],hide,n=9)
    # A broad lid sweeps over the eyeball during blinks. Bind separately
    # so this cap can rotate around the optical center.
    bind("Head")
    def lid(a,d):
        return c+n*.61 + (n*cos(a)+v*sin(a))*(2.88*cos(d))+u*(3.13*sin(d))
    for j in range(7):
        a=radians(44+13.3*j)
        m.loft([(*lid(a,k*.23),.34 if j==0 else .43,.32 if j==0 else .49) for k in range(-6,7)],
               dark if j==0 else scale if j==1 else hide,(Y,Z),n=7,steps=1)
    bind("LidL" if s<0 else "LidR")
    m.loft([(48,s*9.85,69.72,1.24,1.21),(52,s*10.8,71.14,2.41,1.51),
            (55.78,s*11.56,71.72,2.06,1.24),(59.5,s*11.27,70.83,1.74,.89),
            (62.3,s*8.62,68.8,.52,.26)],hide,n=14)
    m.loft([(48,s*10.26,66,1,1),(54,s*11.72,65.3,1.44,.81),
            (59,s*10.45,65.62,1.13,.58),(64,s*8.55,64,.66,.26)],dark,n=10)
    # Pale supraorbital crest and small keeled brow scutes.
    m.loft([(45,s*8.6,70.4,.69,.59),(49,s*10.66,72.1,1.67,.61),
            (54,s*11.52,72.9,1.28,.59),(58,s*10.44,72.21,1.12,.44),
            (63,s*7.66,68.42,.43,.22)],light,n=9)
    for i in range(8):
        x=48+i*1.68
        y=8.49-.023*(x-54)**2
        z=73.21-.049*(x-53)**2
        leaf_scute((x,s*y,z),(.08,s*.65,.78),2.52,1.38,1.71,hide if i%3 else scale)
    for j in range(2):
        for i in range(9):
            x=49+i*1.58
            y=11.69-.026*(53-x)**2
            leaf_scute((x,s*y,61.67+j*1.67+rnd.uniform(-.28,.28)),(.16,s,-.3),1.64,.9,1.26,
                rnd.choice([light,scale,hide]))
    for i in range(4):
        y=10.8-.28*i
        m.loft([(43-1.1*i,s*(y-1),67-1.66*i,.35,.35),(45.6-i*.96,s*y,66.5-i*1.7,1,.47),
                (50-i*.44,s*(y+.5),66-i*1.7,.24,.26)],dark,n=8)
    # Interlocking keratin ridges grip fruit and flash in an open display.
    for i in range(6):
        x=61.5+i*2.37
        y=8.48-.17*i-.091*i*i
        z=59.41
        ht=.84+.68*cos(i*1.2)**2
        m.loft([(x-.41,s*y,z-ht,.1,.09),(x,s*y,z-.64,.68,.41),
                (x+.05,s*(y-.29),z+.38,.8,.63)],ivory,(X,Y),n=8,steps=2)
bind("Head")
# Mobile mandible, tongue and lips.
m.loft([(46,0,56.5,3,2.4),(52,0,56.2,10.3,4.92),(57,0,56.7,10.65,4.48),
        (63,0,56.86,9.88,3.02),(71,0,57.36,7.95,2.39),(76,0,57.75,5.06,1.94),
        (77.3,0,58,.24,.3)],lambda t,a: light if t<.72 else horn,n=28)
m.loft([(54,0,59.3,2,.19),(60,0,59.91,10.65,.51),(67,0,59.47,8.55,.59),
        (73,0,59.26,6.67,.39),(76,0,59.18,.36,.19)],horn,n=18)
m.loft([(56,0,59.9,.5,.27),(63,0,60,6.42,.68),(69,0,59.8,5.16,.58),
        (74,0,59.63,.29,.11)],red,n=16)
for s in (-1,1):
    # A dark mobile lip follows the mandible and conceals the roots of
    # the teeth at rest. Wide, overlapping submandibular scales below.
    m.loft([(52,s*9.53,58,.58,.58),(58,s*10.33,58.72,.77,.85),
            (64,s*9.53,58.4,.68,.89),(69,s*8.05,58.51,.58,.83),
            (74,s*6.45,58.58,.26,.58),(76,s*4.2,58.74,.26,.27)],horn,n=10)
    for i in range(10):
        x=50.53+1.9*i
        y=10.44-.0117*(x-55)**2
        z=55.76+.055*(x-54)
        leaf_scute((x,s*(y-.3),z),(.1,s,-.2),2.23,1.28,1.17,
                   light if i%3 else scale,rim=horn)
bind("Jaw")
# Elastic throat web from the hyoid to the front of the lower mandible.
for s in (-1,1):
    m.loft([(32,s*3,44,1,1.5),(38,s*4.3,46.6,3.6,4.1),
            (43,s*4.9,48.7,3.95,4.74),(49,s*5.73,51.1,3.19,3.86),
            (55,s*6,54.36,2.17,2.56),(59,s*5.8,55.19,.6,.35)],
           lambda t,a: scale if sin(a)<-.57 else light,n=14)
bind(lambda v:curve_weights(v.x,[(33,"Neck"),(39,"Neck"),(55,"Jaw")]))


# Cheek fans wave independently. Paired laminae flank each rachis, with
# overlapping, shorter coverts protecting the root.
for s in (-1,1):
    for j in range(7):
        x,y,z=48.93+.43*sin(j),10.18,71.23-1.81*j
        length=18.6+11.92*sin(.52*j)+1.42*cos(j*.81)
        spread=6.53+1.83*j
        rise=14.7-4.02*j
        def frond(t,depth=0):
            return (x-length*t,s*(y+spread*t+2.33*sin(t*pi)+depth),
                    z+rise*t+3.66*sin(t*pi)-.86*sin(t*pi*2)+.57*sin(2.4*j)*t)
        m.loft([(*frond(1),.059,.066),(*frond(.83),.56,1.21),(*frond(.55),.96,2.57),
                (*frond(.31),1.15,2.57),(*frond(.14),1.32,1.08),(*frond(0),1.54,1.21)],
                lambda t,a: light if t<.062 or .21<t<.275 else dark if t<.17 or t>.78 else red,n=12,steps=5)
        # Ocelli lie on the upper vanes and wrap partway over the leading edge.
        if j in (1,2,3,4):
            center=V(frond(.68,.87))
            axis=V((.12,s,.13)).normalized()
            pad(center-axis*.27,(2.48,1.53,.48),axis,horn,12)
            pad(center,(1.98,1.22,.28),axis,light,12)
            pad(center+axis*.15-X*.23,(1.54,.91,.21),axis,dark,12)
        # Both sides have a visible shaft when viewed from behind.
        m.loft([(*frond(.93),.29,.09),(*frond(.58),1.02,.17),(*frond(.32),1.28,.27),
                (*frond(0),1.59,.71)],dark,n=8,steps=2)
        for i in range(8):
            t=.18+.082*i
            a,b=frond(t+.105),frond(t)
            rise_here=2.01*sin(pi*t)
            for up in (-1,1):
                m.loft([(a[0],a[1]+s*.25,a[2]+up*rise_here,.055,.08),
                    ((a[0]+b[0])*.5,(a[1]+b[1])*.5+s*.67,(a[2]+b[2])*.5+up*rise_here*.52,.083,.064),
                    (b[0],b[1]+s*.88,b[2],.073,.059)],light if i%5==0 else horn,n=5,steps=1)
        m.loft([(*frond(.49,1),.09,.12),(*frond(.26,1.47),.78,1.42),
                (*frond(.14,1.38),1.12,1.62),(*frond(.01,1),1.28,.76)],
                lambda t,a: red if t<.25 else dark if t<.51 else hide,n=8,steps=2)
        # A second layer of lanceolate coverts wraps the ear base.
        if j<6:
            m.loft([(*frond(.65,1.18),.08,.07),(*frond(.47,1.27),.66,.96),
                    (*frond(.28,1.76),1.02,1.69),(*frond(.10,2.02),1.11,1.38),
                    (*frond(.02,.93),1.42,.74)],
                    lambda t,a: light if t<.14 else dark if t<.46 else scale,n=9,steps=2)
    bind('FanL' if s<0 else 'FanR')

# Rest skeleton. Every leg shares the same analytic solution in bind pose and
# in the eight actions. Hind knees point forward, fore elbows point back.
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
            if cos(ang)<-.66: return scale
            if t>.48 and cos(56*t+cos(ang)*2.9)>.68 and cos(ang)>.02: return dark
            if t>.94: return dark
            return hide
        def span(first,last,t,w,h):
            p=first.lerp(last,t)
            return (*p,w,h)
        bulk=.95 if fore else 1.17
        limb_section=spline([(*d,2,2.8),span(d,c,.18,3.6,2.74),span(d,c,.53,2.42,2.17),
                span(d,c,.8,2.56,2.29),(*c,3.89,3.38),span(c,b,.21,3.84,3.26),
                span(c,b,.45,4.72,3.97),span(c,b,.75,5.9,4.41),(*b,5.94,4.67),
                span(b,a,.26,7.57*bulk,5.83),span(b,a,.56,9.7*bulk,6.69),
                (*a,9.55*bulk,6.51),(x-.8,y*.94,48,8.6*bulk,6.33),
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
            begin=len(m.vertices)
            loc=p+V((0,side*2.11,0))
            pad(loc,(1.97,1.25,.76),(0,side,0),horn if i%2 else scale,8)
            attach(begin,loc,(0,side,0),.22)
        # A field of smaller scales lies against the upper limb. Break up
        # the top row so the flexor mounds retain their silhouette.
        for j in range(5):
            for i in range(3):
                t=.31+j*.13+.032*sin(i+j)
                p=b.lerp(a,t)
                loc=p+V(((i-1)*(3.3+t)+1.05*cos(j),side*(5.64+.55*t-.52*abs(i-1)),0))
                begin=len(m.vertices)
                pad(loc,(1.84,.91,.56),(.33*(i-1),side,.07),dark if (j+i)%4 else scale,8)
                if i==(j%3):
                    pad(loc+V((.31,side*.42,.02)),(.81,.41,.18),(0,side,0),light,7)
                attach(begin,loc,(.33*(i-1),side,.07),.16)
        def weight_leg(v):
            return curve_weights(v.z,[(3,name+"Foot"),(7,name+"Hock"),(c.z-2,name+"Hock"),
                    (c.z+3,name+"Lower"),(b.z-2,name+"Lower"),(b.z+3,name+"Upper"),
                    (42,name+"Upper"),(56,parent)])
        bind(weight_leg)
        # The textile pad and raised digital arches support a three-toed
        # foot. A small inner dewclaw sits clear of the ground at push-off.
        pad(d+V((1,0,.238)),(5.22,4.55,3.32),Z,dark,18)
        m.loft([(d.x-2.96,y,3.1,.75,.56),(d.x-.57,y,4.25,3.18,2.16),
                (d.x+2.36,y,4.01,4.71,1.84),(d.x+5.24,y,3.13,3.81,1.06),
                (d.x+6.19,y,2.53,2.55,.6)],dark,n=13)
        q=d+V((-1.34,-side*3.16,1.36))
        pad(q,(1.74,1.08,1.31),(.02,-side,.37),horn,10)
        m.loft([(q.x-.52,q.y,q.z,.86,.72),(q.x+.38,q.y-.78*side,q.z-.19,.69,.61),
                (q.x+1.75,q.y-1.16*side,q.z-1.39,.085,.13)],horn,n=8,steps=2)
        for i in (-1,0,1):
            dx=d.x+11.6-abs(i)*2.46
            dy=y+i*4.9
            m.loft([(d.x-.5,y+i*2.2,3,1.85,1.87),(d.x+3,y+i*3.5,2.43,2.45,2.31),
                    (dx-3,dy-i*.37,2.045,2.02,1.91),(dx-1.37,dy,2.045,1.84,1.99),
                    (dx,dy,1.75,.86,.75)],lambda t,a: horn if sin(a)<-.31 else dark,n=12,steps=3)
            m.loft([(dx-2.28,dy,2.55,1.16,1.13),(dx,dy,2.41,1.21,1.14),
                    (dx+1.82,dy+i*.24,1.7,.81,.78),(dx+2.75,dy+i*.45,.36,.1,.17)],
                    lambda t,a: horn if t<.23 else ivory,n=10)
            for j in range(4):
                x=dx-1.92-j*1.35
                y1=dy-.18*i*j
                z=3.91+.12*j+.06*j*j
                pad((x,y1,z),(.99,1.69-.05*j,.43),Z,horn if j!=3 else dark,9)
            pad((dx+.28,dy,3.35),(1.02,.54,.32),(.32,0,1),light,8)
        bind(name+"Foot")

# The display bones sit in the sternum, cheek and metatarsal tissue so the
# whole organ can progress from a buried bud to its adult silhouette.
# No imported bind frame changes. New skin is separate from the leg fusion.
def tube(sections, paint, primary, n=10, steps=3, spiral=0.):
    '''Sweep a closed, elliptical tube with a parallel-transported local frame.'''
    rings=spline(sections,steps)
    first=len(m.vertices)
    # Generate topology, winding and UVs once. Replace ring vertices with
    # ones perpendicular to the spline, including the bends in a ram horn.
    m.strip(rings,paint,n=n)
    prev=None
    for k,row in enumerate(rings):
        p=V(row[:3])
        d=(V(rings[min(len(rings)-1,k+1)][:3])-V(rings[max(0,k-1)][:3])).normalized()
        if prev is None: u=primary.copy()
        else: u=prev.rotation_difference(d) @ u
        u=(u-d*d.dot(u)).normalized()
        prev=d
        side=d.cross(u)
        for j in range(n):
            a=2*pi*j/n + spiral*k/(len(rings)-1)
            m.vertices[first+k*n+j]=p+u*(cos(a)*max(.027,row[3]))+side*(sin(a)*max(.027,row[4]))

for s,tag in ((-1,'L'),(1,'R')):
    lateral=Y*s
    def pt(x,y,z): return V((x,s*y,z))
    def row(x,y,z,w,h): return (*pt(x,y,z),w,h)

    # Broad sail with nine swept primaries. Each rachis bows backward
    # behind the forelimb. Coverts protect the narrow, flexible roots.
    anchor=pt(5,8,54.1)
    segment('Sail'+tag,anchor,pt(-33,28,79),'Spine')
    def sailform(i,t,layer=0):
        u=(i+.38*layer)/8
        origin=pt(5.4+3.2*u,8.2+2*u,56.-3.9*u)
        knuckle=pt(-9+5.8*u,17.8+16.6*u,72.5-13.9*u)
        tip=pt(-63-8*sin(pi*u)+36*u**2,28+27*u+3.6*sin(pi*u),96.-40*u+4.2*cos(u*pi))
        t*=1-.39*layer
        center=(1-t)**2*origin+2*(1-t)*t*knuckle+t*t*tip
        center+=lateral*(.62*sin(t*pi)+1.64*layer*t)+Z*(.9*sin(t*pi*2)+1.53*layer*t)
        return center

    for layer in [0,1]:
        for i in range(9-layer):
            def vane(t): return sailform(i,t,layer)
            def color(t,a):
                if t<.14: return dark
                # Parallel broken chevrons that read from shore camera.
                if t>.946: return ivory
                if t>.862: return dark
                if t>.808: return red
                if t>.748: return light if (i%3)!=1 else horn
                if t>.63: return red if i%3 else scale
                if t>.51: return dark
                if sin(a)<-.34: return horn
                return red if not layer else (hide if i%2 else scale)
            across=Z-lateral*.64
            factor=.73 if layer else 1.
            tube([(*vane(t),w*factor,h*factor) for t,w,h in
                  [(0,1.94,1.36),(.19,2.77,1.44),(.41,3.95,1.19),(.61,4.14,.93),
                   (.77,3.28,.66),(.904,1.58,.43),(1,.10,.09)]],color,across,n=12,steps=4)
            # Contrasting center vein, tapering toward the distal end.
            tube([(*(vane(t)+(lateral*.80+Z*.54)*h),r,r*.86) for t,r,h in
                  [(0,1.46,.22),(.2,.83,1.22),(.43,.54,1.01),(.68,.3,.74),(.90,.06,.33)]],
                  lambda t,a: dark if t<.28 else horn if t<.53 else light,across,n=7,steps=3)
    bind('Sail'+tag)

    # Ribbed ram horn with gradual ivory wear at the upturned tip.
    # Its narrow shaft clears the moving rim of the established cheek fan.
    anchor=pt(54,4.0,69.3)
    segment('Ram'+tag,anchor,pt(48,8,92),'Head')
    hornpath=[row(54,4.0,69.3,3.,3.),row(53.7,4.7,75.8,4.1,4.24),
              row(50.8,5.52,81.3,3.61,3.91),row(46.3,7.9,87.31,3.45,3.08),
              row(45.7,11.69,93.45,2.95,2.82),row(48.51,15.67,97.73,2.62,2.23),
              row(54.12,17.36,98.72,1.94,1.83),row(59.3,17.44,96.76,1.36,1.42),
              row(63.6,16.3,96.45,.72,.82),row(66.18,15.2,98.1,.06,.06)]
    def horncolor(t,a):
        if t>.84: return ivory
        if t>.74: return light
        if t<.16: return dark
        if cos(a*3)<-.68: return scale
        return horn
    tube(hornpath,horncolor,lateral,16,steps=5,spiral=.52*s)
    rings=spline(hornpath,6)
    for j,k in enumerate(range(7,43,3)):
        p=V(rings[k][:3])
        d=(V(rings[k+1][:3])-V(rings[k-1][:3])).normalized()
        r=max(rings[k][3],rings[k][4])
        tube([(*(p+d*amt),rad*r,rad*r) for amt,rad in
              [(-.79,.86),(-.21,1.08),(.16,1.09),(.47,.89)]],
              red if j in (1,7) else light if j>8 else scale if j%3==0 else horn,lateral,12,steps=1)
    bind("Ram"+tag)

    # Staggered shoulder shields roll over one another to support the
    # forward edge of the sail. A pale line follows each worn keel.
    anchor=pt(14.5,9.6,49.2)
    segment('Shield'+tag,anchor,pt(5,24,55),'Chest')
    for j in range(4):
        for i in range(3):
            c=pt(21.5-j*5.6-i*1.8,15.83-i*.62+.67*j,45.8+i*5.2)
            normal=(lateral+Z*(.13+.22*i)).normalized()
            side=(Z-lateral*(.13+.22*i)).normalized()
            end=c+normal*(10.5+1.7*i)-X*(9.-1.71*j+1.2*i)
            mid=c+normal*(5.4+1.1*i)-X*.56
            tube([(*(c-normal*7),3.98,3.51),(*c,4.44,4.36),(*mid,3.68,4.66),
                  (*mid.lerp(end,.57),2.38,3.02),(*end,.17,.09)],
                  lambda t,a: light if t>.84 else horn if t>.69 else dark if t<.34 or cos(a)<-.38 else scale,
                  side,n=10,steps=3)
    bind("Shield"+tag)

    # Paired branchial sprays below the cheek fans. Thin lamellae with
    # teardrop tips grow laterally rather than across the walking forelimb.
    anchor=pt(49.0,7.5,61.7)
    segment('Gill'+tag,anchor,pt(43,32,59),'Head')
    for i in range(4):
        root=pt(48.2+i*1.2,7.8,60.8-.45*i)
        mid=pt(47+i*1.65,23.-1.83*i,60.5-2.74*i)
        tip=pt(35.8+i*6.02,43.7-4.1*i,66.1-5.4*i)
        def spray(t):
            return root*(1-t)**2+mid*2*(1-t)*t+tip*t*t + Z*(.8*sin(2*pi*t))
        tube([(*spray(t),r,r*.9) for t,r in [(0,2.55),(.28,1.84),(.61,.91),(.9,.53),(1,.18)]],
             lambda t,a: red if t>.36 else hide if t<.18 else dark,X,10,steps=4)
        for k in range(6):
            t=.33+.095*k
            p=spray(t)
            size=sin((k+2)*pi/10)*.98
            tiplet=p+size*(lateral*3.3-X*2.21+Z*2.47)
            tube([(*p,.84,.7),(*p.lerp(tiplet,.64),1.11,.52),(*tiplet,.08,.12)],
                  lambda t,a: light if t>.59 else red,X,7,steps=2)
        tube([(*spray(.89),.47,.38),(*tip,1.28,.97),(*(tip+lateral*1.46+Z*.6),.1,.1)],
              lambda t,a: ivory if t>.57 else red,X,9,steps=3)
    bind("Gill"+tag)

# Thin interdigital folds stay above each toe's contact pad. All vertices
# move with their specific paw, even on a fully planted and tilted limb.
for key,(fore,side,parent,pts) in limbs.items():
    paw=pts[3]
    root=paw+V((1.35,0,-.3))
    segment('Web'+key,root,root+X*6,key+'Foot')
    for direction in (-1,1):
        def web(x,y,z,w,h):
            return (*(paw+V((x,direction*y,z-3.15))),w,h)
        m.loft([web(.5,1.13,2.91,.77,.44),web(3,1.64,2.83,1.34,.58),
                web(6,2.27,2.74,2.41,.46),web(8.13,2.46,2.13,2.22,.34),
                web(9.72,2.27,1.72,1.76,.16)],
               lambda t,a: red if t>.76 else light if t>.66 else scale,n=9,steps=3)
    bind("Web"+key)
assert len(bone)==46

m,weights=sculpt_skin()
body=m.finish("Reed12")
armdata=bpy.data.armatures.new("Reed12Skeleton")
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
    walk,run,idle,feed,bite,brace,listen=[clip==s for s in ('Walk','Run','Idle','Feed','Bite','Brace','Listen')]
    graze=clip=='Graze'
    pace=walk or run
    a=2*pi*t
    def ramp(x0,x1):
        return smooth((t-x0)/(x1-x0))
    def pulse(x0,x1,x2,x3):
        return ramp(x0,x1)*(1-ramp(x2,x3))
    reach=pulse(.02,.36,.66,.99) if feed else 0
    # Sniff a narrow trail first, then follow a second scent on the
    # opposite side. Keep all four pads fully loaded during the sweep.
    trace=pulse(.025,.325,.71,.99) if graze else 0
    seek=(pulse(.04,.26,.39,.605)-.94*pulse(.41,.67,.728,.95)) if graze else 0
    dab=(pulse(.29,.35,.364,.44)+.88*pulse(.555,.61,.63,.68)+.7*pulse(.665,.71,.722,.78)) if graze else 0
    flick=pulse(.755,.825,.852,.97) if graze else 0
    coil=pulse(.0,.16,.17,.36) if bite else 0
    strike=pulse(.17,.398,.46,.94) if bite else 0
    gape=pulse(.01,.24,.27,.417)+.09*pulse(.52,.64,.68,.89) if bite else 0
    flare=1 if brace else pulse(.035,.24,.58,.92) if bite else 0
    alert=pulse(.015,.28,.71,.99) if listen else 0
    sniff=(pulse(.25,.34,.36,.44)+.7*pulse(.45,.54,.56,.66)) if listen else 0
    scan=(pulse(.15,.33,.37,.59)-.76*pulse(.47,.66,.69,.96)) if listen else 0
    # Double support through the walk. In a gallop the back first loads
    # over the haunches, then extends before the forefeet take the weight.
    bob=-cos(2*a-1.67) if walk else -.57*cos(2*a-.57)-.46*sin(a+.12) if run else 0
    breath=(.86*sin(a-.25)+.16*sin(2*a-.12)) if idle or brace else .28*sin(a)
    gaze=(pulse(.12,.26,.43,.62)-.57*pulse(.64,.78,.81,.99)) if idle else 0
    blink=pulse(.30,.325,.34,.38)+.77*pulse(.82,.842,.851,.88) if idle else pulse(.61,.66,.68,.75) if feed else .77*strike+.68*pulse(.73,.78,.81,.88)*listen
    blink+=pulse(.14,.168,.19,.245)+pulse(.76,.789,.816,.854) if graze else 0
    transforms={}
    def turn(name, pitch=0, yaw=0, roll=0, offset=V((0,0,0))):
        p,_,parent=bone[name]
        rot=Q(Z,radians(yaw))@Q(Y,radians(pitch))@Q(X,radians(roll))
        transforms[name]=transforms.get(parent,M.Identity(4))@M.Translation(offset)@place(p,rot)
    turn("Root")
    pelvis_z=(1.34 if walk else 2.73)*bob-6.8*reach+.36*breath-2.86*coil-3.21*strike-6.4*brace+.72*alert-5.2*trace-.29*dab
    roll=2.1*sin(a-.14) if walk else -1.76*sin(a+.34) if run else .37*breath
    sway=1.34*sin(a+.11) if walk else 1.11*sin(a-1.75) if run else .29*sin(a)
    twist=2.83*cos(a) if walk else 1.69*cos(a+.4) if run else .21*sin(a)
    rock=.68*sin(2*a) if walk else -2.7*cos(a-.89) if run else 0
    turn("Pelvis",pitch=rock,yaw=twist,roll=roll,
         offset=V((8.73*strike-5.41*coil+(.73*sin(a-.3) if run else 0)+1.73*trace,sway+1.3*seek,pelvis_z)))
    turn("Spine",pitch=-.82*breath-.69*bob+3.1*reach+.82*strike-1.12*alert+4.33*trace,yaw=-1.38*twist+.67*seek)
    turn("Chest",pitch=.76*breath+4.1*reach+2.3*strike+1.6*brace-1.25*alert-.61*rock+5.11*trace,
         roll=-1.56*roll-.77*seek,offset=V((1.23*strike+.33*breath,-1.23*sway,1.04*breath+.38*alert)))
    turn("Neck",pitch=1.1*cos(a)+33*reach+16*strike-8.1*coil+14*brace+2.71*gaze-13.31*alert-2.23*sniff+34.2*trace+2.7*dab,
         yaw=6.9*gaze-1.6*sin(a)+7.32*scan+13.32*seek,offset=V((4.21*strike-2.13*coil+.88*sniff,0,-1.9*strike+1.25*alert-.9*trace)))
    turn("Head",pitch=(1.18 if run else .69)*sin(a)+17*reach-11*gape-7*strike-6.71*brace-2.4*gaze+4*alert-2.11*sniff+.83*bob+16.6*trace+3.4*dab,
         yaw=9.02*gaze-2*cos(a)+11.03*scan+9.73*seek,roll=2.1*gaze-5.41*scan+4*seek)
    turn("Jaw",pitch=-.53+reach*(8-7*cos(4*a))+.31*sin(a)+31.26*gape+2.1*brace+1.66*sniff+1.38*dab)
    for i,name in enumerate(('PlateHip','PlateBack','PlateChest')):
        turn(name,pitch=-(3+1.3*i)*flare+.42*sin(a-.43*i))
    for side in (-1,1):
        lid="LidL" if side<0 else "LidR"
        p,_,parent=bone[lid]
        n=V((.37,side,.18)).normalized()
        tangent=(X-X.dot(n)*n).normalized()
        transforms[lid]=transforms['Head']@place(p,Q(tangent,radians(-side*(92*blink+3.1*flare))))
        flutter=1.43*sin(3*a+.35*side) if pace else .65*sin(2*a+side)
        turn("FanL" if side<0 else "FanR",pitch=2.11*sin(a-.7)+flutter+4*flare+9.8*alert+4.28*side*scan+2.7*sniff,
             yaw=side*(2.8*cos(a+.21)-9*reach-23*flare+4*gaze*side-26.27*alert+5.9*side*scan+7.55*trace-9.8*flick),
             roll=side*(2.4*sin(2*a)+6*flare+7.42*alert+4*trace+3*dab))
    for i,name in enumerate(("Tail1","Tail2","Tail3","Tip")):
        # Wave lag increases distally. The tip lifts as the head drops.
        lag=a-.51*i
        swing=(3.84+i*1.17) if walk else (2.43+i*.68) if run else (3.1+i*1.11)
        turn(name,pitch=.24+(1.25 if pace else .72)*sin(lag)+1.4*reach+1.21*strike
             +1.31*brace+2.06*run*cos(lag-.2)-.82*alert+1.42*trace,yaw=swing*cos(lag+.26)+2.1*sin(2*lag)*idle-3.51*gaze-1.68*scan-2.9*seek+flick*cos(lag)*4.3)
    for key,(fore,side,parent,rest) in limbs.items():
        hip=transforms[parent]@rest[0]
        foot=rest[3].copy()
        toe=0
        if brace:
            foot.y+=side*(5.8 if fore else 4.1)
            foot.x+=3.4 if fore else -5.8
        if pace:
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
            pivot=V((13.81 if toe>0 else -3.5,0,-3.03))
            foot+=pivot-Q(Y,toe)@pivot
        pts=leg_points(hip,foot,fore,1. if run else .24 if walk else 0)
        for j,suffix in enumerate(('Upper','Lower','Hock','Foot')):
            r=rest[j+1]-rest[j]
            new=pts[j+1]-pts[j]
            rot=r.rotation_difference(new) if j<3 else Q(Y,toe)
            transforms[key+suffix]=M.Translation(pts[j]) @ rot.to_matrix().to_4x4() @ M.Translation(-rest[j])
    for key,(fore,side,parent,rest) in limbs.items():
        transforms['Web'+key]=transforms[key+'Foot']
    for side,tag in ((-1,'L'),(1,'R')):
        # The sails fold during a low head reach, spread during a sprint
        # and trail the downward acceleration of the shoulder by a beat.
        airflow=(4.7*sin(a-.9)+1.26*cos(2*a-.72)) if run else 1.74*sin(a-.9) if walk else 1.15*breath
        turn("Sail"+tag, pitch=airflow+7.06*alert+3.3*flare-5.1*run-2.6*reach,
             yaw=side*(2.03*cos(a+.19)-9.6*run-4.3*walk-4.3*flare-4*alert),
             roll=side*(.69*breath-.48*airflow+2.1*sniff))
        turn("Ram"+tag)
        turn("Shield"+tag,pitch=1.03*breath+1.18*bob,roll=side*(4.9*flare-1.46*breath))
        turn("Gill"+tag,pitch=2*flutter+1.7*sniff, yaw=side*(3.32*sin(a-.31)+2.08*sniff-1.46*seek),
             roll=side*(2.51*breath+7.5*alert+.97*flick+1.63*cos(2*a-.3)+3.32*reach))
    return transforms

def bake(clip,frames):
    action=bpy.data.actions.new('Reed12'+clip)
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
    fname='Reed12'+('' if clip=='Walk' else clip)+'.fbx'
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

for action,frames in (('Walk',30),('Idle',90),('Run',30),('Feed',45),('Bite',18),('Brace',36),('Listen',36),('Graze',60)):
    bake(action,frames)
arm.animation_data.action=bpy.data.actions['Reed12Walk']
scene.frame_end=31
scene.frame_set(9)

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
camera.data.ortho_scale = 242
camera.data.clip_end = 5000
camera.location = (397,-713,196)
camera.rotation_euler = (V((-12,0,48))-camera.location).to_track_quat('-Z','Y').to_euler()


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
scene.render.filepath = '//Reed12.png'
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
    scene.render.filepath=str(OUTPUT/'Reed12Review.png')
else:
    bpy.ops.wm.save_as_mainfile(filepath=str(OUTPUT/'Reed12.blend'))
if '--no-render' not in sys.argv:
    bpy.ops.render.render(write_still=True)






