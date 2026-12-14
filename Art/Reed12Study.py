"""Orthographic size comparison of mature Long legs ranks in a level-floor studio.
Open read-only, evaluate one identical idle frame per rank. The .blend and
game FBX files are never written. --quick selects a draft. Blender 5.3.
"""
import bpy, sys, math
from pathlib import Path
from mathutils import Vector as V, Matrix as M

path=Path(__file__).resolve().parent/'Real'
bpy.ops.wm.open_mainfile(filepath=str(path/'Reed12.blend'))
scene=bpy.context.scene
arm=bpy.data.objects['Armature']
body=bpy.data.objects['Reed12']
arm.animation_data.action=bpy.data.actions['Reed12Idle']
bones=arm.pose.bones
update=bpy.context.view_layer.update
scene.frame_set(11)
original={pb.name:pb.matrix_basis.copy() for pb in bones}

def ground(key, gain):
    # Correct the elevation of each supporting paw on the flat studio
    # floor with a two-link solve while preserving the planted pad angles.
    a,b,c,d=[bones[key+n] for n in ('Upper','Lower','Hock','Foot')]
    hip,knee,hock,paw=(p.head.copy() for p in (a,b,c,d))
    thigh,shin=knee-hip,hock-knee
    delta=V((0,0,3.15*(1+gain)-43*gain-paw.z))
    target=hock+delta
    axis=(target-hip).normalized()
    reach=(target-hip).length
    x=(thigh.length_squared-shin.length_squared+reach*reach)/(2*reach)
    y=math.sqrt(max(0,thigh.length_squared-x*x))
    bend=(thigh-axis*thigh.dot(axis)).normalized()
    mid=hip+axis*x+bend*y
    def move(matrix, point, before, after):
        out=before.rotation_difference(after).to_matrix().to_4x4() @ matrix
        out.translation=point
        return out
    ankle,foot=c.matrix.copy(),d.matrix.copy()
    ankle.translation+=delta
    foot.translation+=delta
    mats=[move(a.matrix,hip,thigh,mid-hip),move(b.matrix,mid,shin,target-mid),ankle,foot]
    for p,m in zip((a,b,c,d),mats):
        p.matrix=m
        update()
    assert abs(d.head.z+43*gain-3.15*(1+gain))<.005

for rank,sail in enumerate((.015,.455,.78,1.)):
    gain=.145*rank
    for pb in bones:
        pb.matrix_basis=original[pb.name]
        if pb.name.startswith(('Web','Ram','Gill','Shield')):
            pb.scale=(.015,)*3
        if pb.name.startswith('Sail'):
            pb.scale=(sail,)*3
        if pb.name.endswith('Upper'):
            pb.scale=(1+gain,)*3
    update()
    for key in ('Fl','Fr','Hl','Hr'):
        ground(key,gain)
    mesh=bpy.data.meshes.new_from_object(body.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    animal=bpy.data.objects.new('Skysail rank '+str(rank),mesh)
    scene.collection.objects.link(animal)
    animal.location=((rank-1.5)*205+21,0,43*gain)
    animal.rotation_euler.z=math.radians(-24)
    zs=[v.co.z+43*gain for v in mesh.vertices]
    print('Rank',rank,'leg',1+gain,'sail',sail,'z',min(zs),max(zs),flush=True)
    assert -.008<min(zs)<.05
body.hide_render=True
for light in [obj for obj in scene.objects if obj.type=='LIGHT']:
    light.data.energy*=.48
    for offset in (-305,305):
        clone=light.copy()
        clone.location.x+=offset
        scene.collection.objects.link(clone)
camera=scene.camera
camera.data.ortho_scale=845
camera.location=(0,-1550,247)
camera.rotation_euler=(V((0,0,56))-camera.location).to_track_quat('-Z','Y').to_euler()
draft='--quick' in sys.argv
scene.render.resolution_x,scene.render.resolution_y=3960,1000
scene.render.resolution_percentage=40 if draft else 100
scene.cycles.samples=4 if draft else 24
scene.render.filepath=str(path/'Reed12Skysail.png')
bpy.ops.render.render(write_still=True)
