"""Verify all six Reedrunner clips after FBX export and report contact errors.
Run with Blender in background mode after generating the assets.
"""
import bpy
import numpy as np
from pathlib import Path
base=Path(__file__).resolve().parent / 'Real'
bind_pose={}
poses=[]
for suffix,frames in [('Idle',91),('',31),('Run',31),('Feed',46),('Bite',19),('Brace',37)]:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene=bpy.context.scene
    scene.unit_settings.scale_length=.01
    bpy.ops.import_scene.fbx(filepath=str(base/('Reed'+suffix+'.fbx')),anim_offset=0)
    arm=next(o for o in scene.objects if o.type=='ARMATURE')
    obj=next(o for o in scene.objects if o.type=='MESH')
    assert len(arm.data.bones)==34
    assert len(obj.data.materials)==9
    if not bind_pose:
        bind_pose={b.name:np.asarray(b.matrix_local.copy()) for b in arm.data.bones}
    for b in arm.data.bones:
        assert np.allclose(bind_pose[b.name], np.asarray(b.matrix_local), atol=0.0001), b.name
    action=arm.animation_data.action
    start,end=map(int,action.frame_range)
    assert end-start+1==frames
    grounded=[]
    for i in range(start,end+1):
        scene.frame_set(i)
        mesh=obj.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
        co=np.empty(len(mesh.vertices)*3,dtype=np.float32)
        mesh.vertices.foreach_get('co',co)
        co=co.reshape((-1,3))
        assert np.isfinite(co).all()
        grounded.append(co[:,2].min())
        if i==start: first=co
        if suffix=='Bite' and i in (5,8,9):
            lip=arm.pose.bones["Jaw"].tail
            nose=arm.pose.bones["Head"].tail
            print("Jaw",i,"reach",round(lip.x,2),"mouth opening",round(nose.z-lip.z-4,2))
    seam=np.abs(first-co).max()
    print(suffix or "Walk",frames,"min z",min(grounded),"max z",max(grounded),"loop delta",seam)
    assert min(grounded)>-.1
    assert seam<.01
print("Six matching clips with seamless endpoints and no visible floor penetration.")

