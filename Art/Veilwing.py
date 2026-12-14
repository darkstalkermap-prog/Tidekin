"""Original Veilwing sculpt, articulated flight rig, baked motion and studio.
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
colors = dict(Ink='182734', Sea='14959F', Ivory='E8DBB1', Sun='F5AF48', Rust='C84826')
def linear(s):
    def f(x): return x/12.92 if x < .04045 else ((x+.055)/1.055)**2.4
    return tuple(f(int(s[i:i+2],16)/255) for i in (0,2,4))

def paint(k,code):
    m = bpy.data.materials.new('Veilwing'+k)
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

# Body dimensions and rig coordinates in cm.
bones={}
def bone(name,head,tail,parent=None):
    bones[name]=(V(head),V(tail),parent)

# Veilwing. Broad twin forewings and scalloped swallowtail hindwings are
# independently articulated. The ribs describe the same surface as the film.
bone('Root',(0,0,0),(0,0,2))
bone('Heart',(-5,0,0),(4,0,0),'Root')
bone('Head',(4,0,0),(11,0,.4),'Heart')
bone('Thorax',(-5,0,0),(-13,0,-1),'Heart')
bone('Tail',(-13,0,-1),(-26,0,-4),'Thorax')
def body(p):
    return blend([(-17,'Tail'),(-8,'Thorax'),(-4,'Heart'),(4,'Heart'),(7,'Head')],p.x)
loft([(-26,0,-3.4,.18,.14),(-23,0,-3,1.55,1.4),(-14,0,-1,2.3,2.35),
    (-7,0,0,2.7,2.6),(-4,0,.1,4.3,4.2),(1,0,.6,4.95,5.3),(5,0,.7,4.0,4.1),
    (7,0,.8,3.,3.2),(10,0,.8,3.3,3.0),(12,0,.3,.2,.25)],
    lambda p,a:'Ivory' if p.z<min(-1,p.x*.12-1.) else 'Ink',body,n=26,steps=4)
for i in range(7):
    x=-7-2.45*i
    w=2.86-i*.165
    oval((x,0,.56-.42*i),(1.82,w,w*.86),'Sea' if i%2 else 'Sun',body,n=14,k=6)
for s,tag in [(-1,'L'),(1,'R')]:
    bone('Whisker'+tag,(8,1.5*s,3),(23,11*s,7),'Head')
    # Faceted eye with a fine collar of ivory scales.
    oval((9,2.64*s,1.35),(2.56,2.39,1.94),'Sea','Head',(.36,s,.08),n=18,k=9)
    oval((9.41,3.15*s,1.55),(2.23,2.15,1.71),'Ink','Head',(.38,s,.15),n=20,k=9)
    oval((10.22,4.39*s,2.19),(.58,.36,.35),'Ivory','Head',(.3,s,.6))
    tube([(8,1.6*s,3,.47,.46),(12,3*s,6,.31,.29),(18,6*s,9,.21,.22),
          (21,9*s,9.8,.18,.18),(24,13*s,8,.15,.17)],'Sun','Whisker'+tag,n=7)
    oval((24.1,13*s,7.94),(.42,.44,1.27),'Ivory','Whisker'+tag,(3,s*4,-2))
    for j in range(3):
        x=4-4*j
        tube([(x,1.4*s,-2,.53,.5),(x+3,4*s,-5,.41,.33),(x+3-j*1.8,5*s,-8,.19,.2),
              (x-1-j*1.3,4*s,-9.7,.085,.085)],'Rust','Heart',n=7)
    for j in range(5):
        oval((2.3-1.47*j,2.6*s,4.4-j*.16),(1.75,.71,1.04),'Sun' if j<3 else 'Rust','Heart',(-.78,.2*s,.54),n=9,k=4)
    for fore in (False,True):
        name=('Sail' if fore else 'Lace')+tag
        root=2 if fore else -4
        bone(name,(root,s*3,1),(root,s*24,2),'Heart')
        bone(name+'Tip',(root,s*24,2),(root,s*54,2),name)
        def film(r,v,depth=0):
            if fore:
                lead=4+25*r+5*sin(pi*r)
                chord=4+19*r+12*sin(pi*r)
                span=55
                z=2.12
            else:
                lead=-2+9*r
                chord=6+24*r+9*sin(pi*r)+24*math.exp(-((r-.72)/.052)**2)
                span=44
                z=.25
            k=sqrt(max(.001,1-r**4))
            a=chord*k*(v-.5)
            lip=1.15*math.sin(17*pi*r)*v**4*sin(pi*r)**.6
            x=lead-chord*.5-a+lip
            y=s*(2.7+span*r+1.14*sin(pi*v)*r)
            return (x,y,z+1.93*sin(pi*v)*sin(pi*r)+3*r*r+.48*cos(16*pi*r)*v+depth)
        def rib(p):
            return blend([(15,name),(33,name+'Tip')],abs(p.y))
        # Thin closed membrane. Use a densely sampled perimeter to carry the
        # two eyespots and broken border on the upper and lower surfaces.
        def pattern(r,v):
            spot=((r-.64)/.128)**2+((v-.48)/.264)**2
            if spot<.13:return 'Ivory'
            if spot<.35:return 'Ink'
            if spot<.61:return 'Sea'
            if spot<.86:return 'Ink'
            if spot<1.08:return 'Sun'
            if r>.97 or v<.06 or v>.923:return 'Ink'
            if v>.82:
                return 'Ivory' if r>.27 and cos(r*17*pi)>.15 else 'Ink'
            if r>.865+.02*sin(18*v):
                return 'Ivory' if v<.83 and cos(37*v)>.3 else 'Ink'
            if v>.70+.048*sin(r*17*pi):return 'Sun'
            if r<.22+.075*sin(v*16):return 'Ink'
            return ('Sea' if r<.78 else 'Rust') if fore else ('Rust' if r<.53 else 'Sun')
        N,Mv=70,36
        idx={}
        for top in (0,1):
            for i in range(N+1):
                for j in range(Mv+1):
                    a=V(film(i/N,j/Mv,.092 if top else -.092))
                    idx[top,i,j]=len(verts)
                    verts.append(a)
                    weights.append(rib(a))
        def quad(coords,col,flip):
            if flip:coords.reverse()
            faces.append(tuple(idx[c] for c in coords))
            polys.append(col)
            uv.extend((a/N,b/Mv) for _,a,b in coords)
        for i in range(N):
            for j in range(Mv):
                col=pattern((i+.5)/N,(j+.5)/Mv)
                for d in (0,1):
                    quad([(d,i,j),(d,i+1,j),(d,i+1,j+1),(d,i,j+1)],col,(s<0)==bool(d))
            for j in (0,Mv):
                quad([(0,i,j),(0,i+1,j),(1,i+1,j),(1,i,j)],'Ink',(s>0)==bool(j))
        for j in range(Mv):
            for i in (0,N):
                quad([(0,i,j),(0,i,j+1),(1,i,j+1),(1,i,j)],'Ink',(s<0)==bool(i))
        for l in range(9):
            end=.19+l*.087
            path=[]
            for i in range(18):
                a=i/17
                r=.008+end*a
                v=.085 if l==8 else .12+.82*a**1.5
                w=.115+.16*(1-a)
                path.append((*film(r,v,.08),w,w))
            tube(path,'Ink' if l!=8 else 'Sun',rib,n=5,steps=1)
mesh=bpy.data.meshes.new('Veilwing')
mesh.from_pydata(verts,[],faces)
assert not mesh.validate(), 'Geometry needs repair'
mesh.update()
for m in mats.values(): mesh.materials.append(m)
for j,p in enumerate(mesh.polygons):
    p.use_smooth=True
    p.material_index=list(mats).index(polys[j])
mesh.uv_layers.new(name='Skin').data.foreach_set('uv',[a for pair in uv for a in pair])
animal=bpy.data.objects.new('Veilwing',mesh)
scene.collection.objects.link(animal)
print('Veilwing cm',list(animal.dimensions),len(verts),'verts',sum(len(p.vertices)-2 for p in mesh.polygons),'triangles')
rig=bpy.data.objects.new('Armature',bpy.data.armatures.new('VeilwingRig'))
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
    impose('Root',M.Identity(4))
    force=.095 if glide else 1.
    impose('Heart',rot(Y,-.106+.036*sin(a)),(0,0,-.65*force*sin(a)))
    impose('Head',rot(Z,.11*sin(a)))
    impose('Thorax',rot(Y,.08*sin(a-.74)+.12))
    impose('Tail',rot(Y,.142*sin(a-1.2)) @ rot(Z,.11*cos(a)))
    for side,k in [(-1,'L'),(1,'R')]:
        impose('Whisker'+k,rot(Z,side*.14*sin(2*a-.44)) @ rot(Y,.09*cos(a)))
        for front in (0,1):
            key=('Sail' if front else 'Lace')+k
            phase=a-.49*(1-front)
            flap=.21+force*(.83 if front else .65)*cos(phase)
            impose(key,rot(X,side*flap) @ rot(Y,.14*force*sin(phase)))
            impose(key+'Tip',rot(X,side*force*.37*cos(phase-1.5)) @ rot(Z,.064*side*sin(phase)))
    return final

def animate(clip,steps):
    scene.frame_start=1
    scene.frame_end=steps+1
    action=bpy.data.actions.new('Veilwing'+clip)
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
    file=EXPORT/('Veilwing'+('' if walk else clip)+'.fbx')
    bpy.ops.export_scene.fbx(filepath=str(file),object_types=({'ARMATURE','MESH'} if walk else {'ARMATURE'}),
        use_selection=True,axis_forward='Y',axis_up='Z',mesh_smooth_type='FACE',
        apply_unit_scale=True,apply_scale_options='FBX_SCALE_UNITS',
        primary_bone_axis='Y',secondary_bone_axis='X',add_leaf_bones=False,
        use_armature_deform_only=True,bake_anim=True,bake_anim_use_all_bones=True,
        bake_anim_use_nla_strips=False,bake_anim_use_all_actions=False,bake_anim_force_startend_keying=True,
        bake_anim_step=1,bake_anim_simplify_factor=0,use_triangles=True)
    print('wrote',file,'frames',scene.frame_end,'size',file.stat().st_size,flush=True)


for clip,steps in [('Beat',17),('Glide',99)]:
    action=animate(clip,steps)
    if clip=='Beat':beat=action
    if '--render-only' not in sys.argv: export(clip)
rig.animation_data.action=beat
scene.frame_end=18
scene.frame_set(5)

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
cam.data.ortho_scale=168
cam.data.clip_end=3000
cam.location=(255,-121,673)
cam.rotation_euler=(V((-9,0,0))-cam.location).to_track_quat('-Z','Y').to_euler()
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
scene.cycles.samples=4 if '--quick' in sys.argv else 12
scene.cycles.max_bounces=4
scene.cycles.use_denoising=True
scene.render.resolution_x,scene.render.resolution_y=1750,1090
scene.render.resolution_percentage=55 if '--quick' in sys.argv else 100
scene.render.image_settings.file_format='PNG'
scene.render.filepath='//Veilwing.png'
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
bpy.ops.wm.save_as_mainfile(filepath=str(HERE/'Veilwing.blend'))
if '--no-render' not in sys.argv:
    bpy.ops.render.render(write_still=True)
