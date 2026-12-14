"""Round trip the rig, compare endpoints, measure its envelope and inspect four flight poses."""
from pathlib import Path
import bpy
import numpy as np
from mathutils import Vector as V
root=Path(__file__).resolve().parent
for f,frames in [('Skimmer',31),('SkimmerGlide',181)]:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene=bpy.context.scene
    scene.unit_settings.system='METRIC'
    scene.unit_settings.scale_length=.01
    scene.render.fps=60
    bpy.ops.import_scene.fbx(filepath=str(root/'Real'/(f+'.fbx')),anim_offset=0)
    bird=next(o for o in scene.objects if o.type=='ARMATURE')
    assert len(bird.data.bones)==17
    assert all(abs(v-1)<.001 for v in bird.scale)
    action=bird.animation_data.action
    a,b=action.frame_range
    assert abs((b-a)-(frames-1))<.0001
    def pose(t):
        scene.frame_set(round(t))
        return np.asarray([np.asarray(p.matrix) for p in bird.pose.bones])
    error=np.abs(pose(a)-pose(b)).max()
    assert error<.0001
    print(f,'cycle',round((b-a)/60,3),'seconds, endpoint mismatch',error)
    if f=='Skimmer':
        body=next(o for o in scene.objects if o.type=='MESH')
        print('Slots',list(m.name for m in body.data.materials))
        assert len(body.data.materials)==5
        assert len(body.data.loop_triangles)<24000
bpy.ops.wm.open_mainfile(filepath=str(root/'Skimmer.blend'))
scene=bpy.context.scene
bird=scene.objects['Armature']
bird.hide_set(False)
scene.objects['Plane'].hide_render=True
scene.cycles.samples=3
scene.render.resolution_percentage=39
for kind,frames in [('Beat',[1,8,16,24]),('Glide',[15,109])]:
    act=bpy.data.actions['Skimmer'+kind]
    bird.animation_data.action=act
    allverts=[]
    for t in range(1,int(act.frame_range[1])+1):
        scene.frame_set(t)
        dg=bpy.context.evaluated_depsgraph_get()
        mesh=scene.objects['Skimmer'].evaluated_get(dg).data
        vals=np.empty(len(mesh.vertices)*3,dtype=np.float32)
        mesh.vertices.foreach_get('co',vals)
        allverts.append(vals.reshape((-1,3)))
    xyz=np.array(allverts)
    assert np.isfinite(xyz).all()
    print(kind,'envelope',xyz.min(axis=(0,1)),xyz.max(axis=(0,1)))
    assert np.abs(xyz[0]-xyz[-1]).max()<.001
    for t in frames:
        scene.frame_set(t)
        if kind=='Beat':
            scene.camera.location=(341,-75,155)
        else:
            scene.camera.location=(115,-113,324 if t==15 else -253)
        scene.camera.rotation_euler=(V((-4,0,0))-scene.camera.location).to_track_quat('-Z','Y').to_euler()
        scene.camera.data.ortho_scale=208
        scene.render.filepath=str(root/('Skimmer'+kind+str(t)+'.png'))
        bpy.ops.render.render(write_still=True)

