"""Rebuild Tidekin's original concept meshes with Blender 5.3.
blender -b --factory-startup --python-exit-code 1 --python Art/creatures.py
Optional arguments after -- are --quick for test render or --no-render.
"""
from pathlib import Path
from math import pi, sin, cos
import sys
import bpy
from mathutils import Vector as V

HERE = Path(__file__).resolve().parent
OUTPUT = HERE / 'Export'
OUTPUT.mkdir(exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.unit_settings.system = 'METRIC'
scene.unit_settings.scale_length = .01
scene.unit_settings.length_unit = 'CENTIMETERS'
bpy.context.preferences.filepaths.save_version = 0
COLORS = dict(Moss='428677', Deep='193F43', Cream='E8CB91', Signal='F87650',
              Iris='FFBF49', Pupil='101C27', Glint='FFFAE4', Cinder='974136')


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
    p.inputs['Roughness'].default_value = .21 if name in ('Pupil','Iris','Glint') else .56
    if name == 'Glint':
        p.inputs['Emission Color'].default_value = m.diffuse_color
        p.inputs['Emission Strength'].default_value = .4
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
    """Join smooth closed volumes into one material-indexed static mesh."""
    def __init__(self, base):
        self.base = base
        self.vertices, self.faces, self.paint, self.corners = [],[],[],[]

    def strip(self, profile, paint, axes=(Y,Z), n=16):
        start = len(self.vertices)
        u,v = axes
        for i, row in enumerate(profile):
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


def eye(m, center, direction, r, hunter=False):
    w = V(direction).normalized()
    c = V(center)
    m.oval(c, (r*1.32,r*(.87 if hunter else 1.17),r*.62), 'Pupil', w, 20)
    m.oval(c+w*.34*r, (r,r*(.59 if hunter else .93),r*.52), 'Iris', w, 20)
    m.oval(c+w*.72*r, (r*(.24 if hunter else .52),r*(.49 if hunter else .73),r*.23), 'Pupil', w, 16)
    m.oval(c+w*.9*r+Z*.27*r+X*.14*r, (r*.16, r*.16, r*.09), 'Glint', w, 10, 5)


def reedrunner():
    m = Surface('Moss')
    def hide(t,a):
        if sin(a)<-.48:
            return 'Cream'
        if sin(a)>.70+.11*sin(41*t):
            return 'Deep'
        return 'Moss'
    # One continuous tapered trunk, from the tail tip up into the neck.
    m.loft([(-103,4,-4,.2,.2),(-101,4,-5,.8,2.2),(-96,4,-7,1.4,3.7),
            (-89,3,-9,1.8,3.4),(-77,1,-9,2.7,3.2),(-63,0,-5,4.0,4.8),
            (-47,0,.6,6.8,6.7),(-34,0,3.4,11,10),(-23,0,4,14.8,14),
            (-12,0,3.7,15.8,15.1),(2,0,4,15.4,14.8),(15,0,4.6,16.5,16.5),
            (24,0,6,15.5,16.7),(31,0,10,12.8,14.3),(36,0,15,11.5,12),
            (43,0,18,8,8),(47,0,20,.4,.4)],hide,n=32,steps=4)
    # Compressed tail paddle and dorsal sail.
    m.loft([(-102,4,-4,.1,.1),(-97,4,-3,.9,3.5),(-90,3,-4,1.1,4.3),
            (-77,1,-7,1,2.4),(-65,0,-5,.2,.2)],'Signal',n=10)
    for i,(x,z,h,r) in enumerate([(-52,4,6,1),(-43,8,7,1.1),(-33,12,9,1.3),(-22,16,10,1.5),
                                   (-10,17,10,1.6),(2,17,11,1.8),(14,19,12,2),(24,21,11,2.2)]):
        m.loft([(x-11,0,z+h*.81,.15,.15),(x-8,0,z+h*.62,r*.8,h*.35),
                (x-4,0,z+h*.3,r,h*.45),(x,0,z,r,h*.25),(x+2,0,z-1,.3,.2)],
               lambda t,a:'Signal' if t<.30 else 'Deep', n=10)
    # Broad, slightly flattened skull. The jaw underlaps a separate beak.
    m.loft([(32,0,19,1,1),(36,0,21,11,8.5),(42,0,22,15.1,11.7),
            (48,0,22,15.6,11.5),(54,0,21,13.6,9),(60,0,19,9.9,5),(64,0,18,4,2.7),
            (65,0,18,.2,.1)],lambda t,a:'Cream' if sin(a)<-.47 else 'Moss',n=32)
    m.loft([(49,0,17,5,2),(54,0,16,11.2,3.8),(59,0,16,9.9,3.3),(63,0,16,7,2.2),
            (65,0,17,.3,.1)],'Cream',n=20)
    m.loft([(52,0,18,4,.4),(56,0,17.6,12,1.1),(60,0,17,10.7,.85),
            (64,0,17,7,.8),(66,0,17.1,.2,.3)],'Pupil',n=20)
    m.loft([(54,0,20,6,1),(57,0,20,11.5,2.4),(61,0,19.8,10.9,3),
            (65,0,18.8,7.1,2.1),(66.5,0,17.4,.3,.5)],'Deep',n=24)
    for side in (-1,1):
        eye(m,(51.3,side*12.5,24.6),(.56,side,.22),4.85)
        m.oval((63.4,side*5.3,21.3),(1.45,.68,.36),'Pupil',(.5,side*.3,1))
        # Ribbed lateral fans share the same muscle pad under each cheek.
        for i,(length, rise, spread) in enumerate(((23,19,7),(25,10,12),(24,1,13),(19,-8,11))):
            x, y, z = 43, 11, 23-1.4*i
            def fin(t):
                return (x-length*t, side*(y+spread*t), z+rise*t+2*sin(t*pi))
            m.loft([(*fin(1),.20,.16),(*fin(.78),1.45,2.5),(*fin(.48),2.1,3.4),
                    (*fin(.24),2.1,2.5),(*fin(0),2.7,3.8)],
                   lambda t,a: 'Cream' if t<.10 else 'Signal' if t<.77 else 'Deep', n=12)
            m.loft([(*fin(.9),.12,.15),(*fin(.58),2.25,.48),(*fin(.32),2.35,.58),
                    (*fin(.13),2.3,.8)],'Deep',n=8,steps=2)
        for i in range(3):
            m.oval((41-i*2.8,side*(14.2-i*.45),21.7-i*1.8),
                   (1.28,1.24,.65),'Iris',(0,side,0),n=10,rings=5)
        for x,y,z in [(-42,6.7,4),(-34,10.8,5.7),(-25,13.7,8.3),
                      (-15,14.8,8.5),(-5,14.6,8.2),(5,14.8,9.2),(15,15.8,10.3),(24,14.3,11.3)]:
            m.oval((x,side*y,z),(3.7,2.4,1.1),'Deep',(0,side,.45))
            m.oval((x+.55,side*(y+.84),z+.55),(1.6,.93,.45),'Cream',(0,side,.45),n=10,rings=5)
    return m.finish('Body')


def leg():
    m = Surface('Moss')
    # Shared hock with a rounded proximal cap for pitch animation.
    m.loft([(-.8,0,-40,3.5,3),(-2.2,0,-35,2.7,2.35),(-5,0,-30,3,2.6),
            (-6,0,-27.6,3.2,2.86),(-2.1,0,-24,3.2,3.1),(3.2,0,-18,4,3.8),
            (4.4,0,-14,4.35,4.7),(2.1,0,-8,6.9,5.35),(.1,0,-2,8.9,6.7),
            (-.5,0,3,8,6.1),(-1,0,7,5.65,4),(-.5,0,8.5,.25,.25)],
           lambda t,a: 'Deep' if t<.31 else 'Cream' if cos(a)>.73 else 'Moss',(X,Y),n=18)
    m.oval((.4,0,-39.6),(5.9,4.9,3.3),'Deep')
    for i in (-1,0,1):
        x = 14 - abs(i)*3.4
        m.loft([(1,2*i,-40,2.55,2.1),(5,3.5*i,-40,2.65,2.3),
                (x-2,5*i,-41.1,2.06,1.9),(x,5.5*i,-41.25,1.64,1.6),
                (x+1,5.8*i,-41.3,.1,.16)],lambda t,a: 'Deep' if t<.65 else 'Cream', n=12)
    return m.finish('Leg')

def hunter():
    m = Surface('Cinder')
    def skin(t,a):
        return 'Deep' if sin(a)>.6+.2*cos(t*49) or sin(a)<-.38 else 'Cinder'
    m.loft([(-114,0,0,.2,.2),(-106,0,-3,2.5,2.6),(-95,0,-9,3.6,3.9),(-74,0,-10,5.8,5.9),
            (-61,0,-6,7.5,7.7),(-45,0,-2,12,11),(-32,0,.6,18,16),(-14,0,-.2,17,15),
            (4,0,1,17,16),(21,0,3,19,18),(30,0,4,18,17),(39,0,4,14,12),
            (53,0,3,13,8),(59,0,4,.5,.1)],skin,n=32,steps=4)
    m.loft([(38,0,2,2,2),(45,0,4,16,12),(54,0,4,18,13),(63,0,3,17,10),
            (72,0,.3,12,6.5),(80,0,-1,9,5),(83,0,-2,.2,.6)],
           lambda t,a: 'Deep' if sin(a)<-.27 or t>.84 else 'Cinder', n=28)
    m.loft([(44,0,-4,6,1),(55,0,-5,16.1,5),(65,0,-6,15,4.5),
            (75,0,-9,10,2.8),(81,0,-9,4,.7),(82,0,-8,.3,.1)],'Pupil',n=24)
    m.loft([(45,0,-8,5,1),(57,0,-10,15,5),(67,0,-13,13,3.2),
            (76,0,-13,9,2.7),(82,0,-11,.3,.3)],'Cinder',n=24)
    for side in (-1,1):
        eye(m,(60,side*15.9,6.4),(.57,side,.1),4.1,True)
        eye(m,(53,side*17.5,5.8),(.2,side,.2),2.1,True)
        for x,y,z,size in [(63,13,9,17),(51,12,12,24),(39,11,11,26),(29,9,16,29),
                           (13,9,14,23),(-2,9,12,20),(-17,8,10,16),(-30,8,11,14),(-43,6,6,10)]:
            m.loft([(x-size,side*(y+9),z+size*.62,.16,.17),
                    (x-size*.67,side*(y+8),z+size*.39,2.4,2.4),
                    (x-size*.27,side*(y+4),z+2,4.3,4.5),(x,side*y,z,3.4,3.2),
                    (x+2,side*(y-1),z-1,.3,.2)],lambda t,a:'Signal' if t<.18 else 'Deep', n=12)
        for j,(x,y,z) in enumerate([(60,15,-2),(65,14,-3),(69,12.7,-4),
                                      (73,11,-4.5),(77,9,-4.5)]):
            h = 12 if j in (0,3) else 5
            m.loft([(x-1,side*(y+.45),z-h,.10,.10),(x+.2,side*(y+.7),z-h*.59,.88,.85),
                    (x,side*y,z,1.65,1.6),(x,side*(y-.15),z+1,1.62,1.5)],'Cream',(X,Y),n=10)
        for j,bx in enumerate((-30,-1,26)):
            sx = (-1,1,1)[j]
            def p(x,y,z,rx,ry):
                return (bx+sx*x,side*y,z,rx,ry)
            m.loft([p(10,31,-41,3,3),p(5,30,-37,3,2.4),p(0,29,-30,3.4,3.2),
                    p(-7,28,-21,4.5,4),p(-9,28,-16,4.45,4.1),p(-6,27,-10,4.8,5.5),
                    p(3,24,-5,6.1,7),p(6,22,1,8,7),p(2,19,6,8.5,7.2),p(-2,14,9,6,5),
                    p(-3,13,10,.4,.4)],lambda t,a: 'Deep' if t<.5 else 'Cinder',(X,Y),n=16)
            m.oval((bx+sx*10,side*31,-40),(6,5,3),'Deep')
            for k in (-1,0,1):
                x = bx+sx*10
                y = side*31+k*3.3
                m.loft([(x,y,-39,2.1,2),(x+5,y,-39,1.8,2.1),
                        (x+9,y+k,-40,1.35,1.52),(x+11,y+k,-42.8,.12,.12)],
                       lambda t,a:'Deep' if t<.52 else 'Cream',n=10,steps=2)
    return m.finish('Predator')


def export(obj):
    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    # UE default scene conversion uses right-handed Z up, front -Y. Blender
    # writes that FBX front sign for its Y option. The physical snout is +X.
    bpy.ops.export_scene.fbx(filepath=str(OUTPUT / (obj.name+'.fbx')),
        use_selection=True, object_types={'MESH'}, axis_forward='Y', axis_up='Z',
        apply_unit_scale=True, apply_scale_options='FBX_SCALE_UNITS', mesh_smooth_type='FACE',
        bake_anim=False, use_triangles=True)


body, limb, predator = reedrunner(), leg(), hunter()
for model in (body, limb, predator):
    export(model)

# Render-only tonal variation. The FBX files above keep simple UE-friendly slots.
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
        tex.inputs['Scale'].default_value = scale
        graph.links.new(coords.outputs['Object'],tex.inputs['Vector'])
        return tex
    broad = noise(.14, 450)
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
    grain = noise(1.7, 40, 'TexVoronoi')
    grain.feature = 'DISTANCE_TO_EDGE'
    pores = node('ValToRGB', -320, 30)
    pores.color_ramp.elements[0].position = .0
    pores.color_ramp.elements[1].position = .18
    pores.color_ramp.interpolation = 'EASE'
    graph.links.new(grain.outputs['Distance'], pores.inputs['Fac'])
    bump = node('Bump', -40, 20)
    bump.inputs['Distance'].default_value = .025
    bump.inputs['Strength'].default_value = .46
    graph.links.new(pores.outputs['Color'], bump.inputs['Height'])
    graph.links.new(bump.outputs['Normal'], principled.inputs['Normal'])


for slot in ('Moss','Deep','Cinder','Signal','Cream'):
    skin_detail(materials[slot], COLORS[slot])

# Arrange a two-species study in a small virtual studio.
def pivot(name, dx, yaw):
    root = bpy.data.objects.new(name,None)
    scene.collection.objects.link(root)
    root.location = (.85*dx,.52678*dx,43)
    root.rotation_euler.z = yaw
    root.empty_display_size = 5
    return root


reed = pivot('Reedrunner',-74,0)
hunter_root = pivot('Hunter',80,-2.032)
body.parent = reed
predator.parent = hunter_root
for i, (x,y) in enumerate(((-23,-12),(-23,12),(23,-12),(23,12))):
    foot = limb if i==0 else limb.copy()
    if i:
        scene.collection.objects.link(foot)
    foot.parent = reed
    foot.location = (x,y,0)

scene.world = bpy.data.worlds.new('Studio')
scene.world.color = (.14,.18,.23)
bpy.ops.mesh.primitive_plane_add(size=8000,location=(0,0,0))
floor = bpy.context.object
floor.name = 'Slate'
floor.data.materials.append(material('Slate','384951'))
bpy.ops.object.camera_add()
camera = bpy.context.object
scene.camera = camera
camera.data.type = 'ORTHO'
camera.data.ortho_scale = 389
camera.data.clip_end = 5000
camera.location = (420,-678,197)
camera.rotation_euler = (V((0,0,40))-camera.location).to_track_quat('-Z','Y').to_euler()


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


softbox('Key',(0,-205,300),'FFECCE',2050000,245)
softbox('Fill',(230,0,130),'B2D8FF',800000,215)
softbox('Rim',(-160,160,205),'BAF5FF',3000000,185)
softbox('Catchlight',(60,-250,105),'FFE2C2',380000,135)
scene.render.engine = 'CYCLES'
scene.cycles.samples = 8 if '--quick' in sys.argv else 48
scene.cycles.max_bounces = 3
scene.cycles.use_denoising = True
scene.render.resolution_x, scene.render.resolution_y = 2640, 1020
scene.render.resolution_percentage = 50 if '--quick' in sys.argv else 100
scene.render.image_settings.file_format = 'PNG'
scene.render.filepath = '//Tidekin.png'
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
bpy.ops.wm.save_as_mainfile(filepath=str(HERE/'Creatures.blend'))
if '--no-render' not in sys.argv:
    bpy.ops.render.render(write_still=True)

